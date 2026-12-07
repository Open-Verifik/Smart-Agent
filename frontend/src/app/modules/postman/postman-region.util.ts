import { countryNameToIso } from './postman-country.util';

export type PostmanRegionId =
    | 'all'
    | 'global'
    | 'latam'
    | 'north_america'
    | 'europe'
    | 'apac'
    | 'mea';

export interface PostmanRegionMeta {
    id: PostmanRegionId;
    i18nKey: string;
    fallbackLabel: string;
}

export const POSTMAN_REGIONS: readonly PostmanRegionMeta[] = [
    { id: 'all', i18nKey: 'postman.regions.all', fallbackLabel: 'All' },
    { id: 'global', i18nKey: 'postman.regions.global', fallbackLabel: 'Global' },
    { id: 'latam', i18nKey: 'postman.regions.latam', fallbackLabel: 'Latin America' },
    { id: 'north_america', i18nKey: 'postman.regions.northAmerica', fallbackLabel: 'North America' },
    { id: 'europe', i18nKey: 'postman.regions.europe', fallbackLabel: 'Europe' },
    { id: 'apac', i18nKey: 'postman.regions.apac', fallbackLabel: 'Asia & Pacific' },
    { id: 'mea', i18nKey: 'postman.regions.mea', fallbackLabel: 'Middle East & Africa' },
] as const;

const ISO_TO_REGION: Readonly<Record<string, Exclude<PostmanRegionId, 'all'>>> = {
    world: 'global',

    // Latin America & Caribbean
    ar: 'latam',
    bo: 'latam',
    br: 'latam',
    cl: 'latam',
    co: 'latam',
    cr: 'latam',
    cu: 'latam',
    do: 'latam',
    ec: 'latam',
    gt: 'latam',
    hn: 'latam',
    jm: 'latam',
    mx: 'latam',
    ni: 'latam',
    pa: 'latam',
    pe: 'latam',
    pr: 'latam',
    py: 'latam',
    sv: 'latam',
    tt: 'latam',
    uy: 'latam',
    ve: 'latam',

    // North America
    ca: 'north_america',
    us: 'north_america',

    // Europe
    at: 'europe',
    be: 'europe',
    bg: 'europe',
    by: 'europe',
    ch: 'europe',
    cy: 'europe',
    cz: 'europe',
    de: 'europe',
    dk: 'europe',
    ee: 'europe',
    es: 'europe',
    eu: 'europe',
    fi: 'europe',
    fr: 'europe',
    gb: 'europe',
    ge: 'europe',
    gg: 'europe',
    gr: 'europe',
    hr: 'europe',
    hu: 'europe',
    ie: 'europe',
    im: 'europe',
    is: 'europe',
    it: 'europe',
    lt: 'europe',
    lu: 'europe',
    lv: 'europe',
    mc: 'europe',
    md: 'europe',
    mt: 'europe',
    nl: 'europe',
    no: 'europe',
    pl: 'europe',
    pt: 'europe',
    ro: 'europe',
    rs: 'europe',
    ru: 'europe',
    se: 'europe',
    si: 'europe',
    sk: 'europe',
    tr: 'europe',
    ua: 'europe',

    // Asia & Pacific
    au: 'apac',
    az: 'apac',
    cn: 'apac',
    hk: 'apac',
    id: 'apac',
    in: 'apac',
    jp: 'apac',
    kg: 'apac',
    kr: 'apac',
    kz: 'apac',
    my: 'apac',
    np: 'apac',
    nz: 'apac',
    ph: 'apac',
    pk: 'apac',
    sg: 'apac',
    th: 'apac',
    tw: 'apac',
    vn: 'apac',

    // Middle East & Africa
    ae: 'mea',
    eg: 'mea',
    il: 'mea',
    ir: 'mea',
    ke: 'mea',
    ma: 'mea',
    ng: 'mea',
    ps: 'mea',
    qa: 'mea',
    sa: 'mea',
    za: 'mea',
};

/**
 * Resolves a country name or ISO code to its geographic region for the Country Atlas.
 */
export function resolvePostmanCountryRegion(
    country: string | null | undefined
): Exclude<PostmanRegionId, 'all'> {
    const iso = countryNameToIso(country);
    if (!iso) {
        return 'global';
    }
    return ISO_TO_REGION[iso] ?? 'global';
}

/**
 * Returns a clean monochrome Material icon name for a Postman endpoint category.
 */
export function resolvePostmanCategoryIcon(category: string | null | undefined): string {
    const key = (category || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
    if (!key) return 'api';

    if (
        key.includes('identity') ||
        key === 'verification' ||
        key === 'look_ups' ||
        key === 'search'
    ) {
        return 'badge';
    }
    if (key.includes('transit') || key.includes('vehicle') || key.includes('autodata')) {
        return 'directions_car';
    }
    if (key.includes('background') || key === 'pep' || key.includes('watchlist')) {
        return 'verified_user';
    }
    if (key.includes('judicial') || key.includes('legal') || key.includes('military')) {
        return 'gavel';
    }
    if (key.includes('business') || key.includes('company')) {
        return 'domain';
    }
    if (
        key.includes('biometric') ||
        key.includes('face') ||
        key.includes('antispoof') ||
        key === 'ocr'
    ) {
        return 'fingerprint';
    }
    if (key.includes('voting')) {
        return 'how_to_vote';
    }
    if (key.includes('license') || key.includes('certificate') || key.includes('data_sheet')) {
        return 'workspace_premium';
    }
    if (key.includes('auth')) {
        return 'vpn_key';
    }
    if (key.includes('finance') || key.includes('payment') || key.includes('usage')) {
        return 'payments';
    }
    if (key.includes('health') || key.includes('covid')) {
        return 'medical_services';
    }
    if (key.includes('email') || key.includes('messag')) {
        return 'mail';
    }
    return 'api';
}
