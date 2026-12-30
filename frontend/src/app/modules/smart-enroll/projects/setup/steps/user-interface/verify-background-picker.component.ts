import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, Input, OnChanges, OnDestroy } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import { Subscription } from 'rxjs';

import { VerifyBackground, verifyBackgroundOf } from '../../preview/preview-verify-shell/verify-scene';
import { VerifySceneComponent } from '../../preview/preview-verify-shell/verify-scene.component';
import { VerifyStyleId } from '../../preview/preview-verify-shell/verify-style';

let nextId = 0;

/** What stands beside the steps of the six looks. There is always one, so the page is drawn small with each. */
@Component({
    selector: 'verify-background-picker',
    standalone: true,
    imports: [MatIconModule, TranslocoModule, VerifySceneComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <fieldset *transloco="let t" class="m-0 min-w-0 border-0 p-0">
            <legend class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">{{ t('backgroundStyle.stageTitle') }}</legend>
            <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">{{ t('backgroundStyle.stageSubtitle') }}</p>

            <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                @for (option of options; track option) {
                    <label
                        class="relative flex min-w-0 cursor-pointer flex-col gap-2 rounded-2xl border-2 bg-white p-2 transition-colors focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 dark:bg-gray-900 dark:focus-within:ring-offset-gray-900"
                        [class.border-indigo-600]="chosen === option"
                        [class.dark:border-indigo-400]="chosen === option"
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
                        <span class="flex h-24 overflow-hidden rounded-xl ring-1 ring-inset ring-black/10" aria-hidden="true">
                            @if (option === 'picture' && !picture) {
                                <span class="flex w-[58%] items-center justify-center bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400">
                                    <mat-icon>add_photo_alternate</mat-icon>
                                </span>
                            } @else {
                                <verify-scene
                                    class="w-[58%]"
                                    hero="welcome"
                                    [look]="look"
                                    [background]="option"
                                    [button]="button"
                                    [buttonText]="buttonText"
                                    [picture]="picture"
                                    [pictureColor]="pictureColor"
                                ></verify-scene>
                            }
                            <span class="flex flex-1 flex-col justify-center gap-1.5 bg-white px-2.5">
                                <span class="h-1.5 w-4/5 rounded-full bg-stone-700"></span>
                                <span class="h-2.5 rounded border border-stone-300"></span>
                                <span class="h-2.5 rounded border border-stone-300"></span>
                                <span class="h-2.5 rounded-full" [style.background-color]="button || '#3f3f46'"></span>
                            </span>
                        </span>
                        <span class="flex items-start justify-between gap-1 px-1 pb-1">
                            <span class="min-w-0">
                                <span class="block text-sm font-semibold text-stone-900 dark:text-white">{{ t('backgroundStyle.' + option) }}</span>
                                <span class="mt-0.5 block text-xs text-stone-500 dark:text-stone-400">{{
                                    t('backgroundStyle.' + option + '_detail')
                                }}</span>
                            </span>
                            @if (chosen === option) {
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
export class VerifyBackgroundPickerComponent implements OnChanges, OnDestroy {
    /** Holds `branding.backgroundStyle`. */
    @Input({ required: true }) control!: FormControl;
    @Input() look: VerifyStyleId = 'a';
    @Input() button: string | null = null;
    @Input() buttonText: string | null = null;
    @Input() picture = '';
    @Input() pictureColor = '';

    readonly groupName = `verify-background-${nextId++}`;
    readonly options: VerifyBackground[] = ['scene', 'picture', 'plain', 'frost', 'night', 'crystal', 'aurora', 'silk'];

    private _cdr = inject(ChangeDetectorRef);
    private _changes?: Subscription;
    private _watched?: FormControl;

    get chosen(): VerifyBackground {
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

    choose(option: VerifyBackground): void {
        this.control.setValue(option);
        this.control.markAsDirty();
        this.control.markAsTouched();
    }
}

/** What the page draws, except that "my picture" stays chosen while its file is still missing. */
export const chosenBackground = (saved: string | null | undefined, picture: string | null | undefined): VerifyBackground =>
    saved === 'picture' ? 'picture' : verifyBackgroundOf(saved, Boolean(picture?.trim()));
