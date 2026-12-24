import { describe, expect, it } from 'vitest';
import { buildRowDataForResolution } from './template-match.util';

describe('buildRowDataForResolution', () => {
    const notFound = { step: 1, message: 'Record not found.', code: 'NotFound' };

    it('sends the preview what the PDF gets: sources without a result and the date of the check', () => {
        const data = buildRowDataForResolution({
            inputData: { documentNumber: '1' },
            results: { 2: { matches: 0 } },
            errors: [notFound],
            processedAt: '2026-12-01T10:00:00.000Z',
        });

        expect(data['errors']).toEqual([notFound]);
        expect(data['processedAt']).toBe('2026-12-01T10:00:00.000Z');
    });

    it('adds nothing when every source answered', () => {
        const data = buildRowDataForResolution({ inputData: {}, results: { 1: { ok: true } }, errors: [] });

        expect(data).not.toHaveProperty('errors');
        expect(data).not.toHaveProperty('processedAt');
    });
});
