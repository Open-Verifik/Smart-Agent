import type {
    DocumentLivenessCalibration,
    DocumentLivenessResult,
    DocumentLivenessRunConfig,
    RunDocumentLivenessRequest,
} from '../smart-scan.types';

export type ForensicPipelineKey =
    | 'screenReplay'
    | 'printedCopy'
    | 'portraitSubstitution'
    | 'digitalManipulation';

export interface ForensicPipelineView {
    key: ForensicPipelineKey;
    labelKey: string;
    descKey: string;
    icon: string;
    enabled: boolean;
    probabilityPercent: number;
    thresholdPercent: number;
    calibration: DocumentLivenessCalibration;
    passed: boolean;
    warnings: string[];
    errors: string[];
}

export const CALIBRATION_THRESHOLDS: Readonly<Record<DocumentLivenessCalibration, number>> = {
    SOFT: 35,
    REGULAR: 50,
    HARD: 70,
};

const QUALITY_WARNING_LABELS: Readonly<Record<string, string>> = {
    DOCUMENT_CROPPED: 'Document borders cropped',
    COLORLESS_DOCUMENT: 'Grayscale / colorless capture',
    LOW_RESOLUTION: 'Low image resolution',
    BLURRY_IMAGE: 'Motion or focus blur detected',
    GLARE_DETECTED: 'Specular glare detected',
    TOO_DARK: 'Underexposed / low light',
    TOO_BRIGHT: 'Overexposed capture',
};

export function normalizeLivenessPercent(value: unknown): number {
    const num = Number(value);
    if (!Number.isFinite(num) || num <= 0) return 0;
    const pct = num > 1 ? num : num * 100;
    return Math.max(0, Math.min(100, Math.round(pct)));
}

export function resolveCalibration(raw?: string | null): DocumentLivenessCalibration {
    const upper = String(raw || 'REGULAR').toUpperCase();
    if (upper === 'SOFT' || upper === 'HARD' || upper === 'REGULAR') return upper;
    return 'REGULAR';
}

export function buildDefaultLivenessConfig(enabled = false): DocumentLivenessRunConfig {
    return {
        enabled,
        validateScreenReplay: true,
        validatePrintedCopy: true,
        validatePortraitSubstitution: true,
        validateDigitalManipulation: true,
        calibration: 'REGULAR',
        includeForensicReport: true,
        ignoreDocumentCroppedValidation: false,
        ignoreColourLessValidation: false,
    };
}

export function countEnabledPipelines(config: DocumentLivenessRunConfig): number {
    return (
        (config.validateScreenReplay ? 1 : 0) +
        (config.validatePrintedCopy ? 1 : 0) +
        (config.validatePortraitSubstitution ? 1 : 0) +
        (config.validateDigitalManipulation ? 1 : 0)
    );
}

export function buildLivenessRequestPayload(
    image: string,
    config: DocumentLivenessRunConfig,
    documentValidationId?: string
): RunDocumentLivenessRequest {
    const cal = resolveCalibration(config.calibration);
    return {
        image,
        ...(documentValidationId ? { documentValidationId } : {}),
        saveImage: false,
        validateScreenReplay: config.validateScreenReplay,
        validatePrintedCopy: config.validatePrintedCopy,
        validatePortraitSubstitution: config.validatePortraitSubstitution,
        validateDigitalManipulation: config.validateDigitalManipulation,
        screenReplayCalibration: cal,
        printedCopyCalibration: cal,
        portraitSubstitutionCalibration: cal,
        digitalManipulationCalibration: cal,
        ignoreDocumentCroppedValidation: config.ignoreDocumentCroppedValidation,
        ignoreColourLessValidation: config.ignoreColourLessValidation,
        includeForensicReport: config.includeForensicReport,
    };
}

export function resolveDocumentLivenessObject(
    value: DocumentLivenessResult | string | null | undefined
): DocumentLivenessResult | null {
    if (!value || typeof value === 'string') return null;
    if (typeof value !== 'object') return null;
    return value;
}

export function buildForensicPipelines(
    liveness: DocumentLivenessResult | null | undefined
): ForensicPipelineView[] {
    if (!liveness) return [];

    const defs: Array<{
        key: ForensicPipelineKey;
        labelKey: string;
        descKey: string;
        icon: string;
        enabled: boolean;
        prob: unknown;
        score: unknown;
        calibration?: string;
        warnings?: string[];
        errors?: string[];
    }> = [
        {
            key: 'screenReplay',
            labelKey: 'smartScan.liveness.pipeline.screenReplay',
            descKey: 'smartScan.liveness.pipeline.screenReplayDesc',
            icon: 'screenshot_monitor',
            enabled: Boolean(liveness.validateScreenReplay),
            prob: liveness.screenReplayProbability ?? liveness.decisionConfidence?.['screenReplay'],
            score: liveness.sreenReplayScore,
            calibration: liveness.screenReplayCalibration ?? liveness.sreenReplayCalibration,
            warnings: liveness.screenReplayWarnings,
            errors: liveness.screenReplayErrors,
        },
        {
            key: 'printedCopy',
            labelKey: 'smartScan.liveness.pipeline.printedCopy',
            descKey: 'smartScan.liveness.pipeline.printedCopyDesc',
            icon: 'print',
            enabled: Boolean(liveness.validatePrintedCopy),
            prob: liveness.printedCopyProbability ?? liveness.decisionConfidence?.['printedCopy'],
            score: liveness.printedCopyScore,
            calibration: liveness.printedCopyCalibration,
            warnings: liveness.printedCopyWarnings,
            errors: liveness.printedCopyErrors,
        },
        {
            key: 'portraitSubstitution',
            labelKey: 'smartScan.liveness.pipeline.portraitSubstitution',
            descKey: 'smartScan.liveness.pipeline.portraitSubstitutionDesc',
            icon: 'portrait',
            enabled: Boolean(liveness.validatePortraitSubstitution),
            prob: liveness.portraitSubstitutionProbability ?? liveness.decisionConfidence?.['portraitSubstitution'],
            score: liveness.portraitSubstitutionScore,
            calibration: liveness.portraitSubstitutionCalibration,
            warnings: liveness.portraitSubstitutionWarnings,
            errors: liveness.portraitSubstitutionErrors,
        },
        {
            key: 'digitalManipulation',
            labelKey: 'smartScan.liveness.pipeline.digitalManipulation',
            descKey: 'smartScan.liveness.pipeline.digitalManipulationDesc',
            icon: 'auto_fix_high',
            enabled: Boolean(liveness.validateDigitalManipulation),
            prob: liveness.digitalManipulationProbability ?? liveness.decisionConfidence?.['digitalManipulation'],
            score: liveness.digitalManipulationScore,
            calibration: liveness.digitalManipulationCalibration,
            warnings: liveness.digitalManipulationWarnings,
            errors: liveness.digitalManipulationErrors,
        },
    ];

    return defs.map((d) => {
        const calibration = resolveCalibration(d.calibration);
        const thresholdPercent = CALIBRATION_THRESHOLDS[calibration];
        // Prefer *Score (always liveness score across all providers & demo records); fall back to *Probability.
        const rawMetric = d.score != null && Number.isFinite(Number(d.score)) ? d.score : d.prob;
        const probabilityPercent = d.enabled ? normalizeLivenessPercent(rawMetric) : 0;
        const warnings = Array.isArray(d.warnings) ? d.warnings.filter(Boolean) : [];
        const errors = Array.isArray(d.errors) ? d.errors.filter(Boolean) : [];
        return {
            key: d.key,
            labelKey: d.labelKey,
            descKey: d.descKey,
            icon: d.icon,
            enabled: d.enabled,
            probabilityPercent,
            thresholdPercent,
            calibration,
            passed: d.enabled ? probabilityPercent >= thresholdPercent && errors.length === 0 : true,
            warnings,
            errors,
        };
    });
}

export function humanizeQualityWarning(code: string): string {
    const trimmed = String(code || '').trim();
    if (!trimmed) return '';
    const upper = trimmed.toUpperCase();
    if (QUALITY_WARNING_LABELS[upper]) return QUALITY_WARNING_LABELS[upper];
    return trimmed
        .replace(/[_-]+/g, ' ')
        .toLowerCase()
        .replace(/^./, (ch) => ch.toUpperCase());
}

export function sanitizeLivenessForRawJson(
    liveness: DocumentLivenessResult | null | undefined
): Record<string, unknown> | null {
    if (!liveness) return null;
    // Strip internal provider/upstream identifiers before rendering client-facing JSON
    const { ...copy } = liveness as Record<string, unknown>;
    delete copy['provider'];
    delete copy['rawResponse'];
    return copy;
}
