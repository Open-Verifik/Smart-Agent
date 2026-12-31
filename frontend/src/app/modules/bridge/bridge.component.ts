import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { fuseAnimations } from '@fuse/animations';
import { AuthService } from 'app/core/auth/auth.service';
import { takeReturnPath } from 'app/core/auth/sign-in-door';
import { isStaffSessionRevoked } from 'app/core/auth/session-rejection';
import { isSafeInternalPath } from 'app/core/security/safe-url.util';
import { AuthApiService } from 'app/core/services/auth-api.service';
import { SessionService } from 'app/core/services/session.service';
import { UserService } from 'app/core/user/user.service';
import { User } from 'app/core/user/user.types';
import { environment } from 'environments/environment';
import { firstValueFrom, take } from 'rxjs';
import { isKycIncompleteError, KYC_INCOMPLETE_BRIDGE_MESSAGE } from './bridge-auth-error';
import { confirmOnboardingClearOnAccessOrigin } from './bridge-clear-onboarding';
import {
    BRIDGE_LINK_INVALID_MESSAGE,
    BRIDGE_SESSION_REVOKED_MESSAGE,
    confirmedSessionUser,
    issuedAccessToken,
} from './bridge-session';

/**
 * Bridge Component
 *
 * This component handles SSO authentication from external apps (like verifik-client-panel).
 * It receives a JWT token via query parameters, confirms it with the session API,
 * and only then stores it and shows the signed-in state.
 *
 * Usage:
 * - Final JWT SSO: http://localhost:4201/bridge?token=eyJ...
 * - Access.app handoff (matches client-panel sign-in): /bridge?type=login&token=...
 *
 * Optional query params:
 * - token: Exchange token or final JWT access token (required)
 * - type: When set (e.g. login, onboarding), exchanges via POST v2/auth/project-login;
 *        omit type for legacy final-JWT SSO. Special case: admin-login confirms the
 *        issued client impersonation JWT directly via POST v2/auth/session.
 * - redirect: Path to redirect after auth (default: /home)
 * - user: Base64 encoded user data (optional)
 */
@Component({
    selector: 'app-bridge',
    standalone: true,
    imports: [CommonModule, MatProgressSpinnerModule, MatIconModule, MatButtonModule],
    template: `
        <div
            class="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 relative overflow-hidden"
        >
            <!-- Background Decoration -->
            <div class="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    class="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[120px]"
                ></div>
                <div
                    class="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-purple-500/5 rounded-full blur-[120px]"
                ></div>
            </div>

            <!-- Main Card -->
            <div
                class="relative bg-white/80 backdrop-blur-xl border border-white/40 rounded-[2.5rem] p-12 max-w-md w-full shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)]"
            >
                <!-- Brand Section -->
                <div class="flex flex-col items-center mb-12" [@fadeInTop]>
                    <div class="group relative">
                        <div
                            class="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"
                        ></div>
                        <div
                            class="relative w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-xl mb-6"
                        >
                            <mat-icon class="text-indigo-600 !text-3xl !w-auto !h-auto"
                                >bolt</mat-icon
                            >
                        </div>
                    </div>
                    <h2 class="text-2xl font-black text-slate-900 tracking-tight mb-1">
                        SmartCheck
                    </h2>
                    <div class="flex items-center gap-2">
                        <span class="h-0.5 w-6 bg-indigo-500 rounded-full"></span>
                        <p class="text-[10px] uppercase font-black tracking-[0.3em] text-slate-400">
                            Next Gen AI
                        </p>
                        <span class="h-0.5 w-6 bg-indigo-500 rounded-full"></span>
                    </div>
                </div>

                <!-- Loading State -->
                <div *ngIf="status() === 'loading'" class="text-center" [@fadeIn]>
                    <div class="relative w-20 h-20 mx-auto mb-8">
                        <div
                            class="absolute inset-0 rounded-2xl bg-indigo-50/50 animate-pulse"
                        ></div>
                        <div class="absolute inset-0 flex items-center justify-center">
                            <mat-spinner diameter="32" strokeWidth="3"></mat-spinner>
                        </div>
                    </div>
                    <h1 class="text-xl font-bold text-slate-900 mb-2">Connecting Account</h1>
                    <p class="text-slate-500 text-sm leading-relaxed">
                        Securing your session with Verifik services...
                    </p>
                </div>

                <!-- Success State -->
                <div *ngIf="status() === 'success'" class="text-center" [@fadeIn]>
                    <div
                        class="w-20 h-20 mx-auto mb-8 rounded-full bg-emerald-50 flex items-center justify-center shadow-inner"
                    >
                        <mat-icon class="text-emerald-500 !text-4xl !w-auto !h-auto"
                            >check</mat-icon
                        >
                    </div>
                    <h1 class="text-xl font-bold text-slate-900 mb-2">Welcome Back!</h1>
                    <p class="text-slate-500 text-sm mb-10 leading-relaxed">
                        Identity verified. Your workspace is ready.
                    </p>

                    <div
                        class="inline-flex items-center gap-3 px-6 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl"
                    >
                        <mat-spinner diameter="14" strokeWidth="2.5"></mat-spinner>
                        <span class="text-xs font-bold text-slate-600 uppercase tracking-widest"
                            >Entering in {{ countdown() }}s</span
                        >
                    </div>
                </div>

                <!-- Error State -->
                <div *ngIf="status() === 'error'" class="text-center" [@fadeIn]>
                    <div
                        class="w-20 h-20 mx-auto mb-8 rounded-2xl bg-red-50 flex items-center justify-center"
                    >
                        <mat-icon class="text-red-500 !text-4xl !w-auto !h-auto"
                            >error_outline</mat-icon
                        >
                    </div>
                    <h1
                        class="text-xl font-bold text-slate-900 mb-2 leading-snug"
                        [class.mb-10]="!errorMessage()"
                    >
                        {{ errorTitle() }}
                    </h1>
                    <p *ngIf="errorMessage()" class="text-slate-500 text-sm mb-10 leading-relaxed">
                        {{ errorMessage() }}
                    </p>

                    <button
                        mat-flat-button
                        (click)="goToLogin()"
                        class="w-full !rounded-2xl !py-7 !bg-slate-900 !text-white hover:!bg-slate-800 !shadow-xl !shadow-slate-200/50 transition-all !text-sm font-bold uppercase tracking-widest"
                    >
                        Back to sign-in
                    </button>
                </div>

                <!-- No Token State -->
                <div *ngIf="status() === 'no_token'" class="text-center" [@fadeIn]>
                    <div
                        class="w-20 h-20 mx-auto mb-8 rounded-2xl bg-amber-50 flex items-center justify-center"
                    >
                        <mat-icon class="text-amber-500 !text-4xl !w-auto !h-auto"
                            >lock_person</mat-icon
                        >
                    </div>
                    <h1 class="text-xl font-bold text-slate-900 mb-2">Access Required</h1>
                    <p class="text-slate-500 text-sm mb-10 leading-relaxed">
                        Please access SmartCheck through the Verifik platform.
                    </p>

                    <div class="space-y-4">
                        <a
                            [href]="verifikUrl()"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="block w-full py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:shadow-lg hover:shadow-indigo-200/50 text-white font-bold rounded-2xl transition-all text-sm uppercase tracking-widest text-center shadow-md"
                        >
                            Open Verifik
                        </a>
                        <button
                            mat-button
                            (click)="continueWithoutAuth()"
                            class="w-full !rounded-2xl !py-4 !text-slate-400 hover:!bg-slate-50 !text-xs font-bold uppercase tracking-widest"
                        >
                            Continue as Guest
                        </button>
                    </div>
                </div>
            </div>

            <!-- Footer -->
            <div class="absolute bottom-12 left-0 right-0 text-center">
                <p
                    class="text-[10px] text-slate-400 font-bold tracking-[0.3em] uppercase opacity-60"
                >
                    Trusted Security by Verifik
                </p>
            </div>
        </div>
    `,
    styles: [
        `
            :host {
                display: block;
            }
        `,
    ],
    animations: [fuseAnimations],
})
export class BridgeComponent implements OnInit {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _authService = inject(AuthService);
    private _authApiService = inject(AuthApiService);
    private _userService = inject(UserService);
    private _sessionService = inject(SessionService);
    /** They left from a page of this app, in this tab. */
    private _isBackFromSignIn = false;

    status = signal<'loading' | 'success' | 'error' | 'no_token'>('loading');
    errorTitle = signal<string>('Auth Failed');
    errorMessage = signal<string>('');
    countdown = signal<number>(3);
    verifikUrl = signal<string>(environment.appUrl);

    ngOnInit() {
        void this.runBridge();
        if (!environment.production) {
            console.log('[Bridge] Verifik URL:', this.verifikUrl());
        }
    }

    private _stripQueryParams(): void {
        if (
            typeof window !== 'undefined' &&
            window.location.search &&
            window.history?.replaceState
        ) {
            window.history.replaceState(
                window.history.state,
                typeof document !== 'undefined' ? document.title : '',
                window.location.pathname + window.location.hash
            );
        }
    }

    private _resolveSafeRedirect(rawRedirect: string | null): string {
        if (rawRedirect && isSafeInternalPath(rawRedirect)) {
            return rawRedirect.trim();
        }
        return '/home';
    }

    private async runBridge() {
        const token = this._route.snapshot.queryParamMap.get('token');
        const returnPath = takeReturnPath();
        const redirect = this._resolveSafeRedirect(
            this._route.snapshot.queryParamMap.get('redirect') ?? returnPath
        );
        this._isBackFromSignIn = returnPath !== null;
        const projectTypeRaw = this._route.snapshot.queryParamMap.get('type');
        const onboardingProjectId = this._route.snapshot.queryParamMap.get('projectId');
        const accessOrigin = this._route.snapshot.queryParamMap.get('accessOrigin');

        // Immediately clear sensitive query parameters from the URL bar and browser history.
        this._stripQueryParams();

        if (!token) {
            this.status.set('no_token');
            return;
        }

        try {
            if (projectTypeRaw === null || projectTypeRaw.trim() === '') {
                await this.processFinalJwtAndRedirect(token, redirect);
                return;
            }

            await this.processAccessAppHandoff(token, redirect, projectTypeRaw, onboardingProjectId, accessOrigin);
        } catch (error: unknown) {
            await this.discardUnconfirmedSession();
            this.status.set('error');
            if (isKycIncompleteError(error)) {
                this.errorTitle.set(KYC_INCOMPLETE_BRIDGE_MESSAGE);
                this.errorMessage.set('');
                return;
            }
            if (!environment.production) {
                console.warn('[Bridge] Handoff failed');
            }
            this.showLinkError('rejected');
        }
    }

    /**
     * Access.app → client-panel-compatible exchange, then hydrate session like AppComponent.
     */
    private async processAccessAppHandoff(
        exchangeToken: string,
        redirect: string,
        projectTypeRaw: string,
        onboardingProjectId: string | null = null,
        accessOrigin: string | null = null
    ): Promise<void> {
        if (!environment.production) {
            console.log('[Bridge] Access-app handoff, exchanging token');
        }
        await firstValueFrom(this._authService.signOut(true).pipe(take(1)));

        let accessToken: string;
        if (projectTypeRaw === 'admin-login') {
            // SuperAdmin impersonation (`POST /v2/super-admins/user/token`) already issues a
            // final client JWT; validate JWT structure locally and confirm via `/v2/auth/session`.
            if (!this.isValidJWT(exchangeToken)) {
                await this.discardUnconfirmedSession();
                this.showLinkError('rejected');
                return;
            }
            accessToken = exchangeToken;
        } else {
            const loginResponse = await firstValueFrom(
                this._authService.simulateProjectLogin(exchangeToken, projectTypeRaw).pipe(take(1))
            );
            const newAccess =
                loginResponse?.data?.accessToken ?? loginResponse?.accessToken ?? null;
            if (!newAccess || typeof newAccess !== 'string') {
                await this.discardUnconfirmedSession();
                this.showLinkError('rejected');
                return;
            }
            accessToken = newAccess;
        }

        const hydrated = await this.confirmSession(accessToken);
        if (hydrated === 'ok' && projectTypeRaw === 'onboarding' && onboardingProjectId && accessOrigin) {
            await confirmOnboardingClearOnAccessOrigin(accessOrigin, onboardingProjectId);
        }
        this.finishHydration(hydrated, redirect);
    }

    /**
     * Confirms `token` with the session API before anything is persisted.
     * The bearer is sent on this request only; storage is written after a user payload comes back.
     */
    private async confirmSession(token: string): Promise<'ok' | 'revoked' | 'rejected'> {
        try {
            const res = await firstValueFrom(this._authApiService.getSession(token).pipe(take(1)));
            const user = confirmedSessionUser(res);
            if (!user) {
                await this.discardUnconfirmedSession();
                return 'rejected';
            }

            const confirmedToken = issuedAccessToken(res) ?? token;
            this._authService.accessToken = confirmedToken;
            this._userService.applySessionResponse({
                data: {
                    user: user as User,
                    accessToken: confirmedToken,
                },
            });
            this._sessionService.resetReloadTracking();
            return 'ok';
        } catch (error: unknown) {
            await this.discardUnconfirmedSession();
            if (!environment.production) {
                console.warn('[Bridge] Session confirmation failed');
            }
            return isStaffSessionRevoked(error) ? 'revoked' : 'rejected';
        }
    }

    /** Drops a handoff that the backend did not confirm, including any staged Web2 session. */
    private async discardUnconfirmedSession(): Promise<void> {
        await firstValueFrom(this._authService.signOut(true).pipe(take(1)));
        this._sessionService.handleSessionExpired({
            clearWeb2Only: true,
            silent: true,
        });
    }

    private finishHydration(result: 'ok' | 'revoked' | 'rejected', redirect: string): void {
        if (result === 'ok') {
            this.startSuccessCountdownAndRedirect(redirect);
            return;
        }
        this.showLinkError(result);
    }

    private showLinkError(result: 'revoked' | 'rejected'): void {
        this.status.set('error');
        this.errorMessage.set('');
        this.errorTitle.set(
            result === 'revoked' ? BRIDGE_SESSION_REVOKED_MESSAGE : BRIDGE_LINK_INVALID_MESSAGE
        );
    }

    /** Legacy SSO: incoming token is already the client JWT */
    private async processFinalJwtAndRedirect(token: string, redirect: string): Promise<void> {
        if (!this.isValidJWT(token)) {
            this.showLinkError('rejected');
            return;
        }

        const currentToken = localStorage.getItem('accessToken');
        if (currentToken && currentToken !== token) {
            if (!environment.production) {
                console.log('[Bridge] New token detected, switching user context');
            }
            await firstValueFrom(this._authService.signOut(true).pipe(take(1)));
        }

        // Always hydrate user profile from the authenticated session endpoint (never trust `?user=` JSON).
        const hydrated = await this.confirmSession(token);
        this.finishHydration(hydrated, redirect);
    }

    private startSuccessCountdownAndRedirect(redirect: string): void {
        // The door already told them they are in.
        if (this._isBackFromSignIn) {
            void this._router.navigateByUrl(redirect, { replaceUrl: true });
            return;
        }

        this.status.set('success');
        this.startRedirectOnlyCountdown(redirect);
    }

    private startRedirectOnlyCountdown(redirect: string): void {
        const interval = setInterval(() => {
            this.countdown.update((v) => v - 1);
            if (this.countdown() <= 0) {
                clearInterval(interval);
                void this._router.navigateByUrl(redirect);
            }
        }, 800);
    }

    private isValidJWT(token: string): boolean {
        // Basic JWT structure validation
        const parts = token.split('.');
        if (parts.length !== 3) return false;

        try {
            // Try to decode the payload (handle URL-safe base64)
            const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
            const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
            const payload = JSON.parse(atob(padded));
            // Check if token is expired
            if (payload.exp && payload.exp * 1000 < Date.now()) {
                throw new Error('Token has expired');
            }
            return true;
        } catch (e) {
            return false;
        }
    }

    goToLogin() {
        this._sessionService.openSignIn();
    }

    continueWithoutAuth() {
        this._router.navigate(['/home']);
    }
}
