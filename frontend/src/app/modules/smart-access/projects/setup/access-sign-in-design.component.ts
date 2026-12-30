import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, Input, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslocoModule } from '@jsverse/transloco';

import { doorPalette } from './preview/door-palette.util';

/** Settings of the hosted sign-in page itself: how it looks, whom it greets and what it says. */
export const SIGN_IN_DESIGN_KEYS = ['signInDesign', 'rememberLastSignIn', 'neutralSignInMessages'] as const;

let nextId = 0;

@Component({
    selector: 'access-sign-in-design',
    standalone: true,
    imports: [MatIconModule, MatSlideToggleModule, ReactiveFormsModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <div *transloco="let t" [formGroup]="settings">
            <fieldset class="m-0 border-0 p-0">
                <legend class="text-sm font-semibold text-zinc-900 dark:text-white">{{ t('smartAccessSignIn.design.title') }}</legend>
                <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{{ t('smartAccessSignIn.design.subtitle') }}</p>

                <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    @for (design of designs; track design) {
                        <label
                            class="relative flex cursor-pointer flex-col gap-3 rounded-2xl border-2 bg-white p-3 transition-colors focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 dark:bg-zinc-900 dark:focus-within:ring-offset-zinc-900"
                            [class.border-indigo-600]="chosen === design"
                            [class.dark:border-indigo-400]="chosen === design"
                            [class.border-zinc-200]="chosen !== design"
                            [class.dark:border-zinc-700]="chosen !== design"
                        >
                            <input type="radio" class="sr-only" formControlName="signInDesign" [attr.name]="groupName" [value]="design" />
                            <span class="block h-32 overflow-hidden rounded-xl" aria-hidden="true">
                                @if (design === 'door') {
                                    <span class="flex h-full items-end justify-center" [style.background]="palette['--field']">
                                        <svg class="h-28" viewBox="0 0 72 112">
                                            <path d="M0 112V6a6 6 0 0 1 6-6h60a6 6 0 0 1 6 6v106Z" [attr.fill]="palette['--deep']" />
                                            <path d="M4 112V6h64v106Z" fill="#fff" />
                                            <circle cx="36" cy="32" r="17" fill="#eef0f8" stroke="#cbd1e2" stroke-width="1.5" />
                                            <path d="M10 60h34v5H10ZM10 69h22v3H10Z" fill="#0c0a08" />
                                            <rect x="48" y="80" width="15" height="4" rx="2" fill="#0c0a08" />
                                            <rect x="8" y="94" width="56" height="13" rx="2" fill="#eef0f8" />
                                        </svg>
                                    </span>
                                } @else {
                                    <span class="flex h-full items-center justify-center bg-zinc-100 dark:bg-zinc-800">
                                        <svg class="h-24" viewBox="0 0 110 96">
                                            <rect width="110" height="96" rx="8" fill="#fff" />
                                            <rect x="32" y="12" width="46" height="7" rx="2" fill="#27272a" />
                                            <rect x="40" y="24" width="30" height="4" rx="2" fill="#a1a1aa" />
                                            <rect x="14.5" y="37.5" width="81" height="15" rx="4" fill="#fff" stroke="#a1a1aa" />
                                            <rect x="14" y="58" width="82" height="16" rx="4" [attr.fill]="palette['--field']" />
                                            <rect x="34" y="81" width="42" height="4" rx="2" fill="#a1a1aa" />
                                        </svg>
                                    </span>
                                }
                            </span>
                            <span class="flex items-start justify-between gap-2">
                                <span>
                                    <span class="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-white">
                                        {{ t('smartAccessSignIn.design.' + design) }}
                                        @if (design === 'door') {
                                            <span class="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white dark:bg-indigo-500">{{ t('smartAccessSignIn.design.new') }}</span>
                                        }
                                    </span>
                                    <span class="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">{{ t('smartAccessSignIn.design.' + design + '_detail') }}</span>
                                </span>
                                @if (chosen === design) {
                                    <mat-icon class="!h-5 !w-5 shrink-0 !text-[20px] text-indigo-600 dark:text-indigo-400" aria-hidden="true">check_circle</mat-icon>
                                }
                            </span>
                        </label>
                    }
                </div>
            </fieldset>

            <div class="mt-5 divide-y divide-zinc-200/85 border-t border-zinc-200/85 dark:divide-zinc-800 dark:border-zinc-800">
                @if (chosen === 'door') {
                    <div class="flex items-center justify-between gap-4 py-4" data-testid="greeting">
                        <div>
                            <div class="text-sm font-semibold text-zinc-900 dark:text-white">{{ t('smartAccessSignIn.greeting.title') }}</div>
                            <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{{ t('smartAccessSignIn.greeting.detail') }}</p>
                        </div>
                        <mat-slide-toggle formControlName="rememberLastSignIn" color="primary" [aria-label]="t('smartAccessSignIn.greeting.title')"></mat-slide-toggle>
                    </div>
                }
                <div class="flex items-center justify-between gap-4 py-4" data-testid="neutral">
                    <div>
                        <div class="text-sm font-semibold text-zinc-900 dark:text-white">{{ t('smartAccessSignIn.neutral.title') }}</div>
                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{{ t('smartAccessSignIn.neutral.detail') }}</p>
                    </div>
                    <mat-slide-toggle formControlName="neutralSignInMessages" color="primary" [aria-label]="t('smartAccessSignIn.neutral.title')"></mat-slide-toggle>
                </div>
            </div>
        </div>
    `,
})
export class AccessSignInDesignComponent implements OnInit {
    private _cdr = inject(ChangeDetectorRef);
    private _destroyRef = inject(DestroyRef);

    /** The `loginSettings` form group. */
    @Input({ required: true }) settings!: FormGroup;
    @Input() set color(value: string | null | undefined) {
        this.palette = doorPalette(value);
    }

    /** The new design comes first, as in SmartEnroll. */
    readonly designs = ['door', 'classic'] as const;
    readonly groupName = `sign-in-design-${nextId++}`;
    palette = doorPalette('');

    get chosen(): string {
        return this.settings.get('signInDesign')?.value === 'door' ? 'door' : 'classic';
    }

    ngOnInit(): void {
        this.settings.valueChanges
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => this._cdr.markForCheck());
    }
}
