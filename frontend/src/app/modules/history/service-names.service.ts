import { Injectable, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { countryName } from 'app/core/usage/country-geo';
import {
    countryNameToIso,
    inferPostmanCountryFromCodeAndUrl,
    stripCountryPrefixFromTitle,
} from '../postman/postman-country.util';
import { getAppFeatureCatalogCopy } from '../postman/postman-endpoint-copy.util';
import type { HistoryFeatureMeta } from './history.service';
import { readableKey } from './request-history/request-history.util';

/** What a service is called for people, from its code. */
@Injectable({ providedIn: 'root' })
export class ServiceNames {
    private readonly _transloco = inject(TranslocoService);

    full(code: string, lang: string, feature?: HistoryFeatureMeta | null): string {
        const translated = getAppFeatureCatalogCopy(this._transloco, code).title;
        const own = lang === 'es' ? feature?.nameES || feature?.name : feature?.name;
        const name = translated || (own && own !== code ? own : readableKey(code.replace(/-/g, '_')));
        return capital(name, lang);
    }

    /** Without "Colombia - " in front, for lines that say the country beside it. */
    short(name: string, country: string, lang: string): string {
        if (!country) return name;
        // Translated names have the country in the same language: "コロンビア - ".
        const local = countryName(country, lang);
        const rest = name.startsWith(local) ? name.slice(local.length) : '';
        const short = /^\s*[-–—]\s/.test(rest) ? rest.replace(/^\s*[-–—]\s+/, '') : name;
        return capital(stripCountryPrefixFromTitle(short, country), lang);
    }

    /** Two letters. The figures per service come without a country, but the code begins with it. */
    country(code: string): string {
        const iso = countryNameToIso(inferPostmanCountryFromCodeAndUrl(code, ''));
        return iso?.length === 2 ? iso.toUpperCase() : '';
    }
}

const capital = (text: string, lang: string): string =>
    text.charAt(0).toLocaleUpperCase(lang) + text.slice(1);
