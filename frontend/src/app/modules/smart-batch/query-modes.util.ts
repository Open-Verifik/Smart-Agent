import { canonicalChainField } from './endpoint-chain.util';
import { isClientVisibleBatchDependencyField } from './smart-batch-dependency.constants';

export interface QueryModeCondition {
    field: string;
    values: string[];
}

export interface QueryModeField {
    field: string;
    required: boolean;
    inGroup: boolean;
    enums: string[];
    description: string;
    dateFormat?: string;
    requiredWhen?: QueryModeCondition;
}

export interface QueryMode {
    id: string;
    letter: string;
    fields: QueryModeField[];
}

const FIELD_ORDER = [
    'documentType',
    'documentNumber',
    'fullName',
    'firstName',
    'lastName',
    'name',
    'dateOfBirth',
    'expirationDate',
    'plate',
    'vin',
];

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const readCondition = (value: unknown): QueryModeCondition | undefined => {
    if (!value || typeof value !== 'object') return undefined;
    const row = value as { field?: unknown; in?: unknown };
    const field = typeof row.field === 'string' ? row.field.trim() : '';
    const values = Array.isArray(row.in) ? row.in.map((item) => String(item).trim()).filter(Boolean) : [];
    if (!field || !values.length) return undefined;
    return { field, values };
};

const readField = (value: unknown): (QueryModeField & { group: string }) | null => {
    if (!value || typeof value !== 'object') return null;
    const row = value as Record<string, unknown>;
    const field = typeof row.field === 'string' ? row.field.trim() : '';
    if (!field || !isClientVisibleBatchDependencyField(field)) return null;
    const group = row.dependencyGroup == null ? '' : String(row.dependencyGroup).trim();
    return {
        field,
        required: row.required === true,
        inGroup: group.length > 0,
        enums: Array.isArray(row.enum) ? row.enum.map((item) => String(item)) : [],
        description: typeof row.description === 'string' ? row.description : '',
        dateFormat: typeof row.dateFormat === 'string' ? row.dateFormat : undefined,
        requiredWhen: readCondition(row.requiredWhen),
        group,
    };
};

const fieldRank = (field: string): number => {
    const rank = FIELD_ORDER.indexOf(canonicalChainField(field));
    return rank === -1 ? FIELD_ORDER.length : rank;
};

const sortFields = (fields: QueryModeField[]): QueryModeField[] =>
    [...fields].sort(
        (left, right) =>
            Number(right.inGroup) - Number(left.inGroup) ||
            fieldRank(left.field) - fieldRank(right.field) ||
            left.field.localeCompare(right.field)
    );

const groupRank = (fields: QueryModeField[]): number => {
    const names = new Set(fields.map((field) => canonicalChainField(field.field)));
    if (names.has('fullName') || names.has('name') || names.has('firstName')) return 0;
    if (names.has('documentType') || names.has('documentNumber')) return 1;
    return 2;
};

/** Alternative ways to call one endpoint. Empty when the endpoint has a single way. */
export const queryModesForFeature = (feature: { dependencies?: unknown[] } | null | undefined): QueryMode[] => {
    const rows = (feature?.dependencies ?? []).map(readField).filter((row): row is QueryModeField & { group: string } => !!row);
    const grouped = new Map<string, QueryModeField[]>();
    const shared: QueryModeField[] = [];
    for (const row of rows) {
        const { group, ...field } = row;
        if (!group) {
            shared.push(field);
            continue;
        }
        const current = grouped.get(group) ?? [];
        current.push(field);
        grouped.set(group, current);
    }
    if (grouped.size < 2) return [];
    const ordered = [...grouped.entries()].sort((left, right) => {
        const rank = groupRank(left[1]) - groupRank(right[1]);
        return rank || left[0].localeCompare(right[0]);
    });
    return ordered.map(([id, fields], index) => ({
        id,
        letter: LETTERS[index] ?? String(index + 1),
        fields: sortFields([...fields, ...shared]),
    }));
};

/** Fields the chosen option may send. Null when the endpoint has one way to query. */
export const allowedQueryFields = (
    feature: { dependencies?: unknown[] } | null | undefined,
    modeId?: string
): Set<string> | null => {
    const modes = queryModesForFeature(feature);
    if (modes.length < 2) return null;
    const mode = modes.find((item) => item.id === modeId) ?? modes[0];
    return new Set(mode.fields.map((field) => canonicalChainField(field.field)));
};

export interface QueryModeMatchContext {
    /** Canonical fields already required/supplied by sibling endpoints in the flow. */
    availableFields: ReadonlySet<string>;
    /** Allowed enum values per canonical field from sibling endpoints (optional). */
    fieldEnums?: Record<string, readonly string[]>;
}

const primaryFieldsOfMode = (mode: QueryMode): QueryModeField[] => {
    const grouped = mode.fields.filter((field) => (field.inGroup || field.required) && !field.requiredWhen?.values.length);
    if (grouped.length) return grouped;
    const unconditional = mode.fields.filter((field) => !field.requiredWhen?.values.length);
    return unconditional.length ? unconditional : mode.fields;
};

const enumsOverlapNormalized = (left?: readonly string[], right?: readonly string[]): boolean => {
    if (!left?.length || !right?.length) return true;
    const allowed = new Set(left.map((v) => v.trim().toUpperCase()).filter(Boolean));
    return right.some((v) => allowed.has(v.trim().toUpperCase()));
};

/**
 * Pick the query option that best matches fields already required by sibling
 * endpoints in the flow (fewest extra inputs first, then most reused inputs).
 * Falls back to `modes[0]` when there is no sibling context.
 */
export const pickBestQueryMode = (
    modes: QueryMode[],
    context?: QueryModeMatchContext
): QueryMode | undefined => {
    if (!modes.length) return undefined;
    if (modes.length === 1 || !context?.availableFields.size) return modes[0];

    let best = modes[0];
    let bestScore: { compatible: number; added: number; reused: number; index: number } | null = null;

    modes.forEach((mode, index) => {
        const primary = primaryFieldsOfMode(mode);
        const compatible = primary.every((field) => {
            const key = canonicalChainField(field.field);
            return enumsOverlapNormalized(context.fieldEnums?.[key], field.enums);
        })
            ? 1
            : 0;
        let reused = 0;
        for (const field of primary) {
            if (context.availableFields.has(canonicalChainField(field.field))) reused += 1;
        }
        const added = primary.length - reused;
        const score = { compatible, added, reused, index };
        if (
            !bestScore ||
            score.compatible > bestScore.compatible ||
            (score.compatible === bestScore.compatible && score.added < bestScore.added) ||
            (score.compatible === bestScore.compatible &&
                score.added === bestScore.added &&
                score.reused > bestScore.reused)
        ) {
            best = mode;
            bestScore = score;
        }
    });

    return best;
};
