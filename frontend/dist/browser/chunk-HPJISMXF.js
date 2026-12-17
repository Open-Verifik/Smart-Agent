// src/app/core/account/company-verification-link.ts
function shouldDeferCompanyVerificationDeepLink(state) {
  if (state.kybOnboardingEnabled || state.kybStatusKnown) {
    return false;
  }
  if (state.kybStatusLoading) {
    return true;
  }
  return state.isAuthenticated && !state.sessionHydrated;
}
function settingsPanelIdForSlug(slug, slugToPanel, companyVerificationVisible) {
  if (slug === "company-verification" && !companyVerificationVisible) {
    return "general";
  }
  return slugToPanel[slug] || slug;
}

export {
  shouldDeferCompanyVerificationDeepLink,
  settingsPanelIdForSlug
};
//# sourceMappingURL=chunk-HPJISMXF.js.map
