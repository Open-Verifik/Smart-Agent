import { describe, expect, it } from 'vitest';
import {
    buildSigningConfigAfterConnect,
    countLinkedFlows,
    defaultWebhookLabel,
    isValidWebhookUrl,
    linkedProjectNames,
    normalizeWebhookUrl,
} from './smart-access-webhook-connect.util';

describe('smart-access-webhook-connect.util', () => {
    it('validates HTTP/HTTPS webhook callback URLs strictly after trimming', () => {
        expect(normalizeWebhookUrl('  https://api.acme.dev/hooks/auth  ')).toBe('https://api.acme.dev/hooks/auth');
        expect(isValidWebhookUrl('https://api.acme.dev/hooks/auth')).toBe(true);
        expect(isValidWebhookUrl('http://localhost:8080/webhooks/verifik')).toBe(true);
        expect(isValidWebhookUrl('ftp://files.acme.dev/hook')).toBe(false);
        expect(isValidWebhookUrl('not-a-url')).toBe(false);
        expect(isValidWebhookUrl('   ')).toBe(false);
    });

    it('derives concise default webhook labels within the 40-character backend limit', () => {
        expect(defaultWebhookLabel('')).toBe('SmartAccess Auth Webhook');
        expect(defaultWebhookLabel('WIWO KYC')).toBe('WIWO KYC · Auth Webhook');
        expect(defaultWebhookLabel('Enterprise Fintech Customer Verification Portal')).toHaveLength(40);
    });

    it('counts unique linked project flows and extracts populated project names cleanly', () => {
        const hook = {
            _id: 'wh-shared',
            name: 'Global Hook',
            url: 'https://api.acme.dev/hook',
            projectFlow: [
                { _id: 'flow-1', project: { _id: 'p1', name: 'Project Alpha' } },
                { _id: 'flow-2', project: { _id: 'p2', name: 'Project Beta' } },
                { _id: 'flow-1', project: { _id: 'p1', name: 'Project Alpha' } },
            ],
        };
        expect(countLinkedFlows(hook)).toBe(2);
        expect(linkedProjectNames(hook)).toEqual(['Project Alpha', 'Project Beta']);
        expect(countLinkedFlows({ _id: 'wh-empty', projectFlow: [] })).toBe(0);
    });

    it('merges linked webhook details into SmartAccessWebhookSigningConfig cleanly', () => {
        const merged = buildSigningConfigAfterConnect({
            current: {
                projectFlowId: 'flow-1',
                projectId: 'proj-1',
                webhookId: null,
                webhookName: '',
                webhookUrl: '',
                webhookActive: false,
                hasSigningSecret: false,
                signingSecretPreview: '',
                subscribedEvents: ['auth.login.succeeded'],
                availableEvents: ['auth.login.succeeded', 'auth.session.revoked'],
            },
            projectFlowId: 'flow-1',
            projectId: 'proj-1',
            webhook: {
                _id: 'wh-9',
                name: 'WIWO KYC · Auth Webhook',
                url: 'https://api.wiwo.io/webhooks/verifik',
                isActive: true,
            },
            signingSecretPreview: 'whsec_••••••••9f1a',
        });

        expect(merged.webhookId).toBe('wh-9');
        expect(merged.webhookUrl).toBe('https://api.wiwo.io/webhooks/verifik');
        expect(merged.webhookActive).toBe(true);
        expect(merged.hasSigningSecret).toBe(true);
        expect(merged.signingSecretPreview).toBe('whsec_••••••••9f1a');
        expect(merged.subscribedEvents).toEqual(['auth.login.succeeded']);
    });
});
