import { describe, expect, it } from 'vitest';
import { UNIFIED_FLOW_COST_ESTIMATES } from '../unified-billing.util';
import { estimateFlowCost, type FlowCostInput } from './flow-cost.util';

const coreKyc: FlowCostInput = {
    steps: { document: 'mandatory', liveness: 'mandatory' },
    signUpForm: { email: false, emailGateway: 'none', phone: false, phoneGateway: 'none' },
    documents: {},
};

describe('estimateFlowCost', () => {
    it('prices the core KYC flow at the published pay-as-you-go and enterprise rates', () => {
        const estimate = estimateFlowCost(coreKyc, 'payg');
        expect(estimate.items.map((item) => item.key)).toEqual(['documentScan', 'liveness', 'faceMatch']);
        expect(estimate.total).toBe(UNIFIED_FLOW_COST_ESTIMATES.smartEnroll.payg);
        expect(estimate.minimum).toBe(estimate.total);
        expect(estimate.enterpriseTotal).toBe(UNIFIED_FLOW_COST_ESTIMATES.smartEnroll.from);
    });

    it('charges 10 cents for a HumanID biometric-only flow with liveness', () => {
        const estimate = estimateFlowCost(
            {
                steps: { document: 'skip', liveness: 'mandatory', humanAuthn: 'mandatory' },
                humanAuthn: { enabled: true, mode: 'standard', livenessAtCreation: true },
            },
            'payg'
        );
        expect(estimate.items.map((item) => item.key)).toEqual(['humanIdSession']);
        expect(estimate.total).toBe(0.1);
        expect(estimate.issuesHumanId).toBe(true);
    });

    it('uses the static HumanID price when liveness is off, and the session price for active users', () => {
        const noLiveness = estimateFlowCost(
            { steps: { document: 'skip', liveness: 'skip' }, humanAuthn: { enabled: true, livenessAtCreation: false } },
            'payg'
        );
        expect(noLiveness.total).toBe(0.08);

        const activeUser = estimateFlowCost(
            { steps: { document: 'skip', liveness: 'mandatory' }, humanAuthn: { enabled: true, mode: 'active_user' } },
            'plus'
        );
        expect(activeUser.items.map((item) => item.key)).toEqual(['humanIdSession']);
        expect(activeUser.total).toBe(0.085);
    });

    it('adds every enabled document add-on and counts each background source', () => {
        const estimate = estimateFlowCost(
            {
                ...coreKyc,
                signUpForm: { email: true, emailGateway: 'mailgun', phone: true, phoneGateway: 'sms' },
                documents: {
                    documentLiveness: true,
                    informationVerification: true,
                    criminalHistoryVerification: true,
                    criminalHistoryVerificationEndpoints: ['a', 'b'],
                },
            },
            'payg'
        );
        // 0.01 + 0.07 + 0.24 + 0.05 + 2 * 0.05 + 0.10 + 0.03
        expect(estimate.total).toBe(0.6);
        expect(estimate.hasCarrierPricedItems).toBe(true);
        expect(estimate.items.find((item) => item.key === 'phoneOtp')?.unitPrice).toBeNull();
        expect(estimate.items.find((item) => item.key === 'backgroundCheck')?.amount).toBe(0.1);
    });

    it('adds nothing for the Database screening switch itself, only for the checks chosen under it', () => {
        const documents = { screening: true, informationVerification: false, criminalHistoryVerification: false };
        const extras = (chosen: Partial<typeof documents>) =>
            estimateFlowCost({ ...coreKyc, documents: { ...documents, ...chosen } }, 'plus').items.slice(1, -2);

        expect(extras({})).toEqual([]);
        expect(extras({ informationVerification: true }).map(({ key, amount }) => [key, amount])).toEqual([['identityLookup', 0.05]]);
        expect(extras({ criminalHistoryVerification: true }).map(({ key }) => key)).toEqual(['backgroundCheck']);
    });

    it('follows the background sources that were chosen', () => {
        const cost = (endpoints?: string[]) =>
            estimateFlowCost({
                ...coreKyc,
                documents: { criminalHistoryVerification: true, criminalHistoryVerificationEndpoints: endpoints },
            }).items.find((item) => item.key === 'backgroundCheck');
        const lists = ['interpol', 'fbi', 'dea', 'europol', 'ofac', 'onu'].map((name) => `world_api_${name}`);

        expect(cost([...lists, 'colombia_api_inpec', 'colombia_special_api_police_identity_lookup'])?.amount).toBe(0.4);
        expect(cost([...lists, 'local_api'])?.amount).toBe(0.4);
        expect(cost(['colombia_api_inpec', 'world_api_ofac'])?.amount).toBe(0.1);
        expect(cost(['world_api_ofac', 'colombia_api_sicaac_insolvency'])?.amount).toBe(0.8);
        expect(cost([])).toBeUndefined();
        expect(cost(undefined)?.quantity).toBe(8);
    });

    it('reports a lower minimum when the document step is optional', () => {
        const estimate = estimateFlowCost({ ...coreKyc, steps: { document: 'optional', liveness: 'mandatory' } }, 'payg');
        expect(estimate.total).toBe(0.2);
        expect(estimate.minimum).toBe(0.1);
    });

    it('returns an empty estimate for a missing or fully skipped flow', () => {
        expect(estimateFlowCost(null).total).toBe(0);
        expect(estimateFlowCost({ steps: { document: 'skip', liveness: 'skip' } }).items).toEqual([]);
    });
});
