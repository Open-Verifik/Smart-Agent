import {
    ChangeDetectionStrategy,
    Component,
    computed,
    inject,
    input,
    linkedSignal,
    signal,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DocumentDrawingComponent } from './document-drawing.component';
import { TemplateWordsService } from './template-words.service';

/** Fields on the card before "Show all". */
const FIRST_FIELDS = 12;

/** The sample of a document and what is read from it. */
@Component({
    selector: 'document-sample',
    standalone: true,
    imports: [DocumentDrawingComponent, TranslocoPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        @if (picture(); as url) {
            <img
                [src]="url"
                [alt]="'templateCatalog.sample' | transloco: { document: name() }"
                (error)="failed(url)"
            />
        } @else {
            <document-drawing [kind]="drawing()" />
        }
        @if (pictures().back) {
            <div class="sides" role="group" [attr.aria-label]="'templateCatalog.sides' | transloco">
                @for (option of sideNames; track option) {
                    <button
                        type="button"
                        [attr.aria-pressed]="side() === option"
                        (click)="side.set(option)"
                    >
                        {{ 'templateCatalog.' + option | transloco }}
                    </button>
                }
            </div>
        }
        <h3 aria-live="polite">
            {{ 'templateCatalog.youGet' | transloco: { count: words.count('fields', count()) } }}
        </h3>
        <ul>
            @for (label of shown(); track label) {
                <li>
                    @if (label === found()) {
                        <mark>{{ label }}</mark>
                    } @else {
                        {{ label }}
                    }
                </li>
            }
        </ul>
        @if (shown().length < ordered().length) {
            <button class="link" type="button" (click)="all.set(true)">
                {{ 'templateCatalog.showAll' | transloco: { count: ordered().length } }}
            </button>
        }
    `,
    styleUrls: [
        '../../../../../core/screen-design/admin-look.scss',
        './document-sample.component.scss',
    ],
})
export class DocumentSampleComponent {
    readonly words = inject(TemplateWordsService);

    readonly name = input.required<string>();
    readonly pictures = input.required<{ front: string; back: string }>();
    readonly drawing = input<'vehicle' | 'paper' | 'id'>('id');
    readonly labels = input.required<readonly string[]>();
    readonly count = input.required<number>();
    /** The field that was searched. It is never behind "Show all". */
    readonly found = input('');

    readonly sideNames = ['front', 'back'] as const;
    readonly side = linkedSignal<string, 'front' | 'back'>({
        source: this.name,
        computation: () => 'front',
    });
    readonly all = linkedSignal<string, boolean>({ source: this.name, computation: () => false });
    private readonly _broken = signal<ReadonlySet<string>>(new Set());

    readonly picture = computed(() => {
        const url = this.pictures()[this.side()];
        return this._broken().has(url) ? '' : url;
    });
    readonly ordered = computed(() => {
        const labels = this.labels();
        const found = this.found();
        return labels.indexOf(found) >= FIRST_FIELDS
            ? [found, ...labels.filter((label) => label !== found)]
            : labels;
    });
    readonly shown = computed(() => {
        const labels = this.ordered();
        return this.all() || labels.length <= FIRST_FIELDS + 2
            ? labels
            : labels.slice(0, FIRST_FIELDS);
    });

    failed(url: string): void {
        this._broken.update((urls) => new Set(urls).add(url));
    }
}
