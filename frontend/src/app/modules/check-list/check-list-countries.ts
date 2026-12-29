import { POSTMAN_COUNTRY_ISO, canonicalPostmanCountryName } from '../postman/postman-country.util';

const isNamedCountry = (value: string | undefined): value is string => {
    const country = value?.trim();
    if (!country) return false;
    const normalized = country.toLowerCase();
    return normalized !== 'world' && normalized !== 'global';
};

/** One entry per country: "UK", "Great Britain" and "United Kingdom" all become "United Kingdom". */
export const listCheckListCountries = (rows: Array<{ country?: string }>): string[] => {
    const names = new Set<string>();
    for (const row of rows) {
        if (isNamedCountry(row.country)) names.add(canonicalPostmanCountryName(row.country));
    }
    for (const name of Object.keys(POSTMAN_COUNTRY_ISO)) {
        if (isNamedCountry(name)) names.add(canonicalPostmanCountryName(name));
    }
    return [...names].sort((a, b) => a.localeCompare(b));
};
