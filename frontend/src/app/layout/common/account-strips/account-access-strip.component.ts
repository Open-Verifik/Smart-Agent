import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { usedUpWindow } from '../../../core/account/account-access';
import { AccountEnvironmentService } from '../../../core/account/account-environment.service';
import { StaffPermissionService } from '../../../core/permissions';

type StepState = 'done' | 'current' | 'next';

/**
 * Where the account stands before KYC: Test, Live with a few requests an hour, No limits.
 * Shows the three steps, what is left right now, and the one next action.
 */
@Component({
    selector: 'account-access-strip',
    standalone: true,
    imports: [DatePipe, MatIconModule, MatProgressSpinnerModule, RouterLink, TranslocoModule],
    template: `
        @if (env.access(); as access) {
            <section class="access-strip" aria-labelledby="access-strip-title">
                <div class="access-strip__intro">
                    <span id="access-strip-title" class="access-strip__title">
                        {{ 'accountEnv.access.' + message() + '.title' | transloco }}
                    </span>
                    <span class="access-strip__text">
                        @if (usedUp(); as window) {
                            {{
                                'accountEnv.access.' + message() + '.text'
                                    | transloco: { time: (window.resetAt | date: 'shortTime') }
                            }}
                        } @else {
                            {{ 'accountEnv.access.' + message() + '.text' | transloco }}
                        }
                    </span>
                </div>

                <ol class="access-strip__steps" [attr.aria-label]="'accountEnv.access.stepsAria' | transloco">
                    @for (step of steps(); track step.key) {
                        <li
                            class="access-step"
                            [class.access-step--done]="step.state === 'done'"
                            [class.access-step--current]="step.state === 'current'"
                            [attr.aria-current]="step.state === 'current' ? 'step' : null"
                        >
                            <span class="access-step__dot" aria-hidden="true">
                                @if (step.state === 'done') {
                                    <mat-icon>check</mat-icon>
                                } @else {
                                    {{ step.number }}
                                }
                            </span>
                            <span class="access-step__copy">
                                <strong>{{ 'accountEnv.access.steps.' + step.key | transloco }}</strong>
                                @if (step.key === 'live' && access.level === 'limited' && access.usage; as usage) {
                                    <span>
                                        {{
                                            'accountEnv.access.usage'
                                                | transloco
                                                    : {
                                                          hourUsed: usage.hour.used,
                                                          hourLimit: usage.hour.limit,
                                                          dayUsed: usage.day.used,
                                                          dayLimit: usage.day.limit,
                                                      }
                                        }}
                                    </span>
                                } @else {
                                    <span>
                                        {{
                                            'accountEnv.access.steps.' + step.key + 'Text'
                                                | transloco
                                                    : {
                                                          hourLimit: access.limits?.perHour,
                                                          dayLimit: access.limits?.perDay,
                                                      }
                                        }}
                                    </span>
                                }
                            </span>
                        </li>
                    }
                </ol>

                @if (canManage()) {
                    <div class="access-strip__actions">
                        @if (access.level === 'test') {
                            <button type="button" class="access-strip__secondary" (click)="verify()" [disabled]="verifyDisabled()">
                                {{ verifyLabel() | transloco }}
                            </button>
                            <button
                                type="button"
                                class="access-strip__primary"
                                [disabled]="env.productionToggleDisabled()"
                                (click)="env.toggleProductionMode(true)"
                            >
                                @if (env.sandboxToggleLoading()) {
                                    <mat-spinner diameter="16"></mat-spinner>
                                }
                                {{ 'accountEnv.access.goLiveCta' | transloco }}
                            </button>
                        } @else {
                            @if (access.level === 'limited' && !usedUp()) {
                                <a
                                    routerLink="/add-credits"
                                    [class]="needsCredits() ? 'access-strip__primary' : 'access-strip__secondary'"
                                >
                                    {{ 'accountEnv.verifyStrip.rechargeCta' | transloco }}
                                </a>
                            }
                            <button
                                type="button"
                                [class]="needsCredits() ? 'access-strip__secondary' : 'access-strip__primary'"
                                [disabled]="verifyDisabled()"
                                (click)="verify()"
                            >
                                @if (env.verifyCompanyLoading()) {
                                    <mat-spinner diameter="16"></mat-spinner>
                                }
                                {{ verifyLabel() | transloco }}
                            </button>
                        }
                    </div>
                }
            </section>
        }
    `,
    styles: [
        `
            :host {
                display: contents;
            }

            .access-strip {
                display: grid;
                grid-template-columns: minmax(200px, 1fr) auto auto;
                align-items: center;
                gap: 12px 28px;
                width: 100%;
                padding: 10px 20px;
                border-bottom: 1px solid rgba(129, 140, 248, 0.25);
                background: linear-gradient(100deg, #1e1b4b 0%, #111827 45%, #0f172a 100%);
                color: #f8fafc;
            }

            .access-strip__intro,
            .access-step__copy {
                display: flex;
                min-width: 0;
                flex-direction: column;
                gap: 2px;
            }

            .access-strip__title {
                font-size: 14px;
                font-weight: 700;
                line-height: 1.3;
            }

            .access-strip__text {
                color: #cbd5e1;
                font-size: 12px;
                line-height: 1.4;
            }

            .access-strip__steps {
                display: flex;
                align-items: flex-start;
                gap: 20px;
                margin: 0;
                padding: 0;
                list-style: none;
            }

            .access-step {
                display: flex;
                align-items: flex-start;
                gap: 8px;
                opacity: 0.7;
            }

            .access-step--current {
                opacity: 1;
            }

            .access-step__dot {
                display: inline-flex;
                width: 22px;
                height: 22px;
                flex: 0 0 22px;
                align-items: center;
                justify-content: center;
                border: 1px solid #64748b;
                border-radius: 999px;
                font-size: 11px;
                font-weight: 700;
            }

            .access-step__dot mat-icon {
                width: 14px;
                height: 14px;
                font-size: 14px;
                line-height: 14px;
            }

            .access-step--current .access-step__dot {
                border-color: transparent;
                background: linear-gradient(135deg, #2563eb, #4f46e5);
            }

            .access-step__copy strong {
                font-size: 12px;
                font-weight: 700;
                line-height: 1.3;
            }

            .access-step__copy span {
                color: #cbd5e1;
                font-size: 11px;
                font-variant-numeric: tabular-nums;
                line-height: 1.35;
                white-space: nowrap;
            }

            .access-strip__actions {
                display: flex;
                align-items: center;
                justify-content: flex-end;
                gap: 8px;
            }

            .access-strip__primary,
            .access-strip__secondary {
                display: inline-flex;
                min-height: 36px;
                align-items: center;
                justify-content: center;
                gap: 6px;
                border: 1px solid transparent;
                border-radius: 10px;
                padding: 0 14px;
                font-size: 12px;
                font-weight: 700;
                text-decoration: none;
                white-space: nowrap;
            }

            .access-strip__primary {
                background: #f8fafc;
                color: #0f172a;
            }

            .access-strip__secondary {
                border-color: rgba(148, 163, 184, 0.5);
                color: #f1f5f9;
            }

            .access-strip__primary:hover:not(:disabled) {
                background: #e0e7ff;
            }

            .access-strip__secondary:hover:not(:disabled) {
                background: rgba(255, 255, 255, 0.08);
            }

            .access-strip__primary:disabled,
            .access-strip__secondary:disabled {
                cursor: default;
                opacity: 0.6;
            }

            .access-strip__primary:focus-visible,
            .access-strip__secondary:focus-visible {
                outline: 2px solid #a5b4fc;
                outline-offset: 2px;
            }

            @media (max-width: 1180px) {
                .access-strip {
                    grid-template-columns: 1fr auto;
                }

                .access-strip__steps {
                    grid-column: 1 / -1;
                    grid-row: 2;
                }
            }

            @media (max-width: 640px) {
                .access-strip {
                    grid-template-columns: 1fr;
                    padding-inline: 16px;
                }

                .access-strip__steps {
                    grid-row: auto;
                    gap: 12px;
                    justify-content: space-between;
                }

                .access-step {
                    flex: 1 1 0;
                    min-width: 0;
                    flex-direction: column;
                    gap: 4px;
                }

                .access-step__copy span {
                    white-space: normal;
                }

                .access-strip__actions > * {
                    min-height: 44px;
                    flex: 1 1 0;
                }
            }
        `,
    ],
})
export class AccountAccessStripComponent {
    readonly env = inject(AccountEnvironmentService);
    private readonly _permissions = inject(StaffPermissionService);

    readonly usedUp = computed(() =>
        this.env.access()?.level === 'limited' ? usedUpWindow(this.env.access()) : null
    );

    /** In Production without a balance every paid request is refused, so credits come before anything else. */
    readonly needsCredits = computed(
        () =>
            this.env.access()?.level === 'limited' &&
            !this.usedUp() &&
            Number(this.env.accountSnapshot()?.credits ?? 1) <= 0
    );

    /** The text block that explains the current situation. */
    readonly message = computed(() => {
        const access = this.env.access();

        if (this.env.verifyStripPendingReview()) {
            return this.env.purchasesOnHold() ? 'pendingRequired' : 'pending';
        }
        if (access?.level === 'verification_required') return 'required';
        if (access?.level === 'test') return 'test';
        if (this.usedUp()) {
            return this.usedUp() === access?.usage?.day ? 'dayUsed' : 'hourUsed';
        }

        return this.needsCredits() ? 'noCredits' : 'limited';
    });

    readonly steps = computed<{ key: string; number: number; state: StepState }[]>(() => {
        const live = this.env.access()?.level === 'limited';

        return [
            { key: 'test', number: 1, state: live ? 'done' : 'current' },
            { key: 'live', number: 2, state: live ? 'current' : 'next' },
            { key: 'full', number: 3, state: 'next' },
        ];
    });

    readonly verifyDisabled = computed(
        () => this.env.verifyCompanyLoading() || this.env.verifyStripPendingReview()
    );

    readonly verifyLabel = computed(() =>
        this.env.verifyStripPendingReview()
            ? 'accountEnv.verifyStrip.pendingCta'
            : this.env.kybChangesRequested()
              ? 'accountEnv.kybStrip.changesCta'
              : 'accountEnv.access.verifyCta'
    );

    canManage(): boolean {
        return !this._permissions.isStaff() || this._permissions.can('billingCredits', 'update');
    }

    verify(): void {
        this.env.startCompanyVerification();
    }
}
