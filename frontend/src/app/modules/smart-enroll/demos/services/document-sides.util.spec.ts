import { describe, expect, it } from 'vitest';
import type { ScanResult } from '../../smart-scan/smart-scan.types';
import { documentFields, fieldLabel, frontDataForBarcode, isColombianCedula, sidesVerdict } from './document-sides.util';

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
        expect(sidesVerdict(scan('DNI'), { verdict: 'confirmed' })).toBe('unsupported');
        expect(sidesVerdict(scan('CC'), { verdict: 'confirmed' })).toBe('match');
        expect(sidesVerdict(scan('CC'), { verdict: 'mismatch' })).toBe('mismatch');
        expect(sidesVerdict(scan('CC'), { verdict: 'unreadable' })).toBe('unreadable');
        expect(sidesVerdict(scan('CC'), null)).toBe('unreadable');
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

    it('turns a field key into a label', () => {
        expect(fieldLabel('dateOfBirth')).toBe('Date of birth');
        expect(fieldLabel('place_of_birth')).toBe('Place of birth');
    });
});
