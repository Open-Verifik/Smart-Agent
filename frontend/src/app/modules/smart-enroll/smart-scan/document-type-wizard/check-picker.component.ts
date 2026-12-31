import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { formatCatalogPrice } from 'app/modules/postman/postman-docs-params.util';
import type { AppFeatureOption, DocumentTypeField } from '../smart-scan.types';
import { CheckDocument, CheckGroup, CheckOption, CheckTopic, checkGroups, checkOptions, fieldWords, searchChecks } from './check-picker.util';
import { endpointDocsUrl, postmanUrlForFeature } from './endpoint-docs-url';

const T = 'smartScan.picker.';
/** A list this short is shown whole, without opening anything. */
const SHORT_LIST = 8;

/** The official sources a scan can ask, found by name or by topic, with the ones for this document first. */
@Component({
    selector: 'check-picker',
    standalone: true,
    imports: [TranslocoPipe],
    templateUrl: './check-picker.component.html',
    styleUrls: ['./check-picker.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckPickerComponent {
    private readonly _transloco = inject(TranslocoService);

    readonly features = input.required<AppFeatureOption[]>();
    readonly selectedId = input('');
    readonly code = input('');
    readonly category = input('');
    readonly fields = input<DocumentTypeField[]>([]);
    /** The id of the chosen check, or nothing to only read the photo. */
    readonly picked = output<string>();

    readonly T = T;
    readonly lang = toSignal(this._transloco.langChanges$, { initialValue: this._transloco.getActiveLang() });
    readonly text = signal('');
    private readonly _opened = signal<ReadonlySet<string>>(new Set());
    private readonly _closed = signal<ReadonlySet<string>>(new Set());

    private readonly _document = computed<CheckDocument>(() => ({
        code: this.code(),
        category: this.category(),
        mapKeys: this.fields().map((field) => field.mapKey.trim()).filter(Boolean),
    }));
    private readonly _options = computed(() => checkOptions(this.features(), this._document(), this.lang()));
    readonly found = computed(() => searchChecks(this._options(), this.text(), (topic) => this.topicName(topic)));
    readonly searching = computed(() => !!this.text().trim());
    readonly groups = computed<CheckGroup[]>(() => checkGroups(this.found(), this._document()));

    isOpen(group: CheckGroup): boolean {
        if (group.topic === 'best' || this.searching()) return true;
        if (this._opened().has(group.topic)) return true;
        if (this._closed().has(group.topic)) return false;
        return this.features().length <= SHORT_LIST || group.options.some(({ feature }) => feature._id === this.selectedId());
    }

    toggle(group: CheckGroup): void {
        const open = !this.isOpen(group);
        const change = (add: boolean) => (topics: ReadonlySet<string>) => {
            const next = new Set(topics);
            if (add) next.add(group.topic);
            else next.delete(group.topic);
            return next;
        };
        this._opened.update(change(open));
        this._closed.update(change(!open));
    }

    topicName(topic: CheckTopic | 'best'): string {
        return this._transloco.translate(`${T}topic.${topic}`, { code: this.code() }, this.lang());
    }

    nameOf(option: CheckOption): string {
        return option.name || this._transloco.translate(`${T}lookup.${option.topic === 'driving' ? 'driving' : 'other'}`, {}, this.lang());
    }

    needsOf(option: CheckOption): string {
        return option.needs.map((field) => fieldWords(field).toLowerCase()).join(', ');
    }

    cost(option: CheckOption): string {
        return formatCatalogPrice(option.feature.price);
    }

    docs(option: CheckOption): string | null {
        return endpointDocsUrl(option.feature.url, this.lang());
    }

    postman(option: CheckOption): string {
        return postmanUrlForFeature(option.feature.code);
    }
}
