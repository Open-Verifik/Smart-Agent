import { describe, expect, it } from 'vitest';
import { allowedQueryFields, pickBestQueryMode, queryModesForFeature } from './query-modes.util';

const fbi = {
    dependencies: [
        { field: 'fullName', required: false, dependencyGroup: '2', description: 'Full name' },
        {
            field: 'documentType',
            required: false,
            dependencyGroup: '1',
            enum: ['CC', 'CE'],
        },
        { field: 'documentNumber', required: false, dependencyGroup: '1' },
        {
            field: 'dateOfBirth',
            required: false,
            dependencyGroup: '1',
            requiredWhen: { field: 'documentType', in: ['CCPA', 'CI'] },
        },
        {
            field: 'expirationDate',
            required: false,
            dependencyGroup: '1',
            requiredWhen: { field: 'documentType', in: ['CE', 'PPT'] },
        },
        { field: 'force', required: false, dependencyGroup: '1' },
    ],
};

describe('queryModesForFeature', () => {
    it('orders name as option A and document as option B', () => {
        const modes = queryModesForFeature(fbi);
        expect(modes.map((mode) => mode.letter)).toEqual(['A', 'B']);
        expect(modes[0].id).toBe('2');
        expect(modes[0].fields.map((field) => field.field)).toEqual(['fullName']);
        expect(modes[1].fields.map((field) => field.field)).toEqual([
            'documentType',
            'documentNumber',
            'dateOfBirth',
            'expirationDate',
        ]);
        expect(modes[1].fields.find((field) => field.field === 'dateOfBirth')?.requiredWhen?.values).toEqual(['CCPA', 'CI']);
    });

    it('returns no options when the endpoint has a single way to query', () => {
        expect(
            queryModesForFeature({
                dependencies: [
                    { field: 'documentType', required: true, dependencyGroup: '1' },
                    { field: 'documentNumber', required: true, dependencyGroup: '1' },
                ],
            })
        ).toEqual([]);
        expect(queryModesForFeature({ dependencies: [{ field: 'plate', required: true }] })).toEqual([]);
    });

    it('limits the request to the selected option', () => {
        expect([...(allowedQueryFields(fbi, '2') ?? [])]).toEqual(['fullName']);
        expect(allowedQueryFields(fbi, '1')?.has('documentNumber')).toBe(true);
        expect(allowedQueryFields({ dependencies: [{ field: 'plate', required: true }] }, '1')).toBeNull();
    });

    it('marks grouped fields inGroup=true and orders primary group fields ahead of ungrouped shared modifiers', () => {
        const adverseMedia = {
            dependencies: [
                { field: 'country', required: false },
                { field: 'lang', required: false },
                { field: 'fullName', required: false, dependencyGroup: '2' },
                { field: 'documentType', required: false, dependencyGroup: '1', enum: ['CC', 'CE'] },
                { field: 'documentNumber', required: false, dependencyGroup: '1' },
            ],
        };
        const modes = queryModesForFeature(adverseMedia);
        expect(modes).toHaveLength(2);
        expect(modes[0].fields.map((f) => [f.field, f.inGroup])).toEqual([
            ['fullName', true],
            ['country', false],
            ['lang', false],
        ]);
        expect(modes[1].fields.map((f) => [f.field, f.inGroup])).toEqual([
            ['documentType', true],
            ['documentNumber', true],
            ['country', false],
            ['lang', false],
        ]);
    });

    it('pickBestQueryMode prefers Option B (documentType + documentNumber) when sibling endpoints already require those fields', () => {
        const adverseMedia = {
            dependencies: [
                { field: 'country', required: false },
                { field: 'lang', required: false },
                { field: 'fullName', required: false, dependencyGroup: '2' },
                { field: 'documentType', required: false, dependencyGroup: '1', enum: ['CC', 'CE', 'NIT', 'PPT'] },
                { field: 'documentNumber', required: false, dependencyGroup: '1' },
            ],
        };
        const modes = queryModesForFeature(adverseMedia);

        // No sibling context → falls back to modes[0] (Option A: fullName)
        expect(pickBestQueryMode(modes, { availableFields: new Set() })?.id).toBe('2');

        // Sibling already asks for documentType (CC) + documentNumber → picks Option B (0 added fields)
        expect(
            pickBestQueryMode(modes, {
                availableFields: new Set(['documentType', 'documentNumber']),
                fieldEnums: { documentType: ['CC'] },
            })?.id
        ).toBe('1');

        // Sibling asks for documentType with disjoint enum (PASSPORT only) → falls back to Option A
        expect(
            pickBestQueryMode(modes, {
                availableFields: new Set(['documentType', 'documentNumber']),
                fieldEnums: { documentType: ['PASSPORT'] },
            })?.id
        ).toBe('2');

        // Sibling already asks for fullName → keeps Option A (0 added fields)
        expect(
            pickBestQueryMode(modes, {
                availableFields: new Set(['fullName']),
            })?.id
        ).toBe('2');
    });
});
