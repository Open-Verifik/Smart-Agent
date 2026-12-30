import {
    canonicalChainField,
    collectCanonicalScalarValues,
} from './endpoint-chain.util';
import { withCurrentOwners } from './current-owner.util';

/**
 * Step params for the in-tab Sync runner. Mirrors FeatureRunner precedence:
 * dependency default → input name → parameterDefaults → inputFieldMapping
 * → identifiers found in previous step payloads.
 */

const TEMPLATE = /^\{\{\s*([^}]+?)\s*\}\}$/;

const isEmpty = (value: unknown): boolean =>
    value === null || value === undefined || (typeof value === 'string' && value.trim() === '');

const normalizeMapping = (mapping: unknown): Record<string, string> => {
    if (!mapping) return {};
    if (mapping instanceof Map) return Object.fromEntries(mapping.entries());
    if (typeof mapping === 'object') return { ...(mapping as Record<string, string>) };
    return {};
};

const formatDmyDate = (value: unknown): string => {
    if (value instanceof Date && !Number.isNaN(value.getTime())) {
        const dd = String(value.getUTCDate()).padStart(2, '0');
        const mm = String(value.getUTCMonth() + 1).padStart(2, '0');
        return `${dd}/${mm}/${value.getUTCFullYear()}`;
    }
    const text = String(value ?? '').trim();
    const dmy = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (dmy) return `${dmy[1].padStart(2, '0')}/${dmy[2].padStart(2, '0')}/${dmy[3]}`;
    const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (iso) return `${iso[3]}/${iso[2]}/${iso[1]}`;
    return text;
};

const deriveLeafField = (obj: Record<string, unknown>, segment: string): unknown => {
    if (segment === 'firstSurname') {
        const direct = obj['primerApellido'] ?? obj['firstLastName'];
        if (!isEmpty(direct)) return String(direct).trim().split(/\s+/)[0];
        if (!isEmpty(obj['lastName'])) return String(obj['lastName']).trim().split(/\s+/)[0];
        return undefined;
    }
    if (segment === 'date') {
        const raw = obj['expeditionDate'] ?? obj['fechaExpedicion'] ?? obj['issueDate'];
        if (!isEmpty(raw)) return formatDmyDate(raw);
        return undefined;
    }
    if (segment === 'fullName') {
        const combined = [obj['firstName'], obj['lastName']]
            .filter((part) => !isEmpty(part))
            .join(' ')
            .trim();
        return combined || undefined;
    }
    return undefined;
};

const getSinglePath = (source: unknown, path: string): unknown => {
    if (!path || source == null) return undefined;
    const segments = String(path)
        .trim()
        .replace(/\[(\d+)\]/g, '.$1')
        .split('.')
        .filter(Boolean);
    let current: unknown = source;
    for (let i = 0; i < segments.length; i += 1) {
        const segment = segments[i];
        if (current == null || typeof current !== 'object') return undefined;
        if (Array.isArray(current)) {
            current = current[Number(segment)];
            continue;
        }
        const record = current as Record<string, unknown>;
        let next = record[segment];
        if (isEmpty(next) && i === segments.length - 1) {
            const derived = deriveLeafField(record, segment);
            if (!isEmpty(derived)) next = derived;
        }
        if (isEmpty(next) && record['data'] && typeof record['data'] === 'object' && !Array.isArray(record['data'])) {
            const unwrapped = getSinglePath(record['data'], segments.slice(i).join('.'));
            if (!isEmpty(unwrapped)) return unwrapped;
        }
        current = next;
    }
    return current;
};

const getByPath = (source: unknown, path: string): unknown => {
    if (!path || source == null) return undefined;
    const expr = String(path);
    if (!expr.includes('||')) return getSinglePath(source, expr);
    for (const branch of expr.split('||')) {
        const candidate = getSinglePath(source, branch);
        if (!isEmpty(candidate)) return candidate;
    }
    return undefined;
};

const resolveTemplate = (value: unknown, context: Record<string, unknown>): unknown => {
    if (typeof value !== 'string') return value;
    const exact = value.match(TEMPLATE);
    if (!exact) return value;
    const direct = getByPath(context, exact[1]);
    if (!isEmpty(direct)) return direct;
    for (const branch of exact[1].split('||')) {
        const segments = branch.trim().split('.').filter(Boolean);
        const leaf = segments.pop() ?? '';
        const parent = getSinglePath(context, segments.join('.'));
        const alias = collectCanonicalScalarValues(parent)[canonicalChainField(leaf)];
        if (!isEmpty(alias)) return alias;
    }
    return direct;
};

const groupOf = (dependency: { dependencyGroup?: string }): string => (dependency.dependencyGroup ?? '').trim();

export const resolveStepParams = (options: {
    step: { parameterDefaults?: Record<string, unknown>; inputFieldMapping?: unknown; queryMode?: string };
    dependencies?: { field?: string; default?: unknown; dependencyGroup?: string }[];
    inputData?: Record<string, unknown>;
    results?: Record<string, unknown>;
}): Record<string, unknown> => {
    const inputData = options.inputData || {};
    const results = withCurrentOwners(options.results || {});
    const context = { input: inputData, inputData, results, steps: results };
    const params: Record<string, unknown> = {};
    const declared = (options.dependencies || []).filter((dependency) => dependency.field);
    const mode = typeof options.step.queryMode === 'string' ? options.step.queryMode.trim() : '';
    const locked = Boolean(mode) && declared.some((dependency) => groupOf(dependency) === mode);
    const dependencies = locked
        ? declared.filter((dependency) => {
              const group = groupOf(dependency);
              return !group || group === mode;
          })
        : declared;

    for (const dependency of dependencies) {
        if (!dependency.field || dependency.default == null) continue;
        params[dependency.field] = dependency.default;
    }

    for (const dependency of dependencies) {
        if (!dependency.field) continue;
        const raw = getByPath(inputData, dependency.field);
        if (!isEmpty(raw)) params[dependency.field] = raw;
    }

    for (const [key, value] of Object.entries(options.step.parameterDefaults || {})) {
        const resolved = resolveTemplate(value, context);
        if (!isEmpty(resolved)) params[key] = resolved;
    }

    for (const [inputColumn, apiParam] of Object.entries(normalizeMapping(options.step.inputFieldMapping))) {
        if (!apiParam) continue;
        const raw = TEMPLATE.test(inputColumn)
            ? resolveTemplate(inputColumn, context)
            : getByPath(inputData, inputColumn);
        if (!isEmpty(raw)) params[apiParam] = raw;
    }

    const fromPrior = {
        ...collectCanonicalScalarValues(results),
        ...collectCanonicalScalarValues(inputData),
    };
    for (const dependency of dependencies) {
        if (!dependency.field || !isEmpty(params[dependency.field])) continue;
        const raw = fromPrior[canonicalChainField(dependency.field)];
        if (!isEmpty(raw)) params[dependency.field] = raw;
    }
    for (const key of Object.keys(params)) {
        if (!isEmpty(params[key])) continue;
        const raw = fromPrior[canonicalChainField(key)];
        if (!isEmpty(raw)) params[key] = raw;
    }

    if (locked) {
        for (const dependency of declared) {
            if (groupOf(dependency) && groupOf(dependency) !== mode && dependency.field) delete params[dependency.field];
        }
    }

    for (const key of Object.keys(params)) {
        if (isEmpty(params[key])) delete params[key];
        else if (typeof params[key] === 'string') params[key] = (params[key] as string).trim();
    }

    return params;
};
