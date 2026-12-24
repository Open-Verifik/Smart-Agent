/**
 * Per-enrollment cost estimate for a SmartEnroll project flow.
 *
 * Unit rates mirror the backend source of truth
 * (`verifik-backend/Repositories/Credit/helpers/unified-pricing.helper.js`, `GLOBAL_TIER_FEATURE_PRICES`)
 * and the Global AML row of `unified-pricing-matrix.data.ts`. Keep the three in sync.
 */

import { ENROLL_LOOKUP_PRICE } from '../legacy-quota/smart-enroll-usage.util';
import type { UnifiedPlanTier } from '../unified-billing.util';

export type FlowCostItemKey =
    | 'emailOtp'
    | 'phoneOtp'
    | 'documentScan'
    | 'documentLiveness'
    | 'liveness'
    | 'faceMatch'
    | 'identityLookup'
    | 'backgroundCheck'
    | 'amlScreening'
    | 'humanId'
    | 'humanIdSession'
    | 'humanIdActiveUser';

export interface FlowCostItem {
    key: FlowCostItemKey;
    label: string;
    icon: string;
    /** Units charged per enrollment (e.g. number of background sources). */
    quantity: number;
    /** USD per unit on the active tier. `null` when the price depends on the carrier. */
    unitPrice: number | null;
    /** USD for this line (`quantity * unitPrice`); 0 when the price is carrier-dependent. */
    amount: number;
    /** True when the enrollee may skip the step, so the charge does not always apply. */
    optional: boolean;
}

export interface FlowCostEstimate {
    items: FlowCostItem[];
    /** USD per enrollment when every configured step runs. */
    total: number;
    /** USD per enrollment when optional steps are skipped. */
    minimum: number;
    /** Same flow on the top Global Subscription tier, to show what a plan saves. */
    enterpriseTotal: number;
    /** True when a carrier-priced line (SMS / WhatsApp) is not included in the totals. */
    hasCarrierPricedItems: boolean;
    /** True when the flow issues a HumanID, i.e. no face image or template is kept. */
    issuesHumanId: boolean;
}

type TierRates = Record<UnifiedPlanTier, number>;

const rates = (payg: number, basic: number, plus: number, business: number, enterprise: number): TierRates => ({
    payg,
    basic,
    plus,
    business,
    enterprise,
});

const flatRate = (price: number): TierRates => rates(price, price, price, price, price);

/** Sources that cost more than the flat price. */
const BACKGROUND_SOURCE_PRICES: Record<string, number> = {
    colombia_api_sicaac_cases: 0.5,
    colombia_api_sicaac_insolvency: 0.75,
};

/** The backend runs the six main lists plus INPEC and Police when no selection was saved. */
const DEFAULT_BACKGROUND_SOURCES = 8;

/** `local_api` is the older name for INPEC plus Police, used when no Colombian source is chosen by name. */
const LEGACY_LOCAL_SOURCES = 'local_api';

const backgroundSourcesCost = (endpoints: string[] | null | undefined): { quantity: number; amount: number } => {
    if (!endpoints) return { quantity: DEFAULT_BACKGROUND_SOURCES, amount: DEFAULT_BACKGROUND_SOURCES * ENROLL_LOOKUP_PRICE };

    const chosen = [...new Set(endpoints)].filter((code) => code !== LEGACY_LOCAL_SOURCES);
    const usesLegacyLocal =
        endpoints.includes(LEGACY_LOCAL_SOURCES) && !chosen.some((code) => code.startsWith('colombia_'));
    const legacyCount = usesLegacyLocal ? 2 : 0;

    return {
        quantity: chosen.length + legacyCount,
        amount: chosen.reduce(
            (total, code) => total + (BACKGROUND_SOURCE_PRICES[code] ?? ENROLL_LOOKUP_PRICE),
            legacyCount * ENROLL_LOOKUP_PRICE
        ),
    };
};

export const FLOW_COST_RATES: Record<Exclude<FlowCostItemKey, 'phoneOtp'>, TierRates> = {
    emailOtp: rates(0.01, 0.008, 0.006, 0.004, 0.002),
    documentScan: rates(0.07, 0.06, 0.05, 0.04, 0.025),
    documentLiveness: rates(0.24, 0.19, 0.14, 0.09, 0.04),
    liveness: rates(0.1, 0.095, 0.085, 0.075, 0.07),
    faceMatch: rates(0.03, 0.025, 0.02, 0.015, 0.01),
    // Inside a sign-up these two cost the same on every plan.
    identityLookup: flatRate(ENROLL_LOOKUP_PRICE),
    backgroundCheck: flatRate(ENROLL_LOOKUP_PRICE),
    amlScreening: rates(0.12, 0.1, 0.08, 0.06, 0.04),
    humanId: rates(0.08, 0.07, 0.07, 0.07, 0.07),
    humanIdSession: rates(0.1, 0.095, 0.085, 0.075, 0.07),
    humanIdActiveUser: rates(0.2, 0.19, 0.17, 0.15, 0.14),
};

const ITEM_META: Record<FlowCostItemKey, { label: string; icon: string }> = {
    emailOtp: { label: 'Email verification code', icon: 'mail' },
    phoneOtp: { label: 'SMS / WhatsApp verification code', icon: 'sms' },
    documentScan: { label: 'ID document scan', icon: 'badge' },
    documentLiveness: { label: 'Document liveness', icon: 'document_scanner' },
    liveness: { label: 'HumanID liveness', icon: 'face' },
    faceMatch: { label: 'Face match (selfie vs. ID)', icon: 'compare' },
    identityLookup: { label: 'Official identity lookup', icon: 'verified_user' },
    backgroundCheck: { label: 'Background check', icon: 'gavel' },
    amlScreening: { label: 'AML / sanctions screening', icon: 'policy' },
    humanId: { label: 'HumanID issued', icon: 'fingerprint' },
    humanIdSession: { label: 'HumanID session (selfie included)', icon: 'fingerprint' },
    humanIdActiveUser: { label: 'HumanID active user (monthly)', icon: 'fingerprint' },
};

/** Minimal projectFlow shape read by the estimator (matches `PersonalProjectFlow` raw form value). */
export interface FlowCostInput {
    steps?: { document?: string | null; liveness?: string | null; humanAuthn?: string | null } | null;
    signUpForm?: {
        email?: boolean | null;
        emailGateway?: string | null;
        phone?: boolean | null;
        phoneGateway?: string | null;
    } | null;
    documents?: {
        documentLiveness?: boolean | null;
        informationVerification?: boolean | null;
        criminalHistoryVerification?: boolean | null;
        criminalHistoryVerificationEndpoints?: string[] | null;
        screening?: boolean | null;
    } | null;
    humanAuthn?: { enabled?: boolean | null; mode?: string | null; livenessAtCreation?: boolean | null } | null;
}

const round = (value: number): number => Math.round(value * 1000) / 1000;

interface FlowCostLine {
    key: FlowCostItemKey;
    quantity: number;
    optional: boolean;
    /** Set when the units of the line do not all cost the same. */
    amount?: number;
}

const lineAmount = (line: FlowCostLine, tier: UnifiedPlanTier): number =>
    line.key === 'phoneOtp' ? 0 : (line.amount ?? FLOW_COST_RATES[line.key][tier] * line.quantity);

const sumFor = (
    lines: FlowCostLine[],
    tier: UnifiedPlanTier,
    includeOptional: boolean
): number =>
    round(
        lines.reduce((acc, line) => {
            if (line.optional && !includeOptional) return acc;
            return acc + lineAmount(line, tier);
        }, 0)
    );

/**
 * Estimates what one enrollment costs for the configured flow on the given plan tier.
 */
export const estimateFlowCost = (
    flow: FlowCostInput | null | undefined,
    tier: UnifiedPlanTier = 'payg'
): FlowCostEstimate => {
    const lines: FlowCostLine[] = [];
    const add = (key: FlowCostItemKey, optional = false, quantity = 1, amount?: number): void => {
        lines.push({ key, quantity, optional, amount });
    };

    const signUp = flow?.signUpForm;
    if (signUp?.email && signUp.emailGateway && signUp.emailGateway !== 'none') add('emailOtp');
    if (signUp?.phone && signUp.phoneGateway && signUp.phoneGateway !== 'none') add('phoneOtp');

    const documentStep = flow?.steps?.document ?? 'skip';
    const documentOn = documentStep === 'mandatory' || documentStep === 'optional';
    const documentOptional = documentStep === 'optional';
    const documents = flow?.documents;

    if (documentOn) {
        add('documentScan', documentOptional);
        if (documents?.documentLiveness) add('documentLiveness', documentOptional);
        if (documents?.informationVerification) add('identityLookup', documentOptional);
        if (documents?.criminalHistoryVerification) {
            const { quantity, amount } = backgroundSourcesCost(documents.criminalHistoryVerificationEndpoints);
            if (quantity) add('backgroundCheck', documentOptional, quantity, amount);
        }
        if (documents?.screening) add('amlScreening', documentOptional);
    }

    const humanAuthn = flow?.humanAuthn;
    const issuesHumanId = Boolean(humanAuthn?.enabled) || flow?.steps?.humanAuthn === 'mandatory';
    const livenessStep = flow?.steps?.liveness ?? 'skip';
    const livenessOn =
        livenessStep === 'mandatory' ||
        livenessStep === 'optional' ||
        (issuesHumanId && humanAuthn?.livenessAtCreation !== false);
    const livenessOptional = livenessStep === 'optional' && !issuesHumanId;

    if (issuesHumanId && (livenessOn || humanAuthn?.mode === 'active_user')) {
        // One session charge covers the selfie check and the HumanID it creates, also for active-user flows.
        add('humanIdSession');
    } else if (livenessOn) {
        add('liveness', livenessOptional);
    } else if (issuesHumanId) {
        add('humanId');
    }

    if (documentOn && livenessOn) add('faceMatch', documentOptional || livenessOptional);

    const items: FlowCostItem[] = lines.map((line) => {
        const unitPrice = line.key === 'phoneOtp' ? null : FLOW_COST_RATES[line.key][tier];
        return {
            key: line.key,
            label: ITEM_META[line.key].label,
            icon: ITEM_META[line.key].icon,
            quantity: line.quantity,
            unitPrice,
            amount: round(lineAmount(line, tier)),
            optional: line.optional,
        };
    });

    return {
        items,
        total: sumFor(lines, tier, true),
        minimum: sumFor(lines, tier, false),
        enterpriseTotal: sumFor(lines, 'enterprise', true),
        hasCarrierPricedItems: lines.some((line) => line.key === 'phoneOtp'),
        issuesHumanId,
    };
};
