import { describe, expect, it } from 'vitest';
import { livenessVerdict } from './liveness-verdict.util';

describe('livenessVerdict', () => {
    it('reads 1 as passed and 0 as failed with any minimum', () => {
        for (const min of [0.5, 0.65, 0.98, 65]) {
            expect(livenessVerdict({ livenessScore: 1 }, min)).toBe('passed');
            expect(livenessVerdict({ livenessScore: 0 }, min)).toBe('failed');
        }
    });

    it('reads older records, saved as 0-1 or 0-100', () => {
        expect(livenessVerdict({ livenessScore: 0.96 })).toBe('passed');
        expect(livenessVerdict({ livenessScore: 96 })).toBe('passed');
        expect(livenessVerdict({ livenessScore: 0.41 })).toBe('failed');
        expect(livenessVerdict({ livenessScore: 0.65 }, 0.65)).toBe('failed');
    });

    it('believes a failed status over the number', () => {
        expect(livenessVerdict({ status: 'failed', livenessScore: 0.97 })).toBe('failed');
    });

    it('says nothing when there is no answer', () => {
        expect(livenessVerdict(null)).toBeNull();
        expect(livenessVerdict({ status: 'new' })).toBeNull();
        expect(livenessVerdict({ status: 'new', livenessScore: 0 })).toBeNull();
    });
});
