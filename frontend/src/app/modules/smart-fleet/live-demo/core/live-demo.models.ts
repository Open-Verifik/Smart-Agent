export type DemoVertical = 'ridesharing' | 'logistics';

export type DemoViewMode = '3d' | '2d';

export type DemoLang = 'en' | 'es';

export type ScenarioId =
    | 'happy-path'
    | 'high-watch'
    | 'impostor-blocked'
    | 'logistics-hub';

export type TrustTier =
    | 'daily'
    | 'every-2-days'
    | 'weekly'
    | 'monthly'
    | 'locked';

export type PolicyCadence = 'every-shift' | 'daily' | 'every-2-days' | 'weekly';

export type RightPanelTab = 'driver' | 'policy' | 'roi' | 'flows';

export type FlowComparisonMode = 'linked' | 'smart-enroll' | 'human-authn';

export type PhoneStep = 'ocr' | 'encrypt' | 'decrypt';

export type DecryptOutcome =
    | 'idle'
    | 'scanning'
    | 'verified'
    | 'impostor-blocked';

export type LiveScanMode = 'enrolled' | 'impostor' | 'custom';

export type BlueprintStageId = 1 | 2 | 3 | 4;

export type TimelineEventType =
    | 'clean'
    | 'check'
    | 'step-down'
    | 'impostor-blocked'
    | 'recovered';

export type AlertSeverity = 'info' | 'warning' | 'danger' | 'success';

export interface OcrDocumentData {
    fullName: string;
    cedulaNumber: string;
    cedulaExpeditionCity: string;
    licenseNumber: string;
    licenseCategory: string;
    licenseExpiry: string;
    vehicleOwnershipCard: string;
    soatPolicyNumber: string;
    soatValidUntil: string;
    plate: string;
    vehicleModel: string;
    officialRegistryStatus: 'verified' | 'flagged';
    officialRegistryCheckDate: string;
    ocrConfidencePct: number;
}

export interface HumanIdPublicMetadata {
    issuer: string;
    country: string;
    city: string;
    schemaVersion: string;
    issuedAt: string;
    registryAnchor: string;
    vertical: DemoVertical;
}

export interface HumanIdCredential {
    credentialId: string;
    entropyHash: string;
    publicMetadata: HumanIdPublicMetadata;
    encryptedPayloadPreview: string;
    ephemeralKeySnippet: string;
    zkProofHash: string;
    biometricsStored: 0;
    encryptionSuite: string;
    decryptLatencyMs: number;
    livenessScorePct: number;
}

export interface TimelineDayPoint {
    day: number;
    tier: TrustTier;
    trustScore: number;
    eventType: TimelineEventType;
    checkPerformed: boolean;
    noteEn: string;
    noteEs: string;
}

export interface LogisticsMilestone {
    id: string;
    labelEn: string;
    labelEs: string;
    status: 'completed' | 'active' | 'pending' | 'blocked';
}

export interface DriverScenarioProfile {
    id: ScenarioId;
    code: '01' | '02' | '03' | '04';
    vertical: DemoVertical;
    titleEn: string;
    titleEs: string;
    subtitleEn: string;
    subtitleEs: string;
    driverName: string;
    avatarInitials: string;
    avatarColor: string;
    avatarUrl: string;
    impostorAvatarUrl: string;
    rating: number;
    partnerTypeEn: string;
    partnerTypeEs: string;
    vehicleType: 'sedan' | 'van';
    plate: string;
    routeOrigin: string;
    routeDestination: string;
    verificationGateEn: string;
    verificationGateEs: string;
    defaultDay: number;
    defaultStage: BlueprintStageId;
    defaultRightTab: RightPanelTab;
    defaultDecryptOutcome: DecryptOutcome;
    initialTrustScore: number;
    trustCurveCeiling: number;
    trustCurveTau: number;
    impostorDay: number | null;
    watchFlagsEn: string[];
    watchFlagsEs: string[];
    ocrDocument: OcrDocumentData;
    credential: HumanIdCredential;
    logisticsMilestones?: LogisticsMilestone[];
}

export interface AdaptivePolicyConfig {
    cleanStreakDays: number;
    twoDayThreshold: number;
    weeklyThreshold: number;
    monthlyThreshold: number;
    autoEscalateOnAnomaly: boolean;
    newDriverCadence: PolicyCadence;
}

export interface RoiInputs {
    fleetSize: number;
    highWatchPct: number;
    monthlyTierPct: number;
}

export interface RoiMetrics {
    legacyCostPerDriver: number;
    verifikCostPerDriver: number;
    savingsPerDriver: number;
    reductionPct: number;
    legacyMonthlyTotalUsd: number;
    verifikMonthlyTotalUsd: number;
    monthlySavingsUsd: number;
    annualSavingsUsd: number;
    avoidedRegistryCalls: number;
    avoidedFaceMatchCalls: number;
    midTierPct: number;
}

export interface LiveDemoAlert {
    id: string;
    severity: AlertSeverity;
    titleEn: string;
    titleEs: string;
    detailEn: string;
    detailEs: string;
    timestampLabel: string;
}

export interface DriverRuntimeStats {
    livenessPct: number;
    biometricsStored: 0;
    kycCostReductionPct: number;
    decryptSeconds: number;
    trustScore: number;
    tier: TrustTier;
    cleanStreakDays: number;
    shiftAllowed: boolean;
    checksThisMonth: number;
    activeFleetNodes: number;
    activeVansEnRoute: number;
}

export interface SeededWorkspaceSummary {
    seeded: boolean;
    smartEnrollProjectId: string | null;
    smartEnrollProjectName: string | null;
    humanAuthnProjectId: string | null;
    humanAuthnProjectName: string | null;
}

export interface LiveDemoScenarioCryptoSummary {
    recordId: string;
    humanIdPreview: string;
    biometricsStored: 0;
    publicData: Record<string, string>;
    smartEnrollAppRegId: string | null;
    humanAuthnAppRegId: string | null;
    zelfKeyIssued: boolean;
}

export interface LiveDemoBootstrapResponse {
    ready: boolean;
    mode: 'real-humanid-crypto';
    seededWorkspace: SeededWorkspaceSummary | null;
    scenarios: Partial<Record<ScenarioId, LiveDemoScenarioCryptoSummary>>;
}

export interface LiveDemoDecryptRequest {
    scenarioId: ScenarioId;
    faceBase64: string;
    customHumanId?: string;
}

export interface LiveDemoDecryptResult {
    verified: boolean;
    mode: 'real-humanid-crypto';
    latencyMs: number;
    recordId: string | null;
    difficulty?: string | number | null;
    decryptedPublicData?: Record<string, string> | null;
    decryptedMetadata?: Record<string, string> | null;
    errorCode?: string | null;
    errorMessage?: string | null;
    biometricsStored: 0;
    linkedSmartEnrollAppRegId?: string | null;
    linkedHumanAuthnAppRegId?: string | null;
}

export interface LiveDemoPreviewRequest {
    scenarioId: ScenarioId;
    customHumanId?: string;
}

export interface LiveDemoPreviewResult {
    mode: 'real-humanid-crypto';
    recordId: string | null;
    humanIdPreview: string;
    publicData: Record<string, string>;
    latencyMs: number;
    biometricsStored?: 0;
    linkedSmartEnrollAppRegId?: string | null;
    linkedHumanAuthnAppRegId?: string | null;
}

export interface LiveDemoEnrollSessionRequest {
    faceBase64: string;
    fullName: string;
    plate: string;
}

export interface LiveDemoEnrollSessionResponse {
    enrolled?: boolean;
    mode: 'real-humanid-crypto';
    humanID: string;
    humanIdPreview: string;
    recordId: string;
    publicData: Record<string, string>;
    latencyMs: number;
    biometricsStored: 0;
}

export interface SessionHumanIdState {
    humanID: string;
    humanIdPreview: string;
    recordId: string;
    fullName: string;
    plate: string;
    photoDataUrl: string;
    publicData: Record<string, string>;
    createdAt: string;
}
