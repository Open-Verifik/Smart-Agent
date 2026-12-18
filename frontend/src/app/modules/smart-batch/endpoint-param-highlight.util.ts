import { isClientVisibleBatchDependencyField } from './smart-batch-dependency.constants';
import { featureGroup } from './feature-group.util';
import { queryModesForFeature } from './query-modes.util';

export type ParamHighlight = 'document-only' | 'plate-only' | 'nit-only';
export type ParamKind = 'document' | 'plate' | 'date' | 'other';

export interface FeatureParamShape {
    code?: string;
    name?: string;
    nameES?: string;
    url?: string;
    description?: string;
    requiredParams?: string[];
    dependencies?: {
        field?: string;
        required?: boolean;
        requiredWhen?: unknown;
        dependencyGroup?: string;
        dateFormat?: string;
        type?: string;
        description?: string;
        enum?: string[];
    }[];
}

const normalizeField = (field: string): string => field.replace(/[^a-z0-9]/gi, '').toLowerCase();

export const classifyParamField = (field: string): ParamKind => {
    const token = normalizeField(field);
    if (!token) return 'other';
    if (
        /^(plate|placa|licenseplate|vehicleteplate|vehicleplate)$/.test(token) ||
        token.includes('placa') ||
        token.endsWith('plate')
    ) {
        return 'plate';
    }
    if (
        /date|fecha|expedic|emision|emission|birth|nacimiento|expir|issue/.test(token)
    ) {
        return 'date';
    }
    if (
        /^(documentnumber|documenttype|document|cedula|cédula|identificacion|identification|idnumber|nit)$/.test(
            token
        ) ||
        token.includes('document') ||
        token.includes('cedula')
    ) {
        return 'document';
    }
    return 'other';
};

export const requiredVisibleFields = (feature: FeatureParamShape): string[] => {
    const fromDeps = (feature.dependencies ?? [])
        .filter((dep) => {
            const field = dep.field ?? '';
            if (!isClientVisibleBatchDependencyField(field)) return false;
            if (dep.requiredWhen) return false;
            return dep.required !== false;
        })
        .map((dep) => dep.field as string);

    if (fromDeps.length) return fromDeps;

    return (feature.requiredParams ?? []).filter((field) =>
        isClientVisibleBatchDependencyField(field)
    );
};

export const requiredParamKinds = (feature: FeatureParamShape): Set<ParamKind> => {
    return new Set(requiredVisibleFields(feature).map(classifyParamField));
};

const PARAM_FIELD_ORDER = [
    'documentType',
    'documentNumber',
    'plate',
    'dateOfBirth',
    'fechaExpedicion',
    'expirationDate',
    'fullName',
];

const PARAM_FIELD_LABEL_KEYS: Record<string, string> = {
    documentType: 'visitaGuide.paramFieldDocumentType',
    documentNumber: 'visitaGuide.paramFieldDocumentNumber',
    plate: 'visitaGuide.paramFieldPlate',
    dateOfBirth: 'visitaGuide.paramFieldDateOfBirth',
    fechaExpedicion: 'visitaGuide.paramFieldIssueDate',
    date: 'visitaGuide.paramFieldIssueDate',
    expirationDate: 'visitaGuide.paramFieldExpirationDate',
    fullName: 'visitaGuide.paramFieldFullName',
    firstName: 'visitaGuide.paramFieldFirstName',
    lastName: 'visitaGuide.paramFieldLastName',
    firstSurname: 'visitaGuide.paramFieldFirstSurname',
    secondSurname: 'visitaGuide.paramFieldSecondSurname',
    processNumber: 'visitaGuide.paramFieldProcessNumber',
    city: 'visitaGuide.paramFieldCity',
    country: 'visitaGuide.paramFieldCountry',
    lang: 'visitaGuide.paramFieldLanguage',
    includeFormer: 'visitaGuide.paramFieldIncludeFormer',
    vin: 'visitaGuide.paramFieldVin',
};

/**
 * Collapse aliases so `citizenDocumentType` and `documentType` share one chip,
 * and `documentId` / `documentNumber` share another.
 */
export const canonicalParamFilterId = (field: string): string => {
    const token = normalizeField(field);
    if (!token) return field;

    if (
        /^(plate|placa|licenseplate|vehicleteplate|vehicleplate)$/.test(token) ||
        token.includes('placa') ||
        token.endsWith('plate')
    ) {
        return 'plate';
    }

    if (/documenttype|tipodocumento|doctype|idtype|typedocument/.test(token)) {
        return 'documentType';
    }

    if (
        /documentnumber|documentid|idnumber|numerodocumento|nrodocumento|cedula|identificacion|identification/.test(
            token
        ) ||
        token === 'nit' ||
        token.endsWith('nit')
    ) {
        return 'documentNumber';
    }

    if (/dateofbirth|fechanacimiento|birth/.test(token)) return 'dateOfBirth';
    if (/fechaexpedic|expeditiondate|issuedate|emision|emission/.test(token)) return 'fechaExpedicion';
    if (/expir|vencim/.test(token)) return 'expirationDate';
    if (/^(fullname|nombrecompleto|name)$/.test(token)) return 'fullName';

    return field;
};

const uniqueFields = (fields: string[]): string[] => {
    const seen = new Set<string>();
    const result: string[] = [];
    for (const field of fields) {
        if (!field || seen.has(field)) continue;
        seen.add(field);
        result.push(field);
    }
    return result;
};

/** Client-visible params this endpoint asks for, including conditionally required ones and multi-mode primary group fields. */
export const declaredVisibleFields = (feature: FeatureParamShape): string[] => {
    const modes = queryModesForFeature(feature);
    const modeFields =
        modes.length >= 2
            ? modes.flatMap((mode) =>
                  mode.fields
                      .filter((field) => field.inGroup && !field.requiredWhen?.values.length)
                      .map((field) => field.field)
              )
            : [];
    const fromDeps = (feature.dependencies ?? [])
        .filter((dep) => {
            const field = dep.field ?? '';
            if (!isClientVisibleBatchDependencyField(field)) return false;
            return dep.required !== false;
        })
        .map((dep) => dep.field as string);

    const combined = uniqueFields([...fromDeps, ...modeFields]);
    if (combined.length) return combined;

    return uniqueFields(
        (feature.requiredParams ?? []).filter((field) => isClientVisibleBatchDependencyField(field))
    );
};

export const featureParamFilterIds = (feature: FeatureParamShape): string[] =>
    uniqueFields(declaredVisibleFields(feature).map(canonicalParamFilterId));

export const enumsForCanonicalParam = (feature: FeatureParamShape, canonical: string): string[] => {
    const values = (feature.dependencies ?? [])
        .filter((dep) => dep.field && canonicalParamFilterId(dep.field) === canonical)
        .flatMap((dep) => dep.enum ?? []);
    return uniqueFields(values.map((item) => String(item).trim()).filter(Boolean));
};

export const isCanonicalParamRequired = (feature: FeatureParamShape, canonical: string): boolean => {
    const modes = queryModesForFeature(feature);
    if (modes.length >= 2) {
        const inPrimaryGroup = modes.some((mode) =>
            mode.fields.some(
                (field) =>
                    field.inGroup &&
                    !field.requiredWhen?.values.length &&
                    canonicalParamFilterId(field.field) === canonical
            )
        );
        if (inPrimaryGroup) return true;
    }
    const deps = (feature.dependencies ?? []).filter(
        (dep) => dep.field && canonicalParamFilterId(dep.field) === canonical
    );
    if (deps.length) return deps.some((dep) => dep.required !== false && !dep.requiredWhen);
    return requiredVisibleFields(feature).map(canonicalParamFilterId).includes(canonical);
};

export interface FeatureParamChip {
    field: string;
    required: boolean;
    enums: string[];
}

export const featureParamChips = (feature: FeatureParamShape): FeatureParamChip[] =>
    featureParamFilterIds(feature).map((field) => ({
        field,
        required: isCanonicalParamRequired(feature, field),
        enums: enumsForCanonicalParam(feature, field),
    }));

export const requiredParamChipClass = (required: boolean): string =>
    required
        ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-300'
        : 'border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400';

export const paramEnumChipClass =
    'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800/50 dark:bg-indigo-950/40 dark:text-indigo-300';

export const humanizeParamField = (field: string): string =>
    field
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/[_-]+/g, ' ')
        .replace(/^./, (character) => character.toUpperCase())
        .trim();

export const paramFieldLabelKey = (field: string): string =>
    PARAM_FIELD_LABEL_KEYS[field] ?? 'visitaGuide.paramFieldOther';

export const collectRequiredParamFields = (features: FeatureParamShape[]): string[] => {
    const seen = new Set<string>();
    for (const feature of features) {
        for (const field of featureParamFilterIds(feature)) seen.add(field);
    }
    return [...seen].sort((left, right) => {
        const leftRank = PARAM_FIELD_ORDER.indexOf(left);
        const rightRank = PARAM_FIELD_ORDER.indexOf(right);
        if (leftRank === -1 && rightRank === -1) return left.localeCompare(right);
        if (leftRank === -1) return 1;
        if (rightRank === -1) return -1;
        return leftRank - rightRank;
    });
};

const exactFieldsMatch = (candidate: string[], selected: Set<string>): boolean =>
    candidate.length === selected.size && candidate.every((field) => selected.has(field));

export const matchesRequiredParamFilters = (
    feature: FeatureParamShape,
    fields: string[]
): boolean => {
    if (!fields.length) return true;
    const selected = new Set(fields);
    if (exactFieldsMatch(featureParamFilterIds(feature), selected)) return true;
    const modes = queryModesForFeature(feature);
    if (modes.length >= 2) {
        return modes.some((mode) => {
            const primary = uniqueFields(
                mode.fields
                    .filter((field) => field.inGroup && !field.requiredWhen?.values.length)
                    .map((field) => canonicalParamFilterId(field.field))
            );
            return exactFieldsMatch(primary, selected);
        });
    }
    return false;
};

const kindsMatchHighlight = (
    kinds: Set<ParamKind>,
    feature: FeatureParamShape,
    highlight: ParamHighlight
): boolean => {
    if (kinds.size === 0) return false;
    const only = !kinds.has('date') && !kinds.has('other') && kinds.size > 0;
    if (highlight === 'plate-only') {
        return only && kinds.has('plate') && !kinds.has('document');
    }
    if (highlight === 'document-only') {
        return only && kinds.has('document') && !kinds.has('plate') && featureGroup(feature) !== 'company';
    }
    return only && kinds.has('document') && !kinds.has('plate') && featureGroup(feature) === 'company';
};

export const matchesParamHighlight = (
    feature: FeatureParamShape,
    highlight: ParamHighlight | null
): boolean => {
    if (!highlight) return false;
    const modes = queryModesForFeature(feature);
    if (modes.length >= 2) {
        return modes.some((mode) => {
            const primaryFields = mode.fields
                .filter((field) => field.inGroup && !field.requiredWhen?.values.length)
                .map((field) => field.field);
            return kindsMatchHighlight(new Set(primaryFields.map(classifyParamField)), feature, highlight);
        });
    }
    return kindsMatchHighlight(requiredParamKinds(feature), feature, highlight);
};

export const paramKindLabelKey = (kind: ParamKind): string => {
    const keys: Record<ParamKind, string> = {
        document: 'visitaGuide.paramKindDocument',
        plate: 'visitaGuide.paramKindPlate',
        date: 'visitaGuide.paramKindDate',
        other: 'visitaGuide.paramKindOther',
    };
    return keys[kind];
};

/** Distinct colors so cédula / placa / NIT matches are easy to scan. */
export const PARAM_HIGHLIGHT_TONES: Record<
    ParamHighlight,
    { chipIdle: string; chipActive: string; card: string; badge: string; swatch: string }
> = {
    'document-only': {
        chipIdle: 'border-sky-300 bg-sky-50 text-sky-800 dark:border-sky-700 dark:bg-sky-950/40 dark:text-sky-200',
        chipActive: 'border-sky-600 bg-sky-600 text-white dark:border-sky-400 dark:bg-sky-500',
        card: 'border-sky-500 bg-sky-50 ring-2 ring-sky-400 dark:border-sky-400 dark:bg-sky-950/40 dark:ring-sky-500',
        badge: 'bg-sky-600 text-white',
        swatch: 'bg-sky-500',
    },
    'plate-only': {
        chipIdle:
            'border-indigo-300 bg-indigo-50 text-indigo-900 dark:border-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-200',
        chipActive: 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500',
        card: 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-400 dark:border-indigo-400 dark:bg-indigo-950/40 dark:ring-indigo-500',
        badge: 'bg-indigo-600 text-white',
        swatch: 'bg-indigo-500',
    },
    'nit-only': {
        chipIdle:
            'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200',
        chipActive: 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500',
        card: 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400 dark:border-emerald-400 dark:bg-emerald-950/40 dark:ring-emerald-500',
        badge: 'bg-emerald-600 text-white',
        swatch: 'bg-emerald-500',
    },
};

export const paramHighlightChipClass = (highlight: ParamHighlight, active: boolean): string => {
    const tone = PARAM_HIGHLIGHT_TONES[highlight];
    return active ? tone.chipActive : tone.chipIdle;
};

export const paramHighlightCardClass = (
    highlight: ParamHighlight | null,
    matched: boolean
): string => {
    if (!highlight || !matched) return '';
    return PARAM_HIGHLIGHT_TONES[highlight].card;
};

export const paramHighlightBadgeClass = (highlight: ParamHighlight | null): string => {
    if (!highlight) return '';
    return PARAM_HIGHLIGHT_TONES[highlight].badge;
};

export const paramHighlightSwatchClass = (highlight: ParamHighlight): string =>
    PARAM_HIGHLIGHT_TONES[highlight].swatch;
