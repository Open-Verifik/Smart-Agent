import { describe, expect, it } from 'vitest';
import { listCheckListCountries } from './check-list-countries';
import { countryNameToIso } from '../postman/postman-country.util';
import { ApiEndpoint } from '../postman/postman.types';

const endpoint = (country: string): ApiEndpoint =>
    ({
        id: country,
        label: country,
        method: 'GET',
        url: '/',
        country,
    }) as ApiEndpoint;

describe('listCheckListCountries', () => {
    it('keeps named countries and drops world/global', () => {
        const countries = listCheckListCountries([
            endpoint('Colombia'),
            endpoint('world'),
            endpoint('Global'),
        ]);
        expect(countries).toContain('Colombia');
        expect(countries).not.toContain('world');
        expect(countries).not.toContain('Global');
    });

    it('lists each country once, whatever name the catalog uses', () => {
        const countries = listCheckListCountries([
            endpoint('República Dominicana'),
            endpoint('UK'),
            endpoint('USA'),
        ]);
        const isos = countries.map((name) => countryNameToIso(name));
        expect(new Set(isos).size).toBe(countries.length);
        expect(countries).toEqual(expect.arrayContaining(['Dominican Republic', 'United Kingdom', 'United States']));
        expect(countries).not.toContain('República Dominicana');
    });
});
