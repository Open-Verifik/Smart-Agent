import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    Input,
    OnChanges,
    computed,
    inject,
    signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { UserService } from 'app/core/user/user.service';
import { Subscription } from 'rxjs';
import { estimateFlowCost, type FlowCostInput } from '../setup/flow-cost.util';
import { SmartEnrollProjectsService } from '../smart-enroll-projects.service';
import type { EnrollProjectFlow } from '../smart-enroll-projects.types';
import { summarizeFunnel, type ProjectCardStats } from './project-card-stats.util';
import { formatUsd, resolveUnifiedPlanTier, type UnifiedPlanTier } from '../unified-billing.util';

/**
 * Enrollment statistics for one project card: enrollments, completions, completion rate and the
 * per-enrollment cost of its flow on the account's Global Subscription plan. Replaces the old
 * per-product SmartEnroll quota gauges for Unified Credits accounts.
 */
@Component({
    selector: 'project-card-stats',
    standalone: true,
    imports: [CommonModule, MatTooltipModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styles: [
        `
            :host {
                display: block;
            }
            .stat-bar {
                transition: width 600ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .stat-skeleton {
                animation: stat-pulse 1.2s ease-in-out infinite;
            }
            @keyframes stat-pulse {
                0%,
                100% {
                    opacity: 0.45;
                }
                50% {
                    opacity: 1;
                }
            }
            @media (prefers-reduced-motion: reduce) {
                .stat-bar {
                    transition: none;
                }
                .stat-skeleton {
                    animation: none;
                }
            }
        `,
    ],
    template: `
        <dl
            class="m-0 mt-4 grid grid-cols-3 gap-2 border-t border-zinc-100 pt-3.5 dark:border-zinc-800/80"
            data-testid="project-card-stats"
        >
            <div>
                <dt class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    {{ 'projectCardStats.enrollments' | transloco }}
                </dt>
                <dd class="m-0 mt-0.5 text-base font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                    @if (loading()) {
                        <span class="stat-skeleton inline-block h-4 w-8 rounded bg-zinc-200 dark:bg-zinc-700"></span>
                    } @else {
                        {{ stats().total | number }}
                    }
                </dd>
            </div>
            <div>
                <dt class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    {{ 'projectCardStats.completed' | transloco }}
                </dt>
                <dd class="m-0 mt-0.5 text-base font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                    @if (loading()) {
                        <span class="stat-skeleton inline-block h-4 w-8 rounded bg-zinc-200 dark:bg-zinc-700"></span>
                    } @else if (stats().completionRate === null) {
                        <span class="text-zinc-400 dark:text-zinc-500">—</span>
                    } @else {
                        {{ stats().completionRate }}%
                        <span class="text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                            ({{ stats().completed | number }})
                        </span>
                    }
                </dd>
            </div>
            <div [matTooltip]="costTooltip()">
                <dt class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    {{ 'projectCardStats.perEnrollment' | transloco }}
                </dt>
                <dd class="m-0 mt-0.5 text-base font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                    @if (cost().items.length) {
                        {{ usd(cost().total) }}
                    } @else {
                        <span class="text-zinc-400 dark:text-zinc-500">—</span>
                    }
                </dd>
            </div>
            <div
                class="col-span-3 h-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800"
                role="presentation"
            >
                <div
                    class="stat-bar h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                    [style.width.%]="loading() ? 0 : (stats().completionRate ?? 0)"
                ></div>
            </div>
        </dl>
    `,
})
export class ProjectCardStatsComponent implements OnChanges {
    private _projectsService = inject(SmartEnrollProjectsService);
    private _userService = inject(UserService);
    private _transloco = inject(TranslocoService);
    private _destroyRef = inject(DestroyRef);
    private _sub?: Subscription;
    private _loadedFor: string | null = null;

    @Input({ required: true }) projectId!: string;
    @Input() flow: EnrollProjectFlow | null | undefined = null;

    readonly loading = signal(true);
    readonly stats = signal<ProjectCardStats>(summarizeFunnel(null));
    private readonly _tier = signal<UnifiedPlanTier>('payg');
    private readonly _flow = signal<FlowCostInput | null>(null);
    readonly cost = computed(() => estimateFlowCost(this._flow(), this._tier()));

    constructor() {
        this._userService.user$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((user) => {
            if (user) this._tier.set(resolveUnifiedPlanTier(user).tier);
        });
        this._destroyRef.onDestroy(() => this._sub?.unsubscribe());
    }

    ngOnChanges(): void {
        this._flow.set((this.flow ?? null) as FlowCostInput | null);
        if (!this.projectId || this._loadedFor === this.projectId) return;

        this._loadedFor = this.projectId;
        this.loading.set(true);
        this._sub?.unsubscribe();
        this._sub = this._projectsService.getProjectFunnel(this.projectId).subscribe((funnel) => {
            this.stats.set(summarizeFunnel(funnel));
            this.loading.set(false);
        });
    }

    usd(value: number): string {
        return formatUsd(value, Math.round(value * 1000) % 10 === 0 ? 2 : 3);
    }

    costTooltip(): string {
        const cost = this.cost();
        if (!cost.items.length) return this._transloco.translate('projectCardStats.finishSetup');
        const lines = cost.items
            .filter((item) => item.unitPrice !== null)
            .map((item) => `${this._transloco.translate('projectCardStats.items.' + item.key)} ${this.usd(item.amount)}`);
        if (cost.hasCarrierPricedItems) lines.push(this._transloco.translate('projectCardStats.carrierRate'));
        return lines.join(' · ');
    }
}
