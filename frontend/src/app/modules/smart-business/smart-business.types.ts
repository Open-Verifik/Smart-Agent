import type { StoredRetention } from 'app/core/data-retention/retention.util';

export type VerifyStyleId = 'a' | 'b' | 'c' | 'd' | 'e' | 'f';

export interface BusinessBranding {
    backgroundColor: string;
    /** What stands behind the hosted pages. */
    backgroundStyle?: string;
    buttonColor: string;
    buttonTextColor: string;
    image?: string | null;
    imageBackgroundColor?: string;
    logo?: string | null;
    textColor: string;
    titleColor?: string;
}

export interface BusinessDataProtection {
    address: string;
    address2?: string;
    city: string;
    country: string;
    email: string;
    name: string;
    postalCode: string;
}

export interface BusinessOnboardingSettings {
    /** `v4` is the company file. The rest are the earlier pages, in one of the six looks. */
    enrollmentClient?: 'v2' | 'v4' | 'legacy';
    verifyStyle?: VerifyStyleId | string;
    flowOrder?: 'consent_first' | 'contact_first' | '';
    requiresSignature?: boolean;
}

export interface BusinessIntakeSettings {
    countryCode?: string;
    collectCommercialName?: boolean;
    collectAddress?: boolean;
    collectPhone?: boolean;
    phoneGateway?: 'whatsapp' | 'sms' | 'both' | 'none';
    collectEmail?: boolean;
    emailGateway?: 'mailgun' | 'none';
    allowedEntityTypes?: string[];
}

export interface CorporateDocumentConfig {
    category: 'business_document' | 'tax_document' | 'bank_document' | 'articles_of_incorporation';
    label: string;
    required: boolean;
    maxDaysOld?: number;
    ocrValidation: boolean;
}

export interface CorporateDocsSettings {
    attemptLimit: number;
    screening: boolean;
    /** Asks the official registries and lists by itself, and charges for it. */
    liveChecks?: boolean;
    officialRegistryChecks: {
        dian: boolean;
        rues: boolean;
        sat: boolean;
        sanctionsList: boolean;
    };
    requiredDocuments: CorporateDocumentConfig[];
}

export interface RepresentativesPolicySettings {
    minRepresentatives: number;
    maxRepresentatives: number;
    uboOwnershipThreshold: number; // e.g. 25
    requireLiveness: boolean;
    requireDocumentScan: boolean;
    /** Looks for fake IDs, at its own price. */
    documentLiveness?: boolean;
    notificationChannel: 'whatsapp' | 'email' | 'both';
    livenessMinScore: number;
    compareMinScore: number;
}

export interface BusinessIntegrationsSettings {
    redirectUrl: string;
    webhook?: string | null;
    apiUrl?: string;
    source?: 'NONE' | 'API' | 'DATABASE';
    strategy?: 'none' | 'blacklist' | 'whitelist';
}

export interface CorporateDocumentTemplateEntry {
    promptTemplate: string | { _id: string; name?: string; [key: string]: unknown } | null;
    required?: 'mandatory' | 'optional';
}

export interface CorporateDocumentCategoryConfig {
    active: boolean;
    documentCategory: 'business_document' | 'tax_document' | 'bank_document' | 'proof_of_address';
    documentTemplates: CorporateDocumentTemplateEntry[];
}

export interface CorporateCountryDocumentTypes {
    country: string;
    configurations: CorporateDocumentCategoryConfig[];
}

export interface CorporateBusinessSettings {
    attemptLimit: number;
    criminalHistoryVerification: boolean;
    criminalHistoryVerificationEndpoints?: string[];
    informationVerification: boolean;
    screening: boolean;
    documentTypes: CorporateCountryDocumentTypes[];
}

export interface BusinessProjectFlow {
    _id?: string;
    project?: string;
    client?: string;
    target: 'business';
    type: 'onboarding';
    status: 'draft' | 'active' | 'archived';
    version: number;
    business?: CorporateBusinessSettings;
    onboardingSettings?: BusinessOnboardingSettings;
    companyIntake?: BusinessIntakeSettings;
    corporateDocs?: CorporateDocsSettings;
    representativesPolicy?: RepresentativesPolicySettings;
    integrations?: BusinessIntegrationsSettings;
    createdAt?: string;
    updatedAt?: string;
}

export interface BusinessProject {
    _id: string;
    name: string;
    target: 'business';
    status: 'draft' | 'active' | 'archived';
    allowedCountries: string[];
    defaultLanguage: string;
    contactEmail: string;
    privacyUrl: string;
    termsAndConditionsUrl: string;
    dataProtection: BusinessDataProtection;
    dataRetention?: StoredRetention | null;
    branding: BusinessBranding;
    currentStep?: number;
    lastStep?: number;
    projectFlows?: BusinessProjectFlow[];
    /** Sample project created by Verifik. It holds made-up companies and takes no applicants. */
    kybDemo?: boolean;
    team?: string | { _id?: string; name?: string; color?: string } | null;
    visibility?: 'team' | 'workspace';
    createdAt?: string;
    updatedAt?: string;
}

export interface CorporateOcrFieldEntry {
    page?: number;
    mapKey: string;
    name: string;
    type: string;
    value?: string;
}

/** Why a person should look at a paper that could be read. */
export interface PaperConcern {
    kind: 'otherPaper' | 'oldPaper';
    /** The day on a certificate that was too old when it arrived. */
    issuedOn?: string;
}

export interface CorporateOcrData {
    concerns?: PaperConcern[];
    legalName?: string;
    taxId?: string;
    documentNumber?: string;
    documentType?: string;
    documentTypeName?: string;
    promptTemplateId?: string;
    checkDigit?: string;
    registrationNumber?: string;
    issuanceDate?: string;
    extractedAt?: string;
    pagesProcessed?: number;
    activityCode?: string;
    legalRepresentatives?: string[];
    confidenceScore?: number;
    fields?: CorporateOcrFieldEntry[];
    extraction?: Record<string, string>;
}

export interface CorporateDocumentRecord {
    _id: string;
    category:
        | 'business_document'
        | 'tax_document'
        | 'bank_document'
        | 'proof_of_address'
        | 'articles_of_incorporation';
    documentType?: string;
    documentTypeName?: string;
    filename: string;
    fileUrl: string;
    mimeType?: string;
    status: 'VERIFIED' | 'PENDING' | 'REJECTED';
    ocrData?: CorporateOcrData;
    uploadedAt: string;
    /** The company sent another one in its place. It stays as evidence. */
    isReplaced?: boolean;
}

export interface MemberDocumentClassification {
    requestedDocumentType?: string;
    detectedDocumentType?: string;
    detectedDocumentName?: string;
    isMatch?: boolean;
    confidence?: number;
    reason?: string;
}

export interface MemberOcrExtraction {
    firstName?: string;
    lastName?: string;
    fullName?: string;
    documentNumber?: string;
    documentType?: string;
    dateOfBirth?: string;
    placeOfBirth?: string;
    dateOfExpedition?: string;
    expirationDate?: string;
    sex?: string;
    gender?: string;
    bloodType?: string;
    height?: string;
    nationality?: string;
    documentClassification?: MemberDocumentClassification;
    [key: string]: unknown;
}

export interface MemberDocumentValidationRecord {
    _id: string;
    status: string;
    documentType: string;
    documentNumber: string;
    country?: string;
    documentCategory?: string;
    url?: string | null;
    backUrl?: string | null;
    OCRExtraction?: MemberOcrExtraction;
    namesMatch?: boolean | null;
    fullNameMatchPercentage?: number | null;
    firstNameMatchPercentage?: number | null;
    lastNameMatchPercentage?: number | null;
    imageValidated?: boolean | null;
    scoreValidated?: boolean | null;
    updatedAt?: string | null;
    createdAt?: string | null;
}

export type MemberAnswer = 'confirmed' | 'different_share' | 'not_owner' | 'wrong_person' | 'fraud';

export interface BusinessMemberKYCRecord {
    _id: string;
    firstName: string;
    lastName: string;
    fullName?: string;
    role: string;
    isUBO: boolean;
    ownershipPercentage?: number;
    documentType: string;
    documentNumber: string;
    email: string;
    phone: string;
    kycStatus:
        | 'COMPLETED'
        | 'IN_PROGRESS'
        | 'NEEDS_MANUAL_VERIFICATION'
        | 'PENDING'
        | 'INVITED'
        | 'FAILED';
    kycAppRegistrationId?: string;
    currentStep?: string;
    kycCurrentStep?: string;
    /** Whoever fills the file in for the company. */
    isPrimary?: boolean;
    /** What the person said from their own link. Only a note for the reviewer. */
    ownAnswer?: { answer: MemberAnswer; statedShare?: number } | null;
    /** Checks this person did not pass before getting a new link. */
    failedTries?: number;
    documentUrl?: string;
    documentFrontUrl?: string;
    documentBackUrl?: string;
    documentFaceUrl?: string;
    selfieUrl?: string;
    livenessScore?: number;
    faceCompareScore?: number;
    biometricStatus?: string | null;
    documentValidation?: MemberDocumentValidationRecord | null;
    /** Whether the ID says the name and number that the company gave. Absent for people who verified before it existed. */
    idMatch?: { isMismatch: boolean; name: string; number: string } | null;
    verifiedAt?: string;
    inviteSentAt?: string;
    inviteUrl?: string;
}

/** A check that did not run is NOT_CHECKED, never ACTIVE. */
export type RegistryCheckStatus = 'ACTIVE' | 'MISMATCH' | 'FAILED' | 'NOT_CHECKED';

export interface OfficialRegistryScreeningResult {
    dianStatus?: RegistryCheckStatus;
    ruesStatus?: RegistryCheckStatus;
    satStatus?: 'ACTIVE' | 'INACTIVE' | 'NOT_FOUND' | null;
    sanctionsScreening?: {
        ofacMatches: number;
        /** null when no PEP check ran. */
        pepMatches: number | null;
        interpolMatches: number;
        status: 'CLEAN' | 'FLAGGED' | 'NOT_CHECKED';
    };
    /** null when no check ran. */
    checkedAt: string | null;
}

/** One list asked about one name. */
export interface ListCheck {
    answer: 'clear' | 'hit' | 'noAnswer';
    at: string | null;
    code: string;
    kind: 'company' | 'person';
    name: string;
}

export interface RegistryFacts {
    address: string;
    foundedOn: string;
    name: string;
    representatives: string[];
}

export interface RequestedPaper {
    documentType: string;
    isOpen: boolean;
    reason: string;
}

export interface ReviewLogEntry {
    action: string;
    at: string;
    newStatus: string;
    note: string;
}

/** What the server knows about a file beyond its data: who sent it, what each source said and what reviewers did. */
export interface CompanyReviewData {
    checks: ListCheck[];
    /** False while the company is still filling the file in. */
    isSent: boolean;
    log: ReviewLogEntry[];
    /** Papers the company said it doesn't have, with its reason. */
    missingPapers: { category?: string; documentType: string; reason: string }[];
    /** Null when the registry gave nothing to compare. */
    registry: RegistryFacts | null;
    /** Why the registry didn't confirm the company. Empty when it did, or when nobody asked it. */
    registryReason: string;
    registryAt: string | null;
    requestedPapers: RequestedPaper[];
    sentAt: string | null;
}

export interface BusinessRegistrationDossier {
    _id: string;
    projectId: string;
    /** Made-up company from the demo project. */
    isDemo?: boolean;
    status: 'COMPLETED' | 'IN_PROGRESS' | 'NEEDS_MANUAL_REVIEW' | 'REJECTED';
    company: {
        legalName: string;
        commercialName?: string;
        taxId: string;
        checkDigit?: string;
        country: string;
        entityType: string;
        address: string;
        city?: string;
        email: string;
        phone: string;
        website?: string;
        incorporationDate?: string;
    };
    documents: CorporateDocumentRecord[];
    representatives: BusinessMemberKYCRecord[];
    officialRegistryChecks: OfficialRegistryScreeningResult;
    /** Live checks whose source didn't answer. 0 when there are none, or live checks are off. */
    unansweredChecks?: number;
    review?: CompanyReviewData;
    riskAssessment?: {
        /** null when there is not enough checked to judge the risk. */
        score: 'LOW' | 'MEDIUM' | 'HIGH' | null;
        reasons?: string[];
        /** Translation keys, shown before `reasons`. */
        reasonKeys?: string[];
    };
    notes?: string;
    createdAt: string;
    updatedAt: string;
}
