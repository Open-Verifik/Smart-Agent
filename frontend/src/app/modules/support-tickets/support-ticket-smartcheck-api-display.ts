import {
    SUPPORT_TICKET_SMARTCHECK_APIS,
    type SupportTicketSmartCheckApi,
} from './support-ticket-smartcheck-apis.constants';
import type { SupportTicketCategory } from './support-ticket.types';

export const SUPPORT_TICKET_TOPIC_OPTIONS: { id: SupportTicketCategory; labelKey: string }[] = [
    { id: 'smartCheck', labelKey: 'supportTickets.quickChat.categories.smartCheck' },
    { id: 'smartScan', labelKey: 'supportTickets.quickChat.categories.smartScan' },
    { id: 'smartEnroll', labelKey: 'supportTickets.quickChat.categories.smartEnroll' },
    { id: 'smartAccess', labelKey: 'supportTickets.quickChat.categories.smartAccess' },
    { id: 'billing', labelKey: 'supportTickets.quickChat.categories.billing' },
    { id: 'integration', labelKey: 'supportTickets.quickChat.categories.integration' },
    { id: 'other', labelKey: 'supportTickets.quickChat.categories.other' },
];

export const ticketCategoryUsesApiPicker = (category: SupportTicketCategory): boolean =>
    category === 'smartCheck' || category === 'integration';

export const ticketSubjectSubtitle = (
    ticket: { subject?: string | null; title?: string | null } | null | undefined,
): string | null => {
    const s = ticket?.subject?.trim();
    if (!s) return null;
    if (s === (ticket?.title ?? '').trim()) return null;
    return s;
};

/** Turn an API feature code into readable words when no i18n title exists. */
export const humanizeFeatureCode = (code: string): string =>
    code.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

/** Label from endpoint + country when `appFeatures.<code>.title` is absent. */
export const fallbackSmartCheckApiLabel = (api: SupportTicketSmartCheckApi): string => {
    const parts = [api.endpoint?.replace(/^POST\s+/i, ''), api.country].filter(Boolean);
    return parts.length ? parts.join(' · ') : humanizeFeatureCode(api.value);
};

export const findSmartCheckApi = (value: string | null | undefined): SupportTicketSmartCheckApi | null => {
    const v = value?.trim();
    if (!v) return null;
    return SUPPORT_TICKET_SMARTCHECK_APIS.find((a) => a.value === v) ?? null;
};

/**
 * Read `appFeatures.<apiValue>.title` from already-loaded Transloco translations (no missing-key side effects).
 */
export const readAppFeatureTitleFromTranslations = (
    translations: Record<string, unknown> | null | undefined,
    apiValue: string,
): string | null => {
    if (!translations || !apiValue) return null;
    const appFeatures = translations['appFeatures'];
    if (!appFeatures || typeof appFeatures !== 'object' || Array.isArray(appFeatures)) return null;
    const block = (appFeatures as Record<string, unknown>)[apiValue];
    if (!block || typeof block !== 'object' || Array.isArray(block)) return null;
    const title = (block as Record<string, unknown>)['title'];
    return typeof title === 'string' && title.trim() ? title.trim() : null;
};

/** Resolve localized SmartCheck API / endpoint label for picker rows, ticket rows, and detail headers. */
export const resolveSmartCheckApiDisplayLabel = (
    translations: Record<string, unknown> | null | undefined,
    apiCode: string | null | undefined,
): string => {
    const code = apiCode?.trim();
    if (!code) return '';

    const meta = findSmartCheckApi(code);
    if (meta) {
        const title = readAppFeatureTitleFromTranslations(translations, meta.value);
        if (title) return title;
        return fallbackSmartCheckApiLabel(meta);
    }
    return humanizeFeatureCode(code);
};

/** Filter SmartCheck endpoints by free-text query (code, label, localized title, country, path) and type chips. */
export const filterSmartCheckApis = (
    apis: SupportTicketSmartCheckApi[],
    searchTerm: string,
    selectedTypes: string[],
    resolveTitle?: (api: SupportTicketSmartCheckApi) => string,
): SupportTicketSmartCheckApi[] => {
    let list = apis;
    const q = searchTerm.trim().toLowerCase();
    if (q) {
        list = list.filter((a) => {
            const localizedTitle = resolveTitle ? resolveTitle(a).toLowerCase() : '';
            return (
                a.value.toLowerCase().includes(q) ||
                String(a.label).toLowerCase().includes(q) ||
                (localizedTitle && localizedTitle.includes(q)) ||
                (a.country && a.country.toLowerCase().includes(q)) ||
                (a.endpoint && a.endpoint.toLowerCase().includes(q))
            );
        });
    }

    if (selectedTypes.length > 0) {
        list = list.filter((a) => selectedTypes.includes(String(a.type)));
    }
    return list;
};

/** Resolve an initial catalog `api` code from an explicit value or Ask AI `liveEndpoints` list. */
export const resolveSupportTicketEndpointPrefill = (
    liveEndpoints?: { code?: string; url?: string }[] | null,
    explicitApi?: string | null,
): string => {
    const direct = findSmartCheckApi(explicitApi);
    if (direct) return direct.value;

    for (const ep of liveEndpoints ?? []) {
        const byCode = findSmartCheckApi(ep?.code);
        if (byCode) return byCode.value;

        const rawUrl = (ep?.url || '').trim().toLowerCase();
        if (!rawUrl) continue;
        const normalizedUrl = rawUrl.replace(/^https?:\/\/[^/]+/, '');
        const byEndpoint = SUPPORT_TICKET_SMARTCHECK_APIS.find((candidate) => {
            const pathOnly = (candidate.endpoint || '')
                .replace(/^(GET|POST|PUT|PATCH|DELETE)\s+/i, '')
                .trim()
                .toLowerCase();
            return pathOnly && normalizedUrl.includes(pathOnly);
        });
        if (byEndpoint) return byEndpoint.value;
    }

    return explicitApi?.trim() || '';
};
