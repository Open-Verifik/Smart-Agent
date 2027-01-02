import { DateTime } from 'luxon';
import { describe, expect, it } from 'vitest';
import type { HistoryTopSalesRow } from '../../history/history.service';
import type {
    AppFeature,
    ClientSubscription,
    SubscriptionPlan,
} from '../../subscription-plans/subscription-plan.types';
import {
    addUp,
    changeOf,
    cheaperPlans,
    daysLeft,
    everyDay,
    failsOften,
    figuresOf,
    inBars,
    topOf,
    windowOf,
} from './analytics.util';

const now = DateTime.fromISO('2027-01-02T20:30:00', { zone: 'America/Bogota' });
const group = (key: string, ok: number, failed = 0, costUSD = 0) => ({
    key,
    ok,
    failed,
    timedOut: 0,
    totalRequests: ok + failed,
    costUSD,
});

describe('SmartCheck Analytics figures', () => {
    it('covers whole local days and the same number before them', () => {
        const { start, before, end } = windowOf(7, now);
        expect([before.toISODate(), start.toISODate(), end.toISODate()]).toEqual([
            '2026-12-20',
            '2026-12-27',
            '2027-01-02',
        ]);
    });

    it('counts like History, and without those figures as the server does', () => {
        const history = { success: 3, failed: 1, pending: 1, costUSD: 0.4 };
        expect(figuresOf({ ok: 9, failed: 9, costUSD: 9, history })).toEqual({
            answered: 3,
            failed: 1,
            pending: 1,
            cost: 0.4,
        });
        expect(figuresOf({ ok: 2, failed: 1, timedOut: 1, costUSD: 0.4 }).failed).toBe(2);
    });

    it('fills the days without requests', () => {
        const days = everyDay([group('2026-12-28', 4, 1, 0.8)], windowOf(7, now).start, 7);
        expect(days.map((day) => day.answered)).toEqual([0, 4, 0, 0, 0, 0, 0]);
        expect(addUp(days)).toEqual({ answered: 4, failed: 1, pending: 0, cost: 0.8 });
    });

    it('shows ninety days as weeks that lose nothing', () => {
        const { start } = windowOf(90, now);
        const days = everyDay([group(start.toISODate()!, 5), group('2027-01-02', 2)], start, 90);
        const bars = inBars(days);
        expect(bars).toHaveLength(13);
        expect(bars[0].days).toBe(6);
        expect(addUp(bars).answered).toBe(7);
        expect(inBars(days.slice(0, 30))).toHaveLength(30);
    });

    it('draws up to a round number', () => {
        expect([0, 1, 3, 11, 61, 80, 137, 999].map((value) => topOf([value]))).toEqual([
            2, 2, 4, 20, 80, 80, 200, 1000,
        ]);
    });

    it('compares and counts the days of credits only when it can', () => {
        expect(changeOf(120, 100)).toBe(20);
        expect(changeOf(5, 0)).toBeNull();
        expect(daysLeft(60, 150)).toBe(12);
        expect(daysLeft(60, 0)).toBeNull();
        expect(daysLeft(-2, 30)).toBe(0);
    });
});

describe('cheaperPlans', () => {
    const feature = { _id: 'f', code: 'a', name: 'A', price: 0.3, group: 'apiRequest' } as AppFeature;
    const plan = (id: string, amount: number, off: number) =>
        ({
            _id: id,
            code: id,
            name: id,
            amount,
            interval: 'month',
            changesInPrices: [{ active: true, group: 'apiRequest', type: 'amount', discount: off }],
        }) as unknown as SubscriptionPlan;
    const used = (costUSD: number): HistoryTopSalesRow[] => [
        { _id: 'a', total: 1, ok: 1, failed: 0, costUSD },
    ];
    const plans = [plan('basic', 129, 0.05), plan('plus', 299, 0.1), plan('business', 649, 0.15)];

    it('finds the plan that would have cost less', () => {
        const found = cheaperPlans(used(600), [feature], plans, null)!;
        // 2,000 requests: 600 without a plan, 500 in basic, 400 in plus and 649 in business.
        expect(found.saving).toBeCloseTo(200);
        expect(found.rows.map((row) => [row.plan?._id ?? null, Math.round(row.cost)])).toEqual([
            [null, 600],
            ['plus', 400],
            ['basic', 500],
        ]);
    });

    it('starts from the plan the account has', () => {
        const mine = { subscriptionPlan: plans[0] } as ClientSubscription;
        const found = cheaperPlans(used(500), [feature], plans, mine)!;
        expect(found.saving).toBeCloseTo(100);
        expect(found.rows[0]).toMatchObject({ current: true });
    });

    it('says nothing when no plan saves a dollar', () => {
        expect(cheaperPlans(used(20), [feature], plans, null)).toBeNull();
        expect(cheaperPlans([], [], [], null)).toBeNull();
    });

    it('points at a service only when most of at least ten requests failed', () => {
        expect(failsOften({ answered: 26, failed: 102 })).toBe(true);
        expect(failsOften({ answered: 102, failed: 26 })).toBe(false);
        expect(failsOften({ answered: 0, failed: 9 })).toBe(false);
    });
});
