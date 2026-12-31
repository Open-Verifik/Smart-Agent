/** Copied from the hosted pages (web-sdk `auth/verify-company`). Change both together, so the preview stays true. */
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';

import { FileSheet, ICONS, nameLines, SEAL_ICONS, SEAL_KEYS, SEAL_SHAPE, SealKey } from './company-art';

const PLACES = [
    { x: 206, y: 38 },
    { x: 222, y: 14 },
    { x: 238, y: -10 },
];

/** The company's file: it fills in, and gets a seal for each check that passes. */
@Component({
    selector: 'company-file',
    standalone: true,
    imports: [TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrl: './company-file.component.scss',
    template: `
        <svg
            *transloco="let t; prefix: 'smartBusiness.companyPages.page'"
            class="file"
            viewBox="0 0 440 574"
            role="img"
            [attr.aria-label]="t('file.label', { count: done.length })"
        >
            <path d="M14 86a14 14 0 0 1 14-14H440V560a14 14 0 0 1-14 14H28a14 14 0 0 1-14-14Z" opacity=".18" />
            <path fill="#d3d9ea" d="M0 60a14 14 0 0 1 14-14H176a14 14 0 0 1 11 5.3L202 70H406a14 14 0 0 1 14 14V300H0Z" />
            @if (project) {
                <svg:text x="18" y="78" class="file__tab">{{ t('file.for', { project: shortProject }) }}</svg:text>
            }

            @for (sheet of shownSheets; track sheet.key) {
                <svg:g class="file__sheet">
                    <svg:rect
                        [attr.x]="sheet.x"
                        [attr.y]="sheet.y"
                        width="168"
                        height="200"
                        rx="5"
                        fill="#fff"
                        stroke="#aeb7cf"
                        stroke-width="1.2"
                    />
                    <svg:text [attr.x]="sheet.x + 13" [attr.y]="sheet.y + 17" class="file__tab file__tab--small">
                        {{ t('file.' + sheet.key) }}
                    </svg:text>
                </svg:g>
            }

            <rect y="104" width="420" height="456" rx="14" fill="#fff" />
            <path d="M0 118a14 14 0 0 1 14-14H406a14 14 0 0 1 14 14" fill="none" stroke="#c3cadd" stroke-width="1.2" />

            @for (line of lines; track $index) {
                <svg:text x="30" [attr.y]="162 + $index * 38" class="file__name">{{ line }}</svg:text>
            } @empty {
                <svg:rect x="30" y="136" width="210" height="26" rx="10" fill="#dce0ec" />
                <svg:rect x="30" y="174" width="170" height="26" rx="10" fill="#dce0ec" />
            }

            @if (taxNumber) {
                <svg:text x="30" y="252" class="file__label">{{ t('taxNumber') }}</svg:text>
                <svg:text x="30" y="274" class="file__value">{{ taxNumber }}</svg:text>
            } @else {
                <svg:rect x="30" y="244" width="70" height="9" rx="4" fill="#e6e9f2" />
                <svg:rect x="30" y="262" width="130" height="13" rx="5" fill="#dce0ec" />
            }
            @if (country) {
                <svg:text x="220" y="252" class="file__label">{{ t('country') }}</svg:text>
                <svg:text x="220" y="274" class="file__value">{{ country }}</svg:text>
            } @else {
                <svg:rect x="220" y="244" width="56" height="9" rx="4" fill="#e6e9f2" />
                <svg:rect x="220" y="262" width="90" height="13" rx="5" fill="#dce0ec" />
            }

            <rect
                x="30.8"
                y="312.8"
                width="64.5"
                height="76.5"
                rx="8"
                fill="#f4f5fb"
                stroke="#a3abc4"
                stroke-width="1.6"
                stroke-dasharray="5 4"
            />
            <circle cx="63" cy="344" r="11" fill="#c5cce0" />
            <path d="M41 389c1-18 10-25 22-25s21 7 22 25Z" fill="#c5cce0" />
            @if (representative) {
                <svg:text x="112" y="342" class="file__label">{{ t('representedBy') }}</svg:text>
                <svg:text x="112" y="365" class="file__value">{{ representative }}</svg:text>
            } @else {
                <svg:rect x="112" y="332" width="84" height="9" rx="4" fill="#e6e9f2" />
                <svg:rect x="112" y="351" width="150" height="13" rx="5" fill="#dce0ec" />
            }

            <path d="M30 420H390" stroke="#d6dae8" stroke-width="1.5" />
            @for (key of keys; track key) {
                <svg:g [attr.transform]="'translate(' + (68 + $index * 95) + ' 472)'">
                    <svg:g class="file__seal" [class.is-done]="done.includes(key)">
                        <svg:g transform="translate(-33 -33) scale(1.375)">
                            <svg:path class="file__seal-shape" [attr.d]="shape" />
                            <svg:path class="file__seal-icon" transform="translate(12 12)" [attr.d]="done.includes(key) ? check : icons[key]" />
                        </svg:g>
                    </svg:g>
                    <svg:text y="54" class="file__seal-name" [class.is-done]="done.includes(key)">{{ t('seal.' + key) }}</svg:text>
                </svg:g>
            }
        </svg>
    `,
})
export class CompanyFileComponent {
    @Input() country = '';
    /** The seals that have landed. */
    @Input() done: readonly SealKey[] = [];
    @Input() name = '';
    @Input() project = '';
    @Input() representative = '';
    /** What shows behind the cover, from front to back. */
    @Input() sheets: readonly FileSheet[] = [];
    @Input() taxNumber = '';

    readonly check = ICONS.check;
    readonly icons = SEAL_ICONS;
    readonly keys = SEAL_KEYS;
    readonly shape = SEAL_SHAPE;

    get lines(): string[] {
        return nameLines(this.name);
    }

    get shortProject(): string {
        return this.project.length > 17 ? `${this.project.slice(0, 16)}…` : this.project;
    }

    /** The last one goes first, so the first one ends up in front. */
    get shownSheets(): { key: FileSheet; x: number; y: number }[] {
        return this.sheets.map((key, index) => ({ key, ...PLACES[index] })).reverse();
    }
}
