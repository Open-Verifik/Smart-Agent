import { DateTime } from 'luxon';
import { normalizeUnitScore, scoreToPercent } from '../app-registration-record.utils';
import type { AppRegistrationFunnel, AppRegistrationRow, AppRegistrationStatus } from '../smart-enroll-projects.types';

export type VerificationStageState = 'passed' | 'failed' | 'review' | 'pending' | 'skipped';

export interface VerificationStageItem {
    key: 'contact' | 'document' | 'biometrics' | 'outcome';
    labelKey: string;
    state: VerificationStageState;
}

export interface VerificationChecksSummary {
    stages: VerificationStageItem[];
    progressPercent: number;
    livenessPercent: number | null;
    comparePercent: number | null;
    comparePassed: boolean | null;
    humanIdIssued: boolean;
}

export interface EnrolleeDocumentTag {
    docType?: string;
    docNumber?: string;
    country?: string;
    label: string;
}

export interface StatusTone {
    pillClass: string;
    dotClass: string;
    avatarRingClass: string;
    barClass: string;
}

export interface RecordsFunnelMetrics {
    total: number;
    completed: number;
    needsReview: number;
    failed: number;
    inProgress: number;
    completionRatePercent: number;
    statusCounts: Record<string, number>;
}

export type RiskSignalCode =
    | 'face_mismatch'
    | 'low_liveness'
    | 'doc_issue'
    | 'manual_review'
    | 'red_flags'
    | 'background_hit';

export interface RiskSignalChip {
    code: RiskSignalCode;
    labelKey: string;
    params?: Record<string, unknown>;
    severity: 'danger' | 'review';
    chipClass: string;
    icon: string;
}

const POST_CONTACT_STEPS = new Set(['basicInformation', 'document', 'liveness', 'form', 'end', 'skipKYC']);
const POST_DOCUMENT_STEPS = new Set(['liveness', 'form', 'end']);

function asRecord(value: unknown): Record<string, unknown> | null {
    return value && typeof value === 'object' && !Array.isArray(value)
        ? (value as Record<string, unknown>)
        : null;
}

function readString(obj: Record<string, unknown> | null, keys: string[]): string | null {
    if (!obj) return null;
    for (const key of keys) {
        const val = obj[key];
        if (typeof val === 'string' && val.trim()) {
            return val.trim();
        }
    }
    return null;
}

export function resolveEnrolleeEmail(row: AppRegistrationRow | null | undefined): string | null {
    if (!row) return null;
    const candidate = row.emailValidation?.email?.trim() || row.email?.trim() || '';
    return candidate || null;
}

export function resolveEnrolleePhone(row: AppRegistrationRow | null | undefined): string | null {
    if (!row) return null;
    const pv = row.phoneValidation;
    if (pv?.phone?.trim()) {
        const cc = pv.countryCode?.trim();
        return cc ? `${cc} ${pv.phone.trim()}` : pv.phone.trim();
    }
    if (row.phone?.trim()) {
        const cc = row.countryCode?.trim();
        return cc ? `${cc} ${row.phone.trim()}` : row.phone.trim();
    }
    return null;
}

export function resolveEnrolleeName(row: AppRegistrationRow | null | undefined): string | null {
    if (!row) return null;
    if (row.name?.trim()) return row.name.trim();

    const info = asRecord(row.informationValidation);
    const infoData = asRecord(info?.['data']) ?? info;
    const fullName =
        readString(info, ['fullName', 'FullName', 'name']) ??
        readString(infoData, ['fullName', 'FullName', 'name']);
    if (fullName) return fullName;

    const first =
        readString(info, ['firstName', 'FirstName']) ??
        readString(infoData, ['firstName', 'FirstName']);
    const last =
        readString(info, ['lastName', 'LastName']) ??
        readString(infoData, ['lastName', 'LastName']);
    if (first || last) {
        return [first, last].filter(Boolean).join(' ');
    }

    const zelf = asRecord(row.zelfKey);
    const pub = asRecord(zelf?.['publicData']);
    const zelfName = readString(pub, ['fullName', 'name']);
    if (zelfName) return zelfName;

    return null;
}

export function resolveEnrolleeHeadline(row: AppRegistrationRow | null | undefined): {
    primary: string;
    secondary: string | null;
    hasExplicitName: boolean;
} {
    const explicitName = resolveEnrolleeName(row);
    const email = resolveEnrolleeEmail(row);
    const phone = resolveEnrolleePhone(row);

    if (explicitName) {
        return {
            primary: explicitName,
            secondary: email ?? phone,
            hasExplicitName: true,
        };
    }

    if (email) {
        return {
            primary: email,
            secondary: phone,
            hasExplicitName: false,
        };
    }

    if (phone) {
        return {
            primary: phone,
            secondary: null,
            hasExplicitName: false,
        };
    }

    const shortId = row?._id ? `#${row._id.slice(-6).toUpperCase()}` : '—';
    return {
        primary: shortId,
        secondary: null,
        hasExplicitName: false,
    };
}

export function resolveEnrolleeInitials(row: AppRegistrationRow | null | undefined): string {
    const name = resolveEnrolleeName(row);
    if (name) {
        const parts = name
            .split(/\s+/)
            .map((p) => p.replace(/[^A-Za-z0-9\u00C0-\u024F]/g, ''))
            .filter(Boolean);
        if (parts.length >= 2) {
            return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
        }
        if (parts.length === 1) {
            return parts[0].slice(0, 2).toUpperCase();
        }
    }

    const email = resolveEnrolleeEmail(row);
    if (email) {
        const local = email.split('@')[0] ?? '';
        const cleaned = local.replace(/[^A-Za-z0-9]/g, '');
        if (cleaned.length >= 2) return cleaned.slice(0, 2).toUpperCase();
        if (cleaned.length === 1) return cleaned.toUpperCase();
    }

    return '?';
}

export function resolveEnrolleeDocumentTag(row: AppRegistrationRow | null | undefined): EnrolleeDocumentTag | null {
    if (!row) return null;
    const info = asRecord(row.informationValidation);
    const infoData = asRecord(info?.['data']) ?? info;

    const docType =
        readString(info, ['documentType', 'DocumentType']) ??
        readString(infoData, ['documentType', 'DocumentType']) ??
        undefined;
    const docNumber =
        readString(info, ['documentNumber', 'DocumentNumber']) ??
        readString(infoData, ['documentNumber', 'DocumentNumber']) ??
        undefined;
    const country =
        readString(info, ['country', 'Country']) ??
        readString(infoData, ['country', 'Country']) ??
        undefined;

    if (!docType && !docNumber && !country) return null;

    const idPart = [docType, docNumber].filter(Boolean).join(' · ');
    const label = idPart || country || '';
    return { docType, docNumber, country, label };
}

function normalizeValidationState(status?: string): 'passed' | 'failed' | null {
    if (!status) return null;
    const upper = status.toUpperCase();
    if (upper === 'VALIDATED' || upper === 'COMPLETED' || upper === 'SUCCESS' || upper === 'PASSED') {
        return 'passed';
    }
    if (upper === 'FAILED' || upper === 'REJECTED' || upper === 'ERROR') {
        return 'failed';
    }
    return null;
}

export function computeVerificationChecks(row: AppRegistrationRow | null | undefined): VerificationChecksSummary {
    if (!row) {
        return {
            stages: [
                { key: 'contact', labelKey: 'smartEnrollProjects.records.stageContact', state: 'pending' },
                { key: 'document', labelKey: 'smartEnrollProjects.records.stageDocument', state: 'pending' },
                { key: 'biometrics', labelKey: 'smartEnrollProjects.records.stageBiometrics', state: 'pending' },
                { key: 'outcome', labelKey: 'smartEnrollProjects.records.stageOutcome', state: 'pending' },
            ],
            progressPercent: 0,
            livenessPercent: null,
            comparePercent: null,
            comparePassed: null,
            humanIdIssued: false,
        };
    }

    const status = (row.status ?? '').toUpperCase();
    const step = row.currentStep ?? '1';
    const isCompleted = status === 'COMPLETED';
    const isSkippedKyc = status === 'COMPLETED_WITHOUT_KYC' || step === 'skipKYC';
    const isFailed = status === 'FAILED';
    const isNeedsReview = status === 'NEEDS_MANUAL_VERIFICATION';
    const isExpired = status === 'EXPIRED';

    const zelf = asRecord(row.zelfKey);
    const humanIdIssued = Boolean(zelf?.['issued']);

    // Extract biometric & compare scores
    const rawLiveness = row.biometricValidation?.livenessScore;
    const livenessPercent =
        rawLiveness !== undefined && rawLiveness !== null && Number.isFinite(Number(rawLiveness))
            ? scoreToPercent(normalizeUnitScore(rawLiveness))
            : null;

    const compare = asRecord(row.compareFaceVerification);
    const compareResult = asRecord(compare?.['result']);
    const rawCompareScore = compareResult?.['score'];
    const comparePercent =
        rawCompareScore !== undefined && rawCompareScore !== null && Number.isFinite(Number(rawCompareScore))
            ? scoreToPercent(normalizeUnitScore(rawCompareScore as number))
            : null;
    const comparePassed =
        typeof compareResult?.['passed'] === 'boolean' ? (compareResult['passed'] as boolean) : null;

    // 1. Contact stage
    const emailState = normalizeValidationState(row.emailValidation?.status);
    const phoneState = normalizeValidationState(row.phoneValidation?.status);
    let contactState: VerificationStageState = 'pending';
    if (
        emailState === 'passed' ||
        phoneState === 'passed' ||
        POST_CONTACT_STEPS.has(step) ||
        isCompleted ||
        isSkippedKyc
    ) {
        contactState = 'passed';
    } else if (emailState === 'failed' && phoneState === 'failed') {
        contactState = 'failed';
    } else if (step === 'signUpForm' && (resolveEnrolleeEmail(row) || resolveEnrolleePhone(row))) {
        contactState = 'passed';
    }

    // 2. Document stage
    const hasFailedDoc = Array.isArray(row.failedDocumentValidations) && row.failedDocumentValidations.length > 0;
    const docTag = resolveEnrolleeDocumentTag(row);
    const hasVerifiedDocData = Boolean(row.documentValidation || docTag?.docNumber);
    let documentState: VerificationStageState = 'pending';
    if (isSkippedKyc) {
        documentState = 'skipped';
    } else if (isCompleted) {
        documentState = 'passed';
    } else if (isNeedsReview && (step === 'document' || !POST_DOCUMENT_STEPS.has(step))) {
        documentState = 'review';
    } else if (isFailed && (step === 'document' || (hasFailedDoc && !POST_DOCUMENT_STEPS.has(step)))) {
        documentState = 'failed';
    } else if (POST_DOCUMENT_STEPS.has(step)) {
        documentState = 'passed';
    } else if (contactState === 'passed' && hasVerifiedDocData && !isFailed && !isNeedsReview) {
        documentState = 'passed';
    } else if (isFailed && hasFailedDoc && step !== 'liveness') {
        documentState = 'failed';
    }

    // 3. Biometrics stage
    const bioState = normalizeValidationState(row.biometricValidation?.status);
    const hasFailedBio = Array.isArray(row.failedBiometricValidations) && row.failedBiometricValidations.length > 0;
    let biometricsState: VerificationStageState = 'pending';
    if (isSkippedKyc) {
        biometricsState = 'skipped';
    } else if (isCompleted) {
        // A completed sign-up can still hold a face that didn't match: a reviewer may have approved it.
        biometricsState = bioState === 'failed' || comparePassed === false ? 'failed' : 'passed';
    } else if (bioState === 'failed' || comparePassed === false || (isFailed && (step === 'liveness' || hasFailedBio))) {
        biometricsState = 'failed';
    } else if (isNeedsReview && step === 'liveness') {
        biometricsState = 'review';
    } else if (bioState === 'passed' || comparePassed === true || (step === 'end' && livenessPercent !== null)) {
        biometricsState = 'passed';
    } else if (step === 'end' && isFailed && documentState === 'passed') {
        // Reached end (e.g. background check failed after liveness passed)
        biometricsState = 'passed';
    }

    // 4. Final outcome stage
    let outcomeState: VerificationStageState = 'pending';
    if (isCompleted || isSkippedKyc) {
        outcomeState = 'passed';
    } else if (isNeedsReview) {
        outcomeState = 'review';
    } else if (isFailed || isExpired) {
        outcomeState = 'failed';
    }

    const stages: VerificationStageItem[] = [
        { key: 'contact', labelKey: 'smartEnrollProjects.records.stageContact', state: contactState },
        { key: 'document', labelKey: 'smartEnrollProjects.records.stageDocument', state: documentState },
        { key: 'biometrics', labelKey: 'smartEnrollProjects.records.stageBiometrics', state: biometricsState },
        { key: 'outcome', labelKey: 'smartEnrollProjects.records.stageOutcome', state: outcomeState },
    ];

    let progressPercent = 0;
    if (isCompleted || isSkippedKyc) {
        progressPercent = 100;
    } else {
        const passedCount = stages.filter((s) => s.state === 'passed' || s.state === 'skipped').length;
        const reviewCount = stages.filter((s) => s.state === 'review').length;
        progressPercent = Math.min(90, passedCount * 25 + (reviewCount > 0 ? 15 : 0));
    }

    return {
        stages,
        progressPercent,
        livenessPercent,
        comparePercent,
        comparePassed,
        humanIdIssued,
    };
}

const MONO_PILL_CLASS =
    'border border-zinc-200/90 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200';

export function resolveStatusTone(status?: string): StatusTone {
    switch ((status ?? '').toUpperCase() as AppRegistrationStatus) {
        case 'COMPLETED':
        case 'COMPLETED_WITHOUT_KYC':
            return {
                pillClass: MONO_PILL_CLASS,
                dotClass: 'bg-emerald-500',
                avatarRingClass: 'ring-zinc-200 dark:ring-zinc-700',
                barClass: 'bg-zinc-800 dark:bg-zinc-200',
            };
        case 'NEEDS_MANUAL_VERIFICATION':
            return {
                pillClass: MONO_PILL_CLASS,
                dotClass: 'bg-zinc-500',
                avatarRingClass: 'ring-zinc-300 dark:ring-zinc-600',
                barClass: 'bg-zinc-500',
            };
        case 'FAILED':
            return {
                pillClass: MONO_PILL_CLASS,
                dotClass: 'bg-rose-500',
                avatarRingClass: 'ring-rose-300/80 dark:ring-rose-800/70',
                barClass: 'bg-rose-500',
            };
        case 'ONGOING':
        case 'EXPIRED':
        case 'STARTED':
        default:
            return {
                pillClass: MONO_PILL_CLASS,
                dotClass: 'bg-zinc-400',
                avatarRingClass: 'ring-zinc-200 dark:ring-zinc-700',
                barClass: 'bg-zinc-400',
            };
    }
}

export function summarizeFunnelMetrics(
    funnel: AppRegistrationFunnel | null,
    fallbackTotal = 0
): RecordsFunnelMetrics {
    const statusCounts: Record<string, number> = {};
    for (const bucket of funnel?.byStatus ?? []) {
        if (bucket?.label) {
            statusCounts[bucket.label] = bucket.count ?? 0;
        }
    }

    const total = funnel?.total ?? fallbackTotal;
    const completed = (statusCounts['COMPLETED'] ?? 0) + (statusCounts['COMPLETED_WITHOUT_KYC'] ?? 0);
    const needsReview = statusCounts['NEEDS_MANUAL_VERIFICATION'] ?? 0;
    const failed = statusCounts['FAILED'] ?? 0;
    const inProgress = (statusCounts['STARTED'] ?? 0) + (statusCounts['ONGOING'] ?? 0);
    const completionRatePercent = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
        total,
        completed,
        needsReview,
        failed,
        inProgress,
        completionRatePercent,
        statusCounts,
    };
}

export function formatRelativeTimestamp(iso?: string, now: DateTime = DateTime.local()): string {
    if (!iso) return '—';
    const dt = DateTime.fromISO(iso);
    if (!dt.isValid) return '—';

    const diffMinutes = Math.floor(now.diff(dt, 'minutes').minutes);
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;

    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24 && dt.hasSame(now, 'day')) return `${diffHours}h ago`;

    if (dt.hasSame(now.minus({ days: 1 }), 'day')) {
        return `Yesterday, ${dt.toFormat('HH:mm')}`;
    }

    if (dt.hasSame(now, 'year')) {
        return dt.toFormat('MMM dd, HH:mm');
    }

    return dt.toFormat('MMM dd, yyyy');
}

const DANGER_SIGNAL_CLASS =
    'border border-rose-200/80 bg-rose-50/40 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300';
const REVIEW_SIGNAL_CLASS =
    'border border-zinc-200/90 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300';

/**
 * Extracts concise, reviewer-actionable risk/warning chips from existing list payload fields.
 * Never exposes internal upstream vendor or scraper names.
 */
export function extractRiskSignals(
    row: AppRegistrationRow | null | undefined,
    checks: VerificationChecksSummary = computeVerificationChecks(row)
): RiskSignalChip[] {
    if (!row) return [];

    const signals: RiskSignalChip[] = [];
    const status = (row.status ?? '').toUpperCase();
    const step = row.currentStep ?? '';
    const notesLower = (row.notes ?? '').toLowerCase();

    if (checks.comparePassed === false || (checks.comparePercent !== null && checks.comparePercent < 65)) {
        signals.push({
            code: 'face_mismatch',
            labelKey: 'smartEnrollProjects.records.signal.faceMismatch',
            severity: 'danger',
            chipClass: DANGER_SIGNAL_CLASS,
            icon: 'face_retouching_off',
        });
    }

    if (checks.livenessPercent !== null && checks.livenessPercent < 65) {
        signals.push({
            code: 'low_liveness',
            labelKey: 'smartEnrollProjects.records.signal.lowLiveness',
            severity: 'danger',
            chipClass: DANGER_SIGNAL_CLASS,
            icon: 'videocam_off',
        });
    }

    const docStage = checks.stages.find((s) => s.key === 'document');
    const hasFailedDoc = Array.isArray(row.failedDocumentValidations) && row.failedDocumentValidations.length > 0;
    if (docStage?.state === 'failed' || (hasFailedDoc && status === 'FAILED')) {
        signals.push({
            code: 'doc_issue',
            labelKey: 'smartEnrollProjects.records.signal.docIssue',
            severity: 'danger',
            chipClass: DANGER_SIGNAL_CLASS,
            icon: 'badge',
        });
    }

    if (
        status === 'FAILED' &&
        step === 'end' &&
        (notesLower.includes('criminal') || notesLower.includes('background') || notesLower.includes('watchlist'))
    ) {
        signals.push({
            code: 'background_hit',
            labelKey: 'smartEnrollProjects.records.signal.backgroundHit',
            severity: 'danger',
            chipClass: DANGER_SIGNAL_CLASS,
            icon: 'gpp_maybe',
        });
    }

    if (status === 'NEEDS_MANUAL_VERIFICATION') {
        signals.push({
            code: 'manual_review',
            labelKey: 'smartEnrollProjects.records.signal.manualReview',
            severity: 'review',
            chipClass: REVIEW_SIGNAL_CLASS,
            icon: 'policy',
        });
    }

    if (typeof row.redFlags === 'number' && row.redFlags > 0) {
        signals.push({
            code: 'red_flags',
            labelKey: 'smartEnrollProjects.records.signal.redFlags',
            params: { count: row.redFlags },
            severity: 'danger',
            chipClass: DANGER_SIGNAL_CLASS,
            icon: 'flag',
        });
    }

    return signals;
}

