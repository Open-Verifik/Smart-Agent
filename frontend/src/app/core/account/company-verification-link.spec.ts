import { describe, expect, it } from 'vitest';
import {
    settingsPanelIdForSlug,
    shouldDeferCompanyVerificationDeepLink,
    type CompanyVerificationLinkState,
} from './company-verification-link';

const slugToPanel: Record<string, string> = {
    profile: 'profile',
    'company-verification': 'company_verification',
    general: 'general',
};

const settledHidden: CompanyVerificationLinkState = {
    kybOnboardingEnabled: false,
    kybStatusKnown: true,
    kybStatusLoading: false,
    isAuthenticated: true,
    sessionHydrated: true,
};

describe('settings company-verification deep link', () => {
    it('keeps the company verification panel when KYB onboarding is enabled', () => {
        expect(settingsPanelIdForSlug('company-verification', slugToPanel, true)).toBe(
            'company_verification'
        );
    });

    it('falls back to general when the company verification panel is hidden', () => {
        expect(settingsPanelIdForSlug('company-verification', slugToPanel, false)).toBe('general');
    });

    it('leaves other settings slugs unchanged', () => {
        expect(settingsPanelIdForSlug('profile', slugToPanel, false)).toBe('profile');
        expect(settingsPanelIdForSlug('general', slugToPanel, false)).toBe('general');
    });

    it('waits for my-kyb before treating an enabled account as hidden', () => {
        expect(
            shouldDeferCompanyVerificationDeepLink({
                ...settledHidden,
                kybOnboardingEnabled: false,
                kybStatusKnown: false,
                kybStatusLoading: true,
            })
        ).toBe(true);
        expect(
            shouldDeferCompanyVerificationDeepLink({
                ...settledHidden,
                kybOnboardingEnabled: false,
                kybStatusKnown: false,
                kybStatusLoading: false,
                sessionHydrated: false,
            })
        ).toBe(true);
    });

    it('does not defer once KYB onboarding is enabled or my-kyb has settled', () => {
        expect(
            shouldDeferCompanyVerificationDeepLink({
                ...settledHidden,
                kybOnboardingEnabled: true,
                kybStatusKnown: true,
            })
        ).toBe(false);
        expect(shouldDeferCompanyVerificationDeepLink(settledHidden)).toBe(false);
    });
});
