import type { StepState } from './app-registration-record.utils';
import type { AppRegistrationDetail } from './smart-enroll-projects.types';

export type RecordDetailTabId = 'overview' | 'document' | 'biometrics' | 'names' | 'events';

export type ChecklistTone = 'ok' | 'error' | 'review' | 'pending' | 'skipped';

export interface RecordChecklistItem {
    key: 'consent' | 'contact' | 'document' | 'biometrics' | 'humanId';
    labelKey: string;
    detailText?: string;
    tone: ChecklistTone;
    targetTab: RecordDetailTabId;
}

export interface RecordVerdictRing {
    percent: number;
    tone: 'ok' | 'error' | 'review' | 'info' | 'pending';
    strokeStart: string;
    strokeEnd: string;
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

export interface RecordChecklistInputs {
    consentState: StepState;
    emailState: StepState;
    phoneState: StepState;
    documentState: StepState;
    biometricsState: StepState;
    compareState: StepState;
    livenessPercent: number | null;
    humanIdIssued: boolean;
    hasHumanIdFlow: boolean;
}

export function buildRecordChecklist(
    record: AppRegistrationDetail | null | undefined,
    inputs: RecordChecklistInputs
): RecordChecklistItem[] {
    const statusUpper = (record?.status ?? '').toUpperCase();
    const skippedKyc = statusUpper === 'COMPLETED_WITHOUT_KYC';

    let contactTone: ChecklistTone = 'pending';
    if (inputs.emailState === 'error' && inputs.phoneState === 'error') {
        contactTone = 'error';
    } else if (inputs.emailState === 'ok' || inputs.phoneState === 'ok') {
        contactTone = 'ok';
    } else if (inputs.emailState === 'warn' || inputs.phoneState === 'warn') {
        contactTone = 'review';
    }

    const docTone: ChecklistTone = skippedKyc ? 'skipped' : mapStepStateToChecklistTone(inputs.documentState);

    let bioTone: ChecklistTone = skippedKyc ? 'skipped' : mapStepStateToChecklistTone(inputs.biometricsState);
    if (!skippedKyc && inputs.compareState === 'error' && bioTone !== 'error') {
        bioTone = 'error';
    } else if (!skippedKyc && inputs.compareState === 'warn' && bioTone === 'ok') {
        bioTone = 'review';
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
            targetTab: 'overview',
        },
        {
            key: 'document',
            labelKey: 'smartEnrollProjects.records.stageDocument',
            tone: docTone,
            targetTab: 'document',
        },
        {
            key: 'biometrics',
            labelKey: 'smartEnrollProjects.records.stageBiometrics',
            detailText: inputs.livenessPercent !== null && inputs.livenessPercent > 0 ? `${inputs.livenessPercent}%` : undefined,
            tone: bioTone,
            targetTab: 'biometrics',
        },
    ];

    if (inputs.humanIdIssued || inputs.hasHumanIdFlow) {
        items.push({
            key: 'humanId',
            labelKey: 'smartEnrollProjects.recordDetail.checklist.humanId',
            tone: inputs.humanIdIssued ? 'ok' : statusUpper === 'FAILED' ? 'error' : 'pending',
            targetTab: 'biometrics',
        });
    }

    return items;
}

export function computeRecordVerdictRing(
    record: AppRegistrationDetail | null | undefined,
    checklist: RecordChecklistItem[]
): RecordVerdictRing {
    const statusUpper = (record?.status ?? '').toUpperCase();

    if (statusUpper === 'COMPLETED' || statusUpper === 'COMPLETED_WITHOUT_KYC') {
        return {
            percent: 100,
            tone: 'ok',
            strokeStart: '#10B981',
            strokeEnd: '#059669',
        };
    }

    const total = Math.max(1, checklist.length);
    const passed = checklist.filter((i) => i.tone === 'ok' || i.tone === 'skipped').length;
    const reviewCount = checklist.filter((i) => i.tone === 'review').length;
    const rawPercent = Math.round(((passed + reviewCount * 0.45) / total) * 100);
    const percent = Math.max(0, Math.min(95, rawPercent));

    if (statusUpper === 'FAILED') {
        return {
            percent,
            tone: 'error',
            strokeStart: '#F43F5E',
            strokeEnd: '#E11D48',
        };
    }

    if (statusUpper === 'NEEDS_MANUAL_VERIFICATION') {
        return {
            percent: Math.max(percent, 55),
            tone: 'review',
            strokeStart: '#4F63F6',
            strokeEnd: '#6366F1',
        };
    }

    if (statusUpper === 'ONGOING') {
        return {
            percent,
            tone: 'info',
            strokeStart: '#3B82F6',
            strokeEnd: '#4F63F6',
        };
    }

    return {
        percent,
        tone: 'pending',
        strokeStart: '#94A3B8',
        strokeEnd: '#64748B',
    };
}

export function resolveTabDotTone(
    tab: RecordDetailTabId,
    states: {
        documentState: StepState;
        biometricsState: StepState;
        compareState: StepState;
        nameState: StepState;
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
            if (states.nameState === 'error') return 'error';
            if (states.nameState === 'warn') return 'review';
            if (states.nameState === 'ok') return 'ok';
            return null;
        default:
            return null;
    }
}
