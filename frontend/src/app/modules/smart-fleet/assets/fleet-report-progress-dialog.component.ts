import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { CommonModule, DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoModule } from '@jsverse/transloco';
import {
    FleetReportLogItem,
    FleetReportProgressHub,
    formatFleetLookupUsd,
} from './fleet-report-progress';

@Component({
    selector: 'fleet-report-progress-dialog',
    standalone: true,
    imports: [
        CommonModule,
        DecimalPipe,
        TranslocoModule,
        MatDialogModule,
        MatButtonModule,
        MatIconModule,
        MatProgressBarModule,
        MatProgressSpinnerModule,
    ],
    animations: [
        trigger('stepList', [
            transition('* => *', [
                query(
                    ':enter',
                    [
                        style({ opacity: 0, transform: 'translateY(8px)' }),
                        stagger(40, [animate('280ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))]),
                    ],
                    { optional: true }
                ),
            ]),
        ]),
        trigger('pulseActive', [
            transition(':enter', [style({ opacity: 0.6 }), animate('600ms ease-in-out', style({ opacity: 1 }))]),
        ]),
    ],
    template: `
        <div class="fleet-report-progress bg-white px-6 pb-6 pt-5 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
            <div class="mb-5 flex items-start gap-4">
                <div
                    class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                    [ngClass]="
                        data.hub.errorMessage()
                            ? 'border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-800/60 dark:bg-rose-950/50 dark:text-rose-300'
                            : data.hub.phase() === 'run' && data.hub.success()
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : 'border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100'
                    "
                    [class.fleet-report-progress__icon--done]="data.hub.phase() === 'run' && data.hub.success()"
                >
                    <mat-icon class="!h-6 !w-6 !text-[24px]">{{
                        data.hub.estimateLoading()
                            ? 'payments'
                            : data.hub.phase() === 'estimate'
                              ? 'payments'
                              : data.hub.errorMessage()
                                ? 'error_outline'
                                : data.hub.success()
                                  ? 'check_circle'
                                  : 'sync'
                    }}</mat-icon>
                </div>
                <div class="min-w-0 flex-1">
                    <h2 class="text-lg font-semibold leading-snug text-zinc-900 dark:text-white">
                        {{
                            (data.hub.phase() === 'estimate'
                                ? 'smartFleet.assets.reportEstimateTitle'
                                : 'smartFleet.assets.reportProgressTitle')
                                | transloco
                        }}
                    </h2>
                    <p *ngIf="data.hub.title()" class="truncate text-sm text-zinc-500 dark:text-zinc-400">
                        {{ data.hub.title() }}
                    </p>
                    <div *ngIf="data.hub.phase() === 'run' && data.hub.runMode() as mode" class="mt-2 flex flex-col gap-1">
                        <span
                            class="inline-flex w-fit items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                        >
                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">{{ mode === 'async' ? 'cloud_queue' : 'bolt' }}</mat-icon>
                            {{
                                (mode === 'async' ? 'createBatchConfig.runModeAsync' : 'createBatchConfig.runModeSync')
                                    | transloco
                            }}
                        </span>
                        <p *ngIf="data.hub.runModeHintKey()" class="text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                            {{ data.hub.runModeHintKey() | transloco }}
                        </p>
                    </div>
                </div>
            </div>

            @if (data.hub.phase() === 'estimate') {
                <div class="rounded-xl border border-zinc-200/90 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
                    @if (data.hub.estimateLoading()) {
                        <div class="flex items-center justify-center gap-3 py-8 text-sm text-zinc-500 dark:text-zinc-400">
                            <mat-spinner diameter="28"></mat-spinner>
                            {{ 'smartFleet.assets.reportEstimateLoading' | transloco }}
                        </div>
                    } @else {
                        @if (data.hub.estimate(); as est) {
                            <p class="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                {{ 'smartFleet.assets.reportEstimateConsultOnly' | transloco }}
                            </p>
                            <p class="mt-3 text-3xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                {{ est.totalCredits | number: '1.0-2' }}
                                <span class="text-sm font-medium text-zinc-500 dark:text-zinc-400">{{
                                    'smartFleet.assets.reportEstimateCreditsLabel' | transloco
                                }}</span>
                            </p>
                            <p class="mt-1 text-xl font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                                {{ formatUsd(est.totalCredits) }}
                                <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400">USD</span>
                            </p>
                            <p class="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                                @if (data.hub.vehicleCount() === 1) {
                                    {{
                                        'smartFleet.assets.reportEstimateOneVehicle'
                                            | transloco
                                                : {
                                                      credits: est.creditsPerItem | number: '1.0-2',
                                                      usd: formatUsd(est.creditsPerItem),
                                                  }
                                    }}
                                } @else {
                                    {{
                                        'smartFleet.assets.reportEstimateBulk'
                                            | transloco
                                                : {
                                                      count: data.hub.vehicleCount(),
                                                      perVehicle: est.creditsPerItem | number: '1.0-2',
                                                      perVehicleUsd: formatUsd(est.creditsPerItem),
                                                      total: est.totalCredits | number: '1.0-2',
                                                      totalUsd: formatUsd(est.totalCredits),
                                                  }
                                    }}
                                }
                            </p>
                            @if (est.breakdown?.length) {
                                <p class="mt-4 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartFleet.assets.reportEstimateBreakdownHint' | transloco }}
                                </p>
                                <ul class="mt-2 space-y-1.5 text-xs">
                                    @for (line of est.breakdown; track line.sequence) {
                                        <li class="flex justify-between gap-2 text-zinc-600 dark:text-zinc-300">
                                            <span class="truncate font-mono">{{ line.featureCode }}</span>
                                            <span class="shrink-0 text-right font-medium tabular-nums">
                                                {{ line.total | number: '1.0-2' }}
                                                <span class="text-zinc-400">· {{ formatUsd(line.total) }}</span>
                                            </span>
                                        </li>
                                    }
                                </ul>
                            }
                            <p class="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                                {{
                                    'smartFleet.assets.reportEstimateAvailable'
                                        | transloco
                                            : {
                                                  credits: est.availableCredits | number: '1.0-2',
                                                  usd: formatUsd(est.availableCredits),
                                              }
                                }}
                            </p>
                            @if (est.sufficientCredits === false) {
                                <p class="mt-2 text-sm font-medium text-rose-600 dark:text-rose-400">
                                    {{
                                        'smartFleet.assets.reportEstimateShortfall'
                                            | transloco
                                                : {
                                                      credits: est.shortfall | number: '1.0-2',
                                                      usd: formatUsd(est.shortfall),
                                                  }
                                    }}
                                </p>
                            }
                        }
                    }
                </div>

                <div class="mt-6 flex justify-end gap-2.5">
                    <button
                        type="button"
                        (click)="cancel()"
                        class="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                        {{ 'smartFleet.dismiss' | transloco }}
                    </button>
                    <button
                        type="button"
                        [disabled]="data.hub.estimateLoading() || !data.hub.canConfirmEstimate()"
                        (click)="confirm()"
                        class="inline-flex min-h-[38px] items-center justify-center rounded-xl bg-zinc-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        {{ 'smartFleet.assets.reportEstimateConfirm' | transloco }}
                    </button>
                </div>
            } @else {
                <div class="mb-5 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div
                        class="h-full rounded-full transition-all duration-300"
                        [ngClass]="
                            data.hub.errorMessage()
                                ? 'bg-rose-600 dark:bg-rose-500'
                                : data.hub.success()
                                  ? 'bg-emerald-600 dark:bg-emerald-500'
                                  : 'bg-zinc-900 dark:bg-zinc-100'
                        "
                        [style.width.%]="data.hub.percent()"
                    ></div>
                </div>

                <ul
                    class="fleet-report-progress__steps max-h-72 space-y-2 overflow-y-auto pr-1"
                    [@stepList]="data.hub.items().length"
                >
                    <li
                        *ngFor="let item of data.hub.items(); trackBy: trackStep"
                        class="fleet-report-progress__step flex items-start gap-3 rounded-xl px-3 py-2 text-sm"
                        [class.fleet-report-progress__step--active]="item.status === 'active'"
                        [class.fleet-report-progress__step--done]="item.status === 'done'"
                        [class.fleet-report-progress__step--error]="item.status === 'error'"
                    >
                        <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                            <mat-icon *ngIf="item.status === 'done'" class="!h-5 !w-5 !text-[20px] text-emerald-600 dark:text-emerald-400">
                                check_circle
                            </mat-icon>
                            <mat-icon *ngIf="item.status === 'error'" class="!h-5 !w-5 !text-[20px] text-rose-600 dark:text-rose-400">
                                cancel
                            </mat-icon>
                            <span
                                *ngIf="item.status === 'active'"
                                class="fleet-report-progress__spinner inline-block h-4 w-4 rounded-full border-2 border-zinc-900 border-t-transparent dark:border-zinc-100 dark:border-t-transparent"
                                [@pulseActive]
                            ></span>
                        </span>
                        <span class="min-w-0 leading-normal text-zinc-700 dark:text-zinc-200">
                            {{ item.labelKey | transloco: item.params }}
                        </span>
                    </li>
                </ul>

                <p *ngIf="data.hub.errorMessage() as err" class="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
                    {{ err }}
                </p>
                <p
                    *ngIf="data.hub.success() && !data.hub.errorMessage()"
                    class="mt-4 text-sm font-medium text-emerald-700 dark:text-emerald-400"
                >
                    {{ 'smartFleet.assets.reportProgressDone' | transloco }}
                </p>

                <div class="mt-6 flex justify-end">
                    <button
                        type="button"
                        [disabled]="!data.hub.finished()"
                        (click)="close()"
                        class="inline-flex min-h-[38px] items-center justify-center rounded-xl bg-zinc-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        {{ (data.hub.success() ? 'smartFleet.assets.reportProgressClose' : 'smartFleet.dismiss') | transloco }}
                    </button>
                </div>
            }
        </div>
    `,
    styles: `
        .fleet-report-progress__icon--done mat-icon {
            animation: fleet-progress-pop 420ms ease-out;
        }

        .fleet-report-progress__step--active {
            background: rgb(24 24 27 / 0.05);
        }

        :host-context(.dark) .fleet-report-progress__step--active {
            background: rgb(250 250 250 / 0.06);
        }

        .fleet-report-progress__step--done {
            opacity: 0.85;
        }

        .fleet-report-progress__spinner {
            animation: fleet-progress-spin 0.75s linear infinite;
        }

        :host ::ng-deep .fleet-report-progress-dialog-panel .mat-mdc-dialog-surface {
            border-radius: 1rem;
        }

        @keyframes fleet-progress-spin {
            to {
                transform: rotate(360deg);
            }
        }

        @keyframes fleet-progress-pop {
            0% {
                transform: scale(0.6);
                opacity: 0;
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }
    `,
})
export class FleetReportProgressDialogComponent {
    private _ref = inject(MatDialogRef<FleetReportProgressDialogComponent>);
    data = inject<{ hub: FleetReportProgressHub }>(MAT_DIALOG_DATA);

    formatUsd(credits: number): string {
        return formatFleetLookupUsd(credits);
    }

    trackStep(_index: number, item: FleetReportLogItem): string {
        return item.id;
    }

    confirm(): void {
        this.data.hub.confirmRun();
    }

    cancel(): void {
        this.data.hub.cancelEstimate();
        this._ref.close(false);
    }

    close(): void {
        this._ref.close(true);
    }
}
