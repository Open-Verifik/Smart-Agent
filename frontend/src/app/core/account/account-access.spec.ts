import '@angular/compiler';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { describe, expect, it } from 'vitest';
import {
    AccountAccess,
    isPaidResponse,
    readAccountAccessRefusal,
    requestShortage,
    usedUpWindow,
} from './account-access';

const error = (status: number, message: string) =>
    new HttpErrorResponse({ status, error: { message } });

const access = (hour: number, day: number): AccountAccess => ({
    level: 'limited',
    live: true,
    verified: false,
    canGoLive: true,
    limits: { perHour: 5, perDay: 25 },
    usage: {
        hour: { used: hour, limit: 5, resetAt: '2027-01-05T13:00:00.000Z' },
        day: { used: day, limit: 25, resetAt: '2027-01-06T00:00:00.000Z' },
    },
    firstPurchaseLimitUsd: 50,
    verificationUrl: null,
});

describe('account access', () => {
    it('recognizes only the two refusals about identity verification', () => {
        expect(readAccountAccessRefusal(error(429, 'identity_verification_limit'))?.kind).toBe('limit');
        expect(readAccountAccessRefusal(error(403, 'identity_verification_required'))?.kind).toBe(
            'verification_required'
        );
        expect(readAccountAccessRefusal(error(429, 'rate_limited'))).toBeNull();
        expect(readAccountAccessRefusal(new Error('identity_verification_limit'))).toBeNull();
    });

    it('keeps the limit and the reset time of a refusal', () => {
        const limits = { perHour: 5, perDay: 25 };
        const resetAt = '2027-01-05T13:00:00.000Z';
        const refused = new HttpErrorResponse({
            status: 429,
            error: { message: 'identity_verification_limit', window: 'hour', limits, resetAt },
        });

        expect(readAccountAccessRefusal(refused)).toEqual({ kind: 'limit', window: 'hour', limits, resetAt });
    });

    it('tells when a report needs more requests than are left', () => {
        expect(requestShortage(access(0, 0), 5)).toBeNull();
        expect(requestShortage(access(0, 0), 7)).toMatchObject({ left: 5, window: 'hour', fitsLater: false });
        expect(requestShortage(access(3, 3), 4)).toMatchObject({ left: 2, window: 'hour', fitsLater: true });
        expect(requestShortage(access(0, 24), 4)).toMatchObject({
            left: 1,
            window: 'day',
            resetAt: '2027-01-06T00:00:00.000Z',
        });
        expect(requestShortage({ ...access(5, 5), level: 'test' }, 7)).toBeNull();
        expect(requestShortage({ ...access(5, 5), level: 'full', usage: null }, 7)).toBeNull();
        expect(requestShortage(null, 7)).toBeNull();
    });

    it('takes a signed answer as a used request', () => {
        expect(isPaidResponse(new HttpResponse({ body: { data: {}, signature: {} } }))).toBe(true);
        expect(isPaidResponse(new HttpResponse({ body: { data: {} } }))).toBe(false);
        expect(isPaidResponse(new HttpResponse({ body: null }))).toBe(false);
    });

    it('names the window that stops the next request, the day first', () => {
        expect(usedUpWindow(access(4, 24))).toBeNull();
        expect(usedUpWindow(access(5, 12))?.limit).toBe(5);
        expect(usedUpWindow(access(5, 25))?.limit).toBe(25);
        expect(usedUpWindow(null)).toBeNull();
    });
});
