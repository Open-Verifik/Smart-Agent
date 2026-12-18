import { describe, expect, it } from 'vitest';
import { chainProfileForFeature } from '../endpoint-chain.util';
import {
    FLOW_START_ID,
    connectPorts,
    flowSeedFields,
    incomingEdgeForField,
    pruneInvalidEndpointWires,
    queryModeFor,
    setFixedValue,
} from '../endpoint-flow-graph.util';
import { AppFeature } from '../smart-batch.service';
import {
    SIMPLE_USE_CASES,
    activeBlockIdsForSelection,
    autoChainSimpleFlow,
    buildSimplePackCatalog,
    detectSimpleFlowPitfalls,
    isCustomAdvancedFlowGraph,
    matchActiveSimpleTier,
} from './simple-endpoint-packs.util';

type PricedFeature = AppFeature & { smartCheckPrice?: number; price?: number };

const makeFeature = (overrides: Partial<PricedFeature> & { _id: string; code: string; name: string }): PricedFeature => ({
    country: 'Colombia',
    method: 'GET',
    url: `/v2/co/${overrides.code}`,
    dependencies: [
        { field: 'documentType', required: true, enum: ['CC', 'CE'] },
        { field: 'documentNumber', required: true },
    ],
    ...overrides,
});

const CO_CATALOG: PricedFeature[] = [
    makeFeature({
        _id: 'f-id-premium',
        code: 'colombia_api_identity_lookup_premium',
        name: 'Colombia Identity Premium',
        baseCategory: 'identity',
        smartCheckPrice: 0.08,
        dependencies: [{ field: 'documentNumber', required: true }],
    }),
    makeFeature({
        _id: 'f-id-basic',
        code: 'colombia_api_identity_lookup',
        name: 'Colombia Identity Basic',
        baseCategory: 'identity',
        price: 0.05,
    }),
    makeFeature({
        _id: 'f-id-extra',
        code: 'colombia_api_identity_lookup_extra',
        name: 'Colombia Identity Extra',
        baseCategory: 'identity',
        price: 0.09,
        dependencies: [
            { field: 'documentType', required: true, enum: ['CC'] },
            { field: 'documentNumber', required: true },
            { field: 'fechaExpedicion', required: true },
        ],
    }),
    makeFeature({
        _id: 'f-police',
        code: 'colombia_special_api_police_identity_lookup',
        name: 'Policía Nacional',
        baseCategory: 'background_check',
        smartCheckPrice: 0.12,
    }),
    makeFeature({
        _id: 'f-rnmc-premium',
        code: 'colombia_api_police_rnmc_premium',
        name: 'RNMC Premium',
        baseCategory: 'background_check',
        smartCheckPrice: 0.1,
    }),
    makeFeature({
        _id: 'f-rnmc-basic',
        code: 'colombia_api_police_rnmc',
        name: 'RNMC Basic',
        baseCategory: 'background_check',
        smartCheckPrice: 0.06,
        dependencies: [
            { field: 'documentType', required: true, enum: ['CC'] },
            { field: 'documentNumber', required: true },
            { field: 'fechaExpedicion', required: true },
        ],
    }),
    makeFeature({
        _id: 'f-procuraduria',
        code: 'colombia_api_criminal_history',
        name: 'Procuraduría',
        baseCategory: 'judicial',
        smartCheckPrice: 0.08,
    }),
    makeFeature({
        _id: 'f-contraloria',
        code: 'colombia_api_contraloria_certificate',
        name: 'Contraloría',
        baseCategory: 'judicial',
        smartCheckPrice: 0.08,
    }),
    makeFeature({
        _id: 'f-judicial',
        code: 'colombia_api_judicial_processes',
        name: 'Rama Judicial',
        baseCategory: 'judicial',
        smartCheckPrice: 0.08,
    }),
    makeFeature({
        _id: 'f-jepms',
        code: 'colombia_api_rama_jepms',
        name: 'Rama JEPMS',
        baseCategory: 'judicial',
        smartCheckPrice: 0.07,
    }),
    makeFeature({
        _id: 'f-bdme',
        code: 'colombia_api_delinquent_debtors',
        name: 'BDME',
        baseCategory: 'background_check',
        smartCheckPrice: 0.05,
    }),
    makeFeature({
        _id: 'f-adres',
        code: 'colombia_api_adres',
        name: 'ADRES',
        baseCategory: 'background_check',
        smartCheckPrice: 0.05,
    }),
    makeFeature({
        _id: 'f-inpec',
        code: 'colombia_inpec_lookup',
        name: 'INPEC',
        baseCategory: 'background_check',
        smartCheckPrice: 0.07,
        dependencies: [
            { field: 'documentType', required: true, enum: ['CC'] },
            { field: 'documentNumber', required: true },
            { field: 'firstSurname', required: true },
        ],
    }),
    makeFeature({
        _id: 'f-pep-co',
        code: 'colombia_pep_lookup',
        name: 'PEP Colombia',
        baseCategory: 'background_check',
        smartCheckPrice: 0.06,
    }),
    makeFeature({
        _id: 'f-contracts',
        code: 'api_colombia_contracts',
        name: 'SECOP',
        baseCategory: 'background_check',
        smartCheckPrice: 0.06,
    }),
    makeFeature({
        _id: 'f-ofac',
        code: 'world_api_ofac',
        name: 'OFAC',
        country: 'world',
        baseCategory: 'background_check',
        smartCheckPrice: 0.1,
        dependencies: [
            { field: 'fullName', required: true, dependencyGroup: 'byName' } as never,
            { field: 'documentType', required: true, enum: ['CC', 'CE', 'PA'], dependencyGroup: 'byDoc' } as never,
            { field: 'documentNumber', required: true, dependencyGroup: 'byDoc' } as never,
            { field: 'country', required: false } as never,
            { field: 'lang', required: false } as never,
        ],
    }),
    makeFeature({
        _id: 'f-onu',
        code: 'world_api_onu',
        name: 'ONU',
        country: 'world',
        baseCategory: 'background_check',
        smartCheckPrice: 0.1,
        dependencies: [
            { field: 'fullName', required: true, dependencyGroup: 'byName' } as never,
            { field: 'documentNumber', required: true, dependencyGroup: 'byDoc' } as never,
        ],
    }),
    makeFeature({
        _id: 'f-adverse-world',
        code: 'world_api_adverse_media',
        name: 'Adverse Media Global',
        country: 'world',
        baseCategory: 'background_check',
        smartCheckPrice: 0.15,
        dependencies: [
            { field: 'fullName', required: true },
            { field: 'lang', required: false } as never,
            { field: 'includeFormer', required: false } as never,
            { field: 'city', required: false } as never,
        ],
    }),
    makeFeature({
        _id: 'f-sena',
        code: 'colombia_api_sena',
        name: 'SENA',
        baseCategory: 'background_check',
        smartCheckPrice: 0.05,
    }),
];

describe('simple-endpoint-packs.util', () => {
    it('defines all 4 localized citizen use-case pills with recommended tiers', () => {
        expect(SIMPLE_USE_CASES.map((u) => [u.id, u.recommendedTier, u.label.es, u.label.en])).toEqual([
            ['hr_screening', 'standard', 'RRHH / Empleados', 'HR / Employees'],
            ['tenant_screening', 'standard', 'Arrendamiento / Inquilinos', 'Landlords / Tenants'],
            ['background_check', 'full', 'Compliance / SARLAFT', 'Compliance / AML'],
            ['general', 'basic', 'Validación rápida', 'Quick ID Check'],
        ]);
    });

    it('resolves Colombia citizen tiers preferring premium ID-only variants and deduplicating fallbacks', () => {
        const catalog = buildSimplePackCatalog({
            availableFeatures: CO_CATALOG,
            countries: ['Colombia'],
            entities: ['citizen'],
        });

        expect(catalog.mode).toBe('co_citizen');
        expect(catalog.showUseCases).toBe(true);

        const basic = catalog.tiers.find((t) => t.id === 'basic')!;
        expect(basic.features.map((f) => f.code)).toEqual(['colombia_api_identity_lookup_premium']);
        expect(basic.estimatedUsd).toBeCloseTo(0.08, 3);

        const standard = catalog.tiers.find((t) => t.id === 'standard')!;
        expect(standard.features.map((f) => f.code)).toContain('colombia_api_police_rnmc_premium');
        expect(standard.features.map((f) => f.code)).not.toContain('colombia_api_police_rnmc');
        expect(standard.features.map((f) => f.code)).not.toContain('world_api_ofac');
        expect(standard.sourceCount).toBe(9);

        const full = catalog.tiers.find((t) => t.id === 'full')!;
        const fullCodes = full.features.map((f) => f.code);
        expect(fullCodes).toContain('colombia_inpec_lookup');
        expect(fullCodes).toContain('world_api_ofac');
        // world_api_adverse_media is used as fallback for compliance_local AND in global_watchlists,
        // so it must only appear once in full tier.
        expect(fullCodes.filter((c) => c === 'world_api_adverse_media')).toHaveLength(1);
    });

    it('falls back identity_core when premium identity lookup is absent', () => {
        const withoutPremium = CO_CATALOG.filter((f) => f.code !== 'colombia_api_identity_lookup_premium');
        const catalog = buildSimplePackCatalog({
            availableFeatures: withoutPremium,
            countries: ['co'],
            entities: ['citizen'],
        });
        const basic = catalog.tiers.find((t) => t.id === 'basic')!;
        expect(basic.features.map((f) => f.code)).toEqual(['colombia_api_identity_lookup']);
        expect(basic.estimatedUsd).toBeCloseTo(0.05, 3);
    });

    it('builds dynamic category bundles for non-CO countries and excludes high-friction endpoints from defaults', () => {
        const mxFeatures: PricedFeature[] = [
            makeFeature({
                _id: 'mx-curp',
                code: 'mexico_api_curp',
                name: 'CURP Lookup',
                country: 'Mexico',
                baseCategory: 'identity',
                smartCheckPrice: 0.05,
                dependencies: [{ field: 'documentNumber', required: true }],
            }),
            makeFeature({
                _id: 'mx-judicial',
                code: 'mexico_api_judicial_check',
                name: 'Judicial Mexico',
                country: 'Mexico',
                baseCategory: 'judicial',
                smartCheckPrice: 0.1,
                dependencies: [{ field: 'documentNumber', required: true }],
            }),
            makeFeature({
                _id: 'mx-case',
                code: 'mexico_api_case_by_number',
                name: 'Case by Process Number',
                country: 'Mexico',
                baseCategory: 'judicial',
                smartCheckPrice: 0.1,
                dependencies: [{ field: 'processNumber', required: true }],
            }),
            makeFeature({
                _id: 'mx-request-code',
                code: 'mexico_api_receipt',
                name: 'Receipt Verification',
                country: 'Mexico',
                baseCategory: 'other',
                smartCheckPrice: 0.1,
                dependencies: [
                    { field: 'requestCode', required: true },
                    { field: 'securityCode', required: true },
                ],
            }),
            CO_CATALOG.find((f) => f.code === 'world_api_ofac')!,
        ];

        const catalog = buildSimplePackCatalog({
            availableFeatures: mxFeatures,
            countries: ['Mexico'],
            entities: ['citizen'],
        });

        expect(catalog.mode).toBe('dynamic');
        expect(catalog.blocks.map((b) => b.id)).toEqual(['identity', 'background', 'watchlists_media']);
        expect(catalog.tiers.find((t) => t.id === 'basic')!.features.map((f) => f.code)).toEqual([
            'mexico_api_curp',
        ]);
        expect(catalog.tiers.find((t) => t.id === 'standard')!.features.map((f) => f.code)).toEqual([
            'mexico_api_curp',
            'mexico_api_judicial_check',
        ]);
        const fullCodes = catalog.tiers.find((t) => t.id === 'full')!.features.map((f) => f.code);
        expect(fullCodes).toEqual(['mexico_api_curp', 'mexico_api_judicial_check', 'world_api_ofac']);
        expect(fullCodes).not.toContain('mexico_api_case_by_number');
        expect(fullCodes).not.toContain('mexico_api_receipt');
    });

    it('hides citizen use-case pills for vehicle-only flows', () => {
        const vehicleFeatures: PricedFeature[] = [
            makeFeature({
                _id: 'veh-1',
                code: 'colombia_api_runt_vehicle_by_plate_only',
                name: 'RUNT Vehicle',
                baseCategory: 'transit',
                dependencies: [{ field: 'plate', required: true }],
            }),
        ];
        const catalog = buildSimplePackCatalog({
            availableFeatures: vehicleFeatures,
            countries: ['Colombia'],
            entities: ['vehicle'],
        });
        expect(catalog.mode).toBe('dynamic');
        expect(catalog.showUseCases).toBe(false);
        expect(catalog.blocks[0].id).toBe('vehicle_registry');
    });

    it('auto-chains multi-mode watchlists by fullName and INPEC by firstSurname from identity lookup with zero extra seeds', () => {
        const selected = [
            CO_CATALOG.find((f) => f.code === 'colombia_api_identity_lookup_premium')!,
            CO_CATALOG.find((f) => f.code === 'colombia_special_api_police_identity_lookup')!,
            CO_CATALOG.find((f) => f.code === 'colombia_inpec_lookup')!,
            CO_CATALOG.find((f) => f.code === 'world_api_ofac')!,
            CO_CATALOG.find((f) => f.code === 'world_api_adverse_media')!,
        ];
        const profiles = Object.fromEntries(selected.map((f) => [f._id, chainProfileForFeature(f)]));
        const graph = autoChainSimpleFlow(selected, profiles);

        expect(queryModeFor(graph, 'f-ofac')).toBe('byName');
        expect(incomingEdgeForField(graph, 'f-ofac', 'fullName')?.from).toBe('f-id-premium');
        expect(incomingEdgeForField(graph, 'f-adverse-world', 'fullName')?.from).toBe('f-id-premium');
        expect(incomingEdgeForField(graph, 'f-inpec', 'firstSurname')?.from).toBe('f-id-premium');

        // Optional shared fields must never be wired
        expect(incomingEdgeForField(graph, 'f-ofac', 'country')).toBeUndefined();
        expect(incomingEdgeForField(graph, 'f-ofac', 'lang')).toBeUndefined();
        expect(incomingEdgeForField(graph, 'f-adverse-world', 'includeFormer')).toBeUndefined();
        expect(incomingEdgeForField(graph, 'f-adverse-world', 'city')).toBeUndefined();

        // Only documentType & documentNumber are asked of the user!
        const seeds = flowSeedFields(graph, profiles);
        expect(seeds.sort()).toEqual(['documentNumber', 'documentType']);

        // Wires survive pruneInvalidEndpointWires cleanly (no false stale wire pruning)
        const pruned = pruneInvalidEndpointWires(graph, profiles);
        expect(pruned.dropped).toEqual([]);
    });

    it('picks compatible document queryMode for multi-mode endpoint when no fullName-producing node is present', () => {
        const docOnly = makeFeature({
            _id: 'f-doc-only',
            code: 'synthetic_doc_only_check',
            name: 'Doc-only background check',
            baseCategory: 'background_check',
            dependencies: [
                { field: 'documentType', required: true, enum: ['CC', 'CE'] },
                { field: 'documentNumber', required: true },
            ],
        });
        const selected = [docOnly, CO_CATALOG.find((f) => f.code === 'world_api_ofac')!];
        const profiles = Object.fromEntries(selected.map((f) => [f._id, chainProfileForFeature(f)]));
        const graph = autoChainSimpleFlow(selected, profiles);

        expect(queryModeFor(graph, 'f-ofac')).toBe('byDoc');
        expect(incomingEdgeForField(graph, 'f-ofac', 'documentNumber')?.from).toBe(FLOW_START_ID);
        expect(flowSeedFields(graph, profiles).sort()).toEqual(['documentNumber', 'documentType']);
    });

    it('detects extra input pitfalls and proposes simpler ID-only alternatives', () => {
        const idPremium = CO_CATALOG.find((f) => f.code === 'colombia_api_identity_lookup_premium')!;
        const rnmcBasic = CO_CATALOG.find((f) => f.code === 'colombia_api_police_rnmc')!;
        const inpec = CO_CATALOG.find((f) => f.code === 'colombia_inpec_lookup')!;

        // Case 1: RNMC basic requires fechaExpedicion -> suggests colombia_api_police_rnmc_premium
        const rnmcGraph = autoChainSimpleFlow([idPremium, rnmcBasic]);
        const rnmcPitfalls = detectSimpleFlowPitfalls(rnmcGraph, CO_CATALOG);
        expect(rnmcPitfalls).toHaveLength(1);
        expect(rnmcPitfalls[0].field).toBe('fechaExpedicion');
        expect(rnmcPitfalls[0].nodeId).toBe('f-rnmc-basic');
        expect(rnmcPitfalls[0].simplerAlternative?.replacement.code).toBe('colombia_api_police_rnmc_premium');

        // Case 2: INPEC alone (no identity lookup) flags firstSurname
        const inpecAloneGraph = autoChainSimpleFlow([inpec]);
        const inpecPitfalls = detectSimpleFlowPitfalls(inpecAloneGraph, CO_CATALOG);
        expect(inpecPitfalls).toHaveLength(1);
        expect(inpecPitfalls[0].field).toBe('firstSurname');
        expect(inpecPitfalls[0].nodeId).toBe('f-inpec');

        // Case 3: Clean standard pack has zero pitfalls
        const catalog = buildSimplePackCatalog({
            availableFeatures: CO_CATALOG,
            countries: ['Colombia'],
            entities: ['citizen'],
        });
        const standardGraph = autoChainSimpleFlow(catalog.tiers.find((t) => t.id === 'standard')!.features);
        expect(detectSimpleFlowPitfalls(standardGraph, CO_CATALOG)).toEqual([]);
    });

    it('distinguishes simple auto-chained flows from custom advanced flows and matches active tiers', () => {
        const catalog = buildSimplePackCatalog({
            availableFeatures: CO_CATALOG,
            countries: ['Colombia'],
            entities: ['citizen'],
        });
        const fullTier = catalog.tiers.find((t) => t.id === 'full')!;
        const simpleGraph = autoChainSimpleFlow(fullTier.features);

        expect(isCustomAdvancedFlowGraph(simpleGraph)).toBe(false);
        expect(matchActiveSimpleTier(catalog, fullTier.features.map((f) => f._id))).toBe('full');
        expect(activeBlockIdsForSelection(catalog, fullTier.features.map((f) => f._id))).toContain(
            'global_watchlists'
        );

        const withFixed = setFixedValue(simpleGraph, 'f-police', 'documentType', 'CC');
        expect(isCustomAdvancedFlowGraph(withFixed)).toBe(true);

        const withCustomWire = connectPorts(simpleGraph, 'f-police', 'documentNumber', 'f-bdme', 'documentNumber');
        expect(isCustomAdvancedFlowGraph(withCustomWire)).toBe(true);
    });
});
