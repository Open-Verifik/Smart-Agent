import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { AccountEnvironmentService } from '../../../core/account/account-environment.service';
import { getQuest } from '../onboarding-quests/quest-catalog';

export interface OnboardingExplanationData {
    taskId: string;
    status: string;
    /** Where the button goes when the quest can't be done yet. */
    link?: string;
}

@Component({
    selector: 'app-onboarding-explanation-modal',
    standalone: true,
    imports: [
        CommonModule,
        MatDialogModule,
        MatButtonModule,
        MatIconModule,
        TranslocoModule,
    ],
    template: `
        <div class="relative flex w-full flex-col bg-white dark:bg-zinc-900">
            <!-- Close Button -->
            <button
                mat-icon-button
                type="button"
                (click)="close()"
                class="!absolute !top-0 !right-0 !text-zinc-400 hover:!text-zinc-700 dark:hover:!text-zinc-200 transition-colors"
            >
                <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">close</mat-icon>
            </button>

            <!-- Header -->
            <div class="flex flex-col items-center text-center mt-2 mb-6">
                <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl border mb-4 border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300"
                >
                    <mat-icon class="!text-[24px] !w-[24px] !h-[24px]">{{ quest.icon }}</mat-icon>
                </div>
                <h2 class="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white leading-snug">
                    {{ quest.titleKey | transloco }}
                </h2>
                <!-- Subtitle with Reward & Status -->
                <p class="mt-2 text-xs text-zinc-500 dark:text-zinc-400 max-w-[340px] leading-relaxed flex items-center gap-1.5 justify-center tabular-nums">
                    <span class="font-semibold text-emerald-600 dark:text-emerald-400">{{ 'home.onboarding.explanationModal.reward' | transloco }}</span>
                    <span class="text-zinc-300 dark:text-zinc-700">•</span>
                    <span>{{ 'home.onboarding.statusLabels.' + data.status | transloco }}</span>
                </p>
            </div>

            <!-- Information Blocks -->
            <div class="space-y-3 mb-7">
                <!-- Item 1: Description -->
                <div class="flex items-start gap-3.5 p-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/50">
                    <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-400">
                        <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">description</mat-icon>
                    </div>
                    <div class="min-w-0">
                        <h3 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {{ 'home.onboarding.explanationModal.sectionDescription' | transloco }}
                        </h3>
                        <p class="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed"
                           [innerHTML]="quest.descriptionKey | transloco">
                        </p>
                    </div>
                </div>

                <!-- Item 2: How to Complete -->
                <div class="flex items-start gap-3.5 p-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/50">
                    <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-200/80 bg-emerald-50 text-emerald-600 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-400">
                        <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">assignment_turned_in</mat-icon>
                    </div>
                    <div class="min-w-0">
                        <h3 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {{ 'home.onboarding.explanationModal.sectionHowTo' | transloco }}
                        </h3>
                        <p class="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed"
                           [innerHTML]="quest.howToKey | transloco">
                        </p>
                    </div>
                </div>

                <!-- Item 3: API Reference (if applicable) -->
                @if (quest.api; as api) {
                    <div class="flex items-start gap-3.5 p-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/50">
                        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                            <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">code</mat-icon>
                        </div>
                        <div class="min-w-0 flex-1">
                            <h3 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                {{ 'home.onboarding.explanationModal.sectionApiReference' | transloco }}
                            </h3>
                            <div class="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 overflow-hidden">
                                <span class="px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider shrink-0"
                                      [ngClass]="{
                                          'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400': api.method === 'POST',
                                          'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400': api.method === 'GET',
                                          'bg-blue-500/10 text-blue-700 dark:text-blue-400': api.method === 'PUT',
                                          'bg-rose-500/10 text-rose-700 dark:text-rose-400': api.method === 'DELETE'
                                      }">
                                    {{ api.method }}
                                </span>
                                <span class="select-all overflow-x-auto whitespace-nowrap scrollbar-none py-0.5">{{ api.endpoint }}</span>
                            </div>
                        </div>
                    </div>
                }
            </div>

            <!-- Actions -->
            <div class="mt-2">
                @if (data.status !== 'COMPLETED') {
                    <button
                        type="button"
                        class="w-full inline-flex items-center justify-center rounded-xl h-11 text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white transition-colors"
                        (click)="goToTask()"
                    >
                        {{
                            (data.taskId === 'complete_kyc'
                                ? 'home.onboarding.explanationModal.verifyIdentity'
                                : data.link
                                  ? 'home.onboarding.quests.turnOnStorage'
                                  : 'home.onboarding.explanationModal.goToTask'
                            ) | transloco
                        }}
                    </button>
                } @else {
                    <button
                        type="button"
                        class="w-full inline-flex items-center justify-center rounded-xl h-11 text-sm font-semibold border border-zinc-200/90 bg-zinc-100 text-zinc-800 hover:bg-zinc-200/80 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                        (click)="close()"
                    >
                        {{ 'home.onboarding.explanationModal.close' | transloco }}
                    </button>
                }
            </div>
        </div>
    `,
    styles: [
        `
            :host {
                display: block;
                position: relative;
            }
        `,
    ],
})
export class OnboardingExplanationModalComponent {
    private _dialogRef = inject(MatDialogRef<OnboardingExplanationModalComponent>);
    private _router = inject(Router);
    private _accountEnv = inject(AccountEnvironmentService);

    readonly data = inject<OnboardingExplanationData>(MAT_DIALOG_DATA);
    readonly quest = getQuest(this.data.taskId);

    close(): void {
        this._dialogRef.close();
    }

    goToTask(): void {
        if (this.data.taskId === 'complete_kyc') {
            this._accountEnv.startCompanyVerification();
            this.close();
            return;
        }
        void this._router.navigateByUrl(this.data.link ?? this.quest.link);
        this.close();
    }
}
