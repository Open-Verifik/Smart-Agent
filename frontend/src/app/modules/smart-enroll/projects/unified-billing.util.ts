/**
 * Unified Credits billing helpers shared by the SmartEnroll, SmartAccess, HumanID and
 * SmartBusiness project lists (UX-2) plus the Collections / People zero-storage banner (UX-5).
 *
 * Rules:
 * - Every account uses one Global Subscription plan (Pay-as-you-go, SmartBasic, SmartPlus,
 *   SmartBusiness, or SmartEnterprise) plus Unified Credits across all products (Sandbox Mode is $0.00).
 * - Legacy quota gauges are shown ONLY when an account still has an active, unmigrated
 *   legacy plan record (billingVersion !== 'v2_unified_credits' and an active legacy row).
 */

export type UnifiedBillingProduct =
    | 'smartEnroll'
    | 'smartAccess'
    | 'humanId'
    | 'smartBusiness'
    | 'smartFleet';

export type UnifiedPlanTier = 'payg' | 'basic' | 'plus' | 'business' | 'enterprise';

export type ProjectListBillingMode = 'legacy_quota' | 'unified_credits';

export interface UnifiedBillingSettingsSnapshot {
    billingVersion?: 'v1_legacy' | 'v2_unified_credits' | string | null;
    biometricStorageEnabled?: boolean | null;
    biometricStorageGraceEndsAt?: string | Date | null;
    sandboxMode?: boolean | null;
}

export interface UnifiedPlanInfo {
    tier: UnifiedPlanTier;
    label: string;
    isPaidPlan: boolean;
}

export interface UnifiedFlowCostEstimate {
    /** Short flow name shown in the tooltip. */
    flowLabel: string;
    /** Pay-as-you-go price per flow / unit (USD). */
    payg: number;
    /** Lowest per-flow price on the top Global Subscription tier (USD). */
    from: number;
    /** Per-tier prices matching `unified-pricing-matrix.data.ts`. */
    rates: Record<UnifiedPlanTier, number>;
    /** Unit suffix (e.g. "flow", "MAU", "check"). */
    unit: string;
    /** Extra one-liner (e.g. free MAU allowance). */
    note?: string;
    /** `/subscription-plans?focus=` value for the pricing matrix tab. */
    pricingFocus: string;
}

/** Mirrors `unified-pricing-matrix.data.ts` (PAYG -> SmartEnterprise). */
export const UNIFIED_FLOW_COST_ESTIMATES: Record<UnifiedBillingProduct, UnifiedFlowCostEstimate> = {
    smartEnroll: {
        flowLabel: 'Core KYC flow (Scan Agent + HumanID Liveness + Face 1:1)',
        payg: 0.2,
        from: 0.105,
        rates: {
            payg: 0.2,
            basic: 0.175,
            plus: 0.15,
            business: 0.125,
            enterprise: 0.105,
        },
        unit: 'flow',
        pricingFocus: 'smart-enroll',
    },
    smartAccess: {
        flowLabel: 'Passkey / OIDC / Magic Link login',
        payg: 0.02,
        from: 0.005,
        rates: {
            payg: 0.02,
            basic: 0.015,
            plus: 0.012,
            business: 0.009,
            enterprise: 0.005,
        },
        unit: 'person beyond the free 50,000',
        note: '50,000 people free every month on every plan · waived for HumanID Active Users',
        pricingFocus: 'smart-access',
    },
    humanId: {
        flowLabel: 'HumanID check',
        payg: 0.08,
        from: 0.07,
        rates: {
            payg: 0.08,
            basic: 0.07,
            plus: 0.07,
            business: 0.07,
            enterprise: 0.07,
        },
        unit: 'check',
        pricingFocus: 'human-id',
    },
    smartBusiness: {
        flowLabel: 'KYB official registry lookup',
        payg: 0.3,
        from: 0.1,
        rates: {
            payg: 0.3,
            basic: 0.25,
            plus: 0.2,
            business: 0.15,
            enterprise: 0.1,
        },
        unit: 'lookup',
        pricingFocus: 'smart-business',
    },
    smartFleet: {
        flowLabel: 'Automated vehicle & driver registry check (billed at your Global Plan API rate)',
        payg: 0.4,
        from: 0.2,
        rates: {
            payg: 0.4,
            basic: 0.35,
            plus: 0.3,
            business: 0.25,
            enterprise: 0.2,
        },
        unit: 'check',
        note: '$0.00 monitoring fee · uses your Global Subscription Plan API rates',
        pricingFocus: 'smart-fleet',
    },
};

const TIER_LABELS: Record<UnifiedPlanTier | 'starter', string> = {
    payg: 'Pay-as-you-go',
    starter: 'Smart Starter',
    basic: 'SmartBasic',
    plus: 'SmartPlus',
    business: 'SmartBusiness',
    enterprise: 'SmartEnterprise',
};

/**
 * Resolve the active Global Subscription tier from the session user object.
 */
export const resolveUnifiedPlanTier = (
    user?: {
        clientSubscriptionPlan?: {
            active?: boolean;
            status?: string;
            code?: string;
            name?: string;
            subscriptionPlan?: { code?: string; name?: string } | null;
        } | null;
    } | null
): UnifiedPlanInfo => {
    const plan = user?.clientSubscriptionPlan;
    if (!plan || plan.active === false || plan.status === 'canceled' || plan.status === 'expired') {
        return { tier: 'payg', label: TIER_LABELS.payg, isPaidPlan: false };
    }

    const raw = `${plan.code || ''} ${plan.name || ''} ${plan.subscriptionPlan?.code || ''} ${plan.subscriptionPlan?.name || ''}`.toLowerCase();

    if (raw.includes('enterprise')) {
        return { tier: 'enterprise', label: TIER_LABELS.enterprise, isPaidPlan: true };
    }
    if (raw.includes('business')) {
        return { tier: 'business', label: TIER_LABELS.business, isPaidPlan: true };
    }
    if (raw.includes('plus')) {
        return { tier: 'plus', label: TIER_LABELS.plus, isPaidPlan: true };
    }
    if (raw.includes('starter')) {
        // Smart Starter is a paid plan that keeps pay-as-you-go unit prices (backend `smartStarter`).
        return { tier: 'payg', label: TIER_LABELS.starter, isPaidPlan: true };
    }
    if (raw.includes('basic')) {
        return { tier: 'basic', label: TIER_LABELS.basic, isPaidPlan: true };
    }

    const customName = (plan.subscriptionPlan?.name || plan.name || '').trim();
    if (customName) {
        return { tier: 'basic', label: customName, isPaidPlan: true };
    }

    return { tier: 'payg', label: TIER_LABELS.payg, isPaidPlan: false };
};

export const resolveProductUnitRate = (
    product: UnifiedBillingProduct,
    tier: UnifiedPlanTier
): number => {
    const estimate = UNIFIED_FLOW_COST_ESTIMATES[product] ?? UNIFIED_FLOW_COST_ESTIMATES.smartEnroll;
    return estimate.rates[tier] ?? estimate.payg;
};

export const isUnifiedCreditsBillingVersion = (
    settings?: UnifiedBillingSettingsSnapshot | null
): boolean => settings?.billingVersion === 'v2_unified_credits';

/**
 * True only for accounts that still run on an active legacy plan (e.g. WIWO before migration).
 */
export const hasActiveUnmigratedLegacyPlan = (
    settings: UnifiedBillingSettingsSnapshot | null | undefined,
    activeLegacyPlanCount: number
): boolean => activeLegacyPlanCount > 0 && !isUnifiedCreditsBillingVersion(settings);

/**
 * Project lists never block creation. Legacy quota gauges only for active unmigrated legacy plans;
 * everyone else sees the Unified Credit Balance + Active Plan bar.
 */
export const resolveProjectListBillingMode = (
    settings: UnifiedBillingSettingsSnapshot | null | undefined,
    activeLegacyPlanCount: number
): ProjectListBillingMode =>
    hasActiveUnmigratedLegacyPlan(settings, activeLegacyPlanCount) ? 'legacy_quota' : 'unified_credits';

/**
 * Zero-Face-Storage (HumanID) is active unless the account opted in to $10/GB/mo storage,
 * is inside its 60-day legacy grace window, or still has an active unmigrated legacy SmartEnroll plan.
 * Mirrors backend `checkBiometricStoragePermission`.
 */
export const isZeroFaceStorageActive = (
    settings: UnifiedBillingSettingsSnapshot | null | undefined,
    options: { hasActiveLegacySmartEnrollPlan?: boolean; now?: Date } = {}
): boolean => {
    if (settings?.biometricStorageEnabled === true) return false;
    const now = options.now ?? new Date();
    const grace = settings?.biometricStorageGraceEndsAt;
    if (grace && new Date(grace).getTime() > now.getTime()) return false;
    if (options.hasActiveLegacySmartEnrollPlan && !isUnifiedCreditsBillingVersion(settings)) {
        return false;
    }
    return true;
};

/** USD formatter used by the credit bar (`formatUsd(1234.5)` -> `$1,234.50`, `formatUsd(0.105, 3)` -> `$0.105`). */
export const formatUsd = (value: number, fractionDigits = 2): string => {
    const n = Number.isFinite(Number(value)) ? Number(value) : 0;
    return `$${n.toLocaleString('en-US', {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
    })}`;
};

export type BillingGuardErrorCode =
    | 'INSUFFICIENT_CREDITS'
    | 'BUDGET_EXCEEDED'
    | 'SUBSCRIPTION_REQUIRED';

export interface BillingGuardError {
    code: BillingGuardErrorCode;
    message?: string;
}

/**
 * True when a non-sandbox account has zero or negative Unified Credits balance.
 */
export const hasDepletedUnifiedCredits = (
    credits: number | null | undefined,
    sandboxMode?: boolean | null
): boolean => {
    if (sandboxMode) return false;
    if (credits == null) return false;
    const numeric = Number(credits);
    return Number.isFinite(numeric) && numeric <= 0;
};

/**
 * Extracts structured billing/credit/budget guard errors from HTTP 402/403 API responses.
 */
export const extractBillingGuardError = (err: unknown): BillingGuardError | null => {
    if (!err || typeof err !== 'object') return null;
    const anyErr = err as {
        status?: number;
        error?: { code?: unknown; message?: unknown; error?: unknown };
        message?: unknown;
    };
    const status = Number(anyErr.status);
    const rawCode = `${anyErr.error?.code ?? anyErr.error?.error ?? ''}`.trim();
    const rawMsg = `${anyErr.error?.message ?? anyErr.message ?? ''}`.trim();
    const combined = `${rawCode} ${rawMsg}`.toLowerCase();

    if (
        status !== 402 &&
        status !== 403 &&
        !combined.includes('insufficient_credits') &&
        !combined.includes('budget_exceeded') &&
        !combined.includes('billing_required_to_publish')
    ) {
        return null;
    }

    if (
        combined.includes('insufficient_credits') ||
        combined.includes('insufficient credits') ||
        combined.includes('no_credits') ||
        status === 402
    ) {
        return { code: 'INSUFFICIENT_CREDITS', message: rawMsg || undefined };
    }

    if (
        combined.includes('budget_exceeded') ||
        combined.includes('team_budget_exceeded') ||
        combined.includes('team_feature_budget_exceeded')
    ) {
        return { code: 'BUDGET_EXCEEDED', message: rawMsg || undefined };
    }

    if (
        combined.includes('billing_required_to_publish') ||
        combined.includes('subscription_required') ||
        combined.includes('plan_required') ||
        combined.includes('no_active_plan') ||
        combined.includes('smart_enroll_plan')
    ) {
        return { code: 'SUBSCRIPTION_REQUIRED', message: rawMsg || undefined };
    }

    return null;
};
