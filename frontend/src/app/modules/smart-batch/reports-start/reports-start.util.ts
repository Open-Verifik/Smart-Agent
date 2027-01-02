import { refusalKind } from 'app/core/account/refusal-kind';
import {
    autoChainSimpleFlow,
    buildSimplePackCatalog,
    curatedPackCodes,
    sumEstimatedUsd,
    type SimpleTierId,
} from '../visita-guide/simple-endpoint-packs.util';
import type { FlowGraph } from '../endpoint-flow-graph.util';
import { featureGroup, isSmartBatchCatalogFeature } from '../feature-group.util';
import { filterFeaturesForCountries, isWorldCountry } from '../smart-batch-country.util';
import type { AppFeature, BatchConfiguration, SmartBatch } from '../smart-batch.service';
import type { SmartReportTemplate } from '../smart-report.service';
import { guideInputFields } from '../visita-guide/visita-guide-state.service';
import {
    countriesFromEndpointFeatures,
    countryNameForIso,
    type GuideCountryOption,
    type GuideEntity,
    type GuideInputField,
} from '../visita-guide/visita-guide.catalog';
import { CORRECTIVE_MEASURES, documentTypesFor, sourcesForDocument, takesIssueDate, type TypedDocument } from './report-rules';

/** The three things a report can be about, in the order of the page. */
export const REPORT_KINDS: readonly GuideEntity[] = ['citizen', 'vehicle', 'company'];

export interface LocalText {
    es: string;
    en: string;
}

/** One level of a report: what it includes and what it costs. */
export interface ReportLevel {
    id: SimpleTierId;
    /** Key of the short description, when we wrote one for this country. */
    aboutKey: string;
    about: LocalText;
    items: { id: string; label: LocalText; codes: string[] }[];
    features: AppFeature[];
    price: number;
    /** The first source identifies what is checked. Without its answer the others aren't asked. */
    startsWithRegistry: boolean;
}

/** What the start page hands to the guide. */
export interface ReportOrder {
    mode: 'single' | 'batch';
    entity: GuideEntity;
    iso: string;
    features: AppFeature[];
    graph: FlowGraph | null;
    values: Record<string, string>;
    /** The saved lookup an earlier report of this kind left, to use it again. */
    configId: string | null;
    /** Name of the saved lookup, so the next report of this kind uses the same one. */
    lookupName: string;
    /** Name and language of the report design, for example "Vehicle report". */
    designName: string;
    language: 'es' | 'en' | 'pt';
    /** Name of the run in the lists: what was checked, the kind and the level. */
    runName: string;
}

const NAME_SEPARATOR = ' · ';

/** Sources of one country for one kind of report, the same ones the sources step offers. */
export const sourcesFor = (catalog: readonly AppFeature[], iso: string, entity: GuideEntity): AppFeature[] => {
    const country = countryNameForIso(iso);
    const curated = curatedPackCodes([country], [entity]);
    return filterFeaturesForCountries(catalog.filter(isSmartBatchCatalogFeature), [country]).filter((feature) => {
        const group = featureGroup(feature);
        return group === 'other' || group === entity || curated.has(feature.code);
    });
};

/** Countries with at least one source of their own for this kind of report. */
export const countriesFor = (catalog: readonly AppFeature[], entity: GuideEntity): GuideCountryOption[] =>
    countriesFromEndpointFeatures(
        catalog.filter(
            (feature) =>
                feature.runnable !== false &&
                isSmartBatchCatalogFeature(feature) &&
                !isWorldCountry(feature.country) &&
                featureGroup(feature) === entity
        )
    ).sort((left, right) => left.name.localeCompare(right.name));

const aboutKeyFor = (mode: string, iso: string, entity: GuideEntity, id: SimpleTierId): string =>
    `${mode === 'dynamic' ? 'other' : `${iso}_${entity}`}_${id}`;

/** What each kind of report asks for on this page. A source that needs more is chosen by hand. */
const FORM_FIELDS: Record<GuideEntity, ReadonlySet<string>> = {
    citizen: new Set(['documentType', 'documentNumber', 'fullName', 'firstName', 'lastName', 'dateOfBirth']),
    vehicle: new Set(['plate', 'vin', 'documentType', 'documentNumber']),
    company: new Set(['documentType', 'documentNumber', 'businessName', 'companyName', 'dv']),
};

const ownFields = new WeakMap<AppFeature, GuideInputField[]>();

const requiredFieldsOf = (feature: AppFeature): GuideInputField[] => {
    let fields = ownFields.get(feature);
    if (!fields) {
        fields = guideInputFields([], '', [feature], autoChainSimpleFlow([feature])).filter((field) => field.required);
        ownFields.set(feature, fields);
    }
    return fields;
};

const documentTypesOf = (feature: AppFeature): string[] =>
    requiredFieldsOf(feature).find((field) => field.key === 'documentType')?.options ?? [];

const catalogFor = (sources: readonly AppFeature[], iso: string, entity: GuideEntity) =>
    buildSimplePackCatalog({
        availableFeatures: sources,
        countries: [countryNameForIso(iso)],
        entities: [entity],
    });

/**
 * Countries without levels of our own get them from their list of sources. There, a source that needs
 * other data, or another document than the country's registry, would only make the report fail.
 */
const sourcesThatFit = (sources: readonly AppFeature[], iso: string, entity: GuideEntity): AppFeature[] => {
    const allowed = FORM_FIELDS[entity];
    const fitting = sources.filter((source) => requiredFieldsOf(source).every((field) => allowed.has(field.key)));
    const registry = catalogFor(fitting, iso, entity).tiers[0]?.features[0];
    const types = registry ? documentTypesOf(registry) : [];
    if (!types.length) return fitting;
    return fitting.filter((source) => {
        const own = documentTypesOf(source);
        return !own.length || own.some((type) => types.includes(type));
    });
};

/** The levels on offer, smallest first. A level that adds nothing to the one before is left out. */
export const levelsFor = (sources: readonly AppFeature[], iso: string, entity: GuideEntity): ReportLevel[] => {
    let catalog = catalogFor(sources, iso, entity);
    if (catalog.mode === 'dynamic') catalog = catalogFor(sourcesThatFit(sources, iso, entity), iso, entity);
    const blocks = new Map(catalog.blocks.map((block) => [block.id, block]));
    const levels: ReportLevel[] = [];
    for (const tier of catalog.tiers) {
        if (tier.features.length <= (levels.at(-1)?.features.length ?? 0)) continue;
        levels.push({
            id: tier.id,
            aboutKey: aboutKeyFor(catalog.mode, iso, entity, tier.id),
            about: tier.description,
            items: tier.blockIds.flatMap((id) => {
                const block = blocks.get(id);
                if (!block) return [];
                // In many countries the only local record is the list of people in public positions.
                const onlyPep = id === 'background' && block.features.every((feature) => /_pep(_|$)/.test(feature.code));
                return [
                    {
                        id: onlyPep ? 'politically_exposed' : id,
                        label: block.label,
                        codes: block.features.map((feature) => feature.code),
                    },
                ];
            }),
            features: tier.features,
            price: tier.estimatedUsd,
            startsWithRegistry: catalog.mode !== 'dynamic',
        });
    }
    return levels;
};

/** What an item is called when some of its sources can't answer for the document typed. */
const itemIdFor = (id: string, codes: readonly string[]): string => {
    if (id === 'judicial_disciplinary') return codes.includes('colombia_api_judicial_processes') ? id : 'disciplinary';
    if (id !== 'compliance_local' || codes.includes('colombia_inpec_lookup')) return id;
    return codes.includes('colombia_pep_lookup') ? 'positions_news_contracts' : 'news';
};

/** The level as it is for the document typed: its sources, what it includes and its price. */
export const levelForDocument = (
    level: ReportLevel,
    sources: readonly AppFeature[],
    iso: string,
    entity: GuideEntity,
    typed: TypedDocument
): ReportLevel => {
    const features = sourcesForDocument(level.features, sources, iso, entity, typed);
    const codes = new Set(features.map((feature) => feature.code));
    const same = features.length === level.features.length && level.features.every((feature) => codes.has(feature.code));
    if (same) return level;
    const items = level.items.flatMap((item, index) => {
        const left = item.codes.filter((code) => codes.has(code));
        // The first item is the registry, which another one of the same kind may replace.
        return left.length || index === 0 ? [{ ...item, id: itemIdFor(item.id, left), codes: left }] : [];
    });
    if (codes.has(CORRECTIVE_MEASURES)) {
        const label = { es: 'Medidas correctivas (RNMC)', en: 'Corrective measures (RNMC)' };
        const police = items.findIndex((item) => item.id === 'police_records');
        items.splice(police + 1, 0, { id: 'corrective_measures', label, codes: [CORRECTIVE_MEASURES] });
    }
    return { ...level, features, items, price: sumEstimatedUsd(features) };
};

export const flowForLevel = (level: ReportLevel): FlowGraph => ({
    ...autoChainSimpleFlow(level.features),
    ...(level.startsWithRegistry ? { primary: level.features[0]._id } : {}),
});

const DOCUMENT_TYPE: GuideInputField = {
    key: 'documentType',
    labelKey: 'visitaGuide.paramFieldDocumentType',
    placeholderKey: 'visitaGuide.paramFieldSelectPlaceholder',
    required: true,
    inputType: 'select',
};

const ISSUE_DATE: GuideInputField = {
    key: 'date',
    labelKey: 'reportsStart.issueDate',
    placeholderKey: 'visitaGuide.inputValuePlaceholder',
    required: false,
    dateFormat: 'DD/MM/YYYY',
    inputType: 'text',
};

/** What the person has to type for this level. The document types are those of the country's registry. */
export const fieldsFor = (
    level: ReportLevel,
    graph: FlowGraph,
    iso: string,
    entity: GuideEntity,
    documentType = documentTypesFor(iso, entity)[0] ?? ''
): GuideInputField[] => {
    const own = documentTypesFor(iso, entity);
    const registry = own.length ? own : (level.features.map(documentTypesOf).find((types) => types.length) ?? []);
    const types = registry.filter((type) => own.length || entity !== 'citizen' || type !== 'NIT');
    const withIssueDate = takesIssueDate(iso, entity, level.features, documentType);
    const fields = guideInputFields([entity], iso, level.features, graph)
        .filter((field) => field.required && !(withIssueDate && field.key === 'date'))
        .map((field) => (field.key === 'documentType' && types.length ? { ...field, options: types } : field));
    const numberAt = fields.findIndex((field) => field.key === 'documentNumber');
    if (own.length && numberAt >= 0 && !fields.some((field) => field.key === 'documentType')) {
        fields.splice(numberAt, 0, { ...DOCUMENT_TYPE, options: types });
    }
    return withIssueDate ? [...fields, ISSUE_DATE] : fields;
};

/** Picked in the browser's own calendar, which gives year-month-day. The sources want it the other way. */
export const isCalendarDate = (field: GuideInputField): boolean => field.dateFormat?.toUpperCase() === 'DD/MM/YYYY';

export const slashDate = (value: string): string => value.trim().replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$3/$2/$1');

/** Types whose code is not what is written on the document. */
const DOCUMENT_NAMES: Record<string, string> = {
    DNIAR: 'DNI',
    DNIHN: 'DNI',
    CCCR: 'Cédula',
    CCEC: 'Cédula',
    CCPA: 'Cédula',
    CCUY: 'Cédula',
    CCVE: 'Cédula',
    CIE: 'Cédula',
    RUCEC: 'RUC',
};

export const documentName = (code: string): string => DOCUMENT_NAMES[code] ?? code;

/** Numbers are typed as they are printed, with dots or spaces. The sources want them bare. */
export const cleanValue = (key: string, value: string, iso: string): string => {
    const text = value.trim();
    if (key === 'plate' || key === 'vin') return text.replace(/[\s.-]/g, '').toUpperCase();
    if (key !== 'documentNumber') return text.replace(/\s+/g, ' ');
    // A Colombian NIT may come with its check digit, which the sources don't take.
    if (iso === 'co') return text.replace(/-\d$/, '').replace(/[^\p{L}\p{N}]/gu, '');
    return text.replace(/\s/g, '');
};

/** Two decimals, or three when the price needs them. */
export const formatPrice = (usd: number): string => {
    const text = usd.toFixed(3);
    return `$${text.endsWith('0') ? text.slice(0, -1) : text}`;
};

export const runName = (subject: string, kind: string, level: string): string =>
    [subject, kind, level].map((part) => part.trim()).filter(Boolean).join(NAME_SEPARATOR);

/** The kinds and levels as they are saved in a run's name, in any of the app's languages. A test keeps them equal to the texts. */
export const SAVED_WORDS: { kind: Record<GuideEntity, string[]>; level: Record<ReportLevel['id'], string[]> } = {
    kind: {
        citizen: ['Person', 'Persona', 'Personne', 'Pessoa', '個人', '개인', '个人'],
        vehicle: ['Vehicle', 'Vehículo', 'Véhicule', 'Veículo', '車両', '차량', '车辆'],
        company: ['Company', 'Empresa', 'Entreprise', '企業', '기업', '企业'],
    },
    level: {
        basic: ['Basic', 'Básico', 'Essentiel', 'ベーシック', '기본', '基础'],
        standard: ['Standard', 'Estándar', 'Padrão', 'スタンダード', '표준', '标准'],
        full: ['Full', 'Completo', 'Complet', 'フル', '전체', '完整'],
    },
};

const savedKey = <K extends string>(words: Record<K, string[]>, text: string | undefined): K | null =>
    (Object.keys(words) as K[]).find((key) => !!text && words[key].includes(text)) ?? null;

export const renameSubject = (name: string, subject: string): string =>
    [subject, ...name.split(NAME_SEPARATOR).slice(1)].join(NAME_SEPARATOR);

const OLD_NAMES: { pattern: RegExp; entity: GuideEntity }[] = [
    { pattern: /^VISITA — Persona\b/, entity: 'citizen' },
    { pattern: /^VISITA — Vehículo\b/, entity: 'vehicle' },
    { pattern: /^VISITA — Empresa\b/, entity: 'company' },
];

export type ReportState = 'ready' | 'missing' | 'checking' | 'waiting' | 'paused' | 'stopped' | 'failed';

export interface LatestReport {
    id: string;
    configId: string;
    /** What was checked. Empty on runs made before this page, which only say the kind. */
    subject: string;
    /** The rest of the name, as it was saved. */
    detail: string;
    /** What this page can say in the reader's language, when it recognizes the name. */
    kind: GuideEntity | null;
    level: ReportLevel['id'] | null;
    records: number;
    done: number;
    state: ReportState;
    createdAt: Date | null;
}

const stateOf = (batch: SmartBatch): ReportState => {
    switch (batch.status as string) {
        case 'completed':
            if (batch.totalRows > 0 && batch.failedRows >= batch.totalRows) return 'failed';
            return batch.failedRows || batch.partialRows ? 'missing' : 'ready';
        case 'failed':
            return 'failed';
        case 'cancelled':
            return 'stopped';
        case 'paused':
            return 'paused';
        case 'processing':
            return 'checking';
        default:
            return 'waiting';
    }
};

export const latestReport = (batch: SmartBatch): LatestReport | null => {
    const configId =
        typeof batch.batchConfiguration === 'string'
            ? batch.batchConfiguration
            : (batch.batchConfiguration?._id ?? batch.batchConfiguration?.id ?? '');
    if (!batch._id || !configId) return null;
    const name = (batch.name ?? '').trim();
    const oldKind = OLD_NAMES.find((item) => item.pattern.test(name))?.entity ?? null;
    const [subject, ...detail] = oldKind ? [''] : name.split(NAME_SEPARATOR);
    const created = batch.createdAt ? new Date(batch.createdAt) : null;
    return {
        id: batch._id,
        configId,
        subject,
        detail: detail.join(', '),
        kind: oldKind ?? savedKey(SAVED_WORDS.kind, detail[0]),
        level: savedKey(SAVED_WORDS.level, detail[1]),
        records: batch.totalRows ?? 0,
        done: (batch.completedRows ?? 0) + (batch.failedRows ?? 0) + (batch.partialRows ?? 0),
        state: stateOf(batch),
        createdAt: created && !Number.isNaN(created.getTime()) ? created : null,
    };
};

/** A finished report opens as a report. Anything else, or a list, opens where its progress is. */
export const reportLink = (report: LatestReport): string[] => {
    const base = ['/smart-reports', report.configId, 'batch', report.id];
    return report.records <= 1 && (report.state === 'ready' || report.state === 'missing') ? [...base, 'report'] : base;
};

const stepFeatureId = (step: BatchConfiguration['steps'][number]): string =>
    typeof step.appFeature === 'string' ? step.appFeature : (step.appFeature?._id ?? '');

/** The saved lookup an earlier report left, if it still has exactly these sources. */
export const matchingLookup = (
    lookups: readonly BatchConfiguration[],
    name: string,
    features: readonly AppFeature[]
): string | null => {
    const wanted = new Set(features.map((feature) => feature._id));
    const match = lookups.find((lookup) => {
        if (lookup.name !== name || lookup.isActive === false) return false;
        const ids = (lookup.steps ?? []).filter((step) => step.enabled !== false).map(stepFeatureId);
        return ids.length === wanted.size && ids.every((id) => wanted.has(id));
    });
    return match?._id ?? match?.id ?? null;
};

/**
 * An own design in the ready-made layout for this kind of report. One with the customer's brand is
 * left out: printing a brand costs extra, and the price on the button doesn't include it.
 */
export const plainDesign = (
    templates: readonly SmartReportTemplate[],
    name: string,
    entity: GuideEntity,
    language: string
): SmartReportTemplate | null =>
    templates.find((template) => {
        const brand = template.systemBranding;
        return (
            template.type !== 'System' &&
            template.name === name &&
            template.category === entity &&
            template.renderMode === 'system_dossier' &&
            (template.language ?? language) === language &&
            !brand?.logoUrl &&
            !brand?.businessName &&
            !brand?.hideVerifikBranding
        );
    }) ?? null;

/** A company's answer can also carry the name of its representative, under `fullName`. */
const NAME_FIELDS: Record<GuideEntity, string[]> = {
    citizen: ['fullName'],
    vehicle: [],
    company: ['businessName', 'legalName', 'companyName', 'razonSocial', 'nombreRazon'],
};

const findName = (value: unknown, fields: string[], depth = 0): string => {
    if (!value || typeof value !== 'object' || depth > 3) return '';
    const record = value as Record<string, unknown>;
    for (const field of fields) {
        const found = record[field];
        if (typeof found === 'string' && found.trim()) return found.trim();
    }
    for (const child of Object.values(record)) {
        if (Array.isArray(child)) continue;
        const found = findName(child, fields, depth + 1);
        if (found) return found;
    }
    return '';
};

const titleCase = (name: string): string =>
    name === name.toUpperCase()
        ? name.toLocaleLowerCase('es').replace(/(^|[\s'-])(\p{L})/gu, (_all, gap: string, letter: string) => gap + letter.toLocaleUpperCase('es'))
        : name;

/** The name the first source gave for the person or company. A vehicle keeps its plate. */
export const nameFromResults = (
    entity: GuideEntity,
    results: Record<string | number, unknown> | undefined
): string => {
    if (!results) return '';
    const name = findName(results[1], NAME_FIELDS[entity]).replace(/\s+/g, ' ').slice(0, 80);
    return entity === 'citizen' ? titleCase(name) : name;
};

const OWNER_MISMATCH = /current_owners_dont_match|owner_document_mismatch|no corresponden con los propietarios/i;
const NO_RECORD =
    /not[\s_]*found|plate_not_registered|invalid_plate|no se encontr[oó]|no hay informaci[oó]n registrada|a[uú]n no ha sido registrado|placa no existe/i;

/** Why the first source stopped a report. Key of the text under `reportsStart.stopped`. */
export const stopReason = (entity: GuideEntity, error: { code?: string; message?: string }): string => {
    const refused = refusalKind(error.message);
    if (refused) return refused === 'limit' ? 'limit' : 'verify';
    const said = `${error.code ?? ''} ${error.message ?? ''}`;
    if (OWNER_MISMATCH.test(said)) return 'owner';
    if (NO_RECORD.test(said)) return entity;
    return error.code === 'MissingParameter' ? 'details' : 'source';
};
