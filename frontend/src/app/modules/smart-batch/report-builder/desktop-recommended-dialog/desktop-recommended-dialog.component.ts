import { Clipboard } from '@angular/cdk/clipboard';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';

export type DesktopRecommendedResult = 'back';

/**
 * Shown while the report designer is open on a small screen. The canvas, palette and property
 * panels need room, so the user is pointed to a larger device. It stays until the screen is bigger
 * or the user leaves the designer.
 */
@Component({
    selector: 'desktop-recommended-dialog',
    standalone: true,
    imports: [MatDialogModule, MatButtonModule, MatIconModule, TranslocoModule],
    template: `
        <div class="flex flex-col items-center bg-white px-6 pb-2 pt-7 text-center dark:bg-zinc-900">
            <div
                class="relative mb-5 flex h-20 w-24 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300"
            >
                <mat-icon class="!h-12 !w-12 text-[48px] leading-[48px]">desktop_windows</mat-icon>
                <span
                    class="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-700"
                >
                    <mat-icon class="!h-5 !w-5 text-[20px] leading-5 text-zinc-500">smartphone</mat-icon>
                </span>
            </div>

            <h2 class="text-xl font-semibold text-zinc-900 dark:text-white">
                {{ 'smartReport.desktopHint.title' | transloco }}
            </h2>
            <p class="mt-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                {{ 'smartReport.desktopHint.message' | transloco }}
            </p>

            <div
                class="mt-5 flex w-full items-start gap-3 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-3 text-left dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
            >
                <mat-icon class="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400">lightbulb</mat-icon>
                <div class="min-w-0">
                    <p class="text-sm font-semibold text-indigo-950 dark:text-indigo-100">
                        {{ 'smartReport.desktopHint.tipTitle' | transloco }}
                    </p>
                    <p class="text-sm text-indigo-900/85 dark:text-indigo-200/90">
                        {{ 'smartReport.desktopHint.tip' | transloco }}
                    </p>
                </div>
            </div>
        </div>

        <div class="flex flex-col gap-2 bg-white px-6 pb-6 pt-4 dark:bg-zinc-900">
            <button
                type="button"
                class="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 text-base font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                (click)="copyLink()"
            >
                <mat-icon class="!h-5 !w-5 !text-[20px] !text-white dark:!text-zinc-900">link</mat-icon>
                {{ 'smartReport.desktopHint.copyLink' | transloco }}
            </button>
            <button
                type="button"
                class="inline-flex h-12 items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-4 text-base font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                (click)="back()"
            >
                {{ 'smartReport.desktopHint.back' | transloco }}
            </button>
        </div>
    `,
})
export class DesktopRecommendedDialogComponent {
    private _ref = inject(MatDialogRef<DesktopRecommendedDialogComponent, DesktopRecommendedResult>);
    private _clipboard = inject(Clipboard);
    private _snack = inject(MatSnackBar);
    private _transloco = inject(TranslocoService);

    copyLink(): void {
        const copied = this._clipboard.copy(window.location.href);

        this._snack.open(
            this._transloco.translate(copied ? 'smartReport.desktopHint.linkCopied' : 'smartReport.desktopHint.copyFailed'),
            undefined,
            { duration: 2500 }
        );
    }

    back(): void {
        this._ref.close('back');
    }
}
