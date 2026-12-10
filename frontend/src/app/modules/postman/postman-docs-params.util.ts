import { isClientVisibleBatchDependencyField } from '../smart-batch/smart-batch-dependency.constants';
import { ApiEndpoint, EndpointDocParamRow, EndpointDocs } from './postman.types';

const SYSTEM_PARAM_KEYS = new Set(['includeCost', 'force']);

export interface AboutParamFieldMeta {
    type?: string;
    required?: boolean;
    allowed?: string[];
    requiredWhen?: { field: string; in?: string[] };
    dateFormat?: string;
    description?: string;
}

type AboutParamSource = {
    key?: string;
    field?: string;
    type?: string;
    required?: boolean;
    enum?: string[] | null;
    requiredWhen?: { field: string; in?: string[] };
    dateFormat?: string;
    description?: string;
    system?: string;
};

/**
 * Merges query-param rows with dependency metadata.
 * POST routes keep their inputs on `dependencies` / the JSON body, so the About
 * table still receives type and required from those dependencies.
 */
export const indexAboutParamMetadata = (
    params: readonly AboutParamSource[] | null | undefined,
    dependencies: readonly AboutParamSource[] | null | undefined
): Map<string, AboutParamFieldMeta> => {
    const byField = new Map<string, AboutParamFieldMeta>();
    const apply = (row: AboutParamSource, key: string) => {
        if (!key || SYSTEM_PARAM_KEYS.has(key) || !isClientVisibleBatchDependencyField(key)) return;
        const prev = byField.get(key);
        const allowed =
            Array.isArray(row.enum) && row.enum.length ? [...row.enum] : prev?.allowed;
        byField.set(key, {
            type: row.type || prev?.type,
            required: typeof row.required === 'boolean' ? row.required : prev?.required,
            allowed,
            requiredWhen: row.requiredWhen ?? prev?.requiredWhen,
            dateFormat: row.dateFormat || prev?.dateFormat,
            description: row.description?.trim() ? row.description : prev?.description,
        });
    };
    for (const dependency of dependencies ?? []) {
        apply(dependency, dependency.field || '');
    }
    for (const param of params ?? []) {
        if (param.system === 'includeCost') continue;
        apply(param, param.key || '');
    }
    return byField;
};

const FALLBACK_DOC_PARAMS: Record<string, EndpointDocParamRow[]> = {
    colombia_api_driver: [{ field: 'primerApellido', description: 'First last name' }],
};

/**
 * `AppFeature.docs` sometimes stores params as field-name strings (`["fullName"]`)
 * instead of `{ field, description }` rows. Staff-only `force` is never a client param.
 */
export const coerceEndpointDocParamRows = (params: unknown): EndpointDocParamRow[] => {
    if (!Array.isArray(params)) return [];
    const rows: EndpointDocParamRow[] = [];
    for (const item of params) {
        if (typeof item === 'string') {
            const field = item.trim();
            if (!field || SYSTEM_PARAM_KEYS.has(field)) continue;
            rows.push({ field, description: '' });
            continue;
        }
        if (!item || typeof item !== 'object') continue;
        const field =
            typeof (item as EndpointDocParamRow).field === 'string'
                ? (item as EndpointDocParamRow).field.trim()
                : '';
        if (!field || SYSTEM_PARAM_KEYS.has(field)) continue;
        rows.push({
            field,
            description:
                typeof (item as EndpointDocParamRow).description === 'string'
                    ? (item as EndpointDocParamRow).description
                    : '',
        });
    }
    return rows;
};

const collectDocParamRows = (endpoint: ApiEndpoint): EndpointDocParamRow[] => {
    const byField = new Map<string, EndpointDocParamRow>();
    for (const locale of Object.values(endpoint.docs || {})) {
        for (const row of coerceEndpointDocParamRows(locale?.params)) {
            if (byField.has(row.field)) continue;
            byField.set(row.field, row);
        }
    }
    for (const row of FALLBACK_DOC_PARAMS[endpoint.code || ''] || []) {
        if (!byField.has(row.field)) byField.set(row.field, row);
    }
    return [...byField.values()];
};

const requiredWhenForDocField = (
    code: string | undefined,
    field: string
): { field: string; in?: string[] } | undefined => {
    if (code === 'colombia_api_driver' && field === 'primerApellido') {
        return { field: 'documentType', in: ['PA'] };
    }
    return undefined;
};

/**
 * Adds documented query/body fields that are missing from AppFeature.dependencies
 * so Check List / Postman can collect optional params like `primerApellido`.
 */
export const mergeParamsFromDocs = (endpoint: ApiEndpoint): ApiEndpoint => {
    const existing = endpoint.params ?? [];
    const have = new Set(existing.map((param) => param.key));
    const extras = collectDocParamRows(endpoint)
        .filter((row) => !have.has(row.field))
        .map((row) => {
            const requiredWhen = requiredWhenForDocField(endpoint.code, row.field);
            return {
                key: row.field,
                value: '',
                type: 'String',
                required: false,
                description: row.description,
                ...(requiredWhen ? { requiredWhen } : {}),
                ...(row.dateFormat ? { dateFormat: row.dateFormat } : {}),
                ...(row.allowFutureDate !== undefined
                    ? { allowFutureDate: row.allowFutureDate }
                    : {}),
                ...(row.maxDate ? { maxDate: row.maxDate } : {}),
            };
        });

    if (!extras.length) return endpoint;
    return { ...endpoint, params: [...existing, ...extras] };
};

/**
 * Stable UI string for numeric prices (avoids float artifacts like 0.099999999999998).
 */
export const formatCatalogPrice = (value: number | undefined | null, maxDecimals = 6): string => {
    if (value == null || !Number.isFinite(value)) return '0';
    return parseFloat(value.toFixed(maxDecimals)).toString();
};

export const roundCatalogNumber = (value: number, maxDecimals = 6): number => {
    if (!Number.isFinite(value)) return value;
    return parseFloat(value.toFixed(maxDecimals));
};

export const sanitizeDisplayPayload = (value: unknown): unknown => {
    if (typeof value === 'number') return roundCatalogNumber(value);
    if (Array.isArray(value)) return value.map((item) => sanitizeDisplayPayload(item));
    if (value && typeof value === 'object') {
        return Object.fromEntries(
            Object.entries(value as Record<string, unknown>).map(([key, item]) => [
                key,
                sanitizeDisplayPayload(item),
            ])
        );
    }
    return value;
};
