import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';

interface TutorialStep {
    icon: string;
    titleKey: string;
    descriptionKey: string;
    tipKey?: string;
}

@Component({
    selector: 'batch-tutorial-modal',
    standalone: true,
    imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule, TranslocoModule],
    template: `
        <div class="flex flex-col w-full max-w-lg bg-white dark:bg-zinc-900">
            <!-- Header with progress -->
            <div class="relative px-6 pt-6 pb-4">
                <div class="absolute top-0 left-0 right-0 h-1 bg-zinc-200 dark:bg-zinc-800">
                    <div
                        class="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-300"
                        [style.width.%]="progressPercent()"
                    ></div>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-xs font-semibold tabular-nums text-zinc-500 dark:text-zinc-400">
                        {{ 'batchTutorial.stepOf' | transloco: { current: currentStep() + 1, total: steps.length } }}
                    </span>
                    <button mat-icon-button (click)="close()" class="!-mr-2 text-zinc-500 dark:text-zinc-400">
                        <mat-icon>close</mat-icon>
                    </button>
                </div>
            </div>

            <!-- Content -->
            <div class="px-6 pb-6">
                <div class="flex flex-col items-center text-center py-8">
                    <!-- Obsidian Icon -->
                    <div
                        class="w-16 h-16 rounded-2xl bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center mb-6 shadow-sm"
                    >
                        <mat-icon class="!w-8 !h-8 !text-[32px] !text-white dark:!text-zinc-900">{{
                            currentStepData().icon
                        }}</mat-icon>
                    </div>

                    <!-- Title -->
                    <h2 class="text-xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
                        {{ currentStepData().titleKey | transloco }}
                    </h2>

                    <!-- Description -->
                    <p class="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed max-w-md">
                        {{ currentStepData().descriptionKey | transloco }}
                    </p>

                    <!-- Tip -->
                    <div
                        *ngIf="currentStepData().tipKey"
                        class="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 text-left"
                    >
                        <mat-icon class="text-indigo-600 dark:text-indigo-400 !w-5 !h-5 shrink-0 icon-size-5"
                            >lightbulb</mat-icon
                        >
                        <span class="text-xs leading-relaxed text-indigo-950 dark:text-indigo-100">{{
                            currentStepData().tipKey | transloco
                        }}</span>
                    </div>
                </div>

                <!-- Navigation -->
                <div
                    class="flex items-center justify-between pt-4 border-t border-zinc-200/85 dark:border-zinc-800"
                >
                    <button
                        type="button"
                        (click)="prevStep()"
                        [disabled]="currentStep() === 0"
                        class="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">arrow_back</mat-icon>
                        {{ 'batchTutorial.back' | transloco }}
                    </button>

                    <div class="flex gap-1.5">
                        <span
                            *ngFor="let step of steps; let i = index"
                            class="w-2 h-2 rounded-full transition-all duration-300"
                            [class.bg-zinc-900]="i === currentStep()"
                            [class.dark:bg-zinc-100]="i === currentStep()"
                            [class.bg-zinc-300]="i !== currentStep()"
                            [class.dark:bg-zinc-700]="i !== currentStep()"
                        ></span>
                    </div>

                    <button
                        *ngIf="currentStep() < steps.length - 1"
                        type="button"
                        (click)="nextStep()"
                        class="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        {{ 'batchTutorial.next' | transloco }}
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">arrow_forward</mat-icon>
                    </button>
                    <button
                        *ngIf="currentStep() === steps.length - 1"
                        type="button"
                        (click)="close()"
                        class="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        {{ 'batchTutorial.getStarted' | transloco }}
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">rocket_launch</mat-icon>
                    </button>
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            :host {
                display: block;
            }
        `,
    ],
})
export class TutorialModalComponent {
    private _dialogRef = inject(MatDialogRef<TutorialModalComponent>);

    currentStep = signal(0);

    steps: TutorialStep[] = [
        {
            icon: 'waving_hand',
            titleKey: 'batchTutorial.welcomeTitle',
            descriptionKey: 'batchTutorial.welcomeDesc',
            tipKey: 'batchTutorial.welcomeTip',
        },
        {
            icon: 'edit',
            titleKey: 'batchTutorial.step1Title',
            descriptionKey: 'batchTutorial.step1Desc',
        },
        {
            icon: 'download',
            titleKey: 'batchTutorial.step2Title',
            descriptionKey: 'batchTutorial.step2Desc',
            tipKey: 'batchTutorial.step2Tip',
        },
        {
            icon: 'table_chart',
            titleKey: 'batchTutorial.step3Title',
            descriptionKey: 'batchTutorial.step3Desc',
            tipKey: 'batchTutorial.step3Tip',
        },
        {
            icon: 'cloud_upload',
            titleKey: 'batchTutorial.step4Title',
            descriptionKey: 'batchTutorial.step4Desc',
        },
        {
            icon: 'visibility',
            titleKey: 'batchTutorial.step5Title',
            descriptionKey: 'batchTutorial.step5Desc',
            tipKey: 'batchTutorial.step5Tip',
        },
    ];

    currentStepData = () => this.steps[this.currentStep()];

    progressPercent = () => ((this.currentStep() + 1) / this.steps.length) * 100;

    nextStep() {
        if (this.currentStep() < this.steps.length - 1) {
            this.currentStep.update((v) => v + 1);
        }
    }

    prevStep() {
        if (this.currentStep() > 0) {
            this.currentStep.update((v) => v - 1);
        }
    }

    close() {
        this._dialogRef.close();
    }
}
