import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { resolveUnifiedPlanTier } from 'app/modules/smart-enroll/projects/unified-billing.util';
import { UNIFIED_PRICING_TABLES } from '../unified-pricing-matrix/unified-pricing-matrix.data';
import {
    DEFAULT_SMART_ACCESS_MONTHLY_FEES,
    MAX_HUMANID_DISCOUNT_PERCENT,
    SMART_ACCESS_FREE_PEOPLE_PER_MONTH,
    SMART_ACCESS_PEOPLE_BREAKPOINTS,
    SMART_ACCESS_PLAN_TIERS,
    SMART_ACCESS_PRICING,
    SMART_ACCESS_SCENARIO_CHECKS,
    SMART_ACCESS_WORKED_EXAMPLE,
    estimateHumanIdSignInCost,
    estimateSmartAccessTotal,
    humanIdBreakEvenChecks,
    peopleToSliderPosition,
    resolveBestTierForSmartAccess,
    sliderPositionToPeople,
} from './smart-access-pricing.util';

const LOCALES = ['en', 'es', 'fr', 'ja', 'ko', 'pt', 'zh'];
const I18N_DIR = path.resolve(__dirname, '../../../../../public/i18n');
const PROMO_HTML = fs.readFileSync(path.resolve(__dirname, 'smart-access-promo.component.html'), 'utf8');

const matrixRow = (tab: 'human' | 'access', code: string) => {
    const row = UNIFIED_PRICING_TABLES[tab].find((r) => r.code === code);
    if (!row) throw new Error(`Missing pricing matrix row ${code}`);
    return row;
};

const keyPaths = (value: unknown, prefix = ''): string[] =>
    value && typeof value === 'object'
        ? Object.entries(value).flatMap(([key, child]) => keyPaths(child, `${prefix}${key}.`))
        : [prefix.slice(0, -1)];

describe('SmartAccess pricing', () => {
    it('gives 50,000 free people a month', () => {
        expect(SMART_ACCESS_FREE_PEOPLE_PER_MONTH).toBe(50_000);
    });

    it('matches the shared contract prices on every plan', () => {
        expect(SMART_ACCESS_PLAN_TIERS.map((tier) => SMART_ACCESS_PRICING[tier].activeUser)).toEqual([
            0.2, 0.19, 0.17, 0.15, 0.14,
        ]);
        expect(SMART_ACCESS_PLAN_TIERS.map((tier) => SMART_ACCESS_PRICING[tier].perCheck)).toEqual([
            0.1, 0.095, 0.085, 0.075, 0.07,
        ]);
        expect(SMART_ACCESS_PLAN_TIERS.map((tier) => SMART_ACCESS_PRICING[tier].extraPerson)).toEqual([
            0.02, 0.015, 0.012, 0.009, 0.005,
        ]);
    });

    it('derives the plan discounts from the prices', () => {
        expect(SMART_ACCESS_PLAN_TIERS.map((tier) => SMART_ACCESS_PRICING[tier].humanIdDiscountPercent)).toEqual([
            0, 5, 15, 25, 30,
        ]);
        expect(
            SMART_ACCESS_PLAN_TIERS.map((tier) => SMART_ACCESS_PRICING[tier].extraPersonDiscountPercent)
        ).toEqual([0, 25, 40, 55, 75]);
        expect(MAX_HUMANID_DISCOUNT_PERCENT).toBe(30);
    });

    it('stays in step with the pricing matrix shown on the plans page', () => {
        const activeUser = matrixRow('human', 'human-id-active-user');
        const perCheck = matrixRow('human', 'human-id-liveness-one-time');
        const extraPerson = matrixRow('access', 'smart_access_mau');

        for (const tier of SMART_ACCESS_PLAN_TIERS) {
            const pricing = SMART_ACCESS_PRICING[tier];
            expect(activeUser[tier]).toBe(`$${pricing.activeUser.toFixed(3)}/mo`);
            expect(perCheck[tier]).toBe(`$${pricing.perCheck.toFixed(3)}`);
            expect(extraPerson[tier]).toBe(`$${pricing.extraPerson.toFixed(3)}`);
        }
    });

    it('shows 50,000 free people on every plan in the pricing matrix', () => {
        const freeRow = UNIFIED_PRICING_TABLES.access[0];
        for (const tier of SMART_ACCESS_PLAN_TIERS) {
            expect(freeRow[tier]).toBe('50,000 / mo');
        }
    });

    it('costs the same at 2 checks a month and is cheaper per active user from the 3rd, on every plan', () => {
        for (const tier of SMART_ACCESS_PLAN_TIERS) {
            expect(humanIdBreakEvenChecks(tier)).toBe(2);
            expect(estimateHumanIdSignInCost(1_000, 1, tier).cheaper).toBe('per_check');
            expect(estimateHumanIdSignInCost(1_000, 2, tier).cheaper).toBe('equal');
            expect(estimateHumanIdSignInCost(1_000, 3, tier).cheaper).toBe('active_user');
        }
        expect(matrixRow('human', 'human-id-active-user').badge).toBe('Cheaper from the 3rd check/mo');
    });

    it('prices the worked example at $200 per active user against $800 per check', () => {
        expect(SMART_ACCESS_WORKED_EXAMPLE).toEqual({
            people: 1_000,
            signInsPerPerson: 8,
            activeUser: 200,
            perCheck: 800,
            cheaper: 'active_user',
            savings: 600,
        });
    });

    it('applies the plan price to the estimate and charges nothing without sign-ins', () => {
        expect(estimateHumanIdSignInCost(1_000, 8, 'enterprise')).toMatchObject({ activeUser: 140, perCheck: 560 });
        expect(estimateHumanIdSignInCost(1_000, 0)).toMatchObject({ activeUser: 0, perCheck: 0, cheaper: 'equal' });
        expect(estimateHumanIdSignInCost(-5, Number.NaN)).toMatchObject({ activeUser: 0, perCheck: 0 });
    });

    it('includes extra MAU above 50,000 on Per-Check and waives it on Active User', () => {
        const belowCap = estimateSmartAccessTotal(10_000, 1, 'payg');
        expect(belowCap.billableExtraMau).toBe(0);
        expect(belowCap.extraMauCostWithoutWaiver).toBe(0);
        expect(belowCap.cheaper).toBe('per_check');

        const aboveCap = estimateSmartAccessTotal(75_000, 2, 'payg');
        expect(aboveCap.billableExtraMau).toBe(25_000);
        expect(aboveCap.extraMauCostWithoutWaiver).toBe(500);
        expect(aboveCap.passwordlessOnlyTotal).toBe(500);
        expect(aboveCap.activeUserTotal).toBe(15_000);
        expect(aboveCap.perCheckTotal).toBe(15_500);
        expect(aboveCap.cheaper).toBe('active_user');
        expect(aboveCap.savings).toBe(500);

        const enterpriseAboveCap = estimateSmartAccessTotal(75_000, 8, 'enterprise');
        expect(enterpriseAboveCap.extraMauCostWithoutWaiver).toBe(125);
        expect(enterpriseAboveCap.activeUserTotal).toBe(10_500);
        expect(enterpriseAboveCap.perCheckTotal).toBe(42_125);
        expect(SMART_ACCESS_SCENARIO_CHECKS).toEqual([1, 2, 3, 5, 10]);
    });

    it('bills Smart Starter at pay-as-you-go prices while keeping its paid plan label', () => {
        const starter = resolveUnifiedPlanTier({
            clientSubscriptionPlan: { active: true, code: 'smartStarter', name: 'Smart Starter' },
        });
        expect(starter).toEqual({ tier: 'payg', label: 'Smart Starter', isPaidPlan: true });
        expect(
            resolveUnifiedPlanTier({ clientSubscriptionPlan: { active: true, code: 'smartBasic', name: 'SmartBasic' } })
                .tier
        ).toBe('basic');
    });

    it('auto-selects the lowest effective monthly tier including 1:1 credit fees', () => {
        expect(resolveBestTierForSmartAccess(500, 8)).toMatchObject({
            tier: 'payg',
            effectiveTotal: 100,
            savingsVsPayg: 0,
        });
        expect(resolveBestTierForSmartAccess(700, 8)).toMatchObject({
            tier: 'basic',
            effectiveTotal: 133,
            paygEffectiveTotal: 140,
            savingsVsPayg: 7,
        });
        expect(resolveBestTierForSmartAccess(1_000, 8)).toMatchObject({
            tier: 'basic',
            effectiveTotal: 190,
            savingsVsPayg: 10,
        });
        expect(resolveBestTierForSmartAccess(1_600, 8)).toMatchObject({
            tier: 'plus',
            effectiveTotal: 299,
            paygEffectiveTotal: 320,
            savingsVsPayg: 21,
        });
        expect(resolveBestTierForSmartAccess(3_820, 8)).toMatchObject({
            tier: 'business',
            effectiveTotal: 649,
            paygEffectiveTotal: 764,
            savingsVsPayg: 115,
        });
        expect(resolveBestTierForSmartAccess(8_700, 8)).toMatchObject({
            tier: 'enterprise',
            effectiveTotal: 1_300,
            paygEffectiveTotal: 1_740,
            savingsVsPayg: 440,
        });
        expect(resolveBestTierForSmartAccess(16_200, 20)).toMatchObject({
            tier: 'enterprise',
            effectiveTotal: 2_268,
            paygEffectiveTotal: 3_240,
            savingsVsPayg: 972,
        });
        expect(resolveBestTierForSmartAccess(75_000, 8)).toMatchObject({
            tier: 'enterprise',
            effectiveTotal: 10_500,
            paygEffectiveTotal: 15_000,
            savingsVsPayg: 4_500,
        });
    });

    it('breaks effective-total ties in favor of the higher tier and supports per-check volumes', () => {
        const tied = resolveBestTierForSmartAccess(1_000, 8, {
            ...DEFAULT_SMART_ACCESS_MONTHLY_FEES,
            basic: 190,
            plus: 190,
        });
        expect(tied.tier).toBe('plus');
        expect(tied.effectiveTotal).toBe(190);

        const perCheckWinner = resolveBestTierForSmartAccess(5_000, 1);
        expect(perCheckWinner.tier).toBe('plus');
        expect(perCheckWinner.estimate.cheaper).toBe('per_check');
        expect(perCheckWinner.effectiveTotal).toBe(425);
        expect(perCheckWinner.savingsVsPayg).toBe(75);
    });

    it('maps piecewise-linear people slider positions monotonically across breakpoints', () => {
        const positions = SMART_ACCESS_PEOPLE_BREAKPOINTS.map((p) => peopleToSliderPosition(p));
        expect(positions).toEqual([0, 20, 40, 60, 80, 100]);
        for (const [idx, bp] of SMART_ACCESS_PEOPLE_BREAKPOINTS.entries()) {
            expect(sliderPositionToPeople(positions[idx])).toBe(bp);
        }
        expect(sliderPositionToPeople(peopleToSliderPosition(75_000))).toBe(75_000);
        expect(sliderPositionToPeople(peopleToSliderPosition(500))).toBe(500);

        let prev = 0;
        for (let pos = 0; pos <= 100; pos += 0.5) {
            const val = sliderPositionToPeople(pos);
            expect(val).toBeGreaterThanOrEqual(prev);
            prev = val;
        }
        expect(sliderPositionToPeople(-50)).toBe(100);
        expect(sliderPositionToPeople(150)).toBe(100_000);
        expect(sliderPositionToPeople(Number.NaN)).toBe(100);
    });
});

describe('SmartAccess promotion copy', () => {
    const referenceKeys = keyPaths(
        JSON.parse(fs.readFileSync(path.join(I18N_DIR, 'en.json'), 'utf8')).smartAccessPromo
    ).sort();

    it.each(LOCALES)('has every promotion string in %s', (locale) => {
        const promo = JSON.parse(fs.readFileSync(path.join(I18N_DIR, `${locale}.json`), 'utf8')).smartAccessPromo;
        expect(keyPaths(promo).sort()).toEqual(referenceKeys);
        for (const value of Object.values(JSON.parse(JSON.stringify(promo)))) {
            expect(JSON.stringify(value)).not.toMatch(/""/);
        }
    });

    it('uses only translation keys that exist', () => {
        const used = [...PROMO_HTML.matchAll(/'smartAccessPromo\.([\w.]+)'/g)].map((match) => match[1]);
        expect(used.length).toBeGreaterThan(20);
        for (const key of used) {
            expect(referenceKeys).toContain(key);
        }
    });

    it('never hardcodes a price or the free allowance in the template', () => {
        expect(PROMO_HTML).not.toMatch(/\$\d/);
        expect(PROMO_HTML).not.toMatch(/50,000|50000/);
    });

    it('follows the alert colour rules and names no other provider', () => {
        for (const forbidden of ['bg-amber-', 'bg-yellow-', 'border-amber-', 'sky-', 'cyan-']) {
            expect(PROMO_HTML).not.toContain(forbidden);
        }
        const copy = LOCALES.map((locale) =>
            JSON.stringify(JSON.parse(fs.readFileSync(path.join(I18N_DIR, `${locale}.json`), 'utf8')).smartAccessPromo)
        )
            .join(' ')
            .toLowerCase();
        expect(copy).not.toContain('didit');
        expect(copy).not.toContain('no product subscription required');
    });
});
