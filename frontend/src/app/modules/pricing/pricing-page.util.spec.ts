import { describe, expect, it } from 'vitest';
import {
    buildPricingCsv,
    computeCatalogPriceForPlan,
    computeSavingsPercent,
    computeStackUnitTotal,
    escapeCsvCell,
    formatUsdUnit,
    getBestPlanIdForVolume,
    getBlendedRateWhenOverIncluded,
    getPlanIncludedRequests,
    normalizePlanList,
    resolveTierPriceKey,
} from './pricing-page.util';
import { MIN_FEATURE_PRICE } from '../subscription-plans/subscription-plan-benefits.util';
import type { AppFeature, SubscriptionPlan } from '../subscription-plans/subscription-plan.types';

const mkPlan = (overrides: Partial<SubscriptionPlan>): SubscriptionPlan => ({
    _id: 'p1',
    __v: 0,
    active: true,
    amount: 129,
    code: 'smartBasic',
    createdAt: '',
    currency: 'usd',
    interval: 'month',
    intervalCount: 1,
    isSmartcheck: true,
    lastUpdatedBy: '',
    limit: 10,
    name: 'Smart Basic',
    stripePrice: '',
    stripeProduct: '',
    trialDays: 0,
    updatedAt: '',
    visible: true,
    changesInPrices: [{ active: true, addOn: '', group: 'apiRequest', discount: 0.05, type: 'amount' }],
    projects: { smartLinkLimit: 0, smartAccessLimit: 0, smartEnrollLimit: 0, datAPILimit: 0, globally: 0 },
    ...overrides,
});

describe('pricing-page.util', () => {
    it('applies smartCheckPrice and amount discounts cleanly', () => {
        const plan = normalizePlanList([mkPlan({})], 'month')[0];
        const feature: Pick<AppFeature, 'price' | 'smartCheckPrice'> = {
            price: 0.4,
            smartCheckPrice: 0.3,
        };
        expect(computeCatalogPriceForPlan(feature, plan)).toBeCloseTo(0.25, 4);
        expect(computeCatalogPriceForPlan(feature, null)).toBeCloseTo(0.4, 4);
    });

    it('prefers per-code price overrides over generic apiRequest discounts', () => {
        const plan = normalizePlanList(
            [
                mkPlan({
                    changesInPrices: [
                        { active: true, addOn: '', group: 'apiRequest', discount: 0.2, type: 'amount' },
                        { active: true, addOn: '', code: 'world_api_phone_lookup', price: 0.08 },
                    ],
                }),
            ],
            'month'
        )[0];

        expect(
            computeCatalogPriceForPlan(
                { code: 'world_api_phone_lookup', group: 'apiRequest', price: 0.09, smartCheckPrice: 0.09 },
                plan
            )
        ).toBeCloseTo(0.08, 4);
    });

    it('recommends the cheapest competitive Smart plan for volume', () => {
        const plans = normalizePlanList(
            [
                mkPlan({ _id: 'basic', name: 'Smart Basic', code: 'smartBasic', amount: 129, changesInPrices: [{ active: true, addOn: '', group: 'apiRequest', discount: 0.05, type: 'amount' }] }),
                mkPlan({ _id: 'plus', name: 'Smart Plus', code: 'smartPlus', amount: 299, changesInPrices: [{ active: true, addOn: '', group: 'apiRequest', discount: 0.1, type: 'amount' }] }),
                mkPlan({ _id: 'ent', name: 'Smart Enterprise', code: 'smartEnterprise', amount: 1300, changesInPrices: [{ active: true, addOn: '', group: 'apiRequest', discount: 0.2, type: 'amount' }] }),
            ],
            'month'
        );

        expect(getBestPlanIdForVolume(plans, 100)).toBeNull(); // PAYG cheaper ($30 vs $129)
        expect(getBestPlanIdForVolume(plans, 1000)).toBe('basic'); // $250 vs $299 vs $300 PAYG
        expect(getBestPlanIdForVolume(plans, 30000)).toBe('ent'); // $3,000 vs $6,000+
    });

    it('formats unit prices and neutralizes CSV formula injection', () => {
        expect(formatUsdUnit(0.3)).toBe('$0.300');
        expect(formatUsdUnit(0.0255)).toBe('$0.0255');
        expect(formatUsdUnit(0)).toBe('$0.00');
        expect(escapeCsvCell('=SUM(A1:A2)')).toBe('"\'=SUM(A1:A2)"');

        const plan = normalizePlanList([mkPlan({})], 'month')[0];
        const csv = buildPricingCsv(
            [
                {
                    _id: 'f1',
                    name: 'Citizen Lookup',
                    code: 'co_id',
                    country: 'colombia',
                    baseCategory: 'identity',
                    url: 'v2/co/cedula',
                    price: 0.3,
                    smartCheckPrice: 0.3,
                } as AppFeature,
            ],
            [plan]
        );
        expect(csv).toContain('"Endpoint"');
        expect(csv).toContain('"Smart Basic (USD)"');
        expect(csv).toContain('"$0.250"');
    });

    it('computes KYC stack totals, tier mapping, savings %, and blended over-included rate', () => {
        const core = new Set(['ocr', 'liveness', 'faceCompare']);
        expect(computeStackUnitTotal(core, 'payg')).toBeCloseTo(0.2, 4);
        expect(computeStackUnitTotal(core, 'plus')).toBeCloseTo(0.155, 4);
        expect(computeStackUnitTotal(core, 'enterprise')).toBeCloseTo(0.105, 4);
        expect(resolveTierPriceKey({ code: 'smartEnterpriseYearly', name: 'Smart Enterprise' })).toBe('enterprise');
        expect(resolveTierPriceKey({ code: 'smartStarterYearly', name: 'Smart Starter' })).toBe('payg');
        expect(computeSavingsPercent(0.3, 0.1)).toBe(67);

        const basic = normalizePlanList([mkPlan({ amount: 129 })], 'month')[0];
        expect(getBlendedRateWhenOverIncluded(basic, 200)).toBeNull();
        expect(getBlendedRateWhenOverIncluded(basic, 2000)).toBeCloseTo(0.25, 3);
    });

    it('clamps zero/negative discounts, ignores inactive rows, and avoids Infinity included requests', () => {
        const plan = normalizePlanList(
            [
                mkPlan({
                    changesInPrices: [
                        { active: false, addOn: '', code: 'ep_floor', price: 0.01 },
                        { active: true, addOn: '', group: 'apiRequest', discount: 0.2, type: 'amount' },
                    ],
                }),
            ],
            'month'
        )[0];

        expect(computeCatalogPriceForPlan({ code: 'ep_floor', group: 'apiRequest', price: 0.2, smartCheckPrice: 0.2 }, plan)).toBe(
            MIN_FEATURE_PRICE
        );
        expect(formatUsdUnit(MIN_FEATURE_PRICE)).toBe('$0.00');
        expect(
            getPlanIncludedRequests(
                mkPlan({ changesInPrices: [{ active: true, addOn: '', group: 'apiRequest', discount: 150, type: 'percent' }] }),
                0
            )
        ).toBe(0);
    });

    it('mirrors backend applyVigenciaPlanFloor when explicit vigencia entries are absent', () => {
        const vigencia = {
            code: 'colombia_api_identity_lookup_vigencia',
            group: 'apiRequest',
            baseCategory: 'identity',
            price: 0.1,
            smartCheckPrice: 0.1,
        };
        const genericOnly = [{ active: true, addOn: '', group: 'apiRequest', discount: 0.2, type: 'amount' as const }];
        const basic = normalizePlanList([mkPlan({ code: 'smartBasic', changesInPrices: genericOnly })], 'month')[0];
        const plus = normalizePlanList([mkPlan({ code: 'smartPlus', changesInPrices: genericOnly })], 'month')[0];
        const biz = normalizePlanList([mkPlan({ code: 'smartBusiness', changesInPrices: genericOnly })], 'month')[0];
        const ent = normalizePlanList([mkPlan({ code: 'smartEnterprise', changesInPrices: genericOnly })], 'month')[0];

        expect(computeCatalogPriceForPlan(vigencia, basic)).toBe(0.08);
        expect(computeCatalogPriceForPlan(vigencia, plus)).toBe(0.06);
        expect(computeCatalogPriceForPlan(vigencia, biz)).toBe(0.04);
        expect(computeCatalogPriceForPlan(vigencia, ent)).toBe(0.02);
    });
});
