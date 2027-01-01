import { describe, expect, it } from 'vitest';
import { mrzOnlyOnBackOf, mrzRowsOf, mrzVerdictOf, type MrzValidation } from './mrz-validation.util';

const VALIDATION: MrzValidation = {
    decoded: true,
    verdict: 'confirmed',
    mrz: {
        documentNumber: '100000001',
        fullName: 'RUIZ ANA',
        dateOfBirth: '1990-01-31',
        sex: 'M',
        dateOfExpiry: '2035-12-31',
        nationality: 'MEX',
    },
    compared: [
        { field: 'fullName', front: 'RUIZ ANA', back: 'RUIZ ANA', agrees: true },
        { field: 'dateOfBirth', front: '1990-01-31', back: '1990-01-31', agrees: true },
        { field: 'dateOfExpiry', front: '2034', back: '2035-12-31', agrees: false },
    ],
};

describe('MRZ validation', () => {
    it('shows both sides of what was compared', () => {
        expect(mrzRowsOf(VALIDATION, 'en')).toEqual([
            { key: 'fullName', front: 'RUIZ ANA', back: 'RUIZ ANA', agrees: true },
            { key: 'dateOfBirth', front: 'Jan 31, 1990', back: 'Jan 31, 1990', agrees: true },
            { key: 'dateOfExpiry', front: '2034', back: 'Dec 31, 2035', agrees: false },
        ]);
    });

    it('leaves out nothing the lines say', () => {
        expect(mrzOnlyOnBackOf(VALIDATION, 'en')).toEqual([
            { key: 'sex', value: 'M' },
            { key: 'documentNumber', value: '100000001' },
            { key: 'nationality', value: 'MEX' },
        ]);
    });

    it('takes an unknown or missing verdict as not read', () => {
        expect(mrzVerdictOf(null)).toBeNull();
        expect(mrzVerdictOf({ decoded: false })).toBe('unreadable');
        expect(mrzRowsOf({ decoded: false }, 'en')).toEqual([]);
        expect(mrzOnlyOnBackOf({ mrz: null }, 'en')).toEqual([]);
    });
});
