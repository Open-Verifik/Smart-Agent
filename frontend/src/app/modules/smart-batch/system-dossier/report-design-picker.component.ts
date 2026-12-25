import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { SystemReportDesign } from '../smart-report.service';

/** Lets the client choose how a person report looks, with a tiny page that shows the shape of each design. */
@Component({
    selector: 'report-design-picker',
    standalone: true,
    imports: [TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <fieldset data-testid="report-design-picker">
            <legend class="mb-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                {{ 'systemDossier.designTitle' | transloco }}
            </legend>
            <div class="grid grid-cols-2 gap-2">
                @for (design of designs(); track design) {
                    <label
                        class="flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white p-2 transition hover:border-zinc-400 has-[:checked]:border-zinc-950 has-[:checked]:ring-1 has-[:checked]:ring-zinc-950 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-indigo-600 dark:border-zinc-700 dark:bg-zinc-800 dark:has-[:checked]:border-white dark:has-[:checked]:ring-white"
                        [attr.data-testid]="'report-design-' + design"
                    >
                        <input
                            type="radio"
                            name="report-design"
                            class="sr-only"
                            [value]="design"
                            [checked]="design === value()"
                            (change)="valueChange.emit(design)"
                        />
                        <svg aria-hidden="true" viewBox="0 0 36 48" class="h-12 w-auto shrink-0 rounded-[3px] border border-zinc-300 bg-white">
                            @switch (design) {
                                @case ('classic') {
                                    <g fill="#b9b6b1">
                                        <rect x="4" y="5" width="16" height="3" fill="#0c0a08" />
                                        <rect x="4" y="12" width="28" height="6" fill="#f3e3cc" />
                                        <rect x="4" y="12" width="1.5" height="6" fill="#8a4b00" />
                                        @for (y of [22, 27, 32, 37, 42]; track y; let odd = $odd) {
                                            <rect x="4" [attr.y]="y" width="9" height="1.5" />
                                            <circle cx="17" [attr.cy]="y + 0.75" r="1.25" [attr.fill]="odd ? '#8a4b00' : '#1d5c3a'" />
                                            <rect x="21" [attr.y]="y" width="11" height="1.5" />
                                        }
                                    </g>
                                }
                                @case ('visual') {
                                    <rect x="4" y="5" width="28" height="8" rx="1.5" fill="#e4e6e9" />
                                    <rect x="6" y="8" width="15" height="2.5" fill="#0c0a08" />
                                    <rect x="4" y="16" width="15" height="3" fill="#8a4b00" />
                                    <rect x="20" y="16" width="12" height="3" fill="#1d5c3a" />
                                    <rect x="4" y="22" width="13" height="10" rx="1" fill="#fbe9cf" stroke="#b86a0b" stroke-width="0.5" />
                                    <rect x="19" y="22" width="13" height="10" rx="1" fill="#fbe9cf" stroke="#b86a0b" stroke-width="0.5" />
                                    @for (x of [4, 14, 24]; track x) {
                                        <rect [attr.x]="x" y="36" width="8" height="1.5" fill="#b9b6b1" />
                                        <rect [attr.x]="x" y="41" width="8" height="1.5" fill="#b9b6b1" />
                                    }
                                }
                                @case ('score') {
                                    <rect x="4" y="4" width="28" height="1" fill="#0c0a08" />
                                    <rect x="4" y="8" width="28" height="10" rx="1" fill="#f4f4f3" stroke="#b9b6b1" stroke-width="0.5" />
                                    <rect x="6" y="11" width="13" height="2" fill="#0c0a08" />
                                    <rect x="6" y="14.5" width="9" height="1.2" fill="#b9b6b1" />
                                    <rect x="24" y="10.5" width="6" height="5" rx="0.5" fill="#1d5c3a" />
                                    @for (y of [22, 34]; track y) {
                                        <rect x="4" [attr.y]="y" width="28" height="9" rx="1" fill="none" stroke="#b9b6b1" stroke-width="0.5" />
                                        <rect x="4" [attr.y]="y" width="28" height="2.5" fill="#dcdad6" />
                                        <rect x="6" [attr.y]="y + 4" width="24" height="0.8" fill="#b9b6b1" />
                                        <rect x="6" [attr.y]="y + 6.5" width="24" height="0.8" fill="#b9b6b1" />
                                    }
                                }
                                @default {
                                    <rect x="4" y="4" width="28" height="1.2" fill="#0c0a08" />
                                    <rect x="4" y="8" width="28" height="9" rx="1.5" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="0.5" />
                                    @for (y of [21, 30, 39]; track y) {
                                        <rect x="4" [attr.y]="y" width="13" height="7" rx="1" fill="none" stroke="#b9b6b1" stroke-width="0.5" />
                                        <rect x="19" [attr.y]="y" width="13" height="7" rx="1" fill="none" stroke="#b9b6b1" stroke-width="0.5" />
                                    }
                                }
                            }
                        </svg>
                        <span class="min-w-0">
                            <span class="block text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                {{ 'systemDossier.designs.' + design + '.name' | transloco }}
                            </span>
                            <span class="mt-0.5 block text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
                                {{ 'systemDossier.designs.' + design + '.hint' | transloco }}
                            </span>
                        </span>
                    </label>
                }
            </div>
        </fieldset>
    `,
})
export class ReportDesignPickerComponent {
    readonly designs = input.required<SystemReportDesign[]>();
    readonly value = input.required<SystemReportDesign>();
    readonly valueChange = output<SystemReportDesign>();
}
