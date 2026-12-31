export interface DocumentValidationProjectRef {
    _id: string;
}

export interface DocumentValidationAppRegistrationRef {
    _id: string;
    project?: string | DocumentValidationProjectRef;
}

export interface DocumentValidationRetention {
    mode?: 'store' | 'ephemeral' | 'none';
    purgeAfter?: string | null;
    holdUntil?: string | null;
    webhookDeliveredAt?: string | null;
    purgedAt?: string | null;
    purgeReason?: string | null;
    purgeAttempts?: number;
}

export interface DocumentValidation {
    _id: string;
    documentType: string;
    documentNumber?: string;
    documentCategory?: string;
    country?: string;
    status: string;
    /** Why a failed scan failed. Can be a raw message: show it through `documentFailureReasonKey`. */
    failedReason?: string | null;
    validationMethod: string;
    url?: string;
    backUrl?: string;
    OCRExtraction?: Record<string, unknown>;
    fieldMapping?: {
        front?: Record<string, boolean>;
        back?: Record<string, boolean>;
    };
    requiresBackSide?: boolean;
    template?: string | { _id?: string };
    scanTemplate?: ScanTemplateSummary | null;
    createdAt?: string;
    updatedAt?: string;
    client?: string;
    project?: string | DocumentValidationProjectRef;
    projectFlow?: string | { _id: string };
    appRegistration?: string | DocumentValidationAppRegistrationRef | null;
    cost?: ScanCostBreakdown | null;
    creditsCharged?: number;
    smartCheck?: SmartCheckResult | null;
    scoreValidation?: (Partial<SmartCheckResult> & { ocrCreditsCharged?: number; creditsCharged?: number }) | null;
    retention?: DocumentValidationRetention;
    documentLiveness?: DocumentLivenessResult | string | null;
}

export type DocumentLivenessCalibration = 'SOFT' | 'REGULAR' | 'HARD';

export interface DocumentLivenessForensicRegion {
    region: string;
    finding: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | string;
}

export interface DocumentLivenessForensicAnalysis {
    summary?: string;
    suspiciousRegions?: DocumentLivenessForensicRegion[];
    visualIndicators?: string[];
    recommendation?: 'APPROVE' | 'MANUAL_REVIEW' | 'REJECT' | string;
}

export interface DocumentLivenessResult {
    _id?: string;
    documentValidation?: string;
    imageSaved?: boolean;
    imageUrl?: string | null;
    validateScreenReplay?: boolean;
    validatePrintedCopy?: boolean;
    validatePortraitSubstitution?: boolean;
    validateDigitalManipulation?: boolean;
    sreenReplayScore?: number;
    printedCopyScore?: number;
    portraitSubstitutionScore?: number;
    digitalManipulationScore?: number;
    screenReplayProbability?: number;
    printedCopyProbability?: number;
    portraitSubstitutionProbability?: number;
    digitalManipulationProbability?: number;
    sreenReplayCalibration?: DocumentLivenessCalibration;
    screenReplayCalibration?: DocumentLivenessCalibration;
    printedCopyCalibration?: DocumentLivenessCalibration;
    portraitSubstitutionCalibration?: DocumentLivenessCalibration;
    digitalManipulationCalibration?: DocumentLivenessCalibration;
    ignoreDocumentCroppedValidation?: boolean;
    ignoreColourLessValidation?: boolean;
    screenReplayWarnings?: string[];
    printedCopyWarnings?: string[];
    portraitSubstitutionWarnings?: string[];
    digitalManipulationWarnings?: string[];
    screenReplayErrors?: string[];
    printedCopyErrors?: string[];
    portraitSubstitutionErrors?: string[];
    digitalManipulationErrors?: string[];
    aggregatedScore?: number;
    isLive?: boolean;
    aggregateWarnings?: string[];
    decisionConfidence?: Record<string, number>;
    forensicAnalysis?: DocumentLivenessForensicAnalysis | null;
    chargesCount?: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface DocumentLivenessRunConfig {
    enabled: boolean;
    validateScreenReplay: boolean;
    validatePrintedCopy: boolean;
    validatePortraitSubstitution: boolean;
    validateDigitalManipulation: boolean;
    calibration: DocumentLivenessCalibration;
    includeForensicReport: boolean;
    ignoreDocumentCroppedValidation: boolean;
    ignoreColourLessValidation: boolean;
}

export interface RunDocumentLivenessRequest {
    image: string;
    documentValidationId?: string;
    saveImage?: boolean;
    validateScreenReplay: boolean;
    validatePrintedCopy: boolean;
    validatePortraitSubstitution: boolean;
    validateDigitalManipulation: boolean;
    screenReplayCalibration: DocumentLivenessCalibration;
    printedCopyCalibration: DocumentLivenessCalibration;
    portraitSubstitutionCalibration: DocumentLivenessCalibration;
    digitalManipulationCalibration: DocumentLivenessCalibration;
    ignoreDocumentCroppedValidation?: boolean;
    ignoreColourLessValidation?: boolean;
    includeForensicReport?: boolean;
}

export interface ScanCostBreakdown {
    ocr?: number;
    smartCheck?: number;
    documentLiveness?: number;
    total?: number;
}

/**
 * Builds the project records detail link for a scan when it was created
 * inside an enrollment flow. Returns `null` for standalone / demo scans
 * (no `appRegistration`) or when the project id cannot be resolved.
 */
export const resolveEnrollmentRecordLink = (
    scan: DocumentValidation | null | undefined
): { projectId: string; recordId: string } | null => {
    if (!scan) return null;

    const ar = scan.appRegistration;
    const recordId = typeof ar === 'string' ? ar : ar?._id;
    if (!recordId) return null;

    const fromScan =
        typeof scan.project === 'string' ? scan.project : scan.project?._id;
    const fromAr =
        ar && typeof ar !== 'string'
            ? typeof ar.project === 'string'
                ? ar.project
                : ar.project?._id
            : undefined;
    const projectId = fromScan || fromAr;
    if (!projectId) return null;

    return { projectId, recordId };
};

export interface DocumentValidationResponse {
    data: DocumentValidation[] | DocumentValidation;
    total?: number;
    limit?: number;
    page?: number;
    pages?: number;
}

export interface DocumentType {
    _id: string;
    name: string;
    code: string;
    country: string;
    category: string;
    status?: string;
    fields?: DocumentTypeField[];
    frontImage?: string;
    backImage?: string;
    version?: string | null;
    client?: string | null;
    appFeature?: string | { _id?: string; code?: string; name?: string; url?: string } | null;
    smartCheckFieldMap?: Array<{ mapKey?: string; dependencyField?: string; literal?: string }>;
    promptTemplate?: PromptTemplate;
}

export interface ScanTemplateSummary {
    _id?: string;
    name: string;
    owned: boolean;
    requiresBackSide: boolean;
    fields: DocumentTypeField[];
    source: 'saved' | 'current';
}

export interface RecentDocumentType {
    lastUsedAt: string;
    country: string;
    owned: boolean;
    documentType: DocumentType;
}

export interface DocumentTypeField {
    page: number;
    mapKey: string;
    name: string;
    type: string;
}

export interface PromptTemplate {
    _id: string;
    name: string;
    description?: string;
    country?: string;
    documentCategory?: string;
    documentType?: DocumentType | string | null;
    documentTypes?: string[];
    fields: DocumentTypeField[];
    prompt?: string;
    requiresBackSide?: boolean;
    format?: string;
    active?: boolean;
    /** Present on templates created for a client account. System templates omit it. */
    client?: string | { _id?: string } | null;
    system?: boolean;
}

export interface ScanRequest {
    documentType: string;
    image: string;
    backImage?: string;
    template?: string;
}

export interface DocumentClassification {
    requestedDocumentType: string;
    detectedDocumentType: string;
    detectedDocumentName: string;
    isMatch: boolean;
    confidence: number;
    reason: string;
}

export interface SmartCheckResult {
    status: 'completed' | 'failed' | 'skipped';
    reason?: string;
    missing?: string[];
    featureCode?: string;
    featureName?: string;
    featureUrl?: string;
    method?: string;
    params?: Record<string, unknown>;
    creditsCharged?: number;
    httpStatus?: number;
    data?: unknown;
    error?: { code?: string; message?: string } | null;
}

export interface AppFeatureOption {
    _id: string;
    code: string;
    name: string;
    nameES?: string;
    url?: string;
    method?: string;
    description?: string;
    price?: number;
    country?: string;
    baseCategory?: string;
    smartCheckEnabled?: boolean;
    dependencies?: Array<{ field: string; required?: boolean; type?: string; enum?: string[] | null; description?: string | null }>;
}

export interface ScanResult {
    _id?: string;
    documentType: string;
    documentNumber?: string;
    OCRExtraction?: Record<string, unknown> & {
        documentClassification?: DocumentClassification;
    };
    status?: string;
    url?: string;
    backUrl?: string;
    cost?: ScanCostBreakdown | null;
    creditsCharged?: number;
    smartCheck?: SmartCheckResult | null;
    fieldMapping?: {
        front?: Record<string, boolean>;
        back?: Record<string, boolean>;
    };
    retention?: DocumentValidationRetention;
    documentLiveness?: DocumentLivenessResult | string | null;
}
