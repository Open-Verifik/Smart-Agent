/** Copied from the hosted pages (web-sdk `auth/verify-company`). Change both together, so the preview stays true. */
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { ICONS, SEAL_SHAPE } from './company-art';

export type PersonState = 'done' | 'invited' | 'you';

const AROUND = 2 * Math.PI * 28;

/** A person as a ring that fills with their share. Their seal lands when they have verified. */
@Component({
    selector: 'owner-ring',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    styles: [
        `
            :host {
                display: block;
                flex: none;
                width: 64px;
            }
            svg {
                display: block;
                overflow: visible;
                width: 100%;
            }
            text {
                font-size: 16px;
                font-weight: 700;
            }
        `,
    ],
    template: `
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="32" cy="32" r="28" fill="#fff" stroke="#d9dce8" stroke-width="5" />
            <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="#0c0a08"
                stroke-width="5"
                [attr.stroke-dasharray]="filled"
                transform="rotate(-90 32 32)"
            />
            <circle cx="32" cy="32" r="21" fill="#eceef8" />
            <text x="32" y="38" text-anchor="middle" fill="#0c0a08">{{ initials }}</text>
            @if (state === 'done') {
                <svg:g transform="translate(40 38) scale(.56)">
                    <svg:path [attr.d]="seal" fill="#297a3a" stroke="#fff" stroke-width="5" paint-order="stroke" />
                    <svg:path
                        transform="translate(12 12)"
                        [attr.d]="icons.check"
                        fill="none"
                        stroke="#fff"
                        stroke-width="3.4"
                        stroke-linecap="round"
                    />
                </svg:g>
            } @else if (state === 'invited') {
                <svg:g transform="translate(40 38) scale(.56)">
                    <svg:circle cx="24" cy="24" r="21" fill="#fff" stroke="#4f5874" stroke-width="3" />
                    <svg:path
                        transform="translate(9 9) scale(1.25)"
                        [attr.d]="icons.mail"
                        fill="none"
                        stroke="#4f5874"
                        stroke-width="2.2"
                        stroke-linecap="round"
                    />
                </svg:g>
            }
        </svg>
    `,
})
export class OwnerRingComponent {
    @Input() initials = '';
    @Input() share = 0;
    @Input() state: PersonState | null = null;

    readonly icons = ICONS;
    readonly seal = SEAL_SHAPE;

    get filled(): string {
        return `${(AROUND * Math.min(this.share, 100)) / 100} ${AROUND}`;
    }
}
