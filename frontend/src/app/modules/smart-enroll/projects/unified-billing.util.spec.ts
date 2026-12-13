import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
    UNIFIED_FLOW_COST_ESTIMATES,
    formatUsd,
    hasActiveUnmigratedLegacyPlan,
    isZeroFaceStorageActive,
    resolveProjectListBillingMode,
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

        it('defines accurate per-flow cost estimates and USD formatting', () => {
            expect(UNIFIED_FLOW_COST_ESTIMATES.smartEnroll.from).toBe(0.105);
            expect(UNIFIED_FLOW_COST_ESTIMATES.humanId.from).toBe(0.07);
            expect(formatUsd(1234.5)).toBe('$1,234.50');
            expect(formatUsd(0.105, 3)).toBe('$0.105');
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
            expect(html).toContain('How Your Unified Credits Work');
            expect(html).toContain('12 months');
            expect(html).toContain('Sandbox Mode');
            expect(html).toContain('What\'s New: One Global Subscription');
        });

        it('UX-4: SmartScan & SmartEnroll default OCR to Scan Agent ★ and label Scan Studio v3', () => {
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
            expect(docsHtml).toContain('Recommended · from $0.025');
            expect(docsHtml).toContain('Specialized MRZ/PDF417 · from $0.125');
        });

        it('UX-7: SmartFleet Plans navigation item is labeled Fleet Add-On', () => {
            const navTs = readFileSync(
                resolve(appRoot, 'mock-api/common/navigation/data.ts'),
                'utf8'
            );
            expect(navTs).toContain("title: 'Fleet Add-On'");
            expect(navTs).toContain("subtitle: 'Fleet Add-On'");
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
                expect(html).toContain('Zero-Face-Storage Mode Active (HumanID)');
                expect(html).toContain('/settings/data-retention');
                expect(html).toContain('$10/GB/mo');
            }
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
            ];
            for (const rel of files) {
                const content = readFileSync(resolve(appRoot, rel), 'utf8').toLowerCase();
                expect(content, `${rel} must not mention competitors`).not.toContain('didit');
            }
        });
    });
});
