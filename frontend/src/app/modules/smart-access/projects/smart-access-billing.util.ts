/**
 * SmartAccess billing: what a project pays for passkeys and HumanID sign-in.
 *
 * Prices are read from the plan pricing matrix (`unified-pricing-matrix.data.ts`), which mirrors
 * the backend `unified-pricing.helper.js`. This file holds no prices of its own.
 */

import type { UnifiedPlanTier } from 'app/modules/smart-enroll/projects/unified-billing.util';
import {
    UNIFIED_PRICING_TABLES,
    type UnifiedPricingRow,
    type UnifiedPricingTab,
} from 'app/modules/subscription-plans/unified-pricing-matrix/unified-pricing-matrix.data';

/** `loginSettings.humanIdBilling`: how HumanID sign-ins of a project are charged. */
export type HumanIdBillingMode = 'active_user' | 'per_check';

export const HUMAN_ID_BILLING_MODES: readonly HumanIdBillingMode[] = ['active_user', 'per_check'];

/** New projects, and projects saved before the setting existed, are billed per active user. */
export const DEFAULT_HUMAN_ID_BILLING: HumanIdBillingMode = 'active_user';

/** People who can sign in each month at no charge, on every plan and on pay-as-you-go. */
export const SMART_ACCESS_FREE_PEOPLE = 50_000;

/** Starting values of the estimate inputs. */
export const DEFAULT_ESTIMATE_PEOPLE = 1_000;
export const DEFAULT_ESTIMATE_SIGN_INS = 8;

/**
 * HumanID checks one person can make in a month for the active user price.
 * `null` means unlimited. Set a number here if a monthly cap is introduced: the estimate
 * then charges the checks above it at the per check price.
 */
export const ACTIVE_USER_INCLUDED_CHECKS: number | null = null;

export const PLAN_TIERS: readonly UnifiedPlanTier[] = ['payg', 'basic', 'plus', 'business', 'enterprise'];

export type TierPrices = Record<UnifiedPlanTier, number>;

const ZERO_PRICES: TierPrices = { payg: 0, basic: 0, plus: 0, business: 0, enterprise: 0 };

/** Reads the first number of a matrix cell: `"$0.200/mo"` gives `0.2`. */
export const parseMatrixPrice = (cell: string | null | undefined): number => {
    const match = `${cell ?? ''}`.replace(/,/g, '').match(/\d+(?:\.\d+)?/);
    return match ? Number(match[0]) : 0;
};

const pricesFromRow = (row: UnifiedPricingRow | undefined): TierPrices =>
    row
        ? {
              payg: parseMatrixPrice(row.payg),
              basic: parseMatrixPrice(row.basic),
              plus: parseMatrixPrice(row.plus),
              business: parseMatrixPrice(row.business),
              enterprise: parseMatrixPrice(row.enterprise),
          }
        : { ...ZERO_PRICES };

const matrixPrices = (tab: UnifiedPricingTab, code: string): TierPrices =>
    pricesFromRow(UNIFIED_PRICING_TABLES[tab]?.find((row) => row.code === code));

export interface SmartAccessPrices {
    /** One HumanID per calendar month (`human-id-active-user`). */
    activeUser: TierPrices;
    /** One completed HumanID check (`human-id-liveness-one-time`). */
    perCheck: TierPrices;
    /** Each person above the free amount (`smart_access_mau`). */
    extraPerson: TierPrices;
}

export const SMART_ACCESS_PRICES: SmartAccessPrices = {
    activeUser: matrixPrices('human', 'human-id-active-user'),
    perCheck: matrixPrices('human', 'human-id-liveness-one-time'),
    extraPerson: matrixPrices('access', 'smart_access_mau'),
};

export const normalizeHumanIdBilling = (value: unknown): HumanIdBillingMode =>
    value === 'per_check' ? 'per_check' : DEFAULT_HUMAN_ID_BILLING;

const round = (value: number, digits = 2): number => {
    const factor = 10 ** digits;
    return Math.round((value + Number.EPSILON) * factor) / factor;
};

const toCount = (value: unknown, minimum: number): number => {
    const n = Math.floor(Number(value));
    return Number.isFinite(n) ? Math.max(minimum, n) : minimum;
};

/** Percent a plan takes off the pay-as-you-go price. */
export const planDiscountPct = (prices: TierPrices, tier: UnifiedPlanTier): number =>
    prices.payg > 0 ? Math.max(0, Math.round((1 - prices[tier] / prices.payg) * 100)) : 0;

/**
 * Sign-ins per person a month at which both options cost the same on this plan.
 * Per check is cheaper below it, per active user above it.
 */
export const breakEvenSignIns = (tier: UnifiedPlanTier = 'payg'): number => {
    const perCheck = SMART_ACCESS_PRICES.perCheck[tier];
    return perCheck > 0 ? round(SMART_ACCESS_PRICES.activeUser[tier] / perCheck, 2) : 0;
};

export interface SmartAccessOptionCost {
    mode: HumanIdBillingMode;
    /** Price of one unit on the plan: one person a month, or one check. */
    unitPrice: number;
    /** HumanID charges for the month. */
    humanIdAmount: number;
    /** Charge for people above the free amount: none, HumanID people are not counted. */
    extraPeopleAmount: number;
    total: number;
    /** Average monthly cost of one person. */
    perPerson: number;
}

export interface SmartAccessPlanStep {
    tier: UnifiedPlanTier;
    activeUser: number;
    perCheck: number;
    discountPct: number;
}

export interface SmartAccessCostEstimate {
    tier: UnifiedPlanTier;
    people: number;
    signInsPerPerson: number;
    humanIdOn: boolean;
    freePeople: number;
    /** People above the free amount. */
    extraPeople: number;
    /** Passkeys, email, phone and magic link cost: only people above the free amount. */
    passkeysAmount: number;
    activeUser: SmartAccessOptionCost;
    perCheck: SmartAccessOptionCost;
    selected: HumanIdBillingMode;
    /** `null` when both options cost the same. */
    cheaper: HumanIdBillingMode | null;
    /** What the cheaper option saves each month against the other one. */
    savings: number;
    breakEvenSignIns: number;
    /** Monthly total for the current settings. */
    total: number;
    /** Same settings on the top plan, to show what a plan saves. */
    enterpriseTotal: number;
    plans: SmartAccessPlanStep[];
}

export interface SmartAccessCostInput {
    tier?: UnifiedPlanTier;
    people?: number;
    signInsPerPerson?: number;
    humanIdOn?: boolean;
    mode?: unknown;
}

const optionCost = (
    mode: HumanIdBillingMode,
    tier: UnifiedPlanTier,
    people: number,
    signIns: number
): SmartAccessOptionCost => {
    const perCheckPrice = SMART_ACCESS_PRICES.perCheck[tier];
    const activeUserPrice = SMART_ACCESS_PRICES.activeUser[tier];
    const cap = ACTIVE_USER_INCLUDED_CHECKS;
    const checksAboveCap = cap == null ? 0 : Math.max(0, signIns - cap);

    const humanIdAmount =
        mode === 'active_user'
            ? people * (activeUserPrice + checksAboveCap * perCheckPrice)
            : people * signIns * perCheckPrice;
    // People who sign in with HumanID are not counted against the free amount, however the
    // project is billed. The estimate assumes everyone signs in with HumanID when it is on.
    const extraPeopleAmount = 0;
    const total = round(humanIdAmount + extraPeopleAmount);

    return {
        mode,
        unitPrice: mode === 'active_user' ? activeUserPrice : perCheckPrice,
        humanIdAmount: round(humanIdAmount),
        extraPeopleAmount: round(extraPeopleAmount),
        total,
        perPerson: people > 0 ? round(total / people, 3) : 0,
    };
};

const totalFor = (
    tier: UnifiedPlanTier,
    humanIdOn: boolean,
    mode: HumanIdBillingMode,
    people: number,
    signIns: number,
    extraPeople: number
): number =>
    humanIdOn
        ? optionCost(mode, tier, people, signIns).total
        : round(extraPeople * SMART_ACCESS_PRICES.extraPerson[tier]);

/**
 * Estimates a month of SmartAccess for the given number of people and sign-ins per person,
 * with both HumanID options side by side.
 */
export const estimateSmartAccessCost = (input: SmartAccessCostInput = {}): SmartAccessCostEstimate => {
    const tier = input.tier && PLAN_TIERS.includes(input.tier) ? input.tier : 'payg';
    const people = toCount(input.people ?? DEFAULT_ESTIMATE_PEOPLE, 0);
    const signInsPerPerson = toCount(input.signInsPerPerson ?? DEFAULT_ESTIMATE_SIGN_INS, 1);
    const humanIdOn = Boolean(input.humanIdOn);
    const selected = normalizeHumanIdBilling(input.mode);
    const extraPeople = Math.max(0, people - SMART_ACCESS_FREE_PEOPLE);

    const activeUser = optionCost('active_user', tier, people, signInsPerPerson);
    const perCheck = optionCost('per_check', tier, people, signInsPerPerson);
    const cheaper: HumanIdBillingMode | null =
        activeUser.total === perCheck.total ? null : activeUser.total < perCheck.total ? 'active_user' : 'per_check';

    return {
        tier,
        people,
        signInsPerPerson,
        humanIdOn,
        freePeople: SMART_ACCESS_FREE_PEOPLE,
        extraPeople,
        passkeysAmount: round(extraPeople * SMART_ACCESS_PRICES.extraPerson[tier]),
        activeUser,
        perCheck,
        selected,
        cheaper,
        savings: round(Math.abs(activeUser.total - perCheck.total)),
        breakEvenSignIns: breakEvenSignIns(tier),
        total: totalFor(tier, humanIdOn, selected, people, signInsPerPerson, extraPeople),
        enterpriseTotal: totalFor('enterprise', humanIdOn, selected, people, signInsPerPerson, extraPeople),
        plans: PLAN_TIERS.map((planTier) => ({
            tier: planTier,
            activeUser: SMART_ACCESS_PRICES.activeUser[planTier],
            perCheck: SMART_ACCESS_PRICES.perCheck[planTier],
            discountPct: planDiscountPct(SMART_ACCESS_PRICES.activeUser, planTier),
        })),
    };
};

export interface SmartAccessHumanIdUsage {
    activeUsers: number;
    checks: number;
    amount: number;
}

/** HumanID usage of the period. Zeros when the API does not send the field yet. */
export const readHumanIdUsage = (usage: { humanId?: Partial<SmartAccessHumanIdUsage> | null } | null | undefined): SmartAccessHumanIdUsage => {
    const src = usage?.humanId;
    const num = (value: unknown): number => {
        const n = Number(value);
        return Number.isFinite(n) && n > 0 ? n : 0;
    };
    return { activeUsers: num(src?.activeUsers), checks: num(src?.checks), amount: num(src?.amount) };
};

export interface SmartAccessPeopleUsage {
    /** People counted against the free amount. HumanID people are left out when the API says so. */
    signedIn: number;
    /** People who signed in with HumanID and are not counted against the free amount. */
    humanIdPeople: number;
    freePeople: number;
    remaining: number;
    usedPct: number;
}

/**
 * People signed in this month against the free amount. An API that still reports an older,
 * smaller allowance is raised to the amount every plan includes.
 */
export const readPeopleUsage = (
    usage:
        | {
              live?: {
                  uniqueMau?: number | null;
                  billableUniqueMau?: number | null;
                  waivedByHumanIdMau?: number | null;
              } | null;
              plan?: { mauIncluded?: number | null } | null;
          }
        | null
        | undefined
): SmartAccessPeopleUsage => {
    const count = (value: unknown): number | null => {
        const n = Number(value);
        return value != null && Number.isFinite(n) && n >= 0 ? n : null;
    };
    const signedIn = count(usage?.live?.billableUniqueMau) ?? count(usage?.live?.uniqueMau) ?? 0;
    const freePeople = Math.max(SMART_ACCESS_FREE_PEOPLE, Number(usage?.plan?.mauIncluded) || 0);
    return {
        signedIn,
        humanIdPeople: count(usage?.live?.waivedByHumanIdMau) ?? 0,
        freePeople,
        remaining: Math.max(0, freePeople - signedIn),
        usedPct: Math.min(100, round((signedIn / freePeople) * 100, 1)),
    };
};
