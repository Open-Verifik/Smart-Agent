import { Clipboard } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { environment } from 'environments/environment';

interface CallbackClaims {
    sub?: string;
    email?: string;
    phone?: string;
    accessMode?: string;
    accessType?: string;
    acr?: string;
    amr?: string[];
    mfaVerified?: boolean;
    sandbox?: boolean;
    p?: string;
    pf?: string;
    sid?: string;
    exp?: number;
    action_type?: string;
    action_hash?: string;
    [key: string]: unknown;
}

@Component({
    selector: 'smart-access-callback',
    standalone: true,
    imports: [CommonModule, RouterLink],
    styles: [':host { display: block; width: 100%; min-height: 100vh; }'],
    template: `
        <div class="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
            <div class="mx-auto max-w-3xl space-y-6">
                <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div class="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <div class="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                                SmartAccess Test Callback
                            </div>
                            <h1 class="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
                                {{ errorCode() ? 'Authentication Error' : 'Customer Redirect Callback' }}
                            </h1>
                            <p class="mt-1 text-sm text-slate-600">
                                Sandbox and preview landing page for customer SmartAccess projects. Inspects the incoming token without touching Verifik dashboard authentication.
                            </p>
                        </div>

                        <div class="flex flex-wrap items-center gap-2">
                            @if (errorCode()) {
                                <span class="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                                    Error
                                </span>
                            } @else if (rawToken() || oidcCode() || stepUpProof()) {
                                <span class="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                                    Authenticated
                                </span>
                            } @else {
                                <span class="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                                    Ready
                                </span>
                            }

                            @if (claims()?.sandbox) {
                                <span class="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                                    Sandbox Mode
                                </span>
                            }

                            @if (claims()?.acr === 'aal2' || claims()?.mfaVerified) {
                                <span class="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                                    AAL2 / MFA Verified
                                </span>
                            }
                        </div>
                    </div>

                    @if (errorCode()) {
                        <div class="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                            <div class="font-semibold">{{ errorCode() }}</div>
                            @if (errorDescription()) {
                                <div class="mt-1 text-rose-700">{{ errorDescription() }}</div>
                            }
                        </div>
                    }

                    @if (summaryRows().length > 0) {
                        <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            @for (row of summaryRows(); track row.label) {
                                <div class="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5">
                                    <div class="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                                        {{ row.label }}
                                    </div>
                                    <div class="mt-0.5 break-all font-mono text-xs text-slate-900">
                                        {{ row.value }}
                                    </div>
                                </div>
                            }
                        </div>
                    } @else if (!errorCode()) {
                        <div class="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                            No token, OIDC authorization code, or step-up proof was supplied in the callback URL.
                        </div>
                    }

                    @if (claimsJson()) {
                        <div class="mt-6">
                            <div class="mb-2 flex items-center justify-between gap-2">
                                <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    Decoded Claims Payload
                                </span>
                                @if (activeBearerToken()) {
                                    <button
                                        type="button"
                                        (click)="copyToken()"
                                        class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                                    >
                                        {{ copied() ? 'Copied' : 'Copy Token' }}
                                    </button>
                                }
                            </div>
                            <pre class="max-h-80 overflow-auto rounded-xl border border-slate-200 bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">{{ claimsJson() }}</pre>
                        </div>
                    }

                    <div class="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
                        @if (signInAgainUrl()) {
                            <a
                                [href]="signInAgainUrl()"
                                class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
                            >
                                Sign In Again
                            </a>
                        }
                        <a
                            [routerLink]="projectDetailRoute()"
                            class="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                        >
                            Back to SmartAccess Project
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `,
})
export class SmartAccessCallbackComponent implements OnInit {
    private readonly _route = inject(ActivatedRoute);
    private readonly _clipboard = inject(Clipboard);

    readonly rawToken = signal('');
    readonly stepUpProof = signal('');
    readonly oidcCode = signal('');
    readonly oidcState = signal('');
    readonly challengeId = signal('');
    readonly errorCode = signal('');
    readonly errorDescription = signal('');
    readonly claims = signal<CallbackClaims | null>(null);
    readonly claimsJson = signal('');
    readonly copied = signal(false);
    readonly summaryRows = signal<Array<{ label: string; value: string }>>([]);

    ngOnInit(): void {
        const qp = this._route.snapshot.queryParamMap;
        const token = (qp.get('token') || '').trim();
        const proof = (qp.get('step_up_proof') || '').trim();
        const code = (qp.get('code') || '').trim();
        const state = (qp.get('state') || '').trim();
        const challengeId = (qp.get('challenge_id') || '').trim();
        const error = (qp.get('error') || '').trim();
        const errorDesc = (qp.get('error_description') || '').trim();
        const flowType = (qp.get('type') || '').trim();

        this.rawToken.set(token);
        this.stepUpProof.set(proof);
        this.oidcCode.set(code);
        this.oidcState.set(state);
        this.challengeId.set(challengeId);
        this.errorCode.set(error);
        this.errorDescription.set(errorDesc);

        const decoded = this._decodeJwtPayload(proof || token);
        this.claims.set(decoded);
        if (decoded) {
            this.claimsJson.set(JSON.stringify(decoded, null, 2));
        }

        const rows: Array<{ label: string; value: string }> = [];
        if (flowType) rows.push({ label: 'type', value: flowType });
        if (decoded?.email) rows.push({ label: 'email', value: String(decoded.email) });
        if (decoded?.phone) rows.push({ label: 'phone', value: String(decoded.phone) });
        if (decoded?.sub) rows.push({ label: 'sub', value: String(decoded.sub) });
        if (decoded?.accessMode || decoded?.accessType) {
            rows.push({
                label: 'accessMode / accessType',
                value: `${decoded.accessMode || '-'} / ${decoded.accessType || '-'}`,
            });
        }
        if (decoded?.acr) rows.push({ label: 'acr', value: String(decoded.acr) });
        if (Array.isArray(decoded?.amr) && decoded.amr.length > 0) {
            rows.push({ label: 'amr', value: decoded.amr.join(', ') });
        }
        if (decoded?.p) rows.push({ label: 'project (p)', value: String(decoded.p) });
        if (decoded?.pf) rows.push({ label: 'projectFlow (pf)', value: String(decoded.pf) });
        if (decoded?.sid) rows.push({ label: 'session (sid)', value: String(decoded.sid) });
        if (typeof decoded?.exp === 'number') {
            rows.push({ label: 'exp', value: new Date(decoded.exp * 1000).toISOString() });
        }
        if (code) rows.push({ label: 'oidc code', value: code });
        if (state) rows.push({ label: 'oidc state', value: state });
        if (challengeId) rows.push({ label: 'challenge_id', value: challengeId });
        if (decoded?.action_type) rows.push({ label: 'action_type', value: String(decoded.action_type) });
        if (decoded?.action_hash) rows.push({ label: 'action_hash', value: String(decoded.action_hash) });
        this.summaryRows.set(rows);

        if (typeof window !== 'undefined' && window.location.search && window.history?.replaceState) {
            window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
        }
    }

    activeBearerToken(): string {
        return this.stepUpProof() || this.rawToken();
    }

    signInAgainUrl(): string {
        const projectId = this.claims()?.p;
        if (!projectId) return '';
        const base = (environment.kycBaseUrl || 'https://access.app').replace(/\/+$/, '');
        return `${base}/sign-in/${projectId}`;
    }

    projectDetailRoute(): string[] {
        const projectId = this.claims()?.p;
        return projectId ? ['/smart-access/projects', String(projectId)] : ['/smart-access/projects'];
    }

    copyToken(): void {
        const value = this.activeBearerToken();
        if (!value) return;
        this._clipboard.copy(value);
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2000);
    }

    private _decodeJwtPayload(token: string): CallbackClaims | null {
        if (!token) return null;
        const parts = token.split('.');
        if (parts.length !== 3 || !parts[1]) return null;
        try {
            const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
            const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
            const binary = atob(padded);
            const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
            const json = new TextDecoder().decode(bytes);
            const parsed = JSON.parse(json);
            return parsed && typeof parsed === 'object' ? (parsed as CallbackClaims) : null;
        } catch {
            return null;
        }
    }
}
