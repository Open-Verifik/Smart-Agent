import { describe, expect, it } from 'vitest';
import { failedSourceReason, failedSourcesOf, sourcesToRetry } from './failed-sources.util';

const steps = [
    { sequence: 1, label: 'Vehicle', code: 'vehicle' },
    { sequence: 2, label: 'Fines', code: 'fines' },
    { sequence: 3, label: 'Lists', code: 'lists' },
];
const failed = (...errors: [number, string, string?][]) =>
    failedSourcesOf({ errors: errors.map(([step, code, message = 'x']) => ({ step, code, message })) }, steps);

describe('failed sources of a report', () => {
    it.each([
        ['RequestFailed', 'Http failure response: 504', 'noAnswer'],
        ['NotFound', 'Record not found.', 'noRecord'],
        ['MissingFromEarlierSource', 'Not asked', 'notAsked'],
        ['FORBIDDEN', 'You do not have enough credits', 'noCredits'],
        ['TooManyRequests', 'identity_verification_limit', 'limit'],
    ])('reads %s', (code, message, reason) => {
        expect(failedSourceReason({ code, message })).toBe(reason);
    });

    it('names only the sources with an error, in the order of the report', () => {
        expect(failed([3, 'RequestFailed'], [1, 'RequestFailed']).map(({ label }) => label)).toEqual(['Vehicle', 'Lists']);
        expect(failedSourcesOf(null, steps)).toEqual([]);
    });

    it('never asks again a source that has no record, because that is charged', () => {
        expect(sourcesToRetry(failed([1, 'NotFound'], [2, 'RequestFailed'])).map(({ sequence }) => sequence)).toEqual([2]);
    });

    it('asks again a source the limit without identity verification stopped', () => {
        expect(sourcesToRetry(failed([2, 'TooManyRequests', 'identity_verification_limit']))).toHaveLength(1);
    });

    it('asks a source that depends on another only when the other can answer now', () => {
        expect(sourcesToRetry(failed([1, 'RequestFailed'], [3, 'MissingFromEarlierSource']))).toHaveLength(2);
        expect(sourcesToRetry(failed([3, 'MissingFromEarlierSource']))).toEqual([]);
    });
});
