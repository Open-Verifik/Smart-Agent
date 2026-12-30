import { FLOW_COST_RATES } from 'app/modules/smart-enroll/projects/setup/flow-cost.util';
import type { UnifiedPlanTier } from 'app/modules/smart-enroll/projects/unified-billing.util';

export type PersonCheck = 'scan' | 'fakes' | 'face' | 'match';

export interface PersonCheckCost {
    amount: number;
    check: PersonCheck;
}

export interface PersonPolicy {
    documentLiveness?: boolean | null;
    requireDocumentScan?: boolean | null;
    requireLiveness?: boolean | null;
}

/** The server charges the owners of a company with the same prices as a SmartEnroll sign-up. */
export const personPrices = (tier: UnifiedPlanTier): Record<PersonCheck, number> => ({
    face: FLOW_COST_RATES.liveness[tier],
    fakes: FLOW_COST_RATES.documentLiveness[tier],
    match: FLOW_COST_RATES.faceMatch[tier],
    scan: FLOW_COST_RATES.documentScan[tier],
});

/** The paid checks of one person who passes each on the first try. The face is only compared when there is an ID to compare it with. */
export const personCosts = ({ documentLiveness, requireDocumentScan, requireLiveness }: PersonPolicy, tier: UnifiedPlanTier): PersonCheckCost[] => {
    const prices = personPrices(tier);
    const runs: Record<PersonCheck, boolean> = {
        scan: Boolean(requireDocumentScan),
        fakes: Boolean(requireDocumentScan && documentLiveness),
        face: Boolean(requireLiveness),
        match: Boolean(requireDocumentScan && requireLiveness),
    };

    return (Object.keys(runs) as PersonCheck[]).filter((check) => runs[check]).map((check) => ({ amount: prices[check], check }));
};

/** Some plans have prices of half a cent. */
export const sumCredits = (costs: PersonCheckCost[], people = 1): number =>
    Math.round(costs.reduce((total, { amount }) => total + amount, 0) * people * 1000) / 1000;
