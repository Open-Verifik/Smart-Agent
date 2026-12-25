import { documentFailureReasonKey } from '../../projects/app-registration-record.utils';
import {
    normalizeLivenessPercent,
    resolveDocumentLivenessObject,
} from '../document-liveness/document-liveness-forensics.util';
import type { ScanListSummaryResponse } from '../smart-scan.service';
import type { DocumentValidation } from '../smart-scan.types';

export type ScanStatusTab = 'all' | 'ACTIVE' | 'ASSESSING' | 'NEEDS_MANUAL_VERIFICATION' | 'FAILED' | 'EXPIRED';

export type ScanStageState = 'passed' | 'failed' | 'review' | 'pending' | 'skipped';

export interface ScanStageItem {
    key: 'ocr' | 'liveness' | 'check';
    labelKey: string;
    state: ScanStageState;
}

export interface ScanChecksSummary {
    stages: ScanStageItem[];
    progressPercent: number;
    ocrFieldCount: number;
    liveness: {
        isLive: boolean;
        score: number;
        recommendation: string | null;
        summary: string | null;
    } | null;
    smartCheckStatus: 'completed' | 'failed' | 'skipped' | null;
}

export interface ScanStatusTone {
    pillClass: string;
    dotClass: string;
    labelKey: string;
}

export interface ScanSignalChip {
    code: 'spoof_detected' | 'manual_review' | 'registry_failed' | 'scan_failed';
    labelKey: string;
    severity: 'danger' | 'review';
    chipClass: string;
    icon: string;
}

export interface ScanListMetrics {
    total: number;
    active: number;
    assessing: number;
    needsReview: number;
    failed: number;
    expired: number;
    inReviewOrAssessing: number;
    activeRatePercent: number;
    livenessChecked: number;
    livenessLive: number;
    livenessSpoof: number;
    tabCounts: Record<ScanStatusTab, number>;
}

export interface ScanCountryOption {
    label: string;
    rawValues: string[];
}

const ISO_COUNTRY_NAMES: Record<string, string> = {
    AR: 'Argentina',
    BO: 'Bolivia',
    BR: 'Brazil',
    CA: 'Canada',
    CL: 'Chile',
    CO: 'Colombia',
    CR: 'Costa Rica',
    DO: 'Dominican Republic',
    EC: 'Ecuador',
    ES: 'Spain',
    FR: 'France',
    GB: 'United Kingdom',
    UK: 'United Kingdom',
    GT: 'Guatemala',
    HN: 'Honduras',
    IT: 'Italy',
    KR: 'South Korea',
    MX: 'Mexico',
    NI: 'Nicaragua',
    PA: 'Panama',
    PE: 'Peru',
    PT: 'Portugal',
    PY: 'Paraguay',
    SV: 'El Salvador',
    US: 'United States',
    USA: 'United States',
    UY: 'Uruguay',
    VE: 'Venezuela',
    DE: 'Germany',
    GLOBAL: 'Global',
};

const MONO_PILL_CLASS =
    'border border-zinc-200/90 bg-white text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200';
const FAILED_PILL_CLASS =
    'border border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200';

const DANGER_SIGNAL_CLASS =
    'border border-rose-200/80 bg-rose-50/40 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300';
const REVIEW_SIGNAL_CLASS =
    'border border-zinc-200/90 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300';

export function normalizeCountryLabel(country?: string | null): string {
    if (!country) return '';
    const trimmed = country.trim();
    if (!trimmed) return '';

    const upper = trimmed.toUpperCase();
    if (ISO_COUNTRY_NAMES[upper]) {
        return ISO_COUNTRY_NAMES[upper];
    }

    const spaced = trimmed.replace(/_/g, ' ');
    return spaced.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function buildCountryFilterOptions(rawCountries: string[]): ScanCountryOption[] {
    const grouped = new Map<string, Set<string>>();
    for (const raw of rawCountries) {
        if (!raw || !raw.trim()) continue;
        const label = normalizeCountryLabel(raw);
        if (!label) continue;
        if (!grouped.has(label)) {
            grouped.set(label, new Set());
        }
        grouped.get(label)!.add(raw);
    }

    return [...grouped.entries()]
        .map(([label, rawSet]) => ({
            label,
            rawValues: [...rawSet],
        }))
        .sort((a, b) => a.label.localeCompare(b.label));
}

export function statusesForTab(tab: ScanStatusTab): string[] {
    switch (tab) {
        case 'ACTIVE':
            return ['ACTIVE', 'ACTIVE_BUT_UNVERIFIED'];
        case 'ASSESSING':
            return ['ASSESSING'];
        case 'NEEDS_MANUAL_VERIFICATION':
            return ['NEEDS_MANUAL_VERIFICATION'];
        case 'FAILED':
            return ['FAILED', 'NOT_FOUND'];
        case 'EXPIRED':
            return ['EXPIRED'];
        case 'all':
        default:
            return [];
    }
}

export function resolveScanStatusTone(status?: string | null): ScanStatusTone {
    const upper = (status ?? '').toUpperCase();
    switch (upper) {
        case 'ACTIVE':
        case 'ACTIVE_BUT_UNVERIFIED':
            return {
                pillClass: MONO_PILL_CLASS,
                dotClass: 'bg-emerald-500',
                labelKey: 'smartScan.statusActive',
            };
        case 'NEEDS_MANUAL_VERIFICATION':
            return {
                pillClass: MONO_PILL_CLASS,
                dotClass: 'bg-zinc-500',
                labelKey: 'smartScan.list.statusNeedsReview',
            };
        case 'EXPIRED':
            return {
                pillClass: MONO_PILL_CLASS,
                dotClass: 'bg-zinc-400',
                labelKey: 'smartScan.list.statusExpired',
            };
        case 'FAILED':
        case 'NOT_FOUND':
            return {
                pillClass: FAILED_PILL_CLASS,
                dotClass: 'bg-rose-500',
                labelKey: 'smartScan.statusFailed',
            };
        case 'ASSESSING':
        default:
            return {
                pillClass: MONO_PILL_CLASS,
                dotClass: 'bg-zinc-400',
                labelKey: 'smartScan.statusAssessing',
            };
    }
}

export function resolveScanName(scan: DocumentValidation | null | undefined): string {
    const ocr = scan?.OCRExtraction as Record<string, unknown> | undefined;
    if (!ocr) return '';
    const legal = String(ocr['legalName'] ?? ocr['companyName'] ?? ocr['razonSocial'] ?? '').trim();
    if (legal) return legal;
    const first = String(ocr['firstName'] ?? '').trim();
    const last = String(ocr['lastName'] ?? '').trim();
    if (first || last) return `${first} ${last}`.trim();
    return String(ocr['fullName'] ?? '').trim();
}

export function resolveScanHeadline(scan: DocumentValidation): {
    primary: string;
    secondary: string | null;
    isMasked: boolean;
} {
    const name = resolveScanName(scan);
    const docNum = scan.documentNumber?.trim() || null;
    const shortId = scan._id ? `#${scan._id.slice(-6).toUpperCase()}` : '—';

    if (name) {
        const isMasked = /^\*+[\s*]*$/.test(name);
        return {
            primary: name,
            secondary: docNum,
            isMasked,
        };
    }

    if (docNum) {
        return {
            primary: docNum,
            secondary: scan.documentType || null,
            isMasked: false,
        };
    }

    return {
        primary: scan.documentType ? `${scan.documentType} · ${shortId}` : shortId,
        secondary: null,
        isMasked: false,
    };
}

export function countExtractedOcrFields(ocr?: Record<string, unknown> | null): number {
    if (!ocr || typeof ocr !== 'object') return 0;
    let count = 0;
    for (const [key, value] of Object.entries(ocr)) {
        if (key === 'documentClassification' || key.startsWith('_')) continue;
        if (value === null || value === undefined) continue;
        if (typeof value === 'string' && !value.trim()) continue;
        if (typeof value === 'object' && !Array.isArray(value) && Object.keys(value).length === 0) continue;
        count += 1;
    }
    return count;
}

export function computeScanChecks(scan: DocumentValidation): ScanChecksSummary {
    const statusUpper = (scan.status ?? '').toUpperCase();
    const ocrFieldCount = countExtractedOcrFields(scan.OCRExtraction);

    // Stage 1: OCR extraction
    let ocrState: ScanStageState = 'pending';
    if (ocrFieldCount > 0 || scan.documentNumber) {
        ocrState = 'passed';
    } else if (statusUpper === 'FAILED' || statusUpper === 'NOT_FOUND') {
        ocrState = 'failed';
    }

    // Stage 2: Document Liveness
    const livObj = resolveDocumentLivenessObject(scan.documentLiveness);
    const liveness = livObj
        ? {
              isLive: Boolean(livObj.isLive),
              score: normalizeLivenessPercent(livObj.aggregatedScore),
              recommendation: livObj.forensicAnalysis?.recommendation ?? null,
              summary: livObj.forensicAnalysis?.summary ?? null,
          }
        : null;

    let livenessState: ScanStageState = 'pending';
    if (liveness) {
        livenessState = liveness.isLive ? 'passed' : 'failed';
    } else if (statusUpper === 'ACTIVE' || statusUpper === 'ACTIVE_BUT_UNVERIFIED') {
        livenessState = 'skipped';
    }

    // Stage 3: SmartCheck / Registry Validation
    const smartCheck = scan.smartCheck ?? scan.scoreValidation ?? null;
    const rawCheckStatus = smartCheck?.status;
    let checkState: ScanStageState = 'pending';
    let smartCheckStatus: 'completed' | 'failed' | 'skipped' | null = null;

    if (rawCheckStatus === 'completed') {
        smartCheckStatus = 'completed';
        checkState = 'passed';
    } else if (rawCheckStatus === 'failed') {
        smartCheckStatus = 'failed';
        checkState = 'failed';
    } else if (rawCheckStatus === 'skipped') {
        smartCheckStatus = 'skipped';
        checkState = 'skipped';
    } else if (statusUpper === 'ACTIVE') {
        checkState = 'passed';
    } else if (statusUpper === 'NEEDS_MANUAL_VERIFICATION') {
        checkState = 'review';
    } else if (statusUpper === 'FAILED' || statusUpper === 'NOT_FOUND') {
        checkState = 'failed';
    }

    const stages: ScanStageItem[] = [
        { key: 'ocr', labelKey: 'smartScan.list.stageOcr', state: ocrState },
        { key: 'liveness', labelKey: 'smartScan.list.stageLiveness', state: livenessState },
        { key: 'check', labelKey: 'smartScan.list.stageCheck', state: checkState },
    ];

    const passedUnits = stages.reduce((sum, s) => {
        if (s.state === 'passed') return sum + 1;
        if (s.state === 'skipped') return sum + 0.5;
        if (s.state === 'review') return sum + 0.5;
        return sum;
    }, 0);
    const progressPercent = Math.min(100, Math.round((passedUnits / stages.length) * 100));

    return {
        stages,
        progressPercent,
        ocrFieldCount,
        liveness,
        smartCheckStatus,
    };
}

/** Reason keys that say nothing more than "it failed". */
const UNEXPLAINED_FAILURES = new Set(['scan_failed', 'unspecified']);

export function extractScanSignals(
    scan: DocumentValidation,
    checks: ScanChecksSummary = computeScanChecks(scan)
): ScanSignalChip[] {
    const signals: ScanSignalChip[] = [];
    const statusUpper = (scan.status ?? '').toUpperCase();
    const failed = statusUpper === 'FAILED' || statusUpper === 'NOT_FOUND';
    const reasonKey = documentFailureReasonKey(scan.failedReason);
    const hasKnownReason = !UNEXPLAINED_FAILURES.has(reasonKey);
    const isSpoof = Boolean(checks.liveness && !checks.liveness.isLive);

    // The spoof chip below already says that the document failed its liveness check.
    if (failed && hasKnownReason && !(isSpoof && reasonKey === 'document_liveness_failed')) {
        signals.push({
            code: 'scan_failed',
            labelKey: `smartScan.list.failedReason.${reasonKey}`,
            severity: 'danger',
            chipClass: DANGER_SIGNAL_CLASS,
            icon: 'error_outline',
        });
    }

    if (isSpoof) {
        signals.push({
            code: 'spoof_detected',
            labelKey: 'smartScan.list.signalSpoof',
            severity: 'danger',
            chipClass: DANGER_SIGNAL_CLASS,
            icon: 'gpp_bad',
        });
    }

    if (statusUpper === 'NEEDS_MANUAL_VERIFICATION') {
        signals.push({
            code: 'manual_review',
            labelKey: 'smartScan.list.signalManualReview',
            severity: 'review',
            chipClass: REVIEW_SIGNAL_CLASS,
            icon: 'policy',
        });
    }

    if (checks.smartCheckStatus === 'failed') {
        signals.push({
            code: 'registry_failed',
            labelKey: 'smartScan.list.signalRegistryFailed',
            severity: 'danger',
            chipClass: DANGER_SIGNAL_CLASS,
            icon: 'fact_check',
        });
    } else if (failed && signals.length === 0) {
        signals.push({
            code: 'scan_failed',
            labelKey: 'smartScan.list.signalScanFailed',
            severity: 'danger',
            chipClass: DANGER_SIGNAL_CLASS,
            icon: 'error_outline',
        });
    }

    return signals;
}

export function summarizeScanMetrics(
    summary: ScanListSummaryResponse | null,
    fallbackScans: DocumentValidation[] = [],
    fallbackTotal = 0
): ScanListMetrics {
    if (summary) {
        const bs = summary.byStatus || {};
        const active = (bs['ACTIVE'] ?? 0) + (bs['ACTIVE_BUT_UNVERIFIED'] ?? 0);
        const assessing = bs['ASSESSING'] ?? 0;
        const needsReview = bs['NEEDS_MANUAL_VERIFICATION'] ?? 0;
        const failed = (bs['FAILED'] ?? 0) + (bs['NOT_FOUND'] ?? 0);
        const expired = bs['EXPIRED'] ?? 0;
        const total = summary.total ?? 0;
        const activeRatePercent = total > 0 ? Math.round((active / total) * 100) : 0;

        return {
            total,
            active,
            assessing,
            needsReview,
            failed,
            expired,
            inReviewOrAssessing: assessing + needsReview,
            activeRatePercent,
            livenessChecked: summary.liveness?.checked ?? 0,
            livenessLive: summary.liveness?.live ?? 0,
            livenessSpoof: summary.liveness?.spoof ?? 0,
            tabCounts: {
                all: total,
                ACTIVE: active,
                ASSESSING: assessing,
                NEEDS_MANUAL_VERIFICATION: needsReview,
                FAILED: failed,
                EXPIRED: expired,
            },
        };
    }

    // Graceful fallback using loaded scans when summary endpoint hasn't responded yet
    const counts: Record<string, number> = {};
    let livenessChecked = 0;
    let livenessLive = 0;
    let livenessSpoof = 0;

    for (const scan of fallbackScans) {
        const st = (scan.status ?? '').toUpperCase();
        counts[st] = (counts[st] ?? 0) + 1;
        const liv = resolveDocumentLivenessObject(scan.documentLiveness);
        if (liv) {
            livenessChecked += 1;
            if (liv.isLive) livenessLive += 1;
            else livenessSpoof += 1;
        }
    }

    const active = (counts['ACTIVE'] ?? 0) + (counts['ACTIVE_BUT_UNVERIFIED'] ?? 0);
    const assessing = counts['ASSESSING'] ?? 0;
    const needsReview = counts['NEEDS_MANUAL_VERIFICATION'] ?? 0;
    const failed = (counts['FAILED'] ?? 0) + (counts['NOT_FOUND'] ?? 0);
    const expired = counts['EXPIRED'] ?? 0;
    const total = fallbackTotal || fallbackScans.length;
    const denom = fallbackScans.length || total;
    const activeRatePercent = denom > 0 ? Math.round((active / denom) * 100) : 0;

    return {
        total,
        active,
        assessing,
        needsReview,
        failed,
        expired,
        inReviewOrAssessing: assessing + needsReview,
        activeRatePercent,
        livenessChecked,
        livenessLive,
        livenessSpoof,
        tabCounts: {
            all: total,
            ACTIVE: active,
            ASSESSING: assessing,
            NEEDS_MANUAL_VERIFICATION: needsReview,
            FAILED: failed,
            EXPIRED: expired,
        },
    };
}
