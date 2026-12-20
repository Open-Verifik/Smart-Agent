import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { NavigationEnd, Router } from '@angular/router';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { AuthUtils } from 'app/core/auth/auth.utils';
import { HttpWrapperService } from 'app/core/services/http-wrapper.service';
import { SessionService } from 'app/core/services/session.service';
import {
    APP_LANG_STORAGE_KEY,
    normalizeToSupportedLang,
} from 'app/core/transloco/initial-language.util';
import { UserService } from 'app/core/user/user.service';
import { environment } from 'environments/environment';
import { Observable, of } from 'rxjs';
import { catchError, filter, map, take, tap } from 'rxjs/operators';
import {
    clearGuestOnboardingDraft,
    evaluateGuestDraftAutoSync,
    isInvitedStaffUser,
    isSuperAdminOrImpersonating,
    isWizardExcludedRoute,
    persistOnboardingWorkspaceHints,
    readGuestOnboardingDraft,
    resolveSmartLandingRoute,
    saveGuestOnboardingDraft,
    shouldShowOnboardingGate,
} from './onboarding-wizard.logic';
import {
    OnboardingClientSettingsLike,
    OnboardingPrimaryGoal,
    OnboardingProfilePayload,
    OnboardingProfileRecord,
    OnboardingRecommendedTierKey,
} from './onboarding-wizard.types';

export const ONBOARDING_FUNNEL_SID_STORAGE_KEY = 'verifik_onboarding_funnel_sid';
export const ONBOARDING_FUNNEL_STARTED_STORAGE_KEY = 'verifik_onboarding_funnel_started';

export type OnboardingFunnelEventName =
    | 'wizard_started'
    | 'step_completed'
    | 'clicked_smart_enroll'
    | 'clicked_reports_b2c'
    | 'synced_authenticated';

export interface OnboardingFunnelEventInput {
    event: OnboardingFunnelEventName;
    step?: number | null;
    primaryGoal?: OnboardingPrimaryGoal | string | null;
    primaryCountry?: string | null;
    recommendedTier?: OnboardingRecommendedTierKey | string | null;
    isGuest?: boolean;
    lang?: string | null;
}

export interface OnboardingFunnelEventPayload {
    sessionHash: string;
    event: OnboardingFunnelEventName;
    step?: number;
    primaryGoal?: OnboardingPrimaryGoal;
    primaryCountry?: string;
    recommendedTier?: OnboardingRecommendedTierKey;
    isGuest: boolean;
    lang?: string;
}

const ALLOWED_FUNNEL_EVENTS = new Set<OnboardingFunnelEventName>([
    'wizard_started',
    'step_completed',
    'clicked_smart_enroll',
    'clicked_reports_b2c',
    'synced_authenticated',
]);

const ALLOWED_FUNNEL_GOALS = new Set<OnboardingPrimaryGoal>([
    'smart_check_api',
    'full_kyc',
    'full_kyb',
    'vehicle_api',
    'vehicle_report_b2c',
    'smart_access_auth',
]);

const ALLOWED_FUNNEL_TIERS = new Set<OnboardingRecommendedTierKey>([
    'free_plan',
    'smartBasic',
    'smartPlus',
    'smartBusiness',
    'smartEnterprise',
]);

/**
 * Generates a random, zero-PII anonymous funnel session identifier (UUID v4).
 * Never derives from email, phone, name, user ID, or IP.
 */
export function generateOnboardingFunnelSessionId(): string {
    const cryptoObj = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;
    if (cryptoObj) {
        if (typeof cryptoObj.randomUUID === 'function') {
            return cryptoObj.randomUUID();
        }
        if (typeof cryptoObj.getRandomValues === 'function') {
            const bytes = new Uint8Array(16);
            cryptoObj.getRandomValues(bytes);
            bytes[6] = (bytes[6] & 0x0f) | 0x40;
            bytes[8] = (bytes[8] & 0x3f) | 0x80;
            const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
            return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
        }
    }
    const randHex = (len: number) =>
        Array.from({ length: len }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    return `${randHex(8)}-${randHex(4)}-4${randHex(3)}-8${randHex(3)}-${randHex(12)}`;
}

/**
 * Reads or creates the anonymous funnel session ID in sessionStorage
 * (`verifik_onboarding_funnel_sid`). Safe when sessionStorage is unavailable or throws.
 */
export function getOrCreateOnboardingFunnelSessionId(
    storage?: Pick<Storage, 'getItem' | 'setItem'> | null
): string {
    const resolvedStorage =
        storage !== undefined
            ? storage
            : typeof sessionStorage !== 'undefined'
              ? sessionStorage
              : null;

    if (resolvedStorage) {
        try {
            const existing = resolvedStorage.getItem(ONBOARDING_FUNNEL_SID_STORAGE_KEY)?.trim();
            if (existing && existing.length >= 8 && existing.length <= 128 && !existing.includes('@')) {
                return existing;
            }
        } catch {
            // ignore storage errors
        }
    }

    const created = generateOnboardingFunnelSessionId();

    if (resolvedStorage) {
        try {
            resolvedStorage.setItem(ONBOARDING_FUNNEL_SID_STORAGE_KEY, created);
        } catch {
            // ignore storage errors
        }
    }

    return created;
}

/**
 * Strictly constructs a zero-PII funnel telemetry payload containing ONLY the
 * allowlisted schema keys: `{ sessionHash, event, step, primaryGoal, primaryCountry, recommendedTier, isGuest, lang }`.
 */
export function buildZeroPiiFunnelEventPayload(
    input: OnboardingFunnelEventInput,
    options: {
        sessionHash: string;
        defaultIsGuest?: boolean;
        defaultLang?: string | null;
    }
): OnboardingFunnelEventPayload | null {
    if (!input || !ALLOWED_FUNNEL_EVENTS.has(input.event)) {
        return null;
    }

    const sessionHash = String(options.sessionHash || '').trim();
    if (!sessionHash || sessionHash.length > 128 || sessionHash.includes('@')) {
        return null;
    }

    const payload: OnboardingFunnelEventPayload = {
        sessionHash,
        event: input.event,
        isGuest: typeof input.isGuest === 'boolean' ? input.isGuest : Boolean(options.defaultIsGuest),
    };

    if (
        typeof input.step === 'number' &&
        Number.isInteger(input.step) &&
        input.step >= 1 &&
        input.step <= 5
    ) {
        payload.step = input.step;
    }

    if (
        typeof input.primaryGoal === 'string' &&
        ALLOWED_FUNNEL_GOALS.has(input.primaryGoal as OnboardingPrimaryGoal)
    ) {
        payload.primaryGoal = input.primaryGoal as OnboardingPrimaryGoal;
    }

    if (typeof input.primaryCountry === 'string') {
        const trimmedCountry = input.primaryCountry.trim();
        if (
            trimmedCountry.length > 0 &&
            trimmedCountry.length <= 80 &&
            !trimmedCountry.includes('@') &&
            !/\d/.test(trimmedCountry)
        ) {
            payload.primaryCountry = trimmedCountry;
        }
    }

    if (
        typeof input.recommendedTier === 'string' &&
        ALLOWED_FUNNEL_TIERS.has(input.recommendedTier as OnboardingRecommendedTierKey)
    ) {
        payload.recommendedTier = input.recommendedTier as OnboardingRecommendedTierKey;
    }

    const normalizedLang = normalizeToSupportedLang(input.lang ?? options.defaultLang ?? null);
    if (normalizedLang) {
        payload.lang = normalizedLang;
    }

    return payload;
}

/**
 * Fire-and-forget dispatcher to POST ${apiUrl}/v2/onboarding/funnel-event.
 * Strictly swallows both synchronous throws and async Observable errors.
 */
export function dispatchOnboardingFunnelEvent(
    postFn: (url: string, body: OnboardingFunnelEventPayload) => Observable<unknown>,
    apiUrl: string,
    payload: OnboardingFunnelEventPayload
): Observable<null> {
    const base = String(apiUrl || '').replace(/\/+$/, '');
    const url = `${base}/v2/onboarding/funnel-event`;

    try {
        return postFn(url, payload).pipe(
            take(1),
            map(() => null),
            catchError(() => of(null))
        );
    } catch {
        return of(null);
    }
}

@Injectable({ providedIn: 'root' })
export class OnboardingWizardService {
    private readonly _router = inject(Router);
    private readonly _accountEnv = inject(AccountEnvironmentService);
    private readonly _userService = inject(UserService);
    private readonly _sessionService = inject(SessionService);
    private readonly _httpWrapper = inject(HttpWrapperService);
    private readonly _matDialog = inject(MatDialog);

    private _settingsFetchedForClientId: string | null = null;
    private _draftSyncAttemptedForClientId: string | null = null;
    private _authModalPending = false;
    private _funnelSessionId: string | null = null;
    private _wizardStartedTracked = false;

    readonly currentUrl = signal<string>(
        typeof window !== 'undefined' ? window.location.pathname : this._router.url || '/'
    );
    readonly settingsMeta = signal<OnboardingClientSettingsLike | null>(null);
    readonly settingsChecked = signal<boolean>(false);
    readonly completedLocally = signal<boolean>(false);
    readonly authModalOpen = signal<boolean>(false);
    readonly autoSyncingDraft = signal<boolean>(false);

    readonly isGuest = computed<boolean>(() => !this._accountEnv.isAuthenticated());

    readonly shouldShowWizard = computed<boolean>(() => {
        const isAuthenticated = this._accountEnv.isAuthenticated();
        const user = this._accountEnv.accountSnapshot() as any;
        const jwtPayload = this._readJwtPayload();
        const hasPendingSessionToken =
            !isAuthenticated &&
            !this._accountEnv.sessionHydrated() &&
            this._hasValidStoredAccessToken();

        return shouldShowOnboardingGate({
            isAuthenticated,
            sessionHydrated: this._accountEnv.sessionHydrated(),
            settingsChecked: this.settingsChecked(),
            completedLocally: this.completedLocally(),
            currentUrl: this.currentUrl(),
            hasPendingSessionToken,
            authModalOpen: this.authModalOpen(),
            autoSyncingDraft: this.autoSyncingDraft(),
            user,
            settingsMeta: this.settingsMeta(),
            jwtPayload,
        });
    });

    constructor() {
        this._router.events
            .pipe(
                filter((event): event is NavigationEnd => event instanceof NavigationEnd),
                takeUntilDestroyed()
            )
            .subscribe((event) => {
                this.currentUrl.set(event.urlAfterRedirects || event.url || '/');
            });

        this._sessionService.sessionExpired$
            .pipe(takeUntilDestroyed())
            .subscribe((expired) => {
                if (expired) {
                    this._resetState();
                }
            });

        // Whenever an authenticated business client hydrates without completedAt,
        // fetch GET /v2/client-settings ONCE to inspect onboardingBypassEligible / legacy flags.
        effect(() => {
            const isAuth = this._accountEnv.isAuthenticated();
            const hydrated = this._accountEnv.sessionHydrated();
            const url = this.currentUrl();
            const user = this._accountEnv.accountSnapshot() as any;

            if (!isAuth || !user) {
                this._resetState();
                return;
            }

            if (!hydrated || isWizardExcludedRoute(url)) {
                return;
            }

            const jwtPayload = this._readJwtPayload();
            if (isSuperAdminOrImpersonating(user, jwtPayload) || isInvitedStaffUser(user, jwtPayload)) {
                this.settingsChecked.set(true);
                return;
            }

            const embeddedSettings = (user.settings ?? user.clientSettings ?? null) as OnboardingClientSettingsLike | null;
            if (
                embeddedSettings?.onboardingProfile?.completedAt ||
                embeddedSettings?.onboardingBypassEligible === true ||
                embeddedSettings?.hasActiveLegacyPlan === true ||
                embeddedSettings?.hasPriorActivity === true
            ) {
                this.settingsMeta.set(embeddedSettings);
                this.settingsChecked.set(true);
                if (embeddedSettings?.onboardingProfile) {
                    persistOnboardingWorkspaceHints(embeddedSettings.onboardingProfile);
                }
                return;
            }

            const clientId = String(user._id || user.id || '');
            if (!clientId) {
                this.settingsChecked.set(true);
                return;
            }

            if (this._settingsFetchedForClientId === clientId) {
                return;
            }

            this._settingsFetchedForClientId = clientId;
            this._fetchClientSettingsMeta(clientId);
        });

        // Seamless post-signup / post-login auto-sync for guest onboarding drafts
        effect(() => {
            const isAuth = this._accountEnv.isAuthenticated();
            const hydrated = this._accountEnv.sessionHydrated();
            const checked = this.settingsChecked();
            const user = this._accountEnv.accountSnapshot() as any;
            const meta = this.settingsMeta();

            if (!isAuth || !hydrated || !checked || !user) {
                return;
            }

            const draft = readGuestOnboardingDraft();
            if (!draft) {
                return;
            }

            const decision = evaluateGuestDraftAutoSync({
                isAuthenticated: isAuth,
                sessionHydrated: hydrated,
                settingsChecked: checked,
                user,
                settingsMeta: meta,
                jwtPayload: this._readJwtPayload(),
                draft,
            });

            if (decision === 'discard') {
                clearGuestOnboardingDraft();
                return;
            }

            if (decision !== 'sync') {
                return;
            }

            const clientId = String(user._id || user.id || 'authenticated');
            if (this._draftSyncAttemptedForClientId === clientId) {
                return;
            }
            this._draftSyncAttemptedForClientId = clientId;

            this.autoSyncingDraft.set(true);
            this.saveOnboardingProfile(draft.payload).subscribe({
                next: () => {
                    clearGuestOnboardingDraft();
                    this.autoSyncingDraft.set(false);
                    this.trackFunnelEvent({
                        event: 'synced_authenticated',
                        step: 5,
                        primaryGoal: draft.payload.primaryGoal,
                        primaryCountry: draft.payload.primaryCountry ?? null,
                        recommendedTier: draft.payload.recommendedTier ?? null,
                        isGuest: false,
                        lang: this._readCurrentLang(),
                    });
                    const target = resolveSmartLandingRoute(
                        draft.payload.primaryGoal,
                        draft.payload.primaryCountry
                    );
                    void this._router.navigate(target.commands, {
                        queryParams: target.queryParams,
                    });
                },
                error: (err) => {
                    console.warn('[OnboardingWizardService] Auto-sync of guest draft failed:', err);
                    this.autoSyncingDraft.set(false);
                },
            });
        });
    }

    /**
     * Returns (or lazily generates) the anonymous, zero-PII session ID stored in
     * sessionStorage under `verifik_onboarding_funnel_sid`.
     */
    getFunnelSessionId(): string {
        if (!this._funnelSessionId) {
            this._funnelSessionId = getOrCreateOnboardingFunnelSessionId();
        }
        return this._funnelSessionId;
    }

    /**
     * Fire-and-forget anonymous funnel telemetry helper posting to
     * POST ${apiUrl}/v2/onboarding/funnel-event. Never sends PII and strictly
     * swallows all errors so it never blocks UI or tests.
     */
    trackFunnelEvent(payload: OnboardingFunnelEventInput): void {
        const sanitized = buildZeroPiiFunnelEventPayload(payload, {
            sessionHash: this.getFunnelSessionId(),
            defaultIsGuest: this.isGuest(),
            defaultLang: this._readCurrentLang(),
        });

        if (!sanitized) {
            return;
        }

        dispatchOnboardingFunnelEvent(
            (url, body) => this._httpWrapper.sendRequest('post', url, body),
            environment.apiUrl,
            sanitized
        ).subscribe();
    }

    /**
     * Emits `wizard_started` at most once per browser session when the onboarding
     * wizard opens for a guest or unprofiled client.
     */
    trackWizardStartedOnce(lang?: string | null): boolean {
        if (this._wizardStartedTracked) {
            return false;
        }

        if (typeof sessionStorage !== 'undefined') {
            try {
                if (sessionStorage.getItem(ONBOARDING_FUNNEL_STARTED_STORAGE_KEY) === '1') {
                    this._wizardStartedTracked = true;
                    return false;
                }
            } catch {
                // ignore storage errors
            }
        }

        this._wizardStartedTracked = true;

        if (typeof sessionStorage !== 'undefined') {
            try {
                sessionStorage.setItem(ONBOARDING_FUNNEL_STARTED_STORAGE_KEY, '1');
            } catch {
                // ignore storage errors
            }
        }

        this.trackFunnelEvent({
            event: 'wizard_started',
            step: 1,
            isGuest: this.isGuest(),
            lang: lang ?? this._readCurrentLang(),
        });

        return true;
    }

    /**
     * Saves the guest's answers to localStorage (`verifik_guest_onboarding_draft`)
     * so they are automatically synced after SmartEnroll signup or sign-in.
     */
    saveGuestDraft(payload: OnboardingProfilePayload): void {
        saveGuestOnboardingDraft(payload);
        persistOnboardingWorkspaceHints({
            ...payload,
            completedAt: null,
        });
    }

    /**
     * Opens Smart-Agent's AuthModalComponent cleanly above/instead of the guest wizard
     * so returning users can sign in without being trapped.
     */
    openSignInModal(draftPayload?: OnboardingProfilePayload | null): void {
        if (draftPayload) {
            this.saveGuestDraft(draftPayload);
        }

        if (this._authModalPending || this.authModalOpen()) {
            return;
        }

        this._authModalPending = true;
        this.authModalOpen.set(true);

        void import('app/layout/common/auth-modal/auth-modal.component')
            .then(({ AuthModalComponent }) => {
                this._authModalPending = false;
                const dialogRef = this._matDialog.open(AuthModalComponent, {
                    id: 'verifik-onboarding-auth-modal',
                    panelClass: 'auth-modal-dialog',
                    width: '400px',
                    maxWidth: '100vw',
                    autoFocus: false,
                });
                dialogRef.afterClosed().subscribe(() => {
                    this.authModalOpen.set(false);
                });
            })
            .catch((err) => {
                console.error('[OnboardingWizardService] Failed to open AuthModalComponent:', err);
                this._authModalPending = false;
                this.authModalOpen.set(false);
            });
    }

    /**
     * Persists the completed 5-step onboarding profile via PUT /v2/client-settings/onboarding-profile,
     * updates cached session settings + localStorage Postman pins, and unlocks the workspace.
     */
    saveOnboardingProfile(
        payload: OnboardingProfilePayload
    ): Observable<OnboardingClientSettingsLike> {
        const url = `${environment.apiUrl}/v2/client-settings/onboarding-profile`;

        return this._httpWrapper.sendRequest('put', url, payload).pipe(
            take(1),
            map((response: any) => (response?.data ?? response ?? {}) as OnboardingClientSettingsLike),
            tap((updatedSettings) => {
                const profile: OnboardingProfileRecord = {
                    ...(updatedSettings?.onboardingProfile ?? {}),
                    primaryGoal: updatedSettings?.onboardingProfile?.primaryGoal ?? payload.primaryGoal,
                    userStage: updatedSettings?.onboardingProfile?.userStage ?? payload.userStage,
                    targetCountries:
                        updatedSettings?.onboardingProfile?.targetCountries ?? payload.targetCountries,
                    primaryCountry:
                        updatedSettings?.onboardingProfile?.primaryCountry ?? payload.primaryCountry,
                    targetEndpointCategories:
                        updatedSettings?.onboardingProfile?.targetEndpointCategories ??
                        payload.targetEndpointCategories,
                    targetEndpoints:
                        updatedSettings?.onboardingProfile?.targetEndpoints ?? payload.targetEndpoints,
                    expectedMonthlyVolume:
                        updatedSettings?.onboardingProfile?.expectedMonthlyVolume ??
                        payload.expectedMonthlyVolume,
                    expectedMonthlyCount:
                        updatedSettings?.onboardingProfile?.expectedMonthlyCount ??
                        payload.expectedMonthlyCount,
                    recommendedTier:
                        updatedSettings?.onboardingProfile?.recommendedTier ?? payload.recommendedTier,
                    isCompanyConfirmed:
                        updatedSettings?.onboardingProfile?.isCompanyConfirmed ??
                        payload.isCompanyConfirmed ??
                        true,
                    completedAt:
                        updatedSettings?.onboardingProfile?.completedAt ?? new Date().toISOString(),
                };

                const mergedSettings: OnboardingClientSettingsLike = {
                    ...(this.settingsMeta() ?? {}),
                    ...updatedSettings,
                    sandboxMode:
                        payload.enableSandbox === true
                            ? true
                            : updatedSettings?.sandboxMode ?? this.settingsMeta()?.sandboxMode,
                    onboardingProfile: profile,
                };

                this.settingsMeta.set(mergedSettings);
                this.settingsChecked.set(true);
                this.completedLocally.set(true);

                persistOnboardingWorkspaceHints(profile);
                this._patchCachedUserSettings(mergedSettings);
            })
        );
    }

    /**
     * Records an early B2C / personal-report redirect to reports.verifik.co without
     * dismissing the unavoidable gate inside Smart-Agent. No-ops cleanly in guest mode.
     */
    recordReportsHandoff(
        payload: OnboardingProfilePayload
    ): Observable<OnboardingClientSettingsLike | null> {
        if (this.isGuest()) {
            return of(null);
        }

        const url = `${environment.apiUrl}/v2/client-settings/onboarding-profile`;
        return this._httpWrapper.sendRequest('put', url, payload).pipe(
            take(1),
            map((response: any) => (response?.data ?? response ?? null) as OnboardingClientSettingsLike | null),
            tap((updated) => {
                if (updated) {
                    const merged: OnboardingClientSettingsLike = {
                        ...(this.settingsMeta() ?? {}),
                        ...updated,
                    };
                    this.settingsMeta.set(merged);
                    this._patchCachedUserSettings(merged);
                }
            }),
            catchError((err) => {
                console.warn('[OnboardingWizardService] Failed to log reports handoff:', err);
                return of(null);
            })
        );
    }

    private _fetchClientSettingsMeta(clientId: string): void {
        const url = `${environment.apiUrl}/v2/client-settings`;
        this._httpWrapper
            .sendRequest('get', url, {
                where_client: clientId,
                findOne: 'true',
            })
            .pipe(
                take(1),
                map((res: any) => {
                    const raw = res?.data ?? res;
                    if (Array.isArray(raw)) {
                        return (raw[0] ?? null) as OnboardingClientSettingsLike | null;
                    }
                    return (raw && typeof raw === 'object' ? raw : null) as OnboardingClientSettingsLike | null;
                }),
                catchError((err) => {
                    console.warn('[OnboardingWizardService] Failed to check client settings:', err);
                    return of(null);
                })
            )
            .subscribe((meta) => {
                if (meta) {
                    this.settingsMeta.set(meta);
                    if (meta.onboardingProfile) {
                        persistOnboardingWorkspaceHints(meta.onboardingProfile);
                    }
                    this._patchCachedUserSettings(meta);
                }
                this.settingsChecked.set(true);
            });
    }

    private _patchCachedUserSettings(settings: OnboardingClientSettingsLike): void {
        const current = this._accountEnv.accountSnapshot();
        if (!current) {
            return;
        }
        const mergedSettings = {
            ...(current.settings ?? {}),
            ...settings,
        };
        const updatedUser = {
            ...current,
            settings: mergedSettings,
            clientSettings: {
                ...(current.clientSettings ?? {}),
                ...settings,
            },
        } as any;

        this._accountEnv.accountSnapshot.set(updatedUser);
        this._userService.user = updatedUser;

        try {
            const raw = localStorage.getItem('verifik_account');
            const existing = raw ? JSON.parse(raw) : {};
            localStorage.setItem(
                'verifik_account',
                JSON.stringify({
                    ...existing,
                    settings: mergedSettings,
                    clientSettings: updatedUser.clientSettings,
                })
            );
        } catch {
            // ignore storage errors
        }
    }

    private _hasValidStoredAccessToken(): boolean {
        if (typeof localStorage === 'undefined') {
            return false;
        }
        try {
            const token = localStorage.getItem('accessToken') || '';
            return Boolean(token) && AuthUtils.accessTokenStillValid(token);
        } catch {
            return false;
        }
    }

    private _readJwtPayload(): Record<string, unknown> | null {
        if (typeof localStorage === 'undefined') {
            return null;
        }
        try {
            const token = localStorage.getItem('accessToken') || '';
            return token ? AuthUtils.getJwtPayload(token) : null;
        } catch {
            return null;
        }
    }

    private _readCurrentLang(): string {
        if (typeof localStorage !== 'undefined') {
            try {
                const stored = normalizeToSupportedLang(localStorage.getItem(APP_LANG_STORAGE_KEY));
                if (stored) {
                    return stored;
                }
            } catch {
                // ignore storage errors
            }
        }

        if (typeof document !== 'undefined' && document.documentElement?.lang) {
            const docLang = normalizeToSupportedLang(document.documentElement.lang);
            if (docLang) {
                return docLang;
            }
        }

        return 'en';
    }

    private _resetState(): void {
        this._settingsFetchedForClientId = null;
        this._draftSyncAttemptedForClientId = null;
        this.settingsMeta.set(null);
        this.settingsChecked.set(false);
        this.completedLocally.set(false);
        this.autoSyncingDraft.set(false);
    }
}
