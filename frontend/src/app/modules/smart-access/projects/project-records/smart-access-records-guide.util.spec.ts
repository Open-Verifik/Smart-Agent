import { describe, expect, it } from 'vitest';
import {
    SMART_ACCESS_DEVELOPER_TABS,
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
        expect(resolveSmartAccessHostedUrl('https://access.app/', '69ebc89c')).toBe(
            'https://access.app/sign-in/69ebc89c'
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
});
