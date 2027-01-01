import { describe, expect, it } from 'vitest';
import {
    flowStatusTranslationKey,
    isNumericStepValue,
    safeLoginSettings,
    safeOauth,
} from './smart-access-setup-draft.util';

describe('smart-access-setup-draft.util display helpers', () => {
    it('maps known flow statuses to localized keys and leaves custom ones empty', () => {
        expect(flowStatusTranslationKey('active', 'smartEnrollProjects.list')).toBe('smartEnrollProjects.list.active');
        expect(flowStatusTranslationKey('ACTIVE', 'smartAccessProjects.list')).toBe('smartAccessProjects.list.active');
        expect(flowStatusTranslationKey('paused', 'smartEnrollProjects.list')).toBe('smartEnrollProjects.list.paused');
        expect(flowStatusTranslationKey(undefined, 'smartEnrollProjects.list')).toBe('smartEnrollProjects.list.draft');
        expect(flowStatusTranslationKey('archived', 'smartEnrollProjects.list')).toBe('');
    });

    it('detects legacy numeric funnel step values safely', () => {
        expect(isNumericStepValue('2')).toBe(true);
        expect(isNumericStepValue(' 4 ')).toBe(true);
        expect(isNumericStepValue('5')).toBe(true);
        expect(isNumericStepValue('document')).toBe(false);
        expect(isNumericStepValue('')).toBe(false);
        expect(isNumericStepValue(undefined)).toBe(false);
    });

    it('keeps the HumanID billing option and defaults to per active user', () => {
        expect(safeLoginSettings({ humanIdBilling: 'per_check' })['humanIdBilling']).toBe('per_check');
        expect(safeLoginSettings({})['humanIdBilling']).toBe('active_user');
        expect(safeLoginSettings({ humanIdBilling: 'free' })['humanIdBilling']).toBe('active_user');
    });

    it('keeps the sign-in page settings and leaves out the ones never chosen', () => {
        const chosen = { neutralSignInMessages: false, rememberLastSignIn: false, signInDesign: 'door' };

        expect(safeLoginSettings(chosen)).toMatchObject(chosen);
        for (const key of Object.keys(chosen)) expect(safeLoginSettings({})).not.toHaveProperty(key);
        expect(safeLoginSettings({ signInDesign: 'window' })).not.toHaveProperty('signInDesign');
    });

    it('preserves allowDirectHumanIdInput and allowPasskeys in safeLoginSettings', () => {
        const res = safeLoginSettings({
            allowDirectHumanIdInput: true,
            allowPasskeys: true,
            email: false,
            magicLink: true,
        });
        expect(res['allowDirectHumanIdInput']).toBe(true);
        expect(res['allowPasskeys']).toBe(true);
        expect(res['magicLink']).toBe(true);
    });

    it('keeps the combined sign-in only with both of its methods, and leaves it out when unknown', () => {
        const on = { allowPasskeys: true, humanId: true, combinedSignIn: 'passkey_and_humanid', combinedSignInFirstPasskey: true };
        expect(safeLoginSettings(on)).toMatchObject({
            combinedSignIn: 'passkey_and_humanid',
            combinedSignInFirstPasskey: true,
        });
        expect(safeLoginSettings({ ...on, humanId: false })['combinedSignIn']).toBe('off');
        expect(safeLoginSettings({ ...on, allowPasskeys: false })['combinedSignIn']).toBe('off');
        expect(safeLoginSettings({ ...on, combinedSignIn: 'other' })['combinedSignIn']).toBe('off');
        expect('combinedSignIn' in safeLoginSettings({ allowPasskeys: true, humanId: true })).toBe(false);
    });

    it('deduplicates valid HTTP/HTTPS redirectUris in safeOauth', () => {
        const res = safeOauth({
            enabled: true,
            redirectUris: [
                'http://localhost:4200/smart-access-callback',
                'http://localhost:4200/smart-access-callback',
                'javascript:alert(1)',
                'https://app.example.com/callback',
            ],
        });
        expect(res).not.toBeNull();
        expect(res?.['enabled']).toBe(true);
        expect(res?.['redirectUris']).toEqual([
            'http://localhost:4200/smart-access-callback',
            'https://app.example.com/callback',
        ]);
    });
});
