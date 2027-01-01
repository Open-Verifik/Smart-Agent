import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
    UNIFIED_FLOW_COST_ESTIMATES,
    extractBillingGuardError,
    formatUsd,
    hasActiveUnmigratedLegacyPlan,
    hasDepletedUnifiedCredits,
    isZeroFaceStorageActive,
    resolveProductUnitRate,
    resolveProjectListBillingMode,
    resolveUnifiedPlanTier,
} from './unified-billing.util';

describe('UX-1..UX-8 unified credits, zero-face-storage & onboarding UX', () => {
    describe('UX-2: Project list billing mode (remove hard legacy walls)', () => {
        it('returns unified_credits for default / new accounts with zero legacy plans', () => {
            expect(resolveProjectListBillingMode(undefined, 0)).toBe('unified_credits');
            expect(resolveProjectListBillingMode({ billingVersion: 'v1_legacy' }, 0)).toBe(
                'unified_credits'
            );
            expect(resolveProjectListBillingMode({ billingVersion: 'v2_unified_credits' }, 0)).toBe(
                'unified_credits'
            );
        });

        it('preserves legacy_quota ONLY for active unmigrated legacy accounts (e.g. WIWO)', () => {
            expect(resolveProjectListBillingMode({ billingVersion: 'v1_legacy' }, 1)).toBe(
                'legacy_quota'
            );
            expect(hasActiveUnmigratedLegacyPlan(undefined, 1)).toBe(true);
            expect(
                resolveProjectListBillingMode({ billingVersion: 'v2_unified_credits' }, 1)
            ).toBe('unified_credits');
        });

        it('defines accurate per-flow cost estimates, plan-tier rates, and USD formatting', () => {
            expect(UNIFIED_FLOW_COST_ESTIMATES.smartEnroll.from).toBe(0.105);
            expect(UNIFIED_FLOW_COST_ESTIMATES.humanId.from).toBe(0.07);
            expect(formatUsd(1234.5)).toBe('$1,234.50');
            expect(formatUsd(0.105, 3)).toBe('$0.105');

            expect(resolveUnifiedPlanTier(null)).toEqual({
                tier: 'payg',
                label: 'Pay-as-you-go',
                isPaidPlan: false,
            });
            expect(
                resolveUnifiedPlanTier({
                    clientSubscriptionPlan: { active: true, code: 'smartBusiness' },
                })
            ).toEqual({
                tier: 'business',
                label: 'SmartBusiness',
                isPaidPlan: true,
            });
            expect(resolveProductUnitRate('humanId', 'payg')).toBe(0.08);
            expect(resolveProductUnitRate('humanId', 'enterprise')).toBe(0.07);
            expect(resolveProductUnitRate('smartEnroll', 'business')).toBe(0.13);
        });

        it('UX-2 design & plan alignment: unified-credit-chip unifies balance + depleted alert with layered gradient alerts and omits yellow/amber backgrounds', () => {
            const chip = readFileSync(
                resolve(__dirname, 'unified-credit-chip.component.ts'),
                'utf8'
            );
            const projectListHtml = readFileSync(
                resolve(__dirname, 'project-list/project-list.component.html'),
                'utf8'
            );
            const setupHostHtml = readFileSync(
                resolve(__dirname, 'setup/setup-host.component.html'),
                'utf8'
            );

            expect(chip).not.toContain('No product subscription required');
            expect(chip).not.toContain('from-sky-');
            expect(chip).not.toContain('bg-sky-');
            expect(chip).toContain('bg-stone-950');
            expect(chip).toContain('planInfo().label');
            expect(chip).toContain('lowCreditsWarning');
            expect(chip).toContain('bg-gradient-to-r');

            // Project list delegates depleted warning into UnifiedCreditChipComponent (no duplicate banner)
            expect(projectListHtml).toContain('<unified-credit-chip');
            expect(projectListHtml).not.toContain('lowCreditsWarning');

            // No flat yellowish/amber alert backgrounds
            for (const src of [chip, projectListHtml, setupHostHtml]) {
                expect(src).not.toMatch(/\b(?:bg|border|from|to)-(?:amber|yellow)-/);
            }
            expect(setupHostHtml).toContain('bg-gradient-to-r');
        });
    });

    describe('UX-5: Zero-Face-Storage Active banner eligibility', () => {
        const now = new Date('2026-12-12T12:00:00Z');

        it('is active by default for new and unified-credits accounts', () => {
            expect(isZeroFaceStorageActive(undefined, { now })).toBe(true);
            expect(
                isZeroFaceStorageActive(
                    { billingVersion: 'v2_unified_credits', biometricStorageEnabled: false },
                    { now }
                )
            ).toBe(true);
        });

        it('is inactive when explicitly opted in, within 60-day grace, or active legacy SmartEnroll plan', () => {
            expect(
                isZeroFaceStorageActive({ biometricStorageEnabled: true }, { now })
            ).toBe(false);
            expect(
                isZeroFaceStorageActive(
                    { biometricStorageGraceEndsAt: '2027-01-15T00:00:00Z' },
                    { now }
                )
            ).toBe(false);
            expect(
                isZeroFaceStorageActive(
                    { billingVersion: 'v1_legacy', biometricStorageEnabled: false },
                    { hasActiveLegacySmartEnrollPlan: true, now }
                )
            ).toBe(false);
            expect(
                isZeroFaceStorageActive(
                    { billingVersion: 'v2_unified_credits', biometricStorageEnabled: false },
                    { hasActiveLegacySmartEnrollPlan: true, now }
                )
            ).toBe(true);
        });
    });

    describe('UX-1, UX-4, UX-6, UX-7, UX-8 template and copy checks', () => {
        const appRoot = resolve(__dirname, '../../..');

        it('UX-1 & UX-6 & UX-8: subscription-plans eliminates getAverageCostPerRequest headline and renders unified explainer & whats-new card', () => {
            const html = readFileSync(
                resolve(appRoot, 'modules/subscription-plans/subscription-plans.component.html'),
                'utf8'
            );
            expect(html).not.toContain('getAverageCostPerRequest(');
            expect(html).toContain('getEffectiveCostPerRequest(plan)');
            expect(html).toContain('getBlendedCostWhenOverIncluded(plan)');
            expect(html).toContain('100% converts to Unified Credits');
            expect(html).toContain('subscriptionPlans.wallet.title');
            expect(html).toContain('subscriptionPlans.wallet.extraBody');
            expect(html).toContain('subscriptionPlans.wallet.sandboxTitle');
            expect(html).toContain('billingNews.title');
        });

        it('UX-4: SmartScan defaults OCR to Scan Agent ★ and SmartEnroll documents omits Scan Studio picks', () => {
            const scanToolTs = readFileSync(
                resolve(appRoot, 'modules/smart-enroll/smart-scan/scan-tool/scan-tool.component.ts'),
                'utf8'
            );
            const scanToolHtml = readFileSync(
                resolve(
                    appRoot,
                    'modules/smart-enroll/smart-scan/scan-tool/scan-tool.component.html'
                ),
                'utf8'
            );
            const docsHtml = readFileSync(
                resolve(
                    appRoot,
                    'modules/smart-enroll/projects/setup/steps/documents/documents.component.html'
                ),
                'utf8'
            );
            expect(scanToolTs).toContain("ocrEngine: SmartScanOcrEngine = 'SCAN_AGENT'");
            expect(scanToolHtml).toContain('Recommended · from $0.025');
            expect(scanToolHtml).toContain('Specialized MRZ/PDF417 · from $0.125');
            expect(docsHtml).not.toContain('smart-enroll-ocr-engine-selector');
            expect(docsHtml).not.toContain('Scan Studio');
        });

        it('UX-7: SmartFleet plans are unified into Global Smart Plans (no separate /smart-fleet/plans nav item)', () => {
            const navTs = readFileSync(
                resolve(appRoot, 'mock-api/common/navigation/data.ts'),
                'utf8'
            );
            expect(navTs).not.toContain("link: '/smart-fleet/plans'");
        });

        it('UX-5: Collections & People render Zero-Face-Storage Mode Active banner linking to /settings/data-retention', () => {
            const collectionsHtml = readFileSync(
                resolve(
                    appRoot,
                    'modules/smart-enroll/collections/collections-list.component.html'
                ),
                'utf8'
            );
            const peopleHtml = readFileSync(
                resolve(appRoot, 'modules/smart-enroll/people/people-list.component.html'),
                'utf8'
            );
            for (const html of [collectionsHtml, peopleHtml]) {
                expect(html).toContain("'smartEnrollCollections.zeroFace.title' | transloco");
                expect(html).toContain("'smartEnrollCollections.zeroFace.text' | transloco");
                expect(html).toContain('/settings/data-retention');
            }
            const en = JSON.parse(readFileSync(resolve(appRoot, '../../public/i18n/en.json'), 'utf8'));
            expect(en.smartEnrollCollections.zeroFace.title).toBe('Zero-Face-Storage Mode Active (HumanID)');
            expect(en.smartEnrollCollections.zeroFace.text).toContain('$10/GB/mo');
        });

        it('UX-8: Home renders whats-new billing card and onboardingProfile quick-launch strip', () => {
            const homeHtml = readFileSync(
                resolve(appRoot, 'modules/home/home.component.html'),
                'utf8'
            );
            const homeTs = readFileSync(
                resolve(appRoot, 'modules/home/home.component.ts'),
                'utf8'
            );
            expect(homeHtml).toContain('home-whats-new-billing-card');
            expect(homeHtml).toContain('home-onboarding-quick-launch');
            expect(homeTs).toContain('https://reports.verifik.co');
            expect(homeTs).toContain('resolvePersonalizedGoalAction');
        });

        it('contains zero competitor names across modified UX files', () => {
            const files = [
                'modules/subscription-plans/subscription-plans.component.html',
                'modules/subscription-plans/subscription-plans.component.ts',
                'modules/smart-enroll/projects/unified-billing.util.ts',
                'modules/smart-enroll/projects/unified-credit-chip.component.ts',
                'modules/smart-enroll/collections/collections-list.component.html',
                'modules/smart-enroll/people/people-list.component.html',
                'modules/smart-enroll/smart-scan/scan-tool/scan-tool.component.html',
                'modules/home/home.component.html',
                'modules/home/home.component.ts',
                'mock-api/common/navigation/data.ts',
                'modules/smart-enroll/projects/project-list/project-list.component.html',
                'modules/smart-enroll/projects/project-detail/project-detail.component.html',
                'modules/smart-enroll/projects/setup/setup-host.component.html',
                'modules/smart-enroll/projects/setup/steps/liveness/liveness.component.html',
            ];
            for (const rel of files) {
                const content = readFileSync(resolve(appRoot, rel), 'utf8').toLowerCase();
                expect(content, `${rel} must not mention competitors`).not.toContain('didit');
                expect(content, `${rel} must not contain legacy subscription copy`).not.toContain(
                    'no product subscription required'
                );
            }

            const m3DesignFiles = [
                'modules/smart-enroll/projects/unified-credit-chip.component.ts',
                'modules/smart-enroll/projects/project-list/project-list.component.html',
                'modules/smart-enroll/projects/project-detail/project-detail.component.html',
                'modules/smart-enroll/projects/setup/setup-host.component.html',
                'modules/smart-enroll/projects/setup/steps/liveness/liveness.component.html',
            ];
            for (const rel of m3DesignFiles) {
                const content = readFileSync(resolve(appRoot, rel), 'utf8').toLowerCase();
                expect(content, `${rel} must not contain sky- cyan classes`).not.toMatch(
                    /\b(?:bg|text|border|from|to)-sky-/
                );
            }
        });

        it('extracts structured billing guard errors and detects depleted non-sandbox credits', () => {
            expect(hasDepletedUnifiedCredits(0, false)).toBe(true);
            expect(hasDepletedUnifiedCredits(-2, false)).toBe(true);
            expect(hasDepletedUnifiedCredits(0, true)).toBe(false);
            expect(hasDepletedUnifiedCredits(10, false)).toBe(false);
            expect(hasDepletedUnifiedCredits(null, false)).toBe(false);

            expect(
                extractBillingGuardError({
                    status: 403,
                    error: { code: 'INSUFFICIENT_CREDITS', message: 'Top up credits' },
                })
            ).toEqual({ code: 'INSUFFICIENT_CREDITS', message: 'Top up credits' });

            expect(
                extractBillingGuardError({
                    status: 403,
                    error: { message: 'team_budget_exceeded' },
                })
            ).toEqual({ code: 'BUDGET_EXCEEDED', message: 'team_budget_exceeded' });

            expect(
                extractBillingGuardError({
                    status: 403,
                    error: { code: 'SUBSCRIPTION_REQUIRED' },
                })
            ).toEqual({ code: 'SUBSCRIPTION_REQUIRED', message: undefined });

            expect(
                extractBillingGuardError({
                    status: 403,
                    error: {
                        code: 'billing_required_to_publish',
                        message: 'Add credits or subscribe before publishing.',
                    },
                })
            ).toEqual({
                code: 'SUBSCRIPTION_REQUIRED',
                message: 'Add credits or subscribe before publishing.',
            });

            expect(
                extractBillingGuardError({
                    status: 403,
                    error: { code: 'billing_required_to_publish' },
                })
            ).toEqual({ code: 'SUBSCRIPTION_REQUIRED', message: undefined });

            expect(extractBillingGuardError({ status: 404, error: { message: 'not_found' } })).toBeNull();
        });
    });
});
