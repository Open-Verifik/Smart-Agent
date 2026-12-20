import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
    isPostmanDateParam,
    isPostmanFutureDateRestricted,
    isPostmanWireDateInFuture,
    mergeStaticDateMetadata,
    pickerValueToWireDate,
    sanitizePostmanDateTextInput,
    todayLocalIsoDate,
    wireDateToPickerValue,
} from './postman-date-format.util';

describe('postman-date-format.util', () => {
    it('detects date params from dateFormat metadata', () => {
        expect(isPostmanDateParam({ dateFormat: 'dd/MM/yyyy' })).toBe(true);
        expect(isPostmanDateParam({ dateFormat: '' })).toBe(false);
        expect(isPostmanDateParam({})).toBe(false);
    });

    it('round-trips dd/MM/yyyy wire format through the picker', () => {
        expect(wireDateToPickerValue('15/03/1990', 'dd/MM/yyyy')).toBe('1990-03-15');
        expect(pickerValueToWireDate('1990-03-15', 'dd/MM/yyyy')).toBe('15/03/1990');
    });

    it('round-trips yyyy-MM-dd wire format through the picker', () => {
        expect(wireDateToPickerValue('1990-03-15', 'yyyy-MM-dd')).toBe('1990-03-15');
        expect(pickerValueToWireDate('1990-03-15', 'yyyy-MM-dd')).toBe('1990-03-15');
    });

    it('returns empty picker value for invalid wire dates', () => {
        expect(wireDateToPickerValue('not-a-date', 'dd/MM/yyyy')).toBe('');
        expect(wireDateToPickerValue('31/02/2020', 'dd/MM/yyyy')).toBe('');
    });

    it('restricts future dates for expedition/birth dates while permitting expirationDate', () => {
        expect(isPostmanFutureDateRestricted({ key: 'date' })).toBe(true);
        expect(isPostmanFutureDateRestricted({ key: 'expeditionDate' })).toBe(true);
        expect(isPostmanFutureDateRestricted({ key: 'dateOfBirth' })).toBe(true);
        expect(isPostmanFutureDateRestricted({ key: 'fecha' })).toBe(true);
        expect(isPostmanFutureDateRestricted({ key: 'expirationDate' })).toBe(false);
        expect(
            isPostmanFutureDateRestricted({ key: 'date', allowFutureDate: true })
        ).toBe(false);
    });

    it('detects wire dates strictly after today local calendar date', () => {
        const refToday = new Date(2026, 11, 10, 14, 0, 0);
        expect(todayLocalIsoDate(refToday)).toBe('2026-12-10');
        expect(isPostmanWireDateInFuture('10/12/2026', 'dd/MM/yyyy', refToday)).toBe(false);
        expect(isPostmanWireDateInFuture('09/12/2026', 'dd/MM/yyyy', refToday)).toBe(false);
        expect(isPostmanWireDateInFuture('11/12/2026', 'dd/MM/yyyy', refToday)).toBe(true);
        expect(isPostmanWireDateInFuture('31/02/2030', 'dd/MM/yyyy', refToday)).toBe(false);
    });

    it('sanitizes disallowed characters from manual date entry', () => {
        expect(sanitizePostmanDateTextInput('15a/03b/2020xyz', 'dd/MM/yyyy')).toBe('15/03/2020');
        expect(sanitizePostmanDateTextInput('2020-03-15abc', 'yyyy-MM-dd')).toBe('2020-03-15');
    });

    it('declares dd/MM/yyyy dateFormat for Registraduria certificate and Colombia date endpoints', () => {
        const raw = JSON.parse(
            readFileSync(resolve(__dirname, 'postman-endpoints-io.json'), 'utf8')
        );
        const endpoints = Array.isArray(raw) ? raw : raw.endpoints ?? raw.data ?? [];
        const cert = endpoints.find(
            (e: any) => e?.code === 'colombia_api_registraduria_certificate'
        );
        expect(cert).toBeDefined();
        const certInputDep = cert.input?.dependencies?.find((d: any) => d.field === 'date');
        const certTopDep = cert.dependencies?.find((d: any) => d.field === 'date');
        expect(certInputDep?.dateFormat).toBe('dd/MM/yyyy');
        expect(certTopDep?.dateFormat).toBe('dd/MM/yyyy');

        // Also confirm live API dependencies missing dateFormat are backfilled cleanly
        const backfilled = mergeStaticDateMetadata(
            [{ field: 'documentType' }, { field: 'documentNumber' }, { field: 'date' }],
            cert
        );
        expect(backfilled.find((d) => d.field === 'date')?.dateFormat).toBe('dd/MM/yyyy');

        // Backend-supplied dateFormat takes precedence when present
        const preserved = mergeStaticDateMetadata(
            [{ field: 'date', dateFormat: 'yyyy-MM-dd', allowFutureDate: true }],
            cert
        );
        expect(preserved[0]).toMatchObject({ dateFormat: 'yyyy-MM-dd', allowFutureDate: true });
    });
});
