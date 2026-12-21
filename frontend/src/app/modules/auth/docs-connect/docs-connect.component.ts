import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { AuthService } from 'app/core/auth/auth.service';
import { SessionService } from 'app/core/services/session.service';
import {
    buildDocsAuthPayload,
    deliverDocsAuthMessage,
    extractAccountEmail,
    validateDocsConnectParams,
} from './docs-connect-security';

type ConnectViewState = 'invalid' | 'sign_in' | 'consent' | 'connected' | 'fallback_copy';

@Component({
    selector: 'app-docs-connect',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './docs-connect.component.html',
    styleUrl: './docs-connect.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocsConnectComponent implements OnInit {
    private readonly _route = inject(ActivatedRoute);
    private readonly _sessionService = inject(SessionService);
    private readonly _authService = inject(AuthService);
    private readonly _accountEnv = inject(AccountEnvironmentService);
    private readonly _matDialog = inject(MatDialog);

    readonly viewState = signal<ConnectViewState>('consent');
    readonly errorMessage = signal<string>('');
    readonly targetOrigin = signal<string>('');
    readonly stateNonce = signal<string>('');
    readonly accountEmail = signal<string | null>(null);
    readonly activeToken = signal<string>('');
    readonly sandboxMode = signal<boolean>(false);
    readonly copied = signal<boolean>(false);
    readonly openingAuth = signal<boolean>(false);

    readonly targetHostname = computed(() => {
        const raw = this.targetOrigin();
        if (!raw) return 'docs.verifik.co';
        try {
            return new URL(raw).host || 'docs.verifik.co';
        } catch {
            return 'docs.verifik.co';
        }
    });

    readonly accountInitials = computed(() => {
        const email = this.accountEmail();
        if (!email) return 'VK';
        const localPart = email.split('@')[0] || '';
        const tokens = localPart.split(/[._-]+/).filter(Boolean);
        if (tokens.length >= 2) {
            return (tokens[0][0] + tokens[1][0]).toUpperCase();
        }
        return (localPart.slice(0, 2) || 'VK').toUpperCase();
    });

    ngOnInit(): void {
        // Defense-in-depth against clickjacking: never render token consent inside an iframe
        try {
            if (typeof window !== 'undefined' && window.self !== window.top) {
                this.viewState.set('invalid');
                this.errorMessage.set(
                    'Security block: Verifik Docs authentication cannot run inside an embedded frame.'
                );
                return;
            }
        } catch {
            this.viewState.set('invalid');
            this.errorMessage.set(
                'Security block: Verifik Docs authentication cannot run inside an embedded frame.'
            );
            return;
        }

        const params = this._route.snapshot.queryParamMap;
        const validation = validateDocsConnectParams(params.get('origin'), params.get('state'));

        if (validation.ok === false) {
            this.viewState.set('invalid');
            const reason = 'reason' in validation ? validation.reason : 'untrusted_origin';
            this.errorMessage.set(this._describeValidationError(reason));
            return;
        }

        if ('origin' in validation) {
            this.targetOrigin.set(validation.origin);
            this.stateNonce.set(validation.state);
        }
        this._syncSessionState();
    }

    openSignIn(): void {
        if (this.openingAuth()) {
            return;
        }
        this.openingAuth.set(true);

        void import('app/layout/common/auth-modal/auth-modal.component')
            .then(({ AuthModalComponent }) => {
                const dialogRef = this._matDialog.open(AuthModalComponent, {
                    id: 'verifik-docs-connect-auth-modal',
                    panelClass: 'auth-modal-dialog',
                    width: '400px',
                    maxWidth: '100vw',
                });
                dialogRef.afterClosed().subscribe(() => {
                    this.openingAuth.set(false);
                    this._syncSessionState();
                });
            })
            .catch(() => {
                this.openingAuth.set(false);
            });
    }

    authorizeAndConnect(): void {
        void this._authorizeAndConnect();
    }

    private async _authorizeAndConnect(): Promise<void> {
        const token = this._authService.accessToken?.trim() || this.activeToken().trim();
        const origin = this.targetOrigin();
        const state = this.stateNonce();

        if (!token || !this._sessionService.isTokenValid()) {
            this.viewState.set('sign_in');
            return;
        }

        let code = '';
        try {
            const { mintConnectHandoff } = await import('./connect-handoff.util');
            const minted = await mintConnectHandoff({
                token,
                audience: 'docs',
                origin,
                state,
            });
            code = minted.code;
        } catch {
            this.viewState.set('invalid');
            this.errorMessage.set(
                'Could not issue a short-lived Docs handoff code. Please restart the connection from Verifik Docs.'
            );
            return;
        }

        const payload = buildDocsAuthPayload({
            state,
            code,
            token,
            email: this.accountEmail(),
        });

        const delivered = deliverDocsAuthMessage(window.opener, origin, payload);
        if (delivered) {
            this.viewState.set('connected');
            window.setTimeout(() => {
                try {
                    window.close();
                } catch {
                    // Leave confirmation visible if browser blocks script close
                }
            }, 450);
            return;
        }

        // Fallback copies the short-lived handoff code, never the session JWT,
        // and never puts either value in the URL or console.
        this.activeToken.set(code);
        this.viewState.set('fallback_copy');
    }

    cancel(): void {
        try {
            window.close();
        } catch {
            // No-op if browser blocks window.close()
        }
    }

    copyFallbackToken(): void {
        const code = this.activeToken();
        if (!code || typeof navigator === 'undefined' || !navigator.clipboard) {
            return;
        }
        void navigator.clipboard.writeText(code).then(() => {
            this.copied.set(true);
            window.setTimeout(() => this.copied.set(false), 2000);
        });
    }

    private _syncSessionState(): void {
        const isValid = this._sessionService.isTokenValid();
        const token = this._authService.accessToken?.trim() || '';

        if (!isValid || !token) {
            this.activeToken.set('');
            this.accountEmail.set(null);
            this.viewState.set('sign_in');
            return;
        }

        this.activeToken.set(token);
        this.accountEmail.set(
            extractAccountEmail(
                localStorage.getItem('verifik_account'),
                localStorage.getItem('user'),
                token
            )
        );
        this.sandboxMode.set(this._readSandboxMode());
        this.viewState.set('consent');
    }

    private _readSandboxMode(): boolean {
        const snapshot = this._accountEnv.accountSnapshot();
        if (snapshot && typeof (snapshot as any)?.settings?.sandboxMode === 'boolean') {
            return (snapshot as any).settings.sandboxMode === true;
        }
        try {
            const raw = localStorage.getItem('verifik_account');
            if (raw) {
                const parsed = JSON.parse(raw);
                return parsed?.settings?.sandboxMode === true;
            }
        } catch {
            // Ignore malformed account cache
        }
        return false;
    }

    private _describeValidationError(
        reason: 'missing_origin' | 'untrusted_origin' | 'missing_state' | 'invalid_state'
    ): string {
        switch (reason) {
            case 'missing_origin':
                return 'Missing target origin parameter. Please start the connection from Verifik Docs.';
            case 'untrusted_origin':
                return 'Security block: the requested target origin is not on Verifik Docs allowlist.';
            case 'missing_state':
                return 'Missing security state nonce. Please restart the connection from Verifik Docs.';
            case 'invalid_state':
                return 'Invalid security state nonce format. Please restart the connection from Verifik Docs.';
        }
    }
}
