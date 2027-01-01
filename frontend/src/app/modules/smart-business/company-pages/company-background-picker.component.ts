import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, Input, OnChanges, OnDestroy } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import { Subscription } from 'rxjs';

import { chosenBackground } from 'app/modules/smart-enroll/projects/setup/steps/user-interface/verify-background-picker.component';
import { CompanyCoverComponent } from './company-cover.component';
import { CompanyBackground } from './company-scene';

let nextId = 0;

export const backgroundNameKey = (background: CompanyBackground): string =>
    background === 'scene' ? 'smartBusiness.companyPages.street' : `backgroundStyle.${background}`;

/** What stands behind the company's file. There is always one, so the page is drawn small with each. */
@Component({
    selector: 'company-background-picker',
    standalone: true,
    imports: [CompanyCoverComponent, MatIconModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <fieldset *transloco="let t" class="m-0 min-w-0 border-0 p-0">
            <legend class="sr-only">{{ t('backgroundStyle.stageTitle') }}</legend>
            <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
                @for (option of options; track option) {
                    <label
                        class="relative flex min-w-0 cursor-pointer flex-col gap-2 rounded-2xl border-2 bg-white p-2 transition-colors focus-within:ring-2 focus-within:ring-stone-900 focus-within:ring-offset-2 dark:bg-gray-900 dark:focus-within:ring-white dark:focus-within:ring-offset-gray-900"
                        [class.border-stone-900]="chosen === option"
                        [class.dark:border-white]="chosen === option"
                        [class.border-stone-200]="chosen !== option"
                        [class.dark:border-gray-700]="chosen !== option"
                    >
                        <input
                            type="radio"
                            class="sr-only"
                            [attr.name]="groupName"
                            [value]="option"
                            [checked]="chosen === option"
                            (change)="choose(option)"
                        />
                        @if (option === 'picture' && !picture) {
                            <span
                                class="flex h-28 items-center justify-center rounded-xl bg-stone-100 text-stone-500 ring-1 ring-inset ring-black/10 dark:bg-gray-800 dark:text-stone-400"
                                aria-hidden="true"
                            >
                                <mat-icon>add_photo_alternate</mat-icon>
                            </span>
                        } @else {
                            <company-cover
                                class="h-28 ring-1 ring-black/10"
                                [background]="option"
                                [color]="color"
                                [picture]="picture"
                            ></company-cover>
                        }
                        <span class="flex items-start justify-between gap-1 px-1 pb-1">
                            <span class="min-w-0">
                                <span class="block text-sm font-semibold text-stone-900 dark:text-white">{{ t(nameKey(option)) }}</span>
                                <span class="mt-0.5 block text-xs text-stone-500 dark:text-stone-400">{{ t(nameKey(option) + '_detail') }}</span>
                            </span>
                            @if (chosen === option) {
                                <mat-icon class="!h-5 !w-5 shrink-0 !text-[20px] text-stone-900 dark:text-white" aria-hidden="true">check_circle</mat-icon>
                            }
                        </span>
                    </label>
                }
            </div>
        </fieldset>
    `,
})
export class CompanyBackgroundPickerComponent implements OnChanges, OnDestroy {
    /** Holds `branding.backgroundStyle`. */
    @Input({ required: true }) control!: FormControl;
    /** The project's one color. */
    @Input() color = '';
    @Input() picture = '';

    readonly groupName = `company-background-${nextId++}`;
    readonly nameKey = backgroundNameKey;
    readonly options: CompanyBackground[] = ['scene', 'picture', 'plain', 'frost', 'night', 'crystal', 'aurora', 'silk'];

    private _cdr = inject(ChangeDetectorRef);
    private _changes?: Subscription;
    private _watched?: FormControl;

    get chosen(): CompanyBackground {
        return chosenBackground(this.control?.value, this.picture);
    }

    ngOnChanges(): void {
        if (this._watched === this.control) return;

        this._watched = this.control;
        this._changes?.unsubscribe();
        this._changes = this.control?.valueChanges.subscribe(() => this._cdr.markForCheck());
    }

    ngOnDestroy(): void {
        this._changes?.unsubscribe();
    }

    choose(option: CompanyBackground): void {
        this.control.setValue(option);
        this.control.markAsDirty();
        this.control.markAsTouched();
    }
}
