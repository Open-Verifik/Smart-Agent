import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    Input,
    OnChanges,
    OnDestroy,
    computed,
    inject,
    signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { UserService } from 'app/core/user/user.service';
import { Subscription, startWith } from 'rxjs';
import {
    formatUsd,
    resolveUnifiedPlanTier,
    type UnifiedPlanInfo,
} from '../unified-billing.util';
import { estimateFlowCost, type FlowCostEstimate, type FlowCostInput } from './flow-cost.util';

const EMPTY_ESTIMATE: FlowCostEstimate = estimateFlowCost(null);
const COUNT_UP_MS = 450;

/**
 * Live "cost per enrollment" card for the SmartEnroll setup wizard.
 * Recomputes from the wizard form on every change and itemises each billable step
 * at the account's active Global Subscription rate.
 */
@Component({
    selector: 'flow-cost-summary',
    standalone: true,
    imports: [CommonModule, RouterModule, MatIconModule, MatTooltipModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styles: [
        `
            :host {
                display: block;
            }
            .cost-row {
                animation: cost-row-in 240ms ease-out both;
            }
            .cost-total {
                font-variant-numeric: tabular-nums;
            }
            .cost-glow {
                animation: cost-glow 6s ease-in-out infinite alternate;
            }
            @keyframes cost-row-in {
                from {
                    opacity: 0;
                    transform: translateY(4px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            @keyframes cost-glow {
                from {
                    transform: translate3d(0, 0, 0) scale(1);
                    opacity: 0.55;
                }
                to {
                    transform: translate3d(-12px, 10px, 0) scale(1.15);
                    opacity: 0.9;
                }
            }
            @media (prefers-reduced-motion: reduce) {
                .cost-row,
                .cost-glow {
                    animation: none;
                }
            }
        `,
    ],
    template: `
        @if (compact) {
            <a
                href="#flow-cost-heading"
                class="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 px-3.5 py-1.5 text-xs font-medium text-indigo-950 shadow-xs transition hover:border-indigo-300 dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45 dark:text-indigo-100 max-sm:h-10 max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:rounded-xl max-sm:px-3"
                aria-live="polite"
                data-testid="flow-cost-pill"
                (click)="scrollToDetails($event)"
            >
                <mat-icon class="!h-4 !w-4 !text-[16px] text-indigo-600 dark:text-indigo-300">payments</mat-icon>
                <span class="cost-total text-sm font-semibold">{{ usd(displayTotal()) }}</span>
                <span class="opacity-80">{{ 'smartEnrollProjects.setup.cost.perEnrollment' | transloco }}</span>
            </a>
        } @else {
        <section
            class="relative overflow-hidden rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 p-5 shadow-sm dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45"
            aria-labelledby="flow-cost-heading"
            data-testid="flow-cost-summary"
        >
            <span
                class="cost-glow pointer-events-none absolute -top-12 -right-10 h-36 w-36 rounded-full bg-indigo-400/25 blur-2xl dark:bg-indigo-500/20"
                aria-hidden="true"
            ></span>

            <div class="relative flex flex-wrap items-start justify-between gap-4">
                <div class="flex min-w-0 items-start gap-3">
                    <span
                        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/20 bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm"
                        aria-hidden="true"
                    >
                        <mat-icon class="!h-5 !w-5 !text-[20px] !text-current">payments</mat-icon>
                    </span>
                    <div class="min-w-0">
                        <h2 id="flow-cost-heading" class="m-0 text-sm font-semibold text-indigo-950 dark:text-white">
                            {{ (final ? 'smartEnrollProjects.setup.cost.titleFinal' : 'smartEnrollProjects.setup.cost.title') | transloco }}
                        </h2>
                        <p class="m-0 mt-0.5 text-xs text-indigo-900/80 dark:text-indigo-100/80">
                            {{ 'smartEnrollProjects.setup.cost.intro' | transloco: { plan: planLabel() } }}
                        </p>
                    </div>
                </div>

                <div class="text-right" aria-live="polite">
                    <div
                        class="cost-total text-3xl font-semibold tracking-tight text-indigo-950 dark:text-white"
                        data-testid="flow-cost-total"
                    >
                        {{ usd(displayTotal()) }}
                    </div>
                    <div class="text-[11px] font-medium text-indigo-900/75 dark:text-indigo-100/75">
                        @if (sandboxMode()) {
                            {{ 'smartEnrollProjects.setup.cost.sandbox' | transloco }}
                        } @else if (estimate().minimum < estimate().total) {
                            {{ 'smartEnrollProjects.setup.cost.minimum' | transloco: { price: usd(estimate().minimum) } }}
                        } @else {
                            {{ 'smartEnrollProjects.setup.cost.perEnrollment' | transloco }}
                        }
                    </div>
                </div>
            </div>

            @if (estimate().items.length) {
                <ul class="relative m-0 mt-4 grid list-none grid-cols-1 gap-x-6 gap-y-1.5 p-0 sm:grid-cols-2">
                    @for (item of estimate().items; track item.key) {
                        <li
                            class="cost-row flex items-center justify-between gap-3 border-b border-indigo-200/60 py-1.5 text-xs dark:border-indigo-800/40"
                            [attr.data-testid]="'flow-cost-item-' + item.key"
                        >
                            <span class="flex min-w-0 items-center gap-2 text-indigo-950 dark:text-indigo-50">
                                <mat-icon class="!h-4 !w-4 shrink-0 !text-[16px] text-indigo-600 dark:text-indigo-300">
                                    {{ item.icon }}
                                </mat-icon>
                                <span class="truncate">
                                    {{ 'smartEnrollProjects.setup.cost.item.' + item.key | transloco }}
                                    @if (item.quantity > 1) {
                                        <span class="opacity-70">× {{ item.quantity }}</span>
                                    }
                                </span>
                                @if (item.optional) {
                                    <span
                                        class="shrink-0 rounded-full border border-indigo-200 bg-white/70 px-1.5 py-px text-[10px] font-medium text-indigo-800 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200"
                                    >
                                        {{ 'smartEnrollProjects.setup.cost.optional' | transloco }}
                                    </span>
                                }
                            </span>
                            <span class="cost-total shrink-0 font-semibold text-indigo-950 dark:text-white">
                                @if (item.unitPrice === null) {
                                    <span
                                        class="font-medium opacity-80"
                                        [matTooltip]="'smartEnrollProjects.setup.cost.carrierHint' | transloco"
                                    >
                                        {{ 'smartEnrollProjects.setup.cost.carrierRate' | transloco }}
                                    </span>
                                } @else {
                                    {{ usd(item.amount) }}
                                }
                            </span>
                        </li>
                    }
                </ul>
            } @else {
                <p class="relative m-0 mt-4 text-xs text-indigo-900/80 dark:text-indigo-100/80">
                    {{ 'smartEnrollProjects.setup.cost.empty' | transloco }}
                </p>
            }

            <div
                class="relative mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-indigo-900/85 dark:text-indigo-100/85"
            >
                <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    @if (estimate().issuesHumanId) {
                        <span class="inline-flex items-center gap-1.5 font-medium" data-testid="flow-cost-zero-storage">
                            <mat-icon class="!h-4 !w-4 !text-[16px] text-emerald-600 dark:text-emerald-400">
                                shield
                            </mat-icon>
                            {{ 'smartEnrollProjects.setup.cost.zeroStorage' | transloco }}
                        </span>
                    }
                    @if (!sandboxMode() && estimate().enterpriseTotal < estimate().total) {
                        <span>
                            {{ 'smartEnrollProjects.setup.cost.asLowAs' | transloco: { price: usd(estimate().enterpriseTotal) } }}
                        </span>
                    }
                </div>
                <a
                    routerLink="/subscription-plans"
                    [queryParams]="{ focus: 'smart-enroll' }"
                    class="inline-flex items-center gap-1 font-semibold text-indigo-700 underline-offset-4 hover:underline dark:text-indigo-200"
                >
                    {{ 'smartEnrollProjects.setup.cost.plans' | transloco }}
                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-current">arrow_forward</mat-icon>
                </a>
            </div>
        </section>
        }
    `,
})
export class FlowCostSummaryComponent implements OnChanges, OnDestroy {
    private _userService = inject(UserService);
    private _destroyRef = inject(DestroyRef);
    private _transloco = inject(TranslocoService);
    private _formSub?: Subscription;
    private _frame: number | null = null;

    @Input({ required: true }) form!: FormGroup;
    /** Small running-total pill for the wizard header. */
    @Input() compact = false;
    /** Last wizard step: the card reads as the launch summary. */
    @Input() final = false;

    readonly planInfo = signal<UnifiedPlanInfo>({ tier: 'payg', label: 'Pay-as-you-go', isPaidPlan: false });
    readonly sandboxMode = signal(false);
    readonly displayTotal = signal(0);

    private readonly _flow = signal<FlowCostInput | null>(null);
    readonly estimate = computed<FlowCostEstimate>(() =>
        this._flow() ? estimateFlowCost(this._flow(), this.planInfo().tier) : EMPTY_ESTIMATE
    );

    constructor() {
        this._userService.user$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((user) => {
            if (!user) return;
            this.planInfo.set(resolveUnifiedPlanTier(user));
            this.sandboxMode.set(
                Boolean(user.clientSettings?.sandboxMode ?? user.settings?.sandboxMode ?? false)
            );
            this._animateTo(this.estimate().total);
        });
    }

    ngOnChanges(): void {
        this._formSub?.unsubscribe();
        const flowGroup = this.form?.get('projectFlow') as FormGroup | null;
        if (!flowGroup) return;

        // getRawValue: skipped steps disable their controls, and `steps.*` must still be read.
        this._formSub = flowGroup.valueChanges.pipe(startWith(null)).subscribe(() => {
            this._flow.set(flowGroup.getRawValue() as FlowCostInput);
            this._animateTo(this.estimate().total);
        });
    }

    ngOnDestroy(): void {
        this._formSub?.unsubscribe();
        this._cancelFrame();
    }

    scrollToDetails(event: Event): void {
        event.preventDefault();
        document.getElementById('flow-cost-heading')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    planLabel(): string {
        const { tier, label } = this.planInfo();
        return tier === 'payg' ? this._transloco.translate('unifiedCredits.payg') : label;
    }

    usd(value: number): string {
        return formatUsd(value, Math.round(value * 1000) % 10 === 0 ? 2 : 3);
    }

    private _animateTo(target: number): void {
        this._cancelFrame();
        const from = this.displayTotal();
        const reduceMotion =
            typeof window === 'undefined' ||
            typeof window.requestAnimationFrame !== 'function' ||
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (reduceMotion || from === target) {
            this.displayTotal.set(target);
            return;
        }

        const start = performance.now();
        const step = (now: number): void => {
            const progress = Math.min(1, (now - start) / COUNT_UP_MS);
            const eased = 1 - Math.pow(1 - progress, 3);
            this.displayTotal.set(
                progress === 1 ? target : Math.round((from + (target - from) * eased) * 1000) / 1000
            );
            this._frame = progress < 1 ? window.requestAnimationFrame(step) : null;
        };
        this._frame = window.requestAnimationFrame(step);
    }

    private _cancelFrame(): void {
        if (this._frame != null && typeof window !== 'undefined') {
            window.cancelAnimationFrame(this._frame);
        }
        this._frame = null;
    }
}
