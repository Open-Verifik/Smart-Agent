import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';

import { VerifySceneComponent } from 'app/modules/smart-enroll/projects/setup/preview/preview-verify-shell/verify-scene.component';
import { VerifyStyleId } from 'app/modules/smart-enroll/projects/setup/preview/preview-verify-shell/verify-style';
import { CompanyCoverComponent } from './company-cover.component';
import { CompanyBackground } from './company-scene';

/** Which pages a project's companies see: the company file, or the earlier ones in one of the six looks. */
@Component({
    selector: 'company-design-picker',
    standalone: true,
    imports: [CompanyCoverComponent, MatIconModule, TranslocoModule, VerifySceneComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <fieldset *transloco="let t; prefix: 'smartBusiness.companyPages'" class="m-0 min-w-0 border-0 p-0">
            <legend class="sr-only">{{ t('design.title') }}</legend>
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                @for (isFile of [true, false]; track isFile) {
                    <label
                        class="relative flex min-w-0 cursor-pointer flex-col gap-2 rounded-2xl border-2 bg-white p-2 transition-colors focus-within:ring-2 focus-within:ring-stone-900 focus-within:ring-offset-2 dark:bg-gray-900 dark:focus-within:ring-white dark:focus-within:ring-offset-gray-900"
                        [class.border-stone-900]="isFile === isCompanyFile"
                        [class.dark:border-white]="isFile === isCompanyFile"
                        [class.border-stone-200]="isFile !== isCompanyFile"
                        [class.dark:border-gray-700]="isFile !== isCompanyFile"
                    >
                        <input
                            type="radio"
                            class="sr-only"
                            name="company-design"
                            [checked]="isFile === isCompanyFile"
                            (change)="chosen.emit(isFile)"
                        />
                        @if (isFile) {
                            <company-cover class="h-44 ring-1 ring-black/10" [background]="background" [color]="color" [picture]="picture"></company-cover>
                        } @else {
                            <span class="flex h-44 overflow-hidden rounded-xl bg-white ring-1 ring-black/10" aria-hidden="true">
                                <verify-scene class="w-[52%]" hero="welcome" [look]="look"></verify-scene>
                                <span class="flex flex-1 flex-col justify-center gap-2.5 px-[5%]">
                                    <span class="h-2 w-4/5 rounded-full bg-stone-700"></span>
                                    <span class="h-4 rounded border border-stone-300"></span>
                                    <span class="h-4 rounded border border-stone-300"></span>
                                    <span class="h-4 rounded border border-stone-300"></span>
                                    <span class="h-4 rounded-full bg-stone-700"></span>
                                </span>
                            </span>
                        }
                        <span class="flex items-start justify-between gap-1 px-1 pb-1">
                            <span class="min-w-0">
                                <span class="block text-sm font-semibold text-stone-900 dark:text-white">
                                    {{ t(isFile ? 'name' : 'design.looks') }}
                                    @if (isFile) {
                                        <span class="ml-1 rounded-full bg-stone-900 px-2 py-0.5 text-[11px] text-white dark:bg-white dark:text-stone-900">{{
                                            t('design.new')
                                        }}</span>
                                    }
                                </span>
                                <span class="mt-0.5 block text-xs text-stone-500 dark:text-stone-400">{{
                                    t(isFile ? 'design.file_detail' : 'design.looks_detail')
                                }}</span>
                            </span>
                            @if (isFile === isCompanyFile) {
                                <mat-icon class="!h-5 !w-5 shrink-0 !text-[20px] text-stone-900 dark:text-white" aria-hidden="true">check_circle</mat-icon>
                            }
                        </span>
                    </label>
                }
            </div>
        </fieldset>
    `,
})
export class CompanyDesignPickerComponent {
    @Input() background: CompanyBackground = 'scene';
    @Input() color = '';
    @Input() isCompanyFile = false;
    @Input() look: VerifyStyleId = 'a';
    @Input() picture = '';
    /** True for the company file. */
    @Output() chosen = new EventEmitter<boolean>();
}
