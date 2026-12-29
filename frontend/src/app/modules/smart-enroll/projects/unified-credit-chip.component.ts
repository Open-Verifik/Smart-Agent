import { CommonModule } from '@angular/common';
import { Component, DestroyRef, Input, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { UserService } from 'app/core/user/user.service';
import type { User } from 'app/core/user/user.types';
import {
    UNIFIED_FLOW_COST_ESTIMATES,
    formatUsd,
    hasDepletedUnifiedCredits,
    resolveProductUnitRate,
    resolveUnifiedPlanTier,
    type BillingGuardError,
    type UnifiedBillingProduct,
    type UnifiedFlowCostEstimate,
    type UnifiedPlanInfo,
} from './unified-billing.util';

/**
 * Unified Credits + Active Global Plan bar shared across project lists.
 * Consolidates balance, active tier rate, depleted-balance notice, and billing
 * guard errors into a single card using layered gradient alerts.
 */
@Component({
    selector: 'unified-credit-chip',
    standalone: true,
    imports: [CommonModule, RouterModule, MatIconModule, MatTooltipModule, TranslocoModule],
    template: `
        <div
            class="relative mb-5 overflow-hidden rounded-2xl border px-4 py-3.5 text-sm transition-colors"
            [ngClass]="
                guardError
                    ? 'border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 shadow-sm dark:border-rose-900/60 dark:from-rose-950/55 dark:via-gray-900/90 dark:to-indigo-950/40'
                    : isDepleted()
                      ? 'border-indigo-200/90 bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 shadow-sm dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45'
                      : 'border-stone-200/90 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900/75'
            "
            [attr.role]="guardError ? 'alert' : 'status'"
            data-testid="unified-credit-chip"
        >
            @if (guardError || isDepleted()) {
                <span
                    class="pointer-events-none absolute -top-10 -right-8 h-28 w-28 rounded-full blur-2xl"
                    [ngClass]="
                        guardError
                            ? 'bg-rose-400/20 dark:bg-rose-500/20'
                            : 'bg-indigo-400/25 dark:bg-indigo-500/20'
                    "
                    aria-hidden="true"
                ></span>
            }

            <div class="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex min-w-0 flex-wrap items-center gap-3">
                    <!-- Wallet / Alert icon badge + Balance -->
                    <div class="flex items-center gap-2.5">
                        <span
                            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                            [ngClass]="
                                guardError
                                    ? 'border-rose-500/20 bg-gradient-to-br from-rose-600 to-indigo-600 text-white shadow-sm'
                                    : isDepleted()
                                      ? 'border-indigo-500/20 bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm'
                                      : 'border-blue-100 bg-blue-50 text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/50 dark:text-blue-400'
                            "
                            aria-hidden="true"
                        >
                            <mat-icon class="!h-[18px] !w-[18px] !text-[18px] !text-current">
                                {{ guardError ? 'error_outline' : 'account_balance_wallet' }}
                            </mat-icon>
                        </span>
                        <div class="leading-tight">
                            <div class="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                                {{ 'unifiedCredits.label' | transloco }}
                            </div>
                            <div class="text-sm font-semibold tabular-nums text-stone-950 dark:text-white">
                                {{ balanceLabel() }}
                            </div>
                        </div>
                    </div>

                    <span
                        class="hidden h-7 w-px bg-stone-200/80 dark:bg-gray-800 sm:inline-block"
                        aria-hidden="true"
                    ></span>

                    <!-- Active Global Plan + Effective Rate (or Sandbox indicator) -->
                    <div class="flex flex-wrap items-center gap-2">
                        <span
                            class="inline-flex items-center rounded-full border border-stone-200 bg-white/85 px-2.5 py-0.5 text-xs font-semibold text-stone-800 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200"
                        >
                            {{ planInfo().tier === 'payg' ? ('unifiedCredits.payg' | transloco) : planInfo().label }}
                        </span>

                        @if (sandboxMode()) {
                            <span
                                class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-current">science</mat-icon>
                                Sandbox · $0.00 / {{ 'unifiedCredits.unit.' + product | transloco }}
                            </span>
                        } @else {
                            <span
                                class="inline-flex items-center gap-1 text-xs text-stone-600 dark:text-stone-300"
                                [matTooltip]="'unifiedCredits.flow.' + product | transloco"
                            >
                                <span class="font-semibold tabular-nums text-stone-950 dark:text-white">
                                    {{ usd(currentRate(), 3) }}
                                </span>
                                <span>/ {{ 'unifiedCredits.unit.' + product | transloco }}</span>
                                @if (!planInfo().isPaidPlan && estimate.from < currentRate()) {
                                    <span class="text-stone-500 dark:text-stone-400">
                                        · {{ 'unifiedCredits.fromOnPlans' | transloco: { price: usd(estimate.from, 3) } }}
                                    </span>
                                }
                            </span>
                        }
                    </div>
                </div>

                <!-- Right Actions (single unified CTA pair) -->
                <div class="flex shrink-0 items-center gap-2 text-xs font-semibold">
                    <a
                        routerLink="/subscription-plans"
                        [queryParams]="{ focus: estimate.pricingFocus }"
                        class="inline-flex items-center rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-stone-700 transition hover:bg-stone-50 hover:text-stone-950 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                    >
                        {{ 'unifiedCredits.plansAndPricing' | transloco }}
                    </a>
                    <a
                        routerLink="/add-credits"
                        class="inline-flex items-center gap-1 rounded-xl bg-stone-950 px-3.5 py-1.5 text-white transition hover:bg-stone-800 dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200"
                    >
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-current">add</mat-icon>
                        <span>{{ 'unifiedCredits.addCredits' | transloco }}</span>
                    </a>
                </div>
            </div>

            @if (guardError; as billErr) {
                <div
                    class="relative mt-3 flex items-start gap-2 border-t border-rose-200/75 pt-2.5 text-xs text-rose-950 dark:border-rose-900/50 dark:text-rose-100"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px] shrink-0 text-rose-600 dark:text-rose-400">
                        warning
                    </mat-icon>
                    <p class="m-0 leading-5">
                        <strong class="font-semibold">
                            {{ 'smartEnrollProjects.billingGuard.' + billErr.code + '.title' | transloco }}:
                        </strong>
                        <span class="ml-1 opacity-90">
                            {{
                                billErr.message ||
                                    ('smartEnrollProjects.billingGuard.' + billErr.code + '.body' | transloco)
                            }}
                        </span>
                    </p>
                </div>
            } @else if (isDepleted()) {
                <div
                    class="relative mt-3 flex items-center gap-2 border-t border-indigo-200/70 pt-2.5 text-xs font-medium text-indigo-950 dark:border-indigo-800/50 dark:text-indigo-100"
                    data-testid="unified-credit-chip-depleted-notice"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px] shrink-0 text-indigo-600 dark:text-indigo-300">
                        info
                    </mat-icon>
                    <span>{{ 'smartEnrollProjects.billingGuard.lowCreditsWarning' | transloco }}</span>
                </div>
            }
        </div>
    `,
})
export class UnifiedCreditChipComponent {
    private _userService = inject(UserService);
    private _destroyRef = inject(DestroyRef);

    @Input({ required: true }) product!: UnifiedBillingProduct;
    @Input() guardError: BillingGuardError | null = null;

    readonly credits = signal<number | null>(null);
    readonly sandboxMode = signal(false);
    readonly planInfo = signal<UnifiedPlanInfo>({
        tier: 'payg',
        label: 'Pay-as-you-go',
        isPaidPlan: false,
    });

    readonly isDepleted = computed(() =>
        hasDepletedUnifiedCredits(this.credits(), this.sandboxMode())
    );

    readonly currentRate = computed(() =>
        resolveProductUnitRate(this.product, this.planInfo().tier)
    );

    constructor() {
        this._userService.user$
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((user) => this._applyUser(user));
    }

    get estimate(): UnifiedFlowCostEstimate {
        return UNIFIED_FLOW_COST_ESTIMATES[this.product] ?? UNIFIED_FLOW_COST_ESTIMATES.smartEnroll;
    }

    balanceLabel(): string {
        const credits = this.credits();
        return credits == null ? '—' : formatUsd(credits, 2);
    }

    usd(value: number, digits = 2): string {
        return formatUsd(value, digits);
    }

    private _applyUser(user: User | null | undefined): void {
        if (!user) return;
        const credits = Number(user.credits);
        this.credits.set(Number.isFinite(credits) ? Math.round(credits * 100) / 100 : null);
        this.sandboxMode.set(
            Boolean(user.clientSettings?.sandboxMode ?? user.settings?.sandboxMode ?? false)
        );
        this.planInfo.set(resolveUnifiedPlanTier(user));
    }
}
