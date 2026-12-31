import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';
import { countryFlagImageUrl, countryIso2 } from 'app/modules/smart-batch/smart-batch-country.util';
import type { DocumentTypeField } from '../../smart-scan.types';
import { countryKey, fieldLabelKey, readableFieldName } from './template-catalog.util';

/** Names of countries and fields in the language of the page. */
@Injectable({ providedIn: 'root' })
export class TemplateWordsService {
    private readonly _transloco = inject(TranslocoService);

    readonly lang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });
    private readonly _regions = computed(
        () => new Intl.DisplayNames([this.lang()], { type: 'region' })
    );

    country(country: string | undefined): string {
        const key = countryKey(country);
        if (!key || key === 'world') return this.say('anyCountry');
        const iso = countryIso2(key.replace(/_/g, ' '));
        if (iso) {
            try {
                return this._regions().of(iso.toUpperCase()) ?? key;
            } catch {
                // Not a region the browser knows.
            }
        }
        return key.replace(/_/g, ' ').replace(/(^|\s)\S/g, (letter) => letter.toUpperCase());
    }

    flag(country: string | undefined): string | null {
        return countryFlagImageUrl(countryKey(country).replace(/_/g, ' '));
    }

    field(field: DocumentTypeField): string {
        const key = fieldLabelKey(field);
        return key ? this.say(`field.${key}`) : readableFieldName(field);
    }

    category(category: string | undefined): string {
        const key = `smartScan.categories.${category}`;
        const text = category ? this._transloco.translate(key, {}, this.lang()) : '';
        return text && text !== key ? text : this.say('kind.other');
    }

    /** "1 ID", "8 IDs". */
    count(what: 'ids' | 'fields', count: number): string {
        return this.say(`${what}.${count === 1 ? 'one' : 'many'}`, { count });
    }

    say(key: string, params?: Record<string, unknown>): string {
        return this._transloco.translate(`templateCatalog.${key}`, params, this.lang());
    }
}
