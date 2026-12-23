import { describe, expect, it } from 'vitest';
import { formatCreditsAmount, parseCreditUsage } from './human-id-result.util';

describe('parseCreditUsage', () => {
    it('keeps charged=false even when a historical credit row has a non-zero amount', () => {
        const usage = parseCreditUsage({
            charged: false,
            creditsCharged: 0.4,
            featureCode: 'human-id-active-user',
            credits: { amount: -0.4, code: 'zelf-proof-liveness-active-user' },
        });

        expect(usage).toEqual({
            credits: { amount: -0.4, code: 'zelf-proof-liveness-active-user' },
            charged: false,
            creditsCharged: 0,
            featureCode: 'human-id-active-user',
        });
    });

    it('keeps charged=false when backend returns creditsCharged=null with historical credits', () => {
        const usage = parseCreditUsage({
            charged: false,
            creditsCharged: null,
            featureCode: 'human-id-active-user',
            credits: { amount: -0.4, code: 'zelf-proof-liveness-active-user' },
        });

        expect(usage?.charged).toBe(false);
        expect(usage?.creditsCharged).toBe(0);
        expect(usage?.featureCode).toBe('human-id-active-user');
    });

    it('returns the charged amount when charged=true', () => {
        const usage = parseCreditUsage({
            charged: true,
            creditsCharged: 0.2,
            featureCode: 'human-id-active-user',
            credits: { amount: -0.2, code: 'human-id-active-user' },
        });

        expect(usage?.charged).toBe(true);
        expect(usage?.creditsCharged).toBe(0.2);
        expect(formatCreditsAmount(usage!.creditsCharged!)).toBe('0.2');
    });

    it('infers charged=true for legacy envelopes that omit the charged boolean', () => {
        const usage = parseCreditUsage({
            credits: { amount: -0.08, code: 'human-ids' },
        });

        expect(usage?.charged).toBe(true);
        expect(usage?.creditsCharged).toBe(0.08);
        expect(usage?.featureCode).toBe('human-ids');
    });

    it('returns null when nothing billable is present', () => {
        expect(parseCreditUsage(null)).toBeNull();
        expect(parseCreditUsage({ data: { ok: true } })).toBeNull();
        expect(parseCreditUsage({ charged: false, credits: null, creditsCharged: null })).toBeNull();
    });
});
