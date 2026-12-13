import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { NavigationEnd, Router } from '@angular/router';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { AuthUtils } from 'app/core/auth/auth.utils';
import { HttpWrapperService } from 'app/core/services/http-wrapper.service';
import { SessionService } from 'app/core/services/session.service';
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
    OnboardingProfilePayload,
    OnboardingProfileRecord,
} from './onboarding-wizard.types';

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

    private _resetState(): void {
        this._settingsFetchedForClientId = null;
        this._draftSyncAttemptedForClientId = null;
        this.settingsMeta.set(null);
        this.settingsChecked.set(false);
        this.completedLocally.set(false);
        this.autoSyncingDraft.set(false);
    }
}
