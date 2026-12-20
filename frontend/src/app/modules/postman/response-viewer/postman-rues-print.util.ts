import { formatHumanReadableKey } from '../postman-share.util';

export interface RuesPrintField {
    key: string;
    label: string;
    value: string;
}

export interface RuesEconomicActivityRow {
    code: string;
    name: string;
    description: string;
}

export interface RuesLegalRepresentativeRow {
    fields: RuesPrintField[];
}

export interface RuesPrintSummary {
    title: string;
    registryFields: RuesPrintField[];
    legalFaculty: string | null;
    legalRepresentatives: RuesLegalRepresentativeRow[];
    economicActivities: RuesEconomicActivityRow[];
    establishments: RuesPrintField[][];
    extraRootFields: RuesPrintField[];
    signatureText: string | null;
}

const isPresentValue = (value: unknown): boolean => {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === 'object') return Object.keys(value as Record<string, unknown>).length > 0;
    return true;
};

const stringifyScalar = (value: unknown): string => {
    if (value === null || value === undefined) return '';
    if (typeof value === 'string') return value.trim();
    if (typeof value === 'number' || typeof value === 'boolean') return String(value);
    if (Array.isArray(value)) {
        return value.map(stringifyScalar).filter(Boolean).join(', ');
    }
    return JSON.stringify(value);
};

const toNonEmptyFields = (obj: Record<string, unknown>, excludeKeys: Set<string> = new Set()): RuesPrintField[] => {
    const fields: RuesPrintField[] = [];
    for (const [key, raw] of Object.entries(obj)) {
        if (excludeKeys.has(key) || !isPresentValue(raw)) continue;
        if (typeof raw === 'object' && !Array.isArray(raw)) {
            const nestedEntries = Object.entries(raw as Record<string, unknown>).filter(([, v]) => isPresentValue(v));
            for (const [subKey, subVal] of nestedEntries) {
                const str = stringifyScalar(subVal);
                if (!str) continue;
                fields.push({
                    key: `${key}.${subKey}`,
                    label: `${formatHumanReadableKey(key)} — ${formatHumanReadableKey(subKey)}`,
                    value: str,
                });
            }
            continue;
        }
        const value = stringifyScalar(raw);
        if (!value) continue;
        fields.push({
            key,
            label: formatHumanReadableKey(key),
            value,
        });
    }
    return fields;
};

/**
 * Extracts a structured compact print model from RUES Complete Business Validation responses
 * so dense nested tables (especially long legal faculty text and 28+ sparse registry fields)
 * format cleanly across 2–4 pages without clipping relevant information.
 */
export function extractRuesPrintSummary(
    body: unknown,
    endpointCode?: string | null
): RuesPrintSummary | null {
    if (!body || typeof body !== 'object' || Array.isArray(body)) return null;

    const root = body as Record<string, unknown>;
    const dataNode =
        root['data'] && typeof root['data'] === 'object' && !Array.isArray(root['data'])
            ? (root['data'] as Record<string, unknown>)
            : root;

    const commercialRegistryRaw = dataNode['commercialRegistry'];
    const hasRuesShape =
        commercialRegistryRaw &&
        typeof commercialRegistryRaw === 'object' &&
        !Array.isArray(commercialRegistryRaw);

    if (!hasRuesShape && endpointCode !== 'colombia_api_rues_full_v3') {
        return null;
    }

    if (!hasRuesShape) {
        return null;
    }

    const commercialRegistry = commercialRegistryRaw as Record<string, unknown>;
    const registryFields = toNonEmptyFields(commercialRegistry, new Set(['legalRepresentatives']));

    let legalFaculty: string | null = null;
    const legalRepresentatives: RuesLegalRepresentativeRow[] = [];

    const legalRaw = commercialRegistry['legalRepresentatives'];
    if (legalRaw && typeof legalRaw === 'object' && !Array.isArray(legalRaw)) {
        const legalObj = legalRaw as Record<string, unknown>;
        if (typeof legalObj['faculty'] === 'string' && legalObj['faculty'].trim()) {
            legalFaculty = legalObj['faculty'].trim();
        }
        const reps = legalObj['legalRepresentatives'];
        if (Array.isArray(reps)) {
            for (const item of reps) {
                if (item && typeof item === 'object') {
                    const fields = toNonEmptyFields(item as Record<string, unknown>);
                    if (fields.length) legalRepresentatives.push({ fields });
                } else if (isPresentValue(item)) {
                    legalRepresentatives.push({
                        fields: [{ key: 'representative', label: 'Representative', value: stringifyScalar(item) }],
                    });
                }
            }
        }
    } else if (Array.isArray(legalRaw)) {
        for (const item of legalRaw) {
            if (item && typeof item === 'object') {
                const fields = toNonEmptyFields(item as Record<string, unknown>);
                if (fields.length) legalRepresentatives.push({ fields });
            }
        }
    }

    const economicActivities: RuesEconomicActivityRow[] = [];
    const activitiesRaw = dataNode['economicActivities'];
    if (Array.isArray(activitiesRaw)) {
        for (const item of activitiesRaw) {
            if (!item || typeof item !== 'object') continue;
            const rec = item as Record<string, unknown>;
            const code = stringifyScalar(rec['code']);
            const name = stringifyScalar(rec['name']);
            const description = stringifyScalar(rec['description']);
            if (code || name || description) {
                economicActivities.push({ code, name, description });
            }
        }
    }

    const establishments: RuesPrintField[][] = [];
    const establishmentsRaw = dataNode['establishmentOwner'];
    if (Array.isArray(establishmentsRaw)) {
        for (const item of establishmentsRaw) {
            if (!item || typeof item !== 'object') continue;
            const fields = toNonEmptyFields(item as Record<string, unknown>);
            if (fields.length) establishments.push(fields);
        }
    }

    const extraRootFields = toNonEmptyFields(
        dataNode,
        new Set(['commercialRegistry', 'economicActivities', 'establishmentOwner'])
    );

    let signatureText: string | null = null;
    const signatureRaw = root['signature'];
    if (signatureRaw && typeof signatureRaw === 'object' && !Array.isArray(signatureRaw)) {
        const sig = signatureRaw as Record<string, unknown>;
        const msg = stringifyScalar(sig['message']);
        const dt = stringifyScalar(sig['dateTime']);
        const parts = [msg, dt].filter(Boolean);
        if (parts.length) signatureText = parts.join(' · ');
    }

    const title =
        stringifyScalar(commercialRegistry['businessName']) ||
        stringifyScalar(commercialRegistry['NIT']) ||
        'RUES';

    return {
        title,
        registryFields,
        legalFaculty,
        legalRepresentatives,
        economicActivities,
        establishments,
        extraRootFields,
        signatureText,
    };
}
