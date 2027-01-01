export type ProjectMemberRole = 'viewer' | 'editor' | 'admin' | 'owner';

export interface HumanAuthnFlowConfig {
    enabled?: boolean;
    mode?: 'standard' | 'active_user' | string;
    livenessAtCreation?: boolean;
    outputFormat?: 'string' | 'qrCode' | string;
    tolerance?: 'SOFT' | 'REGULAR' | 'HARDENED' | 'REGULAR_HARD' | 'REGULAR_SOFT' | string;
    compareMinScore?: number;
    verifierKey?: string;
    publicDataKeys?: string[];
}

export interface HumanAuthnStorageConfig {
    provider?: 'none' | 'cloud' | 'ipfs' | string;
}

export interface EnrollProjectFlow {
    _id: string;
    name?: string;
    status?: string;
    type?: string;
    version?: number;
    target?: 'personal' | 'business';
    emailTemplateDesign?: 'standard' | 'custom' | 'tcc';
    isTccOtpEmailClient?: boolean;
    emailTemplates?: Record<string, Record<string, unknown>>;
    signUpForm?: Record<string, unknown>;
    documents?: Record<string, unknown>;
    business?: Record<string, unknown>;
    representatives?: Record<string, unknown>;
    integrations?: Record<string, unknown>;
    steps?: Record<string, unknown>;
    onboardingSettings?: unknown;
    liveness?: Record<string, unknown>;
    humanAuthn?: HumanAuthnFlowConfig;
    storage?: HumanAuthnStorageConfig;
}

export interface EnrollProjectBranding {
    backgroundStyle?: string;
    logo?: string;
    image?: string;
    /** Legacy v2 names. */
    bgColor?: string;
    tabColor?: string;
    txtColor?: string;
    buttonTxtColor?: string;
    secondaryButtonColor?: string;
    secondaryButtonTextColor?: string;
    /** v3 wizard names. */
    backgroundColor?: string;
    textColor?: string;
    titleColor?: string;
    buttonColor?: string;
    buttonTextColor?: string;
    imageBackgroundColor?: string;
}

export interface EnrollStaffRef {
    _id: string;
    name?: string;
    email?: string;
    avatar?: string;
}

export interface EnrollProjectMember {
    _id: string;
    project: string;
    client?: string;
    staff?: EnrollStaffRef;
    role: ProjectMemberRole | string;
    status?: string;
    lastActive?: string;
    acceptedAt?: string | Date | null;
    bannedAt?: string | null;
    saving?: boolean;
    removing?: boolean;
}

export interface EnrollClientRef {
    _id: string;
    name?: string;
    email?: string;
    avatar?: string;
    updatedAt?: string;
}

export interface EnrollProjectDataProtection {
    name?: string;
    email?: string;
    address?: string;
    address2?: string;
    city?: string;
    country?: string;
    postalCode?: string;
}

export interface ProjectRetentionRuleConfig {
    mode?: 'store' | 'ephemeral' | 'none';
    retentionHours?: number | null;
}

export interface ProjectDataRetentionOverride {
    mode?: 'store' | 'ephemeral' | 'none';
    webhookHoldHours?: number;
    allowManualDelete?: boolean;
    types?: {
        documentImages?: ProjectRetentionRuleConfig;
        ocrExtraction?: ProjectRetentionRuleConfig;
        faceImages?: ProjectRetentionRuleConfig;
        documentLiveness?: ProjectRetentionRuleConfig;
        livenessResults?: ProjectRetentionRuleConfig;
        webhookPayloads?: ProjectRetentionRuleConfig;
        apiResponseLogs?: ProjectRetentionRuleConfig;
    };
    updatedAt?: string | Date;
}

export interface RecordRetentionInfo {
    mode?: 'store' | 'ephemeral' | 'none';
    purgeAfter?: string | Date | null;
    holdUntil?: string | Date | null;
    purgedAt?: string | Date | null;
    purgeReason?: string;
    purgeAttempts?: number;
}

export interface EnrollProject {
    _id: string;
    name?: string;
    version?: number;
    demoMode?: boolean;
    demoOTP?: string;
    allowedCountries?: string[];
    contactEmail?: string;
    defaultLanguage?: string;
    privacyUrl?: string;
    termsAndConditionsUrl?: string;
    target?: 'personal' | 'business';
    branding?: EnrollProjectBranding;
    dataProtection?: EnrollProjectDataProtection;
    dataRetention?: ProjectDataRetentionOverride | null;
    status?: string;
    currentStep?: number;
    lastStep?: number;
    projectFlows?: EnrollProjectFlow[];
    projectMembers?: EnrollProjectMember[];
    client?: EnrollClientRef | string;
    team?: string | { _id?: string; name?: string; color?: string } | null;
    visibility?: 'team' | 'workspace';
    createdAt?: string;
    updatedAt?: string;
    role?: string;
}

/** Minimal row when resolving project ids for a staff user */
export interface ProjectMemberLookupRow {
    project: string;
}

export interface AppRegistrationRow {
    _id: string;
    status?: string;
    createdAt?: string;
    updatedAt?: string;
    name?: string;
    email?: string;
    phone?: string;
    countryCode?: string;
    notes?: string;
    redFlags?: number;
    /**
     * Last step the enrollee reached. Records start on the literal `'1'` before any step is
     * reported, which reads as "never started".
     */
    currentStep?: string;
    /** Liveness selfie (`IdentityImage`) when populated */
    face?: { base64?: string; url?: string; retention?: RecordRetentionInfo } | null;
    emailValidation?: { email?: string; status?: string; updatedAt?: string; createdAt?: string };
    phoneValidation?: { phone?: string; countryCode?: string; status?: string; updatedAt?: string; createdAt?: string };
    biometricValidation?: {
        status?: string;
        livenessScore?: number;
        updatedAt?: string;
        response?: unknown;
        face?: { base64?: string; url?: string; retention?: RecordRetentionInfo } | null;
    };
    compareFaceVerification?:
        | ({
              status?: string;
              result?: {
                  score?: number;
                  passed?: boolean;
                  compare_min_score?: number;
              } | null;
          } & Record<string, unknown>)
        | Record<string, unknown>
        | null;
    informationValidation?: Record<string, unknown> | null;
    documentValidation?: string | Record<string, unknown> | null;
    failedDocumentValidations?: Array<string | Record<string, unknown>> | null;
    failedBiometricValidations?: Array<string | Record<string, unknown>> | null;
    zelfKey?:
        | ({
              issued?: boolean;
              recordId?: string;
              storage?: string;
              publicData?: Record<string, unknown>;
          } & Record<string, unknown>)
        | Record<string, unknown>
        | null;
    consentSession?: ConsentSessionDetail | null;
    retention?: RecordRetentionInfo | null;
}

export interface ConsentSessionDetail {
    _id?: string;
    status?: 'accepted' | 'failed';
    acceptedAt?: string;
    privacyPolicyUrl?: string;
    termsAndConditionsUrl?: string;
    createdAt?: string;
    updatedAt?: string;
    source?: 'signUpForm' | 'instructions' | 'kycInstructions';
}

/** Full app registration as returned by GET /v2/app-registrations/:id with deep populates */
export interface AppRegistrationDetail extends AppRegistrationRow {
    updatedAt?: string;
    email?: string;
    phone?: string;
    client?: string;
    project?: string;
    projectFlow?: EnrollProjectFlow & {
        liveness?: Record<string, unknown>;
        documents?: Record<string, unknown>;
        onboardingSettings?: Record<string, unknown>;
    };
    documentValidation?: Record<string, unknown> | null;
    documentFace?: Record<string, unknown> | null;
    compareFaceVerification?: Record<string, unknown> | null;
    face?: Record<string, unknown> | null;
    person?: { livenessScore?: number } | null;
    failedDocumentValidations?: Record<string, unknown>[] | null;
    failedBiometricValidations?: Record<string, unknown>[] | null;
    zelfKey?: Record<string, unknown> | null;
    /** Why the server sent a finished sign-up to manual review, for example `typed_name_mismatch`. */
    manualReviewReason?: string | null;
    /** Audit trail of manual status overrides (backend `AppRegistrationModule.sync` "adminOverride" step) */
    manualReviewLog?: ManualReviewLogEntry[] | null;
}

export type AppRegistrationStatus =
    | 'STARTED'
    | 'ONGOING'
    | 'COMPLETED_WITHOUT_KYC'
    | 'COMPLETED'
    | 'FAILED'
    | 'NEEDS_MANUAL_VERIFICATION'
    | 'EXPIRED';

/** The subset of statuses the SmartEnroll UI lets a reviewer pick when resolving/overriding a record */
export type ResolvableAppRegistrationStatus = 'COMPLETED' | 'COMPLETED_WITHOUT_KYC' | 'FAILED';

export interface ManualReviewLogEntry {
    /** `names` entries record a names decision and leave the status alone. */
    reviewType?: 'status' | 'names';
    previousStatus?: string;
    newStatus: string;
    note?: string;
    reviewedByClient?: { _id: string; name?: string; email?: string } | string | null;
    reviewedByStaff?: { _id: string; name?: string; email?: string } | string | null;
    createdAt?: string;
}

export interface AppRegistrationListFilters {
    /** Free-text term applied as OR across name/email/phone */
    search?: string;
    /** Single status enum value; 'all' or empty disables the filter */
    status?: AppRegistrationStatus | 'all' | string;
    /** Single `currentStep` value; 'all' or empty disables the filter */
    currentStep?: AppRegistrationStep | 'all' | string;
    /** ISO date-time inclusive lower bound for createdAt */
    createdFrom?: string;
    /** ISO date-time inclusive upper bound for createdAt */
    createdTo?: string;
    /** MongoORM sort string, e.g. '-createdAt' */
    sort?: string;
    /** Filter to records with a zero-knowledge HumanID issued */
    humanIdOnly?: boolean;
    /** Filter to records needing review, failed, or with red flags */
    flaggedOnly?: boolean;
}

/**
 * Steps a registration can be sitting on, in flow order.
 *
 * `'1'` is the value the backend writes on creation, so it means the enrollee opened the link and
 * reported nothing. It is a step value like any other for filtering purposes.
 */
export type AppRegistrationStep =
    | '1'
    | 'instructions'
    | 'signUpForm'
    | 'basicInformation'
    | 'document'
    | 'liveness'
    | 'form'
    | 'end'
    | 'skipKYC'
    /** Someone of the team approved, rejected or corrected the record by hand. */
    | 'adminOverride';

/** One bar of a funnel breakdown: `label` is a status, a step, or a failure reason. */
export interface FunnelBucket {
    label: string;
    count: number;
}

/** `GET /v2/app-registrations/statistics?funnel=true` */
export interface AppRegistrationFunnel {
    total: number;
    byStatus: FunnelBucket[];
    byCurrentStep: FunnelBucket[];
    documentFailures: FunnelBucket[];
    livenessFailures: FunnelBucket[];
}

export interface PaginatedResponse<T> {
    data: T[];
    total?: number;
    page?: number;
    pages?: number;
    limit?: number;
}

export interface StaffInviteRow extends EnrollStaffRef {
    role?: string;
    selected?: boolean;
    saving?: boolean;
}
