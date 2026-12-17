import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { AccountEnvironmentService } from '../../../core/account/account-environment.service';

export interface OnboardingExplanationData {
    taskId: string;
    status: string;
}

interface TaskTechnicalInfo {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    endpoint: string;
    icon: string;
    badgeClass: string;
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
                    class="flex h-12 w-12 items-center justify-center rounded-xl border mb-4"
                    [ngClass]="
                        techInfo?.badgeClass ||
                        'border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300'
                    "
                >
                    <mat-icon class="!text-[24px] !w-[24px] !h-[24px]">{{ techInfo?.icon || 'help' }}</mat-icon>
                </div>
                <h2 class="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white leading-snug">
                    {{ 'home.onboarding.tasks.' + data.taskId | transloco }}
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
                           [innerHTML]="'home.onboarding.explanations.' + data.taskId + '.description' | transloco">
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
                           [innerHTML]="'home.onboarding.explanations.' + data.taskId + '.requirement' | transloco">
                        </p>
                    </div>
                </div>

                <!-- Item 3: API Reference (if applicable) -->
                @if (techInfo && showApiReference()) {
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
                                          'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400': techInfo.method === 'POST',
                                          'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400': techInfo.method === 'GET',
                                          'bg-blue-500/10 text-blue-700 dark:text-blue-400': techInfo.method === 'PUT',
                                          'bg-rose-500/10 text-rose-700 dark:text-rose-400': techInfo.method === 'DELETE'
                                      }">
                                    {{ techInfo.method }}
                                </span>
                                <span class="select-all overflow-x-auto whitespace-nowrap scrollbar-none py-0.5">{{ techInfo.endpoint }}</span>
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
                        {{ (data.taskId === 'complete_kyc' ? 'home.onboarding.explanationModal.verifyIdentity' : 'home.onboarding.explanationModal.goToTask') | transloco }}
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
export class OnboardingExplanationModalComponent implements OnInit {
    private _dialogRef = inject(MatDialogRef<OnboardingExplanationModalComponent>);
    private _router = inject(Router);
    private _accountEnv = inject(AccountEnvironmentService);

    techInfo: TaskTechnicalInfo | null = null;

    private readonly _techMap: Record<string, TaskTechnicalInfo> = {
        test_smartcheck: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/postman/run',
            icon: 'terminal',
            badgeClass: 'border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/70 dark:text-blue-300',
        },
        test_collection_demo: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/face-recognition/collections',
            icon: 'folder_open',
            badgeClass: 'border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300',
        },
        test_add_person_demo: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/face-recognition/collections/:code/persons',
            icon: 'person_add',
            badgeClass: 'border-rose-200/80 bg-rose-50 text-rose-700 dark:border-rose-800/70 dark:bg-rose-950/70 dark:text-rose-300',
        },
        test_search_person_demo: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/face-recognition/search',
            icon: 'search',
            badgeClass: 'border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-emerald-300',
        },
        test_liveness_demo: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/biometrics/liveness',
            icon: 'face',
            badgeClass: 'border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300',
        },
        test_humanauthn_creation: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/human-id/encrypt',
            icon: 'vpn_key',
            badgeClass: 'border-zinc-200/90 bg-zinc-100 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200',
        },
        test_humanauthn_decryption: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/human-id/decrypt',
            icon: 'lock_open',
            badgeClass: 'border-sky-200/80 bg-sky-50 text-sky-700 dark:border-sky-800/70 dark:bg-sky-950/70 dark:text-sky-300',
        },
        test_humanauthn_preview: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/human-id/preview',
            icon: 'visibility',
            badgeClass: 'border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/70 dark:text-blue-300',
        },
        subscribe_smart_access: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/subscriptions',
            icon: 'subscriptions',
            badgeClass: 'border-zinc-200/90 bg-zinc-100 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200',
        },
        subscribe_smart_enroll: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/subscriptions',
            icon: 'subscriptions',
            badgeClass: 'border-zinc-200/90 bg-zinc-100 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200',
        },
        add_billing_details: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/client-settings',
            icon: 'payment',
            badgeClass: 'border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-emerald-300',
        },
        complete_kyc: {
            method: 'POST',
            endpoint: 'https://api.verifik.co/v2/kyc/verify',
            icon: 'verified_user',
            badgeClass: 'border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-emerald-300',
        },
    };

    constructor(@Inject(MAT_DIALOG_DATA) public data: OnboardingExplanationData) {}

    ngOnInit(): void {
        this.techInfo = this._techMap[this.data.taskId] || null;
    }

    showApiReference(): boolean {
        return this.data.taskId.startsWith('test_');
    }

    close(): void {
        this._dialogRef.close();
    }

    goToTask(): void {
        if (this.data.taskId === 'complete_kyc') {
            this._accountEnv.startCompanyVerification();
            this.close();
            return;
        }
        const link = this.getTaskLink(this.data.taskId);
        void this._router.navigate([link]);
        this.close();
    }

    private getTaskLink(taskId: string): string {
        switch (taskId) {
            case 'test_smartcheck': return '/postman';
            case 'test_collection_demo': return '/smart-enroll/demos/create-collection';
            case 'test_add_person_demo': return '/smart-enroll/demos/create-person';
            case 'test_search_person_demo': return '/smart-enroll/demos/search-person';
            case 'test_liveness_demo': return '/smart-enroll/demos/liveness';
            case 'test_humanauthn_creation': return '/smart-enroll/demos/humanid-create-qr';
            case 'test_humanauthn_decryption':
                return '/smart-enroll/demos/humanid-decrypt';
            case 'test_humanauthn_preview':
                return '/smart-enroll/demos/humanid-preview';
            case 'subscribe_smart_access':
                return '/smart-access/projects';
            case 'subscribe_smart_enroll':
                return '/smart-enroll/projects';
            case 'add_billing_details': return '/settings/billing-details';
            case 'complete_kyc': return '/home';
            default: return '/home';
        }
    }
}
