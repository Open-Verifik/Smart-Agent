import { mergeEnumValues } from '../batch-required-fields.util';
import { canonicalChainField, seedParamFieldsForFeatures } from '../endpoint-chain.util';
import { queryModesForFeature } from '../query-modes.util';
import { countryIso2, isWorldCountry, normalizeCountryName } from '../smart-batch-country.util';
import {
    canonicalParamFilterId,
    collectRequiredParamFields,
    FeatureParamShape,
    humanizeParamField,
    paramFieldLabelKey,
} from '../endpoint-param-highlight.util';
import { featureGroup } from '../feature-group.util';

export type GuideIntent = 'report' | 'person' | 'vehicle' | 'company' | 'template' | 'other' | 'blank';
export type GuideEntity = 'citizen' | 'vehicle' | 'company';
export type GuideMode = 'single' | 'batch';
export type GuideStepId =
    | 'intent'
    | 'entity'
    | 'country'
    | 'mode'
    | 'endpoints'
    | 'input'
    | 'consult'
    | 'results'
    | 'layout'
    | 'include'
    | 'template'
    | 'customize'
    | 'preview'
    | 'generate';

export interface GuideCountryOption {
    iso: string;
    name: string;
    available: boolean;
}

export interface GuideInputField {
    key: string;
    labelKey: string;
    labelText?: string;
    placeholderKey: string;
    required: boolean;
    options?: string[];
    dateFormat?: string;
    hintText?: string;
    usedBy?: string[];
    inputType?: 'text' | 'select' | 'boolean';
}

export const GUIDE_COUNTRIES: GuideCountryOption[] = [
    { iso: 'ar', name: 'Argentina', available: true },
    { iso: 'bo', name: 'Bolivia', available: true },
    { iso: 'br', name: 'Brazil', available: true },
    { iso: 'ca', name: 'Canada', available: true },
    { iso: 'cl', name: 'Chile', available: true },
    { iso: 'co', name: 'Colombia', available: true },
    { iso: 'cr', name: 'Costa Rica', available: true },
    { iso: 'do', name: 'Dominican Republic', available: true },
    { iso: 'ec', name: 'Ecuador', available: true },
    { iso: 'sv', name: 'El Salvador', available: true },
    { iso: 'gt', name: 'Guatemala', available: true },
    { iso: 'hn', name: 'Honduras', available: true },
    { iso: 'in', name: 'India', available: true },
    { iso: 'mx', name: 'Mexico', available: true },
    { iso: 'pa', name: 'Panama', available: true },
    { iso: 'py', name: 'Paraguay', available: true },
    { iso: 'pe', name: 'Peru', available: true },
    { iso: 'es', name: 'Spain', available: true },
    { iso: 'us', name: 'United States', available: true },
    { iso: 'uy', name: 'Uruguay', available: true },
    { iso: 've', name: 'Venezuela', available: true },
];

export const countryNameForIso = (iso?: string | null): string => {
    const raw = (iso ?? '').trim();
    const key = raw.toLowerCase();
    if (!key) return '';
    return GUIDE_COUNTRIES.find((country) => country.iso === key)?.name ?? normalizeCountryName(raw);
};

/** ISO used by the guide (`co`) from a name, ISO, or batch-config country string. */
export const countryIsoFromHint = (value?: string | null): string => {
    const raw = (value ?? '').trim();
    if (!raw) return '';
    const lower = raw.toLowerCase();
    const byIso = GUIDE_COUNTRIES.find((country) => country.iso === lower);
    if (byIso) return byIso.iso;
    const name = normalizeCountryName(raw).toLowerCase();
    const byName = GUIDE_COUNTRIES.find((country) => country.name.toLowerCase() === name)?.iso;
    return byName ?? countryIso2(raw) ?? '';
};

/** Catalog countries, plus any other country that shows up on a loaded feature. */
export const guideCountriesFromFeatures = (features: { country?: string }[]): GuideCountryOption[] => {
    const byName = new Map(availableCountries().map((country) => [country.name, country]));
    for (const feature of features) {
        if (isWorldCountry(feature.country)) continue;
        const name = normalizeCountryName(feature.country);
        if (!name || isWorldCountry(name) || byName.has(name)) continue;
        byName.set(name, {
            iso: countryIso2(name) || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            name,
            available: true,
        });
    }
    return [...byName.values()];
};

/** Countries that actually appear on loaded endpoints (skips `world`). */
export const countriesFromEndpointFeatures = (
    features: { country?: string }[]
): GuideCountryOption[] => {
    const catalog = new Map(
        availableCountries().map((country) => [country.name.toLowerCase(), country])
    );
    const byName = new Map<string, GuideCountryOption>();
    for (const feature of features) {
        if (isWorldCountry(feature.country)) continue;
        const name = normalizeCountryName(feature.country);
        if (!name || isWorldCountry(name)) continue;
        const key = name.toLowerCase();
        if (byName.has(key)) continue;
        byName.set(
            key,
            catalog.get(key) ?? {
                iso: countryIso2(name) || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                name,
                available: true,
            }
        );
    }
    return [...byName.values()].sort((left, right) => left.name.localeCompare(right.name));
};

export const GUIDE_INTENTS: {
    id: GuideIntent;
    icon: string;
    titleKey: string;
    descKey: string;
    entity?: GuideEntity;
}[] = [
    {
        id: 'report',
        icon: 'description',
        titleKey: 'visitaGuide.intentReport',
        descKey: 'visitaGuide.intentReportDesc',
    },
    {
        id: 'person',
        icon: 'person_search',
        titleKey: 'visitaGuide.intentPerson',
        descKey: 'visitaGuide.intentPersonDesc',
        entity: 'citizen',
    },
    {
        id: 'vehicle',
        icon: 'directions_car',
        titleKey: 'visitaGuide.intentVehicle',
        descKey: 'visitaGuide.intentVehicleDesc',
        entity: 'vehicle',
    },
    {
        id: 'company',
        icon: 'business',
        titleKey: 'visitaGuide.intentCompany',
        descKey: 'visitaGuide.intentCompanyDesc',
        entity: 'company',
    },
    {
        id: 'blank',
        icon: 'note_add',
        titleKey: 'visitaGuide.intentBlank',
        descKey: 'visitaGuide.intentBlankDesc',
    },
    {
        id: 'other',
        icon: 'tune',
        titleKey: 'visitaGuide.intentOther',
        descKey: 'visitaGuide.intentOtherDesc',
    },
];

export const GUIDE_ENTITIES: { id: GuideEntity; icon: string; titleKey: string; descKey: string }[] = [
    {
        id: 'citizen',
        icon: 'person_search',
        titleKey: 'visitaGuide.entityPerson',
        descKey: 'visitaGuide.entityPersonDesc',
    },
    {
        id: 'vehicle',
        icon: 'directions_car',
        titleKey: 'visitaGuide.entityVehicle',
        descKey: 'visitaGuide.entityVehicleDesc',
    },
    {
        id: 'company',
        icon: 'business',
        titleKey: 'visitaGuide.entityCompany',
        descKey: 'visitaGuide.entityCompanyDesc',
    },
];

export const availableCountries = (): GuideCountryOption[] =>
    GUIDE_COUNTRIES.filter((country) => country.available);

export const intentEntity = (intent: GuideIntent | null): GuideEntity | null => {
    if (intent === 'person') return 'citizen';
    if (intent === 'vehicle') return 'vehicle';
    if (intent === 'company') return 'company';
    return null;
};

export const defaultSystemKey = (entity: GuideEntity, iso: string): string =>
    `${iso.toLowerCase()}.${entity}.comprehensive`;

const DEFAULT_DOCUMENT_TYPES = ['CC', 'CE', 'NIT', 'PA', 'PEP', 'PPT', 'RC', 'TI'];

const FIELD_ORDER = [
    'documentType',
    'citizenDocumentType',
    'companyDocumentType',
    'documentNumber',
    'citizenDocumentNumber',
    'companyDocumentNumber',
    'plate',
    'vin',
    'fullName',
    'firstName',
    'lastName',
    'firstSurname',
    'secondSurname',
    'dateOfBirth',
    'fechaExpedicion',
    'date',
    'expirationDate',
    'processNumber',
    'city',
    'country',
    'lang',
    'includeFormer',
];

const STANDARD_INPUT_FIELDS = new Set(['documentType', 'documentNumber', 'fullName', 'plate', 'vin']);

const DEFAULT_DATE_FORMATS: Record<string, string> = {
    date: 'DD/MM/YYYY',
    fechaExpedicion: 'DD/MM/YYYY',
    dateOfBirth: 'DD/MM/YYYY',
    expirationDate: 'DD/MM/YYYY',
};

const rowKeyForParam = (
    canonical: string,
    feature: FeatureParamShape,
    mixedCitizenCompany: boolean,
    entities: GuideEntity[]
): string => {
    if (!mixedCitizenCompany || (canonical !== 'documentType' && canonical !== 'documentNumber')) {
        return canonical;
    }
    const group = featureGroup(feature);
    const useCompany =
        group === 'company' || (group === 'vehicle' && !entities.includes('citizen') && entities.includes('company'));
    if (useCompany) {
        return canonical === 'documentType' ? 'companyDocumentType' : 'companyDocumentNumber';
    }
    return canonical === 'documentType' ? 'citizenDocumentType' : 'citizenDocumentNumber';
};

const matchingDepsForCanonical = (feature: FeatureParamShape, canonical: string) =>
    (feature.dependencies ?? []).filter(
        (dep) =>
            dep.field &&
            (canonicalChainField(dep.field) === canonical || canonicalParamFilterId(dep.field) === canonical)
    );

const enumsForCanonical = (feature: FeatureParamShape, canonical: string): string[] | undefined => {
    const values = matchingDepsForCanonical(feature, canonical).flatMap((dep) => dep.enum ?? []);
    return mergeEnumValues(undefined, values);
};

const featureOwnsCanonical = (feature: FeatureParamShape, canonical: string): boolean => {
    if (collectRequiredParamFields([feature]).some((field) => canonicalChainField(field) === canonical)) {
        return true;
    }
    if (
        queryModesForFeature(feature).some((mode) =>
            mode.fields.some((field) => canonicalChainField(field.field) === canonical)
        )
    ) {
        return true;
    }
    return matchingDepsForCanonical(feature, canonical).length > 0;
};

const dateFormatForOwners = (owners: FeatureParamShape[], canonical: string): string | undefined => {
    for (const owner of owners) {
        for (const dep of matchingDepsForCanonical(owner, canonical)) {
            if (typeof dep.dateFormat === 'string' && dep.dateFormat.trim()) {
                return dep.dateFormat.trim();
            }
        }
    }
    return DEFAULT_DATE_FORMATS[canonical];
};

const isBooleanForOwners = (owners: FeatureParamShape[], canonical: string): boolean => {
    if (canonical === 'includeFormer') return true;
    return owners.some((owner) =>
        matchingDepsForCanonical(owner, canonical).some(
            (dep) => typeof dep.type === 'string' && dep.type.trim().toLowerCase() === 'boolean'
        )
    );
};

const usedByForOwners = (owners: FeatureParamShape[], canonical: string): string[] | undefined => {
    if (STANDARD_INPUT_FIELDS.has(canonical) || !owners.length) return undefined;
    const names = [
        ...new Set(
            owners
                .map((owner) => (owner.nameES || owner.name || owner.code || '').trim())
                .filter(Boolean)
        ),
    ];
    return names.length ? names : undefined;
};

const labelForInputKey = (key: string, canonical: string): { labelKey: string; labelText?: string } => {
    if (key === 'citizenDocumentNumber') return { labelKey: 'visitaGuide.idCedula' };
    if (key === 'companyDocumentNumber') return { labelKey: 'visitaGuide.idNit' };
    const labelKey = paramFieldLabelKey(canonical);
    if (labelKey === 'visitaGuide.paramFieldOther') {
        return { labelKey, labelText: humanizeParamField(canonical) };
    }
    return { labelKey };
};

const toGuideInputField = (
    key: string,
    canonical: string,
    required: boolean,
    options?: string[],
    extra?: { dateFormat?: string; hintText?: string; usedBy?: string[]; isBoolean?: boolean }
): GuideInputField => {
    const { labelKey, labelText } = labelForInputKey(key, canonical);
    const select = canonical === 'documentType' || Boolean(options?.length);
    const inputType: 'text' | 'select' | 'boolean' = select
        ? 'select'
        : extra?.isBoolean
          ? 'boolean'
          : 'text';
    let placeholderKey = 'visitaGuide.inputValuePlaceholder';
    if (select || inputType === 'boolean') placeholderKey = 'visitaGuide.paramFieldSelectPlaceholder';
    else if (canonical === 'documentNumber') placeholderKey = 'visitaGuide.idCedulaPlaceholder';
    else if (canonical === 'plate') placeholderKey = 'visitaGuide.idPlatePlaceholder';
    return {
        key,
        labelKey,
        labelText,
        placeholderKey,
        required,
        options: select ? (options?.length ? options : DEFAULT_DOCUMENT_TYPES) : undefined,
        ...(extra?.dateFormat ? { dateFormat: extra.dateFormat } : {}),
        ...(extra?.hintText ? { hintText: extra.hintText } : {}),
        ...(extra?.usedBy?.length ? { usedBy: extra.usedBy } : {}),
        inputType,
    };
};

const inputFieldsFromFeatures = (
    entities: GuideEntity[],
    features: FeatureParamShape[],
    seedOverride?: string[],
    optionalSeeds?: string[]
): GuideInputField[] => {
    const mixedCitizenCompany = entities.includes('citizen') && entities.includes('company');
    const usingOverride = seedOverride !== undefined;
    const seedFields = usingOverride ? seedOverride : seedParamFieldsForFeatures(features);
    const byKey = new Map<
        string,
        {
            canonical: string;
            required: boolean;
            options?: string[];
            dateFormat?: string;
            usedBy?: string[];
            isBoolean?: boolean;
        }
    >();

    for (const canonical of seedFields) {
        const owners = features.filter((feature) => featureOwnsCanonical(feature, canonical));
        const feature = owners[0] ?? features[0];
        const key = rowKeyForParam(canonical, feature, mixedCitizenCompany, entities);
        const searchOwners = owners.length ? owners : [feature];
        let options: string[] | undefined;
        for (const owner of searchOwners) {
            options = mergeEnumValues(options, enumsForCanonical(owner, canonical));
        }
        byKey.set(key, {
            canonical,
            required: true,
            options,
            dateFormat: dateFormatForOwners(searchOwners, canonical),
            usedBy: usedByForOwners(owners, canonical),
            isBoolean: isBooleanForOwners(searchOwners, canonical),
        });
    }

    for (const canonical of optionalSeeds ?? []) {
        if ([...byKey.values()].some((meta) => meta.canonical === canonical)) continue;
        const owners = features.filter((feature) => featureOwnsCanonical(feature, canonical));
        const feature = owners[0] ?? features[0];
        if (!feature) continue;
        const key = rowKeyForParam(canonical, feature, mixedCitizenCompany, entities);
        if (byKey.has(key)) continue;
        const searchOwners = owners.length ? owners : features;
        let options: string[] | undefined;
        for (const owner of searchOwners) {
            options = mergeEnumValues(options, enumsForCanonical(owner, canonical));
        }
        byKey.set(key, {
            canonical,
            required: false,
            options,
            dateFormat: dateFormatForOwners(searchOwners, canonical),
            usedBy: usedByForOwners(owners, canonical),
            isBoolean: isBooleanForOwners(searchOwners, canonical),
        });
    }

    const fields = [...byKey.entries()]
        .map(([key, meta]) =>
            toGuideInputField(key, meta.canonical, meta.required, meta.options, {
                dateFormat: meta.dateFormat,
                usedBy: meta.usedBy,
                isBoolean: meta.isBoolean,
            })
        )
        .sort((left, right) => {
            const leftRank = FIELD_ORDER.indexOf(left.key);
            const rightRank = FIELD_ORDER.indexOf(right.key);
            if (leftRank === -1 && rightRank === -1) return left.key.localeCompare(right.key);
            if (leftRank === -1) return 1;
            if (rightRank === -1) return -1;
            return leftRank - rightRank;
        });

    return fields.length || usingOverride ? fields : inputFieldsFromEntities(entities);
};

const inputFieldsFromEntities = (entities: GuideEntity[]): GuideInputField[] => {
    const selected = new Set(entities);
    const mixedCitizenCompany = selected.has('citizen') && selected.has('company');
    const fields: GuideInputField[] = [];

    if (selected.has('citizen')) {
        const typeKey = mixedCitizenCompany ? 'citizenDocumentType' : 'documentType';
        const numberKey = mixedCitizenCompany ? 'citizenDocumentNumber' : 'documentNumber';
        fields.push(toGuideInputField(typeKey, 'documentType', true, DEFAULT_DOCUMENT_TYPES));
        fields.push({
            ...toGuideInputField(numberKey, 'documentNumber', true),
            labelKey: 'visitaGuide.idCedula',
            placeholderKey: 'visitaGuide.idCedulaPlaceholder',
        });
    }
    if (selected.has('company')) {
        const typeKey = mixedCitizenCompany ? 'companyDocumentType' : 'documentType';
        const numberKey = mixedCitizenCompany ? 'companyDocumentNumber' : 'documentNumber';
        fields.push(toGuideInputField(typeKey, 'documentType', true, DEFAULT_DOCUMENT_TYPES));
        fields.push({
            ...toGuideInputField(numberKey, 'documentNumber', true),
            labelKey: 'visitaGuide.idNit',
            placeholderKey: 'visitaGuide.idNitPlaceholder',
        });
    }
    if (selected.has('vehicle')) {
        fields.push(toGuideInputField('plate', 'plate', true));
        if (!selected.has('citizen') && !selected.has('company')) {
            fields.push(toGuideInputField('documentType', 'documentType', false, DEFAULT_DOCUMENT_TYPES));
            fields.push({
                ...toGuideInputField('documentNumber', 'documentNumber', false),
                labelKey: 'visitaGuide.idOwnerOptional',
                placeholderKey: 'visitaGuide.idOwnerPlaceholder',
            });
        }
    }

    return fields;
};

export const inputFieldsFor = (
    entities: GuideEntity[],
    iso: string,
    features: FeatureParamShape[] = [],
    seedOverride?: string[],
    optionalSeeds?: string[]
): GuideInputField[] => {
    if (features.length) return inputFieldsFromFeatures(entities, features, seedOverride, optionalSeeds);
    if (iso.toLowerCase() !== 'co') return [];
    return inputFieldsFromEntities(entities);
};

export const buildInputRow = (
    entities: GuideEntity[],
    iso: string,
    values: Record<string, string>,
    features: FeatureParamShape[] = [],
    seedOverride?: string[],
    optionalSeeds?: string[]
): Record<string, string> => {
    const row: Record<string, string> = {};
    for (const field of inputFieldsFor(entities, iso, features, seedOverride, optionalSeeds)) {
        const value = (values[field.key] ?? '').trim();
        if (!value) continue;
        row[field.key] = value;
    }
    return row;
};

export const pipelineName = (entities: GuideEntity[]): string => {
    const labels: Record<GuideEntity, string> = {
        citizen: 'Persona',
        vehicle: 'Vehículo',
        company: 'Empresa',
    };
    return `VISITA — ${entities.map((entity) => labels[entity]).join(' + ')}`;
};

export const STEP_TITLE_KEYS: Record<GuideStepId, string> = {
    intent: 'visitaGuide.stepIntent',
    entity: 'visitaGuide.stepEntity',
    country: 'visitaGuide.stepCountry',
    mode: 'visitaGuide.stepMode',
    endpoints: 'visitaGuide.stepEndpoints',
    input: 'visitaGuide.stepInput',
    consult: 'visitaGuide.stepConsult',
    results: 'visitaGuide.stepResults',
    layout: 'visitaGuide.stepLayout',
    include: 'visitaGuide.stepInclude',
    template: 'visitaGuide.stepTemplate',
    customize: 'visitaGuide.stepCustomize',
    preview: 'visitaGuide.stepPreview',
    generate: 'visitaGuide.stepGenerate',
};

export const STEP_PRIMARY_KEYS: Record<GuideStepId, string> = {
    intent: 'visitaGuide.continue',
    entity: 'visitaGuide.continue',
    country: 'visitaGuide.continue',
    mode: 'visitaGuide.continue',
    endpoints: 'visitaGuide.continue',
    input: 'visitaGuide.searchAction',
    consult: 'visitaGuide.searching',
    results: 'visitaGuide.continueToReport',
    layout: 'visitaGuide.saveAndViewReport',
    include: 'visitaGuide.continue',
    template: 'visitaGuide.continue',
    customize: 'visitaGuide.continue',
    preview: 'visitaGuide.continue',
    generate: 'visitaGuide.downloadPdf',
};
