import { describe, expect, it } from 'vitest';
import type { AppFeatureOption } from '../smart-scan.types';
import { checkGroups, checkName, checkOptions, fieldWords, numberFieldFor, searchChecks, topicOf } from './check-picker.util';

const check = (url: string, name: string, dependencies: AppFeatureOption['dependencies'], more: Partial<AppFeatureOption> = {}): AppFeatureOption => ({
    _id: url,
    code: url.replace(/\W+/g, '_'),
    name,
    url,
    country: 'Mexico',
    baseCategory: 'identity',
    dependencies,
    ...more,
});
const type = (...values: string[]) => ({ field: 'documentType', required: true, enum: values });
const number = { field: 'documentNumber', required: true };

const CHECKS = [
    check('v2/mx/siged/certificado', 'Mexico - Education Certificate (folio)', [{ field: 'folio', required: true }]),
    check('v2/mx/health-worker', 'Mexico - Health Worker License', [number], { baseCategory: 'apiRequest' }),
    check('v2/mx/ine/ocr', 'Mexico - INE OCR', [{ field: 'front', required: true }]),
    check('v2/mx/vehiculo/placa', 'Mexico - Mexico', [{ field: 'plate', required: true }], { baseCategory: 'transit' }),
    check('v2/mx/curp', 'Mexico - Mexican Citizen', [type('CURP'), number]),
    check('v2/mx/ine', 'Mexico - INE Validation', [type('INE'), number]),
    check('v2/mx/politically-exposed-persons', 'Mexico — Politically Exposed Persons (PEP) Screening', [], { baseCategory: 'background_check' }),
    check('v2/mx/company', 'Mexico - Mexican Business Verification', [type('FME'), number], { baseCategory: 'business' }),
];
const INE = { code: 'INE', category: 'government_id', mapKeys: ['curp', 'firstName'] };
const groups = (document = INE) =>
    checkGroups(checkOptions(CHECKS, document), document).map(({ topic, options }) => [topic, options.map((option) => option.feature.url)]);

describe('check picker', () => {
    it('puts the check of the document first, then the one for a number the document has', () => {
        expect(groups()[0]).toEqual(['best', ['v2/mx/ine', 'v2/mx/curp']]);
        expect(groups({ ...INE, mapKeys: [] })[0]).toEqual(['best', ['v2/mx/ine']]);
    });

    it('sorts the others by what they are about and keeps every check once', () => {
        expect(groups().slice(1)).toEqual([
            ['records', ['v2/mx/politically-exposed-persons']],
            ['work', ['v2/mx/health-worker', 'v2/mx/siged/certificado']],
            ['driving', ['v2/mx/vehiculo/placa']],
            ['company', ['v2/mx/company']],
            ['photo', ['v2/mx/ine/ocr']],
        ]);
        expect(groups().flatMap(([, urls]) => urls)).toHaveLength(CHECKS.length);
    });

    it('starts with the companies for the paper of a company', () => {
        expect(groups({ code: 'FME', category: 'business_document', mapKeys: [] })[0]).toEqual(['best', ['v2/mx/company']]);
    });

    it('tells a stay permit from the list of exposed persons, both called PEP', () => {
        expect(topicOf(check('v2/co/foreigner-id/pep', 'PEP', [number]))).toBe('identity');
        expect(topicOf(check('v2/co/pep/candidatos', 'PEP', [number]))).toBe('records');
        expect(topicOf(check('v2/xx/new-thing', 'New', [], { baseCategory: 'solutions' }))).toBe('other');
    });

    it('says what the document does not give', () => {
        const needs = Object.fromEntries(checkOptions(CHECKS, INE).map((option) => [option.feature.url, option.needs]));
        expect(needs['v2/mx/siged/certificado']).toEqual(['folio']);
        expect(needs['v2/mx/ine']).toEqual([]);
        expect(checkOptions(CHECKS, { ...INE, mapKeys: ['folio'] })[0].needs).toEqual([]);
    });

    it('leaves the country out of the name', () => {
        expect(checkName(CHECKS[5])).toBe('INE Validation');
        expect(checkName(CHECKS[3])).toBe('');
        expect(checkName(check('v2/co/copnia', 'COPNIA', []))).toBe('COPNIA');
        expect(checkName(check('v2/mx/x', 'México - Uno - Dos', [], { nameES: 'Mexico - Tres' }), 'es')).toBe('Tres');
    });

    it('finds by words in any order, without accents, and by topic', () => {
        const found = (text: string) => searchChecks(checkOptions(CHECKS, INE), text, (topic) => (topic === 'driving' ? 'Conducción' : topic)).map(({ feature }) => feature.url);
        expect(found('validation ine')).toEqual(['v2/mx/ine']);
        expect(found('conduccion')).toEqual(['v2/mx/vehiculo/placa']);
        expect(found('folio')).toEqual(['v2/mx/siged/certificado']);
        expect(found('zzz')).toEqual([]);
        expect(found(' ')).toHaveLength(CHECKS.length);
    });

    it('writes a field as words', () => {
        expect(fieldWords('expeditionDate')).toBe('Expedition date');
        expect(fieldWords('primer_apellido')).toBe('Primer apellido');
    });

    it('finds the number of a document that has another name for it', () => {
        const ine = [
            { name: 'NOMBRE/NAME', mapKey: 'fullName' },
            { name: 'CLAVE DE ELECTOR', mapKey: 'electorKey' },
            { name: 'CURP', mapKey: 'curp' },
            { name: 'SEXO / SEX', mapKey: 'sex' },
        ];
        const asks = 'Primary INE identifier: CIC (9 digits), OCR (13 digits), or clave de elector (18 characters).';
        expect(numberFieldFor(asks, ine)).toBe('electorKey');
        expect(numberFieldFor('El valor CURP a validar.', ine)).toBe('curp');
        expect(numberFieldFor('Document number to look up.', ine)).toBe('');
        expect(numberFieldFor('Document number (required if not using fullName)', ine)).toBe('');
        expect(numberFieldFor(null, ine)).toBe('');
    });
});
