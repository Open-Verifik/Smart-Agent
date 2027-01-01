import { A11yModule } from '@angular/cdk/a11y';
import { OverlayModule } from '@angular/cdk/overlay';
import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';

/**
 * One-line step control for phones: previous and next arrows around the current step,
 * which opens the list of all steps. Default change detection on purpose: `isDone` and `canOpen`
 * read the wizard form, so they are asked again whenever the parent is checked. Knows nothing about any wizard, so others can reuse it.
 */
@Component({
    selector: 'phone-steps',
    standalone: true,
    imports: [A11yModule, NgClass, MatIconModule, OverlayModule, TranslocoModule],
    styles: [':host { display: block; width: 100%; }'],
    template: `
        <ng-container *transloco="let t">
            <div
                #bar
                cdkOverlayOrigin
                #origin="cdkOverlayOrigin"
                class="flex h-12 items-stretch overflow-hidden rounded-xl border border-stone-200 bg-white dark:border-gray-700 dark:bg-gray-900"
            >
                <button
                    type="button"
                    data-testid="phone-steps-previous"
                    class="grid w-12 shrink-0 place-items-center text-stone-700 active:bg-stone-100 disabled:opacity-30 dark:text-stone-200 dark:active:bg-gray-800"
                    [disabled]="!canOpen(stepIndex - 1)"
                    [attr.aria-label]="arrowLabel(t('smartEnrollProjects.setup.go_back'), stepIndex - 1, t)"
                    (click)="stepSelected.emit(stepIndex - 1)"
                >
                    <mat-icon>chevron_left</mat-icon>
                </button>

                <button
                    type="button"
                    data-testid="phone-steps-current"
                    class="flex min-w-0 flex-1 items-center justify-center gap-1 border-x border-stone-200 px-2 active:bg-stone-50 dark:border-gray-700 dark:active:bg-gray-800"
                    [attr.aria-expanded]="listOpen()"
                    (click)="listOpen.set(true)"
                >
                    <span class="flex min-w-0 flex-col items-center">
                        <span class="max-w-full truncate text-sm font-semibold leading-5 text-stone-900 dark:text-white">
                            {{ t(steps[stepIndex]) }}
                        </span>
                        <span class="text-[11px] leading-4 text-stone-500 dark:text-stone-400">
                            {{ t('smartEnrollProjects.setup.steps.steps_count', { current: stepIndex + 1, total: steps.length }) }}
                        </span>
                    </span>
                    <mat-icon class="shrink-0 text-stone-500 transition-transform dark:text-stone-400" [class.rotate-180]="listOpen()">expand_more</mat-icon>
                </button>

                <button
                    type="button"
                    data-testid="phone-steps-next"
                    class="grid w-12 shrink-0 place-items-center text-stone-700 active:bg-stone-100 disabled:opacity-30 dark:text-stone-200 dark:active:bg-gray-800"
                    [disabled]="!canOpen(stepIndex + 1)"
                    [attr.aria-label]="arrowLabel(t('smartEnrollProjects.setup.continue'), stepIndex + 1, t)"
                    (click)="stepSelected.emit(stepIndex + 1)"
                >
                    <mat-icon>chevron_right</mat-icon>
                </button>
            </div>

            <!-- As wide as the whole control, arrows included -->
            <ng-template
                cdkConnectedOverlay
                cdkConnectedOverlayBackdropClass="cdk-overlay-transparent-backdrop"
                [cdkConnectedOverlayHasBackdrop]="true"
                [cdkConnectedOverlayOffsetY]="6"
                [cdkConnectedOverlayOpen]="listOpen()"
                [cdkConnectedOverlayOrigin]="origin"
                [cdkConnectedOverlayWidth]="bar.offsetWidth"
                (backdropClick)="listOpen.set(false)"
                (detach)="listOpen.set(false)"
            >
                <div
                    cdkTrapFocus
                    cdkTrapFocusAutoCapture
                    data-testid="phone-steps-list"
                    class="max-h-[70vh] w-full overflow-y-auto rounded-xl border border-stone-200 bg-white p-1.5 shadow-lg dark:border-gray-700 dark:bg-gray-900"
                >
                    @for (step of steps; track step; let i = $index) {
                        <button
                            type="button"
                            class="flex min-h-12 w-full items-center rounded-lg px-3 text-left text-base disabled:opacity-60"
                            [ngClass]="i === stepIndex ? 'bg-stone-100 dark:bg-gray-800' : 'active:bg-stone-50 dark:active:bg-gray-800'"
                            [disabled]="i !== stepIndex && !canOpen(i)"
                            [attr.aria-current]="i === stepIndex ? 'step' : null"
                            (click)="choose(i)"
                        >
                            <span class="flex items-center gap-3">
                                <span
                                    class="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold"
                                    [ngClass]="
                                        i === stepIndex
                                            ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-900'
                                            : 'bg-stone-100 text-stone-600 dark:bg-gray-700 dark:text-stone-200'
                                    "
                                >
                                    @if (isDone?.(i) && i !== stepIndex) {
                                        <mat-icon class="!m-0 !h-4 !w-4 !text-[16px] !leading-4 !text-current">check</mat-icon>
                                    } @else {
                                        {{ i + 1 }}
                                    }
                                </span>
                                <span
                                    [class.font-semibold]="i === stepIndex"
                                    [ngClass]="
                                        i === stepIndex || canOpen(i)
                                            ? 'text-stone-900 dark:text-white'
                                            : 'text-stone-400 dark:text-slate-400'
                                    "
                                >{{ t(step) }}</span>
                            </span>
                        </button>
                    }
                </div>
            </ng-template>
        </ng-container>
    `,
})
export class PhoneStepsComponent {
    /** Translation keys of the step names. */
    @Input({ required: true }) steps: string[] = [];
    @Input({ required: true }) stepIndex = 0;
    /** Which steps show a check mark. */
    @Input() isDone: ((step: number) => boolean) | null = null;
    /** Which steps can be opened now. */
    @Input({ required: true }) canOpen!: (step: number) => boolean;
    @Output() stepSelected = new EventEmitter<number>();

    readonly listOpen = signal(false);

    choose(step: number): void {
        this.listOpen.set(false);
        if (step !== this.stepIndex) this.stepSelected.emit(step);
    }

    arrowLabel(action: string, target: number, t: (key: string) => string): string {
        const step = this.steps[target];
        return step ? `${action}: ${t(step)}` : action;
    }
}
