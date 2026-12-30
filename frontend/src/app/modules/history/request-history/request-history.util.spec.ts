import { DateTime } from 'luxon';
import { describe, expect, it } from 'vitest';
import type { ApiRequest } from '../history.service';
import {
    answerFacts,
    askedFacts,
    countryOf,
    groupByDay,
    isCharged,
    isExample,
    periodRange,
    priceText,
    readableKey,
    reasonOf,
    servicesNamed,
    statusOf,
    subjectOf,
    sumText,
} from './request-history.util';

const row = (values: Partial<ApiRequest>): ApiRequest =>
    ({
        _id: '1',
        code: 'colombia_api_vehicle',
        endpoint: '/v2/co/vehicle',
        status: 'ok',
        statusCode: 200,
        historyStatus: 'success',
        cost: 0.3,
        params: { plate: 'JKX482' },
        createdAt: '2026-12-30T15:00:00.000Z',
        ...values,
    }) as ApiRequest;

const failed = (values: Partial<ApiRequest> = {}): ApiRequest =>
    row({
        status: 'failed',
        historyStatus: 'failed',
        statusCode: 409,
        cost: 0,
        exception: { code: 'Conflict', message: 'timeout_data_source' },
        ...values,
    });

describe('reasonOf', () => {
    it.each([
        ['noAnswer', 409, 'timeout_data_source'],
        ['noAnswer', 504, ''],
        ['noAnswer', 500, 'Request timed out'],
        ['unavailable', 409, 'data_source_not_configured'],
        ['unavailable', 503, ''],
        ['notFound', 404, 'Record not found.'],
        ['notFound', 409, 'CEDULA NO EXISTE'],
        ['photo', 409, 'document_number_is_not_extracted'],
        ['photo', 409, 'document_type_mismatch'],
        ['ours', 500, 'audit_screenshot_failed'],
        ['credits', 402, ''],
        ['access', 403, ''],
        ['tooMany', 429, ''],
        ['input', 409, 'missing documentType'],
        ['input', 400, ''],
        ['other', 409, 'something_else'],
    ])('says %s for %i "%s"', (reason, statusCode, message) => {
        expect(reasonOf(failed({ statusCode, exception: { message } }))).toBe(reason);
    });

    it('works without a saved error', () => {
        expect(reasonOf(failed({ exception: null }))).toBe('other');
    });
});

describe('what a request is about', () => {
    it('takes the document or plate, never a setting', () => {
        expect(subjectOf(row({ params: { force: true, plate: 'JKX482' } }))).toBe('JKX482');
        expect(subjectOf(row({ params: { documentNumber: '1000123456', plate: 'JKX482' } }))).toBe(
            'JKX482'
        );
        expect(subjectOf(row({ params: { documentNumber: 1000123456 } }))).toBe('1000123456');
        expect(subjectOf(row({ params: { min_score: 0.7, image: { dropped: true } } }))).toBe('');
        expect(subjectOf(row({ params: null }))).toBe('');
    });

    it('reads the country from the request or its address', () => {
        expect(countryOf(row({ country: 'cl' }))).toBe('CL');
        expect(countryOf(row({ endpoint: '/v3/pe/vehicle' }))).toBe('PE');
        expect(countryOf(row({ endpoint: '/v2/document-liveness' }))).toBe('');
    });

    it('lists what was asked without settings and without the photo itself', () => {
        const params = {
            documentType: 'CC',
            documentNumber: '1000123456',
            dateOfBirth: '1990-01-01',
            force: 'true',
            includeCost: 1,
            min_score: 0.7,
            validateScreenReplay: 'x',
            screenReplayCalibration: 0.5,
            _id: 'x',
            image: { dropped: true, length: 90 },
        };
        expect(askedFacts(row({ params }))).toEqual([
            { key: 'document', text: 'CC 1000123456' },
            { key: 'dateOfBirth', text: '1990-01-01' },
            { key: 'photo', photo: true },
        ]);
    });
});

describe('answerFacts', () => {
    it('shows the values of the answer, one level deep, and counts lists', () => {
        const answer = {
            client: 'x',
            signature: 'x',
            plate: 'JKX482',
            fines: [],
            sinister: [{}, {}],
            valuation: { commercialValue: 31508000, plate: 'again' },
            isAlive: false,
            photoUrl: 'https://x',
            note: null,
            long: 'x'.repeat(500),
        };
        expect(answerFacts(answer)).toEqual([
            { key: 'plate', text: 'JKX482' },
            { key: 'isAlive', yes: false },
            { key: 'commercialValue', text: '31508000' },
            { key: 'sinister', records: 2 },
            { key: 'fines', records: 0 },
        ]);
        expect(answerFacts({ data: { plate: 'A' }, signature: {} })).toEqual([
            { key: 'plate', text: 'A' },
        ]);
        expect(answerFacts(null)).toEqual([]);
    });
});

describe('prices', () => {
    it('never shows a price for what was free', () => {
        expect(isCharged(row({}))).toBe(true);
        expect(isCharged(failed({ cost: 0.3 }))).toBe(false);
        expect(isExample(row({ isSandbox: true }))).toBe(true);
        expect(isCharged(row({ isSandbox: true }))).toBe(false);
        expect(isCharged(row({ isSandbox: true, code: 'ocr_scan_pro' }))).toBe(true);
    });

    it('shows a "not found" that is billed', () => {
        const billed = failed({
            endpoint: '/v2/co/runt/vehiculo',
            statusCode: 404,
            cost: 0.3,
            exception: { code: 'NotFound', message: 'Record not found.' },
        });
        expect(isCharged(billed)).toBe(true);
    });

    it('keeps the decimals of a price', () => {
        expect(priceText(0.3)).toBe('$0.30');
        expect(priceText(0.0125)).toBe('$0.0125');
        expect(priceText(1204.5)).toBe('$1,204.50');
        expect(priceText(undefined)).toBe('$0.00');
        expect(sumText(11.272)).toBe('$11.27');
        expect(sumText(undefined)).toBe('$0.00');
    });
});

describe('groupByDay', () => {
    it('starts a day at midnight of the time zone', () => {
        const rows = [
            row({ createdAt: '2026-12-30T05:30:00.000Z' }),
            row({ createdAt: '2026-12-30T04:30:00.000Z' }),
        ];
        expect(groupByDay(rows, 'America/Bogota').map((day) => day.key)).toEqual([
            '2026-12-30',
            '2026-12-29',
        ]);
        expect(groupByDay(rows, 'UTC')).toHaveLength(1);
    });

    it('shows the same failure in a row once, within one day', () => {
        const days = groupByDay(
            [
                failed({ createdAt: '2026-12-30T10:00:00.000Z' }),
                failed({ createdAt: '2026-12-30T09:00:00.000Z' }),
                row({ createdAt: '2026-12-30T08:00:00.000Z' }),
                row({ createdAt: '2026-12-30T07:00:00.000Z' }),
                failed({ createdAt: '2026-12-30T06:00:00.000Z', params: { plate: 'ABC123' } }),
                failed({ createdAt: '2026-12-29T06:00:00.000Z', params: { plate: 'ABC123' } }),
            ],
            'UTC'
        );
        expect(days.map((day) => day.entries.map((entry) => entry.times))).toEqual([
            [2, 1, 1, 1],
            [1],
        ]);
        expect(days.map((day) => day.requests)).toEqual([5, 1]);
    });

    it('works out the status of older rows', () => {
        expect(statusOf(row({ historyStatus: undefined }))).toBe('success');
        expect(statusOf(row({ historyStatus: undefined, statusCode: 404 }))).toBe('failed');
        expect(statusOf(row({ historyStatus: undefined, status: 'queue' }))).toBe('pending');
    });
});

describe('periodRange', () => {
    const now = DateTime.fromISO('2026-12-30T10:00:00');
    const range = (period: Parameters<typeof periodRange>[0], from = '', to = '') => {
        const found = periodRange(period, { from, to }, now);
        return found && [found.start.toISODate(), found.end.toISODate()];
    };

    it('counts today as one of the days', () => {
        expect(range('today')).toEqual(['2026-12-30', '2026-12-30']);
        expect(range('last_7')).toEqual(['2026-12-24', '2026-12-30']);
        expect(range('last_30')).toEqual(['2026-12-01', '2026-12-30']);
        expect(range('last_month')).toEqual(['2026-11-01', '2026-11-30']);
        expect(range('all')).toBeNull();
    });

    it('takes dates in any order, and one alone as that day', () => {
        expect(range('custom', '2026-12-05', '2026-12-01')).toEqual(['2026-12-01', '2026-12-05']);
        expect(range('custom', '2026-12-05')).toEqual(['2026-12-05', '2026-12-05']);
        expect(range('custom')).toBeNull();
    });
});

describe('words', () => {
    it('makes a label of a field', () => {
        expect(readableKey('cylinderCapacity')).toBe('Cylinder capacity');
        expect(readableKey('total_amount_due')).toBe('Total amount due');
    });

    it('finds services by their name, without accents, and not from numbers', () => {
        const names = [
            { code: 'a', name: 'Validación de cédula' },
            { code: 'b', name: 'Vehicle Fines Check' },
        ];
        expect(servicesNamed(names, 'cedula')).toEqual(['a']);
        expect(servicesNamed(names, 'fines vehicle')).toEqual(['b']);
        expect(servicesNamed(names, '1000123456')).toEqual([]);
        expect(servicesNamed(names, 'de')).toEqual([]);
    });
});
