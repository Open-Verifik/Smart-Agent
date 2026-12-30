import { describe, expect, it } from 'vitest';
import { KYB_COUNTRY_CHECKS, KYB_DEFAULT_CHECK_ENDPOINTS, KYB_INTERNATIONAL_CHECKS } from './kyb-check-catalog.util';
import { kybLiveCost, kybLivePrice, runsLive } from './kyb-cost.util';

describe('kybLiveCost', () => {
    it('adds the registry, the company and each person once', () => {
        expect(kybLiveCost(KYB_DEFAULT_CHECK_ENDPOINTS, 'Colombia')).toEqual({
            companyLists: { amount: 0.3, count: 1 },
            country: 'Colombia',
            personLists: { amount: 0.6, count: 2 },
            registry: 0.4,
            total: 1.9,
        });
    });

    it('counts a check chosen twice once, and none of another country', () => {
        expect(kybLiveCost(['world_api_csl', 'world_api_csl', 'panama_api_business_lookup'], 'Perú').total).toBe(0.3);
        expect(kybLiveCost(['panama_api_business_lookup'], 'Panamá').total).toBe(1);
    });

    it('says when a country has no lookup by tax number, instead of a price', () => {
        const mexico = kybLiveCost(['mexico_api_company', 'mexico_api_rfc_lookup', 'world_api_ofac'], 'México');

        expect(mexico.registry).toBeNull();
        expect(mexico.total).toBe(0.9);
    });

    it('leaves with the reviewer only the checks that need data the company does not give', () => {
        const offered = [...Object.values(KYB_COUNTRY_CHECKS).flat(), ...KYB_INTERNATIONAL_CHECKS].map(({ value }) => value);

        expect(offered.filter((code) => !runsLive(code)).sort()).toEqual([
            'canada_api_company',
            'chile_api_taxpayer_lookup',
            'colombia_api_dian_invoicer',
            'mexico_api_company',
            'mexico_api_rfc_lookup',
            'spain_api_tax_id_validate',
            'usa_api_company',
            'world_api_gleif_lei',
        ]);
    });

    it('prices one check, and none that a reviewer does', () => {
        expect(kybLivePrice('world_api_ofac')).toEqual({ amount: 0.3, runsOn: 'both' });
        expect(kybLivePrice('mexico_api_company')).toBeNull();
    });
});
