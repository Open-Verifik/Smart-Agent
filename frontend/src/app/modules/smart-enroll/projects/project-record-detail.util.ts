import type { LivenessVerdict } from 'app/core/utils/liveness-verdict.util';
import type { BackgroundCheckSummary } from './background-check.util';
import type { StepState } from './app-registration-record.utils';
import type { AppRegistrationDetail, ManualReviewLogEntry } from './smart-enroll-projects.types';

export type RecordDetailTabId = 'overview' | 'document' | 'biometrics' | 'names' | 'events';

export type ChecklistTone = 'ok' | 'error' | 'review' | 'pending' | 'skipped';

export interface RecordChecklistItem {
    key: 'consent' | 'contact' | 'document' | 'names' | 'background' | 'biometrics' | 'humanId';
    labelKey: string;
    /** Says more than passed or failed, for example which score failed. */
    detail?: { key: string; params?: Record<string, unknown> };
    tone: ChecklistTone;
    targetTab: RecordDetailTabId;
}

export interface RecordVerdict {
    tone: 'ok' | 'error' | 'review' | 'pending';
    icon: string;
    titleKey: string;
    /** A reviewer set the current status by hand. */
    byReviewer: boolean;
}

const DOC_CATEGORY_LABELS: Record<string, string> = {
    government_id: 'Government ID',
    national_id: 'National ID',
    passport: 'Passport',
    driver_license: 'Driver License',
    drivers_license: 'Driver License',
    proof_of_address: 'Proof of Address',
    bank_document: 'Bank Document',
    tax_document: 'Tax Document',
    business_document: 'Business Document',
    residence_permit: 'Residence Permit',
};

const INPUT_METHOD_LABELS: Record<string, string> = {
    camera: 'Mobile Camera',
    scan: 'Camera Scan',
    upload: 'File Upload',
    file: 'File Upload',
    api: 'API Upload',
    sdk: 'Web SDK',
};

const DOC_STATUS_LABELS: Record<string, string> = {
    active: 'Active',
    validated: 'Validated',
    completed: 'Completed',
    failed: 'Failed',
    rejected: 'Rejected',
    pending: 'Pending',
    expired: 'Expired',
    needs_manual_verification: 'Needs review',
};

function toTitleCase(raw: string): string {
    return raw
        .replace(/[_-]+/g, ' ')
        .trim()
        .split(/\s+/)
        .map((w) => (w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : ''))
        .join(' ');
}

/**
 * Converts raw backend tokens (`government_id`, `CAMERA`, `ACTIVE`) into clean UI labels
 * while keeping short official codes like `CC`, `CE`, `DNI`, `PP` untouched.
 */
export function humanizeDocumentFieldValue(key: string, value: string): string {
    const trimmed = (value ?? '').trim();
    if (!trimmed) return '—';
    const lower = trimmed.toLowerCase();

    if (key === 'documentCategory') {
        return DOC_CATEGORY_LABELS[lower] ?? toTitleCase(trimmed);
    }
    if (key === 'inputMethod') {
        return INPUT_METHOD_LABELS[lower] ?? toTitleCase(trimmed);
    }
    if (key === 'status') {
        return DOC_STATUS_LABELS[lower] ?? toTitleCase(trimmed);
    }
    if (key === 'documentType') {
        return trimmed.length <= 5 ? trimmed.toUpperCase() : toTitleCase(trimmed);
    }
    return trimmed;
}

function mapStepStateToChecklistTone(state: StepState): ChecklistTone {
    switch (state) {
        case 'ok':
            return 'ok';
        case 'error':
            return 'error';
        case 'warn':
            return 'review';
        case 'info':
            return 'ok';
        case 'pending':
        default:
            return 'pending';
    }
}

/**
 * Whether a new link opens a sign-up that skipped KYC again, so the person can finish it.
 * A flow that asks for neither an ID nor a selfie has nothing left to do.
 */
export function canReopenSkippedKyc(record: AppRegistrationDetail | null | undefined): boolean {
    if (record?.status !== 'COMPLETED_WITHOUT_KYC') return false;
    const settings = record.projectFlow?.onboardingSettings as { steps?: Record<string, unknown> } | undefined;
    const steps = { ...settings?.steps, ...record.projectFlow?.steps };
    return [steps['document'], steps['liveness']].some((step) => step === 'optional' || step === 'mandatory');
}

const CHECKLIST_KEY = 'smartEnrollProjects.recordDetail.checklist';
const NOT_CHECKED_KEY = 'smartEnrollProjects.records.stageState.notChecked';

/** Nothing else will run on these by itself, so a check without a result isn't pending any more. */
const FINISHED_STATUSES = ['COMPLETED', 'COMPLETED_WITHOUT_KYC', 'FAILED', 'EXPIRED'];

export interface RecordChecklistInputs {
    consentState: StepState;
    emailState: StepState;
    phoneState: StepState;
    documentState: StepState;
    biometricsState: StepState;
    compareState: StepState;
    /** `null` when the flow has no names check. */
    nameState: StepState | null;
    /** `null` when the background check doesn't apply. */
    backgroundState: StepState | null;
    background: BackgroundCheckSummary | null;
    liveness: LivenessVerdict | null;
    comparePercent: number | null;
    humanIdIssued: boolean;
    hasHumanIdFlow: boolean;
}

export function buildRecordChecklist(
    record: AppRegistrationDetail | null | undefined,
    inputs: RecordChecklistInputs
): RecordChecklistItem[] {
    const statusUpper = (record?.status ?? '').toUpperCase();
    const skippedKyc = statusUpper === 'COMPLETED_WITHOUT_KYC';

    const contactStates = [inputs.emailState, inputs.phoneState];
    // A code that was sent and not typed yet has nothing to review: the person simply isn't done.
    const contactClosed = ['COMPLETED', 'NEEDS_MANUAL_VERIFICATION'].includes(statusUpper);
    let contactTone: ChecklistTone = 'pending';
    if (inputs.emailState === 'error' && inputs.phoneState === 'error') {
        contactTone = 'error';
    } else if (contactStates.includes('ok')) {
        contactTone = 'ok';
    } else if (contactStates.includes('warn') && contactClosed) {
        contactTone = 'review';
    }

    const docTone: ChecklistTone = skippedKyc ? 'skipped' : mapStepStateToChecklistTone(inputs.documentState);

    const compareFailed = !skippedKyc && inputs.compareState === 'error';
    let bioTone: ChecklistTone = skippedKyc ? 'skipped' : mapStepStateToChecklistTone(inputs.biometricsState);
    if (compareFailed) {
        bioTone = 'error';
    } else if (!skippedKyc && inputs.compareState === 'warn' && bioTone === 'ok') {
        bioTone = 'review';
    }

    // The detail next to the row has to be the one that decided it.
    let bioDetail: RecordChecklistItem['detail'];
    if (compareFailed && inputs.comparePercent !== null) {
        bioDetail = { key: `${CHECKLIST_KEY}.faceMatchScore`, params: { score: inputs.comparePercent } };
    } else if (inputs.liveness !== null && inputs.compareState !== 'warn') {
        bioDetail = { key: `${CHECKLIST_KEY}.${inputs.liveness === 'passed' ? 'livenessPassed' : 'livenessFailed'}` };
    }

    const items: RecordChecklistItem[] = [
        {
            key: 'consent',
            labelKey: 'smartEnrollProjects.recordDetail.step.consent',
            tone: mapStepStateToChecklistTone(inputs.consentState),
            targetTab: 'overview',
        },
        {
            key: 'contact',
            labelKey: 'smartEnrollProjects.records.stageContact',
            tone: contactTone,
            // `info`: the project collects the contact and sends no code, so no check will ever run.
            detail:
                contactTone === 'pending' && contactStates.includes('info') && !contactStates.includes('warn')
                    ? { key: NOT_CHECKED_KEY }
                    : undefined,
            targetTab: 'overview',
        },
        {
            key: 'document',
            labelKey: 'smartEnrollProjects.records.stageDocument',
            tone: docTone,
            targetTab: 'document',
        },
    ];

    if (inputs.nameState && !skippedKyc) {
        items.push({
            key: 'names',
            labelKey: `${CHECKLIST_KEY}.names`,
            tone: mapStepStateToChecklistTone(inputs.nameState),
            detail: inputs.nameState === 'error' ? { key: `${CHECKLIST_KEY}.namesMismatch` } : undefined,
            targetTab: 'names',
        });
    }

    if (inputs.backgroundState && inputs.background && !skippedKyc) {
        items.push({
            key: 'background',
            labelKey: `${CHECKLIST_KEY}.background`,
            tone: mapStepStateToChecklistTone(inputs.backgroundState),
            detail:
                inputs.background.result === 'clean'
                    ? undefined
                    : { key: `smartEnrollProjects.recordDetail.backgroundCheck.result.${inputs.background.result}` },
            targetTab: 'names',
        });
    }

    items.push({
        key: 'biometrics',
        labelKey: 'smartEnrollProjects.records.stageBiometrics',
        detail: bioDetail,
        tone: bioTone,
        targetTab: 'biometrics',
    });

    if (inputs.humanIdIssued || inputs.hasHumanIdFlow) {
        items.push({
            key: 'humanId',
            labelKey: 'smartEnrollProjects.recordDetail.checklist.humanId',
            // It is made from the selfie before the face match, so it does not prove who the person is.
            detail:
                inputs.humanIdIssued && compareFailed ? { key: `${CHECKLIST_KEY}.humanIdFaceMismatch` } : undefined,
            tone: inputs.humanIdIssued ? (compareFailed ? 'review' : 'ok') : statusUpper === 'FAILED' ? 'error' : 'pending',
            targetTab: 'biometrics',
        });
    }

    if (!FINISHED_STATUSES.includes(statusUpper)) return items;

    return items.map((item) =>
        item.tone === 'pending' && !item.detail
            ? {
                  ...item,
                  detail: {
                      key:
                          item.key === 'humanId'
                              ? `${CHECKLIST_KEY}.humanIdNotIssued`
                              : NOT_CHECKED_KEY,
                  },
              }
            : item
    );
}

/** The reviewer's decision behind the status the record has now, or `null` when no person decided it. */
export const currentReviewerDecision = (
    record: AppRegistrationDetail | null | undefined
): ManualReviewLogEntry | null => {
    const last = (record?.manualReviewLog ?? []).filter((entry) => entry.reviewType !== 'names').at(-1);
    return last?.newStatus && last.newStatus.toUpperCase() === (record?.status ?? '').toUpperCase() ? last : null;
};

const VERDICT_KEY = 'smartEnrollProjects.recordDetail.verdictRail.headline';

/** The outcome in words: the status, and the check that contradicts or explains it. */
export function resolveRecordVerdict(
    record: AppRegistrationDetail | null | undefined,
    checklist: RecordChecklistItem[],
    compareState: StepState
): RecordVerdict {
    const status = (record?.status ?? '').toUpperCase();
    const byReviewer = !!currentReviewerDecision(record);
    const failed = (key: RecordChecklistItem['key']) => checklist.some((item) => item.key === key && item.tone === 'error');
    const verdict = (tone: RecordVerdict['tone'], icon: string, title: string): RecordVerdict => ({
        tone,
        icon,
        titleKey: `${VERDICT_KEY}.${title}`,
        byReviewer,
    });

    switch (status) {
        case 'COMPLETED': {
            const face = compareState === 'error';
            const names = failed('names');
            if (face && names) return verdict('error', 'warning', 'completedFaceAndNames');
            if (face) return verdict('error', 'warning', 'completedFace');
            if (names) return verdict('error', 'warning', 'completedNames');
            if (checklist.some((item) => item.tone === 'error' || item.tone === 'review')) {
                return verdict('review', 'warning', 'completedCheck');
            }
            return verdict('ok', 'check_circle', 'completed');
        }
        case 'COMPLETED_WITHOUT_KYC':
            return verdict('ok', 'check_circle', 'completedNoKyc');
        case 'NEEDS_MANUAL_VERIFICATION':
            return verdict('review', 'pending_actions', 'review');
        case 'FAILED':
            if (compareState === 'error') return verdict('error', 'cancel', 'failedFace');
            if (failed('document')) return verdict('error', 'cancel', 'failedDocument');
            if (failed('biometrics')) return verdict('error', 'cancel', 'failedSelfie');
            return verdict('error', 'cancel', 'failed');
        case 'EXPIRED':
            return verdict('pending', 'timer_off', 'expired');
        default:
            return verdict('pending', 'schedule', 'inProgress');
    }
}

export function resolveTabDotTone(
    tab: RecordDetailTabId,
    states: {
        documentState: StepState;
        biometricsState: StepState;
        compareState: StepState;
        nameState: StepState;
        backgroundState?: StepState | null;
        status?: string;
    }
): 'error' | 'review' | 'ok' | null {
    switch (tab) {
        case 'document':
            if (states.documentState === 'error') return 'error';
            if (states.documentState === 'warn') return 'review';
            if (states.documentState === 'ok') return 'ok';
            return null;
        case 'biometrics':
            if (states.biometricsState === 'error' || states.compareState === 'error') return 'error';
            if (states.biometricsState === 'warn' || states.compareState === 'warn') return 'review';
            if (states.biometricsState === 'ok') return 'ok';
            return null;
        case 'names':
            if (states.nameState === 'error' || states.backgroundState === 'error') return 'error';
            if (states.nameState === 'warn' || states.backgroundState === 'warn') return 'review';
            if (states.nameState === 'ok') return 'ok';
            return null;
        default:
            return null;
    }
}
