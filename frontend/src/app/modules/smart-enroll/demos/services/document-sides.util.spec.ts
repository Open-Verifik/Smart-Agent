import { describe, expect, it } from 'vitest';
import type { ScanResult } from '../../smart-scan/smart-scan.types';
import {
    type DocumentChoice,
    documentCountries,
    documentFields,
    documentsOfCountry,
    fieldLabel,
    frontDataForBarcode,
    isCedulaCode,
    isColombianCedula,
    sidesVerdict,
} from './document-sides.util';

const scan = (documentType: string, ocr: Record<string, unknown> = {}): ScanResult =>
    ({ documentType, OCRExtraction: ocr }) as ScanResult;

describe('document sides', () => {
    it('recognizes a Colombian cédula by its code or by its name and country', () => {
        expect(isColombianCedula(scan('CC'))).toBe(true);
        expect(isColombianCedula(scan('co:digital_cc'))).toBe(true);
        expect(isColombianCedula(scan('Cédula de Ciudadanía', { country: 'Colombia' }))).toBe(true);
        expect(isColombianCedula(scan('ID', { documentType: 'CEDULA', nationality: 'COL' }))).toBe(true);
    });

    it('does not take another document for a Colombian cédula', () => {
        expect(isColombianCedula(null)).toBe(false);
        expect(isColombianCedula(scan('PASSPORT', { country: 'Colombia' }))).toBe(false);
        expect(isColombianCedula(scan('Cédula de identidad', { country: 'Ecuador' }))).toBe(false);
        expect(isColombianCedula(scan('DL', { country: 'Colorado, USA' }))).toBe(false);
    });

    it('only gives a verdict when the barcode was compared', () => {
        expect(sidesVerdict(false, { verdict: 'confirmed' })).toBe('unsupported');
        expect(sidesVerdict(true, { verdict: 'confirmed' })).toBe('match');
        expect(sidesVerdict(true, { verdict: 'mismatch' })).toBe('mismatch');
        expect(sidesVerdict(true, { verdict: 'unreadable' })).toBe('unreadable');
        expect(sidesVerdict(true, null)).toBe('unreadable');
    });

    it('sends only the front data that was read', () => {
        expect(frontDataForBarcode(scan('CC', { documentNumber: ' 1000000001 ', firstName: 'ANA', lastName: '' }))).toEqual({
            documentNumber: '1000000001',
            firstName: 'ANA',
        });
    });

    it('lists the data in a fixed order and leaves out what is not text', () => {
        const fields = documentFields(
            scan('CC', {
                zone: 'A',
                lastName: 'PEREZ',
                firstName: 'ANA',
                documentClassification: { confidence: 1 },
                barcodeValidation: {},
                empty: '',
            })
        );

        expect(fields).toEqual([
            { key: 'firstName', value: 'ANA' },
            { key: 'lastName', value: 'PEREZ' },
            { key: 'zone', value: 'A' },
        ]);
    });

    it('offers the countries and the documents of one country', () => {
        const choices = [
            { name: 'Pasaporte', code: 'PA', country: 'Colombia', category: 'passport' },
            { name: 'Cédula de ciudadanía', code: 'CC', country: 'Colombia', category: 'government_id' },
            { name: 'Cédula (copy)', code: 'CC', country: 'Colombia', category: 'government_id' },
            { name: 'Antecedentes', code: 'AN', country: 'Colombia', category: 'criminal' },
            { name: 'DNI', code: 'DNI', country: 'Argentina', category: 'government_id' },
        ] as DocumentChoice[];

        expect(documentCountries(choices)).toEqual(['Argentina', 'Colombia']);
        expect(documentsOfCountry(choices, 'Colombia').map((choice) => choice.code)).toEqual(['CC', 'PA']);
        expect(isCedulaCode(' cc ')).toBe(true);
        expect(isCedulaCode('PA')).toBe(false);
        expect(isCedulaCode(undefined)).toBe(false);
    });

    it('turns a field key into a label', () => {
        expect(fieldLabel('dateOfBirth')).toBe('Date of birth');
        expect(fieldLabel('place_of_birth')).toBe('Place of birth');
    });
});

describe('front against the MRZ of the back', () => {
    it('finds the comparison in the reading and hides it from the data list', async () => {
        const { documentFields, mrzSidesVerdict, mrzValidationOf } = await import('./document-sides.util');
        const validation = { decoded: true, verdict: 'confirmed' as const, compared: [] };
        const scan = { documentType: 'INE', OCRExtraction: { fullName: 'ANA SPECIMEN', mrzValidation: validation } };

        expect(mrzValidationOf(scan)).toBe(validation);
        expect(mrzValidationOf({ documentType: 'CC', OCRExtraction: {} })).toBeNull();
        expect(mrzValidationOf(null)).toBeNull();
        expect(documentFields(scan).map((field) => field.key)).toEqual(['fullName']);
        expect(mrzSidesVerdict(validation)).toBe('match');
        expect(mrzSidesVerdict({ verdict: 'mismatch' })).toBe('mismatch');
        expect(mrzSidesVerdict({ decoded: false, verdict: 'unreadable' })).toBe('unreadable');
        expect(mrzSidesVerdict({})).toBe('unreadable');
    });
});
