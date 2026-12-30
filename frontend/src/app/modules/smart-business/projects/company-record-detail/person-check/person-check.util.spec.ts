import { describe, expect, it } from 'vitest';
import { personFacts } from '../company-review/company-proof.util';
import { likeness, moreOnId, personSeals } from './person-check.util';

const read = { documentNumber: '1.020|X9', fullName: 'VALERIA MONTES', placeOfBirth: 'CALI|CALI (VALLE)', sex: 'F' };
const seals = (member: any, { identity = 'ok', lists = 'ok' }: any = {}) => {
    const full = { documentNumber: '1020', fullName: 'Valeria Montes', ...member };

    return Object.fromEntries(personSeals({ identity, lists, member: full, name: full.fullName }, personFacts(full)).map(({ isOk, labelKey }) => [labelKey.split('.').pop(), isOk]));
};

describe('person check', () => {
    it('gives every seal to someone whose ID, face, name and lists are fine', () => {
        expect(seals({ documentValidation: { OCRExtraction: read }, idMatch: { isMismatch: false, name: 'match', number: 'match' } })).toEqual({ document: true, face: true, lists: true, name: true });
    });

    it('says nothing about a name that nobody compared', () => {
        expect(seals({ documentValidation: { OCRExtraction: read } })).toEqual({ document: true, face: true, lists: true });
        expect(seals({}, { identity: 'none', lists: 'none' })).toEqual({ document: false, face: false });
    });

    it('opens only the name when the ID and face passed but the ID says something else', () => {
        const idMatch = { isMismatch: true, name: 'mismatch', number: 'match' };

        expect(seals({ documentValidation: { OCRExtraction: { ...read, fullName: 'JUAN RIVAS' } }, idMatch }, { identity: 'look' })).toEqual({ document: true, face: true, lists: true, name: false });
        expect(seals({}, { identity: 'look' })).toMatchObject({ document: false, face: false });
    });

    it('reads what else the ID says, and the likeness in any scale', () => {
        expect(moreOnId({ documentValidation: { OCRExtraction: read } } as any)).toEqual([{ key: 'birthplace', value: 'CALI' }, { key: 'sex', value: 'F' }]);
        expect([0.954, 95.4, undefined].map((faceCompareScore) => likeness({ faceCompareScore } as any))).toEqual([95, 95, null]);
    });
});
