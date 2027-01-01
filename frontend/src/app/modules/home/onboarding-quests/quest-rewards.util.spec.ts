import { describe, expect, it } from 'vitest';
import { getRewardState } from './quest-rewards.util';

describe('getRewardState', () => {
    it('stays locked until a paid purchase or plan', () => {
        expect(getRewardState({ pending: true, needsPurchase: true }, 23)).toBe('locked');
        expect(getRewardState({ pending: false, needsPurchase: true }, 0)).toBe('locked');
    });

    it('is under review when a customer who paid still has pending rewards', () => {
        expect(getRewardState({ pending: true, needsPurchase: false }, 3)).toBe('review');
    });

    it('is in the balance when nothing earned is pending', () => {
        expect(getRewardState({ pending: false, needsPurchase: false }, 3)).toBe('inBalance');
        // The plan that released them has ended.
        expect(getRewardState({ pending: false, needsPurchase: true }, 3)).toBe('inBalance');
    });

    it('does not claim that the rewards were added when the server does not say', () => {
        expect(getRewardState(undefined, 3)).toBe('locked');
    });
});
