import '@angular/compiler';
import { readFileSync } from 'fs';
import path from 'path';
import { of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
    APP_LANG_STORAGE_KEY,
    normalizeToSupportedLang,
    resolveInitialLanguage,
    SUPPORTED_APP_LANGS,
} from 'app/core/transloco/initial-language.util';
import {
    formatOnboardingCopy,
    getOnboardingCopy,
    ONBOARDING_LANG_OPTIONS,
    ONBOARDING_WIZARD_COPY,
} from './onboarding-wizard.i18n';
import {
    ONBOARDING_COUNTRIES,
    ONBOARDING_ENDPOINT_CATALOG,
    ONBOARDING_GOALS,
    ONBOARDING_STAGES,
    ONBOARDING_STORAGE_KEYS,
} from './onboarding-wizard.catalog';
import {
    buildOnboardingSavePayload,
    buildReportsHandoffPayload,
    buildReportsRedirectUrl,
    buildSmartEnrollSignupUrl,
    clearGuestOnboardingDraft,
    DEFAULT_SMART_ENROLL_BASE_URL,
    DEFAULT_SMART_ENROLL_SIGNUP_PROJECT_ID,
    defaultCategoryForGoal,
    estimateMonthlyVolumeCost,
    evaluateGuestDraftAutoSync,
    filterOnboardingCountries,
    formatUsdWholeOrCents,
    getCategoryCounts,
    getCategoryEndpoints,
    getCountryEndpoints,
    getRequiredEndpointMin,
    getTierRecommendationForVolume,
    getVisibleEndpoints,
    GUEST_DRAFT_MAX_AGE_MS,
    isGuestDraftStale,
    isLowVolumePersonalCandidate,
    isWizardExcludedRoute,
    mapVolumeCountToBucket,
    matchOnboardingEndpointToPostman,
    persistOnboardingWorkspaceHints,
    readCachedOnboardingProfile,
    readGuestOnboardingDraft,
    readPinnedOnboardingEndpoints,
    resolveSmartLandingRoute,
    saveGuestOnboardingDraft,
    shouldShowOnboardingGate,
} from './onboarding-wizard.logic';
import {
    buildZeroPiiFunnelEventPayload,
    dispatchOnboardingFunnelEvent,
    generateOnboardingFunnelSessionId,
    getOrCreateOnboardingFunnelSessionId,
    ONBOARDING_FUNNEL_SID_STORAGE_KEY,
    ONBOARDING_FUNNEL_STARTED_STORAGE_KEY,
    OnboardingFunnelEventInput,
    OnboardingFunnelEventName,
    OnboardingFunnelEventPayload,
    OnboardingWizardService,
} from './onboarding-wizard.service';
import { OnboardingGateInput } from './onboarding-wizard.types';
import { isReportsVerifikHref } from './onboarding-wizard.component';

function makeBaseGateInput(overrides: Partial<OnboardingGateInput> = {}): OnboardingGateInput {
    return {
        isAuthenticated: true,
        sessionHydrated: true,
        settingsChecked: true,
        completedLocally: false,
        currentUrl: '/home',
        user: {
            role: 'client',
            isStaff: false,
            settings: {
                _id: 'settings-1',
                sandboxMode: false,
                onboardingProfile: null,
                onboardingBypassEligible: false,
            },
        },
        settingsMeta: {
            _id: 'settings-1',
            onboardingProfile: null,
            onboardingBypassEligible: false,
            hasActiveLegacyPlan: false,
            hasPriorActivity: false,
        },
        jwtPayload: {
            clientId: 'client-new-123',
        },
        ...overrides,
    };
}

describe('Onboarding Wizard — Catalog & Brand Hygiene', () => {
    it('hydrates all 49 countries and 425 real endpoints with docs.verifik.co links', () => {
        expect(ONBOARDING_COUNTRIES.length).toBe(49);
        expect(ONBOARDING_ENDPOINT_CATALOG.length).toBe(425);

        const col = ONBOARDING_COUNTRIES.find((c) => c.id === 'Colombia');
        const dr = ONBOARDING_COUNTRIES.find((c) => c.id === 'Dominican Republic');
        const de = ONBOARDING_COUNTRIES.find((c) => c.id === 'Germany');
        expect(col?.count).toBe(91);
        expect(dr?.count).toBe(2);
        expect(de?.count).toBe(1);

        for (const ep of ONBOARDING_ENDPOINT_CATALOG) {
            expect(ep.docsUrl.startsWith('https://docs.verifik.co/')).toBe(true);
            expect(ep.name.trim().length).toBeGreaterThan(0);
            expect(ep.path.trim().length).toBeGreaterThan(0);
        }
    });

    it('uses official Verifik SVG logo assets (light + dark) and contains no competitor names or verifik.app URLs', () => {
        const html = readFileSync(
            path.resolve(__dirname, 'onboarding-wizard.component.html'),
            'utf-8'
        );
        const ts = readFileSync(
            path.resolve(__dirname, 'onboarding-wizard.component.ts'),
            'utf-8'
        );
        const combined = `${html}\n${ts}\n${JSON.stringify(ONBOARDING_GOALS)}\n${JSON.stringify(ONBOARDING_STAGES)}`;

        expect(ts).toContain('/images/logo/logo_verifik_brand.svg');
        expect(ts).toContain('/images/logo/logo_verifik_brand_on_dark.svg');
        expect(html).toContain('[src]="logoSrc()"');
        expect(html).not.toContain('brand-mark');

        expect(combined.toLowerCase()).not.toContain('didit');
        expect(combined.toLowerCase()).not.toContain('verifik.app');

        // Every endpoint Docs link opens in a new tab and stops row-toggle propagation
        expect(html).toContain('target="_blank"');
        expect(html).toContain('rel="noopener noreferrer"');
        expect(html).toContain('(click)="$event.stopPropagation()"');
    });
});

describe('Onboarding Wizard — Dynamic min(3, available) Endpoint Selection Rule', () => {
    it('enforces min 3 for Colombia (91 endpoints)', () => {
        const pool = getCategoryEndpoints(['Colombia'], 'smart_check_api', 'all');
        expect(pool.length).toBe(91);
        expect(getRequiredEndpointMin(pool.length)).toBe(3);
    });

    it('enforces min 2 for Dominican Republic (2 endpoints)', () => {
        const pool = getCategoryEndpoints(['Dominican Republic'], 'smart_check_api', 'all');
        expect(pool.length).toBe(2);
        expect(getRequiredEndpointMin(pool.length)).toBe(2);
    });

    it('enforces min 1 for Germany (1 endpoint)', () => {
        const pool = getCategoryEndpoints(['Germany'], 'smart_check_api', 'all');
        expect(pool.length).toBe(1);
        expect(getRequiredEndpointMin(pool.length)).toBe(1);
    });

    it('returns 0 when a category pool is empty', () => {
        expect(getRequiredEndpointMin(0)).toBe(0);
        const deVehicles = getCategoryEndpoints(['Germany'], 'smart_check_api', 'vehicles');
        expect(deVehicles.length).toBe(0);
        expect(getRequiredEndpointMin(deVehicles.length)).toBe(0);
    });

    it('includes Global biometrics endpoints when goal is full_kyc or biometrics tab is selected', () => {
        const kycPool = getCountryEndpoints(['Germany'], 'full_kyc', 'all');
        expect(kycPool.length).toBeGreaterThan(1);
        expect(kycPool.some((e) => e.cat === 'biometrics')).toBe(true);
        expect(getRequiredEndpointMin(kycPool.length)).toBe(3);

        const bioTab = getCategoryEndpoints(['Germany'], 'smart_check_api', 'biometrics');
        expect(bioTab.length).toBeGreaterThanOrEqual(3);
        expect(getRequiredEndpointMin(bioTab.length)).toBe(3);
    });

    it('filters endpoints by live search query and computes accurate category counts', () => {
        const runtMatches = getVisibleEndpoints(['Colombia'], 'vehicle_api', 'vehicles', 'runt');
        expect(runtMatches.length).toBeGreaterThan(0);
        expect(runtMatches.every((e) => e.cat === 'vehicles')).toBe(true);

        const counts = getCategoryCounts(['Colombia'], 'smart_check_api');
        expect(counts.all).toBe(91);
        expect(counts.citizens).toBeGreaterThan(0);
        expect(counts.vehicles).toBeGreaterThan(0);
        expect(counts.companies).toBeGreaterThan(0);
        expect(counts.background).toBeGreaterThan(0);
        expect(counts.biometrics).toBeGreaterThan(0);
    });

    it('shows top 9 countries by default and all 49 when toggled or searched', () => {
        expect(filterOnboardingCountries('', false).length).toBe(9);
        expect(filterOnboardingCountries('', true).length).toBe(49);
        const searchDe = filterOnboardingCountries('germany', false);
        expect(searchDe.map((c) => c.id)).toEqual(['Germany']);
    });

    it('maps each primary goal to its natural default endpoint category', () => {
        expect(defaultCategoryForGoal('vehicle_api')).toBe('vehicles');
        expect(defaultCategoryForGoal('full_kyb')).toBe('companies');
        expect(defaultCategoryForGoal('full_kyc')).toBe('biometrics');
        expect(defaultCategoryForGoal('smart_access_auth')).toBe('biometrics');
        expect(defaultCategoryForGoal('smart_check_api')).toBe('all');
    });
});

describe('Onboarding Wizard — B2B Guardrail & reports.verifik.co Handoff', () => {
    it('highlights the personal-check B2B guardrail card when volume <= 100/mo', () => {
        expect(isLowVolumePersonalCandidate(10)).toBe(true);
        expect(isLowVolumePersonalCandidate(100)).toBe(true);
        expect(isLowVolumePersonalCandidate(110)).toBe(false);
        expect(isLowVolumePersonalCandidate(1500)).toBe(false);
    });

    it('builds UTM-tagged reports.verifik.co redirect URLs cleanly', () => {
        const step1Url = buildReportsRedirectUrl('step1_goal');
        expect(step1Url).toContain('https://reports.verifik.co?');
        expect(step1Url).toContain('utm_source=smart_agent');
        expect(step1Url).toContain('utm_medium=onboarding');
        expect(step1Url).toContain('utm_campaign=step1_goal');

        const step5Url = buildReportsRedirectUrl('step5_b2b_guardrail', 'Colombia');
        expect(step5Url).toContain('utm_campaign=step5_b2b_guardrail');
        expect(step5Url).toContain('country=Colombia');
    });

    it('builds vehicle_report_b2c handoff payload with redirectedToReportsAt and isCompanyConfirmed=false', () => {
        const payload = buildReportsHandoffPayload({
            source: 'step1_goal',
            nowIso: '2026-12-12T20:00:00.000Z',
        });
        expect(payload.primaryGoal).toBe('vehicle_report_b2c');
        expect(payload.redirectedToReportsAt).toBe('2026-12-12T20:00:00.000Z');
        expect(payload.isCompanyConfirmed).toBe(false);
        expect(payload.targetCountries).toEqual([]);
        expect(payload.targetEndpoints).toEqual([]);

        const fromStep5 = buildReportsHandoffPayload({
            source: 'step5_b2b_guardrail',
            priorGoal: 'smart_check_api',
            nowIso: '2026-12-12T20:05:00.000Z',
        });
        expect(fromStep5.primaryGoal).toBe('vehicle_report_b2c');
        expect(fromStep5.secondaryGoals).toEqual(['smart_check_api']);
    });
});

describe('Onboarding Wizard — Unavoidable Gate Visibility & Bypass Rules', () => {
    it('BLOCKS brand-new unprofiled business clients on app routes', () => {
        expect(shouldShowOnboardingGate(makeBaseGateInput({ currentUrl: '/home' }))).toBe(true);
        expect(shouldShowOnboardingGate(makeBaseGateInput({ currentUrl: '/postman' }))).toBe(true);
        expect(
            shouldShowOnboardingGate(makeBaseGateInput({ currentUrl: '/smart-enroll/projects' }))
        ).toBe(true);
    });

    it('hides gate when unhydrated, unchecked, completed locally, auth modal open, or auto-syncing draft', () => {
        expect(shouldShowOnboardingGate(makeBaseGateInput({ sessionHydrated: false }))).toBe(false);
        expect(shouldShowOnboardingGate(makeBaseGateInput({ settingsChecked: false }))).toBe(false);
        expect(shouldShowOnboardingGate(makeBaseGateInput({ completedLocally: true }))).toBe(false);
        expect(shouldShowOnboardingGate(makeBaseGateInput({ authModalOpen: true }))).toBe(false);
        expect(shouldShowOnboardingGate(makeBaseGateInput({ autoSyncingDraft: true }))).toBe(false);
    });

    it('ACTIVATES guest 5-step onboarding on app routes when logged out, unless a token is hydrating or sign-in modal is open', () => {
        const guestOnHome: OnboardingGateInput = {
            isAuthenticated: false,
            sessionHydrated: false,
            settingsChecked: false,
            completedLocally: false,
            currentUrl: '/home',
            hasPendingSessionToken: false,
            authModalOpen: false,
        };
        expect(shouldShowOnboardingGate(guestOnHome)).toBe(true);
        expect(shouldShowOnboardingGate({ ...guestOnHome, currentUrl: '/' })).toBe(true);
        expect(shouldShowOnboardingGate({ ...guestOnHome, currentUrl: '/postman' })).toBe(true);
        expect(shouldShowOnboardingGate({ ...guestOnHome, currentUrl: '/subscription-plans' })).toBe(true);

        // Zero flash while an existing JWT is still hydrating on page reload
        expect(
            shouldShowOnboardingGate({ ...guestOnHome, hasPendingSessionToken: true })
        ).toBe(false);

        // Cleanly yields to AuthModal when guest clicks "Already have an account? Sign in"
        expect(shouldShowOnboardingGate({ ...guestOnHome, authModalOpen: true })).toBe(false);
    });

    it('NEVER mounts on auth, public, status-check, or standalone callback routes (guest or authenticated)', () => {
        const excluded = [
            '/sign-in',
            '/sign-up',
            '/auth/docs-connect',
            '/auth/mcp-connect',
            '/public/report',
            '/liveness-3d',
            '/pricing',
            '/pricing?interval=year',
            '/forgot-password',
            '/reset-password',
            '/bridge?token=abc',
            '/proposal/123',
            '/pay/return',
            '/smart-access-callback',
            '/smart-monitor/status-check',
            '/smart-monitor/status-check?region=co',
            '/status-check',
        ];
        for (const route of excluded) {
            expect(isWizardExcludedRoute(route)).toBe(true);
            expect(shouldShowOnboardingGate(makeBaseGateInput({ currentUrl: route }))).toBe(false);
            expect(
                shouldShowOnboardingGate({
                    isAuthenticated: false,
                    sessionHydrated: false,
                    settingsChecked: false,
                    completedLocally: false,
                    currentUrl: route,
                })
            ).toBe(false);
        }
    });

    it('BYPASSES clients who already completed onboarding (completedAt is set)', () => {
        const completed = makeBaseGateInput({
            settingsMeta: {
                onboardingProfile: {
                    completedAt: '2026-12-12T18:00:00.000Z',
                    primaryGoal: 'full_kyc',
                },
            },
        });
        expect(shouldShowOnboardingGate(completed)).toBe(false);
    });

    it('BYPASSES invited Staff members (role=staff, isStaff, or JWT staffId)', () => {
        expect(
            shouldShowOnboardingGate(
                makeBaseGateInput({ user: { role: 'staff', isStaff: false } })
            )
        ).toBe(false);
        expect(
            shouldShowOnboardingGate(
                makeBaseGateInput({ user: { role: 'client', isStaff: true } })
            )
        ).toBe(false);
        expect(
            shouldShowOnboardingGate(
                makeBaseGateInput({ jwtPayload: { clientId: 'c1', staffId: 's1' } })
            )
        ).toBe(false);
    });

    it('BYPASSES SuperAdmins and impersonated sessions', () => {
        expect(
            shouldShowOnboardingGate(
                makeBaseGateInput({ user: { isSuperAdmin: true } })
            )
        ).toBe(false);
        expect(
            shouldShowOnboardingGate(
                makeBaseGateInput({ user: { role: 'superAdmin' } })
            )
        ).toBe(false);
        expect(
            shouldShowOnboardingGate(
                makeBaseGateInput({ jwtPayload: { superAdminId: 'sa-1' } })
            )
        ).toBe(false);
        expect(
            shouldShowOnboardingGate(
                makeBaseGateInput({ jwtPayload: { clientId: 'c1', impersonatedBy: 'sa-1' } })
            )
        ).toBe(false);
        expect(
            shouldShowOnboardingGate(
                makeBaseGateInput({
                    jwtPayload: { clientId: 'c1', personifyId: 'sa-1', role: 'client' },
                })
            )
        ).toBe(false);
    });

    it('BYPASSES active legacy paying clients (like WIWO)', () => {
        expect(
            shouldShowOnboardingGate(
                makeBaseGateInput({
                    settingsMeta: { onboardingBypassEligible: true },
                })
            )
        ).toBe(false);
        expect(
            shouldShowOnboardingGate(
                makeBaseGateInput({
                    settingsMeta: { hasActiveLegacyPlan: true },
                })
            )
        ).toBe(false);
        expect(
            shouldShowOnboardingGate(
                makeBaseGateInput({
                    settingsMeta: { hasPriorActivity: true },
                })
            )
        ).toBe(false);
    });
});

describe('Onboarding Wizard — Tier Recommendation, v4 Pricing & Workspace Routing', () => {
    beforeEach(() => {
        const store = new Map<string, string>();
        Object.defineProperty(globalThis, 'localStorage', {
            configurable: true,
            writable: true,
            value: {
                get length() {
                    return store.size;
                },
                clear: () => store.clear(),
                getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
                key: (index: number) => Array.from(store.keys())[index] ?? null,
                removeItem: (key: string) => store.delete(key),
                setItem: (key: string, value: string) => store.set(String(key), String(value)),
            },
        });
    });

    it('calculates exact v4 pricing tiers and volume buckets across thresholds', () => {
        expect(mapVolumeCountToBucket(250)).toBe('under_500');
        expect(getTierRecommendationForVolume(250)).toMatchObject({
            key: 'free_plan',
            name: 'Pay-as-you-go',
            monthlyUsd: 0,
            api: '$0.30',
            kyc: '$0.200',
            human: '$0.100',
            mau: '50,000 free MAU',
        });

        expect(mapVolumeCountToBucket(1500)).toBe('500_to_2500');
        expect(getTierRecommendationForVolume(1500)).toMatchObject({
            key: 'smartPlus',
            name: 'SmartPlus',
            monthlyUsd: 299,
            includedCreditsUsd: 299,
            api: '$0.20',
            kyc: '$0.155',
            human: '$0.085',
            mau: '50,000 free MAU',
        });

        expect(mapVolumeCountToBucket(5000)).toBe('2500_to_10000');
        expect(getTierRecommendationForVolume(5000)).toMatchObject({
            key: 'smartBusiness',
            name: 'SmartBusiness',
            monthlyUsd: 649,
            includedCreditsUsd: 649,
            api: '$0.15',
            kyc: '$0.130',
            human: '$0.075',
            mau: '50,000 free MAU',
        });

        expect(mapVolumeCountToBucket(15000)).toBe('over_10000');
        expect(getTierRecommendationForVolume(15000)).toMatchObject({
            key: 'smartEnterprise',
            name: 'SmartEnterprise',
            monthlyUsd: 1300,
            includedCreditsUsd: 1300,
            api: '$0.10',
            kyc: '$0.105',
            human: '$0.070',
            mau: '50,000 free MAU',
        });
    });

    it('resolves smart landing routes for every primary goal', () => {
        expect(resolveSmartLandingRoute('full_kyc', 'Mexico')).toEqual({
            commands: ['/smart-enroll/projects'],
            displayPath: '/smart-enroll/projects',
        });
        expect(resolveSmartLandingRoute('full_kyb', 'Colombia')).toEqual({
            commands: ['/smart-business/projects'],
            displayPath: '/smart-business/projects',
        });
        expect(resolveSmartLandingRoute('smart_access_auth', 'United States')).toEqual({
            commands: ['/smart-access/projects'],
            displayPath: '/smart-access/projects',
        });
        expect(resolveSmartLandingRoute('smart_check_api', 'Mexico')).toEqual({
            commands: ['/postman'],
            queryParams: { country: 'Mexico' },
            displayPath: '/postman?country=Mexico',
        });
        expect(resolveSmartLandingRoute('vehicle_api', 'Chile')).toEqual({
            commands: ['/postman'],
            queryParams: { country: 'Chile' },
            displayPath: '/postman?country=Chile',
        });
    });

    it('builds complete PUT payload and persists Postman pins cleanly', () => {
        const payload = buildOnboardingSavePayload({
            goal: 'full_kyc',
            stage: 'exploring_sandbox',
            countries: ['Mexico', 'Colombia'],
            endpointIds: ['mx__v2_mx_curp', 'gl__v2_ocr_scan_agent', 'gl__v2_human_id_encrypt'],
            volume: 3000,
            enableSandbox: true,
        });

        expect(payload.primaryCountry).toBe('Mexico');
        expect(payload.targetCountries).toEqual(['Mexico', 'Colombia']);
        expect(payload.expectedMonthlyVolume).toBe('2500_to_10000');
        expect(payload.expectedMonthlyCount).toBe(3000);
        // At 3,000 Full KYC checks/mo, SmartPlus ($465) is genuinely cheaper than SmartBusiness ($649)
        expect(payload.recommendedTier).toBe('smartPlus');
        expect(payload.enableSandbox).toBe(true);
        expect(payload.isCompanyConfirmed).toBe(true);

        persistOnboardingWorkspaceHints({
            ...payload,
            completedAt: '2026-12-12T20:10:00.000Z',
        });

        expect(JSON.parse(localStorage.getItem(ONBOARDING_STORAGE_KEYS.pinnedCountries) || '[]')).toEqual([
            'Mexico',
            'Colombia',
        ]);
        expect(readPinnedOnboardingEndpoints()).toEqual([
            'mx__v2_mx_curp',
            'gl__v2_ocr_scan_agent',
            'gl__v2_human_id_encrypt',
        ]);
        expect(readCachedOnboardingProfile()?.primaryCountry).toBe('Mexico');
    });

    it('matches catalog targetEndpoints to live Postman ApiEndpoint objects by path or code', () => {
        expect(
            matchOnboardingEndpointToPostman(['co__v2_co_cedula'], {
                code: 'co_api_cedula',
                url: 'https://api.verifik.co/v2/co/cedula',
            })
        ).toBe(true);

        expect(
            matchOnboardingEndpointToPostman(['co__v2_co_runt_vehicle_by_plate'], {
                code: 'co_api_runt_plate',
                url: 'https://api.verifik.co/v2/co/runt/vehicle-by-plate?plate=ABC123',
            })
        ).toBe(true);

        expect(
            matchOnboardingEndpointToPostman(['co__v2_co_cedula'], {
                code: 'mx_api_curp',
                url: 'https://api.verifik.co/v2/mx/curp',
            })
        ).toBe(false);
    });
});

describe('Onboarding Wizard — Guest SmartEnroll Handoff, Draft Persistence & Post-Login Auto-Sync', () => {
    beforeEach(() => {
        const store = new Map<string, string>();
        Object.defineProperty(globalThis, 'localStorage', {
            configurable: true,
            writable: true,
            value: {
                get length() {
                    return store.size;
                },
                clear: () => store.clear(),
                getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
                key: (index: number) => Array.from(store.keys())[index] ?? null,
                removeItem: (key: string) => store.delete(key),
                setItem: (key: string, value: string) => store.set(String(key), String(value)),
            },
        });
    });

    it('builds exact SmartEnroll web-sdk signup URLs from environment config (never verifik.app)', () => {
        // Production defaults (matching auth-modal.component.html & environment.prod.ts)
        expect(buildSmartEnrollSignupUrl()).toBe(
            `${DEFAULT_SMART_ENROLL_BASE_URL}/sign-up/${DEFAULT_SMART_ENROLL_SIGNUP_PROJECT_ID}`
        );
        expect(
            buildSmartEnrollSignupUrl('https://access.verifik.co/', '6332941ccde4f719d9c00f9e')
        ).toBe('https://access.verifik.co/sign-up/6332941ccde4f719d9c00f9e');

        // Staging / Sandbox
        expect(
            buildSmartEnrollSignupUrl('https://sandbox-access.verifik.co', '6266193db77ccc8111730c90')
        ).toBe('https://sandbox-access.verifik.co/sign-up/6266193db77ccc8111730c90');

        // Local dev
        expect(
            buildSmartEnrollSignupUrl('https://access.app', '6266193db77ccc8111730c90')
        ).toBe('https://access.app/sign-up/6266193db77ccc8111730c90');
    });

    it('takes the sign-up link of the log in box from the environment, not from a fixed production address', () => {
        const authModal = path.resolve(__dirname, '../../layout/common/auth-modal/auth-modal.component');
        const html = readFileSync(`${authModal}.html`, 'utf8');

        expect(html).toContain('[href]="signUpUrl"');
        expect(html).not.toContain('https://access.verifik.co');
        expect(readFileSync(`${authModal}.ts`, 'utf8')).toContain(
            'buildSmartEnrollSignupUrl(environment.kycBaseUrl, environment.projectId)'
        );
    });

    it('renders guest header Sign in button, language switcher, and dedicated Create Account with SmartEnroll step in template', () => {
        const html = readFileSync(
            path.resolve(__dirname, 'onboarding-wizard.component.html'),
            'utf-8'
        );
        expect(html).toContain('data-testid="guest-header-signin"');
        expect(html).toContain('copy().nav.alreadyHaveAccount');
        expect(html).toContain('data-testid="wizard-lang-switcher"');
        expect(html).toContain('data-testid="wizard-lang-menu"');
        expect(html).toContain('data-testid="guest-continue-create-account"');
        expect(html).toContain("@case ('create_account')");
        expect(html).toContain('copy().createAccount.primaryCta');
        expect(html).toContain('[href]="smartEnrollSignupUrl()"');
        expect(html).toContain('copy().createAccount.secondaryCta');
    });

    it('persists verifik_guest_onboarding_draft in localStorage and auto-discards drafts older than 7 days', () => {
        const now = Date.parse('2026-12-12T20:00:00.000Z');
        const payload = buildOnboardingSavePayload({
            goal: 'full_kyc',
            stage: 'exploring_sandbox',
            countries: ['Colombia', 'Mexico'],
            endpointIds: ['co__v2_co_cedula', 'gl__v2_ocr_scan_agent', 'gl__v2_human_id_encrypt'],
            volume: 1500,
            enableSandbox: true,
        });

        const saved = saveGuestOnboardingDraft(payload, now);
        expect(saved.payload.primaryGoal).toBe('full_kyc');
        expect(localStorage.getItem(ONBOARDING_STORAGE_KEYS.guestDraft)).toBeTruthy();

        // Still fresh after 6 days (1,500 Full KYC checks -> SmartBasic $270 beats SmartPlus $299)
        const fresh = readGuestOnboardingDraft(now + 6 * 24 * 60 * 60 * 1000);
        expect(fresh?.payload.primaryCountry).toBe('Colombia');
        expect(fresh?.payload.recommendedTier).toBe('smartBasic');

        // Stale after > 7 days -> discarded automatically
        expect(isGuestDraftStale(saved.savedAt, now + GUEST_DRAFT_MAX_AGE_MS + 1000)).toBe(true);
        expect(readGuestOnboardingDraft(now + GUEST_DRAFT_MAX_AGE_MS + 1000)).toBeNull();
        expect(localStorage.getItem(ONBOARDING_STORAGE_KEYS.guestDraft)).toBeNull();

        // Explicit clear works cleanly
        saveGuestOnboardingDraft(payload, now);
        clearGuestOnboardingDraft();
        expect(readGuestOnboardingDraft(now)).toBeNull();
    });

    it('auto-syncs guest draft for new unprofiled clients and safely discards for already-profiled, legacy (WIWO), staff, or superAdmin accounts', () => {
        const now = Date.parse('2026-12-12T20:00:00.000Z');
        const payload = buildOnboardingSavePayload({
            goal: 'smart_check_api',
            stage: 'integrating_now',
            countries: ['Mexico'],
            endpointIds: ['mx__v2_mx_curp', 'mx__v2_mx_rfc', 'mx__v2_mx_nss'],
            volume: 2500,
            enableSandbox: false,
        });
        const draft = saveGuestOnboardingDraft(payload, now);

        // New unprofiled authenticated business client -> SYNC
        expect(
            evaluateGuestDraftAutoSync({
                isAuthenticated: true,
                sessionHydrated: true,
                settingsChecked: true,
                user: { role: 'client', isStaff: false, settings: { onboardingProfile: null } },
                settingsMeta: { onboardingProfile: null, onboardingBypassEligible: false },
                jwtPayload: { clientId: 'new-client-1' },
                draft,
                nowMs: now + 1000,
            })
        ).toBe('sync');

        // Still waiting while session/settings haven't hydrated
        expect(
            evaluateGuestDraftAutoSync({
                isAuthenticated: true,
                sessionHydrated: false,
                settingsChecked: false,
                draft,
                nowMs: now + 1000,
            })
        ).toBe('wait');

        // Already completed profile -> DISCARD (never overwrite!)
        expect(
            evaluateGuestDraftAutoSync({
                isAuthenticated: true,
                sessionHydrated: true,
                settingsChecked: true,
                settingsMeta: {
                    onboardingProfile: { completedAt: '2026-11-01T00:00:00.000Z', primaryGoal: 'full_kyb' },
                },
                draft,
                nowMs: now + 1000,
            })
        ).toBe('discard');

        // Active legacy paying client (e.g. WIWO) -> DISCARD (never overwrite!)
        expect(
            evaluateGuestDraftAutoSync({
                isAuthenticated: true,
                sessionHydrated: true,
                settingsChecked: true,
                settingsMeta: { onboardingBypassEligible: true, hasActiveLegacyPlan: true },
                draft,
                nowMs: now + 1000,
            })
        ).toBe('discard');

        // Invited staff / SuperAdmin -> DISCARD
        expect(
            evaluateGuestDraftAutoSync({
                isAuthenticated: true,
                sessionHydrated: true,
                settingsChecked: true,
                user: { role: 'staff', isStaff: true },
                draft,
                nowMs: now + 1000,
            })
        ).toBe('discard');

        expect(
            evaluateGuestDraftAutoSync({
                isAuthenticated: true,
                sessionHydrated: true,
                settingsChecked: true,
                jwtPayload: { superAdminId: 'sa-1' },
                draft,
                nowMs: now + 1000,
            })
        ).toBe('discard');

        // Stale draft (> 7 days) -> DISCARD
        expect(
            evaluateGuestDraftAutoSync({
                isAuthenticated: true,
                sessionHydrated: true,
                settingsChecked: true,
                draft,
                nowMs: now + GUEST_DRAFT_MAX_AGE_MS + 5000,
            })
        ).toBe('discard');
    });
});

function collectLeafPaths(obj: unknown, prefix = ''): Map<string, string> {
    const out = new Map<string, string>();
    if (obj && typeof obj === 'object') {
        for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
            const next = prefix ? `${prefix}.${k}` : k;
            if (v && typeof v === 'object') {
                for (const [ck, cv] of collectLeafPaths(v, next)) {
                    out.set(ck, cv);
                }
            } else if (typeof v === 'string') {
                out.set(next, v);
            }
        }
    }
    return out;
}

describe('Onboarding Wizard — Browser Language Auto-Detection & 7-Locale i18n', () => {
    it('auto-detects browser language on arrival with saved localStorage preference taking priority', () => {
        const makeStorage = (val: string | null) => ({
            getItem: (key: string) => (key === APP_LANG_STORAGE_KEY ? val : null),
        });

        // Priority 1: explicit saved preference wins over browser languages
        expect(resolveInitialLanguage(makeStorage('fr'), ['es-CO', 'en-US'], 'es-CO')).toBe('fr');
        expect(resolveInitialLanguage(makeStorage('pt-BR'), ['en-US'], 'en-US')).toBe('pt');

        // Priority 2: first-time arrival auto-detects from navigator.languages / navigator.language
        expect(resolveInitialLanguage(makeStorage(null), ['es-CO', 'en-US'], 'es-CO')).toBe('es');
        expect(resolveInitialLanguage(makeStorage(null), ['pt-BR'], 'pt-BR')).toBe('pt');
        expect(resolveInitialLanguage(makeStorage(null), ['fr-CA'], 'fr-CA')).toBe('fr');
        expect(resolveInitialLanguage(makeStorage(null), ['zh-TW'], 'zh-TW')).toBe('zh');
        expect(resolveInitialLanguage(makeStorage(null), ['zh-Hans-CN'], 'zh-Hans-CN')).toBe('zh');
        expect(resolveInitialLanguage(makeStorage(null), ['ja-JP'], 'ja-JP')).toBe('ja');
        expect(resolveInitialLanguage(makeStorage(null), ['ko-KR'], 'ko-KR')).toBe('ko');

        // Respects navigator.languages preference order (skips unsupported de-DE, picks es-MX)
        expect(
            resolveInitialLanguage(makeStorage(null), ['de-DE', 'es-MX', 'en-US'], 'de-DE')
        ).toBe('es');
        expect(
            resolveInitialLanguage(makeStorage(null), ['ru-RU', 'pt-PT', 'es-ES'], 'ru-RU')
        ).toBe('pt');

        // Falls back to navigator.language if navigator.languages is empty
        expect(resolveInitialLanguage(makeStorage(null), [], 'es-AR')).toBe('es');

        // Priority 3: unsupported browser languages fall back cleanly to 'en'
        expect(resolveInitialLanguage(makeStorage(null), ['de-DE', 'it-IT'], 'de-DE')).toBe('en');

        // Gracefully handles storage errors
        const throwingStorage = {
            getItem: () => {
                throw new Error('SecurityError');
            },
        };
        expect(resolveInitialLanguage(throwingStorage, ['es-CO'], 'es-CO')).toBe('es');

        // normalizeToSupportedLang handles underscores and casing
        expect(normalizeToSupportedLang('ES_co')).toBe('es');
        expect(normalizeToSupportedLang('de-DE')).toBeNull();
    });

    it('provides complete, non-empty translations across all 7 locales with zero competitor mentions or verifik.app links', () => {
        expect(SUPPORTED_APP_LANGS).toEqual(['en', 'es', 'pt', 'fr', 'ja', 'ko', 'zh']);
        expect(ONBOARDING_LANG_OPTIONS.map((o) => o.id)).toEqual([...SUPPORTED_APP_LANGS]);

        const enLeaves = collectLeafPaths(ONBOARDING_WIZARD_COPY.en);
        expect(enLeaves.size).toBeGreaterThan(70);

        for (const lang of SUPPORTED_APP_LANGS) {
            const copy = getOnboardingCopy(lang);
            const leaves = collectLeafPaths(copy);

            for (const [key] of enLeaves) {
                const value = leaves.get(key);
                expect(value, `Missing key "${key}" in locale "${lang}"`).toBeTruthy();
                expect(value!.trim().length, `Empty key "${key}" in locale "${lang}"`).toBeGreaterThan(0);
            }

            const serialized = JSON.stringify(copy).toLowerCase();
            expect(serialized, `Competitor leak in "${lang}"`).not.toContain('didit');
            expect(serialized, `verifik.app leak in "${lang}"`).not.toContain('verifik.app');
        }

        // Verify Spanish & Portuguese idiomatic headlines and interpolation
        expect(getOnboardingCopy('es-CO').step1.title).toContain('Verifik');
        expect(getOnboardingCopy('es-CO').createAccount.primaryCta).toContain('SmartEnroll');
        expect(getOnboardingCopy('pt-BR').createAccount.primaryCta).toContain('SmartEnroll');
        expect(formatOnboardingCopy('Step 3 · {count} countries', { count: 49 })).toBe(
            'Step 3 · 49 countries'
        );

        // Verify exact 7-locale Popular badge labels
        expect(ONBOARDING_WIZARD_COPY.en.step4.popularBadge).toBe('Popular');
        expect(ONBOARDING_WIZARD_COPY.es.step4.popularBadge).toBe('Popular');
        expect(ONBOARDING_WIZARD_COPY.pt.step4.popularBadge).toBe('Popular');
        expect(ONBOARDING_WIZARD_COPY.fr.step4.popularBadge).toBe('Populaire');
        expect(ONBOARDING_WIZARD_COPY.ja.step4.popularBadge).toBe('人気');
        expect(ONBOARDING_WIZARD_COPY.ko.step4.popularBadge).toBe('인기');
        expect(ONBOARDING_WIZARD_COPY.zh.step4.popularBadge).toBe('热门');
    });
});

describe('Onboarding Wizard — Production Popularity Ordering & Privacy Hygiene', () => {
    it('sorts Colombia Vehicles with SIMIT and RUNT at the top (never Bogotá Taxi Driver first)', () => {
        const coVehicles = getCategoryEndpoints(['Colombia'], 'vehicle_api', 'vehicles');
        expect(coVehicles.length).toBeGreaterThan(10);

        const top5Paths = coVehicles.slice(0, 5).map((e) => e.path);
        expect(top5Paths[0]).toBe('GET /v2/co/simit/consultar');
        expect(top5Paths[1]).toBe('GET /v2/co/runt/vehicle-by-vin');
        expect(top5Paths[2]).toBe('GET /v2/co/runt/conductor');
        expect(top5Paths[3]).toBe('GET /v2/co/runt/vehicle-by-plate');
        expect(top5Paths[4]).toBe('GET /v2/co/runt/vehiculo');
        expect(coVehicles[0].name.toLowerCase()).not.toContain('taxi');

        // Top 3 have Popular badge
        expect(coVehicles[0].isPopular).toBe(true);
        expect(coVehicles[1].isPopular).toBe(true);
        expect(coVehicles[2].isPopular).toBe(true);
    });

    it('sorts Colombia Citizens, Companies, Background, and Peru by real production popularity', () => {
        const coCitizens = getCategoryEndpoints(['Colombia'], 'smart_check_api', 'citizens');
        expect(coCitizens[0].path).toBe('GET /v2/co/cedula');
        expect(coCitizens[0].isPopular).toBe(true);

        const coCompanies = getCategoryEndpoints(['Colombia'], 'full_kyb', 'companies');
        expect(coCompanies[0].path).toBe('GET /v3/co/rues-complete');
        expect(coCompanies[1].path).toBe('GET /v2/co/company/dian');
        expect(coCompanies[0].isPopular).toBe(true);
        expect(coCompanies[1].isPopular).toBe(true);

        const coBg = getCategoryEndpoints(['Colombia'], 'smart_check_api', 'background');
        expect(coBg[0].path).toBe('GET /v2/co/afiliaciones');
        expect(coBg.slice(0, 5).map((e) => e.path)).toEqual(
            expect.arrayContaining([
                'GET /v2/co/afiliaciones',
                'GET /v2/co/procuraduria/antecedentes',
                'GET /v2/co/cedula/rethus',
                'GET /v2/co/rama/procesos',
            ])
        );

        const peruAll = getCategoryEndpoints(['Peru'], 'smart_check_api', 'all');
        expect(peruAll[0].path).toBe('GET /v3/pe/cedula');
        expect(peruAll[1].path).toBe('GET /v3/pe/cedula/extra');
    });

    it('pins flagship Biometrics & OCR products (Scan Agent, Document Liveness, HumanID) ahead of legacy endpoints', () => {
        const bio = getCategoryEndpoints(['Colombia'], 'full_kyc', 'biometrics');
        expect(bio.slice(0, 6).map((e) => e.path)).toEqual([
            'POST /v2/ocr/scan-agent',
            'POST /v2/document-liveness',
            'POST /v2/human-id/encrypt',
            'POST /v2/human-id/decrypt',
            'POST /v2/face-recognition/liveness',
            'POST /v2/face-recognition/compare-with-liveness',
        ]);
        expect(bio[0].isPopular).toBe(true);
        expect(bio[1].isPopular).toBe(true);
        expect(bio[2].isPopular).toBe(true);

        const scanStudioIdx = bio.findIndex((e) => e.path === 'POST /v3/ocr/scan-studio');
        const faceSearchIdx = bio.findIndex((e) => e.path === 'POST /v2/face-recognition/search');
        expect(scanStudioIdx).toBeGreaterThan(5);
        expect(faceSearchIdx).toBeGreaterThan(5);
    });

    it('never leaks raw production call counts or internal statistics in the catalog or template', () => {
        const catalogSource = readFileSync(
            path.resolve(__dirname, 'onboarding-wizard.catalog.ts'),
            'utf-8'
        );
        const templateSource = readFileSync(
            path.resolve(__dirname, 'onboarding-wizard.component.html'),
            'utf-8'
        );
        const combined = `${catalogSource}\n${templateSource}`;

        expect(combined).not.toContain('totalCalls');
        expect(combined).not.toContain('okCalls');
        expect(combined).not.toContain('clientDays');
        expect(combined).not.toContain('1395848');
        expect(combined).not.toContain('331382');
        expect(combined).not.toContain('statisticsapirequests');
        expect(templateSource).toContain('data-testid="ep-popular-badge"');

        // Ensure all 425 endpoint IDs are strictly unique (no Angular @for track collisions)
        const ids = ONBOARDING_ENDPOINT_CATALOG.map((e) => e.id);
        expect(new Set(ids).size).toBe(ids.length);
    });
});

describe('Onboarding Wizard — Step 5 Real-Time USD Equivalent, Savings & 5-Tier Ladder', () => {
    it('computes exact SmartCheck / Vehicle / KYB monthly USD equivalents and savings across all 5 tiers', () => {
        // 100 checks -> PAYG ($30)
        const at100 = estimateMonthlyVolumeCost(100, 'smart_check_api');
        expect(at100.tier.key).toBe('free_plan');
        expect(at100.paygTotal).toBe(30);
        expect(at100.bestTotal).toBe(30);
        expect(at100.monthlySavings).toBe(0);
        expect(at100.savingsPercent).toBe(0);

        // 250 checks -> PAYG ($75, cheaper than SmartBasic $129)
        const at250 = estimateMonthlyVolumeCost(250, 'smart_check_api');
        expect(at250.tier.key).toBe('free_plan');
        expect(at250.paygTotal).toBe(75);
        expect(at250.bestTotal).toBe(75);
        expect(at250.monthlySavings).toBe(0);

        // 500 checks -> SmartBasic ($129/mo fully covers 500 * $0.25 = $125, saves $21 vs $150 PAYG)
        const at500 = estimateMonthlyVolumeCost(500, 'smart_check_api');
        expect(at500.tier.key).toBe('smartBasic');
        expect(at500.bestTotal).toBe(129);
        expect(at500.includedCredits).toBe(129);
        expect(at500.extraTopUpNeeded).toBe(0);
        expect(at500.checksIncludedInPlan).toBe(516);
        expect(at500.monthlySavings).toBe(21);
        expect(at500.savingsPercent).toBe(14);

        // 1,500 checks -> SmartPlus ($300 = $299 plan + $1 extra, saves $150 vs $450 PAYG = 33%)
        const at1500 = estimateMonthlyVolumeCost(1500, 'smart_check_api');
        expect(at1500.tier.key).toBe('smartPlus');
        expect(at1500.bestTotal).toBe(300);
        expect(at1500.extraTopUpNeeded).toBe(1);
        expect(at1500.monthlySavings).toBe(150);
        expect(at1500.savingsPercent).toBe(33);

        // 2,380 checks -> SmartPlus ($476 vs $714 PAYG -> saves $238 / 33%)
        const at2380 = estimateMonthlyVolumeCost(2380, 'vehicle_api');
        expect(at2380.tier.key).toBe('smartPlus');
        expect(at2380.paygTotal).toBe(714);
        expect(at2380.bestTotal).toBe(476);
        expect(at2380.monthlySavings).toBe(238);
        expect(at2380.savingsPercent).toBe(33);
        expect(at2380.extraTopUpNeeded).toBe(177);

        // 6,580 checks -> SmartBusiness ($987 vs $1,974 PAYG -> saves $987 / 50%)
        const at6580 = estimateMonthlyVolumeCost(6580, 'full_kyb');
        expect(at6580.tier.key).toBe('smartBusiness');
        expect(at6580.paygTotal).toBe(1974);
        expect(at6580.bestTotal).toBe(987);
        expect(at6580.monthlySavings).toBe(987);
        expect(at6580.savingsPercent).toBe(50);
        expect(at6580.extraTopUpNeeded).toBe(338);

        // 15,000 checks -> SmartEnterprise ($1,500 vs $4,500 PAYG -> saves $3,000 / 67%)
        const at15000 = estimateMonthlyVolumeCost(15000, 'smart_check_api');
        expect(at15000.tier.key).toBe('smartEnterprise');
        expect(at15000.paygTotal).toBe(4500);
        expect(at15000.bestTotal).toBe(1500);
        expect(at15000.monthlySavings).toBe(3000);
        expect(at15000.savingsPercent).toBe(67);
        expect(at15000.extraTopUpNeeded).toBe(200);
        expect(at15000.ladder.map((l) => l.unitRateLabel)).toEqual([
            '$0.30',
            '$0.25',
            '$0.20',
            '$0.15',
            '$0.10',
        ]);
        expect(at15000.ladder.filter((l) => l.active).map((l) => l.key)).toEqual(['smartEnterprise']);
    });

    it('computes exact Full KYC and SmartAccess rates and guarantees bestTotal <= paygTotal at EVERY volume', () => {
        const kyc250 = estimateMonthlyVolumeCost(250, 'full_kyc');
        expect(kyc250.tier.key).toBe('free_plan');
        expect(kyc250.bestTotal).toBe(50);
        expect(kyc250.unitRateLabel).toBe('$0.200');

        const kyc1500 = estimateMonthlyVolumeCost(1500, 'full_kyc');
        expect(kyc1500.tier.key).toBe('smartBasic');
        expect(kyc1500.bestTotal).toBe(270);
        expect(kyc1500.monthlySavings).toBe(30);

        const kyc2380 = estimateMonthlyVolumeCost(2380, 'full_kyc');
        expect(kyc2380.tier.key).toBe('smartPlus');
        expect(kyc2380.bestTotal).toBe(368.9);
        expect(kyc2380.monthlySavings).toBe(107.1);

        const kyc6580 = estimateMonthlyVolumeCost(6580, 'full_kyc');
        expect(kyc6580.tier.key).toBe('smartBusiness');
        expect(kyc6580.bestTotal).toBe(855.4);
        expect(kyc6580.monthlySavings).toBe(460.6);

        const kyc15000 = estimateMonthlyVolumeCost(15000, 'full_kyc');
        expect(kyc15000.tier.key).toBe('smartEnterprise');
        expect(kyc15000.bestTotal).toBe(1575);
        expect(kyc15000.monthlySavings).toBe(1425);
        expect(kyc15000.ladder.map((l) => l.unitRateLabel)).toEqual([
            '$0.200',
            '$0.180',
            '$0.155',
            '$0.130',
            '$0.105',
        ]);

        const auth250 = estimateMonthlyVolumeCost(250, 'smart_access_auth');
        expect(auth250.tier.key).toBe('free_plan');
        expect(auth250.bestTotal).toBe(25);
        expect(auth250.unitRateLabel).toBe('$0.100');

        const auth6580 = estimateMonthlyVolumeCost(6580, 'smart_access_auth');
        expect(auth6580.tier.key).toBe('smartPlus');
        expect(auth6580.bestTotal).toBe(559.3);

        const auth15000 = estimateMonthlyVolumeCost(15000, 'smart_access_auth');
        expect(auth15000.tier.key).toBe('smartBusiness');
        expect(auth15000.bestTotal).toBe(1125);
        expect(auth15000.ladder.map((l) => l.unitRateLabel)).toEqual([
            '$0.100',
            '$0.095',
            '$0.085',
            '$0.075',
            '$0.070',
        ]);

        // Invariant: NEVER recommend a tier that costs more than Pay-as-you-go!
        const goals = ['smart_check_api', 'full_kyc', 'smart_access_auth'] as const;
        for (const g of goals) {
            for (const vol of [10, 50, 100, 250, 420, 440, 500, 1000, 1500, 2380, 3500, 6580, 10000, 15000, 20000]) {
                const est = estimateMonthlyVolumeCost(vol, g);
                expect(est.bestTotal).toBeLessThanOrEqual(est.paygTotal);
                expect(est.monthlySavings).toBeGreaterThanOrEqual(0);
            }
        }

        expect(formatUsdWholeOrCents(987)).toBe('$987');
        expect(formatUsdWholeOrCents(368.9)).toBe('$368.90');
    });

    it('uses semantic <output for="volSlider">, tabular-nums, and reduced-motion compliance in Step 5', () => {
        const html = readFileSync(
            path.resolve(__dirname, 'onboarding-wizard.component.html'),
            'utf-8'
        );
        const scss = readFileSync(
            path.resolve(__dirname, 'onboarding-wizard.component.scss'),
            'utf-8'
        );

        expect(html).toContain('id="volSlider"');
        expect(html).toContain('<output for="volSlider"');
        expect(html).toContain('data-testid="step5-est-cost"');
        expect(html).toContain('data-testid="step5-discount-ladder"');
        expect(html).toContain('[attr.aria-valuetext]="volumeAriaValueText()"');
        expect(scss).toContain('font-variant-numeric: tabular-nums');
        expect(scss).toContain('prefers-reduced-motion: no-preference');
        expect(scss).toContain('color-mix(in oklab');
        expect(scss).not.toContain('color-mix(in oklch');
    });
});

describe('Onboarding Wizard — Zero-PII Anonymous Guest Funnel Telemetry', () => {
    function makeMemoryStorage(): Storage {
        const store = new Map<string, string>();
        return {
            get length() {
                return store.size;
            },
            clear: () => store.clear(),
            getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
            key: (index: number) => Array.from(store.keys())[index] ?? null,
            removeItem: (key: string) => store.delete(key),
            setItem: (key: string, value: string) => store.set(String(key), String(value)),
        };
    }

    it('generates and persists a random non-PII session ID in sessionStorage under verifik_onboarding_funnel_sid', () => {
        const storage = makeMemoryStorage();
        const sid1 = getOrCreateOnboardingFunnelSessionId(storage);
        const sid2 = getOrCreateOnboardingFunnelSessionId(storage);

        expect(sid1).toBeTruthy();
        expect(sid1).toBe(sid2);
        expect(storage.getItem(ONBOARDING_FUNNEL_SID_STORAGE_KEY)).toBe(sid1);
        expect(sid1).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);

        // Distinct random IDs when generating fresh sessions
        const freshA = generateOnboardingFunnelSessionId();
        const freshB = generateOnboardingFunnelSessionId();
        expect(freshA).not.toBe(freshB);
        const randomSpy = vi.spyOn(Math, 'random').mockImplementation(() => {
            throw new Error('Math.random must not mint funnel session ids');
        });
        try {
            expect(generateOnboardingFunnelSessionId()).toMatch(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
            );
        } finally {
            randomSpy.mockRestore();
        }

        // Survives throwing / unavailable sessionStorage cleanly without blocking
        const throwingStorage = {
            getItem: () => {
                throw new Error('SecurityError');
            },
            setItem: () => {
                throw new Error('QuotaExceededError');
            },
        };
        const fallbackSid = getOrCreateOnboardingFunnelSessionId(throwingStorage);
        expect(fallbackSid.length).toBeGreaterThanOrEqual(32);
        expect(getOrCreateOnboardingFunnelSessionId(null).length).toBeGreaterThanOrEqual(32);
    });

    it('enforces exact zero-PII payload shape and strips any PII or unknown fields', () => {
        const sid = '11111111-2222-4333-8444-555555555555';
        const allowedKeys = new Set([
            'sessionHash',
            'event',
            'step',
            'primaryGoal',
            'primaryCountry',
            'recommendedTier',
            'isGuest',
            'lang',
        ]);

        // Attempt to sneak PII fields via unsafe cast
        const dirtyInput = {
            event: 'step_completed',
            step: 5,
            primaryGoal: 'full_kyc',
            primaryCountry: 'Colombia',
            recommendedTier: 'smartPlus',
            isGuest: true,
            lang: 'es-CO',
            email: 'founder@acme.com',
            phone: '+573001112233',
            name: 'Jane Founder',
            fullName: 'Jane Founder',
            ip: '190.24.10.2',
            ipAddress: '190.24.10.2',
            clientId: 'client_12345',
            userId: 'user_999',
            token: 'eyJhbGciOiJIUzI1NiJ9',
        } as unknown as OnboardingFunnelEventInput;

        const payload = buildZeroPiiFunnelEventPayload(dirtyInput, {
            sessionHash: sid,
            defaultIsGuest: true,
            defaultLang: 'en',
        });

        expect(payload).toEqual({
            sessionHash: sid,
            event: 'step_completed',
            step: 5,
            primaryGoal: 'full_kyc',
            primaryCountry: 'Colombia',
            recommendedTier: 'smartPlus',
            isGuest: true,
            lang: 'es',
        });

        for (const key of Object.keys(payload!)) {
            expect(allowedKeys.has(key)).toBe(true);
        }

        const serialized = JSON.stringify(payload);
        expect(serialized).not.toContain('founder@acme.com');
        expect(serialized).not.toContain('3001112233');
        expect(serialized).not.toContain('Jane Founder');
        expect(serialized).not.toContain('190.24.10.2');
        expect(serialized).not.toContain('client_12345');

        // Rejects email-like primaryCountry or sessionHash, invalid event, out-of-range step
        expect(
            buildZeroPiiFunnelEventPayload(
                {
                    event: 'step_completed',
                    step: 99,
                    primaryGoal: 'invalid_goal' as any,
                    primaryCountry: 'user@example.com',
                    recommendedTier: 'unknown_tier' as any,
                    isGuest: false,
                    lang: 'de-DE',
                },
                { sessionHash: sid }
            )
        ).toEqual({
            sessionHash: sid,
            event: 'step_completed',
            isGuest: false,
        });

        expect(
            buildZeroPiiFunnelEventPayload(
                { event: 'unknown_event' as OnboardingFunnelEventName },
                { sessionHash: sid }
            )
        ).toBeNull();

        expect(
            buildZeroPiiFunnelEventPayload(
                { event: 'wizard_started' },
                { sessionHash: 'alice@company.com' }
            )
        ).toBeNull();
    });

    it('supports all 5 funnel event types and dispatches non-blocking POST /v2/onboarding/funnel-event', () => {
        const sid = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee';
        const events: OnboardingFunnelEventName[] = [
            'wizard_started',
            'step_completed',
            'clicked_smart_enroll',
            'clicked_reports_b2c',
            'synced_authenticated',
        ];

        const posted: Array<{ url: string; body: OnboardingFunnelEventPayload }> = [];
        const okPost = vi.fn((url: string, body: OnboardingFunnelEventPayload) => {
            posted.push({ url, body });
            return of({ ok: true });
        });

        for (const ev of events) {
            const payload = buildZeroPiiFunnelEventPayload(
                {
                    event: ev,
                    step: ev === 'wizard_started' ? 1 : 5,
                    primaryGoal: ev === 'clicked_reports_b2c' ? 'vehicle_report_b2c' : 'smart_check_api',
                    primaryCountry: 'Mexico',
                    recommendedTier: 'smartBusiness',
                    isGuest: ev !== 'synced_authenticated',
                    lang: 'pt-BR',
                },
                { sessionHash: sid }
            )!;

            let emitted: null | undefined;
            let errored = false;
            dispatchOnboardingFunnelEvent(okPost, 'https://api.verifik.co/', payload).subscribe({
                next: (val) => (emitted = val),
                error: () => (errored = true),
            });

            expect(errored).toBe(false);
            expect(emitted).toBeNull();
        }

        expect(okPost).toHaveBeenCalledTimes(5);
        expect(posted.every((p) => p.url === 'https://api.verifik.co/v2/onboarding/funnel-event')).toBe(true);
        expect(posted.map((p) => p.body.event)).toEqual(events);
        expect(posted.every((p) => p.body.sessionHash === sid)).toBe(true);
        expect(posted.every((p) => p.body.lang === 'pt')).toBe(true);
        expect(posted[4].body.isGuest).toBe(false);
    });

    it('strictly swallows async HTTP errors and synchronous throws without blocking UI or tests', () => {
        const payload = buildZeroPiiFunnelEventPayload(
            {
                event: 'clicked_smart_enroll',
                step: 5,
                primaryGoal: 'full_kyc',
                primaryCountry: 'Colombia',
                recommendedTier: 'smartPlus',
                isGuest: true,
                lang: 'en',
            },
            { sessionHash: '12345678-1234-4123-8123-123456789abc' }
        )!;

        // Async HTTP failure (e.g. 500 / offline / rate-limited)
        let asyncResult: null | undefined;
        let asyncError = false;
        dispatchOnboardingFunnelEvent(
            () => throwError(() => new Error('Network offline')),
            'https://api.verifik.co',
            payload
        ).subscribe({
            next: (v) => (asyncResult = v),
            error: () => (asyncError = true),
        });
        expect(asyncError).toBe(false);
        expect(asyncResult).toBeNull();

        // Synchronous exception inside transport
        let syncResult: null | undefined;
        let syncError = false;
        dispatchOnboardingFunnelEvent(
            () => {
                throw new Error('Transport unavailable');
            },
            'https://api.verifik.co',
            payload
        ).subscribe({
            next: (v) => (syncResult = v),
            error: () => (syncError = true),
        });
        expect(syncError).toBe(false);
        expect(syncResult).toBeNull();
    });

    it('wires all 5 anonymous funnel events across service and component with once-per-session wizard_started guard', () => {
        const serviceSrc = readFileSync(
            path.resolve(__dirname, 'onboarding-wizard.service.ts'),
            'utf-8'
        );
        const componentSrc = readFileSync(
            path.resolve(__dirname, 'onboarding-wizard.component.ts'),
            'utf-8'
        );

        expect(ONBOARDING_FUNNEL_SID_STORAGE_KEY).toBe('verifik_onboarding_funnel_sid');
        expect(ONBOARDING_FUNNEL_STARTED_STORAGE_KEY).toBe('verifik_onboarding_funnel_started');

        expect(serviceSrc).toContain('/v2/onboarding/funnel-event');
        expect(serviceSrc).toContain('catchError(() => of(null))');
        expect(serviceSrc).toContain("event: 'wizard_started'");
        expect(serviceSrc).toContain("event: 'synced_authenticated'");
        expect(serviceSrc).toContain('trackWizardStartedOnce');

        expect(componentSrc).toContain('trackWizardStartedOnce');
        expect(componentSrc).toContain("event: 'step_completed'");
        expect(componentSrc).toContain('step: 1');
        expect(componentSrc).toContain('step: 3');
        expect(componentSrc).toContain('step: 4');
        expect(componentSrc).toContain('step: 5');
        expect(componentSrc).toContain("event: 'clicked_smart_enroll'");
        expect(componentSrc).toContain("event: 'clicked_reports_b2c'");
        expect(componentSrc).toContain('https://reports.verifik.co');
        expect(isReportsVerifikHref('https://reports.verifik.co')).toBe(true);
        expect(isReportsVerifikHref('https://reports.verifik.co/start?utm_source=smart_agent')).toBe(true);
        expect(isReportsVerifikHref('https://reports.verifik.co.evil.example')).toBe(false);
        expect(isReportsVerifikHref('https://evil.example/?next=https://reports.verifik.co')).toBe(false);
        expect(isReportsVerifikHref('http://reports.verifik.co')).toBe(false);
        expect(isReportsVerifikHref('javascript:alert(1)')).toBe(false);
    });

    it('OnboardingWizardService.trackWizardStartedOnce and trackFunnelEvent fire once per session and swallow errors', () => {
        const sessionStore = makeMemoryStorage();
        Object.defineProperty(globalThis, 'sessionStorage', {
            configurable: true,
            writable: true,
            value: sessionStore,
        });

        const calls: Array<{ method: string; url: string; body: OnboardingFunnelEventPayload }> = [];
        const mockService = Object.create(OnboardingWizardService.prototype) as OnboardingWizardService & {
            _httpWrapper: { sendRequest: (m: string, u: string, b: any) => any };
            _funnelSessionId: string | null;
            _wizardStartedTracked: boolean;
            isGuest: () => boolean;
        };

        mockService._funnelSessionId = null;
        mockService._wizardStartedTracked = false;
        mockService.isGuest = () => true;
        mockService._httpWrapper = {
            sendRequest: (method: string, url: string, body: OnboardingFunnelEventPayload) => {
                calls.push({ method, url, body });
                // Simulate backend error on 2nd call to prove non-blocking catchError
                return calls.length === 2
                    ? throwError(() => new Error('503 Service Unavailable'))
                    : of({ ok: true });
            },
        };

        // First open emits wizard_started once
        expect(mockService.trackWizardStartedOnce('es-CO')).toBe(true);
        // Repeated opens in the same session are no-ops
        expect(mockService.trackWizardStartedOnce('es-CO')).toBe(false);
        expect(sessionStore.getItem(ONBOARDING_FUNNEL_STARTED_STORAGE_KEY)).toBe('1');

        // Second event with backend 503 error does not throw
        expect(() =>
            mockService.trackFunnelEvent({
                event: 'step_completed',
                step: 3,
                primaryGoal: 'vehicle_api',
                primaryCountry: 'Colombia',
                isGuest: true,
                lang: 'es',
                email: 'should-be-stripped@example.com',
            } as unknown as OnboardingFunnelEventInput)
        ).not.toThrow();

        expect(calls.length).toBe(2);
        expect(calls[0].method).toBe('post');
        expect(calls[0].url.endsWith('/v2/onboarding/funnel-event')).toBe(true);
        expect(calls[0].body.event).toBe('wizard_started');
        expect(calls[0].body.lang).toBe('es');
        expect(calls[0].body.isGuest).toBe(true);
        expect(calls[0].body.sessionHash).toBe(sessionStore.getItem(ONBOARDING_FUNNEL_SID_STORAGE_KEY));

        expect(calls[1].body).toEqual({
            sessionHash: calls[0].body.sessionHash,
            event: 'step_completed',
            step: 3,
            primaryGoal: 'vehicle_api',
            primaryCountry: 'Colombia',
            isGuest: true,
            lang: 'es',
        });
        expect('email' in calls[1].body).toBe(false);
    });
});
