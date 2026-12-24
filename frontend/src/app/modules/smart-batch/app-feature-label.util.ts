import { getAppFeatureCatalogCopy, TranslocoLike } from '../postman/postman-endpoint-copy.util';

type NamedFeature = { code?: string; name?: string; nameES?: string } | string | null | undefined;

/**
 * Name of a source in the language of the screen: the translated catalogue first, then the Spanish name
 * the server keeps, and only then the English one. Empty when the feature isn't loaded.
 */
export const appFeatureLabel = (transloco: TranslocoLike, feature: NamedFeature): string => {
    if (!feature || typeof feature !== 'object') return '';
    const translated = getAppFeatureCatalogCopy(transloco, feature.code).title;
    if (translated) return translated;
    const isSpanish = transloco.getActiveLang().toLowerCase().startsWith('es');
    return ((isSpanish && feature.nameES?.trim()) || feature.name || feature.nameES || feature.code || '').trim();
};

const ENGLISH_WORDS = /\b(the|of|and|or|when|for|without|required|optional|full|date|document|number|name|type|city|license)\b/i;
const SPANISH_WORDS = /[áéíóúñ]|\b(de|del|la|el|los|las|para|por|con|sin|una?|en)\b/i;

/** Field help comes from the server in one language only, English or Spanish: true when it isn't the one on screen. */
export const isHelpInAnotherLanguage = (text: string, lang: string): boolean => {
    const isSpanish = SPANISH_WORDS.test(text);
    const isEnglish = !isSpanish && ENGLISH_WORDS.test(text);
    return (isSpanish && !lang.startsWith('es')) || (isEnglish && !lang.startsWith('en'));
};
