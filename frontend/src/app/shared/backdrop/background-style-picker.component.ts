import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnDestroy, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import { Subscription } from 'rxjs';

import { BACKDROPS, Backdrop, backdropOf, backdropPalette } from './backdrop';
import { PageBackdropComponent } from './page-backdrop.component';

let nextId = 0;

/** What the hosted pages have behind them, each drawn small in the project's own color. */
@Component({
    selector: 'background-style-picker',
    standalone: true,
    imports: [MatIconModule, PageBackdropComponent, ReactiveFormsModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <fieldset *transloco="let t" class="m-0 min-w-0 border-0 p-0">
            <legend class="text-sm font-semibold text-stone-900 dark:text-white">{{ t('backgroundStyle.title') }}</legend>
            <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">{{ t('backgroundStyle.subtitle') }}</p>

            <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                @for (look of looks; track look.id) {
                    <label
                        class="relative flex min-w-0 cursor-pointer flex-col gap-2 rounded-2xl border-2 bg-white p-2 transition-colors focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 dark:bg-gray-900 dark:focus-within:ring-offset-gray-900"
                        [class.border-indigo-600]="chosen === look.id"
                        [class.dark:border-indigo-400]="chosen === look.id"
                        [class.border-stone-200]="chosen !== look.id"
                        [class.dark:border-gray-700]="chosen !== look.id"
                    >
                        <input type="radio" class="sr-only" [formControl]="control" [attr.name]="groupName" [value]="look.id" />
                        <span
                            class="relative isolate flex h-20 items-center justify-center overflow-hidden rounded-xl ring-1 ring-inset ring-black/5"
                            [style.color]="look.text"
                            aria-hidden="true"
                        >
                            <page-backdrop [backdrop]="look.id" [color]="field" [isDark]="look.isDark"></page-backdrop>
                            <span class="text-2xl font-extrabold tracking-tight">Aa</span>
                        </span>
                        <span class="flex items-start justify-between gap-1 px-1 pb-1">
                            <span class="min-w-0">
                                <span class="block text-sm font-semibold text-stone-900 dark:text-white">{{ t('backgroundStyle.' + look.id) }}</span>
                                <span class="mt-0.5 block text-xs text-stone-500 dark:text-stone-400">{{
                                    t('backgroundStyle.' + look.id + '_detail')
                                }}</span>
                            </span>
                            @if (chosen === look.id) {
                                <mat-icon class="!h-5 !w-5 shrink-0 !text-[20px] text-indigo-600 dark:text-indigo-400" aria-hidden="true"
                                    >check_circle</mat-icon
                                >
                            }
                        </span>
                    </label>
                }
            </div>
        </fieldset>
    `,
})
export class BackgroundStylePickerComponent implements OnChanges, OnDestroy {
    /** Holds `branding.backgroundStyle`. */
    @Input({ required: true }) control!: FormControl;
    /** The colors of the page it is for: `doorPalette` or `v4Palette`. */
    @Input({ required: true }) palette!: Record<string, string>;

    readonly groupName = `background-style-${nextId++}`;
    field = '';
    looks: Array<{ id: Backdrop; isDark: boolean; text: string }> = [];

    private _cdr = inject(ChangeDetectorRef);
    private _changes?: Subscription;
    private _watched?: FormControl;

    get chosen(): Backdrop {
        return backdropOf(this.control?.value);
    }

    ngOnChanges(): void {
        this._draw();
        if (this._watched === this.control) return;

        this._watched = this.control;
        this._changes?.unsubscribe();
        this._changes = this.control.valueChanges.subscribe(() => this._cdr.markForCheck());
    }

    ngOnDestroy(): void {
        this._changes?.unsubscribe();
    }

    private _draw(): void {
        const field = this.palette['--field'];

        if (field === this.field) return;

        this.field = field;
        this.looks = BACKDROPS.map((id) => {
            const text = { ...this.palette, ...backdropPalette(id, this.palette) }['--on-field'] || this.palette['--on'];

            return { id, isDark: text === '#ffffff', text };
        });
    }
}
