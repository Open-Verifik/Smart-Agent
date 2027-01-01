import { describe, expect, it } from 'vitest';
import { normalizePlanList } from '../../pricing/pricing-page.util';
import type { AppFeature, SubscriptionPlan } from '../subscription-plan.types';
import {
    cheapestPlan,
    checksForBudget,
    COMMON_PRODUCTS,
    coversVolume,
    currentCharge,
    featuresOfGroup,
    groupFromFocus,
    hasListPrice,
    monthlyCost,
    planSpans,
    searchFeatures,
    SPAN_STEPS,
    stepToVolume,
    volumeToStep,
} from './plans-overview.util';

const plan = (name: string, amount: number, off: number, interval = 'month') =>
    ({
        _id: name + interval,
        code: name,
        name: `Smart ${name}`,
        amount,
        interval,
        changesInPrices: off ? [{ group: 'apiRequest', discount: off, type: 'amount' }] : [],
    }) as unknown as SubscriptionPlan;

const raw = [
    plan('Enterprise', 1300, 0.2),
    plan('Basic', 129, 0.05),
    plan('Business', 649, 0.15),
    plan('Plus', 299, 0.1),
];
const plans = normalizePlanList(raw, 'month');
const starter = plan('Starter', 49, 0);
const five = normalizePlanList([starter, ...raw], 'month');

const feature = (code: string, more: Partial<AppFeature> = {}) =>
    ({
        code,
        name: code,
        price: 0.3,
        group: 'apiRequest',
        baseCategory: 'identity',
        ...more,
    }) as AppFeature;

describe('cheapest plan', () => {
    it('follows the checks a month', () => {
        const at = (checks: number) => cheapestPlan(plans, checks)?.name;
        expect([500, 2000, 5000, 12000].map(at)).toEqual([
            'Smart Basic',
            'Smart Plus',
            'Smart Business',
            'Smart Enterprise',
        ]);
    });

    it('is the smaller plan when two cost the same', () => {
        expect(cheapestPlan(plans, 1196)?.name).toBe('Smart Basic');
        expect(monthlyCost(plans[0], 1196)).toBeCloseTo(299);
    });

    it('is Smart Starter only for the checks it includes', () => {
        expect(cheapestPlan(five, 163)?.name).toBe('Smart Starter');
        expect(cheapestPlan(five, 164)?.name).toBe('Smart Basic');
        expect(coversVolume(starter, 164)).toBe(false);
    });
});

describe('slider', () => {
    it('gives each plan the checks for which it is the cheapest', () => {
        expect(planSpans(plans, 20000).map(({ from, to }) => [from, to])).toEqual([
            [1, 1196],
            [1197, 3245],
            [3246, 8666],
            [8667, 20000],
        ]);
        expect(planSpans(five, 20000)[0]).toMatchObject({ from: 1, to: 163 });
    });

    it('has equally wide parts and round numbers', () => {
        const spans = planSpans(plans, 20000);
        expect(volumeToStep(spans, 1196)).toBe(SPAN_STEPS);
        expect(volumeToStep(spans, 20000)).toBe(4 * SPAN_STEPS);
        expect(stepToVolume(spans, 0)).toBe(0);
        expect(stepToVolume(spans, 4 * SPAN_STEPS)).toBe(20000);
        for (let step = 0; step <= 4 * SPAN_STEPS; step += 7) {
            const checks = stepToVolume(spans, step);
            expect(checks % 10 === 0 || spans.some((span) => span.to === checks)).toBe(true);
        }
    });

    it('comes back near the same place', () => {
        const spans = planSpans(plans, 20000);
        for (const checks of [500, 2000, 5000, 12000]) {
            expect(
                Math.abs(stepToVolume(spans, volumeToStep(spans, checks)) - checks)
            ).toBeLessThanOrEqual(50);
        }
    });

    it('does not break without plans', () => {
        expect(planSpans([], 20000)).toEqual([]);
        expect([volumeToStep([], 10), stepToVolume([], 10)]).toEqual([0, 0]);
    });
});

describe('products', () => {
    it('leaves out what has no single price', () => {
        const codes = [
            feature('a'),
            feature('free', { price: 0 }),
            feature('communication_global_sms', { group: 'communication' }),
            feature('credits', { group: 'credits' }),
            { ...feature('hidden'), catalogHidden: true },
            { ...feature('off'), isAvailable: false },
        ];
        expect(codes.filter(hasListPrice).map((f) => f.code)).toEqual(['a']);
    });

    it('shows what the account uses in order, and common products before it uses any', () => {
        const all = ['x', 'y', ...COMMON_PRODUCTS].map((code) => feature(code));
        expect(featuresOfGroup(all, 'used', ['y', 'gone', 'x']).map((f) => f.code)).toEqual([
            'y',
            'x',
        ]);
        expect(featuresOfGroup(all, 'used', []).map((f) => f.code)).toEqual(COMMON_PRODUCTS);
    });

    it('is found by country, name or code, without accents', () => {
        const all = [
            feature('peru_driver', { name: 'Licencia de conducción', country: 'Perú' }),
            feature('chile_driver', { name: 'Licencia de conducir', country: 'Chile' }),
        ];
        const find = (query: string) =>
            searchFeatures(all, query, (f) => f.name).map((f) => f.code);
        expect(find('peru CONDUCCION')).toEqual(['peru_driver']);
        expect(find('licencia')).toHaveLength(2);
        expect(find('peru chile')).toEqual([]);
    });

    it('opens the group of the product that linked here', () => {
        expect(
            ['smart-access', 'humanid', 'fleet', 'smart-enroll', null].map(groupFromFocus)
        ).toEqual(['smartAccess', 'humanId', 'vehicles', 'documents', 'used']);
    });
});

it('charges what the subscription says, or the checks bought when it says nothing', () => {
    const subscription = (amount: number | undefined, interval: string) =>
        ({
            amount,
            limit: 2000,
            subscriptionPlan: plan('Basic', interval === 'year' ? 1290 : 129, 0.05, interval),
        }) as never;
    expect(currentCharge(subscription(3.99, 'month'))).toBe(3.99);
    expect(currentCharge(subscription(undefined, 'month'))).toBeCloseTo(500);
    expect(currentCharge(subscription(undefined, 'year'))).toBeCloseTo(6000);
});

describe('checksForBudget', () => {
    it('counts the checks without a plan when the amount is below every plan', () => {
        expect(checksForBudget(plans, 30, 20000)).toEqual({ checks: 100, plan: null });
    });

    it('goes with the plan that gives the most checks', () => {
        const { checks, plan } = checksForBudget(plans, 400, 20000);
        expect(plan?.name).toBe('Smart Plus');
        expect(checks).toBe(2000);
    });

    it('never goes above the most the page can show', () => {
        expect(checksForBudget(plans, 1_000_000, 20000).checks).toBe(20000);
    });
});
