// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    confirmOnboardingClearOnAccessOrigin,
    isTrustedAccessClearOrigin,
    isValidOnboardingProjectId,
} from './bridge-clear-onboarding';

afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.body.innerHTML = '';
});

describe('bridge-clear-onboarding', () => {
    it('accepts trusted https Verifik access origins and rejects untrusted origins', () => {
        expect(isTrustedAccessClearOrigin('https://access.verifik.co', true)).toBe('https://access.verifik.co');
        expect(isTrustedAccessClearOrigin('https://sandbox-access.verifik.co', true)).toBe(
            'https://sandbox-access.verifik.co'
        );
        expect(isTrustedAccessClearOrigin('https://staging-access.verifik.co', true)).toBe(
            'https://staging-access.verifik.co'
        );
        expect(isTrustedAccessClearOrigin('http://access.verifik.co', true)).toBeNull();
        expect(isTrustedAccessClearOrigin('https://access.verifik.co.evil.com', true)).toBeNull();
        expect(isTrustedAccessClearOrigin('https://evil.example', true)).toBeNull();
        expect(isTrustedAccessClearOrigin('javascript:alert(1)', true)).toBeNull();
        expect(isTrustedAccessClearOrigin('http://localhost:4200', true)).toBeNull();
        expect(isTrustedAccessClearOrigin('http://localhost:4200', false)).toBe('http://localhost:4200');
    });

    it('validates onboarding projectId format', () => {
        expect(isValidOnboardingProjectId('6266193db77ccc8111730c90')).toBe('6266193db77ccc8111730c90');
        expect(isValidOnboardingProjectId('')).toBeNull();
        expect(isValidOnboardingProjectId('../etc')).toBeNull();
    });

    it('mounts hidden iframe, posts clear message to trusted origin, and resolves true on done', async () => {
        const postMessage = vi.fn();
        const promise = confirmOnboardingClearOnAccessOrigin(
            'https://sandbox-access.verifik.co',
            '6266193db77ccc8111730c90',
            1000
        );

        const iframe = document.querySelector('iframe') as HTMLIFrameElement;
        expect(iframe).toBeTruthy();
        expect(iframe.src).toBe('https://sandbox-access.verifik.co/assets/clear-onboarding-session.html');

        Object.defineProperty(iframe, 'contentWindow', { value: { postMessage }, configurable: true });

        // Ignore messages from untrusted origin
        window.dispatchEvent(
            new MessageEvent('message', {
                origin: 'https://evil.example',
                data: { type: 'verifik:clear-onboarding-ready' },
            })
        );
        expect(postMessage).not.toHaveBeenCalled();

        // Trusted ready triggers clear postMessage
        window.dispatchEvent(
            new MessageEvent('message', {
                origin: 'https://sandbox-access.verifik.co',
                data: { type: 'verifik:clear-onboarding-ready' },
            })
        );
        expect(postMessage).toHaveBeenCalledWith(
            { type: 'verifik:clear-onboarding-session', projectId: '6266193db77ccc8111730c90' },
            'https://sandbox-access.verifik.co'
        );

        // Trusted done resolves true and removes iframe
        window.dispatchEvent(
            new MessageEvent('message', {
                origin: 'https://sandbox-access.verifik.co',
                data: { type: 'verifik:clear-onboarding-done', cleared: true },
            })
        );

        await expect(promise).resolves.toBe(true);
        expect(document.querySelector('iframe')).toBeNull();
    });

    it('resolves false without blocking if iframe times out', async () => {
        vi.useFakeTimers();
        const promise = confirmOnboardingClearOnAccessOrigin(
            'https://sandbox-access.verifik.co',
            '6266193db77ccc8111730c90',
            200
        );
        vi.advanceTimersByTime(250);
        await expect(promise).resolves.toBe(false);
        expect(document.querySelector('iframe')).toBeNull();
    });
});
