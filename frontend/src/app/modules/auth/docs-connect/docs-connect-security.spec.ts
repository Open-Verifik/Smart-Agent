import { describe, expect, it, vi } from 'vitest';
import {
    ALLOWED_DOCS_CONNECT_ORIGINS,
    LOCAL_DEV_DOCS_CONNECT_ORIGINS,
    buildDocsAuthPayload,
    deliverDocsAuthMessage,
    extractAccountEmail,
    validateDocsConnectParams,
} from './docs-connect-security';

const VALID_STATE = 'a1b2c3d4e5f6g7h8';

describe('docs-connect security utilities', () => {
    describe('validateDocsConnectParams', () => {
        it('allows ONLY https://docs.verifik.co on production ai.verifik.co', () => {
            expect(validateDocsConnectParams('https://docs.verifik.co', VALID_STATE, 'ai.verifik.co')).toEqual({
                ok: true,
                origin: 'https://docs.verifik.co',
                state: VALID_STATE,
            });
            for (const localOrigin of LOCAL_DEV_DOCS_CONNECT_ORIGINS) {
                expect(validateDocsConnectParams(localOrigin, VALID_STATE, 'ai.verifik.co')).toEqual({
                    ok: false,
                    reason: 'untrusted_origin',
                });
            }
        });

        it('accepts every explicitly allowlisted docs origin on non-production hosts', () => {
            for (const origin of ALLOWED_DOCS_CONNECT_ORIGINS) {
                const res = validateDocsConnectParams(origin, VALID_STATE, 'localhost');
                expect(res).toEqual({ ok: true, origin, state: VALID_STATE });
            }
        });

        it('rejects missing origin', () => {
            expect(validateDocsConnectParams('', VALID_STATE)).toEqual({
                ok: false,
                reason: 'missing_origin',
            });
            expect(validateDocsConnectParams(null, VALID_STATE)).toEqual({
                ok: false,
                reason: 'missing_origin',
            });
        });

        it('rejects untrusted and spoofed origins', () => {
            const badOrigins = [
                'https://evil.com',
                'https://docs.verifik.co.evil.com',
                'http://docs.verifik.co',
                'https://docs.verifik.co/path',
                'https://docs.verifik.co?foo=bar',
                'https://docs.verifik.co@evil.com',
                'javascript:alert(1)',
                'data:text/html,hi',
                'http://localhost:4200',
                'not-a-url',
            ];

            for (const origin of badOrigins) {
                expect(validateDocsConnectParams(origin, VALID_STATE)).toEqual({
                    ok: false,
                    reason: 'untrusted_origin',
                });
            }
        });

        it('rejects missing or malformed state nonces', () => {
            expect(validateDocsConnectParams('https://docs.verifik.co', '')).toEqual({
                ok: false,
                reason: 'missing_state',
            });
            expect(validateDocsConnectParams('https://docs.verifik.co', 'short')).toEqual({
                ok: false,
                reason: 'invalid_state',
            });
            expect(validateDocsConnectParams('https://docs.verifik.co', 'bad state with spaces')).toEqual({
                ok: false,
                reason: 'invalid_state',
            });
        });
    });

    describe('deliverDocsAuthMessage', () => {
        it('posts VERIFIK_DOCS_AUTH strictly to the validated origin (never wildcard)', () => {
            const postMessage = vi.fn();
            const payload = buildDocsAuthPayload({
                state: VALID_STATE,
                code: 'vh_shortlivedcode',
                email: 'dev@verifik.co',
            });

            const delivered = deliverDocsAuthMessage(
                { postMessage },
                'https://docs.verifik.co',
                payload
            );

            expect(delivered).toBe(true);
            expect(postMessage).toHaveBeenCalledTimes(1);
            expect(postMessage).toHaveBeenCalledWith(
                {
                    type: 'VERIFIK_DOCS_AUTH',
                    state: VALID_STATE,
                    code: 'vh_shortlivedcode',
                    email: 'dev@verifik.co',
                },
                'https://docs.verifik.co'
            );
        });

        it('keeps the legacy token field when both a handoff code and session token are present', () => {
            const payload = buildDocsAuthPayload({
                state: VALID_STATE,
                code: 'vh_shortlivedcode',
                token: 'legacy-session-jwt',
                email: 'dev@verifik.co',
            });
            expect(payload.code).toBe('vh_shortlivedcode');
            expect(payload.token).toBe('legacy-session-jwt');
        });

        it('refuses to post to wildcard or untrusted origins', () => {
            const postMessage = vi.fn();
            const payload = buildDocsAuthPayload({
                state: VALID_STATE,
                code: 'vh_shortlivedcode',
                email: 'dev@verifik.co',
            });

            expect(deliverDocsAuthMessage({ postMessage }, '*', payload)).toBe(false);
            expect(deliverDocsAuthMessage({ postMessage }, 'https://evil.com', payload)).toBe(false);
            expect(postMessage).not.toHaveBeenCalled();
        });

        it('returns false gracefully when window.opener is unavailable', () => {
            const payload = buildDocsAuthPayload({
                state: VALID_STATE,
                code: 'vh_shortlivedcode',
            });

            expect(deliverDocsAuthMessage(null, 'https://docs.verifik.co', payload)).toBe(false);
        });
    });

    describe('extractAccountEmail', () => {
        it('prefers verifik_account email, then user JSON, then JWT email claim', () => {
            expect(
                extractAccountEmail(
                    JSON.stringify({ email: 'primary@verifik.co' }),
                    JSON.stringify({ email: 'secondary@verifik.co' }),
                    null
                )
            ).toBe('primary@verifik.co');

            expect(
                extractAccountEmail(null, JSON.stringify({ user: { email: 'nested@verifik.co' } }), null)
            ).toBe('nested@verifik.co');

            const fakePayload = btoa(JSON.stringify({ email: 'jwt@verifik.co' }))
                .replace(/\+/g, '-')
                .replace(/\//g, '_')
                .replace(/=+$/, '');
            expect(extractAccountEmail('{bad json', null, `hdr.${fakePayload}.sig`)).toBe(
                'jwt@verifik.co'
            );
        });

        it('returns null when no valid email is available', () => {
            expect(extractAccountEmail(null, null, 'not.a.jwt')).toBeNull();
        });
    });
});
