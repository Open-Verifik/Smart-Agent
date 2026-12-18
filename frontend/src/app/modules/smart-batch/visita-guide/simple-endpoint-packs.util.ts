import {
    canonicalChainField,
    ChainProfile,
    chainProfileForFeature,
    enumsOverlap,
    outputFeedingInput,
} from '../endpoint-chain.util';
import {
    addEndpointNode,
    applyQueryMode,
    connectPorts,
    emptyFlowGraph,
    endpointNodes,
    ensureResultSinks,
    FLOW_RESULT_ID,
    FLOW_START_ID,
    FlowGraph,
    FlowGraphNode,
    flowSeedFields,
    incomingEdgeForField,
    layoutFlowGraph,
    nodeById,
    nodeQueryInputs,
} from '../endpoint-flow-graph.util';
import { requiredVisibleFields } from '../endpoint-param-highlight.util';
import { featureGroup } from '../feature-group.util';
import { QueryMode, queryModesForFeature } from '../query-modes.util';
import { isWorldCountry } from '../smart-batch-country.util';
import { AppFeature } from '../smart-batch.service';
import type { GuideEntity } from './visita-guide.catalog';

export type SimpleLocale = 'es' | 'en';
export type SimpleTierId = 'basic' | 'standard' | 'full';
export type SimpleUseCaseId = 'hr_screening' | 'tenant_screening' | 'background_check' | 'general';

export interface LocalizedText {
    es: string;
    en: string;
}

export interface SimpleUseCase {
    id: SimpleUseCaseId;
    recommendedTier: SimpleTierId;
    /** Optional tailored block IDs when the catalog contains them (otherwise falls back to `recommendedTier`). */
    recommendedBlockIds?: readonly string[];
    label: LocalizedText;
    hint: LocalizedText;
}

export interface SimpleBlockGroup {
    id: string;
    label: LocalizedText;
    description: LocalizedText;
    required: boolean;
    features: AppFeature[];
    estimatedUsd: number;
}

export interface SimpleTierCard {
    id: SimpleTierId;
    badge: LocalizedText;
    name: LocalizedText;
    description: LocalizedText;
    blockIds: string[];
    features: AppFeature[];
    sourceCount: number;
    estimatedUsd: number;
}

export interface SimplePackCatalog {
    mode: 'co_citizen' | 'dynamic';
    showUseCases: boolean;
    useCases: readonly SimpleUseCase[];
    blocks: SimpleBlockGroup[];
    tiers: SimpleTierCard[];
}

export interface SimpleFlowPitfall {
    field: string;
    nodeId: string;
    feature: AppFeature;
    nodeIds: string[];
    features: AppFeature[];
    simplerAlternative?: {
        replaceNodeId: string;
        replacement: AppFeature;
    };
}

export const SIMPLE_USE_CASES: readonly SimpleUseCase[] = [
    {
        id: 'hr_screening',
        recommendedTier: 'standard',
        recommendedBlockIds: ['identity_core', 'police_records', 'judicial_disciplinary', 'labor_social'],
        label: { es: 'RRHH / Empleados', en: 'HR / Employees' },
        hint: {
            es: 'Identidad, Policía Nacional, antecedentes disciplinarios/judiciales y ADRES',
            en: 'Identity, National Police, disciplinary/court records & ADRES health affiliation',
        },
    },
    {
        id: 'tenant_screening',
        recommendedTier: 'standard',
        recommendedBlockIds: ['identity_core', 'police_records', 'judicial_disciplinary', 'financial_risk'],
        label: { es: 'Arrendamiento / Inquilinos', en: 'Landlords / Tenants' },
        hint: {
            es: 'Identidad, Policía Nacional, antecedentes judiciales y Deudores BDME',
            en: 'Identity, National Police, court records & State Debtors (BDME)',
        },
    },
    {
        id: 'background_check',
        recommendedTier: 'full',
        recommendedBlockIds: [
            'identity_core',
            'police_records',
            'judicial_disciplinary',
            'financial_risk',
            'labor_social',
            'compliance_local',
            'pep_screening',
            'global_sanctions_core',
        ],
        label: { es: 'Compliance / SARLAFT', en: 'Compliance / AML' },
        hint: {
            es: 'Incluye INPEC, PACO, medios adversos, PEP (local + global) y sanciones Tier-1 (OFAC, ONU, UE, UK, INTERPOL, CSL)',
            en: 'Includes INPEC, PACO, adverse media, PEP (local + global) & Tier-1 sanctions (OFAC, UN, EU, UK, INTERPOL, CSL)',
        },
    },
    {
        id: 'general',
        recommendedTier: 'basic',
        recommendedBlockIds: ['identity_core'],
        label: { es: 'Validación rápida', en: 'Quick ID Check' },
        hint: {
            es: 'Existencia y nombre legal oficial solo con cédula',
            en: 'Existence & official legal name with ID only',
        },
    },
];

type CodeSlot = string | readonly string[];

interface CuratedBlockSpec {
    id: string;
    label: LocalizedText;
    description: LocalizedText;
    required: boolean;
    slots: readonly CodeSlot[];
}

const GLOBAL_SANCTIONS_CORE_SLOTS: readonly CodeSlot[] = [
    'world_api_ofac',
    'world_api_onu',
    'world_api_eu_fsf',
    'world_api_ofsi',
    'world_api_interpol',
    'world_api_csl',
];

const GLOBAL_ENFORCEMENT_EDD_SLOTS: readonly CodeSlot[] = [
    'world_api_fbi',
    'world_api_dea',
    'world_api_europol',
    'world_api_world_bank',
    'world_api_iadb',
    'world_api_offshore_leaks',
];

const CO_CITIZEN_BLOCK_SPECS: readonly CuratedBlockSpec[] = [
    {
        id: 'identity_core',
        label: {
            es: 'Identidad oficial (Registraduría)',
            en: 'Official Identity (Civil Registry)',
        },
        description: {
            es: 'Confirma existencia y nombre legal completo con solo la cédula.',
            en: 'Confirms existence and full legal name using ID number only.',
        },
        required: true,
        slots: [
            [
                'colombia_api_identity_lookup',
                'colombia_api_identity_lookup_registraduria',
                'colombia_api_identity_lookup_premium',
            ],
        ],
    },
    {
        id: 'police_records',
        label: {
            es: 'Antecedentes policiales (Policía Nacional)',
            en: 'National Police Background Check',
        },
        description: {
            es: 'Consulta oficial de antecedentes judiciales en la Policía Nacional.',
            en: 'Official National Police criminal background verification.',
        },
        required: false,
        slots: ['colombia_special_api_police_identity_lookup'],
    },
    {
        id: 'judicial_disciplinary',
        label: {
            es: 'Procuraduría, Contraloría y Rama Judicial',
            en: 'Disciplinary, Fiscal & Court Records',
        },
        description: {
            es: 'Sanciones disciplinarias, responsabilidad fiscal, procesos judiciales y JEPMS.',
            en: 'Disciplinary sanctions, fiscal liability, court cases & sentencing records.',
        },
        required: false,
        slots: [
            'colombia_api_criminal_history',
            'colombia_api_contraloria_certificate',
            'colombia_api_judicial_processes',
            'colombia_api_rama_jepms',
        ],
    },
    {
        id: 'financial_risk',
        label: {
            es: 'Deudores morosos del Estado (BDME)',
            en: 'State Delinquent Debtors (BDME)',
        },
        description: {
            es: 'Reportes de deudas morosas con entidades públicas.',
            en: 'Delinquent state debt filings.',
        },
        required: false,
        slots: ['colombia_api_delinquent_debtors'],
    },
    {
        id: 'labor_social',
        label: {
            es: 'Salud y perfil laboral (ADRES)',
            en: 'Health & Labor Profile (ADRES)',
        },
        description: {
            es: 'EPS activa y régimen contributivo o subsidiado.',
            en: 'Active health insurer and contribution regime.',
        },
        required: false,
        slots: ['colombia_api_adres'],
    },
    {
        id: 'compliance_local',
        label: {
            es: 'Compliance Colombia (INPEC, PACO, Medios, SECOP)',
            en: 'Colombia Compliance (INPEC, PACO, Adverse Media, SECOP)',
        },
        description: {
            es: 'Registro penitenciario, sanciones anticorrupción, prensa adversa y contratos estatales.',
            en: 'Correctional status, anti-corruption sanctions, adverse news & state contracts.',
        },
        required: false,
        slots: [
            'colombia_inpec_lookup',
            'colombia_api_paco_sanctions',
            ['colombia_api_adverse_media', 'world_api_adverse_media'],
            'api_colombia_contracts',
        ],
    },
    {
        id: 'pep_screening',
        label: {
            es: 'Screening PEP (Global + Colombia)',
            en: 'PEP Screening (Global + Colombia)',
        },
        description: {
            es: 'Personas Expuestas Políticamente en listas internacionales y registro nacional.',
            en: 'Politically Exposed Persons across international & national registries.',
        },
        required: false,
        slots: ['world_api_pep', 'colombia_pep_lookup'],
    },
    {
        id: 'global_sanctions_core',
        label: {
            es: 'Sanciones globales · Tier-1 AML (OFAC, ONU, UE, UK, INTERPOL, CSL)',
            en: 'Global Sanctions · Tier-1 AML (OFAC, UN, EU, UK OFSI, INTERPOL, CSL)',
        },
        description: {
            es: 'Listas restrictivas internacionales clave encadenadas automáticamente por nombre.',
            en: 'Core international AML sanctions auto-chained by verified full name.',
        },
        required: false,
        slots: GLOBAL_SANCTIONS_CORE_SLOTS,
    },
    {
        id: 'global_enforcement_edd',
        label: {
            es: 'Listas extendidas y EDD (FBI, DEA, Europol, Banco Mundial, BID, Offshore)',
            en: 'Extended Enforcement & EDD (FBI, DEA, Europol, World Bank, IADB, Offshore)',
        },
        description: {
            es: 'Agencias de seguridad, bancos multilaterales y filtraciones offshore (opcional).',
            en: 'Law enforcement, multilateral debarment & offshore leaks screening (optional).',
        },
        required: false,
        slots: GLOBAL_ENFORCEMENT_EDD_SLOTS,
    },
    {
        id: 'rnmc_premium',
        label: {
            es: 'Medidas correctivas RNMC (solo cédula)',
            en: 'RNMC Corrective Measures (ID-only)',
        },
        description: {
            es: 'Consulta RNMC de la Policía sin solicitar fecha de expedición.',
            en: 'Police corrective measures lookup without requiring ID issue date.',
        },
        required: false,
        slots: ['colombia_api_police_rnmc_premium'],
    },
    {
        id: 'pep_deep_co',
        label: {
            es: 'PEP Colombia profundo (5 registros + Líderes Mundiales)',
            en: 'Deep Colombia PEP (5 Registries + World Leaders)',
        },
        description: {
            es: 'Estructura de gobierno, candidatos, partidos, cuerpo diplomático y misiones exteriores.',
            en: 'Government structure, candidates, political parties, diplomats & foreign missions.',
        },
        required: false,
        slots: [
            'colombia_api_pep_estructura_gobierno',
            'colombia_api_pep_candidatos',
            'colombia_api_pep_partidos_politicos',
            'colombia_api_pep_cuerpo_diplomatico',
            'colombia_api_pep_misiones_exterior',
            'world_api_cia_world_leaders',
        ],
    },
    {
        id: 'hr_extra',
        label: {
            es: 'Extra RRHH (SENA y Situación Militar)',
            en: 'HR Extra (SENA & Military Status)',
        },
        description: {
            es: 'Certificados SENA y libreta militar (100% solo cédula).',
            en: 'SENA certificates & military status record (100% ID-only).',
        },
        required: false,
        slots: ['colombia_api_sena', 'colombia_api_military_situation'],
    },
];

const CO_TIER_BLOCK_IDS: Record<SimpleTierId, readonly string[]> = {
    basic: ['identity_core'],
    standard: ['identity_core', 'police_records', 'judicial_disciplinary', 'financial_risk', 'labor_social'],
    full: [
        'identity_core',
        'police_records',
        'judicial_disciplinary',
        'financial_risk',
        'labor_social',
        'compliance_local',
        'pep_screening',
        'global_sanctions_core',
    ],
};

const CO_TIER_COPY: Record<
    SimpleTierId,
    { badge: LocalizedText; name: LocalizedText; description: LocalizedText }
> = {
    basic: {
        badge: { es: 'RÁPIDO', en: 'QUICK' },
        name: { es: 'Básico · Identidad', en: 'Basic · Identity' },
        description: {
            es: 'Confirma existencia y nombre legal completo en Registraduría solo con la cédula.',
            en: 'Confirm existence and full legal name in the Civil Registry with ID only.',
        },
    },
    standard: {
        badge: { es: 'RECOMENDADO', en: 'RECOMMENDED' },
        name: { es: 'Estándar · RRHH y Arrendamiento', en: 'Standard · HR & Tenants' },
        description: {
            es: 'Identidad, Policía Nacional, Procuraduría, Contraloría, Rama Judicial, Deudores BDME y ADRES.',
            en: 'Identity, National Police, Attorney General, Comptroller, Courts, State Debtors & ADRES.',
        },
    },
    full: {
        badge: { es: '360° COMPLIANCE', en: '360° COMPLIANCE' },
        name: { es: 'Completo 360° · Compliance y Global', en: 'Full 360° · Compliance & Global' },
        description: {
            es: 'Estándar + INPEC, PACO, Medios Adversos, SECOP, PEP (local y global) y sanciones Tier-1 (OFAC, ONU, UE, UK, INTERPOL, CSL).',
            en: 'Standard + INPEC, PACO, Adverse Media, SECOP, PEP (local & global) & Tier-1 sanctions (OFAC, UN, EU, UK OFSI, INTERPOL, CSL).',
        },
    },
};

const DYNAMIC_BLOCK_META: Record<
    string,
    { label: LocalizedText; description: LocalizedText; order: number }
> = {
    identity: {
        label: { es: 'Identidad oficial', en: 'Official Identity' },
        description: {
            es: 'Verificación de existencia y datos civiles principales.',
            en: 'Core identity existence and civil registry data.',
        },
        order: 0,
    },
    vehicle_registry: {
        label: { es: 'Registro vehicular y propiedad', en: 'Vehicle Registry & Ownership' },
        description: {
            es: 'Consultas oficiales por placa o VIN del vehículo.',
            en: 'Official vehicle lookups by plate or VIN.',
        },
        order: 1,
    },
    company_registry: {
        label: { es: 'Registro empresarial y tributario', en: 'Company & Tax Registry' },
        description: {
            es: 'Identificación legal, estado registral y datos tributarios.',
            en: 'Legal registration, status and tax records.',
        },
        order: 2,
    },
    background: {
        label: { es: 'Antecedentes y registros locales', en: 'Local Background & Records' },
        description: {
            es: 'Antecedentes judiciales, policiales, laborales y financieros locales.',
            en: 'Local judicial, police, labor and financial checks.',
        },
        order: 3,
    },
    watchlists_media: {
        label: { es: 'Listas restrictivas y medios adversos', en: 'Watchlists & Adverse Media' },
        description: {
            es: 'Sanciones internacionales, PEP y prensa adversa (OFAC, ONU, INTERPOL).',
            en: 'International sanctions, PEP and adverse media (OFAC, UN, INTERPOL).',
        },
        order: 4,
    },
    other: {
        label: { es: 'Otras fuentes compatibles', en: 'Other Compatible Sources' },
        description: {
            es: 'Fuentes complementarias disponibles para este país.',
            en: 'Additional sources available for this country.',
        },
        order: 5,
    },
};

const CORE_SIMPLE_INPUTS = new Set(['documentType', 'documentNumber', 'plate', 'fullName']);

const LOW_FRICTION_DEFAULT_FIELDS = new Set([
    'documentType',
    'documentNumber',
    'plate',
    'vin',
    'fullName',
    'firstName',
    'lastName',
    'firstSurname',
]);

const OBSCURE_EXCLUDE_FIELDS = new Set([
    'processNumber',
    'requestCode',
    'securityCode',
    'caseNumber',
    'radicado',
    'date',
    'fechaExpedicion',
    'dateOfBirth',
    'expirationDate',
    'expeditionDate',
]);

const OPTIONAL_SHARED_FIELDS = new Set(['country', 'lang', 'includeFormer', 'city']);

const SIMPLER_ALTERNATIVE_CODES: Record<string, readonly string[]> = {
    colombia_api_police_rnmc: ['colombia_api_police_rnmc_premium'],
    colombia_api_identity_lookup_extra: [
        'colombia_api_identity_lookup_premium',
        'colombia_api_identity_lookup',
    ],
    colombia_api_identity_lookup_by_name: [
        'colombia_api_identity_lookup_premium',
        'colombia_api_identity_lookup',
    ],
    colombia_api_identity_lookup_vigencia: [
        'colombia_api_identity_lookup_premium',
        'colombia_api_identity_lookup',
    ],
};

export const featureUnitPrice = (feature: AppFeature): number => {
    const priced = feature as AppFeature & { smartCheckPrice?: number; price?: number };
    const value = Number(priced.smartCheckPrice || priced.price || 0);
    return Number.isFinite(value) && value > 0 ? value : 0;
};

export const sumEstimatedUsd = (features: readonly AppFeature[]): number => {
    const seen = new Set<string>();
    let total = 0;
    for (const feature of features) {
        const key = feature._id || feature.code;
        if (!key || seen.has(key)) continue;
        seen.add(key);
        total += featureUnitPrice(feature);
    }
    return Math.round(total * 1000) / 1000;
};

export const formatEstimatedUsd = (usd: number): string => {
    if (!Number.isFinite(usd) || usd <= 0) return '$0.00';
    return `$${usd.toFixed(2)}`;
};

const dedupeFeatures = (features: readonly AppFeature[]): AppFeature[] => {
    const seen = new Set<string>();
    const out: AppFeature[] = [];
    for (const feature of features) {
        const key = feature._id || feature.code;
        if (!key || seen.has(key)) continue;
        seen.add(key);
        out.push(feature);
    }
    return out;
};

const isColombiaCountry = (value: string): boolean => {
    const normalized = value.trim().toLowerCase();
    return normalized === 'co' || normalized === 'colombia';
};

const isColombiaCitizenContext = (
    countries: readonly string[],
    entities: readonly GuideEntity[]
): boolean => {
    const entityOk =
        entities.length === 0 || (entities.length === 1 && entities[0] === 'citizen');
    if (!entityOk) return false;
    const nonEmptyCountries = countries.map((c) => c.trim()).filter(Boolean);
    if (!nonEmptyCountries.length) return true;
    return nonEmptyCountries.length === 1 && isColombiaCountry(nonEmptyCountries[0]);
};

const resolveBlockSpecs = (
    specs: readonly CuratedBlockSpec[],
    availableFeatures: readonly AppFeature[]
): SimpleBlockGroup[] => {
    const byCode = new Map<string, AppFeature>();
    for (const feature of availableFeatures) {
        if (feature.code && !byCode.has(feature.code)) {
            byCode.set(feature.code, feature);
        }
    }

    const blocks: SimpleBlockGroup[] = [];
    for (const spec of specs) {
        const resolved: AppFeature[] = [];
        for (const slot of spec.slots) {
            if (typeof slot === 'string') {
                const match = byCode.get(slot);
                if (match) resolved.push(match);
            } else {
                for (const candidate of slot) {
                    const match = byCode.get(candidate);
                    if (match) {
                        resolved.push(match);
                        break;
                    }
                }
            }
        }
        const unique = dedupeFeatures(resolved);
        if (!unique.length) continue;
        blocks.push({
            id: spec.id,
            label: spec.label,
            description: spec.description,
            required: spec.required,
            features: unique,
            estimatedUsd: sumEstimatedUsd(unique),
        });
    }
    return blocks;
};

const DYNAMIC_GLOBAL_WATCHLIST_SPECS: readonly CuratedBlockSpec[] = [
    {
        id: 'global_sanctions_core',
        label: {
            es: 'Sanciones globales · Tier-1 AML (OFAC, ONU, UE, UK, INTERPOL, CSL)',
            en: 'Global Sanctions · Tier-1 AML (OFAC, UN, EU, UK OFSI, INTERPOL, CSL)',
        },
        description: {
            es: 'Listas restrictivas internacionales clave encadenadas automáticamente por nombre.',
            en: 'Core international AML sanctions auto-chained by verified full name.',
        },
        required: false,
        slots: GLOBAL_SANCTIONS_CORE_SLOTS,
    },
    {
        id: 'pep_screening',
        label: {
            es: 'Screening PEP global y medios adversos',
            en: 'Global PEP & Adverse Media',
        },
        description: {
            es: 'Personas Expuestas Políticamente a nivel mundial y cobertura de prensa adversa.',
            en: 'Worldwide Politically Exposed Persons & adverse media screening.',
        },
        required: false,
        slots: ['world_api_pep', 'world_api_adverse_media'],
    },
    {
        id: 'global_enforcement_edd',
        label: {
            es: 'Listas extendidas y EDD (FBI, DEA, Europol, Banco Mundial, BID, Offshore)',
            en: 'Extended Enforcement & EDD (FBI, DEA, Europol, World Bank, IADB, Offshore)',
        },
        description: {
            es: 'Agencias de seguridad, bancos multilaterales y filtraciones offshore (opcional).',
            en: 'Law enforcement, multilateral debarment & offshore leaks screening (optional).',
        },
        required: false,
        slots: GLOBAL_ENFORCEMENT_EDD_SLOTS,
    },
];

const primaryFieldsForMode = (mode: QueryMode): string[] => [
    ...new Set(
        mode.fields
            .filter((field) => (field.inGroup || field.required) && !field.requiredWhen?.values.length)
            .map((field) => canonicalChainField(field.field))
    ),
];

const featureRequiredInputs = (feature: AppFeature, profile?: ChainProfile): string[] => {
    const modes = queryModesForFeature(feature);
    if (modes.length >= 2) {
        const best = [...modes]
            .map(primaryFieldsForMode)
            .sort((a, b) => a.length - b.length)[0];
        return best ?? [];
    }
    const visible = [...new Set(requiredVisibleFields(feature).map((field) => canonicalChainField(field)))];
    if (visible.length) return visible;
    return (profile?.inputs ?? []).filter((field) => !OPTIONAL_SHARED_FIELDS.has(field));
};

export const isLowFrictionDefaultFeature = (feature: AppFeature): boolean => {
    const modes = queryModesForFeature(feature);
    if (modes.length >= 2) {
        return modes.some((mode) => {
            const fields = primaryFieldsForMode(mode);
            if (!fields.length) return false;
            return fields.every(
                (field) => LOW_FRICTION_DEFAULT_FIELDS.has(field) && !OBSCURE_EXCLUDE_FIELDS.has(field)
            );
        });
    }
    const required = featureRequiredInputs(feature, chainProfileForFeature(feature));
    if (!required.length) return true;
    return required.every(
        (field) => LOW_FRICTION_DEFAULT_FIELDS.has(field) && !OBSCURE_EXCLUDE_FIELDS.has(field)
    );
};

const isWatchlistFeature = (feature: AppFeature): boolean => {
    if (isWorldCountry(feature.country)) return true;
    const blob = `${feature.code ?? ''} ${feature.name ?? ''} ${feature.url ?? ''}`.toLowerCase();
    return /\b(world_api_|ofac|onu|interpol|fbi|dea|watchlist|sanction|adverse[_ -]?media)\b/.test(blob);
};

const isIdentityFeature = (feature: AppFeature): boolean => {
    const cat = (feature.baseCategory ?? '').trim().toLowerCase();
    if (cat === 'identity' && !isWatchlistFeature(feature)) return true;
    const blob = `${feature.code ?? ''} ${feature.name ?? ''} ${feature.url ?? ''}`.toLowerCase();
    return (
        featureGroup(feature) === 'citizen' &&
        !isWatchlistFeature(feature) &&
        /(identity|civil|registradur|reniec|curp|cpf|dni|rut|cedula|cédula|citizen)/.test(blob) &&
        !/(police|polic|criminal|procurad|contralor|judicial|inpec|debt|moros|adres|sena|military|pep)/.test(blob)
    );
};

const dynamicBlockIdForFeature = (feature: AppFeature): string => {
    if (isWatchlistFeature(feature)) return 'watchlists_media';
    const group = featureGroup(feature);
    if (group === 'vehicle') return 'vehicle_registry';
    if (group === 'company') return 'company_registry';
    if (group === 'citizen') {
        return isIdentityFeature(feature) ? 'identity' : 'background';
    }
    return 'other';
};

const scoreCoreCandidate = (feature: AppFeature): number => {
    const code = (feature.code ?? '').toLowerCase();
    let score = 0;
    if (code.includes('premium')) score += 4;
    if (code.includes('identity') || code.includes('basic') || code.includes('lookup')) score += 3;
    if (code.includes('by_plate') || code.includes('complete')) score += 2;
    if (isLowFrictionDefaultFeature(feature)) score += 5;
    return score;
};

const buildDynamicCatalog = (
    availableFeatures: readonly AppFeature[],
    entities: readonly GuideEntity[]
): SimplePackCatalog => {
    const lowFriction = availableFeatures.filter(isLowFrictionDefaultFeature);
    const pool = lowFriction.length ? lowFriction : [...availableFeatures];

    // Separate local (country-specific) sources from world/global watchlists so 120+ niche
    // world sanctions never flood a single block or inflate Full 360°.
    const localPool = pool.filter((feature) => !isWatchlistFeature(feature));
    const watchlistPool = pool.filter(isWatchlistFeature);

    const grouped = new Map<string, AppFeature[]>();
    for (const feature of localPool) {
        const blockId = dynamicBlockIdForFeature(feature);
        const list = grouped.get(blockId) ?? [];
        list.push(feature);
        grouped.set(blockId, list);
    }

    const orderedLocalIds = [...grouped.keys()].sort(
        (a, b) => (DYNAMIC_BLOCK_META[a]?.order ?? 99) - (DYNAMIC_BLOCK_META[b]?.order ?? 99)
    );

    const curatedGlobalBlocks = resolveBlockSpecs(DYNAMIC_GLOBAL_WATCHLIST_SPECS, availableFeatures);

    // If a country has local PEP endpoints, attach them to `pep_screening` automatically.
    const localPepFeatures = localPool.filter((feature) =>
        /pep|politically[_ -]?exposed/i.test(`${feature.code ?? ''} ${feature.url ?? ''}`)
    );
    if (localPepFeatures.length) {
        const pepBlock = curatedGlobalBlocks.find((block) => block.id === 'pep_screening');
        if (pepBlock) {
            pepBlock.features = dedupeFeatures([...pepBlock.features, ...localPepFeatures]);
            pepBlock.estimatedUsd = sumEstimatedUsd(pepBlock.features);
        }
    }

    const fallbackWatchlistBlocks: SimpleBlockGroup[] =
        !curatedGlobalBlocks.length && watchlistPool.length
            ? [
                  {
                      id: 'watchlists_media',
                      label: DYNAMIC_BLOCK_META['watchlists_media'].label,
                      description: DYNAMIC_BLOCK_META['watchlists_media'].description,
                      required: false,
                      features: dedupeFeatures(watchlistPool).slice(0, 8),
                      estimatedUsd: sumEstimatedUsd(dedupeFeatures(watchlistPool).slice(0, 8)),
                  },
              ]
            : [];

    const globalBlocks = curatedGlobalBlocks.length ? curatedGlobalBlocks : fallbackWatchlistBlocks;

    const primaryLocalId =
        entities.includes('vehicle') && grouped.has('vehicle_registry')
            ? 'vehicle_registry'
            : entities.includes('company') && grouped.has('company_registry')
              ? 'company_registry'
              : grouped.has('identity')
                ? 'identity'
                : orderedLocalIds[0];

    const localBlocks: SimpleBlockGroup[] = orderedLocalIds.map((id) => {
        const meta = DYNAMIC_BLOCK_META[id] ?? DYNAMIC_BLOCK_META['other'];
        const features = dedupeFeatures(grouped.get(id) ?? []);
        return {
            id,
            label: meta.label,
            description: meta.description,
            required: id === primaryLocalId && orderedLocalIds.length + globalBlocks.length > 1,
            features,
            estimatedUsd: sumEstimatedUsd(features),
        };
    });

    const blocks: SimpleBlockGroup[] = [...localBlocks, ...globalBlocks];
    const primaryBlock =
        localBlocks.find((block) => block.id === primaryLocalId) ?? localBlocks[0] ?? globalBlocks[0];

    const basicFeatures = primaryBlock
        ? localBlocks.length
            ? [[...primaryBlock.features].sort((a, b) => scoreCoreCandidate(b) - scoreCoreCandidate(a))[0]].filter(Boolean)
            : primaryBlock.features
        : [];

    const coreGlobalIds = new Set(['global_sanctions_core', 'pep_screening', 'watchlists_media']);
    const standardBlocks = localBlocks.length
        ? localBlocks
        : globalBlocks.filter((block) => coreGlobalIds.has(block.id));
    const resolvedStandardBlocks = standardBlocks.length ? standardBlocks : blocks.slice(0, 1);
    const standardFeatures = dedupeFeatures(resolvedStandardBlocks.flatMap((block) => block.features));

    const fullBlocks = localBlocks.length
        ? [...localBlocks, ...globalBlocks.filter((block) => coreGlobalIds.has(block.id))]
        : blocks;
    const resolvedFullBlocks = fullBlocks.length ? fullBlocks : blocks;
    const fullFeatures = dedupeFeatures(resolvedFullBlocks.flatMap((block) => block.features));

    const tiers: SimpleTierCard[] = [
        {
            id: 'basic',
            badge: { es: 'RÁPIDO', en: 'QUICK' },
            name: { es: 'Básico · Esencial', en: 'Basic · Essential' },
            description: {
                es: 'Consulta principal de identificación o registro sin campos adicionales.',
                en: 'Core identity or registry check with zero extra fields.',
            },
            blockIds: primaryBlock ? [primaryBlock.id] : [],
            features: basicFeatures,
            sourceCount: basicFeatures.length,
            estimatedUsd: sumEstimatedUsd(basicFeatures),
        },
        {
            id: 'standard',
            badge: { es: 'RECOMENDADO', en: 'RECOMMENDED' },
            name: { es: 'Estándar · Verificación local', en: 'Standard · Local Verification' },
            description: {
                es: localBlocks.length
                    ? 'Identidad o registro principal más fuentes locales compatibles.'
                    : 'Sanciones globales Tier-1 (OFAC, ONU, UE, UK, INTERPOL, CSL) y PEP global.',
                en: localBlocks.length
                    ? 'Core lookup plus compatible local background sources.'
                    : 'Tier-1 global sanctions (OFAC, UN, EU, UK OFSI, INTERPOL, CSL) & Global PEP.',
            },
            blockIds: resolvedStandardBlocks.map((block) => block.id),
            features: standardFeatures,
            sourceCount: standardFeatures.length,
            estimatedUsd: sumEstimatedUsd(standardFeatures),
        },
        {
            id: 'full',
            badge: { es: '360° COMPLIANCE', en: '360° COMPLIANCE' },
            name: { es: 'Completo 360° · Compliance y Global', en: 'Full 360° · Compliance & Global' },
            description: {
                es: localBlocks.length
                    ? 'Fuentes locales + sanciones globales Tier-1 (OFAC, ONU, UE, UK, INTERPOL, CSL) y PEP.'
                    : 'Sanciones globales Tier-1, PEP, medios adversos y listas extendidas de EDD.',
                en: localBlocks.length
                    ? 'Local sources + Tier-1 global sanctions (OFAC, UN, EU, UK OFSI, INTERPOL, CSL) & PEP.'
                    : 'Tier-1 global sanctions, PEP, adverse media & extended EDD watchlists.',
            },
            blockIds: resolvedFullBlocks.map((block) => block.id),
            features: fullFeatures,
            sourceCount: fullFeatures.length,
            estimatedUsd: sumEstimatedUsd(fullFeatures),
        },
    ];

    const showUseCases = entities.length === 0 || entities.includes('citizen');

    return {
        mode: 'dynamic',
        showUseCases,
        useCases: showUseCases ? SIMPLE_USE_CASES : [],
        blocks,
        tiers,
    };
};

/**
 * Builds the localized Simple Mode catalog (use cases, customizable block groups,
 * and 3 tier cards) resolved dynamically against `availableFeatures`.
 */
export const buildSimplePackCatalog = (options: {
    availableFeatures: readonly AppFeature[];
    countries?: readonly string[];
    entities?: readonly GuideEntity[];
}): SimplePackCatalog => {
    const availableFeatures = options.availableFeatures.filter((feature) => Boolean(feature?._id));
    const countries = options.countries ?? [];
    const entities = options.entities ?? [];

    if (isColombiaCitizenContext(countries, entities)) {
        const blocks = resolveBlockSpecs(CO_CITIZEN_BLOCK_SPECS, availableFeatures);
        if (blocks.length > 0) {
            const byBlockId = new Map(blocks.map((block) => [block.id, block]));
            const tiers: SimpleTierCard[] = (['basic', 'standard', 'full'] as const).map((tierId) => {
                const activeBlockIds = CO_TIER_BLOCK_IDS[tierId].filter((id) => byBlockId.has(id));
                const resolvedBlockIds = activeBlockIds.length
                    ? activeBlockIds
                    : blocks.slice(0, 1).map((block) => block.id);
                const features = dedupeFeatures(
                    resolvedBlockIds.flatMap((id) => byBlockId.get(id)?.features ?? [])
                );
                const copy = CO_TIER_COPY[tierId];
                return {
                    id: tierId,
                    badge: copy.badge,
                    name: copy.name,
                    description: copy.description,
                    blockIds: resolvedBlockIds,
                    features,
                    sourceCount: features.length,
                    estimatedUsd: sumEstimatedUsd(features),
                };
            });

            return {
                mode: 'co_citizen',
                showUseCases: true,
                useCases: SIMPLE_USE_CASES,
                blocks,
                tiers,
            };
        }
    }

    return buildDynamicCatalog(availableFeatures, entities);
};

const findIdentitySourceNode = (
    nodes: readonly FlowGraphNode[],
    profiles: Record<string, ChainProfile>
): FlowGraphNode | null => {
    const preferredCodes = [
        'colombia_api_identity_lookup',
        'colombia_api_identity_lookup_registraduria',
        'colombia_api_identity_lookup_premium',
    ];
    for (const code of preferredCodes) {
        const match = nodes.find((node) => node.feature?.code === code);
        if (match) return match;
    }
    const byOutput = nodes.find((node) => {
        if (!node.feature || isWatchlistFeature(node.feature)) return false;
        const profile = profiles[node.id];
        if (!profile) return false;
        const outputsFullName = profile.outputs.includes('fullName');
        const takesDocument =
            profile.inputs.includes('documentNumber') || profile.inputs.includes('documentType');
        return outputsFullName && takesDocument;
    });
    return byOutput ?? null;
};

const findPlateSourceNode = (
    nodes: readonly FlowGraphNode[],
    profiles: Record<string, ChainProfile>
): FlowGraphNode | null =>
    nodes.find((node) => {
        const profile = profiles[node.id];
        if (!profile) return false;
        return profile.inputs.includes('plate') && profile.outputs.includes('vin');
    }) ?? null;

const modeDocumentTypeEnums = (mode: QueryMode): string[] => {
    const docTypeField = mode.fields.find(
        (field) => canonicalChainField(field.field) === 'documentType'
    );
    return (docTypeField?.enums ?? []).map((value) => value.trim().toUpperCase()).filter(Boolean);
};

const chooseLowestFrictionMode = (
    modes: QueryMode[],
    options: {
        hasIdentityFullName: boolean;
        hasOtherDocumentEndpoints: boolean;
        sharedDocumentEnums?: string[];
    }
): { mode: QueryMode; chainFullName: boolean } => {
    const fullNameMode = modes.find((mode) => {
        const primary = primaryFieldsForMode(mode);
        return (
            primary.length > 0 &&
            primary.includes('fullName') &&
            primary.every((field) => field === 'fullName')
        );
    });

    if (options.hasIdentityFullName && fullNameMode) {
        return { mode: fullNameMode, chainFullName: true };
    }

    if (options.hasOtherDocumentEndpoints) {
        const documentMode = modes.find((mode) => {
            const primary = primaryFieldsForMode(mode);
            if (!primary.length) return false;
            const onlyDoc =
                primary.includes('documentNumber') &&
                primary.every((field) => field === 'documentNumber' || field === 'documentType');
            if (!onlyDoc) return false;
            const enums = modeDocumentTypeEnums(mode);
            return enumsOverlap(options.sharedDocumentEnums, enums);
        });
        if (documentMode) {
            return { mode: documentMode, chainFullName: false };
        }
    }

    if (fullNameMode) {
        return { mode: fullNameMode, chainFullName: options.hasIdentityFullName };
    }

    const sorted = [...modes].sort((a, b) => {
        const fieldsA = primaryFieldsForMode(a);
        const fieldsB = primaryFieldsForMode(b);
        const obscureA = fieldsA.some((field) => OBSCURE_EXCLUDE_FIELDS.has(field)) ? 1 : 0;
        const obscureB = fieldsB.some((field) => OBSCURE_EXCLUDE_FIELDS.has(field)) ? 1 : 0;
        return obscureA - obscureB || fieldsA.length - fieldsB.length;
    });
    return { mode: sorted[0] ?? modes[0], chainFullName: false };
};

/**
 * Builds a clean, conflict-free FlowGraph from selected features:
 * - Selects the lowest-friction queryMode on multi-mode endpoints (preferring
 *   auto-chained `fullName` from an identity lookup so watchlists require zero extra inputs).
 * - Auto-wires `firstSurname` (e.g. INPEC) and `fullName` from the identity node when present.
 * - Wires remaining strictly required inputs from `flow-start` (never optional shared params).
 */
export const autoChainSimpleFlow = (
    features: readonly AppFeature[],
    profiles: Record<string, ChainProfile> = {}
): FlowGraph => {
    const unique = dedupeFeatures(features.filter((feature) => Boolean(feature?._id)));
    if (!unique.length) return emptyFlowGraph();

    const resolvedProfiles: Record<string, ChainProfile> = { ...profiles };
    for (const feature of unique) {
        if (!resolvedProfiles[feature._id]) {
            resolvedProfiles[feature._id] = chainProfileForFeature(feature);
        }
    }

    let graph = emptyFlowGraph();
    unique.forEach((feature, index) => {
        graph = addEndpointNode(graph, feature, 380, 60 + index * 110);
    });

    const nodes = endpointNodes(graph);
    const identityNode = findIdentitySourceNode(nodes, resolvedProfiles);
    const identityProfile = identityNode ? resolvedProfiles[identityNode.id] : undefined;
    const identityOutputsFullName = Boolean(identityProfile?.outputs.includes('fullName'));
    const identityCanFeedFirstSurname = Boolean(
        identityProfile && outputFeedingInput(identityProfile.outputs, 'firstSurname')
    );

    const plateNode = findPlateSourceNode(nodes, resolvedProfiles);

    const singleModeDocumentNodes = nodes.filter((node) => {
        if (!node.feature || queryModesForFeature(node.feature).length >= 2) return false;
        const required = requiredVisibleFields(node.feature).map((field) => canonicalChainField(field));
        return required.includes('documentNumber') || required.includes('documentType');
    });
    const hasOtherDocumentEndpoints = singleModeDocumentNodes.length > 0;

    let sharedDocumentEnums: string[] | undefined;
    for (const node of singleModeDocumentNodes) {
        const enums = resolvedProfiles[node.id]?.inputEnums?.['documentType'];
        if (!enums?.length) continue;
        sharedDocumentEnums = sharedDocumentEnums
            ? sharedDocumentEnums.filter((value) => enums.includes(value))
            : [...enums];
    }

    for (const node of nodes) {
        const feature = node.feature;
        if (!feature) continue;
        const modes = queryModesForFeature(feature);
        if (modes.length >= 2) {
            const pick = chooseLowestFrictionMode(modes, {
                hasIdentityFullName: identityOutputsFullName && node.id !== identityNode?.id,
                hasOtherDocumentEndpoints,
                sharedDocumentEnums,
            });
            graph = applyQueryMode(graph, node.id, pick.mode.id, modes);
            if (pick.chainFullName && identityNode && node.id !== identityNode.id) {
                graph = connectPorts(graph, identityNode.id, 'fullName', node.id, 'fullName');
            }
        }
    }

    for (const node of endpointNodes(graph)) {
        const feature = node.feature;
        if (!feature) continue;
        const plan = nodeQueryInputs(graph, node);
        const requiredFields = plan
            ? plan.required
            : [
                  ...new Set(
                      requiredVisibleFields(feature).map((field) => canonicalChainField(field))
                  ),
              ];
        const fallbackFields = requiredFields.length
            ? requiredFields
            : (resolvedProfiles[node.id]?.inputs ?? []).filter(
                  (field) => !OPTIONAL_SHARED_FIELDS.has(field)
              );

        for (const field of fallbackFields) {
            const port = canonicalChainField(field);
            if (incomingEdgeForField(graph, node.id, port)) continue;

            if (
                port === 'fullName' &&
                identityNode &&
                node.id !== identityNode.id &&
                identityOutputsFullName
            ) {
                graph = connectPorts(graph, identityNode.id, 'fullName', node.id, 'fullName');
                continue;
            }

            if (
                port === 'firstSurname' &&
                identityNode &&
                node.id !== identityNode.id &&
                (identityCanFeedFirstSurname || feature.code === 'colombia_inpec_lookup')
            ) {
                graph = connectPorts(graph, identityNode.id, 'firstSurname', node.id, 'firstSurname');
                continue;
            }

            if (port === 'vin' && plateNode && node.id !== plateNode.id) {
                graph = connectPorts(graph, plateNode.id, 'vin', node.id, 'vin');
                continue;
            }

            if (nodeById(graph, FLOW_START_ID)) {
                graph = connectPorts(graph, FLOW_START_ID, port, node.id, port);
            }
        }
    }

    return layoutFlowGraph(ensureResultSinks(graph));
};

const findSimplerAlternative = (
    feature: AppFeature,
    availableFeatures: readonly AppFeature[],
    existingFeatureIds: ReadonlySet<string>
): AppFeature | undefined => {
    const code = (feature.code ?? '').trim();
    if (!code) return undefined;
    const byCode = new Map(availableFeatures.map((item) => [item.code, item]));

    const curated = SIMPLER_ALTERNATIVE_CODES[code] ?? [];
    for (const altCode of curated) {
        const candidate = byCode.get(altCode);
        if (candidate && candidate._id !== feature._id && !existingFeatureIds.has(candidate._id)) {
            return candidate;
        }
    }

    if (!code.endsWith('_premium')) {
        const premiumCandidate = byCode.get(`${code}_premium`);
        if (
            premiumCandidate &&
            premiumCandidate._id !== feature._id &&
            !existingFeatureIds.has(premiumCandidate._id)
        ) {
            const req = featureRequiredInputs(premiumCandidate, chainProfileForFeature(premiumCandidate));
            if (req.length > 0 && req.every((field) => CORE_SIMPLE_INPUTS.has(field))) {
                return premiumCandidate;
            }
        }
    }

    return undefined;
};

/**
 * Inspects `flowSeedFields(graph, profiles)` for any non-core extra input fields
 * beyond `{ documentType, documentNumber, plate, fullName }`, maps each to its owning
 * endpoint node(s), and detects 1-click simpler ID-only alternatives when available.
 */
export const detectSimpleFlowPitfalls = (
    graph: FlowGraph,
    availableFeatures: readonly AppFeature[],
    profiles: Record<string, ChainProfile> = {}
): SimpleFlowPitfall[] => {
    const nodes = endpointNodes(graph);
    if (!nodes.length) return [];

    const resolvedProfiles: Record<string, ChainProfile> = { ...profiles };
    for (const node of nodes) {
        if (node.feature && !resolvedProfiles[node.id]) {
            resolvedProfiles[node.id] = chainProfileForFeature(node.feature);
        }
    }

    const seeds = flowSeedFields(graph, resolvedProfiles);
    const extraFields = seeds.filter((field) => !CORE_SIMPLE_INPUTS.has(canonicalChainField(field)));
    if (!extraFields.length) return [];

    const existingFeatureIds = new Set(nodes.map((node) => node.feature?._id).filter(Boolean) as string[]);
    const pitfalls: SimpleFlowPitfall[] = [];

    for (const field of extraFields) {
        const canonical = canonicalChainField(field);
        const owners: FlowGraphNode[] = [];

        for (const node of nodes) {
            if (!node.feature) continue;
            const fixed = graph.fixed[node.id] ?? {};
            if ((fixed[canonical] ?? fixed[field] ?? '').trim()) continue;
            const edge = incomingEdgeForField(graph, node.id, canonical);
            if (edge && edge.from !== FLOW_START_ID) continue;

            const plan = nodeQueryInputs(graph, node);
            const needed = plan
                ? plan.required
                : [
                      ...new Set(
                          requiredVisibleFields(node.feature).map((item) => canonicalChainField(item))
                      ),
                  ];
            const effectiveNeeded = needed.length ? needed : resolvedProfiles[node.id]?.inputs ?? [];
            const wiredFromStart = edge?.from === FLOW_START_ID;
            if (effectiveNeeded.includes(canonical) || wiredFromStart) {
                owners.push(node);
            }
        }

        if (!owners.length) continue;

        const primaryOwner = owners[0];
        let simplerAlternative: SimpleFlowPitfall['simplerAlternative'];
        for (const owner of owners) {
            if (!owner.feature) continue;
            const replacement = findSimplerAlternative(owner.feature, availableFeatures, existingFeatureIds);
            if (replacement) {
                simplerAlternative = { replaceNodeId: owner.id, replacement };
                break;
            }
        }

        pitfalls.push({
            field: canonical,
            nodeId: primaryOwner.id,
            feature: primaryOwner.feature!,
            nodeIds: owners.map((node) => node.id),
            features: owners.map((node) => node.feature!).filter(Boolean),
            ...(simplerAlternative ? { simplerAlternative } : {}),
        });
    }

    return pitfalls;
};

/**
 * Determines whether an existing FlowGraph contains custom manual wiring (fixed overrides,
 * array-index chaining, or non-standard endpoint-to-endpoint links) that warrants opening
 * directly in Advanced Flow mode instead of Simple Mode.
 */
export const isCustomAdvancedFlowGraph = (graph: FlowGraph | null | undefined): boolean => {
    if (!graph) return false;
    const nodes = endpointNodes(graph);
    if (!nodes.length) return false;

    const hasFixed = Object.values(graph.fixed ?? {}).some((fields) =>
        Object.values(fields ?? {}).some((value) => String(value ?? '').trim().length > 0)
    );
    if (hasFixed) return true;

    const simpleAutoPorts = new Set(['fullName', 'firstSurname', 'vin']);
    for (const edge of graph.edges) {
        if (edge.fromIndex != null || edge.fromPath) return true;
        if (edge.from === FLOW_START_ID || edge.to === FLOW_RESULT_ID || edge.toPort === '*') {
            continue;
        }
        const fromPort = canonicalChainField(edge.fromPort);
        const toPort = canonicalChainField(edge.toPort);
        if (!simpleAutoPorts.has(toPort) || fromPort !== toPort) {
            return true;
        }
    }

    return false;
};

/**
 * Matches the currently selected feature IDs against a catalog's 3 tiers (`basic`,
 * `standard`, `full`), returning the matched tier ID or `'custom'` if customized.
 */
export const matchActiveSimpleTier = (
    catalog: SimplePackCatalog,
    selectedFeatureIds: readonly string[]
): SimpleTierId | 'custom' | null => {
    const selectedSet = new Set(selectedFeatureIds.filter(Boolean));
    if (!selectedSet.size) return null;

    for (const tier of catalog.tiers) {
        const tierIds = tier.features.map((feature) => feature._id).filter(Boolean);
        if (tierIds.length === selectedSet.size && tierIds.every((id) => selectedSet.has(id))) {
            return tier.id;
        }
    }
    return 'custom';
};

/**
 * Resolves the tailored feature list for a SimpleUseCase against a catalog.
 */
export const featuresForSimpleUseCase = (
    catalog: SimplePackCatalog,
    useCase: SimpleUseCase
): AppFeature[] => {
    if (useCase.recommendedBlockIds?.length) {
        const byBlockId = new Map(catalog.blocks.map((block) => [block.id, block]));
        const matchedBlocks = useCase.recommendedBlockIds
            .map((id) => byBlockId.get(id))
            .filter((block): block is SimpleBlockGroup => Boolean(block));
        if (matchedBlocks.length) {
            return dedupeFeatures(matchedBlocks.flatMap((block) => block.features));
        }
    }
    const tier = catalog.tiers.find((item) => item.id === useCase.recommendedTier);
    return tier ? dedupeFeatures(tier.features) : [];
};

/**
 * Matches the currently selected feature IDs against `catalog.useCases`, returning
 * the exact matching use case ID or `null` when customized.
 */
export const matchActiveSimpleUseCase = (
    catalog: SimplePackCatalog,
    selectedFeatureIds: readonly string[]
): SimpleUseCaseId | null => {
    const selectedSet = new Set(selectedFeatureIds.filter(Boolean));
    if (!selectedSet.size) return null;

    for (const useCase of catalog.useCases) {
        const ids = featuresForSimpleUseCase(catalog, useCase)
            .map((feature) => feature._id)
            .filter(Boolean);
        if (ids.length === selectedSet.size && ids.every((id) => selectedSet.has(id))) {
            return useCase.id;
        }
    }
    return null;
};

/**
 * Returns which block IDs in `catalog` are currently active (all of the block's
 * features are present in `selectedFeatureIds`).
 */
export const activeBlockIdsForSelection = (
    catalog: SimplePackCatalog,
    selectedFeatureIds: readonly string[]
): string[] => {
    const selectedSet = new Set(selectedFeatureIds.filter(Boolean));
    return catalog.blocks
        .filter((block) => block.features.length > 0 && block.features.every((f) => selectedSet.has(f._id)))
        .map((block) => block.id);
};
