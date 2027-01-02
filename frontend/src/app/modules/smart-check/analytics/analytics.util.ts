import type { UsageGroup } from 'app/core/usage/usage-api.service';
import { DateTime } from 'luxon';
import type { HistoryTopSalesRow } from '../../history/history.service';
import {
    getPlanMonthlyBase,
    normalizePlanList,
    type NormalizedPublicPlan,
} from '../../pricing/pricing-page.util';
import { priceForPlan } from '../../subscription-plans/plans-overview/plans-overview.util';
import type {
    AppFeature,
    ClientSubscription,
    SubscriptionPlan,
} from '../../subscription-plans/subscription-plan.types';

export const SPANS = [7, 30, 90] as const;
export type Span = (typeof SPANS)[number];

export interface Figures {
    answered: number;
    failed: number;
    /** Nearly always none: requests whose answer was never saved. */
    pending: number;
    cost: number;
}

export interface Day extends Figures {
    date: DateTime;
    /** More than one day when the chart shows weeks. */
    days: number;
}

const NONE: Figures = { answered: 0, failed: 0, pending: 0, cost: 0 };

export const requestsOf = (figures: Figures): number =>
    figures.answered + figures.failed + figures.pending;

export const addUp = (list: Figures[]): Figures =>
    list.reduce<Figures>(
        (sum, item) => ({
            answered: sum.answered + item.answered,
            failed: sum.failed + item.failed,
            pending: sum.pending + item.pending,
            cost: sum.cost + item.cost,
        }),
        NONE
    );

/** The days of the page and as many before them, to say what changed. */
export const windowOf = (span: Span, now = DateTime.now()) => {
    const start = now.startOf('day').minus({ days: span - 1 });
    return { start, before: start.minus({ days: span }), end: now.endOf('day') };
};

/** Counted like History. Servers without those figures give their own. */
export const figuresOf = (row: {
    ok?: number;
    failed?: number;
    timedOut?: number;
    costUSD?: number;
    history?: { success: number; failed: number; pending: number; costUSD: number };
}): Figures =>
    row.history
        ? {
              answered: row.history.success,
              failed: row.history.failed,
              pending: row.history.pending,
              cost: row.history.costUSD,
          }
        : {
              answered: row.ok ?? 0,
              failed: (row.failed ?? 0) + (row.timedOut ?? 0),
              pending: 0,
              cost: row.costUSD ?? 0,
          };

/** At least ten failures, and more of them than answers. */
export const failsOften = ({ answered, failed }: Pick<Figures, 'answered' | 'failed'>): boolean =>
    failed >= 10 && failed > answered;

/** Every day from `start`, with zeros where nothing was asked. */
export const everyDay = (groups: UsageGroup[], start: DateTime, count: number): Day[] => {
    const byDay = new Map(groups.map((group) => [group.key, figuresOf(group)]));
    return Array.from({ length: count }, (_, index) => {
        const date = start.plus({ days: index });
        return { ...(byDay.get(date.toISODate()) ?? NONE), date, days: 1 };
    });
};

/** Ninety bars are too thin to point at, so long spans are in weeks. The last one ends today. */
export const inBars = (days: Day[]): Day[] => {
    if (days.length <= 31) return days;
    const bars: Day[] = [];
    for (let end = days.length; end > 0; end -= 7) {
        const week = days.slice(Math.max(0, end - 7), end);
        bars.unshift({ ...addUp(week), date: week[0].date, days: week.length });
    }
    return bars;
};

/** A round number at or above the highest bar, whose half is round too. */
export const topOf = (values: number[]): number => {
    const most = Math.max(...values, 0);
    if (most <= 2) return 2;
    const power = 10 ** Math.floor(Math.log10(most));
    return [1, 2, 4, 6, 8, 10].map((step) => step * power).find((top) => top >= most)!;
};

/** In whole percent; `null` when there is nothing to compare with. */
export const changeOf = (now: number, before: number): number | null =>
    before > 0 ? Math.round(((now - before) / before) * 100) : null;

/** `null` while nothing is being spent. */
export const daysLeft = (credits: number, spentIn30Days: number): number | null =>
    spentIn30Days > 0 ? Math.floor(Math.max(0, credits) / (spentIn30Days / 30)) : null;

export interface PlanCost {
    plan: NormalizedPublicPlan | null;
    cost: number;
    current: boolean;
    best: boolean;
}

/**
 * What the same 30 days would have cost with each plan: its price a month, or its prices for what
 * was charged when that is more. Nothing when no plan saves at least a dollar.
 */
export const cheaperPlans = (
    services: HistoryTopSalesRow[],
    features: AppFeature[],
    plans: SubscriptionPlan[],
    subscription: ClientSubscription | null
): { saving: number; rows: PlanCost[] } | null => {
    const mine = subscription?.subscriptionPlan ?? null;
    const byCode = new Map(features.map((feature) => [feature.code, feature]));
    const spent = services.map((row) => ({
        cost: figuresOf(row).cost,
        feature: byCode.get(row._id),
    }));

    const costWith = (plan: SubscriptionPlan | null): number => {
        const used = spent.reduce((sum, { cost, feature }) => {
            const now = feature ? priceForPlan(feature, mine) : 0;
            // Without a list price there is nothing to compare, so it costs the same everywhere.
            return sum + (feature && now > 0 ? (cost * priceForPlan(feature, plan)) / now : cost);
        }, 0);
        return Math.max(plan ? getPlanMonthlyBase(plan) : 0, used);
    };

    const offered = normalizePlanList(plans, mine?.interval === 'year' ? 'year' : 'month');
    const today = costWith(mine);
    const others = offered
        .filter((plan) => plan._id !== mine?._id)
        .map((plan) => ({ plan, cost: costWith(plan) }));
    const best = others.reduce<(typeof others)[number] | null>(
        (least, item) => (least && least.cost <= item.cost ? least : item),
        null
    );
    if (!best || today - best.cost < 1) return null;

    const now: PlanCost = {
        plan: mine as NormalizedPublicPlan | null,
        cost: today,
        current: true,
        best: false,
    };
    // The best one, and the one that comes next to compare.
    const next = others.filter((item) => item !== best).sort((a, b) => a.cost - b.cost)[0];
    return {
        saving: today - best.cost,
        rows: [
            now,
            ...[best, ...(next ? [next] : [])].map((item) => ({
                ...item,
                current: false,
                best: item === best,
            })),
        ],
    };
};
