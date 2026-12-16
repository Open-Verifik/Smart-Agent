import {
  PaymentService
} from "./chunk-ZGJZPJFV.js";
import {
  MatSnackBar
} from "./chunk-IEDGIT2X.js";
import {
  UserService
} from "./chunk-DWI6MM5S.js";
import {
  SessionService
} from "./chunk-4RMNSJRL.js";
import {
  HttpWrapperService
} from "./chunk-3TKOBACE.js";
import {
  MatDialog
} from "./chunk-Q6MQA5OI.js";
import {
  TranslocoService,
  takeUntilDestroyed
} from "./chunk-MTVFKSFA.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  Injectable,
  catchError,
  computed,
  finalize,
  inject,
  of,
  setClassMetadata,
  signal,
  take,
  ɵɵdefineInjectable
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/core/account/account-environment.service.ts
var AccountEnvironmentService = class _AccountEnvironmentService {
  constructor() {
    this._sessionService = inject(SessionService);
    this._userService = inject(UserService);
    this._httpWrapper = inject(HttpWrapperService);
    this._paymentService = inject(PaymentService);
    this._matDialog = inject(MatDialog);
    this._transloco = inject(TranslocoService);
    this._snackBar = inject(MatSnackBar);
    this.isAuthenticated = signal(false);
    this.accountSnapshot = signal(null);
    this.sandboxToggleLoading = signal(false);
    this.verifyCompanyLoading = signal(false);
    this.kybStatus = signal(null);
    this.kybStatusLoading = signal(false);
    this.tier1StripDismissed = signal(false);
    this._kybLoadedForClientId = null;
    this.sessionHydrated = signal(false);
    this.kybOnboardingEnabled = computed(() => this.kybStatus()?.kybOnboardingEnabled === true);
    this.kybRegistration = computed(() => this.kybStatus()?.businessRegistration ?? null);
    this.kybTier = computed(() => {
      const status = this.kybStatus();
      if (status?.effectiveKybTier) {
        return status.effectiveKybTier;
      }
      return this.accountSnapshot()?.canRecharge === true ? "legacy_kyc" : "none";
    });
    this.isLegacyKycClient = computed(() => this.kybTier() === "legacy_kyc");
    this.isTier1Standard = computed(() => this.kybTier() === "tier1_standard");
    this.isTier2Full = computed(() => this.kybTier() === "tier2_full");
    this.kybChangesRequested = computed(() => this.kybRegistration()?.status === "CHANGES_REQUESTED");
    this.showVerifyStrip = computed(() => this.sessionHydrated() && this.isAuthenticated() && this.accountSnapshot()?.canRecharge === false && this.accountSnapshot()?.approvalRequestStatus !== "approved");
    this.verifyStripPendingReview = computed(() => {
      if (!this.isAuthenticated() || this.accountSnapshot()?.canRecharge !== false) {
        return false;
      }
      if (this.kybChangesRequested()) {
        return false;
      }
      if (this.accountSnapshot()?.approvalRequestStatus === "requested") {
        return true;
      }
      const status = this.kybRegistration()?.status;
      return this.kybOnboardingEnabled() && (status === "NEEDS_MANUAL_VERIFICATION" || status === "PENDING_REPRESENTATIVES");
    });
    this.showTier1UpgradeStrip = computed(() => this.sessionHydrated() && this.isAuthenticated() && !this.tier1StripDismissed() && this.kybOnboardingEnabled() && this.kybTier() === "tier1_standard" && this.kybRegistration()?.status !== "COMPLETED");
    this.showSandboxStrip = computed(() => this.isAuthenticated() && this._isSandboxModeActive());
    this.isSandboxModeActive = computed(() => this._isSandboxModeActive());
    this.productionModeOn = computed(() => this.isAuthenticated() && this.accountSnapshot()?.canRecharge === true && !this._isSandboxModeActive());
    this.productionToggleDisabled = computed(() => this.sandboxToggleLoading() || this.accountSnapshot()?.canRecharge !== true || !this.accountSnapshot()?.settings?._id);
    this._refreshAuthState();
    this._hydrateFromStorage();
    this._userService.user$.pipe(takeUntilDestroyed()).subscribe((user) => {
      if (user) {
        this.accountSnapshot.set(user);
        if (typeof user.canRecharge === "boolean") {
          this.sessionHydrated.set(true);
          const clientId = String(user._id || "");
          if (clientId && this._kybLoadedForClientId !== clientId) {
            this._kybLoadedForClientId = clientId;
            this.loadKybStatus();
          }
        }
      } else {
        this.accountSnapshot.set(null);
        this.sessionHydrated.set(false);
        this.kybStatus.set(null);
        this._kybLoadedForClientId = null;
      }
      this._refreshAuthState();
    });
    this._sessionService.sessionExpired$.pipe(takeUntilDestroyed()).subscribe((expired) => {
      if (!expired) {
        return;
      }
      this.accountSnapshot.set(null);
      this.sessionHydrated.set(false);
      this.kybStatus.set(null);
      this._kybLoadedForClientId = null;
      this._refreshAuthState();
    });
  }
  /** Refresh session user (settings.sandboxMode, canRecharge, etc.) from API. */
  syncUser() {
    if (!this._sessionService.hasValidAuthentication()) {
      return;
    }
    this._userService.get().pipe(take(1), catchError(() => of(null))).subscribe((user) => {
      if (user) {
        this.accountSnapshot.set(user);
        this._userService.user = user;
        this.sessionHydrated.set(true);
      }
      this._refreshAuthState();
    });
    this.loadKybStatus();
  }
  /** Called after AppComponent session restore so sandbox UI hydrates immediately. */
  onSessionSynced(user) {
    if (user) {
      this.accountSnapshot.set(user);
      this.sessionHydrated.set(true);
      const clientId = String(user._id || "");
      if (!clientId || this._kybLoadedForClientId !== clientId) {
        if (clientId)
          this._kybLoadedForClientId = clientId;
        this.loadKybStatus();
      }
    }
    this._refreshAuthState();
  }
  /** Fetches current KYB tier & business registration dossier without failing unauthenticated/legacy callers. */
  loadKybStatus() {
    if (!this._sessionService.hasValidAuthentication() || this.kybStatusLoading() || typeof this._paymentService?.getMyKyb !== "function") {
      return;
    }
    this.kybStatusLoading.set(true);
    this._paymentService.getMyKyb().pipe(take(1), finalize(() => this.kybStatusLoading.set(false)), catchError(() => of(null))).subscribe((response) => {
      if (response?.data) {
        this.kybStatus.set(response.data);
      }
    });
  }
  dismissTier1Strip() {
    this.tier1StripDismissed.set(true);
  }
  /**
   * Called when the Production slide-toggle changes.
   * productionOn = true  → sandboxMode false  (live checks active).
   * productionOn = false → sandboxMode true   (sandbox).
   */
  toggleProductionMode(productionOn) {
    const settingsId = this.accountSnapshot()?.settings?._id;
    if (!settingsId || this.sandboxToggleLoading()) {
      return;
    }
    const sandboxMode = !productionOn;
    this.sandboxToggleLoading.set(true);
    const url = `${environment.apiUrl}/v2/client-settings/${settingsId}`;
    this._httpWrapper.sendRequest("put", url, { sandboxMode }).pipe(take(1), finalize(() => this.sandboxToggleLoading.set(false)), catchError((err) => {
      console.error("[AccountEnvironmentService] Failed to update sandbox mode:", err);
      this._snackBar.open(this._transloco.translate("accountEnv.errors.updateFailed"), void 0, { duration: 4e3 });
      return of(null);
    })).subscribe((res) => {
      if (!res) {
        return;
      }
      this._persistSandboxMode(sandboxMode);
      this._userService.get().pipe(take(1), catchError(() => of(null))).subscribe((fresh) => {
        if (fresh) {
          this.accountSnapshot.set(fresh);
        }
      });
    });
  }
  openSandboxInfoModal() {
    import("./chunk-BYHDU5LM.js").then(({ SandboxModeInfoModalComponent }) => {
      this._matDialog.open(SandboxModeInfoModalComponent, {
        panelClass: "sandbox-info-modal-dialog",
        maxWidth: "520px"
      });
    });
  }
  startCompanyVerification() {
    import("./chunk-BAJGTW6H.js").then(({ IdentityVerificationInfoModalComponent }) => {
      const dialogRef = this._matDialog.open(IdentityVerificationInfoModalComponent, {
        panelClass: "identity-verification-info-modal-dialog",
        maxWidth: "520px"
      });
      dialogRef.afterClosed().subscribe((result) => {
        if (result === "verify") {
          this.executeCompanyVerification();
        }
      });
    });
  }
  executeCompanyVerification(options) {
    if (this.verifyCompanyLoading()) {
      return;
    }
    if (this.kybOnboardingEnabled() && !this.isLegacyKycClient()) {
      this.openKybFlowDirectly(Boolean(options?.forceNew));
      return;
    }
    this._executeLegacyKycVerification();
  }
  /** Opens or resumes the KYB short-link portal directly (used by Tier 1 strip and Settings KYB panel). */
  openKybFlowDirectly(forceNew = false) {
    if (this.verifyCompanyLoading()) {
      return;
    }
    this.verifyCompanyLoading.set(true);
    this._paymentService.resumeKYB({ origin: environment.kycBaseUrl, forceNew }).pipe(take(1), finalize(() => this.verifyCompanyLoading.set(false)), catchError((err) => {
      const code = String(err?.error?.message || err?.error?.code || "");
      if (err?.status === 503 || code.includes("verifik_kyb_project_not_configured")) {
        this._executeLegacyKycVerification();
        return of(null);
      }
      console.error("[AccountEnvironmentService] resume-kyb failed:", err);
      this._snackBar.open(this._transloco.translate("accountEnv.errors.verifyFailed"), void 0, { duration: 4e3 });
      return of(null);
    })).subscribe((response) => {
      const verifyUrl = response?.data?.verifyUrl;
      if (!verifyUrl) {
        return;
      }
      window.open(verifyUrl, "_blank", "noopener,noreferrer");
      this.loadKybStatus();
    });
  }
  _executeLegacyKycVerification() {
    if (this.verifyCompanyLoading()) {
      return;
    }
    this.verifyCompanyLoading.set(true);
    this._paymentService.resumeKYC().pipe(take(1), finalize(() => this.verifyCompanyLoading.set(false)), catchError((err) => {
      console.error("[AccountEnvironmentService] resume-kyc failed:", err);
      this._snackBar.open(this._transloco.translate("accountEnv.errors.verifyFailed"), void 0, { duration: 4e3 });
      return of(null);
    })).subscribe((response) => {
      if (!response) {
        return;
      }
      const data = response.data;
      if (data?.alreadyCompleted || !data?.path && data?.canRecharge === true) {
        this._snackBar.open(this._transloco.translate("accountEnv.verifyUnlocked"), void 0, { duration: 4e3 });
        this.syncUser();
        return;
      }
      if (data?.path && environment.kycBaseUrl) {
        window.open(`${environment.kycBaseUrl}${data.path}`, "_blank", "noopener,noreferrer");
      }
    });
  }
  _refreshAuthState() {
    this.isAuthenticated.set(this._sessionService.hasValidAuthentication());
  }
  _isSandboxModeActive() {
    const settings = this.accountSnapshot()?.settings;
    if (settings?._id) {
      return settings.sandboxMode === true;
    }
    const token = localStorage.getItem("accessToken");
    if (!token)
      return false;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.mode === "sandbox";
    } catch {
      return false;
    }
  }
  _hydrateFromStorage() {
    const raw = localStorage.getItem("verifik_account");
    if (!raw || raw === "undefined" || raw === "null") {
      return;
    }
    try {
      this.accountSnapshot.set(JSON.parse(raw));
    } catch {
    }
  }
  _persistSandboxMode(sandboxMode) {
    const raw = localStorage.getItem("verifik_account");
    if (!raw || raw === "undefined" || raw === "null") {
      return;
    }
    try {
      const prev = JSON.parse(raw);
      const settings = __spreadProps(__spreadValues({}, prev.settings ?? {}), { sandboxMode });
      const merged = __spreadProps(__spreadValues({}, prev), { settings });
      localStorage.setItem("verifik_account", JSON.stringify(merged));
      this._userService.user = merged;
      this.accountSnapshot.set(merged);
    } catch {
    }
  }
  static {
    this.\u0275fac = function AccountEnvironmentService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccountEnvironmentService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AccountEnvironmentService, factory: _AccountEnvironmentService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountEnvironmentService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  AccountEnvironmentService
};
//# sourceMappingURL=chunk-T73DI7DQ.js.map
