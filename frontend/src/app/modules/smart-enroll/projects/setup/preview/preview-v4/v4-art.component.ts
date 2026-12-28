import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { BARCODE, PORTRAIT, TEXT_BARS, TEXT_LINES, WAVES } from './v4-art.data';

export type V4ArtKind = 'front' | 'back' | 'passport' | 'face';

const COLORS: Record<string, { band: string; paper: string; wave: string }> = {
    license: { paper: '#eaf3f1', band: '#0d6b62', wave: '#c3deda' },
    government_id: { paper: '#f7ecef', band: '#8c2f55', wave: '#ebcdd7' },
};

let nextId = 0;

/** Drawn IDs and a drawn face. Copied from the sign-up pages (web-sdk `verify-v4`). */
@Component({
    selector: 'v4-art',
    standalone: true,
    imports: [CommonModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styles: [':host, svg { display: block; width: 100%; height: auto; }'],
    template: `
        <ng-container [ngSwitch]="kind">
            <svg *ngSwitchCase="'face'" viewBox="0 0 240 240" aria-hidden="true">
                <clipPath [attr.id]="id"><circle cx="120" cy="120" r="120" /></clipPath>
                <g [attr.clip-path]="'url(#' + id + ')'">
                    <rect fill="#cfd9e6" width="240" height="240" />
                    <g class="turn" [innerHTML]="portrait"></g>
                </g>
            </svg>

            <svg *ngSwitchCase="'passport'" viewBox="0 0 230 310" aria-hidden="true">
                <path d="M10 0H212a18 18 0 0 1 18 18V292a18 18 0 0 1-18 18H10Z" fill="#17493b" />
                <path d="M0 0H18V310H0Z" fill="#0f3429" />
                <text *ngIf="country" fill="#e9cf8f" font-weight="700" letter-spacing="2" text-anchor="middle" x="124" y="60" [attr.font-size]="size(20, 175)">
                    {{ country | uppercase }}
                </text>
                <path *ngIf="!country" d="M84 54h80" stroke="#e9cf8f" stroke-linecap="round" stroke-width="7" />
                <g fill="none" stroke="#e9cf8f" stroke-width="3">
                    <circle cx="124" cy="146" r="46" />
                    <path d="M78 146h92M124 100c24 24 24 68 0 92M124 100c-24 24-24 68 0 92M85 122h78M85 170h78" />
                </g>
                <path d="M80 238h88" stroke="#e9cf8f" stroke-linecap="round" stroke-width="7" />
                <g fill="none" stroke="#e9cf8f" stroke-width="2.5">
                    <rect height="22" rx="3" width="36" x="106" y="264" />
                    <circle cx="124" cy="275" r="6" />
                </g>
            </svg>

            <svg *ngSwitchCase="'back'" viewBox="0 0 340 214" aria-hidden="true">
                <clipPath [attr.id]="id"><rect width="340" height="214" rx="14" /></clipPath>
                <g [attr.clip-path]="'url(#' + id + ')'">
                    <rect width="340" height="214" [attr.fill]="colors.paper" />
                    <path [attr.d]="waves" [attr.stroke]="colors.wave" fill="none" />
                    <rect fill="#1d2733" height="42" width="340" y="22" />
                    <path d="M28 84h112M28 102h72" stroke="#26313f" stroke-linecap="round" stroke-opacity=".7" stroke-width="7" />
                    <path [attr.d]="barcode" fill="#1d2733" />
                    <rect fill="#fff" height="92" rx="6" width="72" x="244" y="82" />
                    <path d="M258 98h44M258 112h30M258 126h38M258 140h24" stroke="#9fb4b0" stroke-linecap="round" stroke-width="5" />
                </g>
            </svg>

            <svg *ngSwitchDefault viewBox="0 0 340 214" aria-hidden="true">
                <clipPath [attr.id]="id"><rect width="340" height="214" rx="14" /></clipPath>
                <clipPath [attr.id]="id + '-photo'"><rect width="96" height="118" x="16" y="54" rx="6" /></clipPath>
                <g [attr.clip-path]="'url(#' + id + ')'">
                    <rect width="340" height="214" [attr.fill]="colors.paper" />
                    <path [attr.d]="waves" [attr.stroke]="colors.wave" fill="none" />
                    <rect width="340" height="40" [attr.fill]="colors.band" />
                    <text *ngIf="country" fill="#fff" font-weight="800" letter-spacing="1" x="16" y="25" [attr.font-size]="size(14, 250)">
                        {{ country | uppercase }}
                    </text>
                    <rect *ngIf="!country" fill="#fff" height="8" opacity=".7" rx="4" width="92" x="16" y="16" />
                    <circle cx="312" cy="20" fill="#fff" opacity=".3" r="9" />
                    <g [attr.clip-path]="'url(#' + id + '-photo)'">
                        <rect fill="#cfd9e6" width="96" height="118" x="16" y="54" />
                        <g transform="translate(14 57) scale(.4167)" [innerHTML]="portrait"></g>
                    </g>
                    <path [attr.d]="bars" stroke="#5c6876" stroke-linecap="round" stroke-opacity=".45" stroke-width="4" />
                    <path [attr.d]="lines" stroke="#26313f" stroke-linecap="round" stroke-opacity=".82" stroke-width="8" />
                    <circle cx="294" cy="76" opacity=".16" r="20" [attr.fill]="colors.band" />
                    <circle cx="294" cy="76" fill="none" opacity=".55" r="12" stroke-width="2" [attr.stroke]="colors.band" />
                    <path d="M20 192c14-14 18 8 30-2s16-4 26 2 18-8 28-2" fill="none" stroke="#26313f" stroke-width="1.6" />
                </g>
            </svg>
        </ng-container>
    `,
})
export class V4ArtComponent {
    @Input() kind: V4ArtKind = 'front';
    @Input() category = 'government_id';
    /** Written on the ID, so people see at a glance that it is theirs. */
    @Input() country = '';

    readonly bars = TEXT_BARS;
    readonly barcode = BARCODE;
    readonly id = `v4-art-${++nextId}`;
    readonly lines = TEXT_LINES;
    readonly portrait: SafeHtml;
    readonly waves = WAVES;

    constructor(sanitizer: DomSanitizer) {
        // A constant of this module, never anything a person typed.
        this.portrait = sanitizer.bypassSecurityTrustHtml(PORTRAIT);
    }

    get colors(): { band: string; paper: string; wave: string } {
        return COLORS[this.category] || COLORS['government_id'];
    }

    /** Longer names are written smaller, so they stay on the ID. */
    size(size: number, room: number): number {
        return Math.min(size, room / Math.max(1, this.country.length * 0.72));
    }
}
