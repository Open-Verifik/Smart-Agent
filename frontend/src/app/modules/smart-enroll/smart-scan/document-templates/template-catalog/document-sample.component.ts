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
import type { DocumentTypeField } from '../../smart-scan.types';
import { DocumentDrawingComponent } from './document-drawing.component';
import { nameOnDocument, sideOf } from './template-catalog.util';
import { TemplateWordsService } from './template-words.service';

/** Fields of a side before "Show all". */
const FIRST_FIELDS = 10;

interface SampleField {
    label: string;
    onDocument: string;
    mapKey: string;
    type: string;
}

interface SampleSide {
    side: 'front' | 'back';
    picture: string;
    count: number;
    fields: SampleField[];
}

/** Each side of a document: its picture, and under it what is read there. */
@Component({
    selector: 'document-sample',
    standalone: true,
    imports: [DocumentDrawingComponent, TranslocoPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        @for (part of sides(); track part.side) {
            <section>
                @if (both()) {
                    <h3>
                        {{ 'templateCatalog.' + part.side | transloco }}
                        <span>{{ words.count('fields', part.count) }}</span>
                    </h3>
                }
                @if (part.picture) {
                    <img
                        [src]="part.picture"
                        [alt]="'templateCatalog.sample' | transloco: { document: name() }"
                        (error)="failed(part.picture)"
                    />
                } @else if (part.side === 'front') {
                    <document-drawing [kind]="drawing()" />
                } @else {
                    <p class="none">{{ 'templateCatalog.noPicture' | transloco }}</p>
                }
                @if (part.side === 'back' && !asked()) {
                    <p class="note">{{ 'templateCatalog.backNotAsked' | transloco }}</p>
                }
                @if (!both()) {
                    <h3>
                        {{
                            'templateCatalog.youGet'
                                | transloco: { count: words.count('fields', part.count) }
                        }}
                    </h3>
                }
                @if (part.fields.length) {
                    <ul>
                        @for (field of part.fields; track $index) {
                            <li>
                                <span>
                                    @if (field.label === found()) {
                                        <mark>{{ field.label }}</mark>
                                    } @else {
                                        {{ field.label }}
                                    }
                                    @if (field.onDocument && field.onDocument !== field.label) {
                                        <small translate="no">{{ field.onDocument }}</small>
                                    }
                                </span>
                                <span class="api" translate="no">
                                    {{ field.mapKey }}
                                    <small>{{ field.type }}</small>
                                </span>
                            </li>
                        }
                    </ul>
                } @else {
                    <p class="none">{{ 'templateCatalog.sideEmpty' | transloco }}</p>
                }
                @if (part.fields.length < part.count) {
                    <button class="link" type="button" (click)="showAll(part.side)">
                        {{ 'templateCatalog.showAll' | transloco: { count: part.count } }}
                    </button>
                }
            </section>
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
    readonly fields = input.required<readonly DocumentTypeField[]>();
    /** The document has a back to show. */
    readonly both = input(false);
    /** The scan asks for a photo of the back. */
    readonly asked = input(true);
    /** The field that was searched. It is never behind "Show all". */
    readonly found = input('');

    private readonly _open = linkedSignal<string, ReadonlySet<string>>({
        source: this.name,
        computation: () => new Set<string>(),
    });
    private readonly _broken = signal<ReadonlySet<string>>(new Set());

    readonly sides = computed(() => {
        const names = this.both() ? (['front', 'back'] as const) : (['front'] as const);
        return names.map((side): SampleSide => {
            const fields = this.fields()
                .filter((field) => !this.both() || sideOf(field) === side)
                .map((field) => ({
                    label: this.words.field(field),
                    onDocument: nameOnDocument(field),
                    mapKey: field.mapKey,
                    type: field.type || 'string',
                }));
            const found = fields.findIndex((field) => field.label === this.found());
            if (found >= FIRST_FIELDS) fields.unshift(...fields.splice(found, 1));
            const all = this._open().has(side) || fields.length <= FIRST_FIELDS + 2;
            const url = this.pictures()[side];
            return {
                side,
                picture: this._broken().has(url) ? '' : url,
                count: fields.length,
                fields: all ? fields : fields.slice(0, FIRST_FIELDS),
            };
        });
    });

    showAll(side: string): void {
        this._open.update((open) => new Set(open).add(side));
    }

    failed(url: string): void {
        this._broken.update((urls) => new Set(urls).add(url));
    }
}
