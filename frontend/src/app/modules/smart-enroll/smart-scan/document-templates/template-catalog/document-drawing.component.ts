import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Stands in for a document without a picture. */
@Component({
    selector: 'document-drawing',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <svg viewBox="0 0 54 36" aria-hidden="true">
            @switch (kind()) {
                @case ('vehicle') {
                    <path d="M8 25v-7l5-9h26l6 9v7zM8 18h37M14 29v-4M39 29v-4" />
                }
                @case ('paper') {
                    <path d="M15 3h24v30H15zM20 11h14M20 18h14M20 25h8" />
                }
                @default {
                    <circle cx="13" cy="13" r="5" />
                    <path d="M4 30c1.500-6 4.500-9 9-9s7.500 3 9 9M31 11h18M31 19h14M31 27h17" />
                }
            }
        </svg>
    `,
    styles: `
        :host {
            display: grid;
            place-items: center;
            background: var(--tint, #f1f3ff);
            color: var(--blue, #2440ff);
        }

        svg {
            width: 100%;
            height: 100%;
            fill: none;
            stroke: currentColor;
            stroke-width: 2.6;
            stroke-linecap: round;
            stroke-linejoin: round;
        }
    `,
})
export class DocumentDrawingComponent {
    readonly kind = input<'vehicle' | 'paper' | 'id'>('id');
}
