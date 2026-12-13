import { CommonModule } from '@angular/common';
import { Component, DestroyRef, Input, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';
import { UserService } from 'app/core/user/user.service';
import type { User } from 'app/core/user/user.types';
import {
    UNIFIED_FLOW_COST_ESTIMATES,
    formatUsd,
    type UnifiedBillingProduct,
    type UnifiedFlowCostEstimate,
} from './unified-billing.util';

/**
 * UX-2: replaces legacy "Subscribe to <product> first" walls on project lists with a clean
 * Unified Credit Balance + Estimated Cost per Flow chip. Projects can always be created;
 * flows are paid from Unified Credits (Sandbox Mode is always $0.00).
 */
@Component({
    selector: 'unified-credit-chip',
    standalone: true,
    imports: [CommonModule, RouterModule, MatIconModule, MatTooltipModule],
    template: `
        <div
            class="mb-4 flex flex-col gap-3 rounded-2xl border border-sky-200/80 bg-gradient-to-r from-sky-50 via-white to-indigo-50/70 px-4 py-3 text-sm shadow-sm dark:border-sky-900/50 dark:from-sky-950/40 dark:via-gray-950 dark:to-indigo-950/30 sm:flex-row sm:items-center sm:justify-between"
            role="status"
            data-testid="unified-credit-chip"
        >
            <div class="flex min-w-0 flex-wrap items-center gap-2">
                <span
                    class="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3 py-1 font-semibold text-sky-900 dark:border-sky-800 dark:bg-gray-900 dark:text-sky-200"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px] text-sky-600 dark:text-sky-300"
                        >account_balance_wallet</mat-icon
                    >
                    Unified Credit Balance:
                    <span class="tabular-nums">{{ balanceLabel() }}</span>
                </span>
                @if (sandboxMode()) {
                    <span
                        class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300"
                    >
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">science</mat-icon>
                        Sandbox Mode · $0.00 per flow
                    </span>
                } @else {
                    <span
                        class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200"
                        [matTooltip]="estimate.flowLabel + (estimate.note ? ' · ' + estimate.note : '')"
                    >
                        Est. cost per {{ estimate.unit }}:
                        <span class="font-semibold tabular-nums text-stone-950 dark:text-white">{{
                            usd(estimate.payg, 3)
                        }}</span>
                        <span class="text-stone-500 dark:text-stone-400"
                            >· from {{ usd(estimate.from, 3) }} on plans</span
                        >
                    </span>
                }
            </div>
            <div class="flex shrink-0 items-center gap-3 text-xs font-medium">
                <span class="hidden text-stone-500 dark:text-stone-400 md:inline"
                    >No product subscription required</span
                >
                <a
                    routerLink="/subscription-plans"
                    [queryParams]="{ focus: estimate.pricingFocus }"
                    class="text-sky-700 underline-offset-4 hover:underline dark:text-sky-300"
                    >See pricing</a
                >
                <a
                    routerLink="/add-credits"
                    class="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1.5 text-white transition hover:bg-sky-700"
                >
                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">add</mat-icon>
                    Add credits
                </a>
            </div>
        </div>
    `,
})
export class UnifiedCreditChipComponent {
    private _userService = inject(UserService);
    private _destroyRef = inject(DestroyRef);

    @Input({ required: true }) product!: UnifiedBillingProduct;

    readonly credits = signal<number | null>(null);
    readonly sandboxMode = signal(false);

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
    }
}
