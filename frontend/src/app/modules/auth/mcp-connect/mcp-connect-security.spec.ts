import { describe, expect, it, vi } from 'vitest';
import {
    buildMcpAuthorizeEndpoint,
    isAllowedMcpOrigin,
    parseRequestedMcpScopes,
    submitMcpConsentForm,
    validateMcpConnectParams,
} from './mcp-connect-security';

const VALID_TXN = 'vkt_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';

describe('mcp-connect security utilities', () => {
    describe('isAllowedMcpOrigin', () => {
        it('allows ONLY https://mcp.verifik.co on production ai.verifik.co', () => {
            expect(isAllowedMcpOrigin('https://mcp.verifik.co', 'ai.verifik.co')).toBe(true);
            expect(isAllowedMcpOrigin('http://127.0.0.1:8080', 'ai.verifik.co')).toBe(false);
            expect(isAllowedMcpOrigin('https://staging-mcp.verifik.co', 'ai.verifik.co')).toBe(false);
            expect(isAllowedMcpOrigin('https://evil.example', 'ai.verifik.co')).toBe(false);
        });

        it('allows prod, staging, and loopback origins on non-production hosts', () => {
            expect(isAllowedMcpOrigin('https://mcp.verifik.co', 'localhost')).toBe(true);
            expect(isAllowedMcpOrigin('https://staging-mcp.verifik.co', 'staging.verifik.co')).toBe(true);
            expect(isAllowedMcpOrigin('http://127.0.0.1:8080', 'localhost')).toBe(true);
            expect(isAllowedMcpOrigin('http://127.0.0.1:8080', 'verifik.app')).toBe(false);
            expect(isAllowedMcpOrigin('http://localhost:8787', '127.0.0.1')).toBe(true);
            expect(isAllowedMcpOrigin('http://127.0.0.1:8080', 'sandbox.verifik.co')).toBe(false);
            expect(isAllowedMcpOrigin('https://evil.example', 'localhost')).toBe(false);
            expect(isAllowedMcpOrigin('http://evil.example:8080', 'localhost')).toBe(false);
        });

        it('rejects origins carrying paths, query strings, fragments, or credentials', () => {
            expect(isAllowedMcpOrigin('https://mcp.verifik.co/mcp', 'ai.verifik.co')).toBe(false);
            expect(isAllowedMcpOrigin('https://mcp.verifik.co?foo=1', 'ai.verifik.co')).toBe(false);
            expect(isAllowedMcpOrigin('https://mcp.verifik.co#frag', 'ai.verifik.co')).toBe(false);
            expect(isAllowedMcpOrigin('https://user:pass@mcp.verifik.co', 'ai.verifik.co')).toBe(false);
        });
    });

    describe('validateMcpConnectParams', () => {
        it('validates clean production params and parses scopes', () => {
            expect(
                validateMcpConnectParams({
                    rawMcpOrigin: 'https://mcp.verifik.co',
                    rawTxn: VALID_TXN,
                    rawClientName: 'Google Antigravity',
                    rawScope: 'mcp:read mcp:verify mcp:sandbox unknown:scope',
                    hostHostname: 'ai.verifik.co',
                })
            ).toEqual({
                ok: true,
                mcpOrigin: 'https://mcp.verifik.co',
                txn: VALID_TXN,
                clientName: 'Google Antigravity',
                scopes: ['mcp:read', 'mcp:verify', 'mcp:sandbox'],
                incomingError: '',
            });
        });

        it('rejects missing or malformed txn and untrusted origins', () => {
            expect(
                validateMcpConnectParams({
                    rawMcpOrigin: '',
                    rawTxn: VALID_TXN,
                    hostHostname: 'ai.verifik.co',
                })
            ).toEqual({ ok: false, reason: 'missing_origin' });

            expect(
                validateMcpConnectParams({
                    rawMcpOrigin: 'https://evil.example',
                    rawTxn: VALID_TXN,
                    hostHostname: 'localhost',
                })
            ).toEqual({ ok: false, reason: 'untrusted_origin' });

            expect(
                validateMcpConnectParams({
                    rawMcpOrigin: 'https://mcp.verifik.co',
                    rawTxn: '',
                    hostHostname: 'ai.verifik.co',
                })
            ).toEqual({ ok: false, reason: 'missing_txn' });

            expect(
                validateMcpConnectParams({
                    rawMcpOrigin: 'https://mcp.verifik.co',
                    rawTxn: 'bad_prefix_123',
                    hostHostname: 'ai.verifik.co',
                })
            ).toEqual({ ok: false, reason: 'invalid_txn' });
        });
    });

    describe('parseRequestedMcpScopes & submitMcpConsentForm', () => {
        it('defaults to mcp:read and mcp:verify when scope is empty', () => {
            expect(parseRequestedMcpScopes('')).toEqual(['mcp:read', 'mcp:verify']);
            expect(parseRequestedMcpScopes('invalid')).toEqual(['mcp:read', 'mcp:verify']);
        });

        it('submits a hidden POST form to /oauth/authorize for approval and denial', () => {
            expect(buildMcpAuthorizeEndpoint('https://mcp.verifik.co/')).toBe(
                'https://mcp.verifik.co/oauth/authorize'
            );

            const appended: any[] = [];
            const submitSpy = vi.fn();
            const fakeDoc = {
                createElement: (tag: string) => {
                    if (tag === 'form') {
                        const inputs: any[] = [];
                        return {
                            method: '',
                            action: '',
                            style: {},
                            inputs,
                            appendChild: (el: any) => inputs.push(el),
                            submit: submitSpy,
                        };
                    }
                    return { type: '', name: '', value: '' };
                },
                body: {
                    appendChild: (el: any) => appended.push(el),
                },
            } as unknown as Document;

            const approveForm: any = submitMcpConsentForm(fakeDoc, {
                mcpOrigin: 'https://mcp.verifik.co',
                txn: VALID_TXN,
                apiToken: 'jwt-secret-value',
                scopes: ['mcp:read', 'mcp:verify'],
                action: 'approve',
            });

            expect(approveForm.method).toBe('POST');
            expect(approveForm.action).toBe('https://mcp.verifik.co/oauth/authorize');
            expect(approveForm.inputs).toEqual([
                { type: 'hidden', name: 'txn', value: VALID_TXN },
                { type: 'hidden', name: 'api_token', value: 'jwt-secret-value' },
                { type: 'hidden', name: 'scope', value: 'mcp:read mcp:verify' },
            ]);

            const handoffForm: any = submitMcpConsentForm(fakeDoc, {
                mcpOrigin: 'https://mcp.verifik.co',
                txn: VALID_TXN,
                handoffCode: 'vh_shortlivedcode',
                scopes: ['mcp:read'],
                action: 'approve',
            });
            expect(handoffForm.inputs).toEqual([
                { type: 'hidden', name: 'txn', value: VALID_TXN },
                { type: 'hidden', name: 'handoff_code', value: 'vh_shortlivedcode' },
                { type: 'hidden', name: 'scope', value: 'mcp:read' },
            ]);

            const compatForm: any = submitMcpConsentForm(fakeDoc, {
                mcpOrigin: 'https://mcp.verifik.co',
                txn: VALID_TXN,
                handoffCode: 'vh_shortlivedcode',
                apiToken: 'jwt-secret-value',
                scopes: ['mcp:read'],
                action: 'approve',
            });
            expect(compatForm.inputs).toEqual([
                { type: 'hidden', name: 'txn', value: VALID_TXN },
                { type: 'hidden', name: 'handoff_code', value: 'vh_shortlivedcode' },
                { type: 'hidden', name: 'api_token', value: 'jwt-secret-value' },
                { type: 'hidden', name: 'scope', value: 'mcp:read' },
            ]);
            expect(submitSpy).toHaveBeenCalledTimes(3);

            const denyForm: any = submitMcpConsentForm(fakeDoc, {
                mcpOrigin: 'https://mcp.verifik.co',
                txn: VALID_TXN,
                action: 'deny',
            });

            expect(denyForm.inputs).toEqual([
                { type: 'hidden', name: 'txn', value: VALID_TXN },
                { type: 'hidden', name: 'action', value: 'deny' },
            ]);
            expect(submitSpy).toHaveBeenCalledTimes(4);
        });
    });
});
