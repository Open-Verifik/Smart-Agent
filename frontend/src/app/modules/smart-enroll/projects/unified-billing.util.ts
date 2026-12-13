/**
 * Unified Credits billing helpers shared by the SmartEnroll, SmartAccess, HumanID and
 * SmartBusiness project lists (UX-2) plus the Collections / People zero-storage banner (UX-5).
 *
 * Rules:
 * - Every account can create projects right away and pay per flow from Unified Credits
 *   (Sandbox Mode is always $0.00). There is no per-product subscription wall anymore.
 * - Legacy quota gauges are shown ONLY when the account still has an active, unmigrated
 *   legacy per-product plan (billingVersion !== 'v2_unified_credits' and an active plan row).
 */

export type UnifiedBillingProduct = 'smartEnroll' | 'smartAccess' | 'humanId' | 'smartBusiness';

export type ProjectListBillingMode = 'legacy_quota' | 'unified_credits';

export interface UnifiedBillingSettingsSnapshot {
    billingVersion?: 'v1_legacy' | 'v2_unified_credits' | string | null;
    biometricStorageEnabled?: boolean | null;
    biometricStorageGraceEndsAt?: string | Date | null;
    sandboxMode?: boolean | null;
}

export interface UnifiedFlowCostEstimate {
    /** Short flow name shown in the chip. */
    flowLabel: string;
    /** Pay-as-you-go price per flow / unit (USD). */
    payg: number;
    /** Lowest per-flow price on the top Global Subscription tier (USD). */
    from: number;
    /** Unit suffix (e.g. "flow", "MAU", "check"). */
    unit: string;
    /** Extra one-liner (e.g. free MAU allowance). */
    note?: string;
    /** `/subscription-plans?focus=` value for the pricing matrix tab. */
    pricingFocus: string;
}

/** Mirrors `unified-pricing-matrix.data.ts` (PAYG → SmartEnterprise). */
export const UNIFIED_FLOW_COST_ESTIMATES: Record<UnifiedBillingProduct, UnifiedFlowCostEstimate> = {
    smartEnroll: {
        flowLabel: 'Core KYC flow (Scan Agent + HumanID Liveness + Face 1:1)',
        payg: 0.2,
        from: 0.105,
        unit: 'flow',
        pricingFocus: 'smart-enroll',
    },
    smartAccess: {
        flowLabel: 'Passkey / OIDC / Magic Link login',
        payg: 0.02,
        from: 0.005,
        unit: 'MAU beyond free tier',
        note: '500–10,000 free MAU/mo by plan · waived for HumanID Active Users',
        pricingFocus: 'smart-access',
    },
    humanId: {
        flowLabel: 'HumanID check',
        payg: 0.08,
        from: 0.07,
        unit: 'check',
        pricingFocus: 'human-id',
    },
    smartBusiness: {
        flowLabel: 'KYB official registry lookup',
        payg: 0.3,
        from: 0.1,
        unit: 'lookup',
        pricingFocus: 'smart-business',
    },
};

export const isUnifiedCreditsBillingVersion = (
    settings?: UnifiedBillingSettingsSnapshot | null
): boolean => settings?.billingVersion === 'v2_unified_credits';

/**
 * True only for accounts that still run on an active legacy per-product plan (e.g. WIWO before migration).
 */
export const hasActiveUnmigratedLegacyPlan = (
    settings: UnifiedBillingSettingsSnapshot | null | undefined,
    activeLegacyPlanCount: number
): boolean => activeLegacyPlanCount > 0 && !isUnifiedCreditsBillingVersion(settings);

/**
 * Project lists never block creation. Legacy quota gauges only for active unmigrated legacy plans;
 * everyone else sees the Unified Credit Balance + Estimated Cost per Flow chip.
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

/** USD formatter used by the credit chip (`formatUsd(1234.5)` → `$1,234.50`, `formatUsd(0.105, 3)` → `$0.105`). */
export const formatUsd = (value: number, fractionDigits = 2): string => {
    const n = Number.isFinite(Number(value)) ? Number(value) : 0;
    return `$${n.toLocaleString('en-US', {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
    })}`;
};
