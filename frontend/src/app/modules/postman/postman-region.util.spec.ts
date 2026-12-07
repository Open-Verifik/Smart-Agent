import { describe, expect, it } from 'vitest';
import { POSTMAN_COUNTRY_ISO } from './postman-country.util';
import {
    POSTMAN_REGIONS,
    resolvePostmanCategoryIcon,
    resolvePostmanCountryRegion,
} from './postman-region.util';

describe('postman-region.util', () => {
    it('maps every canonical country in POSTMAN_COUNTRY_ISO to a valid region', () => {
        const validRegions = new Set(POSTMAN_REGIONS.map((r) => r.id));

        for (const [country, iso] of Object.entries(POSTMAN_COUNTRY_ISO)) {
            const region = resolvePostmanCountryRegion(country);
            expect(validRegions.has(region)).toBe(true);
            if (iso === 'world') {
                expect(region).toBe('global');
            } else {
                expect(region).not.toBe('global');
            }
        }
    });

    it('resolves key markets to expected geographic regions', () => {
        expect(resolvePostmanCountryRegion('Colombia')).toBe('latam');
        expect(resolvePostmanCountryRegion('Mexico')).toBe('latam');
        expect(resolvePostmanCountryRegion('United States')).toBe('north_america');
        expect(resolvePostmanCountryRegion('Spain')).toBe('europe');
        expect(resolvePostmanCountryRegion('Singapore')).toBe('apac');
        expect(resolvePostmanCountryRegion('United Arab Emirates')).toBe('mea');
        expect(resolvePostmanCountryRegion('world')).toBe('global');
    });

    it('maps catalog categories to monochrome Material icon identifiers', () => {
        expect(resolvePostmanCategoryIcon('IDENTITY_VALIDATION')).toBe('badge');
        expect(resolvePostmanCategoryIcon('transit')).toBe('directions_car');
        expect(resolvePostmanCategoryIcon('background_check')).toBe('verified_user');
        expect(resolvePostmanCategoryIcon('business')).toBe('domain');
        expect(resolvePostmanCategoryIcon('BIOMETRICS_APIS')).toBe('fingerprint');
        expect(resolvePostmanCategoryIcon('voting')).toBe('how_to_vote');
        expect(resolvePostmanCategoryIcon('professional_license')).toBe('workspace_premium');
        expect(resolvePostmanCategoryIcon('')).toBe('api');
    });
});
