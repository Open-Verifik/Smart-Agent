/**
 * ZelfCheck dashboard types.
 *
 * These mirror the native backend slice
 * (`Repositories/ZelfCheck/` in verifik-backend, branch
 * `feature/zelfcheck-native-port`): every protected dashboard call
 * returns the standard Verifik `{ data }` envelope and is scoped to the
 * calling client by the platform JWT — no site secret is ever sent from
 * this module.
 */
export type ZelfCheckPlan = 'free' | 'growth' | 'scale';

export type ZelfCheckBillingStatus = 'none' | 'active' | 'past_due' | 'canceled';

export interface ZelfCheckSite {
    siteId: string;
    siteKey: string;
    name: string;
    domains: string[];
    plan: ZelfCheckPlan;
    billingStatus: ZelfCheckBillingStatus;
    stripeCustomerId: string | null;
    stripeSubscriptionId: string | null;
    createdAt: string;
}

export interface ZelfCheckUsage {
    verificationsThisPeriod: number;
    included: number;
    overage: number;
    /** Null on the Free plan (no overage price). */
    overageUsdPerVerification: number | null;
    overageAmountUsd: number;
}

export interface ZelfCheckVerification {
    timestamp: string;
    action: string;
    /** HMAC nullifier for the verification; shown truncated, never a person. */
    nullifier: string;
}

export interface ZelfCheckDashboard {
    site: ZelfCheckSite;
    usage: ZelfCheckUsage;
    recentVerifications: ZelfCheckVerification[];
}

export interface ZelfCheckUsageResponse extends ZelfCheckUsage {
    plan: ZelfCheckPlan;
    billingStatus: ZelfCheckBillingStatus;
}

export interface ZelfCheckCreateSitePayload {
    name: string;
    domains: string[];
    plan: ZelfCheckPlan;
}
