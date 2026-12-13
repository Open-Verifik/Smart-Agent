export const APP_LANG_STORAGE_KEY = 'app.lang';

export const SUPPORTED_APP_LANGS = ['en', 'es', 'pt', 'fr', 'ja', 'ko', 'zh'] as const;

export type SupportedAppLang = (typeof SUPPORTED_APP_LANGS)[number];

/**
 * Normalizes a BCP-47 locale tag (e.g. "es-CO", "pt_BR", "zh-TW") to one of
 * the supported Smart-Agent language codes, or null if unsupported.
 */
export function normalizeToSupportedLang(
    raw: string | null | undefined,
    availableLangs: readonly string[] = SUPPORTED_APP_LANGS
): string | null {
    if (!raw || typeof raw !== 'string') {
        return null;
    }

    const trimmed = raw.trim().toLowerCase();
    if (!trimmed) {
        return null;
    }

    const supported = new Set(availableLangs.map((lang) => lang.toLowerCase()));
    if (supported.has(trimmed)) {
        return trimmed;
    }

    const base = trimmed.split(/[-_]/)[0];
    if (base && supported.has(base)) {
        return base;
    }

    return null;
}

/**
 * Resolves the initial active language for Smart-Agent on startup:
 * 1. Explicit user-saved preference in localStorage (`app.lang`)
 * 2. Browser language preference order (`navigator.languages`, then `navigator.language`)
 * 3. Fallback (`'en'`)
 */
export function resolveInitialLanguage(
    storage?: Pick<Storage, 'getItem'> | null,
    navigatorLanguages?: readonly string[] | null,
    navigatorLanguage?: string | null,
    availableLangs: readonly string[] = SUPPORTED_APP_LANGS,
    fallback: string = 'en'
): string {
    try {
        const saved = storage?.getItem(APP_LANG_STORAGE_KEY);
        const normalizedSaved = normalizeToSupportedLang(saved, availableLangs);
        if (normalizedSaved) {
            return normalizedSaved;
        }
    } catch {
        // Ignore storage read failures (private browsing / sandboxed iframes)
    }

    const candidates: string[] = [];
    if (Array.isArray(navigatorLanguages)) {
        for (const lang of navigatorLanguages) {
            if (typeof lang === 'string' && lang.trim()) {
                candidates.push(lang);
            }
        }
    }
    if (typeof navigatorLanguage === 'string' && navigatorLanguage.trim()) {
        candidates.push(navigatorLanguage);
    }

    for (const candidate of candidates) {
        const matched = normalizeToSupportedLang(candidate, availableLangs);
        if (matched) {
            return matched;
        }
    }

    return fallback;
}
