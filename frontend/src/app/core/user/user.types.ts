export interface SmartAgentWeekOneUsd50Promotion {
    kind: 'smart_agent_week1_usd50';
    eligible: boolean;
    consumed: boolean;
    expiresAt: string;
    /** PAYG floor: any first-week purchase at or above this USD amount qualifies. */
    minPurchaseUsd: number;
    /** Matching bonus is capped at this USD amount. */
    maxBonusUsd: number;
}

/** Win-back offer: next recharge or first subscription payment grants multiplied credits. */
export interface BringBackOffer {
    kind: 'bring_back';
    tier: 'double' | 'triple';
    multiplier: 2 | 3;
    eligible: boolean;
    expiresAt: string;
    proposedAt?: string;
}

/** Welcome and quest credits not yet in the balance. A paid purchase or paid plan releases them all; an approved verification, only the welcome ones. */
export interface PendingWelcomeCredits {
    amount: number;
    lockedUntilApproval: boolean;
    lockedUntilPurchase?: boolean;
    spendableFreeAmount?: number;
    message?: string;
}

import {
    CustomRoleSummary,
    PermissionMap,
    StaffAccessPolicy,
    StaffTeamSummary,
    StaffTemporaryGrant,
} from 'app/core/permissions/staff-permission.types';

export interface ClientSettingsSnapshot {
    _id?: string;
    sandboxMode?: boolean;
    overrideConditions?: OverrideConditionsSnapshot;
    staffAccessPolicy?: StaffAccessPolicy;
}

export interface OverrideConditionsSnapshot {
    requiresSmartEnrollSubscription?: boolean;
    requiresSmartAccessSubscription?: boolean;
    requiresHumanAuthnSubscription?: boolean;
    staffSeatLimit?: number | null;
}

export interface User {
    id?: string;
    _id?: string;
    name?: string;
    email?: string;
    avatar?: string;
    role?: string;
    canonicalRole?: string;
    isStaff?: boolean;
    staff?: string;
    permissions?: PermissionMap | null;
    customRole?: CustomRoleSummary | null;
    team?: StaffTeamSummary | null;
    useCustomPermissions?: boolean;
    temporaryGrants?: StaffTemporaryGrant[];
    pendingAccessRequestsCount?: number;
    credits?: number;
    createdAt?: string;
    /** When the account was opened; for staff, `createdAt` is their own. */
    clientCreatedAt?: string;
    language?: string;
    clientSubscriptionPlan?: {
        _id?: string;
        active?: boolean;
        status?: string;
        code?: string;
        name?: string;
        subscriptionPlan?: {
            _id?: string;
            code?: string;
            name?: string;
        } | null;
    } | null;
    clientSettings?: ClientSettingsSnapshot;
    promotion?: SmartAgentWeekOneUsd50Promotion;
    /** Active bring-back win-back offer from session (proposed, not expired). */
    bringBackOffer?: BringBackOffer;
    /** Promo credits reserved at signup / tasks; spendable after purchase or a paid plan. */
    pendingWelcomeCredits?: PendingWelcomeCredits;
    /** Present on session user from Client Settings (see backend authentication.module). */
    settings?: ClientSettingsSnapshot;
    /** When false, recharge / verification gating may apply (see Client model). */
    canRecharge?: boolean;
    /** Latest client approval request status from session API. */
    approvalRequestStatus?: 'requested' | 'approved' | 'rejected';
}
