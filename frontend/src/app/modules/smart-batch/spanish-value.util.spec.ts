import { describe, expect, it } from 'vitest';

import { collectScalarParams, formatReportCellValue } from './report-param-entries.util';
import { toSpanishValue } from './spanish-value.util';

describe('English answers inside a Spanish report', () => {
    it('changes whole values only', () => {
        expect(toSpanishValue('11 Apr 1958', 'es')).toBe('11 de abril de 1958');
        expect(toSpanishValue('3-Sept-2001', 'es')).toBe('3 de septiembre de 2001');
        expect(toSpanishValue('Unknown', 'es')).toBe('Sin determinar');
        expect(toSpanishValue('Record not found.', 'es')).toBe('No se encontraron registros.');
        expect(toSpanishValue('Unknown Records Ltd', 'es')).toBe('Unknown Records Ltd');
        expect(toSpanishValue('11 Kms 1958', 'es')).toBe('11 Kms 1958');
        expect(toSpanishValue('Unknown', 'en')).toBe('Unknown');
    });

    it('leaves non-string values untouched in Spanish mode', () => {
        expect(toSpanishValue(null as unknown as string, 'es')).toBeNull();
        expect(toSpanishValue(undefined as unknown as string, 'es')).toBeUndefined();
        expect(toSpanishValue(42 as unknown as string, 'es')).toBe(42);
    });

    it('reaches the cells and the tables of the sheet, and never says how a certificate was read', () => {
        const answer = { dateOfBirth: '11 Apr 1958', isRequired: false, extractionMethod: 'regex' };
        const cells = collectScalarParams(answer, { lang: 'es' });
        expect(cells.map(({ value }) => value)).toEqual(['11 de abril de 1958', 'No']);
        expect(cells[1].label).toBe('Tiene registros');
        expect(formatReportCellValue('Unknown', 'es')).toBe('Sin determinar');
        expect(collectScalarParams(answer, { lang: 'en' })[0].value).toBe('11 Apr 1958');
    });
});
