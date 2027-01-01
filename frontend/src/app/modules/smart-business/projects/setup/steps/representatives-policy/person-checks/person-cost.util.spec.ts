import { describe, expect, it } from 'vitest';
import { personCosts, sumCredits } from './person-cost.util';

const all = { documentLiveness: true, requireDocumentScan: true, requireLiveness: true };
const checks = (policy: Parameters<typeof personCosts>[0]) => personCosts(policy, 'payg').map(({ check }) => check);

describe('what the checks of one person cost', () => {
    it('adds the fake ID check only when it is on', () => {
        expect(sumCredits(personCosts({ ...all, documentLiveness: false }, 'payg'))).toBe(0.2);
        expect(sumCredits(personCosts(all, 'payg'))).toBe(0.44);
        expect(sumCredits(personCosts(all, 'payg'), 3)).toBe(1.32);
    });

    it('uses the prices of the plan', () => {
        expect(sumCredits(personCosts(all, 'enterprise'))).toBe(0.145);
    });

    it('leaves out what needs an ID when no ID is asked for', () => {
        expect(checks({ ...all, requireDocumentScan: false })).toEqual(['face']);
        expect(checks({ ...all, requireLiveness: false })).toEqual(['scan', 'fakes']);
    });
});
