import type { TranslocoService } from '@jsverse/transloco';

type CategoryTransloco = Pick<TranslocoService, 'translate' | 'getTranslation' | 'getActiveLang'>;

const titleCaseCategory = (categoryName: string): string =>
    categoryName
        .toLowerCase()
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

const categoryKeyCandidates = (categoryName: string): string[] => {
    const trimmed = categoryName.trim();
    if (!trimmed) return [];
    const snake = trimmed.replace(/[\s-]+/g, '_');
    return Array.from(
        new Set([
            trimmed,
            trimmed.toLowerCase(),
            trimmed.toUpperCase(),
            snake,
            snake.toLowerCase(),
            snake.toUpperCase(),
        ])
    );
};

const lookupCategoryInDictionary = (
    dict: Record<string, unknown> | undefined,
    candidates: string[]
): string | null => {
    if (!dict || typeof dict !== 'object') return null;

    // @jsverse/transloco flattens JSON keys (e.g. `categories.identity`) at runtime.
    for (const candidate of candidates) {
        const flatVal = dict[`categories.${candidate}`];
        if (typeof flatVal === 'string' && flatVal.trim()) {
            return flatVal.trim();
        }
    }

    // Fallback for unflattened dictionaries (e.g. unit test mocks).
    const nested = dict['categories'];
    if (nested && typeof nested === 'object') {
        const nestedObj = nested as Record<string, unknown>;
        for (const candidate of candidates) {
            const nestedVal = nestedObj[candidate];
            if (typeof nestedVal === 'string' && nestedVal.trim()) {
                return nestedVal.trim();
            }
        }
    }

    return null;
};

/**
 * Resolves a localized Postman category label from Transloco's active dictionary.
 * Handles both flattened runtime keys (`categories.<key>`) and nested objects.
 */
export function formatPostmanCategoryLabel(
    transloco: CategoryTransloco,
    categoryName: string,
    langOverride?: string
): string {
    if (!categoryName) return '';
    const candidates = categoryKeyCandidates(categoryName);
    const activeLang = (langOverride || transloco.getActiveLang() || 'en').trim();
    const baseLang = activeLang.split(/[-_]/)[0];

    const langsToCheck = Array.from(new Set([activeLang, baseLang].filter(Boolean)));
    for (const lang of langsToCheck) {
        const dict = transloco.getTranslation(lang) as Record<string, unknown> | undefined;
        const found = lookupCategoryInDictionary(dict, candidates);
        if (found) return found;
    }

    for (const candidate of candidates) {
        const fullKey = `categories.${candidate}`;
        const translated = transloco.translate(fullKey);
        if (typeof translated === 'string' && translated.trim() && translated !== fullKey) {
            return translated.trim();
        }
    }

    return titleCaseCategory(categoryName);
}
