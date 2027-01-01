import type { EnrollProject, EnrollProjectBranding, EnrollProjectMember } from '../../smart-enroll/projects/smart-enroll-projects.types';

export type AccessSource =
    | 'API'
    | 'CSV'
    | 'NONE'
    | 'SMART_ENROLL'
    | 'HUMAN_AUTHN'
    | 'VERIFIK_PROJECTS'
    | null;

export type SmartAccessLinkedProject = {
    project: string;
    flowType?: 'SMART_ENROLL' | 'HUMAN_AUTHN' | 'onboarding' | 'humanAuthn';
    target?: 'VERIFIK_PROJECT' | 'personal' | 'business';
    allowSignUpRedirect?: boolean;
};

export type SmartAccessLoginSettings = {
    email?: boolean;
    emailGateway?: string;
    faceLiveness?: boolean;
    phone?: boolean;
    phoneGateway?: string;
    livenessMinScore?: number;
    searchMode?: string;
    searchMinScore?: number;
    showFaceLivenessRecommendation?: boolean;
    allowPasskeys?: boolean;
    requireBiometricStepUp?: boolean;
    allowDirectHumanIdInput?: boolean;
    /** HumanID sign-in is offered. It needs a linked SmartEnroll project that issues the HumanIDs. */
    humanId?: boolean;
    /** How HumanID sign-ins are charged. Missing means per active user. */
    humanIdBilling?: 'active_user' | 'per_check';
    /** One sign-in that asks for the passkey and a live HumanID. Needs both methods on. */
    combinedSignIn?: 'off' | 'passkey_and_humanid';
    /** With the combined sign-in, a person without a passkey saves their first one after their HumanID. */
    combinedSignInFirstPasskey?: boolean;
    magicLink?: boolean;
    magicLinkTtlSeconds?: number;
    magicLinkSameBrowser?: boolean;
    mfaPolicy?: 'off' | 'optional' | 'required';
    mfaIssuer?: string;
    /** How the hosted sign-in looks. Missing means classic. */
    signInDesign?: 'classic' | 'door';
    /** The door greets a person who signed in before on that browser. Missing means yes. */
    rememberLastSignIn?: boolean;
    /** The hosted page gives everyone the same answer. Missing means off. */
    neutralSignInMessages?: boolean;
};

export type SmartAccessSecurity = {
    apiTestType?: string;
    apiTestValue?: string;
    apiUrl?: string;
    source?: AccessSource;
    strategy?: string;
    linkedProjects?: SmartAccessLinkedProject[];
    primarySignUpProject?: string | null;
};

export type SmartAccessFlowIntegrations = {
    redirectUrl?: string;
    webhook?: string | null;
};

export interface LinkedProjectMeta {
    _id: string;
    name?: string;
    status?: string;
    flowType?: 'onboarding' | 'humanAuthn';
    target?: 'personal' | 'business';
    allowSignUpRedirect?: boolean;
    isPrimarySignUp?: boolean;
    hasFaceCollection?: boolean;
    humanAuthn?: {
        mode?: string;
        outputFormat?: string;
        storageProvider?: string;
    };
}

export type SmartAccessSessionSettings = {
    accessTokenTtlSeconds?: number;
    sessionTtlSeconds?: number;
    idleTimeoutSeconds?: number;
    maxActiveSessions?: number;
    singleSessionOnly?: boolean;
};

export interface AuthUserIdentity {
    provider: string;
    providerId: string;
    verified?: boolean;
    linkedAt?: string;
}

export interface AuthUserRow {
    _id: string;
    client?: string;
    project?: string;
    email?: string;
    emailVerified?: boolean;
    phone?: string;
    countryCode?: string;
    phoneVerified?: boolean;
    fullName?: string;
    externalUserId?: string;
    status: 'active' | 'blocked';
    blockedAt?: string | null;
    blockedReason?: string;
    mfaEnabled?: boolean;
    identities?: AuthUserIdentity[];
    lastLoginAt?: string | null;
    lastLoginMethod?: string | null;
    loginCount?: number;
    activeSessionCount?: number;
    createdAt?: string;
}

/** A list of people that several projects share. */
export interface AuthDirectory {
    _id: string;
    name: string;
    createdAt?: string;
    /** The projects this account member can see. */
    projects: { _id: string; name: string; status?: string }[];
    projectCount: number;
    peopleCount: number;
}

export interface AuthDirectoryAddPreview {
    canAdd: boolean;
    peopleCount: number;
    matchCount: number;
    matches: { _id: string; fullName?: string; email?: string; phone?: string }[];
}

export interface AuthDirectoryRemovePreview {
    returning: number;
    returningButUsedElsewhere: number;
    stayingButUsedHere: number;
}

export interface AuthSessionRow {
    _id: string;
    client?: string;
    project?: string;
    authUser?: AuthUserRow | string;
    appLogin?: string | null;
    jti: string;
    amr?: string[];
    acr?: string;
    ipAddress?: string;
    userAgent?: string;
    deviceInfo?: {
        browser?: string;
        os?: string;
        device?: string;
    };
    status: 'active' | 'revoked' | 'expired';
    lastActivityAt?: string;
    expiresAt: string;
    revokedAt?: string | null;
    revokedReason?: string;
    createdAt?: string;
}

export interface PasskeyCredentialRow {
    _id: string;
    client?: string;
    project?: string;
    authUser?: AuthUserRow | string;
    credentialId: string;
    deviceType?: string;
    backedUp?: boolean;
    rpId?: string;
    deviceName?: string;
    lastUsedAt?: string | null;
    revokedAt?: string | null;
    status: 'active' | 'revoked';
    createdAt?: string;
}

export interface SmartAccessOidcClientConfig {
    projectFlowId: string;
    projectId: string;
    enabled: boolean;
    clientId: string;
    hasClientSecret: boolean;
    clientSecretPreview?: string;
    redirectUris: string[];
    postLogoutRedirectUris: string[];
    allowedScopes: string[];
    requirePkce: boolean;
    idTokenTtlSeconds: number;
    refreshTokenTtlSeconds: number;
    discoveryUrl: string;
    jwksUri: string;
    authorizeUrl: string;
    tokenUrl: string;
}

export interface SmartAccessWebhookSigningConfig {
    projectFlowId: string;
    projectId: string | null;
    webhookId: string | null;
    webhookName: string;
    webhookUrl: string;
    webhookActive: boolean;
    hasSigningSecret: boolean;
    signingSecretPreview: string;
    subscribedEvents: string[];
    availableEvents: string[];
}

export interface SmartAccessWebhookTestResult {
    delivered: boolean;
    skipped: boolean;
    eventId?: string;
    eventType?: string;
    signed?: boolean;
    statusCode?: number | null;
    webhookUrl?: string;
    error?: string;
}

export interface SmartAccessWebhookOption {
    _id: string;
    name?: string;
    url?: string;
    isActive?: boolean;
    projectFlow?: Array<
        | string
        | {
              _id?: string;
              name?: string;
              type?: string;
              project?: string | { _id?: string; name?: string };
          }
    >;
}

export interface SmartAccessWebhookConnectedEvent {
    webhookSigning: SmartAccessWebhookSigningConfig;
    rotatedSecret?: string | null;
    webhookId?: string | null;
    webhookUrl?: string;
    webhookName?: string;
}

export type AuthProtectionPolicyAction = 'off' | 'log' | 'challenge' | 'verify' | 'block';

export interface SmartAccessAuthProtectionConfig {
    projectFlowId: string;
    projectId: string | null;
    attackModeActive: boolean;
    attackMode: {
        enabled: boolean;
        until: string | null;
        blockOtp: boolean;
        pauseNewSignups: boolean;
        blockRiskyNetworks: boolean;
    };
    policies: {
        botDetection: { action: AuthProtectionPolicyAction; threshold: number };
        credentialStuffing: { action: AuthProtectionPolicyAction; maxDistinctAccounts: number; windowMinutes: number };
        bruteForce: { action: AuthProtectionPolicyAction; maxAttempts: number; lockoutMinutes: number };
        disposableEmail: { action: AuthProtectionPolicyAction };
        riskyNetwork: { action: AuthProtectionPolicyAction };
        impossibleTravel: { action: AuthProtectionPolicyAction; minDistanceKm: number; maxSpeedKmh: number };
    };
    deviceTracking: {
        enabled: boolean;
        alertOnNewDevice: boolean;
        detectDuplicatedDevices: boolean;
    };
    stats?: {
        blockedDevicesCount: number;
        recentRiskEvents24h: number;
    };
}

export interface AuthDeviceRow {
    _id: string;
    fingerprintHash: string;
    deviceLabel?: string;
    userAgent?: string;
    deviceInfo?: {
        browser?: string;
        os?: string;
        device?: string;
    };
    status: 'trusted' | 'blocked';
    blockedReason?: string;
    lastIp?: string;
    lastGeo?: {
        lat?: number | null;
        lng?: number | null;
        country?: string;
        city?: string;
    };
    duplicatedDevice?: boolean;
    associatedUsers?: string[];
    loginCount?: number;
    lastSeenAt?: string;
    authUser?: AuthUserRow | string;
}

export interface AuthRiskTriggeredPolicy {
    policy: string;
    action: string;
    reason: string;
    score?: number;
}

export interface AuthRiskEventRow {
    _id: string;
    client?: string;
    project?: string;
    projectFlow?: string | null;
    authUser?: string | null;
    method?: string;
    identifierHash?: string;
    fingerprintHash?: string;
    ipAddress?: string;
    geo?: {
        lat?: number | null;
        lng?: number | null;
        country?: string;
        city?: string;
    };
    decision: 'allow' | 'log' | 'challenge' | 'block' | 'verify';
    botScore?: number;
    attackModeActive?: boolean;
    triggeredPolicies?: AuthRiskTriggeredPolicy[];
    createdAt?: string;
}

export type StepUpMethod = 'totp' | 'passkey' | 'face_liveness' | 'human_id' | 'kyc';

export interface CreateStepUpChallengePayload {
    projectId: string;
    projectFlowId?: string;
    authUserId?: string;
    externalUserId?: string;
    email?: string;
    actionType: string;
    actionMetadata?: Record<string, unknown>;
    allowedMethods?: StepUpMethod[];
    returnUrl?: string;
    ttlSeconds?: number;
}

export interface StepUpChallengeResponse {
    challengeId: string;
    status: 'pending' | 'completed' | 'expired' | 'failed';
    projectId: string;
    projectFlowId: string | null;
    authUserId: string | null;
    externalUserId: string | null;
    actionType: string;
    actionHash: string;
    actionMetadata?: Record<string, unknown>;
    allowedMethods: StepUpMethod[];
    returnUrl?: string;
    verifiedMethod?: string | null;
    verifiedAt?: string | null;
    amr?: string[];
    expiresAt: string;
    challengeUrl?: string;
    sandbox?: boolean;
}

export interface VerifyStepUpProofPayload {
    proofToken: string;
    expectedActionType?: string;
    expectedActionHash?: string;
    expectedActionMetadata?: Record<string, unknown>;
    expectedSub?: string;
}

export interface VerifyStepUpProofResponse {
    valid: boolean;
    challengeId: string;
    sub: string;
    actionType: string;
    actionHash: string;
    verifiedMethod: string;
    amr: string[];
    acr: string;
    verifiedAt: string | null;
    sandbox?: boolean;
}

export interface SmartAccessUsageSummary {
    period: string;
    projectId: string | null;
    sandboxMode: boolean;
    plan: {
        name: string;
        code: string;
        billingModel: string;
        mauIncluded: number;
        mauOveragePrice: number;
        biometricStepUpPrice: number;
    };
    live: {
        totalLogins: number;
        uniqueMau: number;
        /** People counted against the free amount: `uniqueMau` without HumanID people. */
        billableUniqueMau?: number;
        /** People who signed in with HumanID, not counted against the free amount. */
        waivedByHumanIdMau?: number;
        returningMau: number;
        stepUpCompleted: number;
        biometricAddOnUses: number;
        overageMau: number;
        mauUtilizationPct: number;
        estimatedOverageUsd: number;
        methodCounts: Record<string, number>;
    };
    sandbox: {
        totalLogins: number;
        stepUpCompleted: number;
        biometricAddOnUses: number;
        methodCounts: Record<string, number>;
    };
    /** HumanID charges of the period. Missing on an API that does not report them yet. */
    humanId?: {
        activeUsers: number;
        checks: number;
        amount: number;
    };
}

export interface AccessProjectFlow {
    _id: string;
    name?: string;
    status?: string;
    type?: string;
    version?: number;
    loginSettings?: SmartAccessLoginSettings;
    sessionSettings?: SmartAccessSessionSettings;
    integrations?: SmartAccessFlowIntegrations;
    /** Where older projects kept the address. The owner's current choice is `integrations.redirectUrl`. */
    redirectUrl?: string;
    security?: SmartAccessSecurity;
    linkedProjectsMeta?: LinkedProjectMeta[];
    onboardingSettings?: { verifyStyle?: string };
    emailTemplates?: Record<string, Record<string, unknown>>;
    emailTemplateDesign?: 'standard' | 'custom' | 'tcc';
    isTccOtpEmailClient?: boolean;
}

/** Project list row with at least one `login` v3 flow. */
export interface AccessProject extends Omit<EnrollProject, 'projectFlows'> {
    projectFlows?: AccessProjectFlow[];
    status?: string;
    /** Wizard step to reopen. `4` means the setup wizard was finished. */
    currentStep?: number;
    /** Highest step reached. `0` means this project predates draft resume. */
    lastStep?: number;
}

export interface AppLoginValidationSummary {
    _id?: string;
    status?: string;
    email?: string;
    phone?: string;
    countryCode?: string;
    ipAddress?: string;
    failedAttempts?: number;
    livenessScore?: number;
    failedReason?: string;
    url?: string;
}

export interface AppLoginAccessControlLog {
    _id?: string;
    city?: string;
    country?: string;
    country_code?: string;
    state?: string;
    lat?: string;
    lng?: string;
    device?: {
        id?: string;
        brand?: string;
        model?: string;
        type?: string;
    };
}

export interface AppLoginRow {
    _id: string;
    createdAt?: string;
    updatedAt?: string;
    status?: string;
    name?: string;
    email?: string;
    phone?: string;
    type?: string;
    accessMode?: string;
    sourceType?: 'smartEnroll' | 'smartBusiness' | 'humanAuthn' | 'csvWhitelist' | 'apiWhitelist' | 'open' | 'legacy' | string;
    sourceProject?: string | { _id: string; name?: string; type?: string; target?: string };
    sourceProjectFlow?: string | { _id: string };
    appRegistration?: string | { _id: string; name?: string; status?: string };
    businessRegistration?: string | { _id: string; companyName?: string; status?: string };
    authUser?: string | AuthUserRow | null;
    authSession?: string | AuthSessionRow | null;
    emailValidation?: AppLoginValidationSummary | null;
    phoneValidation?: AppLoginValidationSummary | null;
    biometricValidation?: AppLoginValidationSummary | null;
    accessControlLog?: AppLoginAccessControlLog | null;
    ipAddress?: string;
    userAgent?: string;
    failedReason?: string;
}

export interface AppLoginListFilters {
    search?: string;
    status?: string;
    sort?: string;
    createdFrom?: string;
    createdTo?: string;
}
