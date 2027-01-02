import { readFileSync } from 'fs';
import { join } from 'path';
import { describe, expect, it } from 'vitest';
import type { AppFeature, BatchConfiguration, SmartBatch } from '../smart-batch.service';
import type { SmartReportTemplate } from '../smart-report.service';
import {
    cleanValue,
    countriesFor,
    documentName,
    fieldsFor,
    flowForLevel,
    formatPrice,
    latestReport,
    levelForDocument,
    levelsFor,
    matchingLookup,
    nameFromResults,
    plainDesign,
    renameSubject,
    reportLink,
    runName,
    SAVED_WORDS,
    slashDate,
    sourcesFor,
    stopReason,
} from './reports-start.util';

type Dependency = { field: string; required?: boolean; enum?: string[]; dependencyGroup?: string };

const source = (code: string, country: string, dependencies: Dependency[], extra: object = {}): AppFeature =>
    ({
        _id: `id-${code}`,
        code,
        name: code,
        country,
        method: 'GET',
        url: `/v2/${code}`,
        group: 'apiRequest',
        baseCategory: 'background_check',
        price: 0.3,
        smartCheckPrice: 0.3,
        dependencies,
        ...extra,
    }) as unknown as AppFeature;

const document = (...types: string[]): Dependency[] => [
    { field: 'documentType', required: true, enum: types },
    { field: 'documentNumber', required: true },
];
const nameOrDocument: Dependency[] = [
    { field: 'fullName', required: false },
    { field: 'documentType', required: false },
    { field: 'documentNumber', required: false },
];

const CATALOG: AppFeature[] = [
    source('colombia_api_identity_lookup', 'Colombia', document('CC', 'CE', 'NIT'), { baseCategory: 'identity' }),
    source('colombia_special_api_police_identity_lookup', 'Colombia', document('CC', 'PA')),
    source('colombia_api_delinquent_debtors', 'Colombia', document('CC', 'NIT')),
    source('colombia_api_identity_lookup_registraduria', 'Colombia', document('CC'), { baseCategory: 'identity' }),
    source('colombia_api_identity_lookup_vigencia', 'Colombia', [{ field: 'documentNumber', required: true }], { price: 0.1, smartCheckPrice: 0.1 }),
    source('colombia_api_police_rnmc', 'Colombia', [...document('CC', 'CE'), { field: 'date', required: true }]),
    source('colombia_inpec_lookup', 'Colombia', [...document('CC'), { field: 'firstSurname', required: true }]),
    source('colombia_api_adverse_media', 'Colombia', [{ field: 'fullName', required: true }]),
    source('chile_api_identity_lookup', 'Chile', document('RUN'), { baseCategory: 'identity', name: 'Chile citizen' }),
    source('chile_api_criminal_run', 'Chile', document('RUN', 'RUT'), { name: 'Chile citizen background' }),
    source('chile_api_criminal_passport', 'Chile', document('PASSPORT'), { name: 'Chile citizen passport' }),
    source('chile_api_citizen_license', 'Chile', [{ field: 'licenseCode', required: true }], { name: 'Chile citizen license' }),
    source('world_api_ofac', 'world', nameOrDocument),
    source('world_api_eu_fsf', 'world', nameOrDocument),
    source('world_api_ofsi', 'world', nameOrDocument),
];

const levels = (iso: string) => levelsFor(sourcesFor(CATALOG, iso, 'citizen'), iso, 'citizen');

describe('levels of a report', () => {
    it('leaves out a level that adds nothing, and grows from one to the next', () => {
        const sizes = levels('co').map((level) => level.features.length);

        expect(sizes.length).toBeGreaterThan(1);
        expect(sizes).toEqual([...new Set(sizes)].sort((left, right) => left - right));
    });

    it('asks for the document alone, also with sanctions lists in the level', () => {
        const full = levels('co').at(-1)!;
        const fields = fieldsFor(full, flowForLevel(full), 'co', 'citizen');

        expect(full.features.map((feature) => feature.code)).toContain('world_api_ofac');
        expect(fields.filter((field) => field.required).map((field) => field.key)).toEqual(['documentType', 'documentNumber']);
        expect(fields.filter((field) => !field.required).map((field) => field.key)).toEqual(['date']);
    });

    it('offers the document types of reports.verifik.co, and elsewhere those of the registry', () => {
        const types = (iso: string) => {
            const full = levels(iso).at(-1)!;
            return fieldsFor(full, flowForLevel(full), iso, 'citizen').find((field) => field.key === 'documentType')?.options;
        };

        expect(types('co')).toEqual(['CC', 'CE', 'PPT', 'PEP', 'NIT']);
        expect(types('cl')).toEqual(['RUN']);
    });

    it('has the sources, price and contents that fit the document', () => {
        const full = levels('co').at(-1)!;
        const typed = (type: string, issueDate = false) =>
            levelForDocument(full, sourcesFor(CATALOG, 'co', 'citizen'), 'co', 'citizen', { type, issueDate });
        const items = (type: string, issueDate = false) => typed(type, issueDate).items.map((item) => item.id);

        expect(typed('CC').features[0].code).toBe('colombia_api_identity_lookup_registraduria');
        expect(typed('CC').price).toBeCloseTo(0.3 * 6 + 0.1);
        expect(typed('CC', true).price - typed('CC').price).toBeCloseTo(0.3);
        expect(items('CC')).toEqual(['identity_core', 'police_records', 'financial_risk', 'compliance_local', 'global_watchlists']);
        expect(items('CC', true)).toContain('corrective_measures');
        expect(items('PEP')).toEqual(['identity_core', 'news', 'global_watchlists']);
    });

    it('stops at the registry only where the report is ours', () => {
        const [colombia, chile] = ['co', 'cl'].map((iso) => flowForLevel(levels(iso).at(-1)!));

        expect(colombia.primary).toBe('id-colombia_api_identity_lookup');
        expect(chile.primary).toBeUndefined();
    });

    it('says why nothing else was asked', () => {
        expect(stopReason('vehicle', { code: 'NotFound', message: 'Record not found.' })).toBe('vehicle');
        expect(stopReason('vehicle', { code: 'Conflict', message: 'current_owners_dont_match' })).toBe('owner');
        expect(stopReason('citizen', { code: 'MissingParameter', message: 'documentNumber maximum length: 10' })).toBe('details');
        expect(stopReason('citizen', { code: 'RequestFailed', message: 'Http failure: 503' })).toBe('source');
        expect(stopReason('citizen', { code: 'TooManyRequests', message: 'identity_verification_limit' })).toBe('limit');
        expect(stopReason('citizen', { code: 'Forbidden', message: 'identity_verification_required' })).toBe('verify');
    });

    it('drops the sources that need another document or other data than the page asks for', () => {
        const codes = levels('cl').flatMap((level) => level.features.map((feature) => feature.code));

        expect(codes).toContain('chile_api_criminal_run');
        expect(codes).not.toContain('chile_api_criminal_passport');
        expect(codes).not.toContain('chile_api_citizen_license');
    });

    it('lists the countries with sources of their own', () => {
        expect(countriesFor(CATALOG, 'citizen').map((country) => country.iso)).toEqual(['cl', 'co']);
        expect(countriesFor(CATALOG, 'vehicle')).toEqual([]);
    });
});

describe('what is typed and shown', () => {
    it('sends numbers without the dots they are printed with', () => {
        expect(cleanValue('plate', ' jkx-482 ', 'co')).toBe('JKX482');
        expect(cleanValue('documentNumber', '1.000.123.456', 'co')).toBe('1000123456');
        expect(cleanValue('documentNumber', '900.123.456-7', 'co')).toBe('900123456');
        expect(cleanValue('documentNumber', '12.345.678-9', 'cl')).toBe('12.345.678-9');
        expect(cleanValue('fullName', ' Andrea   Ruiz ', 'co')).toBe('Andrea Ruiz');
        expect(slashDate('2015-02-28')).toBe('28/02/2015');
    });

    it('never rounds a price away', () => {
        expect([4.1, 10, 0.125, 0.3].map(formatPrice)).toEqual(['$4.10', '$10.00', '$0.125', '$0.30']);
    });

    it('writes the name printed on the document', () => {
        expect(['DNIHN', 'RUCEC', 'CURP'].map(documentName)).toEqual(['DNI', 'RUC', 'CURP']);
    });

    it("finds the person's or company's name in the first source", () => {
        expect(nameFromResults('citizen', { 1: { data: { fullName: 'ANDREA RUÍZ  O’NEIL' } } })).toBe('Andrea Ruíz O’neil');
        expect(nameFromResults('company', { 1: { fullName: 'JUAN PÉREZ', nombreRazon: 'ACME S.A.S.' } })).toBe('ACME S.A.S.');
        expect(nameFromResults('company', { 1: { fullName: 'JUAN PÉREZ' } })).toBe('');
        expect(nameFromResults('vehicle', { 1: { fullName: 'JUAN PÉREZ' } })).toBe('');
        expect(nameFromResults('citizen', undefined)).toBe('');
    });
});

describe('latest reports', () => {
    const batch = (extra: Partial<SmartBatch>): SmartBatch =>
        ({ _id: 'b1', batchConfiguration: 'c1', name: 'JKX482 · Vehicle · Standard', status: 'completed', totalRows: 1, completedRows: 1, failedRows: 0, ...extra }) as SmartBatch;

    it('reads what was checked from the name', () => {
        expect(latestReport(batch({}))).toMatchObject({ subject: 'JKX482', kind: 'vehicle', level: 'standard', state: 'ready' });
        expect(latestReport(batch({ name: 'JKX482 · Vehículo · Estándar' }))).toMatchObject({ kind: 'vehicle', level: 'standard' });
        expect(latestReport(batch({ name: 'Fleet of July' }))).toMatchObject({ subject: 'Fleet of July', kind: null, level: null });
        expect(latestReport(batch({ name: 'VISITA — Vehículo — 2026-12-25T10:00' }))).toMatchObject({ subject: '', kind: 'vehicle' });
        expect(renameSubject(runName('1000', 'Person', 'Full'), 'Andrea Ruiz')).toBe('Andrea Ruiz · Person · Full');
    });

    it('says how each one ended', () => {
        const state = (extra: Partial<SmartBatch>) => latestReport(batch(extra))?.state;

        expect(state({ completedRows: 0, failedRows: 1 })).toBe('failed');
        expect(state({ completedRows: 0, partialRows: 1 })).toBe('missing');
        expect(state({ status: 'processing' })).toBe('checking');
        expect(state({ status: 'draft' })).toBe('waiting');
        expect(state({ status: 'cancelled' })).toBe('stopped');
    });

    it('opens the report when there is one, and the progress when there is not', () => {
        const link = (extra: Partial<SmartBatch>) => reportLink(latestReport(batch(extra))!).join('/');

        expect(link({})).toBe('/smart-reports/c1/batch/b1/report');
        expect(link({ status: 'processing' })).toBe('/smart-reports/c1/batch/b1');
        expect(link({ totalRows: 20, completedRows: 20 })).toBe('/smart-reports/c1/batch/b1');
    });
});

describe('what an earlier report left', () => {
    const lookup = (id: string, name: string, features: string[]): BatchConfiguration =>
        ({ _id: id, name, steps: features.map((appFeature) => ({ appFeature, enabled: true })) }) as unknown as BatchConfiguration;
    const features = [{ _id: 'f1' }, { _id: 'f2' }] as AppFeature[];

    it('uses a saved lookup again only with the same name and sources', () => {
        const saved = [lookup('other', 'Other', ['f1', 'f2']), lookup('less', 'Vehicle', ['f1']), lookup('same', 'Vehicle', ['f2', 'f1'])];

        expect(matchingLookup(saved, 'Vehicle', features)).toBe('same');
        expect(matchingLookup(saved.slice(0, 2), 'Vehicle', features)).toBeNull();
    });

    it('never picks a design with a brand, which costs extra', () => {
        const design = (extra: object) =>
            ({ _id: 'd', type: 'client', name: 'Vehicle report', category: 'vehicle', renderMode: 'system_dossier', language: 'en', ...extra }) as SmartReportTemplate;
        const pick = (extra: object) => plainDesign([design(extra)], 'Vehicle report', 'vehicle', 'en');

        expect(pick({})?._id).toBe('d');
        expect(pick({ systemBranding: { logoUrl: 'https://example.com/logo.png' } })).toBeNull();
        expect(pick({ systemBranding: { businessName: 'Acme' } })).toBeNull();
        expect(pick({ type: 'System' })).toBeNull();
        expect(pick({ language: 'es' })).toBeNull();
    });
});

describe('texts', () => {
    const read = (lang: string) =>
        JSON.parse(readFileSync(join(process.cwd(), 'public/i18n', `${lang}.json`), 'utf8')).reportsStart as Record<string, unknown>;
    const flat = (value: unknown, path = ''): string[] =>
        typeof value === 'string'
            ? [`${path} ${(value.match(/{{\w+}}/g) ?? []).sort().join(' ')}`]
            : Object.entries(value as object).flatMap(([key, child]) => flat(child, `${path}.${key}`));

    it.each(['en', 'es', 'fr', 'ja', 'ko', 'pt', 'zh'])('recognizes the names saved in %s', (lang) => {
        const texts = read(lang) as { kind: Record<string, string>; level: Record<string, string> };
        for (const group of ['kind', 'level'] as const) {
            for (const [key, text] of Object.entries(texts[group])) {
                expect((SAVED_WORDS[group] as Record<string, string[]>)[key]).toContain(text);
            }
        }
    });

    it.each(['es', 'fr', 'ja', 'ko', 'pt', 'zh'])('has every text, with the same values, in %s', (lang) => {
        expect(flat(read(lang)).sort()).toEqual(flat(read('en')).sort());
    });
});
