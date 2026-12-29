import { describe, expect, it } from 'vitest';
import {
    countActiveLoginMethods,
    evaluateSmartAccessReadiness,
    isValidDetailTab,
    resolveDetailTabForFragment,
    unconfirmedOldRedirectUrl,
} from './smart-access-project-readiness.util';

describe('smart-access-project-readiness.util', () => {
    it('maps deep-link fragments and validates detail tab names accurately', () => {
        expect(isValidDetailTab('overview')).toBe(true);
        expect(isValidDetailTab('integrations')).toBe(true);
        expect(isValidDetailTab('invalid')).toBe(false);

        expect(resolveDetailTabForFragment('webhooks')).toBe('integrations');
        expect(resolveDetailTabForFragment('oidc')).toBe('integrations');
        expect(resolveDetailTabForFragment('mcp')).toBe('integrations');
        expect(resolveDetailTabForFragment('protection')).toBe('security');
        expect(resolveDetailTabForFragment('step-up-playground')).toBe('security');
        expect(resolveDetailTabForFragment('preview')).toBe('auth');
        expect(resolveDetailTabForFragment('usage')).toBe('usage');
        expect(resolveDetailTabForFragment('')).toBeNull();
    });

    it('reports incomplete draft projects with exact next essential step', () => {
        const res = evaluateSmartAccessReadiness({
            project: { _id: 'p1', currentStep: 1, lastStep: 2 },
            flow: {
                _id: 'f1',
                type: 'login',
                status: 'draft',
                loginSettings: { email: false, phone: false },
                integrations: { redirectUrl: '', webhook: null },
                security: { source: null },
            },
            incompleteWizard: true,
        });

        expect(res.essentialDone).toBe(0);
        expect(res.essentialTotal).toBe(4);
        expect(res.essentialPct).toBe(0);
        expect(res.isLaunchReady).toBe(false);
        expect(res.nextEssential?.id).toBe('methods');
        expect(res.recommendedDone).toBe(0);
    });

    it('marks Launch Ready when all 4 essentials pass even if optional OIDC is off', () => {
        const res = evaluateSmartAccessReadiness({
            project: {
                _id: 'p2',
                currentStep: 4,
                lastStep: 4,
                branding: { logo: 'https://cdn.example.com/logo.png' },
            },
            flow: {
                _id: 'f2',
                type: 'login',
                status: 'active',
                loginSettings: { email: true, allowPasskeys: true, mfaPolicy: 'optional' },
                integrations: { redirectUrl: 'https://app.acme.dev/callback', webhook: 'wh-1' },
                security: { source: 'NONE' },
            },
            webhookSigning: {
                projectFlowId: 'f2',
                projectId: 'p2',
                webhookId: 'wh-1',
                webhookName: 'Acme Hook',
                webhookUrl: 'https://api.acme.dev/hook',
                webhookActive: true,
                hasSigningSecret: true,
                signingSecretPreview: 'whsec_••••••••9f1a',
                subscribedEvents: [],
                availableEvents: [],
            },
            oidcConfig: null,
            incompleteWizard: false,
        });

        expect(countActiveLoginMethods({ email: true, allowPasskeys: true })).toBe(2);
        expect(res.essentialDone).toBe(4);
        expect(res.essentialPct).toBe(100);
        expect(res.isLaunchReady).toBe(true);
        expect(res.nextEssential).toBeNull();
        expect(res.recommendedDone).toBe(3); // branding + webhook + mfaPolicy
    });

    it('offers the old saved address only while there is no current one', () => {
        const old = 'https://old.example.com';

        expect(unconfirmedOldRedirectUrl({ _id: 'f1', redirectUrl: old })).toBe(old);
        expect(unconfirmedOldRedirectUrl({ _id: 'f1', redirectUrl: ` ${old} `, integrations: { redirectUrl: '' } })).toBe(old);
        expect(unconfirmedOldRedirectUrl({ _id: 'f1', redirectUrl: old, integrations: { redirectUrl: 'https://new.example.com' } })).toBe('');
        expect(unconfirmedOldRedirectUrl({ _id: 'f1' })).toBe('');
        expect(unconfirmedOldRedirectUrl(null)).toBe('');
    });
});
