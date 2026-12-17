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
    selector: 'home-tutorial-modal',
    standalone: true,
    imports: [
        CommonModule,
        MatDialogModule,
        MatButtonModule,
        MatIconModule,
        TranslocoModule,
    ],
    template: `
        <div class="flex flex-col w-full max-w-lg bg-white dark:bg-zinc-900">
            <!-- Header with obsidian progress bar -->
            <div class="relative px-6 pt-6 pb-4">
                <div class="absolute top-0 left-0 right-0 h-1 bg-zinc-200 dark:bg-zinc-800">
                    <div
                        class="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-300"
                        [style.width.%]="progressPercent()"
                    ></div>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                        {{ 'home.tutorial.stepOf' | transloco: { current: currentStep() + 1, total: steps.length } }}
                    </span>
                    <button
                        mat-icon-button
                        type="button"
                        (click)="close()"
                        class="!-mr-2 !text-zinc-400 hover:!text-zinc-700 dark:hover:!text-zinc-200"
                    >
                        <mat-icon>close</mat-icon>
                    </button>
                </div>
            </div>

            <!-- Content -->
            <div class="px-6 pb-6">
                <div class="flex flex-col items-center text-center py-7">
                    <!-- Architectural Icon -->
                    <div
                        class="w-16 h-16 rounded-2xl bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center mb-5 shadow-xs"
                    >
                        <mat-icon class="!w-8 !h-8 !text-[32px] !text-white dark:!text-zinc-900">{{
                            currentStepData().icon
                        }}</mat-icon>
                    </div>

                    <!-- Title -->
                    <h2 class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white mb-2.5">
                        {{ currentStepData().titleKey | transloco }}
                    </h2>

                    <!-- Description -->
                    <p class="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed max-w-md">
                        {{ currentStepData().descriptionKey | transloco }}
                    </p>

                    <!-- Tip -->
                    @if (currentStepData().tipKey) {
                        <div
                            class="mt-5 flex items-start gap-2.5 p-3.5 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 text-left w-full"
                        >
                            <mat-icon class="text-indigo-600 dark:text-indigo-400 !w-5 !h-5 !text-[20px] shrink-0">lightbulb</mat-icon>
                            <span class="text-xs leading-relaxed text-zinc-700 dark:text-zinc-200">{{
                                currentStepData().tipKey | transloco
                            }}</span>
                        </div>
                    }
                </div>

                <!-- Navigation -->
                <div
                    class="flex items-center justify-between pt-4 border-t border-zinc-200/85 dark:border-zinc-800"
                >
                    <button
                        type="button"
                        (click)="prevStep()"
                        [disabled]="currentStep() === 0"
                        class="inline-flex min-h-[36px] items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:pointer-events-none disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">arrow_back</mat-icon>
                        <span>{{ 'home.tutorial.back' | transloco }}</span>
                    </button>

                    <div class="flex gap-1.5">
                        @for (step of steps; track $index) {
                            <span
                                class="h-1.5 rounded-full transition-all duration-300"
                                [class.w-4]="$index === currentStep()"
                                [class.w-1.5]="$index !== currentStep()"
                                [class.bg-zinc-900]="$index === currentStep()"
                                [class.dark:bg-zinc-100]="$index === currentStep()"
                                [class.bg-zinc-300]="$index !== currentStep()"
                                [class.dark:bg-zinc-700]="$index !== currentStep()"
                            ></span>
                        }
                    </div>

                    @if (currentStep() < steps.length - 1) {
                        <button
                            type="button"
                            (click)="nextStep()"
                            class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <span>{{ 'home.tutorial.next' | transloco }}</span>
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">arrow_forward</mat-icon>
                        </button>
                    } @else {
                        <button
                            type="button"
                            (click)="close()"
                            class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <span>{{ 'home.tutorial.getStarted' | transloco }}</span>
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">rocket_launch</mat-icon>
                        </button>
                    }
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
export class HomeTutorialModalComponent {
    private _dialogRef = inject(MatDialogRef<HomeTutorialModalComponent>);

    currentStep = signal(0);

    steps: TutorialStep[] = [
        {
            icon: 'waving_hand',
            titleKey: 'home.tutorial.step0Title',
            descriptionKey: 'home.tutorial.step0Desc',
            tipKey: 'home.tutorial.step0Tip',
        },
        {
            icon: 'chat',
            titleKey: 'home.tutorial.step1Title',
            descriptionKey: 'home.tutorial.step1Desc',
        },
        {
            icon: 'terminal',
            titleKey: 'home.tutorial.step2Title',
            descriptionKey: 'home.tutorial.step2Desc',
        },
        {
            icon: 'cloud_upload',
            titleKey: 'home.tutorial.step3Title',
            descriptionKey: 'home.tutorial.step3Desc',
            tipKey: 'home.tutorial.step3Tip',
        },
        {
            icon: 'build',
            titleKey: 'home.tutorial.step4Title',
            descriptionKey: 'home.tutorial.step4Desc',
        },
        {
            icon: 'credit_card',
            titleKey: 'home.tutorial.step5Title',
            descriptionKey: 'home.tutorial.step5Desc',
        },
    ];

    currentStepData = () => this.steps[this.currentStep()];

    progressPercent = () => ((this.currentStep() + 1) / this.steps.length) * 100;

    nextStep(): void {
        if (this.currentStep() < this.steps.length - 1) {
            this.currentStep.update((v) => v + 1);
        }
    }

    prevStep(): void {
        if (this.currentStep() > 0) {
            this.currentStep.update((v) => v - 1);
        }
    }

    close(): void {
        this._dialogRef.close();
    }
}
