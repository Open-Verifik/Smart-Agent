import { ApiEndpoint } from './postman.types';
import { buildPostmanEffectiveUrl } from './postman-url.util';

/**
 * Formats an API JSON key (camelCase or snake_case) into a human-readable label
 * for non-technical Table view readers (e.g. "documentNumber" -> "Document Number").
 */
export function formatHumanReadableKey(key: string): string {
    const trimmed = (key || '').trim();
    if (!trimmed) return '';
    return trimmed
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .replace(/[_-]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/^./, (ch) => ch.toUpperCase());
}

/**
 * Escapes single quotes for POSIX shell single-quoted strings.
 */
function shellQuote(value: string): string {
    return `'${value.replace(/'/g, `'\\''`)}'`;
}

/**
 * Builds a copy-safe cURL command for handing off to a developer.
 * Sensitive Authorization / API key header values are always redacted.
 */
export function buildSafePostmanCurl(
    endpoint: ApiEndpoint,
    effectiveUrl?: string,
    bodyDraft?: string | null
): string {
    const method = (endpoint.method || 'GET').toUpperCase();
    const url = (effectiveUrl || buildPostmanEffectiveUrl(endpoint) || endpoint.url || '').trim();
    const lines: string[] = [`curl -X ${method} ${shellQuote(url)}`];

    const headers = endpoint.headers ?? [];
    let hasAuthHeader = false;
    for (const h of headers) {
        const key = (h.key || '').trim();
        if (!key) continue;
        const lower = key.toLowerCase();
        if (lower === 'authorization') {
            hasAuthHeader = true;
            lines.push(`  -H 'Authorization: Bearer YOUR_VERIFIK_TOKEN'`);
        } else if (lower.includes('token') || lower.includes('api-key') || lower.includes('secret')) {
            lines.push(`  -H ${shellQuote(`${key}: YOUR_SECRET_VALUE`)}`);
        } else {
            lines.push(`  -H ${shellQuote(`${key}: ${h.value || ''}`)}`);
        }
    }

    if (!hasAuthHeader) {
        lines.push(`  -H 'Authorization: Bearer YOUR_VERIFIK_TOKEN'`);
    }

    if (method !== 'GET' && method !== 'DELETE') {
        const rawBody =
            typeof bodyDraft === 'string' && bodyDraft.trim()
                ? bodyDraft.trim()
                : endpoint.body != null
                  ? typeof endpoint.body === 'string'
                      ? endpoint.body.trim()
                      : JSON.stringify(endpoint.body, null, 2)
                  : '';
        if (rawBody) {
            lines.push(`  -d ${shellQuote(rawBody)}`);
        }
    }

    return lines.join(' \\\n');
}
