import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

const COPIED_MS = 1500;

/** The code developers send to the API for this document. */
@Component({
    selector: 'copy-code',
    standalone: true,
    imports: [TranslocoPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <span
            >{{ 'templateCatalog.code' | transloco }} <b translate="no">{{ code() }}</b></span
        >
        <button type="button" (click)="copy()">
            <span aria-live="polite">{{
                (copied() ? 'templateCatalog.copied' : 'templateCatalog.copy') | transloco
            }}</span>
        </button>
    `,
    styles: `
        :host {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            color: var(--soft);
            font-size: 13px;
        }

        b {
            color: var(--ink);
            font-weight: 600;
            overflow-wrap: anywhere;
        }

        button {
            flex: none;
            min-height: 40px;
            color: var(--blue);
            font-weight: 500;

            &:hover {
                text-decoration: underline;
                text-underline-offset: 4px;
            }

            &:focus-visible {
                border-radius: 8px;
                outline: 2px solid var(--blue);
                outline-offset: 2px;
            }
        }
    `,
})
export class CopyCodeComponent {
    readonly code = input.required<string>();
    readonly copied = signal(false);

    copy(): void {
        navigator.clipboard?.writeText(this.code()).then(
            () => {
                this.copied.set(true);
                setTimeout(() => this.copied.set(false), COPIED_MS);
            },
            () => undefined
        );
    }
}
