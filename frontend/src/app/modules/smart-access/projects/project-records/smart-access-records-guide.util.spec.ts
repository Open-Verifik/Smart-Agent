import { describe, expect, it } from 'vitest';
import {
    SMART_ACCESS_DEVELOPER_TABS,
    buildEnrichedLoginRecord,
    buildSmartAccessEmailOtpCurl,
    buildSmartAccessMagicLinkCurl,
    buildSmartAccessMcpConfigJson,
    buildSmartAccessOidcEndpoints,
    resolveActiveAuthMethodKeys,
    resolveRecordsViewState,
    resolveSmartAccessHostedUrl,
    resolveSmartAccessMcpUrl,
    resolveSmartAccessWebhookState,
    smartAccessRecordStatusClass,
} from './smart-access-records-guide.util';

describe('smart-access-records-guide.util', () => {
    it('distinguishes true empty state from filtered empty and populated states', () => {
        expect(
            resolveRecordsViewState({ loading: true, errorKey: null, total: 0, activeFilterCount: 0, rowCount: 0 })
        ).toBe('loading');
        expect(
            resolveRecordsViewState({ loading: false, errorKey: 'err', total: 0, activeFilterCount: 0, rowCount: 0 })
        ).toBe('error');
        expect(
            resolveRecordsViewState({ loading: false, errorKey: null, total: 0, activeFilterCount: 0, rowCount: 0 })
        ).toBe('true_empty');
        expect(
            resolveRecordsViewState({ loading: false, errorKey: null, total: 0, activeFilterCount: 1, rowCount: 0 })
        ).toBe('filtered_empty');
        expect(
            resolveRecordsViewState({ loading: false, errorKey: null, total: 5, activeFilterCount: 0, rowCount: 5 })
        ).toBe('populated');
    });

    it('builds project-scoped Hosted URL, API snippets, OIDC endpoints, and MCP JSON cleanly', () => {
        expect(resolveSmartAccessHostedUrl('https://access.verifik.co/', '69ebc89c')).toBe(
            'https://access.verifik.co/sign-in/69ebc89c'
        );
        expect(resolveSmartAccessHostedUrl(undefined, '69ebc89c')).toBe(
            'https://access.verifik.co/sign-in/69ebc89c'
        );
        expect(resolveSmartAccessMcpUrl('https://ai.verifik.co/')).toBe('https://ai.verifik.co/mcp');

        const emailCurl = buildSmartAccessEmailOtpCurl({
            apiUrl: 'https://api.verifik.co/',
            projectId: 'proj_123',
            projectFlowId: 'flow_456',
        });
        expect(emailCurl).toContain('https://api.verifik.co/v2/email-validations');
        expect(emailCurl).toContain('"project": "proj_123"');
        expect(emailCurl).toContain('"projectFlow": "flow_456"');

        const magicCurl = buildSmartAccessMagicLinkCurl({
            apiUrl: 'https://api.verifik.co',
            projectId: 'proj_123',
        });
        expect(magicCurl).toContain('/v3/auth/magic-link/send');
        expect(magicCurl).toContain('YOUR_PROJECT_FLOW_ID');

        const oidc = buildSmartAccessOidcEndpoints({ apiUrl: 'https://staging-api.verifik.co' });
        expect(oidc.discoveryUrl).toBe('https://staging-api.verifik.co/v3/oidc/.well-known/openid-configuration');
        expect(oidc.jwksUri).toBe('https://staging-api.verifik.co/v3/oidc/.well-known/jwks.json');

        const mcpJson = JSON.parse(buildSmartAccessMcpConfigJson({ mcpUrl: 'https://ai.verifik.co/mcp' }));
        expect(mcpJson.mcpServers['verifik-smartaccess'].url).toBe('https://ai.verifik.co/mcp');
        expect(SMART_ACCESS_DEVELOPER_TABS).toEqual(['hosted', 'api', 'oidc', 'webhooks', 'mcp']);
    });

    it('resolves webhook configuration, active auth methods, and status badge styles', () => {
        expect(resolveSmartAccessWebhookState(null, { integrations: { webhook: 'https://hooks.dev/sa' } } as any)).toEqual({
            configured: true,
            active: false,
            url: 'https://hooks.dev/sa',
            hasSecret: false,
        });

        expect(
            resolveActiveAuthMethodKeys({
                email: true,
                allowPasskeys: true,
                magicLink: true,
                mfaPolicy: 'required',
            })
        ).toEqual([
            'smartAccessProjects.developerKit.methodEmailOtp',
            'smartAccessProjects.detail.passkeys',
            'smartAccessProjects.detail.magicLink.badge',
            'smartAccessProjects.detail.mfa.badge_required',
        ]);

        expect(smartAccessRecordStatusClass('COMPLETED')).toContain('emerald');
        expect(smartAccessRecordStatusClass('FAILED')).toContain('red');
        expect(smartAccessRecordStatusClass('STARTED')).toContain('blue');
    });

    it('enriches login records with correlated session, geo, device, risk score, and failure reason', () => {
        const nowIso = '2026-12-10T16:00:00.000Z';
        const enriched = buildEnrichedLoginRecord(
            {
                _id: 'log_1',
                status: 'FAILED',
                type: 'faceLiveness',
                accessMode: 'faceLiveness',
                authUser: 'usr_1',
                authSession: 'ses_1',
                createdAt: nowIso,
                biometricValidation: { livenessScore: 0.41, failedReason: 'liveness_below_threshold' },
                accessControlLog: {
                    city: 'Austin',
                    country: 'US',
                    lat: '30.26',
                    lng: '-97.74',
                },
            },
            [
                {
                    _id: 'ses_1',
                    jti: 'jti_1',
                    status: 'revoked',
                    expiresAt: '2026-12-11T16:00:00.000Z',
                    ipAddress: '203.0.113.42',
                    userAgent: 'Mozilla/5.0 Chrome/131.0',
                    deviceInfo: { browser: 'Chrome', os: 'macOS', device: 'desktop' },
                    amr: ['bio', 'face'],
                    acr: 'aal2',
                    createdAt: nowIso,
                },
            ],
            [
                {
                    _id: 'risk_1',
                    authUser: 'usr_1',
                    ipAddress: '203.0.113.42',
                    fingerprintHash: 'fp_abc123456789',
                    decision: 'challenge',
                    botScore: 0.82,
                    attackModeActive: true,
                    triggeredPolicies: [{ policy: 'botDetection', action: 'challenge', reason: 'automated_ua' }],
                    createdAt: nowIso,
                },
            ],
            [
                {
                    _id: 'dev_1',
                    fingerprintHash: 'fp_abc123456789',
                    deviceLabel: 'Chrome on macOS',
                    status: 'trusted',
                    duplicatedDevice: true,
                },
            ]
        );

        expect(enriched.ipAddress).toBe('203.0.113.42');
        expect(enriched.geoLabel).toBe('Austin, US');
        expect(enriched.deviceSummary).toBe('Chrome on macOS');
        expect(enriched.fingerprintHash).toBe('fp_abc123456789');
        expect(enriched.amr).toEqual(['bio', 'face']);
        expect(enriched.acr).toBe('aal2');
        expect(enriched.botScore).toBe(0.82);
        expect(enriched.riskDecision).toBe('challenge');
        expect(enriched.attackModeActive).toBe(true);
        expect(enriched.failureReason).toBe('liveness_below_threshold');
    });
});
