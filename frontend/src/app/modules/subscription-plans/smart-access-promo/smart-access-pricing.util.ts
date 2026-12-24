/**
 * SmartAccess prices shown on the home, pricing and plans pages.
 *
 * No price is typed here: every figure is read from the tables the rest of the dashboard already
 * uses (`FLOW_COST_RATES` and `UNIFIED_FLOW_COST_ESTIMATES`), which mirror the backend source of
 * truth (`verifik-backend/Repositories/Credit/helpers/unified-pricing.helper.js`).
 */

import { FLOW_COST_RATES } from 'app/modules/smart-enroll/projects/setup/flow-cost.util';
import {
    UNIFIED_FLOW_COST_ESTIMATES,
    type UnifiedPlanTier,
} from 'app/modules/smart-enroll/projects/unified-billing.util';

/** People who can sign in each month at no charge, on every plan and on pay-as-you-go. */
export const SMART_ACCESS_FREE_PEOPLE_PER_MONTH = 50_000;

export const SMART_ACCESS_PLAN_TIERS: readonly UnifiedPlanTier[] = [
    'payg',
    'basic',
    'plus',
    'business',
    'enterprise',
];

export type HumanIdBillingMode = 'active_user' | 'per_check';

export interface SmartAccessTierPricing {
    tier: UnifiedPlanTier;
    /** USD per person per month, however many HumanID checks that person makes. */
    activeUser: number;
    /** USD per completed HumanID check. */
    perCheck: number;
    /** USD per person above the free monthly allowance. */
    extraPerson: number;
    /** Whole-percent saving on HumanID against pay-as-you-go. */
    humanIdDiscountPercent: number;
    /** Whole-percent saving on people above the free allowance against pay-as-you-go. */
    extraPersonDiscountPercent: number;
}

const percentOff = (price: number, listPrice: number): number =>
    listPrice > 0 ? Math.max(0, Math.round((1 - price / listPrice) * 100)) : 0;

const tierPricing = (tier: UnifiedPlanTier): SmartAccessTierPricing => {
    const activeUser = FLOW_COST_RATES.humanIdActiveUser[tier];
    const perCheck = FLOW_COST_RATES.liveness[tier];
    const extraPerson = UNIFIED_FLOW_COST_ESTIMATES.smartAccess.rates[tier];

    return {
        tier,
        activeUser,
        perCheck,
        extraPerson,
        humanIdDiscountPercent: percentOff(activeUser, FLOW_COST_RATES.humanIdActiveUser.payg),
        extraPersonDiscountPercent: percentOff(extraPerson, UNIFIED_FLOW_COST_ESTIMATES.smartAccess.rates.payg),
    };
};

export const SMART_ACCESS_PRICING: Record<UnifiedPlanTier, SmartAccessTierPricing> = {
    payg: tierPricing('payg'),
    basic: tierPricing('basic'),
    plus: tierPricing('plus'),
    business: tierPricing('business'),
    enterprise: tierPricing('enterprise'),
};

/** Largest HumanID discount any plan gives, for the "up to N% off" headline. */
export const MAX_HUMANID_DISCOUNT_PERCENT = Math.max(
    ...SMART_ACCESS_PLAN_TIERS.map((tier) => SMART_ACCESS_PRICING[tier].humanIdDiscountPercent)
);

/**
 * Checks per person per month at which both ways of paying cost the same. Per active user is
 * cheaper above this number, per check is cheaper below it.
 */
export const humanIdBreakEvenChecks = (tier: UnifiedPlanTier = 'payg'): number => {
    const { activeUser, perCheck } = SMART_ACCESS_PRICING[tier];
    return perCheck > 0 ? Math.round((activeUser / perCheck) * 100) / 100 : 0;
};

export interface HumanIdSignInEstimate {
    people: number;
    signInsPerPerson: number;
    /** USD per month when billed per active user. */
    activeUser: number;
    /** USD per month when billed per check. */
    perCheck: number;
    cheaper: HumanIdBillingMode | 'equal';
    /** USD per month saved by the cheaper option (0 when equal). */
    savings: number;
}

const toCents = (value: number): number => Math.round(value * 100) / 100;
const toCount = (value: number): number => (Number.isFinite(value) && value > 0 ? value : 0);

/**
 * What HumanID sign-ins cost in a month under each way of paying, for the given plan.
 */
export const estimateHumanIdSignInCost = (
    people: number,
    signInsPerPerson: number,
    tier: UnifiedPlanTier = 'payg'
): HumanIdSignInEstimate => {
    const pricing = SMART_ACCESS_PRICING[tier] ?? SMART_ACCESS_PRICING.payg;
    const peopleCount = toCount(people);
    const signIns = toCount(signInsPerPerson);
    const activeUser = signIns > 0 ? toCents(peopleCount * pricing.activeUser) : 0;
    const perCheck = toCents(peopleCount * signIns * pricing.perCheck);
    const cheaper: HumanIdSignInEstimate['cheaper'] =
        activeUser === perCheck ? 'equal' : activeUser < perCheck ? 'active_user' : 'per_check';

    return {
        people: peopleCount,
        signInsPerPerson: signIns,
        activeUser,
        perCheck,
        cheaper,
        savings: toCents(Math.abs(activeUser - perCheck)),
    };
};

/** The example shown in the promotion: 1,000 people signing in 8 times a month, pay-as-you-go. */
export const SMART_ACCESS_WORKED_EXAMPLE = estimateHumanIdSignInCost(1_000, 8, 'payg');

export const SMART_ACCESS_PEOPLE_PRESETS = [500, 1_000, 10_000, 50_000, 75_000] as const;
export const SMART_ACCESS_CHECKS_PRESETS = [1, 2, 3, 5, 8, 20] as const;
export const SMART_ACCESS_SCENARIO_CHECKS = [1, 2, 3, 5, 10] as const;

export interface SmartAccessTotalEstimate {
    tier: UnifiedPlanTier;
    people: number;
    signInsPerPerson: number;
    billableExtraMau: number;
    /** Monthly extra-MAU fee above the free allowance when not waived by HumanID Active User. */
    extraMauCostWithoutWaiver: number;
    /** Monthly total for Passkey / Magic Link / OIDC / TOTP sign-ins without HumanID. */
    passwordlessOnlyTotal: number;
    /** Monthly total for HumanID Active User (waives extra SmartAccess MAU for verified users). */
    activeUserTotal: number;
    /** Monthly total for HumanID Per-Check plus extra SmartAccess MAU above the free allowance. */
    perCheckTotal: number;
    cheaper: HumanIdBillingMode | 'equal';
    /** Monthly USD saved by picking the cheaper HumanID option (0 when equal). */
    savings: number;
}

/**
 * Full monthly SmartAccess + HumanID estimate including the 50,000 free MAU allowance
 * and the fact that HumanID Active User waives extra MAU charges (zero double-billing).
 */
export const estimateSmartAccessTotal = (
    people: number,
    signInsPerPerson: number,
    tier: UnifiedPlanTier = 'payg'
): SmartAccessTotalEstimate => {
    const pricing = SMART_ACCESS_PRICING[tier] ?? SMART_ACCESS_PRICING.payg;
    const peopleCount = toCount(people);
    const signIns = toCount(signInsPerPerson);
    const billableExtraMau = Math.max(0, peopleCount - SMART_ACCESS_FREE_PEOPLE_PER_MONTH);
    const extraMauCostWithoutWaiver = toCents(billableExtraMau * pricing.extraPerson);
    const humanId = estimateHumanIdSignInCost(peopleCount, signIns, tier);

    const activeUserTotal = humanId.activeUser;
    const perCheckTotal = toCents(humanId.perCheck + extraMauCostWithoutWaiver);
    const cheaper: SmartAccessTotalEstimate['cheaper'] =
        activeUserTotal === perCheckTotal
            ? 'equal'
            : activeUserTotal < perCheckTotal
              ? 'active_user'
              : 'per_check';

    return {
        tier,
        people: peopleCount,
        signInsPerPerson: signIns,
        billableExtraMau,
        extraMauCostWithoutWaiver,
        passwordlessOnlyTotal: extraMauCostWithoutWaiver,
        activeUserTotal,
        perCheckTotal,
        cheaper,
        savings: toCents(Math.abs(activeUserTotal - perCheckTotal)),
    };
};
