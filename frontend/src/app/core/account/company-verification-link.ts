/**
 * Settings deep-link resolution for the KYB company-verification panel.
 * The panel stays available only when my-kyb reports `kybOnboardingEnabled`.
 */

export interface CompanyVerificationLinkState {
    kybOnboardingEnabled: boolean;
    /** True once `/v2/business-registrations/my-kyb` has returned a body. */
    kybStatusKnown: boolean;
    kybStatusLoading: boolean;
    isAuthenticated: boolean;
    sessionHydrated: boolean;
}

/**
 * True while a direct `/settings/company-verification` visit must wait.
 * my-kyb is loaded after session hydrate; resolving the alias before that
 * would send KYB accounts to General.
 */
export function shouldDeferCompanyVerificationDeepLink(state: CompanyVerificationLinkState): boolean {
    if (state.kybOnboardingEnabled || state.kybStatusKnown) {
        return false;
    }
    if (state.kybStatusLoading) {
        return true;
    }
    return state.isAuthenticated && !state.sessionHydrated;
}

/**
 * Map a settings URL slug to a panel id.
 * `company-verification` falls back to `general` when the KYB panel is hidden.
 */
export function settingsPanelIdForSlug(
    slug: string,
    slugToPanel: Readonly<Record<string, string>>,
    companyVerificationVisible: boolean
): string {
    if (slug === 'company-verification' && !companyVerificationVisible) {
        return 'general';
    }
    return slugToPanel[slug] || slug;
}
