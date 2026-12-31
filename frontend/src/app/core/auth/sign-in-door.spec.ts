import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { keepReturnPath, signInDoorUrl, takeReturnPath } from './sign-in-door';

describe('sign-in door', () => {
    beforeEach(() => {
        const items = new Map<string, string>();

        vi.stubGlobal('sessionStorage', {
            getItem: (key: string) => items.get(key) ?? null,
            removeItem: (key: string) => items.delete(key),
            setItem: (key: string, value: string) => items.set(key, value),
        });
    });
    afterEach(() => vi.unstubAllGlobals());

    it('opens the door of the project, whatever design it saved', () => {
        expect(signInDoorUrl('https://sandbox-access.verifik.co/', 'abc')).toBe(
            'https://sandbox-access.verifik.co/sign-in/abc?style=door'
        );
    });

    it('brings the person back once to the page they left', () => {
        keepReturnPath('/pricing?plan=pro#top');

        expect(takeReturnPath()).toBe('/pricing?plan=pro#top');
        expect(takeReturnPath()).toBeNull();
    });

    it('never leads outside the app', () => {
        for (const path of ['//evil.example', 'https://evil.example', '/\\evil.example', 'javascript:alert(1)']) {
            keepReturnPath(path);
            expect(takeReturnPath()).toBeNull();
        }
    });

    it('forgets the page after an hour, and survives a broken value', () => {
        keepReturnPath('/chat', 0);
        expect(takeReturnPath(60 * 60 * 1000)).toBeNull();

        sessionStorage.setItem('verifik_sign_in_return', '{');
        expect(takeReturnPath()).toBeNull();
    });
});
