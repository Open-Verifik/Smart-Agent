import { describe, expect, it } from 'vitest';
import {
    attachColombiaCedulaPremiumPricing,
    COLOMBIA_CEDULA_CODE,
    COLOMBIA_CEDULA_PREMIUM_CODE,
    DYNAMIC_QUERY_PREMIUM,
    hasDynamicQueryPriceRange,
    isDynamicQueryPremiumAdjustment,
    isSanctionsDocumentBilledEndpoint,
    WORLD_CSL_CODE,
    WORLD_CSL_DOCUMENT_CODE,
    WORLD_ONU_CODE,
    WORLD_ONU_DOCUMENT_CODE,
} from './postman-billing.util';
import { isUnlistedPostmanFeature, POSTMAN_UNLISTED_FEATURE_CODES } from './postman-feature-shape.util';
import { ApiEndpoint } from './postman.types';

const makeEndpoint = (code: string, estimatedCost: number): ApiEndpoint =>
    ({
        code,
        estimatedCost,
    }) as ApiEndpoint;

describe('postman-billing.util ONU/CSL document billing', () => {
    it('hides companion ONU/CSL document feature codes from the explorer sidebar', () => {
        expect(POSTMAN_UNLISTED_FEATURE_CODES.has(COLOMBIA_CEDULA_PREMIUM_CODE)).toBe(true);
        expect(POSTMAN_UNLISTED_FEATURE_CODES.has(WORLD_ONU_DOCUMENT_CODE)).toBe(true);
        expect(POSTMAN_UNLISTED_FEATURE_CODES.has(WORLD_CSL_DOCUMENT_CODE)).toBe(true);
        expect(isUnlistedPostmanFeature({ code: WORLD_ONU_DOCUMENT_CODE })).toBe(true);
        expect(isUnlistedPostmanFeature({ code: WORLD_CSL_DOCUMENT_CODE })).toBe(true);
        expect(isUnlistedPostmanFeature({ code: WORLD_ONU_CODE })).toBe(false);
        expect(isUnlistedPostmanFeature({ code: WORLD_CSL_CODE })).toBe(false);
    });

    it('attaches dynamic document pricing to ONU and CSL alongside Colombia Cedula', () => {
        const endpoints = [
            makeEndpoint(COLOMBIA_CEDULA_CODE, 0.2),
            makeEndpoint(WORLD_ONU_CODE, 0.1),
            makeEndpoint(WORLD_CSL_CODE, 0.1),
            makeEndpoint('world_api_ofac', 0.1),
        ];
        const featureList = [
            { code: COLOMBIA_CEDULA_PREMIUM_CODE, price: 0.4 },
            { code: WORLD_ONU_DOCUMENT_CODE, price: 0.3 },
            { code: WORLD_CSL_DOCUMENT_CODE, price: 0.3 },
        ];

        const updated = attachColombiaCedulaPremiumPricing(endpoints, featureList);
        const onu = updated.find((ep) => ep.code === WORLD_ONU_CODE);
        const csl = updated.find((ep) => ep.code === WORLD_CSL_CODE);
        const cedula = updated.find((ep) => ep.code === COLOMBIA_CEDULA_CODE);
        const ofac = updated.find((ep) => ep.code === 'world_api_ofac');

        expect(cedula?.estimatedPremiumCost).toBe(0.4);
        expect(cedula?.dynamicQueryPricing?.premiumFeatureCode).toBe(COLOMBIA_CEDULA_PREMIUM_CODE);
        expect(onu?.estimatedPremiumCost).toBe(0.3);
        expect(onu?.dynamicQueryPricing?.premiumFeatureCode).toBe(WORLD_ONU_DOCUMENT_CODE);
        expect(csl?.estimatedPremiumCost).toBe(0.3);
        expect(csl?.dynamicQueryPricing?.premiumFeatureCode).toBe(WORLD_CSL_DOCUMENT_CODE);
        expect(ofac?.estimatedPremiumCost).toBeUndefined();

        expect(isSanctionsDocumentBilledEndpoint(onu)).toBe(true);
        expect(isSanctionsDocumentBilledEndpoint(csl)).toBe(true);
        expect(isSanctionsDocumentBilledEndpoint(cedula)).toBe(false);

        expect(hasDynamicQueryPriceRange(cedula)).toBe(true);
        expect(hasDynamicQueryPriceRange(onu)).toBe(true);
        expect(hasDynamicQueryPriceRange(csl)).toBe(true);
        expect(hasDynamicQueryPriceRange(ofac)).toBe(false);
    });

    it('detects dynamic query billing adjustments for ONU and CSL document codes', () => {
        expect(
            isDynamicQueryPremiumAdjustment({
                code: WORLD_ONU_DOCUMENT_CODE,
                billingStandardCost: 0.1,
                cost: 0.3,
            })
        ).toBe(true);
        expect(
            isDynamicQueryPremiumAdjustment({
                code: WORLD_CSL_DOCUMENT_CODE,
                billingStandardCost: 0.1,
                cost: 0.3,
            })
        ).toBe(true);
        expect(
            isDynamicQueryPremiumAdjustment({
                billingAdjustmentType: DYNAMIC_QUERY_PREMIUM,
                cost: 0.3,
            })
        ).toBe(true);
        expect(
            isDynamicQueryPremiumAdjustment({
                code: WORLD_ONU_CODE,
                billingStandardCost: 0.1,
                cost: 0.1,
            })
        ).toBe(false);
    });
});
