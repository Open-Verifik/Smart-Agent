import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { AuthService } from 'app/core/auth/auth.service';
import { SessionService } from 'app/core/services/session.service';
import { extractAccountEmail } from '../docs-connect/docs-connect-security';
import {
    McpConnectValidationErrorReason,
    McpScope,
    submitMcpConsentForm,
    validateMcpConnectParams,
} from './mcp-connect-security';

type McpConnectViewState = 'invalid' | 'sign_in' | 'consent' | 'submitting';

const SCOPE_LABELS: Record<McpScope, { title: string; detail: string }> = {
    'mcp:read': {
        title: 'Read catalog & status',
        detail: 'List services, schemas, credits, and SmartReports',
    },
    'mcp:verify': {
        title: 'Run verifications',
        detail: 'Execute identity, company, liveness, and compliance checks',
    },
    'mcp:sandbox': {
        title: 'Sandbox mode',
        detail: 'Tag session for sandbox test execution',
    },
};

@Component({
    selector: 'app-mcp-connect',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './mcp-connect.component.html',
    styleUrl: './mcp-connect.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class McpConnectComponent implements OnInit {
    private readonly _route = inject(ActivatedRoute);
    private readonly _sessionService = inject(SessionService);
    private readonly _authService = inject(AuthService);
    private readonly _accountEnv = inject(AccountEnvironmentService);
    private readonly _matDialog = inject(MatDialog);

    readonly viewState = signal<McpConnectViewState>('consent');
    readonly errorMessage = signal<string>('');
    readonly bannerError = signal<string>('');
    readonly mcpOrigin = signal<string>('');
    readonly txnNonce = signal<string>('');
    readonly clientName = signal<string>('MCP Client');
    readonly requestedScopes = signal<McpScope[]>(['mcp:read', 'mcp:verify']);
    readonly selectedScopes = signal<Record<McpScope, boolean>>({
        'mcp:read': true,
        'mcp:verify': true,
        'mcp:sandbox': false,
    });
    readonly accountEmail = signal<string | null>(null);
    readonly activeToken = signal<string>('');
    readonly sandboxMode = signal<boolean>(false);
    readonly openingAuth = signal<boolean>(false);

    readonly mcpHostname = computed(() => {
        const raw = this.mcpOrigin();
        if (!raw) return 'mcp.verifik.co';
        try {
            return new URL(raw).host || 'mcp.verifik.co';
        } catch {
            return 'mcp.verifik.co';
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

    readonly activeScopeList = computed<McpScope[]>(() => {
        const map = this.selectedScopes();
        const chosen = this.requestedScopes().filter((scope) => map[scope]);
        return chosen.length ? chosen : ['mcp:read'];
    });

    ngOnInit(): void {
        // Defense-in-depth against clickjacking: never render OAuth consent inside an iframe
        try {
            if (typeof window !== 'undefined' && window.self !== window.top) {
                this.viewState.set('invalid');
                this.errorMessage.set(
                    'Security block: Verifik MCP OAuth authorization cannot run inside an embedded frame.'
                );
                return;
            }
        } catch {
            this.viewState.set('invalid');
            this.errorMessage.set(
                'Security block: Verifik MCP OAuth authorization cannot run inside an embedded frame.'
            );
            return;
        }

        const params = this._route.snapshot.queryParamMap;
        const validation = validateMcpConnectParams({
            rawMcpOrigin: params.get('mcp_origin'),
            rawTxn: params.get('txn'),
            rawClientName: params.get('client_name'),
            rawScope: params.get('scope'),
            rawError: params.get('error'),
        });

        if (validation.ok === false) {
            this.viewState.set('invalid');
            this.errorMessage.set(this._describeValidationError(validation.reason));
            return;
        }

        this.mcpOrigin.set(validation.mcpOrigin);
        this.txnNonce.set(validation.txn);
        this.clientName.set(validation.clientName);
        this.requestedScopes.set(validation.scopes);
        this.selectedScopes.set({
            'mcp:read': validation.scopes.includes('mcp:read'),
            'mcp:verify': validation.scopes.includes('mcp:verify'),
            'mcp:sandbox': validation.scopes.includes('mcp:sandbox'),
        });

        if (validation.incomingError === 'token_rejected') {
            this.bannerError.set(
                'Your Verifik session token was rejected by the MCP server. Please sign in again to refresh it.'
            );
        } else if (validation.incomingError === 'missing_token') {
            this.bannerError.set('Please sign in to Verifik before approving this connection.');
        }

        this._syncSessionState();
    }

    scopeInfo(scope: McpScope): { title: string; detail: string } {
        return SCOPE_LABELS[scope];
    }

    isScopeChecked(scope: McpScope): boolean {
        return this.selectedScopes()[scope];
    }

    toggleScope(scope: McpScope): void {
        if (scope === 'mcp:read') return; // Always keep minimum read scope
        this.selectedScopes.update((prev) => ({ ...prev, [scope]: !prev[scope] }));
    }

    openSignIn(): void {
        if (this.openingAuth()) {
            return;
        }
        this.openingAuth.set(true);
        this.bannerError.set('');

        void import('app/layout/common/auth-modal/auth-modal.component')
            .then(({ AuthModalComponent }) => {
                const dialogRef = this._matDialog.open(AuthModalComponent, {
                    id: 'verifik-mcp-connect-auth-modal',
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
        if (!token || !this._sessionService.isTokenValid()) {
            this.viewState.set('sign_in');
            return;
        }

        this.viewState.set('submitting');
        try {
            const { mintConnectHandoff } = await import('../docs-connect/connect-handoff.util');
            const minted = await mintConnectHandoff({
                token,
                audience: 'mcp',
                origin: this.mcpOrigin(),
                state: this.txnNonce(),
            });
            submitMcpConsentForm(document, {
                mcpOrigin: this.mcpOrigin(),
                txn: this.txnNonce(),
                handoffCode: minted.code,
                apiToken: token,
                scopes: this.activeScopeList(),
                action: 'approve',
            });
        } catch {
            this.viewState.set('consent');
            this.bannerError.set(
                'Could not issue a short-lived MCP handoff code. Please restart sign-in from your MCP client.'
            );
        }
    }

    denyAndCancel(): void {
        if (this.mcpOrigin() && this.txnNonce()) {
            this.viewState.set('submitting');
            submitMcpConsentForm(document, {
                mcpOrigin: this.mcpOrigin(),
                txn: this.txnNonce(),
                action: 'deny',
            });
            return;
        }

        try {
            window.close();
        } catch {
            // No-op if browser blocks window.close()
        }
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

    private _describeValidationError(reason: McpConnectValidationErrorReason): string {
        switch (reason) {
            case 'missing_origin':
                return 'Missing MCP server origin parameter. Please start sign-in from Antigravity or your MCP client.';
            case 'untrusted_origin':
                return 'Security block: the requested MCP server origin is not on Verifik’s allowlist.';
            case 'missing_txn':
                return 'Missing OAuth transaction nonce. Please restart sign-in from your MCP client.';
            case 'invalid_txn':
                return 'Invalid or expired OAuth transaction nonce. Please restart sign-in from your MCP client.';
        }
    }
}
