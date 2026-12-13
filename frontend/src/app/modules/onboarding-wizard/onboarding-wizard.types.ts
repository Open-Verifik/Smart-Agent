export type OnboardingPrimaryGoal =
    | 'smart_check_api'
    | 'full_kyc'
    | 'full_kyb'
    | 'vehicle_api'
    | 'vehicle_report_b2c'
    | 'smart_access_auth';

export type OnboardingUserStage =
    | 'exploring_sandbox'
    | 'integrating_now'
    | 'production_ready'
    | 'enterprise_scale';

export type OnboardingVolumeBucket =
    | 'under_500'
    | '500_to_2500'
    | '2500_to_10000'
    | 'over_10000';

export type OnboardingEndpointCategory =
    | 'all'
    | 'citizens'
    | 'vehicles'
    | 'companies'
    | 'background'
    | 'biometrics';

export type OnboardingCatalogCategory = Exclude<OnboardingEndpointCategory, 'all'>;

export type OnboardingRecommendedTierKey =
    | 'free_plan'
    | 'smartBasic'
    | 'smartPlus'
    | 'smartBusiness'
    | 'smartEnterprise';

export type OnboardingWizardStep =
    | 1
    | 2
    | 3
    | 4
    | 5
    | 'reports_handoff'
    | 'building'
    | 'reveal'
    | 'create_account';

export interface OnboardingGoalOption {
    id: OnboardingPrimaryGoal;
    icon: 'bolt' | 'shield' | 'building' | 'car' | 'report' | 'key';
    title: string;
    badge?: string;
    desc: string;
}

export interface OnboardingStageOption {
    id: OnboardingUserStage;
    badge?: string;
    title: string;
    desc: string;
}

export interface OnboardingCategoryMeta {
    id: OnboardingEndpointCategory;
    label: string;
}

export interface OnboardingCatalogCountry {
    id: string;
    iso: string;
    label: string;
    count: number;
}

export interface OnboardingCatalogEndpoint {
    id: string;
    country: string;
    iso: string;
    cat: OnboardingCatalogCategory;
    name: string;
    path: string;
    docsUrl: string;
    /** 1-based ordinal rank derived from production usage (no raw counts exposed). */
    popularityRank?: number;
    /** Marks top widely-used endpoints in each country+category for a subtle Popular badge. */
    isPopular?: boolean;
}

export interface OnboardingTierRecommendation {
    key: OnboardingRecommendedTierKey;
    name: string;
    shortName: string;
    monthlyUsd: number;
    includedCreditsUsd: number;
    sub: string;
    smartCheckDiscount: string;
    api: string;
    kyc: string;
    human: string;
    mau: string;
}

export type OnboardingCostUnitKind = 'check' | 'kyc' | 'auth';

export interface OnboardingTierLadderStep {
    key: OnboardingRecommendedTierKey;
    shortName: string;
    name: string;
    monthlyPrice: number;
    unitRate: number;
    unitRateLabel: string;
    active: boolean;
}

export interface OnboardingVolumeCostEstimate {
    volume: number;
    unitKind: OnboardingCostUnitKind;
    tier: OnboardingTierRecommendation;
    unitRate: number;
    unitRateLabel: string;
    paygUnitRate: number;
    paygTotal: number;
    bestTotal: number;
    monthlySavings: number;
    savingsPercent: number;
    includedCredits: number;
    extraTopUpNeeded: number;
    checksIncludedInPlan: number;
    ladder: OnboardingTierLadderStep[];
}

export interface OnboardingProfileRecord {
    completedAt?: string | null;
    version?: number;
    primaryGoal?: OnboardingPrimaryGoal | null;
    secondaryGoals?: string[];
    userStage?: OnboardingUserStage | null;
    targetCountries?: string[];
    primaryCountry?: string | null;
    targetEndpointCategories?: string[];
    targetEndpoints?: string[];
    expectedMonthlyVolume?: OnboardingVolumeBucket | null;
    expectedMonthlyCount?: number | null;
    recommendedTier?: OnboardingRecommendedTierKey | string | null;
    redirectedToReportsAt?: string | null;
    isCompanyConfirmed?: boolean;
}

export interface OnboardingProfilePayload {
    primaryGoal: OnboardingPrimaryGoal;
    secondaryGoals?: string[];
    userStage?: OnboardingUserStage | null;
    targetCountries?: string[];
    primaryCountry?: string | null;
    targetEndpointCategories?: string[];
    targetEndpoints?: string[];
    expectedMonthlyVolume?: OnboardingVolumeBucket | null;
    expectedMonthlyCount?: number | null;
    recommendedTier?: OnboardingRecommendedTierKey | string | null;
    redirectedToReportsAt?: string | null;
    isCompanyConfirmed?: boolean;
    enableSandbox?: boolean;
}

export interface OnboardingClientSettingsLike {
    _id?: string;
    sandboxMode?: boolean;
    onboardingProfile?: OnboardingProfileRecord | null;
    onboardingBypassEligible?: boolean;
    hasActiveLegacyPlan?: boolean;
    hasPriorActivity?: boolean;
}

export interface GuestOnboardingDraft {
    version: 1;
    savedAt: string;
    payload: OnboardingProfilePayload;
    landingDisplayPath?: string;
}

export interface OnboardingGateInput {
    isAuthenticated: boolean;
    sessionHydrated: boolean;
    settingsChecked: boolean;
    completedLocally: boolean;
    currentUrl: string;
    hasPendingSessionToken?: boolean;
    authModalOpen?: boolean;
    autoSyncingDraft?: boolean;
    user?: {
        role?: string;
        canonicalRole?: string;
        isStaff?: boolean;
        staff?: string;
        isSuperAdmin?: boolean;
        impersonating?: boolean;
        settings?: OnboardingClientSettingsLike | null;
        clientSettings?: OnboardingClientSettingsLike | null;
    } | null;
    settingsMeta?: OnboardingClientSettingsLike | null;
    jwtPayload?: Record<string, unknown> | null;
}

export interface SmartLandingTarget {
    commands: string[];
    queryParams?: Record<string, string>;
    displayPath: string;
}
