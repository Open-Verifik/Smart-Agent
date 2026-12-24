import {
    ONBOARDING_CATEGORIES,
    ONBOARDING_COUNTRIES,
    ONBOARDING_ENDPOINT_CATALOG,
    ONBOARDING_STORAGE_KEYS,
} from './onboarding-wizard.catalog';
import {
    GuestOnboardingDraft,
    OnboardingCatalogCountry,
    OnboardingCatalogEndpoint,
    OnboardingCostUnitKind,
    OnboardingEndpointCategory,
    OnboardingGateInput,
    OnboardingPrimaryGoal,
    OnboardingProfilePayload,
    OnboardingProfileRecord,
    OnboardingTierLadderStep,
    OnboardingTierRecommendation,
    OnboardingUserStage,
    OnboardingVolumeBucket,
    OnboardingVolumeCostEstimate,
    SmartLandingTarget,
} from './onboarding-wizard.types';

export const DEFAULT_SMART_ENROLL_BASE_URL = 'https://access.verifik.co';
export const DEFAULT_SMART_ENROLL_SIGNUP_PROJECT_ID = '6332941ccde4f719d9c00f9e';
export const GUEST_DRAFT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

const EXCLUDED_ROUTE_PREFIXES = [
    '/sign-in',
    '/sign-up',
    '/auth',
    '/public',
    '/pricing',
    '/forgot-password',
    '/reset-password',
    '/bridge',
    '/proposal',
    '/pay/return',
    '/payment-return',
    '/smart-access-callback',
    '/smart-access-preview',
    '/liveness-3d',
    '/reporte-placa',
    '/informe-vehicular',
    '/smart-monitor/status-check',
    '/status-check',
] as const;

const SUPER_ADMIN_ROLES = new Set(['superadmin', 'super_admin', 'admin']);

export function normalizePathname(url: string | null | undefined): string {
    if (!url) return '/';
    const stripped = url.split('?')[0].split('#')[0].trim().toLowerCase();
    if (!stripped) return '/';
    return stripped.startsWith('/') ? stripped : `/${stripped}`;
}

export function isWizardExcludedRoute(url: string | null | undefined): boolean {
    const path = normalizePathname(url);
    return EXCLUDED_ROUTE_PREFIXES.some(
        (prefix) => path === prefix || path.startsWith(`${prefix}/`)
    );
}

export function isSuperAdminOrImpersonating(
    user?: OnboardingGateInput['user'],
    jwtPayload?: Record<string, unknown> | null
): boolean {
    if (user?.isSuperAdmin === true || user?.impersonating === true) {
        return true;
    }

    const roles = [user?.role, user?.canonicalRole, jwtPayload?.['role']];
    for (const rawRole of roles) {
        if (typeof rawRole === 'string' && SUPER_ADMIN_ROLES.has(rawRole.trim().toLowerCase())) {
            return true;
        }
    }

    if (jwtPayload) {
        if (
            Boolean(jwtPayload['superAdminId']) ||
            Boolean(jwtPayload['personifyId']) ||
            Boolean(jwtPayload['impersonatedBy']) ||
            Boolean(jwtPayload['impersonatorId']) ||
            jwtPayload['isImpersonating'] === true
        ) {
            return true;
        }
    }

    return false;
}

export function isInvitedStaffUser(
    user?: OnboardingGateInput['user'],
    jwtPayload?: Record<string, unknown> | null
): boolean {
    if (user?.isStaff === true || Boolean(user?.staff)) {
        return true;
    }

    const roles = [user?.role, user?.canonicalRole, jwtPayload?.['role']];
    for (const rawRole of roles) {
        if (typeof rawRole === 'string' && rawRole.trim().toLowerCase() === 'staff') {
            return true;
        }
    }

    if (jwtPayload && Boolean(jwtPayload['staffId'])) {
        return true;
    }

    return false;
}

/**
 * Unavoidable gate visibility evaluator.
 * - For guests (`!isAuthenticated`): shows the 5-step onboarding -> Create Account flow
 *   on app routes (unless excluded, auth modal is currently open, or a saved JWT is hydrating).
 * - For authenticated users: shows ONLY when a non-staff, non-superAdmin business client
 *   on an app route has not completed onboarding and is not legacy-bypass eligible.
 */
export function shouldShowOnboardingGate(input: OnboardingGateInput): boolean {
    if (input.completedLocally || input.authModalOpen || input.autoSyncingDraft) {
        return false;
    }

    if (isWizardExcludedRoute(input.currentUrl)) {
        return false;
    }

    if (!input.isAuthenticated) {
        if (input.hasPendingSessionToken) {
            return false;
        }
        return true;
    }

    if (!input.sessionHydrated || !input.settingsChecked) {
        return false;
    }

    if (isSuperAdminOrImpersonating(input.user, input.jwtPayload)) {
        return false;
    }

    if (isInvitedStaffUser(input.user, input.jwtPayload)) {
        return false;
    }

    const settingsCandidates = [
        input.settingsMeta,
        input.user?.settings,
        input.user?.clientSettings,
    ].filter(Boolean);

    for (const settings of settingsCandidates) {
        if (settings?.onboardingProfile?.completedAt) {
            return false;
        }
        if (
            settings?.onboardingBypassEligible === true ||
            settings?.hasActiveLegacyPlan === true ||
            settings?.hasPriorActivity === true
        ) {
            return false;
        }
    }

    return true;
}

/**
 * Resolves the exact SmartEnroll web-sdk account creation URL from Smart-Agent's
 * environment configuration (`kycBaseUrl` + `projectId`), matching `auth-modal.component.html`.
 */
export function buildSmartEnrollSignupUrl(
    kycBaseUrl?: string | null,
    projectId?: string | null
): string {
    const base = (kycBaseUrl || DEFAULT_SMART_ENROLL_BASE_URL).trim().replace(/\/+$/, '');
    const pid = (projectId || DEFAULT_SMART_ENROLL_SIGNUP_PROJECT_ID).trim();
    return `${base}/sign-up/${encodeURIComponent(pid)}`;
}

export function isGuestDraftStale(
    savedAt: string | null | undefined,
    nowMs: number = Date.now()
): boolean {
    if (!savedAt) return true;
    const parsed = Date.parse(savedAt);
    if (!Number.isFinite(parsed)) return true;
    return nowMs - parsed > GUEST_DRAFT_MAX_AGE_MS || parsed - nowMs > GUEST_DRAFT_MAX_AGE_MS;
}

export function saveGuestOnboardingDraft(
    payload: OnboardingProfilePayload,
    nowMs: number = Date.now()
): GuestOnboardingDraft {
    const landing = resolveSmartLandingRoute(payload.primaryGoal, payload.primaryCountry);
    const draft: GuestOnboardingDraft = {
        version: 1,
        savedAt: new Date(nowMs).toISOString(),
        payload,
        landingDisplayPath: landing.displayPath,
    };

    if (typeof localStorage !== 'undefined') {
        try {
            localStorage.setItem(ONBOARDING_STORAGE_KEYS.guestDraft, JSON.stringify(draft));
        } catch {
            // ignore storage errors
        }
    }

    return draft;
}

export function readGuestOnboardingDraft(
    nowMs: number = Date.now()
): GuestOnboardingDraft | null {
    if (typeof localStorage === 'undefined') {
        return null;
    }

    try {
        const raw = localStorage.getItem(ONBOARDING_STORAGE_KEYS.guestDraft);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as Partial<GuestOnboardingDraft> | null;
        if (
            !parsed ||
            typeof parsed !== 'object' ||
            !parsed.payload ||
            typeof parsed.payload !== 'object' ||
            !parsed.payload.primaryGoal
        ) {
            clearGuestOnboardingDraft();
            return null;
        }
        if (isGuestDraftStale(parsed.savedAt, nowMs)) {
            clearGuestOnboardingDraft();
            return null;
        }
        return parsed as GuestOnboardingDraft;
    } catch {
        clearGuestOnboardingDraft();
        return null;
    }
}

export function clearGuestOnboardingDraft(): void {
    if (typeof localStorage === 'undefined') {
        return;
    }
    try {
        localStorage.removeItem(ONBOARDING_STORAGE_KEYS.guestDraft);
    } catch {
        // ignore storage errors
    }
}

/**
 * Decides whether a saved guest onboarding draft should be auto-submitted after login,
 * safely discarded (for already-profiled / legacy / staff / superadmin accounts), or waited on.
 */
export function evaluateGuestDraftAutoSync(input: {
    isAuthenticated: boolean;
    sessionHydrated: boolean;
    settingsChecked: boolean;
    user?: OnboardingGateInput['user'];
    settingsMeta?: OnboardingGateInput['settingsMeta'];
    jwtPayload?: Record<string, unknown> | null;
    draft: GuestOnboardingDraft | null;
    nowMs?: number;
}): 'sync' | 'discard' | 'wait' {
    if (!input.draft) {
        return 'wait';
    }

    if (isGuestDraftStale(input.draft.savedAt, input.nowMs)) {
        return 'discard';
    }

    if (!input.isAuthenticated || !input.sessionHydrated || !input.settingsChecked) {
        return 'wait';
    }

    if (
        isSuperAdminOrImpersonating(input.user, input.jwtPayload) ||
        isInvitedStaffUser(input.user, input.jwtPayload)
    ) {
        return 'discard';
    }

    const settingsCandidates = [
        input.settingsMeta,
        input.user?.settings,
        input.user?.clientSettings,
    ].filter(Boolean);

    for (const settings of settingsCandidates) {
        if (
            settings?.onboardingProfile?.completedAt ||
            settings?.onboardingBypassEligible === true ||
            settings?.hasActiveLegacyPlan === true ||
            settings?.hasPriorActivity === true
        ) {
            return 'discard';
        }
    }

    return 'sync';
}

export function defaultCategoryForGoal(
    goal: OnboardingPrimaryGoal | null
): OnboardingEndpointCategory {
    if (goal === 'vehicle_api') return 'vehicles';
    if (goal === 'full_kyb') return 'companies';
    if (goal === 'full_kyc' || goal === 'smart_access_auth') return 'biometrics';
    return 'all';
}

export function filterOnboardingCountries(
    searchQuery: string,
    showAll: boolean,
    countries: readonly OnboardingCatalogCountry[] = ONBOARDING_COUNTRIES
): OnboardingCatalogCountry[] {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
        ? countries.filter((c) => `${c.label} ${c.id} ${c.iso}`.toLowerCase().includes(q))
        : [...countries];

    if (q || showAll) {
        return filtered;
    }
    return filtered.slice(0, 9);
}

export function getCountryEndpoints(
    selectedCountries: readonly string[],
    goal: OnboardingPrimaryGoal | null,
    activeCat: OnboardingEndpointCategory,
    catalog: readonly OnboardingCatalogEndpoint[] = ONBOARDING_ENDPOINT_CATALOG
): OnboardingCatalogEndpoint[] {
    const selected = selectedCountries.length ? selectedCountries : ['Colombia'];
    const selectedSet = new Set(selected);
    const local = catalog.filter((ep) => selectedSet.has(ep.country));
    const merged: OnboardingCatalogEndpoint[] = [...local];

    if (goal === 'full_kyc' || goal === 'smart_access_auth' || activeCat === 'biometrics') {
        const seen = new Set(merged.map((m) => m.id));
        for (const ep of catalog) {
            if (ep.country === 'Global' && ep.cat === 'biometrics' && !seen.has(ep.id)) {
                merged.push(ep);
                seen.add(ep.id);
            }
        }
    }

    return merged;
}

export function getCategoryEndpoints(
    selectedCountries: readonly string[],
    goal: OnboardingPrimaryGoal | null,
    activeCat: OnboardingEndpointCategory,
    catalog: readonly OnboardingCatalogEndpoint[] = ONBOARDING_ENDPOINT_CATALOG
): OnboardingCatalogEndpoint[] {
    const pool = getCountryEndpoints(selectedCountries, goal, activeCat, catalog);
    if (activeCat === 'all') {
        return pool;
    }
    return pool.filter((ep) => ep.cat === activeCat);
}

export function getVisibleEndpoints(
    selectedCountries: readonly string[],
    goal: OnboardingPrimaryGoal | null,
    activeCat: OnboardingEndpointCategory,
    searchQuery: string,
    catalog: readonly OnboardingCatalogEndpoint[] = ONBOARDING_ENDPOINT_CATALOG
): OnboardingCatalogEndpoint[] {
    const base = getCategoryEndpoints(selectedCountries, goal, activeCat, catalog);
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
        return base;
    }
    return base.filter((ep) =>
        `${ep.name} ${ep.path} ${ep.country} ${ep.iso} ${ep.cat}`.toLowerCase().includes(q)
    );
}

/**
 * Dynamic minimum selection rule:
 * Pick at least 3 endpoints if 3+ exist in the active category/country pool,
 * or 1-2 if fewer exist (so countries like Dominican Republic [2] or Germany [1] never dead-end).
 */
export function getRequiredEndpointMin(categoryAvailableLength: number): number {
    if (categoryAvailableLength <= 0) {
        return 0;
    }
    return Math.min(3, categoryAvailableLength);
}

export function getCategoryCounts(
    selectedCountries: readonly string[],
    goal: OnboardingPrimaryGoal | null,
    catalog: readonly OnboardingCatalogEndpoint[] = ONBOARDING_ENDPOINT_CATALOG
): Record<OnboardingEndpointCategory, number> {
    const allPool = getCountryEndpoints(selectedCountries, goal, 'all', catalog);
    const counts: Record<OnboardingEndpointCategory, number> = {
        all: allPool.length,
        citizens: 0,
        vehicles: 0,
        companies: 0,
        background: 0,
        biometrics: 0,
    };

    for (const meta of ONBOARDING_CATEGORIES) {
        if (meta.id === 'all') {
            counts.all = allPool.length;
        } else if (meta.id === 'biometrics') {
            counts.biometrics = catalog.filter((e) => e.cat === 'biometrics').length;
        } else {
            counts[meta.id] = allPool.filter((e) => e.cat === meta.id).length;
        }
    }

    return counts;
}

export function mapVolumeCountToBucket(volume: number): OnboardingVolumeBucket {
    if (volume >= 10000) return 'over_10000';
    if (volume >= 2500) return '2500_to_10000';
    if (volume >= 500) return '500_to_2500';
    return 'under_500';
}

interface TierPricingSpec {
    recommendation: OnboardingTierRecommendation;
    smartCheckRate: number;
    kycRate: number;
    accessRate: number;
}

const GLOBAL_TIER_SPECS: readonly TierPricingSpec[] = [
    {
        recommendation: {
            key: 'free_plan',
            name: 'Pay-as-you-go',
            shortName: 'PAYG',
            monthlyUsd: 0,
            includedCreditsUsd: 0,
            sub: '$0/mo · top up anytime',
            smartCheckDiscount: 'List price',
            api: '$0.30',
            kyc: '$0.200',
            human: '$0.100',
            mau: '50,000 free MAU',
        },
        smartCheckRate: 0.3,
        kycRate: 0.2,
        accessRate: 0.1,
    },
    {
        recommendation: {
            key: 'smartBasic',
            name: 'SmartBasic',
            shortName: 'Basic',
            monthlyUsd: 129,
            includedCreditsUsd: 129,
            sub: '$129/mo · incl. $129 credits',
            smartCheckDiscount: '−$0.05 / req',
            api: '$0.25',
            kyc: '$0.180',
            human: '$0.095',
            mau: '50,000 free MAU',
        },
        smartCheckRate: 0.25,
        kycRate: 0.18,
        accessRate: 0.095,
    },
    {
        recommendation: {
            key: 'smartPlus',
            name: 'SmartPlus',
            shortName: 'Plus',
            monthlyUsd: 299,
            includedCreditsUsd: 299,
            sub: '$299/mo · incl. $299 credits',
            smartCheckDiscount: '−$0.10 / req',
            api: '$0.20',
            kyc: '$0.155',
            human: '$0.085',
            mau: '50,000 free MAU',
        },
        smartCheckRate: 0.2,
        kycRate: 0.155,
        accessRate: 0.085,
    },
    {
        recommendation: {
            key: 'smartBusiness',
            name: 'SmartBusiness',
            shortName: 'Business',
            monthlyUsd: 649,
            includedCreditsUsd: 649,
            sub: '$649/mo · incl. $649 credits',
            smartCheckDiscount: '−$0.15 / req',
            api: '$0.15',
            kyc: '$0.130',
            human: '$0.075',
            mau: '50,000 free MAU',
        },
        smartCheckRate: 0.15,
        kycRate: 0.13,
        accessRate: 0.075,
    },
    {
        recommendation: {
            key: 'smartEnterprise',
            name: 'SmartEnterprise',
            shortName: 'Enterprise',
            monthlyUsd: 1300,
            includedCreditsUsd: 1300,
            sub: '$1,300/mo · incl. $1,300 credits',
            smartCheckDiscount: '−$0.20 / req',
            api: '$0.10',
            kyc: '$0.105',
            human: '$0.070',
            mau: '50,000 free MAU',
        },
        smartCheckRate: 0.1,
        kycRate: 0.105,
        accessRate: 0.07,
    },
];

function roundCurrency(amount: number): number {
    return Math.round(amount * 100) / 100;
}

export function formatUsdWholeOrCents(amount: number): string {
    const rounded = roundCurrency(Math.max(0, amount));
    if (Number.isInteger(rounded)) {
        return `$${rounded.toLocaleString('en-US')}`;
    }
    return `$${rounded.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

export function formatUnitRateUsd(rate: number, unitKind: OnboardingCostUnitKind): string {
    const decimals = unitKind === 'check' ? 2 : 3;
    return `$${rate.toFixed(decimals)}`;
}

function resolveUnitKindForGoal(primaryGoal?: OnboardingPrimaryGoal | null): OnboardingCostUnitKind {
    if (primaryGoal === 'full_kyc') return 'kyc';
    if (primaryGoal === 'smart_access_auth') return 'auth';
    return 'check';
}

function getSpecUnitRate(spec: TierPricingSpec, unitKind: OnboardingCostUnitKind): number {
    if (unitKind === 'kyc') return spec.kycRate;
    if (unitKind === 'auth') return spec.accessRate;
    return spec.smartCheckRate;
}

/**
 * Pure real-time USD cost & savings estimator across all 5 Verifik Global tiers.
 * Always recommends the TRUE cheapest tier for the user's volume and goal
 * (`total = max(planPrice, volume * tierUnitRate)` because 100% of the subscription
 * converts to Unified Credits; ties break in favor of the higher-discount tier).
 */
export function estimateMonthlyVolumeCost(
    rawVolume: number,
    primaryGoal?: OnboardingPrimaryGoal | null
): OnboardingVolumeCostEstimate {
    const volume = Number.isFinite(rawVolume) && rawVolume > 0 ? Math.round(rawVolume) : 0;
    const unitKind = resolveUnitKindForGoal(primaryGoal);
    const paygSpec = GLOBAL_TIER_SPECS[0];
    const paygUnitRate = getSpecUnitRate(paygSpec, unitKind);
    const paygTotal = roundCurrency(volume * paygUnitRate);

    let bestSpec = paygSpec;
    let bestTotal = paygTotal;

    for (const spec of GLOBAL_TIER_SPECS) {
        const rate = getSpecUnitRate(spec, unitKind);
        const total = roundCurrency(Math.max(spec.recommendation.monthlyUsd, volume * rate));
        // Tie-break in favor of higher-discount tier (specs are ordered PAYG -> Enterprise)
        if (total <= bestTotal) {
            bestTotal = total;
            bestSpec = spec;
        }
    }

    const bestUnitRate = getSpecUnitRate(bestSpec, unitKind);
    const includedCredits = bestSpec.recommendation.monthlyUsd;
    const rawUsageCost = roundCurrency(volume * bestUnitRate);
    const extraTopUpNeeded = roundCurrency(Math.max(0, rawUsageCost - includedCredits));
    const monthlySavings = roundCurrency(Math.max(0, paygTotal - bestTotal));
    const savingsPercent = paygTotal > 0 ? Math.round((monthlySavings / paygTotal) * 100) : 0;
    const checksIncludedInPlan =
        includedCredits > 0 ? Math.floor(includedCredits / bestUnitRate) : 0;

    const ladder: OnboardingTierLadderStep[] = GLOBAL_TIER_SPECS.map((spec) => {
        const rate = getSpecUnitRate(spec, unitKind);
        return {
            key: spec.recommendation.key,
            shortName: spec.recommendation.shortName,
            name: spec.recommendation.name,
            monthlyPrice: spec.recommendation.monthlyUsd,
            unitRate: rate,
            unitRateLabel: formatUnitRateUsd(rate, unitKind),
            active: spec.recommendation.key === bestSpec.recommendation.key,
        };
    });

    return {
        volume,
        unitKind,
        tier: bestSpec.recommendation,
        unitRate: bestUnitRate,
        unitRateLabel: formatUnitRateUsd(bestUnitRate, unitKind),
        paygUnitRate,
        paygTotal,
        bestTotal,
        monthlySavings,
        savingsPercent,
        includedCredits,
        extraTopUpNeeded,
        checksIncludedInPlan,
        ladder,
    };
}

export function getTierRecommendationForVolume(
    volume: number,
    primaryGoal?: OnboardingPrimaryGoal | null
): OnboardingTierRecommendation {
    return estimateMonthlyVolumeCost(volume, primaryGoal).tier;
}

export function isLowVolumePersonalCandidate(volume: number): boolean {
    return volume <= 100;
}

export function buildReportsRedirectUrl(
    source: 'step1_goal' | 'step5_b2b_guardrail',
    primaryCountry?: string | null
): string {
    const params = new URLSearchParams({
        utm_source: 'smart_agent',
        utm_medium: 'onboarding',
        utm_campaign: source,
    });
    if (primaryCountry && primaryCountry.trim()) {
        params.set('country', primaryCountry.trim());
    }
    return `https://reports.verifik.co?${params.toString()}`;
}

export function resolveSmartLandingRoute(
    goal: OnboardingPrimaryGoal | null,
    primaryCountry?: string | null
): SmartLandingTarget {
    if (goal === 'full_kyc') {
        return {
            commands: ['/smart-enroll/projects'],
            displayPath: '/smart-enroll/projects',
        };
    }
    if (goal === 'full_kyb') {
        return {
            commands: ['/smart-business/projects'],
            displayPath: '/smart-business/projects',
        };
    }
    if (goal === 'smart_access_auth') {
        return {
            commands: ['/smart-access/projects'],
            displayPath: '/smart-access/projects',
        };
    }

    const country = primaryCountry?.trim() || 'Colombia';
    return {
        commands: ['/postman'],
        queryParams: { country },
        displayPath: `/postman?country=${encodeURIComponent(country)}`,
    };
}

export function buildOnboardingSavePayload(params: {
    goal: OnboardingPrimaryGoal;
    stage: OnboardingUserStage | null;
    countries: readonly string[];
    endpointIds: readonly string[];
    volume: number;
    enableSandbox: boolean;
    catalog?: readonly OnboardingCatalogEndpoint[];
}): OnboardingProfilePayload {
    const catalog = params.catalog ?? ONBOARDING_ENDPOINT_CATALOG;
    const chosenSet = new Set(params.endpointIds);
    const chosenCategories = Array.from(
        new Set(catalog.filter((e) => chosenSet.has(e.id)).map((e) => e.cat))
    );
    const tier = getTierRecommendationForVolume(params.volume, params.goal);
    const targetCountries = [...params.countries];
    const primaryCountry = targetCountries[0] ?? 'Colombia';

    return {
        primaryGoal: params.goal,
        secondaryGoals: [],
        userStage: params.stage ?? 'integrating_now',
        targetCountries,
        primaryCountry,
        targetEndpointCategories: chosenCategories,
        targetEndpoints: [...params.endpointIds],
        expectedMonthlyVolume: mapVolumeCountToBucket(params.volume),
        expectedMonthlyCount: params.volume,
        recommendedTier: tier.key,
        isCompanyConfirmed: true,
        enableSandbox: params.enableSandbox,
    };
}

export function buildReportsHandoffPayload(params: {
    source: 'step1_goal' | 'step5_b2b_guardrail';
    priorGoal?: OnboardingPrimaryGoal | null;
    nowIso?: string;
}): OnboardingProfilePayload {
    const secondaryGoals =
        params.priorGoal && params.priorGoal !== 'vehicle_report_b2c'
            ? [params.priorGoal]
            : [];
    return {
        primaryGoal: 'vehicle_report_b2c',
        secondaryGoals,
        targetCountries: [],
        targetEndpointCategories: [],
        targetEndpoints: [],
        redirectedToReportsAt: params.nowIso ?? new Date().toISOString(),
        isCompanyConfirmed: false,
    };
}

export function persistOnboardingWorkspaceHints(profile: OnboardingProfileRecord | null): void {
    if (!profile || typeof localStorage === 'undefined') {
        return;
    }

    try {
        localStorage.setItem(ONBOARDING_STORAGE_KEYS.profileCache, JSON.stringify(profile));

        const targetCountries = Array.isArray(profile.targetCountries)
            ? profile.targetCountries.filter(
                  (c): c is string => typeof c === 'string' && Boolean(c.trim())
              )
            : [];
        if (targetCountries.length > 0) {
            const existingRaw = localStorage.getItem(ONBOARDING_STORAGE_KEYS.pinnedCountries);
            let existing: string[] = [];
            try {
                const parsed = JSON.parse(existingRaw || '[]');
                if (Array.isArray(parsed)) {
                    existing = parsed.filter((x): x is string => typeof x === 'string');
                }
            } catch {
                existing = [];
            }
            const merged = Array.from(new Set([...targetCountries, ...existing]));
            localStorage.setItem(ONBOARDING_STORAGE_KEYS.pinnedCountries, JSON.stringify(merged));
        }

        const targetEndpoints = Array.isArray(profile.targetEndpoints)
            ? profile.targetEndpoints.filter(
                  (e): e is string => typeof e === 'string' && Boolean(e.trim())
              )
            : [];
        if (targetEndpoints.length > 0) {
            localStorage.setItem(
                ONBOARDING_STORAGE_KEYS.pinnedEndpoints,
                JSON.stringify(targetEndpoints)
            );
        }
    } catch {
        // Ignore storage quota / private mode failures cleanly
    }
}

export function readCachedOnboardingProfile(): OnboardingProfileRecord | null {
    if (typeof localStorage === 'undefined') {
        return null;
    }
    try {
        const raw = localStorage.getItem(ONBOARDING_STORAGE_KEYS.profileCache);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? (parsed as OnboardingProfileRecord) : null;
    } catch {
        return null;
    }
}

export function readPinnedOnboardingEndpoints(): string[] {
    if (typeof localStorage === 'undefined') {
        return [];
    }
    try {
        const raw = localStorage.getItem(ONBOARDING_STORAGE_KEYS.pinnedEndpoints);
        const parsed = JSON.parse(raw || '[]');
        return Array.isArray(parsed)
            ? parsed.filter((item): item is string => typeof item === 'string' && Boolean(item.trim()))
            : [];
    } catch {
        return [];
    }
}

/**
 * Matches a stored onboarding catalog endpoint ID (e.g. "co__v2_co_cedula")
 * against a live Postman ApiEndpoint (matching by path or normalized code).
 */
export function matchOnboardingEndpointToPostman(
    endpointIds: readonly string[],
    postmanEndpoint: { code?: string; url?: string; id?: string },
    catalog: readonly OnboardingCatalogEndpoint[] = ONBOARDING_ENDPOINT_CATALOG
): boolean {
    if (!endpointIds.length) {
        return false;
    }
    const idSet = new Set(endpointIds);
    const epCode = (postmanEndpoint.code || '').trim().toLowerCase();
    const epUrl = (postmanEndpoint.url || '').trim().toLowerCase();

    if (epCode && idSet.has(epCode)) {
        return true;
    }

    for (const item of catalog) {
        if (!idSet.has(item.id)) continue;
        const catalogPath = item.path.replace(/^(GET|POST|PUT|DELETE|PATCH)\s+/i, '').trim().toLowerCase();
        if (catalogPath && epUrl && (epUrl.endsWith(catalogPath) || epUrl.includes(`${catalogPath}?`))) {
            return true;
        }
        const normalizedId = item.id.replace(/^[a-z]{2}__v\d+_/, '').replace(/_/g, '-');
        if (epCode && (epCode === item.id.toLowerCase() || epCode.replace(/_/g, '-').includes(normalizedId))) {
            return true;
        }
    }

    return false;
}
