import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
    selector: 'home-sandbox-mode-info-modal',
    standalone: true,
    imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule, TranslocoModule],
    template: `
        <div class="flex max-w-lg flex-col bg-white dark:bg-zinc-900">
            <div class="flex items-start justify-between gap-4 border-b border-zinc-200/85 px-6 pb-4 pt-6 dark:border-zinc-800">
                <div class="flex min-w-0 items-start gap-3">
                    <div
                        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300"
                    >
                        <mat-icon class="!h-5 !w-5 !text-[20px]">science</mat-icon>
                    </div>
                    <div class="min-w-0 pt-1">
                        <h2 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                            {{ 'home.sandbox.modalTitle' | transloco }}
                        </h2>
                    </div>
                </div>
                <button
                    mat-icon-button
                    type="button"
                    (click)="close()"
                    class="!-mr-2 shrink-0 !text-zinc-400 hover:!text-zinc-700 dark:hover:!text-zinc-200"
                >
                    <mat-icon>close</mat-icon>
                </button>
            </div>
            <div class="space-y-4 px-6 py-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                <p>{{ 'home.sandbox.modalIntro' | transloco }}</p>
                <ul class="list-disc space-y-2 pl-5 text-zinc-600 dark:text-zinc-400">
                    <li>{{ 'home.sandbox.modalBullet1' | transloco }}</li>
                    <li>{{ 'home.sandbox.modalBullet2' | transloco }}</li>
                    <li>{{ 'home.sandbox.modalBullet3' | transloco }}</li>
                </ul>
                <p
                    class="rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-3.5 text-xs leading-relaxed text-zinc-700 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-zinc-200"
                >
                    {{ 'home.sandbox.modalFooter' | transloco }}
                </p>
            </div>
            <div class="flex justify-end border-t border-zinc-200/85 px-6 py-4 dark:border-zinc-800">
                <button
                    type="button"
                    (click)="close()"
                    class="inline-flex min-h-[38px] items-center justify-center rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                >
                    {{ 'home.sandbox.modalClose' | transloco }}
                </button>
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
export class SandboxModeInfoModalComponent {
    private _dialogRef = inject(MatDialogRef<SandboxModeInfoModalComponent>);

    close(): void {
        this._dialogRef.close();
    }
}
