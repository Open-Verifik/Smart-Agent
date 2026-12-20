import { describe, expect, it } from 'vitest';
import { confirmedSessionUser, issuedAccessToken } from './bridge-session';

describe('confirmed session payload', () => {
    it('accepts a session user and an issued access token', () => {
        const user = { _id: 'real-client', email: 'real@verifik.co', role: 'owner' };
        const response = { data: { user, accessToken: 'rotated-token' } };

        expect(confirmedSessionUser(response)).toEqual(user);
        expect(issuedAccessToken(response)).toBe('rotated-token');
    });

    it('rejects malformed payloads instead of treating the body as a profile', () => {
        expect(confirmedSessionUser(null)).toBeNull();
        expect(confirmedSessionUser({ ok: true })).toBeNull();
        expect(confirmedSessionUser({ data: {} })).toBeNull();
        expect(confirmedSessionUser({ data: { user: { name: 'no identity' } } })).toBeNull();
        expect(confirmedSessionUser({ user: 'real@verifik.co' })).toBeNull();
        expect(issuedAccessToken({ data: { accessToken: '   ' } })).toBeNull();
        expect(issuedAccessToken({ accessToken: 15 })).toBeNull();
    });
});
