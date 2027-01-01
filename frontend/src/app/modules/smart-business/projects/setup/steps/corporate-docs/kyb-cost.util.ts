/**
 * What the live checks of one company cost, in credits, at list price.
 *
 * Mirrors which checks the server runs and on whom
 * (`verifik-backend/Repositories/BusinessRegistration/config/kyb-checks.catalog.js`). Keep both in sync.
 */

interface LiveCheck {
    /** Lowercase country name. Without one, it runs for every country. */
    country?: string;
    price: number;
    /** `registry` finds the company by its tax number. The lists hold companies, people or both. */
    runsOn: 'registry' | 'company' | 'person' | 'both';
}

const registry = (country: string, price: number): LiveCheck => ({ country, price, runsOn: 'registry' });
const list = (runsOn: 'company' | 'person' | 'both', price: number, country?: string): LiveCheck => ({ country, price, runsOn });

const LIVE_CHECKS: Record<string, LiveCheck> = {
    colombia_api_rues_full_v3: registry('colombia', 0.4),
    colombia_api_dian: registry('colombia', 0.3),
    brasil_api_company_lookup: registry('brazil', 0.3),
    chile_api_business_lookup: registry('chile', 0.4),
    peru_api_company_lookup_v3: registry('peru', 0.3),
    panama_api_business_lookup: registry('panama', 1),
    ecuador_api_company_lookup_v3: registry('ecuador', 0.3),
    spain_api_company_lookup: registry('spain', 0.3),
    argentina_api_company_lookup: registry('argentina', 0.3),
    costa_rica_api_business_lookup: registry('costa rica', 0.3),

    colombia_api_dian_proveedores_ficticios: list('company', 0.2, 'colombia'),
    colombia_api_supersociedades_siis: list('company', 0.2, 'colombia'),
    colombia_api_superfinanciera_concordatos: list('company', 0.2, 'colombia'),
    colombia_api_supersolidaria_sanciones: list('company', 0.2, 'colombia'),
    colombia_pep_lookup: list('person', 0.3, 'colombia'),
    argentina_api_pep: list('person', 0.2, 'argentina'),
    brazil_api_pep: list('person', 0.2, 'brazil'),
    ca_api_pep: list('person', 0.2, 'canada'),
    chile_api_pep: list('person', 0.2, 'chile'),
    cr_api_pep: list('person', 0.2, 'costa rica'),
    ec_api_pep: list('person', 0.2, 'ecuador'),
    es_api_pep: list('person', 0.2, 'spain'),
    mx_api_pep: list('person', 0.2, 'mexico'),
    panama_api_pep: list('person', 0.2, 'panama'),
    peru_api_pep: list('person', 0.2, 'peru'),
    world_api_sam_exclusions: list('both', 0.05, 'united states'),
    world_api_fincen_special_measures: list('both', 0.05, 'united states'),

    world_api_ofac: list('both', 0.3),
    world_api_csl: list('both', 0.1),
    world_api_eu_fsf: list('both', 0.1),
    world_api_ofsi: list('both', 0.1),
    world_api_world_bank: list('both', 0.1),
    world_api_iadb: list('both', 0.1),
    world_api_us_terrorists: list('both', 0.1),
    world_api_eu_terrorists: list('both', 0.1),
    world_api_sec: list('both', 0.1),
    world_api_health_exclusions: list('both', 0.1),
    world_api_offshore_leaks: list('both', 0.1),
    world_api_onu: list('person', 0.3),
    world_api_interpol: list('person', 0.3),
    world_api_fbi: list('person', 0.3),
    world_api_dea: list('person', 0.3),
    world_api_europol: list('person', 0.3),
    world_api_dss_most_wanted: list('person', 0.1),
    world_api_secret_service: list('person', 0.1),
    world_api_cia_world_leaders: list('person', 0.1),
};

/** People in the example: a legal representative and one more owner. */
export const KYB_COST_PEOPLE = 2;

export interface KybLiveCost {
    companyLists: { amount: number; count: number };
    country: string;
    /** For each person. */
    personLists: { amount: number; count: number };
    /** null: no chosen registry finds a company of this country by its tax number. */
    registry: number | null;
    total: number;
}

export interface KybLivePrice {
    amount: number;
    runsOn: LiveCheck['runsOn'];
}

const round = (value: number): number => Math.round(value * 100) / 100;

const plain = (country: string): string =>
    country
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase();

/** Whether the server can run the check. The others stay with the reviewer. */
export const runsLive = (code: string): boolean => code in LIVE_CHECKS;

/** What one check costs, or null when a reviewer does it. */
export const kybLivePrice = (code: string): KybLivePrice | null =>
    runsLive(code) ? { amount: LIVE_CHECKS[code].price, runsOn: LIVE_CHECKS[code].runsOn } : null;

/** The most that a company of `country` can cost: its registry answers once, and each list is asked once for each subject. */
export const kybLiveCost = (endpoints: string[], country: string, people = KYB_COST_PEOPLE): KybLiveCost => {
    const checks = [...new Set(endpoints)]
        .map((code) => LIVE_CHECKS[code])
        .filter((check) => check && (!check.country || check.country === plain(country)));
    const registries = checks.filter((check) => check.runsOn === 'registry').map((check) => check.price);
    const sumOf = (subject: 'company' | 'person') => {
        const lists = checks.filter((check) => check.runsOn === subject || check.runsOn === 'both');

        return { amount: round(lists.reduce((total, check) => total + check.price, 0)), count: lists.length };
    };
    const companyLists = sumOf('company');
    const personLists = sumOf('person');
    // The next registry is only asked when the one before had no answer, and that is free.
    const registryPrice = registries.length ? Math.max(...registries) : null;

    return {
        companyLists,
        country,
        personLists,
        registry: registryPrice,
        total: round((registryPrice ?? 0) + companyLists.amount + personLists.amount * people),
    };
};
