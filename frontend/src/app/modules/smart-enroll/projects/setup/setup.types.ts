/**
 * Smart Enroll project model.
 * Ported from verifik-client-panel `smart-enroll-project.model.ts`,
 * with the prompt-template dependency relaxed to a string id (or any populated object)
 * so we can wire the local PromptTemplateService incrementally.
 */

export const isProject = (project: unknown): project is Project => {
    return !!project && typeof project === 'object' && '_id' in (project as Record<string, unknown>);
};

export type ProjectTarget = 'personal' | 'business' | '';

export interface DataProtection {
    address?: string;
    address2?: string;
    city?: string;
    country?: string;
    email?: string;
    name?: string;
    postalCode?: string;
}

export interface Branding {
    backgroundColor: string;
    /** What the pages have behind them: solid, frost, night, crystal, aurora or silk. The six looks also have scene, picture and plain. */
    backgroundStyle?: string | null;
    buttonColor?: string;
    buttonTextColor?: string;
    image?: string | null;
    imageBackgroundColor?: string;
    logo?: string | null;
    /** For the white places of v4, when the main logo is too light for them. */
    logoOnWhite?: string | null;
    textColor?: string;
    titleColor?: string;
}

export interface ProjectDocumentTemplate {
    promptTemplate: string | { _id: string; name?: string };
    required?: 'mandatory' | 'optional';
}

export interface PersonalDocumentConfiguration {
    active: boolean;
    documentCategory: 'government_id' | 'passport' | 'license';
    documentTemplates: ProjectDocumentTemplate[];
}

export interface PersonalDocumentType {
    configurations: PersonalDocumentConfiguration[];
    country: string;
}

export interface PersonalDocuments {
    attemptLimit: number;
    colombianBarcodeValidation?: boolean;
    criminalHistoryVerification: boolean;
    criminalHistoryVerificationEndpoints?: string[];
    documentLiveness?: boolean;
    documentTypes: PersonalDocumentType[];
    informationVerification: boolean;
    screening: boolean;
    verificationMethods: string[];
}

export interface PersonalIntegrations {
    apiTestType?: 'email' | 'phone';
    apiTestValue?: string;
    apiUrl?: string;
    redirectUrl?: string;
    source?: 'API' | 'CSV' | 'NONE';
    strategy?: 'blacklist' | 'none';
    webhook?: string | null;
}

export interface PersonalLiveness {
    attemptLimit: number;
    minScore?: number;
    compareMinScore?: number;
    searchMinScore?: number;
    searchMode?: 'FAST' | 'ACCURATE';
    kycType?: 'traditional' | 'zero_knowledge';
}

export interface PersonalSignUpForm {
    additionalFields: string[];
    allowAdditionalFields: boolean;
    countryCode?: string;
    email: boolean;
    emailGateway: 'mailgun' | 'none';
    fullName: boolean;
    fullNameStyle: 'together' | 'separate';
    phone: boolean;
    phoneGateway: 'sms' | 'whatsapp' | 'both' | 'none';
    showPrivacyNotice: boolean;
    showTermsAndConditions: boolean;
}

export type HumanAuthnMode = 'standard' | 'active_user';
export type HumanAuthnOutputFormat = 'string' | 'qrCode';
export type HumanAuthnTolerance = 'SOFT' | 'REGULAR' | 'HARDENED' | 'REGULAR_HARD' | 'REGULAR_SOFT';
export type HumanAuthnPublicDataKey = 'fullName' | 'email' | 'phone' | 'documentNumber';
export type HumanAuthnStorageProvider = 'none' | 'cloud' | 'ipfs';
export type SmartEnrollStarterTemplate = 'kyc_human_id' | 'human_id_biometric';

export interface HumanAuthnSettings {
    enabled?: boolean;
    mode: HumanAuthnMode;
    livenessAtCreation: boolean;
    outputFormat: HumanAuthnOutputFormat;
    tolerance: HumanAuthnTolerance;
    compareMinScore?: number;
    verifierKey?: string;
    publicDataKeys: HumanAuthnPublicDataKey[];
}

export interface HumanAuthnStorageSettings {
    provider: HumanAuthnStorageProvider;
}

export interface PersonalSteps {
    document: 'mandatory' | 'optional' | 'skip';
    liveness?: 'mandatory' | 'optional' | 'skip';
    humanAuthn?: 'mandatory';
}

export interface BusinessDocumentConfiguration {
    active: boolean;
    documentCategory: 'business_document' | 'tax_document' | 'proof_of_address' | 'bank_document';
    documentTemplates: ProjectDocumentTemplate[];
}

export interface BusinessDocumentType {
    configurations: BusinessDocumentConfiguration[];
    country: string;
}

export interface BusinessSettings {
    attemptLimit: number;
    criminalHistoryVerification: boolean;
    criminalHistoryVerificationEndpoints?: string[];
    documentTypes: BusinessDocumentType[];
    informationVerification: boolean;
    screening: boolean;
}

/** Main KYB project `signUpForm` (v3) + representative `information` block (adds optional name fields). */
export interface BusinessSignUpForm {
    additionalFields: string[];
    address?: boolean;
    allowAdditionalFields: boolean;
    businessBasicInfo?: boolean;
    /** v3 KYB: `name` (name only) or `name_number` (name + tax id). */
    businessBasicInfoStyle?: 'name_number' | 'name';
    countryCode?: string;
    email: boolean;
    emailGateway: 'mailgun' | 'none';
    /** Present on `representatives.information`, not on main KYB `signUpForm`. */
    fullName?: boolean;
    fullNameStyle?: 'together' | 'separate';
    phone: boolean;
    phoneGateway: 'sms' | 'whatsapp' | 'both' | 'none';
    showPrivacyNotice: boolean;
    showTermsAndConditions: boolean;
}

export interface BusinessIntegrations {
    apiTestType?: 'email' | 'phone';
    apiTestValue?: string;
    apiUrl?: string;
    redirectUrl?: string;
    source?: 'API' | 'CSV' | 'NONE';
    strategy?: 'blacklist' | 'none';
    webhook?: string | null;
}

export interface BusinessLiveness {
    attemptLimit: number;
    minScore?: number;
    compareMinScore?: number;
    searchMinScore?: number;
    searchMode?: 'FAST' | 'ACCURATE';
    kycType?: 'traditional' | 'zero_knowledge';
}

export interface BusinessRepresentatives {
    information: BusinessSignUpForm;
    documents: PersonalDocuments;
    liveness: BusinessLiveness;
    minRepresentatives?: number;
    maxRepresentatives?: number;
    notificationType?: 'whatsapp' | 'sms' | 'email';
}

export interface BusinessSteps {
    businessVerification: boolean;
    legalRepresentative: 'mandatory' | 'optional' | 'skip';
    liveness: 'mandatory' | 'optional' | 'skip';
}

export interface BaseProjectFlow {
    _id?: string;
    client?: string;
    createdAt?: string;
    project?: string;
    status: 'draft' | 'active' | 'paused';
    type: 'onboarding' | 'humanAuthn';
    updatedAt?: string;
    version: number;
}

export interface PersonalProjectFlow extends BaseProjectFlow {
    documents: PersonalDocuments;
    integrations: PersonalIntegrations;
    liveness: PersonalLiveness;
    signUpForm: PersonalSignUpForm;
    steps: PersonalSteps;
    humanAuthn?: HumanAuthnSettings;
    storage?: HumanAuthnStorageSettings;
    target: 'personal';
}

export interface BusinessProjectFlow extends BaseProjectFlow {
    business: BusinessSettings;
    integrations: BusinessIntegrations;
    liveness: BusinessLiveness;
    representatives: BusinessRepresentatives;
    signUpForm: BusinessSignUpForm;
    steps: BusinessSteps;
    target: 'business';
}

export interface DefaultProjectFlow {
    target: '';
}

export type SmartEnrollProjectFlow = PersonalProjectFlow | BusinessProjectFlow;

export interface Project<T extends SmartEnrollProjectFlow = SmartEnrollProjectFlow> {
    _id?: string;
    allowedCountries?: string[];
    assignedCollection?: string;
    branding: Branding;
    client: string;
    collectionCode?: string;
    contactEmail?: string;
    createdAt?: string;
    currentStep: number;
    dataProtection: DataProtection;
    /** Default enrollee UI / OTP locale when the user has not chosen a language. */
    defaultLanguage?: string;
    demoMode?: boolean;
    identifier?: string;
    lastStep: number;
    name: string;
    privacyUrl?: string;
    projectFlows?: T[];
    projectMembers?: string[];
    status: 'draft' | 'active' | 'paused';
    target: ProjectTarget;
    termsAndConditionsUrl?: string;
    updatedAt?: string;
    version?: number;
}

export interface PaginatedResponse<T> {
    data: T[] | T;
    total?: number;
    limit?: number;
    page?: number;
    pages?: number;
}
