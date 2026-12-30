import { describe, expect, it } from 'vitest';
import type { AppFeature } from '../smart-batch.service';
import { documentTypesFor, isPastDate, problemWith, sourcesForDocument, takesIssueDate } from './report-rules';

const sources = (...codes: string[]) => codes.map((code) => ({ _id: code, code }) as AppFeature);
const REGISTRY = ['colombia_api_identity_lookup_registraduria', 'colombia_api_identity_lookup_vigencia'];
const CATALOG = sources(...REGISTRY, 'colombia_api_police_rnmc', 'peru_api_identity_ce_foreigner_id');
const LEVEL = sources(
    'colombia_api_identity_lookup',
    'colombia_special_api_police_identity_lookup',
    'colombia_api_criminal_history',
    'colombia_api_contraloria_certificate',
    'colombia_api_judicial_processes',
    'colombia_api_delinquent_debtors',
    'colombia_api_adres',
    'colombia_inpec_lookup',
    'world_api_ofac'
);
const codes = (type: string, issueDate = false) =>
    sourcesForDocument(LEVEL, CATALOG, 'co', 'citizen', { type, issueDate }).map((feature) => feature.code);

describe('the sources that answer for a document, as in reports.verifik.co', () => {
    it('starts at the Registraduría for a citizen ID', () => {
        expect(codes('CC')).toEqual([...REGISTRY, ...LEVEL.slice(1).map((feature) => feature.code)]);
    });

    it('starts at the general lookup for the others, without the sources that would reject them', () => {
        expect(codes('PEP')).toEqual([
            'colombia_api_identity_lookup',
            'colombia_api_criminal_history',
            'colombia_api_contraloria_certificate',
            'colombia_api_adres',
            'world_api_ofac',
        ]);
        expect(codes('NIT')).not.toContain('colombia_special_api_police_identity_lookup');
        expect(codes('NIT')).toContain('colombia_api_judicial_processes');
    });

    it('adds the corrective measures with the issue date', () => {
        expect(codes('CC', true)).toContain('colombia_api_police_rnmc');
        expect(codes('PEP', true)).not.toContain('colombia_api_police_rnmc');
        expect(takesIssueDate('co', 'citizen', LEVEL, 'CC')).toBe(true);
        expect(takesIssueDate('co', 'citizen', LEVEL.slice(0, 1), 'CC')).toBe(false);
    });

    it('looks for a foreigner in Peru where they are registered', () => {
        const level = sources('peru_identity_lookup_v3', 'peru_api_driver_license_lookup', 'peru_api_pep');
        const found = sourcesForDocument(level, CATALOG, 'pe', 'citizen', { type: 'CE', issueDate: false });

        expect(found.map((feature) => feature.code)).toEqual(['peru_api_identity_ce_foreigner_id', 'peru_api_pep']);
    });
});

describe('what is typed', () => {
    it('is checked before anything is paid', () => {
        const plate = (value: string) => problemWith('plate', value, '', 'co', 'vehicle');
        const number = (value: string, type: string, iso = 'co') => problemWith('documentNumber', value, type, iso, 'citizen');

        expect(['JKX482', 'JKX48F', 'JK4821', 'JKX4822'].map(plate)).toEqual([null, null, 'plate', 'plate']);
        expect([number('1000123456', 'CC'), number('12A4567', 'CC'), number('12A4567', 'CE'), number('123', 'CC')]).toEqual([null, 'number', null, 'number']);
        expect([number('41234567', 'DNI', 'pe'), number('4123456', 'DNI', 'pe'), number('00123456', 'CE', 'pe')]).toEqual([null, 'dni', 'residentCard']);
        expect(problemWith('documentNumber', 'x', 'RUN', 'cl', 'citizen')).toBeNull();
    });

    it('accepts only dates that exist and have passed', () => {
        expect(['2015-02-28', '2015-02-31', '2999-01-01', '1800-01-01', '28/02/2015'].map(isPastDate)).toEqual([true, false, false, false, false]);
    });

    it('offers the same documents as the site', () => {
        expect(documentTypesFor('co', 'citizen')).toEqual(['CC', 'CE', 'PPT', 'PEP', 'NIT']);
        expect(documentTypesFor('co', 'vehicle')).toEqual(['CC', 'CE', 'NIT', 'PPT', 'PA']);
        expect(documentTypesFor('cl', 'citizen')).toEqual([]);
    });
});
