import { CommonModule } from '@angular/common';
import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { SessionService } from 'app/core/services/session.service';
import { SubscriptionService } from 'app/modules/subscription-plans/subscription.service';
import {
    SupportTicketCreateDialogComponent,
    SupportTicketCreatePrefill,
} from 'app/modules/support-tickets/create-dialog/support-ticket-create-dialog.component';
import {
    clientHasActivePaidSubscription,
    SubscriptionRequiredErrorView,
    subscriptionAlternativeFor,
} from '../postman-subscription-access.util';
import { PostmanService } from '../postman.service';
import { ApiEndpoint } from '../postman.types';

/**
 * Upgrade card for a premium endpoint the client cannot call yet.
 * Replaces Send in the request editor and renders a subscription_required 403.
 */
@Component({
    selector: 'postman-subscription-lock-card',
    standalone: true,
    imports: [CommonModule, RouterLink, MatIconModule, TranslocoPipe],
    template: `
        <article
            class="postman-subscription-lock rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 p-4 text-indigo-950 shadow-sm dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45 dark:text-indigo-100"
            [attr.aria-labelledby]="titleId"
        >
            <header class="flex items-start gap-3">
                <span
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm"
                    aria-hidden="true"
                >
                    <mat-icon class="!h-5 !w-5 !text-[20px]">lock</mat-icon>
                </span>
                <div class="min-w-0 flex-1">
                    <h3 [id]="titleId" class="text-sm font-semibold tracking-tight text-indigo-950 dark:text-indigo-50">
                        {{
                            (hasPaidPlan()
                                ? 'postman.subscriptionLock.titleSubscribed'
                                : errorView()
                                  ? 'postman.subscriptionLock.errorTitle'
                                  : 'postman.subscriptionLock.title'
                            ) | transloco
                        }}
                    </h3>
                    <p class="mt-1 text-sm leading-relaxed text-indigo-950/80 dark:text-indigo-100/85">
                        {{
                            (hasPaidPlan()
                                ? 'postman.subscriptionLock.bodySubscribed'
                                : 'postman.subscriptionLock.body'
                            ) | transloco
                        }}
                    </p>
                    @if (errorView(); as err) {
                        <p class="mt-2 font-mono text-[11px] text-indigo-800/80 dark:text-indigo-200/80">
                            {{ err.status }}
                            @if (err.code) {
                                <span> · {{ err.code }}</span>
                            }
                            @if (err.featureName || err.featureCode) {
                                <span> · {{ err.featureName || err.featureCode }}</span>
                            }
                        </p>
                        @if (err.message) {
                            <p class="mt-1 text-sm leading-relaxed text-indigo-950/90 dark:text-indigo-50">
                                {{ err.message }}
                            </p>
                        }
                    }
                </div>
            </header>

            @if (alternative(); as alt) {
                <div
                    class="mt-3 rounded-lg border border-indigo-200/80 bg-white/75 px-3 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-indigo-800/50 dark:bg-slate-950/40 dark:text-slate-200"
                >
                    <p>
                        {{ 'postman.subscriptionLock.alternativeLead' | transloco: alternativeParams() }}
                    </p>
                    <button
                        type="button"
                        class="mt-2 inline-flex items-center gap-1 font-semibold text-blue-700 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-300"
                        (click)="openAlternative(alt.featureCode)"
                    >
                        {{ 'postman.subscriptionLock.alternativeAction' | transloco }}
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">arrow_forward</mat-icon>
                    </button>
                </div>
            }

            <footer class="lock-actions mt-4 flex flex-wrap gap-2">
                @if (hasPaidPlan()) {
                    <button type="button" class="lock-action lock-action--primary" (click)="requestAccess()">
                        <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">support_agent</mat-icon>
                        {{ 'postman.subscriptionLock.requestAccess' | transloco }}
                    </button>
                    <a routerLink="/subscription-plans" class="lock-action lock-action--secondary">
                        {{ 'postman.subscriptionLock.viewPlans' | transloco }}
                    </a>
                } @else {
                    <a routerLink="/subscription-plans" class="lock-action lock-action--primary">
                        <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">workspace_premium</mat-icon>
                        {{ 'postman.subscriptionLock.viewPlan' | transloco }}
                    </a>
                    <button type="button" class="lock-action lock-action--secondary" (click)="requestAccess()">
                        {{ 'postman.subscriptionLock.requestAccess' | transloco }}
                    </button>
                }
            </footer>
        </article>
    `,
    styles: [
        `
            :host {
                display: block;
                container-type: inline-size;
            }

            .lock-action {
                position: relative;
                z-index: 1;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 0.375rem;
                border-radius: 0.5rem;
                padding: 0.5rem 0.875rem;
                font-size: 0.75rem;
                font-weight: 600;
                line-height: 1rem;
                text-decoration: none;
                transition:
                    background-color 150ms ease,
                    border-color 150ms ease,
                    color 150ms ease;
            }

            .lock-action:focus-visible {
                outline: 2px solid #2563eb;
                outline-offset: 2px;
            }

            .lock-action--primary {
                background: #2563eb;
                color: #fff;
            }

            .lock-action--primary:hover {
                background: #1d4ed8;
            }

            .lock-action--secondary {
                border: 1px solid rgb(203 213 225);
                background: #fff;
                color: rgb(15 23 42);
            }

            :host-context(.dark) .lock-action--secondary {
                border-color: rgb(51 65 85);
                background: rgb(15 23 42 / 0.65);
                color: rgb(226 232 240);
            }

            .lock-action--secondary:hover {
                background: rgb(248 250 252);
            }

            @container (max-width: 28rem) {
                .lock-actions {
                    flex-direction: column;
                }

                .lock-action {
                    width: 100%;
                }
            }
        `,
    ],
})
export class PostmanSubscriptionLockCardComponent implements OnInit {
    private readonly _subscriptionService = inject(SubscriptionService);
    private readonly _postman = inject(PostmanService);
    private readonly _session = inject(SessionService);
    private readonly _dialog = inject(MatDialog);
    private readonly _transloco = inject(TranslocoService);
    private readonly _lang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });

    readonly endpoint = input<ApiEndpoint | null>(null);
    readonly errorView = input<SubscriptionRequiredErrorView | null>(null);
    /** When the parent already loaded the subscription, skip a second request. */
    readonly paidSubscription = input<boolean | null>(null);

    readonly titleId = `postman-sub-lock-${Math.random().toString(36).slice(2, 8)}`;

    private readonly _resolvedPaid = signal(false);

    readonly hasPaidPlan = computed(() => this.paidSubscription() ?? this._resolvedPaid());

    readonly alternative = computed(() => subscriptionAlternativeFor(this.endpoint()?.code));

    readonly alternativeParams = computed(() => {
        this._lang();
        const alt = this.alternative();
        if (!alt) return { name: '', method: '', path: '' };
        return {
            name: this._transloco.translate(alt.nameKey),
            method: alt.method,
            path: alt.path,
        };
    });

    ngOnInit(): void {
        if (this.paidSubscription() !== null) return;
        if (!this._postman.canUseWorkspacePostmanApis()) return;
        this._subscriptionService.getMySubscription().subscribe({
            next: (res) => this._resolvedPaid.set(clientHasActivePaidSubscription(res?.data ?? null)),
            error: () => this._resolvedPaid.set(false),
        });
    }

    openAlternative(featureCode: string): void {
        this._postman.openEndpointByCode(featureCode);
    }

    requestAccess(): void {
        if (!this._session.isTokenValid()) {
            this._session.openAuthModal();
            return;
        }

        const endpoint = this.endpoint();
        const name = endpoint?.label || endpoint?.code || 'this endpoint';
        const code = endpoint?.code || '';
        const method = endpoint?.method || '';
        const path = this._displayPath(endpoint);
        const params = { name, code, method, path };
        const messageKey = this.hasPaidPlan()
            ? 'postman.subscriptionLock.ticketMessageSubscribed'
            : 'postman.subscriptionLock.ticketMessage';

        const data: SupportTicketCreatePrefill = {
            title: this._transloco.translate('postman.subscriptionLock.ticketTitle', params),
            category: 'billing',
            priority: 'normal',
            message: this._transloco.translate(messageKey, params),
        };

        this._dialog.open(SupportTicketCreateDialogComponent, {
            width: 'min(760px, calc(100vw - 32px))',
            maxWidth: '96vw',
            panelClass: 'support-ticket-create-dialog',
            data,
        });
    }

    private _displayPath(endpoint: ApiEndpoint | null): string {
        if (!endpoint?.url) return '';
        try {
            const parsed = new URL(endpoint.url, 'https://api.verifik.co');
            return parsed.pathname || endpoint.url;
        } catch {
            return endpoint.url;
        }
    }
}
