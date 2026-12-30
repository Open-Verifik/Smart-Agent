import {
    computeCatalogPriceForPlan,
    resolveTierPriceKey,
    type TierPriceKey,
} from '../../pricing/pricing-page.util';
import type { AppFeature, SubscriptionPlan } from '../subscription-plan.types';
import type { UnifiedPricingRow } from './unified-pricing-matrix.data';

const TIERS: readonly TierPriceKey[] = ['payg', 'basic', 'plus', 'business', 'enterprise'];

/** Only plain unit prices ("$0.045", "$0.200/mo") are replaced; labels such as "Included" or "Dynamic*" stay. */
const UNIT_PRICE = /^\$\d+\.\d{3}(\/mo)?$/;

/** Three decimals like the rest of the table, four only when the price needs them ("$0.0125"). */
const formatUnit = (price: number, suffix: string): string => {
    const text = (Math.round(price * 10000) / 10000).toFixed(4);

    return `$${text.endsWith('0') ? text.slice(0, -1) : text}${suffix}`;
};

/** One public plan per tier. Unit prices are the same monthly and yearly, so the first one found is used. */
const plansByTier = (plans: SubscriptionPlan[]): Partial<Record<TierPriceKey, SubscriptionPlan>> => {
    const byTier: Partial<Record<TierPriceKey, SubscriptionPlan>> = {};

    for (const plan of plans) {
        const tier = resolveTierPriceKey(plan);
        // Smart Starter pays the prices without a plan, and `payg` means "no plan" here.
        if (tier !== 'payg' && !byTier[tier]) byTier[tier] = plan;
    }

    return byTier;
};

/**
 * Puts the prices of the database in the table: product price plus each plan's own prices, worked out with
 * the same rule the server charges with. A cell keeps its written value while the data is loading, or when
 * the product or the plan isn't in the public lists.
 */
export function withLivePrices(
    rows: UnifiedPricingRow[],
    features: AppFeature[] | null | undefined,
    plans: SubscriptionPlan[] | null | undefined
): UnifiedPricingRow[] {
    if (!features?.length) return rows;

    const byCode = new Map(features.map((feature) => [feature.code, feature]));
    const byTier = plansByTier(plans ?? []);

    return rows.map((row) => {
        const codes = row.priceFrom ?? (row.code ? [row.code] : []);
        const sources = codes
            .map((code) => byCode.get(code))
            .filter((feature): feature is AppFeature => Boolean(feature));
        if (!sources.length || sources.length !== codes.length) return row;

        const live = { ...row };
        for (const tier of TIERS) {
            const plan = byTier[tier];
            const match = UNIT_PRICE.exec(row[tier]);
            if (!match || (tier !== 'payg' && !plan)) continue;

            const total = sources.reduce(
                (sum, feature) => sum + computeCatalogPriceForPlan(feature, plan ?? null),
                0
            );
            live[tier] = formatUnit(total, match[1] ?? '');
        }

        return live;
    });
}
