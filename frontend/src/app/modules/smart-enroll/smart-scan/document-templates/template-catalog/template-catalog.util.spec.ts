import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
    drawingOf,
    fieldLabelKey,
    groupByCountry,
    kindOf,
    nameOnDocument,
    partsOf,
    readableFieldName,
    searchCatalog,
    type CatalogCard,
    type CatalogWords,
} from './template-catalog.util';

const field = (mapKey: string, name = mapKey, page = 0) => ({ mapKey, name, page, type: 'string' });

const card = (values: Partial<CatalogCard>): CatalogCard => ({
    id: values.code ?? 'id',
    name: 'Document',
    code: 'CC',
    country: 'colombia',
    category: 'government_id',
    fields: [],
    owned: false,
    unlinkedPrompt: false,
    ...values,
});

const words: CatalogWords = {
    country: (item) =>
        ({ colombia: 'Colombia', costa_rica: 'Costa Rica', panama: 'Panamá' })[item.country] ??
        item.country,
    kind: (item) =>
        ({ license: 'Driver’s license', idCard: 'ID card' })[kindOf(item)] ?? 'Document',
    field: (item) =>
        ({ blood: 'Blood type', born: 'Date of birth' })[fieldLabelKey(item) ?? ''] ??
        readableFieldName(item),
};

const cards = [
    card({
        code: 'CC',
        name: 'Cédula de Ciudadanía',
        fields: [field('bloodType', 'G.S. RH', 1), field('dateOfBirth')],
    }),
    card({
        code: 'CCPA',
        name: 'Cédula',
        country: 'panama',
        fields: [field('bloodGroup', 'TIPO DE SANGRE')],
    }),
    card({
        code: 'DRCR',
        name: 'Licencia',
        country: 'costa_rica',
        category: 'license',
        fields: [field('dateOfBirth')],
    }),
];

describe('names of fields', () => {
    it('gives one label to the different names of the same field', () => {
        expect(fieldLabelKey(field('dateOfExpiry'))).toBe('expires');
        expect(fieldLabelKey(field('expirationDate'))).toBe('expires');
        expect(fieldLabelKey(field('axles'))).toBeNull();
    });

    it('writes the ones without a label so that people can read them', () => {
        expect(readableFieldName(field('axleCount'))).toBe('Axle count');
        expect(readableFieldName(field('x', '36. NOMBRE COMERCIAL'))).toBe('Nombre comercial');
        expect(readableFieldName(field('x', 'REG'))).toBe('REG');
    });

    it('reads a long made-up name at once', () => {
        const name = `a${'0'.repeat(5000)}!`;
        expect(readableFieldName(field('x', name))).toBe(`A${name.slice(1)}`);
    });

    it('says what is printed only when the template knows it', () => {
        expect(nameOnDocument(field('dateOfBirth', 'FECHA DE NACIMIENTO'))).toBe(
            'FECHA DE NACIMIENTO'
        );
        expect(nameOnDocument(field('dateOfBirth'))).toBe('');
    });
});

describe('searchCatalog', () => {
    const codes = (query: string) =>
        searchCatalog(cards, query, words).matches.map((row) => row.card.code);

    it('finds a country, a document or its code, with or without accents', () => {
        expect(codes('panama')).toEqual(['CCPA']);
        expect(codes('PANAMÁ')).toEqual(['CCPA']);
        expect(codes('cedula')).toEqual(['CC', 'CCPA']);
        expect(codes('drcr')).toEqual(['DRCR']);
        expect(codes("driver's lic")).toEqual(['DRCR']);
    });

    it('finds a field and says what the document calls it', () => {
        const found = searchCatalog(cards, 'blood', words);
        expect(found.byField).toBe(true);
        expect(found.matches.map((row) => [row.card.code, row.label, row.onDocument])).toEqual([
            ['CC', 'Blood type', 'G.S. RH'],
            ['CCPA', 'Blood type', 'TIPO DE SANGRE'],
        ]);
        expect(codes('tipo de sangre')).toEqual(['CCPA']);
    });

    it('finds nothing for other words', () => {
        expect(codes('zzz')).toEqual([]);
        expect(codes('   ')).toEqual([]);
    });

    it('groups by country with the open one first', () => {
        const rows = searchCatalog(cards, 'date of birth', words).matches;
        expect(groupByCountry(rows, 'costa_rica').map((group) => group.key)).toEqual([
            'costa_rica',
            'colombia',
        ]);
    });
});

describe('a country in a few words', () => {
    it('names its documents and counts its licenses', () => {
        const license = (code: string) => card({ code, category: 'license' });
        expect(partsOf([card({}), card({ code: 'CIC' }), license('DRCO')])).toEqual([
            { name: 'Cédula' },
            { kind: 'license' },
        ]);
        expect(partsOf([card({ code: 'PA_CRP' }), card({})])).toEqual([
            { name: 'Cédula' },
            { kind: 'residentCard' },
        ]);
        expect(partsOf([license('A'), license('B')])).toEqual([{ licenses: 2 }]);
    });
});

describe('pictures', () => {
    it('draws the kind of document when there is no picture', () => {
        expect(drawingOf(card({ code: 'TLCC_FULL', category: 'license' }))).toBe('vehicle');
        expect(drawingOf(card({ code: 'RC' }))).toBe('paper');
        expect(drawingOf(card({}))).toBe('id');
    });
});

describe('the texts', () => {
    const keys = (value: unknown, path = ''): string[] =>
        value && typeof value === 'object'
            ? Object.entries(value).flatMap(([key, inner]) =>
                  keys(inner, path ? `${path}.${key}` : key)
              )
            : [path];
    const texts = (lang: string) =>
        JSON.parse(readFileSync(resolve(process.cwd(), `public/i18n/${lang}.json`), 'utf8'))
            .templateCatalog;
    const folder = resolve(
        process.cwd(),
        'src/app/modules/smart-enroll/smart-scan/document-templates'
    );
    const source = [
        'template-catalog/template-catalog.component.html',
        'template-catalog/template-catalog.component.ts',
        'template-catalog/document-sample.component.ts',
        'template-catalog/copy-code.component.ts',
        'template-version/template-version.component.html',
        'template-version/template-version.component.ts',
    ]
        .map((file) => readFileSync(resolve(folder, file), 'utf8'))
        .join('\n');

    it.each(['en', 'es', 'fr', 'ja', 'ko', 'pt', 'zh'])('are the same ones in %s', (lang) => {
        expect(keys(texts(lang)).sort()).toEqual(keys(texts('en')).sort());
    });

    it('exist for everything the pages say', () => {
        const known = new Set(keys(texts('en')));
        const used = [
            ...[...source.matchAll(/'templateCatalog\.([\w.]+\w)'/g)].map((match) => match[1]),
            ...[...source.matchAll(/say\('([\w.]+)'/g)].map((match) => match[1]),
        ];
        expect(used.length).toBeGreaterThan(50);
        expect(used.filter((key) => !known.has(key))).toEqual([]);
    });

    it('exist for every kind and field', () => {
        const en = texts('en');
        const util = readFileSync(
            resolve(folder, 'template-catalog/template-catalog.util.ts'),
            'utf8'
        );
        const block = (start: string) =>
            util.slice(util.indexOf(start), util.indexOf('};', util.indexOf(start)));
        const fields = [...block('const FIELD_KEYS').matchAll(/^ {4}(\w+): \[/gm)].map(
            (match) => match[1]
        );
        const kinds = [
            ...(block('const KIND_OF_CODE') + block('const KIND_OF_CATEGORY')).matchAll(
                /: '(\w+)'/g
            ),
        ].map((match) => match[1]);
        expect(fields.length).toBeGreaterThan(30);
        expect(fields.filter((key) => !en.field[key])).toEqual([]);
        expect([...kinds, 'other'].filter((key) => !en.kind[key])).toEqual([]);
    });
});
