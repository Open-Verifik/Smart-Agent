import { describe, expect, it } from 'vitest';
import {
    availableCountries,
    buildInputRow,
    countryIsoFromHint,
    countryNameForIso,
    countriesFromEndpointFeatures,
    guideCountriesFromFeatures,
    inputFieldsFor,
} from './visita-guide.catalog';

describe('inputFieldsFor', () => {
    it('asks for document type and number from selected endpoints', () => {
        const features = [
            {
                code: 'colombia_api_cedula',
                name: 'Cédula',
                dependencies: [
                    { field: 'documentType', required: true, enum: ['CC', 'CE'] },
                    { field: 'documentNumber', required: true },
                ],
            },
            {
                code: 'colombia_api_procuraduria',
                name: 'Procuraduría',
                requiredParams: ['documentType', 'documentNumber'],
                dependencies: [
                    { field: 'documentType', required: true, enum: ['CC', 'CE', 'PPT'] },
                    { field: 'documentNumber', required: true },
                ],
            },
        ];

        const fields = inputFieldsFor(['citizen'], 'co', features);
        expect(fields.map((field) => field.key)).toEqual(['documentType', 'documentNumber']);
        expect(fields[0].options).toEqual(['CC', 'CE', 'PPT']);
        expect(fields[0].required).toBe(true);
        expect(fields[1].required).toBe(true);
    });

    it('does not inject a hidden document type into the consult row', () => {
        const features = [
            {
                name: 'Cédula',
                dependencies: [
                    { field: 'documentType', required: true, enum: ['CC'] },
                    { field: 'documentNumber', required: true },
                ],
            },
        ];
        expect(
            buildInputRow(['citizen'], 'co', { documentNumber: '123' }, features)
        ).toEqual({ documentNumber: '123' });
        expect(
            buildInputRow(
                ['citizen'],
                'co',
                { documentType: 'CE', documentNumber: '123' },
                features
            )
        ).toEqual({ documentType: 'CE', documentNumber: '123' });
    });

    it('asks only for plate when later lookups are filled from that response', () => {
        const features = [
            {
                code: 'colombia_api_runt_vehicle_by_plate_only',
                name: 'RUNT vehicle by plate',
                dependencies: [{ field: 'plate', required: true }],
            },
            {
                code: 'colombia_api_vehicle_complete_by_vin',
                name: 'Vehicle by VIN',
                dependencies: [{ field: 'vin', required: true }],
            },
            {
                code: 'colombia_api_identity_lookup',
                name: 'Consultar cédula',
                dependencies: [
                    { field: 'documentType', required: true, enum: ['CC', 'CE'] },
                    { field: 'documentNumber', required: true },
                ],
            },
        ];
        expect(inputFieldsFor(['vehicle', 'citizen'], 'co', features).map((field) => field.key)).toEqual([
            'plate',
        ]);
        expect(inputFieldsFor(['vehicle'], 'co', features, ['plate']).map((field) => field.key)).toEqual(['plate']);
        expect(inputFieldsFor(['vehicle'], 'co', features, ['plate', 'vin']).map((field) => field.key)).toEqual([
            'plate',
            'vin',
        ]);
        expect(buildInputRow(['vehicle', 'citizen'], 'co', { plate: 'ABC123', vin: 'WVW' }, features)).toEqual({
            plate: 'ABC123',
        });
    });

    it('extracts enums from multi-mode endpoints, dateFormat, boolean inputType, and usedBy hints', () => {
        const features = [
            {
                code: 'world_api_pep',
                name: 'World PEP',
                nameES: 'PEP Mundial',
                dependencies: [
                    { field: 'fullName', required: false, dependencyGroup: '2' },
                    { field: 'documentType', required: false, dependencyGroup: '1', enum: ['CC', 'PA'] },
                    { field: 'documentNumber', required: false, dependencyGroup: '1' },
                    { field: 'includeFormer', required: false, type: 'Boolean' },
                ],
            },
            {
                code: 'colombia_api_registraduria_certificate',
                name: 'Registraduría',
                nameES: 'Certificado Registraduría',
                dependencies: [
                    { field: 'documentNumber', required: true },
                    { field: 'date', required: true, dateFormat: 'DD/MM/YYYY' },
                ],
            },
        ];

        const fields = inputFieldsFor(
            ['citizen'],
            'co',
            features,
            ['documentType', 'documentNumber', 'date'],
            ['includeFormer']
        );
        const docType = fields.find((f) => f.key === 'documentType');
        const date = fields.find((f) => f.key === 'date');
        const includeFormer = fields.find((f) => f.key === 'includeFormer');

        expect(docType?.options).toEqual(['CC', 'PA']);
        expect(docType?.inputType).toBe('select');
        expect(docType?.usedBy).toBeUndefined();

        expect(date?.dateFormat).toBe('DD/MM/YYYY');
        expect(date?.usedBy).toEqual(['Certificado Registraduría']);

        expect(includeFormer?.inputType).toBe('boolean');
        expect(includeFormer?.required).toBe(false);
        expect(includeFormer?.usedBy).toEqual(['PEP Mundial']);
    });
});

describe('countryNameForIso', () => {
    it('maps an iso code to the catalog display name', () => {
        expect(countryNameForIso('pe')).toBe('Peru');
        expect(countryNameForIso('pa')).toBe('Panama');
        expect(countryNameForIso('US')).toBe('United States');
        expect(countryNameForIso('')).toBe('');
    });
});

describe('countryIsoFromHint', () => {
    it('accepts an iso, a display name, or a batch country string', () => {
        expect(countryIsoFromHint('co')).toBe('co');
        expect(countryIsoFromHint('Colombia')).toBe('co');
        expect(countryIsoFromHint('COLOMBIA')).toBe('co');
        expect(countryIsoFromHint('')).toBe('');
    });
});

describe('guideCountriesFromFeatures', () => {
    it('includes every catalog country, including Panama', () => {
        const names = availableCountries().map((country) => country.name);
        expect(names).toContain('Panama');
        expect(names).toContain('Costa Rica');
        expect(names).toContain('Bolivia');
        expect(names).not.toContain('world');
    });

    it('adds a country that is on a feature but missing from the static list', () => {
        const names = guideCountriesFromFeatures([{ country: 'Nicaragua' }]).map((country) => country.name);
        expect(names).toContain('Nicaragua');
        expect(names).toContain('Panama');
    });
});

describe('countriesFromEndpointFeatures', () => {
    it('lists only countries that appear on endpoints and skips world', () => {
        const names = countriesFromEndpointFeatures([
            { country: 'Panama' },
            { country: 'world' },
            { country: 'PE' },
            { country: 'Panama' },
        ]).map((country) => country.name);
        expect(names).toEqual(['Panama', 'Peru']);
    });

    it('assigns valid 2-letter ISO codes to dynamic catalog countries including Australia, Belarus, Belgium, and UK', () => {
        const list = countriesFromEndpointFeatures([
            { country: 'Australia' },
            { country: 'Belarus' },
            { country: 'Belgium' },
            { country: 'United Kingdom' },
            { country: 'New Zealand' },
            { country: 'European Union' },
            { country: 'Global' },
        ]);
        expect(list.map((c) => [c.name, c.iso])).toEqual([
            ['Australia', 'au'],
            ['Belarus', 'by'],
            ['Belgium', 'be'],
            ['European Union', 'eu'],
            ['New Zealand', 'nz'],
            ['United Kingdom', 'gb'],
        ]);
    });
});
