import { isClientVisibleBatchDependencyField } from '../smart-batch/smart-batch-dependency.constants';
import {
    getMexicoLicenseTripleParamLayout,
    getMexicoLicenseTripleValidationIssues,
    isMexicoLicenseTripleInputEndpoint,
} from './postman-mexico-license-input.util';
import {
    ApiEndpoint,
    PostmanDependencyMeta,
    PostmanParamRowRef,
    PostmanXorParamLayout,
} from './postman.types';
import { isPostmanSexoEnumMatch } from './postman-sexo.util';
import {
    isPostmanFutureDateRestricted,
    isPostmanWireDateInFuture,
    parsePostmanWireDate,
} from './postman-date-format.util';
import { getPostmanPathParamKeysForEndpoint } from './postman-url.util';

const DOCUMENT_NUMBER_FIELD = 'documentNumber';
const DOCUMENT_TYPE_FIELD = 'documentType';

const FIELD_REQUIRED_TRANSLATION_KEY = 'postman.requestEditor.validation.fieldRequired';
const PAIR_NUMBER_WHEN_TYPE_KEY = 'createBatch.pairDocumentNumberRequiredWhenType';
const PAIR_TYPE_WHEN_NUMBER_KEY = 'createBatch.pairDocumentTypeRequiredWhenNumber';

const PAIR_VALUE_PLACEHOLDERS = new Set(['-', 'n/a', 'na']);

export interface PostmanValidationIssue {
    field?: string;
    translationKey: string;
    translationParams?: Record<string, unknown>;
}

const normalizeDependencyGroup = (d: { dependencyGroup?: string }): string | null => {
    if (d.dependencyGroup == null) return null;
    const s = String(d.dependencyGroup).trim();
    return s.length ? s : null;
};

const isEmptyValue = (value: unknown): boolean => {
    if (value === null || value === undefined) return true;
    if (typeof value === 'string' && value.trim() === '') return true;
    return false;
};

const isEffectivelyEmptyForMode = (value: unknown): boolean => {
    if (value === null || value === undefined) return true;
    const normalized = String(value).trim();
    if (!normalized) return true;
    return PAIR_VALUE_PLACEHOLDERS.has(normalized.toLowerCase());
};

const findColumnKey = (row: Record<string, unknown>, fieldName: string): string | null => {
    const lowerField = fieldName.toLowerCase();
    const keys = Object.keys(row);
    const match = keys.find((k) => k.toLowerCase() === lowerField);
    return match || null;
};

const getRowCellRaw = (row: Record<string, unknown>, field: string): unknown => {
    const k = findColumnKey(row, field);
    return k ? row[k] : undefined;
};

const NAME_MODE_TRIGGER_FIELDS = new Set([
    'fullName',
    'primerNombre',
    'primerApellido',
    'firstName',
    'lastName',
    'name',
    'personType',
]);
const NAME_MODE_REQUIRED_FIELDS = [
    'fullName',
    'primerNombre',
    'primerApellido',
    'fecha',
    'firstName',
    'lastName',
] as const;
const SEXO_FIELD = 'sexo';
const SERIAL_FIELD = 'serial';
const NAME_MODE_REQUIRED_FIELD_SET = new Set<string>(NAME_MODE_REQUIRED_FIELDS);

export type PostmanXorOptionMode = 'name' | 'document' | 'serial';

export type PostmanXorGroupMetadata = {
    docGroupIds: Set<string>;
    nameGroupIds: Set<string>;
    serialGroupIds: Set<string>;
};

export const getPostmanXorGroupMetadata = (
    deps: PostmanDependencyMeta[]
): PostmanXorGroupMetadata | null => {
    const grouped = new Map<string, PostmanDependencyMeta[]>();
    for (const d of deps) {
        const g = normalizeDependencyGroup(d);
        if (g === null) continue;
        if (!grouped.has(g)) grouped.set(g, []);
        grouped.get(g)!.push(d);
    }
    if (grouped.size < 2) return null;

    const docGroupIds = new Set<string>();
    const nameGroupIds = new Set<string>();
    const serialGroupIds = new Set<string>();
    for (const [gid, list] of grouped) {
        if (list.some((x) => x.field === 'documentType' || x.field === 'documentNumber')) {
            docGroupIds.add(gid);
        }
        if (list.some((x) => NAME_MODE_TRIGGER_FIELDS.has(x.field))) {
            nameGroupIds.add(gid);
        }
        if (list.some((x) => x.field === SERIAL_FIELD)) {
            serialGroupIds.add(gid);
        }
    }
    if (docGroupIds.size === 0 || nameGroupIds.size === 0) return null;
    return { docGroupIds, nameGroupIds, serialGroupIds };
};

const isDocumentSearchModeActive = (
    row: Record<string, unknown>,
    deps: PostmanDependencyMeta[],
    docGroupIds: Set<string>
): boolean => {
    for (const d of deps) {
        const g = normalizeDependencyGroup(d);
        if (g === null || !docGroupIds.has(g)) continue;
        if (d.field !== 'documentType' && d.field !== 'documentNumber') continue;
        if (!isEffectivelyEmptyForMode(getRowCellRaw(row, d.field))) return true;
    }
    return false;
};

const isFullNameModeActive = (
    row: Record<string, unknown>,
    deps: PostmanDependencyMeta[],
    nameGroupIds: Set<string>
): boolean => {
    for (const d of deps) {
        const g = normalizeDependencyGroup(d);
        if (g === null || !nameGroupIds.has(g)) continue;
        if (!NAME_MODE_TRIGGER_FIELDS.has(d.field)) continue;
        if (!isEffectivelyEmptyForMode(getRowCellRaw(row, d.field))) return true;
    }
    return false;
};

const isSerialSearchModeActive = (
    row: Record<string, unknown>,
    deps: PostmanDependencyMeta[],
    serialGroupIds: Set<string>
): boolean => {
    if (serialGroupIds.size === 0) return false;
    for (const d of deps) {
        const g = normalizeDependencyGroup(d);
        if (g === null || !serialGroupIds.has(g)) continue;
        if (d.field !== SERIAL_FIELD) continue;
        if (!isEffectivelyEmptyForMode(getRowCellRaw(row, d.field))) return true;
    }
    return false;
};

export const requiredWhenPredicateMatches = (
    row: Record<string, unknown>,
    when: { field?: string; in?: string[] }
): boolean => {
    if (!when?.field || !when.in?.length) return false;
    const v = getRowCellRaw(row, when.field);
    if (isEffectivelyEmptyForMode(v)) return false;
    const norm = String(v).trim().toLowerCase();
    return when.in.some((x) => String(x).trim().toLowerCase() === norm);
};

const allXorGroupDependencyFieldsEmpty = (
    row: Record<string, unknown>,
    deps: PostmanDependencyMeta[],
    xorMeta: PostmanXorGroupMetadata
): boolean => {
    for (const d of deps) {
        const g = normalizeDependencyGroup(d);
        if (g === null) continue;
        if (
            !xorMeta.docGroupIds.has(g) &&
            !xorMeta.nameGroupIds.has(g) &&
            !xorMeta.serialGroupIds.has(g)
        ) {
            continue;
        }
        if (!isEffectivelyEmptyForMode(getRowCellRaw(row, d.field))) return false;
    }
    return true;
};

const appendSharedSexoRequiredIfNeeded = (
    row: Record<string, unknown>,
    deps: PostmanDependencyMeta[],
    stepLabel: string,
    issues: PostmanValidationIssue[]
): void => {
    const hasSexoDep = deps.some((d) => d.field === SEXO_FIELD);
    if (!hasSexoDep) return;
    if (!isEffectivelyEmptyForMode(getRowCellRaw(row, SEXO_FIELD))) return;
    issues.push({
        field: SEXO_FIELD,
        translationKey: FIELD_REQUIRED_TRANSLATION_KEY,
        translationParams: { field: SEXO_FIELD, step: stepLabel },
    });
};

const appendNameModeRequiredFields = (
    row: Record<string, unknown>,
    deps: PostmanDependencyMeta[],
    nameGroupIds: Set<string>,
    stepLabel: string,
    issues: PostmanValidationIssue[]
): void => {
    const nameFields = new Set(
        deps
            .filter((d) => {
                const g = normalizeDependencyGroup(d);
                return g !== null && nameGroupIds.has(g);
            })
            .map((d) => d.field)
    );

    for (const field of NAME_MODE_REQUIRED_FIELDS) {
        if (!nameFields.has(field)) continue;
        if (!isEffectivelyEmptyForMode(getRowCellRaw(row, field))) continue;
        issues.push({
            field,
            translationKey: FIELD_REQUIRED_TRANSLATION_KEY,
            translationParams: { field, step: stepLabel },
        });
    }
};

const appendLeakIssuesForGroups = (
    row: Record<string, unknown>,
    deps: PostmanDependencyMeta[],
    leakGroupIds: Set<string>,
    translationKey: string,
    stepLabel: string,
    issues: PostmanValidationIssue[]
): void => {
    for (const d of deps) {
        const g = normalizeDependencyGroup(d);
        if (g === null || !leakGroupIds.has(g)) continue;
        if (!isEffectivelyEmptyForMode(getRowCellRaw(row, d.field))) {
            issues.push({
                field: d.field,
                translationKey,
                translationParams: { step: stepLabel, field: d.field },
            });
        }
    }
};

const isCalendarDdMmYyyy = (value: string): boolean => {
    const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
    if (!m) return false;
    const d = parseInt(m[1], 10);
    const mo = parseInt(m[2], 10);
    const y = parseInt(m[3], 10);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return false;
    const dt = new Date(y, mo - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d;
};

const valueMatchesDependencyDateFormat = (raw: unknown, format: string): boolean => {
    const s = String(raw ?? '').trim();
    if (!s) return true;
    const norm = format.replace(/\s+/g, '').toLowerCase();
    if (norm === 'dd/mm/yyyy') {
        return isCalendarDdMmYyyy(s);
    }
    if (norm === 'yyyy-mm-dd') {
        return parsePostmanWireDate(s, format) !== null;
    }
    return true;
};

const appendDocumentTypeNumberPairErrorsForDeps = (
    row: Record<string, unknown>,
    deps: PostmanDependencyMeta[],
    docGroupIds: Set<string> | null,
    issues: PostmanValidationIssue[],
    stepLabel: string
): void => {
    const inDocGroup = (d: PostmanDependencyMeta) => {
        const g = normalizeDependencyGroup(d);
        if (docGroupIds) {
            return g !== null && docGroupIds.has(g);
        }
        return true;
    };

    const hasType = deps.some((d) => d.field === 'documentType' && inDocGroup(d));
    const hasNum = deps.some((d) => d.field === 'documentNumber' && inDocGroup(d));
    if (!hasType || !hasNum) return;

    const numKey = findColumnKey(row, DOCUMENT_NUMBER_FIELD);
    const typeKey = findColumnKey(row, DOCUMENT_TYPE_FIELD);
    const numRaw = numKey ? row[numKey] : undefined;
    const typeRaw = typeKey ? row[typeKey] : undefined;
    const numEmpty = isEffectivelyEmptyForMode(numRaw);
    const typeEmpty = isEffectivelyEmptyForMode(typeRaw);

    if (numEmpty === typeEmpty) return;

    const hasPairIssueFor = (field: string) =>
        issues.some(
            (iss) =>
                iss.field === field &&
                (iss.translationKey === 'createBatch.pairDocumentTypeRequiredWhenNumber' ||
                    iss.translationKey === 'createBatch.pairDocumentNumberRequiredWhenType')
        );

    const counterpartIsRequired = (field: string): boolean => {
        const dep = deps.find((item) => item.field === field && inDocGroup(item));
        if (!dep) return false;
        if (dep.required) return true;
        return normalizeDependencyGroup(dep) !== null;
    };

    if (!numEmpty && typeEmpty && counterpartIsRequired(DOCUMENT_TYPE_FIELD)) {
        if (!hasPairIssueFor(DOCUMENT_TYPE_FIELD)) {
            issues.push({
                field: DOCUMENT_TYPE_FIELD,
                translationKey: 'createBatch.pairDocumentTypeRequiredWhenNumber',
                translationParams: { step: stepLabel },
            });
        }
    } else if (numEmpty && !typeEmpty && counterpartIsRequired(DOCUMENT_NUMBER_FIELD)) {
        if (!hasPairIssueFor(DOCUMENT_NUMBER_FIELD)) {
            issues.push({
                field: DOCUMENT_NUMBER_FIELD,
                translationKey: 'createBatch.pairDocumentNumberRequiredWhenType',
                translationParams: { step: stepLabel },
            });
        }
    }
};

const appendEnumIssueIfAny = (
    d: PostmanDependencyMeta,
    raw: unknown,
    issues: PostmanValidationIssue[]
): void => {
    const enums = d.enum;
    if (!enums || !Array.isArray(enums) || enums.length === 0) return;
    if (isEmptyValue(raw)) return;

    if (d.field === SEXO_FIELD) {
        if (!isPostmanSexoEnumMatch(raw, enums.map(String))) {
            issues.push({
                field: d.field,
                translationKey: 'postman.requestEditor.validation.invalidEnum',
                translationParams: {
                    field: d.field,
                    value: String(raw),
                    expected: enums.join(', '),
                },
            });
        }
        return;
    }

    const normalizedValue = String(raw).trim().toLowerCase();
    const validValues = enums.map((v) => String(v).toLowerCase());

    if (!validValues.includes(normalizedValue)) {
        issues.push({
            field: d.field,
            translationKey: 'postman.requestEditor.validation.invalidEnum',
            translationParams: {
                field: d.field,
                value: String(raw),
                expected: enums.join(', '),
            },
        });
    }
};

const FUTURE_DATE_NOT_ALLOWED_KEY = 'postman.requestEditor.validation.futureDateNotAllowed';

const appendDateFormatIssueIfAny = (
    d: Pick<PostmanDependencyMeta, 'field' | 'dateFormat' | 'allowFutureDate' | 'maxDate'>,
    raw: unknown,
    issues: PostmanValidationIssue[]
): void => {
    if (!d.dateFormat || isEmptyValue(raw)) return;
    if (!valueMatchesDependencyDateFormat(raw, d.dateFormat)) {
        issues.push({
            field: d.field,
            translationKey: 'createBatch.invalidDateFormat',
            translationParams: { field: d.field, format: d.dateFormat },
        });
        return;
    }
    if (
        isPostmanFutureDateRestricted({
            field: d.field,
            allowFutureDate: d.allowFutureDate,
            maxDate: d.maxDate,
        }) &&
        isPostmanWireDateInFuture(raw, d.dateFormat)
    ) {
        issues.push({
            field: d.field,
            translationKey: FUTURE_DATE_NOT_ALLOWED_KEY,
            translationParams: { field: d.field },
        });
    }
};

/**
 * When document type/number pair rules already emit a specific issue, drop generic `fieldRequired`
 * for the same field to avoid duplicate bullets (e.g. Contraloría documentNumber).
 */
const dedupeFieldRequiredWhenDocumentPairIssue = (
    issues: PostmanValidationIssue[]
): PostmanValidationIssue[] => {
    const pairFields = new Set<string>();
    for (const i of issues) {
        if (
            i.translationKey === PAIR_NUMBER_WHEN_TYPE_KEY ||
            i.translationKey === PAIR_TYPE_WHEN_NUMBER_KEY
        ) {
            if (i.field) {
                pairFields.add(i.field);
            }
        }
    }
    if (pairFields.size === 0) {
        return issues;
    }
    return issues.filter(
        (i) =>
            !(
                i.translationKey === FIELD_REQUIRED_TRANSLATION_KEY &&
                i.field &&
                pairFields.has(i.field)
            )
    );
};

const appendLegacyDependencyIssues = (
    row: Record<string, unknown>,
    deps: PostmanDependencyMeta[],
    stepLabel: string,
    issues: PostmanValidationIssue[]
): void => {
    for (const d of deps) {
        const raw = getRowCellRaw(row, d.field);
        if (d.required && isEmptyValue(raw)) {
            issues.push({
                field: d.field,
                translationKey: 'postman.requestEditor.validation.fieldRequired',
                translationParams: { field: d.field, step: stepLabel },
            });
        }
        appendEnumIssueIfAny(d, raw, issues);
        appendDateFormatIssueIfAny(d, raw, issues);
    }

    const hasType = deps.some((d) => d.field === 'documentType');
    const hasNum = deps.some((d) => d.field === 'documentNumber');
    if (hasType && hasNum) {
        appendDocumentTypeNumberPairErrorsForDeps(row, deps, null, issues, stepLabel);
    }
};

const appendGroupedDependencyIssues = (
    row: Record<string, unknown>,
    deps: PostmanDependencyMeta[],
    stepLabel: string,
    issues: PostmanValidationIssue[],
    options?: { lenientEmptyXor?: boolean }
): void => {
    const xorMeta = getPostmanXorGroupMetadata(deps);
    if (!xorMeta) {
        appendLegacyDependencyIssues(row, deps, stepLabel, issues);
        return;
    }

    const { docGroupIds, nameGroupIds, serialGroupIds } = xorMeta;
    const mode1Active = isDocumentSearchModeActive(row, deps, docGroupIds);
    const mode2Active = isFullNameModeActive(row, deps, nameGroupIds);
    const mode3Active = isSerialSearchModeActive(row, deps, serialGroupIds);
    const activeModeCount =
        Number(mode1Active) + Number(mode2Active) + Number(mode3Active);

    if (activeModeCount > 1) {
        issues.push({
            field: mode2Active ? 'fullName' : mode3Active ? SERIAL_FIELD : DOCUMENT_NUMBER_FIELD,
            translationKey: 'createBatch.validationXorBothModes',
            translationParams: { step: stepLabel },
        });
        return;
    }

    if (activeModeCount === 0) {
        const skipNeither =
            options?.lenientEmptyXor && allXorGroupDependencyFieldsEmpty(row, deps, xorMeta);
        if (!skipNeither) {
            issues.push({
                field: 'fullName',
                translationKey: 'createBatch.validationXorNeitherMode',
                translationParams: { step: stepLabel },
            });
            return;
        }
    }

    if (mode2Active) {
        appendLeakIssuesForGroups(
            row,
            deps,
            new Set([...docGroupIds, ...serialGroupIds]),
            'createBatch.validationLeakDocumentWhenFullName',
            stepLabel,
            issues
        );
        appendNameModeRequiredFields(row, deps, nameGroupIds, stepLabel, issues);
        appendSharedSexoRequiredIfNeeded(row, deps, stepLabel, issues);
    }

    if (mode1Active) {
        appendLeakIssuesForGroups(
            row,
            deps,
            new Set([...nameGroupIds, ...serialGroupIds]),
            'createBatch.validationLeakFullNameWhenDocument',
            stepLabel,
            issues
        );

        appendDocumentTypeNumberPairErrorsForDeps(row, deps, docGroupIds, issues, stepLabel);

        for (const d of deps) {
            const g = normalizeDependencyGroup(d);
            if (g === null || !docGroupIds.has(g)) continue;
            if (!d.requiredWhen) continue;
            if (!requiredWhenPredicateMatches(row, d.requiredWhen)) continue;
            if (isEffectivelyEmptyForMode(getRowCellRaw(row, d.field))) {
                const when = d.requiredWhen;
                issues.push({
                    field: d.field,
                    translationKey: 'createBatch.validationConditionalRequired',
                    translationParams: {
                        step: stepLabel,
                        field: d.field,
                        whenField: when.field,
                        values: (when.in || []).join(', '),
                    },
                });
            }
        }
        appendSharedSexoRequiredIfNeeded(row, deps, stepLabel, issues);
    }

    if (mode3Active) {
        appendLeakIssuesForGroups(
            row,
            deps,
            new Set([...docGroupIds, ...nameGroupIds]),
            'createBatch.validationLeakDocumentWhenFullName',
            stepLabel,
            issues
        );
        if (isEffectivelyEmptyForMode(getRowCellRaw(row, SERIAL_FIELD))) {
            issues.push({
                field: SERIAL_FIELD,
                translationKey: FIELD_REQUIRED_TRANSLATION_KEY,
                translationParams: { field: SERIAL_FIELD, step: stepLabel },
            });
        }
    }

    for (const d of deps) {
        const g = normalizeDependencyGroup(d);
        const isGrouped = g !== null;
        let applies = true;
        if (isGrouped) {
            const gid = g as string;
            applies =
                (mode1Active && docGroupIds.has(gid)) ||
                (mode2Active && nameGroupIds.has(gid)) ||
                (mode3Active && serialGroupIds.has(gid));
        } else {
            // Shared ungrouped fields (e.g. sexo): validate enum/date when filled.
            applies = true;
        }
        if (!applies) continue;

        const raw = getRowCellRaw(row, d.field);
        if (d.required && isEmptyValue(raw) && isGrouped) {
            issues.push({
                field: d.field,
                translationKey: 'postman.requestEditor.validation.fieldRequired',
                translationParams: { field: d.field, step: stepLabel },
            });
        }
        appendEnumIssueIfAny(d, raw, issues);
        appendDateFormatIssueIfAny(d, raw, issues);
    }
};

export const buildGetInputRecord = (endpoint: ApiEndpoint): Record<string, unknown> => {
    const row: Record<string, unknown> = {};
    if (endpoint.method === 'GET' && endpoint.params?.length) {
        for (const p of endpoint.params) {
            if (!isClientVisibleBatchDependencyField(p.key)) continue;
            row[p.key] = p.value;
        }
    }
    return row;
};

export const buildPostBodyInputRecord = (body: unknown): Record<string, unknown> => {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return {};
    }
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(body as Record<string, unknown>)) {
        out[k] = v;
    }
    return out;
};

const pathParamIssues = (endpoint: ApiEndpoint): PostmanValidationIssue[] => {
    const pathKeys = getPostmanPathParamKeysForEndpoint(endpoint);
    if (!pathKeys?.length) return [];
    const issues: PostmanValidationIssue[] = [];
    for (const key of pathKeys) {
        const v = endpoint.params?.find((p) => p.key === key)?.value;
        if (!String(v ?? '').trim()) {
            issues.push({
                field: key,
                translationKey: 'postman.requestEditor.validation.pathSegmentRequired',
                translationParams: { segment: key },
            });
        }
    }
    return issues;
};

const legacyParamIssues = (endpoint: ApiEndpoint, stepLabel: string): PostmanValidationIssue[] => {
    const issues: PostmanValidationIssue[] = [];
    for (const p of endpoint.params ?? []) {
        if (!isClientVisibleBatchDependencyField(p.key)) continue;
        if (p.required && !String(p.value ?? '').trim()) {
            issues.push({
                field: p.key,
                translationKey: 'postman.requestEditor.validation.fieldRequired',
                translationParams: { field: p.key, step: stepLabel },
            });
        }
        const raw = p.value;
        if (p.enum?.length && !isEmptyValue(raw)) {
            if (p.key === SEXO_FIELD) {
                if (!isPostmanSexoEnumMatch(raw, p.enum.map(String))) {
                    issues.push({
                        field: p.key,
                        translationKey: 'postman.requestEditor.validation.invalidEnum',
                        translationParams: {
                            field: p.key,
                            value: String(raw),
                            expected: p.enum.join(', '),
                        },
                    });
                }
            } else {
                const normalizedValue = String(raw).trim().toLowerCase();
                const validValues = p.enum.map((v) => String(v).toLowerCase());
                if (!validValues.includes(normalizedValue)) {
                    issues.push({
                        field: p.key,
                        translationKey: 'postman.requestEditor.validation.invalidEnum',
                        translationParams: {
                            field: p.key,
                            value: String(raw),
                            expected: p.enum.join(', '),
                        },
                    });
                }
            }
        }
        appendDateFormatIssueIfAny(
            {
                field: p.key,
                dateFormat: p.dateFormat,
                allowFutureDate: p.allowFutureDate,
                maxDate: p.maxDate,
            },
            raw,
            issues
        );
    }
    return issues;
};

export interface PostmanRequestValidationOptions {
    lenientEmptyXor?: boolean;
}

/**
 * Validates grouped / conditional / date rules (Smart Batch parity) plus path and legacy required params.
 * For POST, pass the same JSON string as the body editor (invalid JSON yields a blocking issue).
 */
export const getPostmanRequestValidationIssues = (
    endpoint: ApiEndpoint | null | undefined,
    postBodyJsonDraft: string | null | undefined,
    options?: PostmanRequestValidationOptions
): PostmanValidationIssue[] => {
    if (!endpoint) {
        return [];
    }

    const stepLabel = endpoint.layoutDisplayName?.trim() || endpoint.label || endpoint.code || 'API';

    const issues: PostmanValidationIssue[] = [...pathParamIssues(endpoint)];

    let input: Record<string, unknown>;

    if (endpoint.method === 'GET' || endpoint.method === 'DELETE') {
        input = buildGetInputRecord(endpoint);
    } else {
        const draft = postBodyJsonDraft?.trim() ?? '';
        if (draft === '') {
            input = {};
        } else {
            try {
                const parsed = JSON.parse(draft) as unknown;
                input = buildPostBodyInputRecord(parsed);
            } catch {
                return [
                    ...issues,
                    {
                        translationKey: 'postman.requestEditor.validation.invalidJsonBody',
                    },
                ];
            }
        }
    }

    const rawDeps = endpoint.dependencies ?? [];
    const deps = rawDeps.filter(
        (d) => d && typeof d.field === 'string' && isClientVisibleBatchDependencyField(d.field)
    );

    if (isMexicoLicenseTripleInputEndpoint(endpoint.code)) {
        issues.push(...getMexicoLicenseTripleValidationIssues(endpoint, stepLabel));
        for (const p of endpoint.params ?? []) {
            if (!isClientVisibleBatchDependencyField(p.key)) continue;
            if (p.key === 'documentType') continue;
            if (
                p.key !== 'documentNumber' &&
                p.key !== 'firstName' &&
                p.key !== 'lastName' &&
                p.required &&
                !String(p.value ?? '').trim()
            ) {
                issues.push({
                    field: p.key,
                    translationKey: 'postman.requestEditor.validation.fieldRequired',
                    translationParams: { field: p.key, step: stepLabel },
                });
            }
        }
    } else if (deps.length) {
        appendGroupedDependencyIssues(input, deps, stepLabel, issues, options);
    } else {
        issues.push(...legacyParamIssues(endpoint, stepLabel));
    }

    return dedupeFieldRequiredWhenDocumentPairIssue(issues);
};

export const isPostmanRequestValid = (
    endpoint: ApiEndpoint | null | undefined,
    postBodyJsonDraft: string | null | undefined
): boolean => getPostmanRequestValidationIssues(endpoint, postBodyJsonDraft).length === 0;

/**
 * Returns whether a request param is required unconditionally, conditionally (`requiredWhen`),
 * or within a specific XOR Option card (`'name' | 'document' | 'serial'`).
 */
export const isParamRequiredInPostmanUi = (
    endpoint: ApiEndpoint | null | undefined,
    param: {
        key?: string;
        field?: string;
        required?: boolean;
        requiredWhen?: { in?: string[] };
    },
    optionMode?: PostmanXorOptionMode | null
): boolean => {
    if (param.requiredWhen?.in?.length || param.required) {
        return true;
    }
    if (!optionMode || !endpoint) {
        return false;
    }

    const key = String(param.key ?? param.field ?? '').trim();
    if (!key) {
        return false;
    }

    const deps = (endpoint.dependencies ?? []).filter(
        (d) => d && typeof d.field === 'string' && isClientVisibleBatchDependencyField(d.field)
    );
    const dep = deps.find((d) => d.field === key);
    if (dep?.required || dep?.requiredWhen?.in?.length) {
        return true;
    }

    const hasSexoDep = deps.some((d) => d.field === SEXO_FIELD);
    if (optionMode === 'name') {
        return NAME_MODE_REQUIRED_FIELD_SET.has(key) || (key === SEXO_FIELD && hasSexoDep);
    }

    if (optionMode === 'document') {
        if (key === DOCUMENT_NUMBER_FIELD) return true;
        if (key === SEXO_FIELD && hasSexoDep) return true;
        if (key === DOCUMENT_TYPE_FIELD) {
            const xorMeta = getPostmanXorGroupMetadata(deps);
            return deps.some((d) => {
                if (d.field !== DOCUMENT_TYPE_FIELD) return false;
                if (!xorMeta) return true;
                const gid = normalizeDependencyGroup(d);
                return gid !== null && xorMeta.docGroupIds.has(gid);
            });
        }
        return false;
    }

    if (optionMode === 'serial') {
        return key === SERIAL_FIELD;
    }

    return false;
};

/**
 * Lists parameter keys required when filling the specified XOR Option card.
 */
export const getRequiredFieldKeysForXorOption = (
    endpoint: ApiEndpoint | null | undefined,
    rows: readonly PostmanParamRowRef[],
    optionMode: PostmanXorOptionMode
): string[] =>
    rows
        .filter((row) => isParamRequiredInPostmanUi(endpoint, row.param, optionMode))
        .map((row) => row.param.key.trim())
        .filter(Boolean);

export type { PostmanParamRowRef, PostmanXorParamLayout } from './postman.types';

const DOCUMENT_FIELD_ORDER = [
    'documentType',
    'documentNumber',
    'sexo',
    'dateOfBirth',
    'expirationDate',
];
const NAME_FIELD_ORDER = [
    'fullName',
    'name',
    'personType',
    'primerNombre',
    'segundoNombre',
    'primerApellido',
    'segundoApellido',
    'sexo',
    'fecha',
    'firstName',
    'lastName',
];

/**
 * Shared ungrouped fields that must appear in both name and document XOR cards (same param value).
 * Kept out of exclusive dependencyGroups so serial mode does not treat them as leaks.
 */
const isSharedXorNameAndDocumentField = (field: string): boolean => field === SEXO_FIELD;

/**
 * Partitions GET query param rows into Smart Batch–style XOR groups when dependency metadata has
 * distinct name vs document groups (and optional serial group).
 * Rows already on the endpoint stay visible, including a blank row or a key the user typed
 * themselves. Internal fields such as `force` are omitted when the catalog list is built.
 */
export const getPostmanXorParamLayout = (
    endpoint: ApiEndpoint | null | undefined
): PostmanXorParamLayout => {
    if (isMexicoLicenseTripleInputEndpoint(endpoint?.code)) {
        return getMexicoLicenseTripleParamLayout(endpoint);
    }

    const allRows: PostmanParamRowRef[] = (endpoint?.params ?? []).map((param, index) => ({
        index,
        param,
    }));

    const rawDeps = endpoint?.dependencies ?? [];
    const deps = rawDeps.filter(
        (d) => d && typeof d.field === 'string' && isClientVisibleBatchDependencyField(d.field)
    );
    const xor = getPostmanXorGroupMetadata(deps);
    if (!xor) {
        return { kind: 'flat', allRows };
    }

    const fieldToGroup = new Map<string, string>();
    for (const d of deps) {
        const g = normalizeDependencyGroup(d);
        if (g) fieldToGroup.set(d.field, g);
    }

    const nameRows: PostmanParamRowRef[] = [];
    const documentRows: PostmanParamRowRef[] = [];
    const serialRows: PostmanParamRowRef[] = [];
    const otherRows: PostmanParamRowRef[] = [];
    const sharedNameDocRows: PostmanParamRowRef[] = [];

    for (const item of allRows) {
        const g = fieldToGroup.get(item.param.key);
        if (g && xor.nameGroupIds.has(g)) {
            nameRows.push(item);
        } else if (g && xor.docGroupIds.has(g)) {
            documentRows.push(item);
        } else if (g && xor.serialGroupIds.has(g)) {
            serialRows.push(item);
        } else if (isSharedXorNameAndDocumentField(item.param.key)) {
            sharedNameDocRows.push(item);
        } else {
            otherRows.push(item);
        }
    }

    if (nameRows.length === 0 && documentRows.length === 0) {
        return { kind: 'flat', allRows };
    }

    for (const shared of sharedNameDocRows) {
        nameRows.push(shared);
        documentRows.push(shared);
    }

    const docOrder = (key: string) => {
        const i = DOCUMENT_FIELD_ORDER.indexOf(key);
        return i === -1 ? 1000 : i;
    };
    const nameOrder = (key: string) => {
        const i = NAME_FIELD_ORDER.indexOf(key);
        return i === -1 ? 1000 : i;
    };
    documentRows.sort(
        (a, b) =>
            docOrder(a.param.key) - docOrder(b.param.key) ||
            a.param.key.localeCompare(b.param.key)
    );
    nameRows.sort(
        (a, b) =>
            nameOrder(a.param.key) - nameOrder(b.param.key) ||
            a.param.key.localeCompare(b.param.key)
    );
    serialRows.sort((a, b) => a.param.key.localeCompare(b.param.key));
    otherRows.sort((a, b) => a.index - b.index);

    return { kind: 'xor', nameRows, documentRows, serialRows, otherRows };
};

/**
 * Rows to show in XOR Option B: always type + number; date fields only when documentType matches requiredWhen or non-conditional fields after a type is chosen.
 */
export const filterVisibleXorDocumentRows = (
    endpoint: ApiEndpoint | null | undefined,
    documentRows: PostmanParamRowRef[]
): PostmanParamRowRef[] => {
    if (!endpoint?.params?.length) return documentRows;
    const input = buildGetInputRecord(endpoint);
    const rawDeps = endpoint.dependencies ?? [];
    const deps = rawDeps.filter(
        (d) => d && typeof d.field === 'string' && isClientVisibleBatchDependencyField(d.field)
    );

    return documentRows.filter((item) => {
        const key = item.param.key;
        if (
            key === DOCUMENT_TYPE_FIELD ||
            key === DOCUMENT_NUMBER_FIELD ||
            isSharedXorNameAndDocumentField(key)
        ) {
            return true;
        }
        const meta = deps.find((d) => d.field === key);
        if (!meta) return true;
        if (meta.requiredWhen?.in?.length) {
            return requiredWhenPredicateMatches(input, meta.requiredWhen);
        }
        return !isEffectivelyEmptyForMode(getRowCellRaw(input, DOCUMENT_TYPE_FIELD));
    });
};

/** Guidance banner variant for dependency metadata on an endpoint. */
export type PostmanDependencyGuidanceKind = 'xor' | 'mexicoLicenseTriple' | 'documentFields' | null;

/**
 * Returns which guidance copy to show, or null when no banner is needed.
 * XOR endpoints (name vs document) use different copy than document-only endpoints (e.g. Guatemala).
 */
export const getPostmanDependencyGuidanceKind = (
    endpoint: ApiEndpoint | null | undefined
): PostmanDependencyGuidanceKind => {
    if (isMexicoLicenseTripleInputEndpoint(endpoint?.code)) {
        return 'mexicoLicenseTriple';
    }
    if (!endpoint?.dependencies?.length) return null;
    const deps = endpoint.dependencies.filter(
        (d) => d && typeof d.field === 'string' && isClientVisibleBatchDependencyField(d.field)
    );
    if (getPostmanXorGroupMetadata(deps)) return 'xor';
    const needsDocumentGuidance = deps.some(
        (d) => (d.requiredWhen?.in?.length ?? 0) > 0 || !!d.dateFormat
    );
    if (needsDocumentGuidance) return 'documentFields';
    return null;
};

/** True when the editor should show grouped-request guidance (XOR modes, conditional dates, etc.). */
export const endpointShowsGroupedRequestGuidance = (
    endpoint: ApiEndpoint | null | undefined
): boolean => getPostmanDependencyGuidanceKind(endpoint) != null;

/**
 * Required standalone parameters (marked with `*`) must not expose a destructive delete icon,
 * while optional/custom rows and XOR/Mexico-license clearable rows remain removable/clearable.
 */
export const canDeletePostmanParamRow = (
    isRequired: boolean,
    xOrOptionRow?: boolean,
    mexicoLicenseMode?: string | null
): boolean => {
    if (!isRequired) return true;
    if (xOrOptionRow) return true;
    if (mexicoLicenseMode && mexicoLicenseMode !== 'none') return true;
    return false;
};
