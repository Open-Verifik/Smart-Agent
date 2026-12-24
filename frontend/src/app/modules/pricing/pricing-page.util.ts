import {
    MIN_FEATURE_PRICE,
    applyApiRequestDiscountToBasePrice,
} from '../subscription-plans/subscription-plan-benefits.util';
import { AppFeature, ChangesInPrice, SubscriptionPlan } from '../subscription-plans/subscription-plan.types';

export const DEFAULT_BASE_REQUEST_PRICE = 0.3;

const VIGENCIA_CODE = 'colombia_api_identity_lookup_vigencia';
const VIGENCIA_TIER_FLOOR = {
    basic: 0.08,
    plus: 0.06,
    business: 0.04,
    enterprise: 0.02,
} as const;

export function applyVigenciaPlanFloor(
    featureCode: string | undefined,
    planCode: string | undefined,
    price: number
): number {
    if (featureCode !== VIGENCIA_CODE) return price;
    const code = String(planCode || '').toLowerCase();
    let floor: number = VIGENCIA_TIER_FLOOR.enterprise;
    if (code.includes('enterprise')) floor = VIGENCIA_TIER_FLOOR.enterprise;
    else if (code.includes('business')) floor = VIGENCIA_TIER_FLOOR.business;
    else if (code.includes('plus')) floor = VIGENCIA_TIER_FLOOR.plus;
    else if (code.includes('basic')) floor = VIGENCIA_TIER_FLOOR.basic;
    return Math.max(price, floor);
}

export interface NormalizedPublicPlan extends SubscriptionPlan {
    displayName: string;
    apiDiscount?: ChangesInPrice;
}

export function normalizePlanList(
    plans: SubscriptionPlan[],
    interval: 'month' | 'year'
): NormalizedPublicPlan[] {
    const seen = new Set<string>();
    const filtered: NormalizedPublicPlan[] = [];

    for (const plan of plans || []) {
        if (!plan || plan.interval !== interval) continue;
        const id = String(plan._id || plan.code || '');
        if (!id || seen.has(id)) continue;
        seen.add(id);

        const withDisplay = plan as SubscriptionPlan & { displayName?: string };
        const apiDiscount = plan.changesInPrices?.find((c) => c.group === 'apiRequest');
        filtered.push({
            ...plan,
            displayName: withDisplay.displayName || plan.name,
            discount: apiDiscount,
            apiDiscount,
        });
    }

    return filtered.sort((a, b) => (a.amount || 0) - (b.amount || 0));
}

export function getFeatureBasePrice(
    feature: Pick<AppFeature, 'price' | 'smartCheckPrice'>,
    plan?: Pick<SubscriptionPlan, 'isSmartcheck'> | null
): number {
    if (plan?.isSmartcheck && typeof feature.smartCheckPrice === 'number') {
        return feature.smartCheckPrice;
    }
    return typeof feature.price === 'number' ? feature.price : 0;
}

export function computeCatalogPriceForPlan(
    feature: Pick<AppFeature, 'price' | 'smartCheckPrice' | 'code' | 'group' | 'baseCategory'>,
    plan?: Pick<SubscriptionPlan, 'code' | 'isSmartcheck' | 'discount' | 'changesInPrices'> | null
): number {
    const base = getFeatureBasePrice(feature, plan);
    if (!plan) return Math.max(0, base);

    const changes = plan.changesInPrices || [];
    let codePrice: number | null = null;
    let codeSmartCheckPrice: number | null = null;
    let genericPrice: number | null = null;

    for (const change of changes) {
        if (!change || change.active === false) continue;
        const isCodeMatch =
            (Array.isArray(change.codes) && Boolean(feature.code) && change.codes.includes(feature.code!)) ||
            (Boolean(change.code) && change.code === feature.code);
        const isGenericMatch =
            (Boolean(change.group) && change.group === (feature.group || 'apiRequest')) ||
            (Boolean(change.baseCategory) && change.baseCategory === feature.baseCategory);

        if (!isCodeMatch && !isGenericMatch) continue;

        const floor = base > 0 ? MIN_FEATURE_PRICE : 0;
        let effective = base;
        if (change.price != null && Number.isFinite(Number(change.price))) {
            effective = Math.max(floor, Number(change.price));
        } else if (change.discount != null) {
            effective = applyApiRequestDiscountToBasePrice(base, change);
        }

        if (isCodeMatch) {
            if (codePrice === null || effective < codePrice) {
                codePrice = effective;
                const scp = (change as { smartCheckPrice?: unknown }).smartCheckPrice;
                codeSmartCheckPrice =
                    scp != null && Number.isFinite(Number(scp)) ? Math.max(floor, Number(scp)) : null;
            }
        } else {
            genericPrice = Math.min(genericPrice === null ? base : genericPrice, effective);
        }
    }

    const finalFloor = base > 0 ? MIN_FEATURE_PRICE : 0;
    let resolvedPrice: number;
    if (codePrice !== null) {
        resolvedPrice = Math.max(
            finalFloor,
            plan.isSmartcheck && codeSmartCheckPrice !== null ? codeSmartCheckPrice : codePrice
        );
    } else if (genericPrice !== null) {
        resolvedPrice = Math.max(finalFloor, genericPrice);
    } else {
        resolvedPrice = applyApiRequestDiscountToBasePrice(base, plan.discount);
    }
    return applyVigenciaPlanFloor(feature.code, plan.code, resolvedPrice);
}

export function getPlanMonthlyBase(plan: Pick<SubscriptionPlan, 'amount' | 'interval'>): number {
    const amount = Number(plan.amount) || 0;
    if (!amount) return 0;
    return plan.interval === 'year' ? amount / 12 : amount;
}

export function getPlanEffectiveUnitRate(
    plan: Pick<SubscriptionPlan, 'discount' | 'changesInPrices'>,
    baseRate = DEFAULT_BASE_REQUEST_PRICE
): number {
    const change = plan.discount ?? plan.changesInPrices?.find((c) => c.group === 'apiRequest');
    return applyApiRequestDiscountToBasePrice(baseRate, change);
}

export function getPlanIncludedRequests(
    plan: Pick<SubscriptionPlan, 'amount' | 'interval' | 'discount' | 'changesInPrices'>,
    baseRate = DEFAULT_BASE_REQUEST_PRICE
): number {
    const monthlyBase = getPlanMonthlyBase(plan);
    const unitRate = getPlanEffectiveUnitRate(plan, baseRate);
    if (!Number.isFinite(unitRate) || unitRate <= 0) return 0;
    return Math.floor(monthlyBase / unitRate);
}

export function computeMonthlyTotalForVolume(
    plan: Pick<SubscriptionPlan, 'amount' | 'interval' | 'discount' | 'changesInPrices'>,
    requestsPerMonth: number,
    baseRate = DEFAULT_BASE_REQUEST_PRICE
): number {
    const monthlyBase = getPlanMonthlyBase(plan);
    const included = getPlanIncludedRequests(plan, baseRate);
    const extra = Math.max(0, requestsPerMonth - included);
    return monthlyBase + extra * getPlanEffectiveUnitRate(plan, baseRate);
}

export function getBestPlanIdForVolume(
    plans: NormalizedPublicPlan[],
    requestsPerMonth: number,
    baseRate = DEFAULT_BASE_REQUEST_PRICE
): string | null {
    if (!plans.length) return null;
    if (requestsPerMonth <= 0) {
        return plans[0]._id;
    }

    const paygTotal = requestsPerMonth * baseRate;
    let bestId: string | null = null;
    let bestTotal = paygTotal;

    for (const plan of plans) {
        const isStarter = /starter/i.test(plan.name) || (plan.amount ?? 0) <= 49;
        const included = getPlanIncludedRequests(plan, baseRate);
        if (isStarter && requestsPerMonth > included) continue;

        const total = computeMonthlyTotalForVolume(plan, requestsPerMonth, baseRate);
        if (total < bestTotal - 0.01) {
            bestTotal = total;
            bestId = plan._id;
        }
    }

    return bestId;
}

export function formatUsdUnit(price: number): string {
    if (!Number.isFinite(price) || price <= 0) return '$0.00';
    const rounded4 = Math.round(price * 10000) / 10000;
    if (rounded4 === 0) return '$0.00';
    const str4 = rounded4.toFixed(4);
    return str4.endsWith('0') ? `$${rounded4.toFixed(3)}` : `$${str4}`;
}

export function formatDiscountPill(change?: ChangesInPrice | null): string | null {
    if (!change || !change.discount || Number(change.discount) <= 0) return null;
    return change.type === 'amount'
        ? `−$${Number(change.discount).toFixed(2)}/req`
        : `−${Number(change.discount)}%`;
}

/**
 * Neutralizes CSV formula injection (Excel/Sheets) before quoting.
 */
export function escapeCsvCell(value: string | number | null | undefined): string {
    let text = String(value ?? '');
    if (/^[=+\-@\t\r]/.test(text)) {
        text = `'${text}`;
    }
    return `"${text.replace(/"/g, '""')}"`;
}

export function buildPricingCsv(
    features: AppFeature[],
    plans: NormalizedPublicPlan[]
): string {
    const header = [
        'Endpoint',
        'Code',
        'Country',
        'Category',
        'Path',
        'Pay-as-you-go (USD)',
        ...plans.map((p) => `${p.displayName || p.name} (USD)`),
    ];

    const rows = features.map((feature) => [
        feature.name || feature.code || '',
        feature.code || '',
        feature.country || '',
        feature.baseCategory || '',
        feature.url || '',
        formatUsdUnit(getFeatureBasePrice(feature, null)),
        ...plans.map((plan) => formatUsdUnit(computeCatalogPriceForPlan(feature, plan))),
    ]);

    return [header, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\r\n');
}

export interface StackModuleDef {
    id: string;
    labelKey: string;
    code?: string;
    defaultEnabled: boolean;
    prices: {
        payg: number;
        basic: number;
        plus: number;
        business: number;
        enterprise: number;
    };
}

export const KYC_STACK_MODULES: StackModuleDef[] = [
    {
        id: 'ocr',
        labelKey: 'pricingPage.stack.modules.ocr',
        code: 'ocr_scan_agent',
        defaultEnabled: true,
        prices: { payg: 0.07, basic: 0.06, plus: 0.05, business: 0.04, enterprise: 0.025 },
    },
    {
        id: 'liveness',
        labelKey: 'pricingPage.stack.modules.liveness',
        code: 'human-id-liveness-one-time',
        defaultEnabled: true,
        prices: { payg: 0.1, basic: 0.095, plus: 0.085, business: 0.075, enterprise: 0.07 },
    },
    {
        id: 'faceCompare',
        labelKey: 'pricingPage.stack.modules.faceCompare',
        code: 'face_recognition_compare',
        defaultEnabled: true,
        prices: { payg: 0.03, basic: 0.025, plus: 0.02, business: 0.015, enterprise: 0.01 },
    },
    {
        id: 'govId',
        labelKey: 'pricingPage.stack.modules.govId',
        code: 'identity_validation',
        defaultEnabled: false,
        prices: { payg: 0.3, basic: 0.25, plus: 0.2, business: 0.15, enterprise: 0.1 },
    },
    {
        id: 'aml',
        labelKey: 'pricingPage.stack.modules.aml',
        code: 'world_api_aml_screening',
        defaultEnabled: false,
        prices: { payg: 0.12, basic: 0.1, plus: 0.08, business: 0.06, enterprise: 0.04 },
    },
    {
        id: 'emailOtp',
        labelKey: 'pricingPage.stack.modules.emailOtp',
        code: 'communication_global_email_otp',
        defaultEnabled: false,
        prices: { payg: 0.01, basic: 0.008, plus: 0.006, business: 0.004, enterprise: 0.002 },
    },
];

export type TierPriceKey = 'payg' | 'basic' | 'plus' | 'business' | 'enterprise';

export function resolveTierPriceKey(
    plan?: Pick<SubscriptionPlan, 'code' | 'name'> | null
): TierPriceKey {
    const key = `${plan?.code || ''} ${plan?.name || ''}`.toLowerCase();
    if (key.includes('enterprise')) return 'enterprise';
    if (key.includes('business')) return 'business';
    if (key.includes('plus')) return 'plus';
    if (key.includes('basic')) return 'basic';
    return 'payg';
}

export function computeStackUnitTotal(
    enabledIds: ReadonlySet<string>,
    tierKey: TierPriceKey
): number {
    let total = 0;
    for (const mod of KYC_STACK_MODULES) {
        if (enabledIds.has(mod.id)) {
            total += mod.prices[tierKey];
        }
    }
    return Math.round(total * 10000) / 10000;
}

export function computeSavingsPercent(paygPrice: number, tierPrice: number): number {
    if (!Number.isFinite(paygPrice) || paygPrice <= 0) return 0;
    const pct = Math.round(((paygPrice - tierPrice) / paygPrice) * 100);
    return pct > 0 ? pct : 0;
}

export function getBlendedRateWhenOverIncluded(
    plan: Pick<SubscriptionPlan, 'amount' | 'interval' | 'discount' | 'changesInPrices'>,
    requestsPerMonth: number,
    baseRate = DEFAULT_BASE_REQUEST_PRICE
): number | null {
    if (!Number.isFinite(requestsPerMonth) || requestsPerMonth <= 0) return null;
    const included = getPlanIncludedRequests(plan, baseRate);
    if (!Number.isFinite(included) || requestsPerMonth <= included) return null;
    return computeMonthlyTotalForVolume(plan, requestsPerMonth, baseRate) / requestsPerMonth;
}

export function countryCodeToFlag(code?: string | null): string {
    const raw = (code || '').trim().toLowerCase();
    if (!raw || raw === 'world' || raw === 'global') return '🌐';
    const map: Record<string, string> = {
        argentina: 'AR',
        australia: 'AU',
        austria: 'AT',
        belarus: 'BY',
        belgium: 'BE',
        bolivia: 'BO',
        brazil: 'BR',
        brasil: 'BR',
        bulgaria: 'BG',
        canada: 'CA',
        chile: 'CL',
        china: 'CN',
        colombia: 'CO',
        'costa rica': 'CR',
        croatia: 'HR',
        cuba: 'CU',
        'czech republic': 'CZ',
        czechia: 'CZ',
        denmark: 'DK',
        dominican: 'DO',
        'dominican republic': 'DO',
        'republica dominicana': 'DO',
        ecuador: 'EC',
        egypt: 'EG',
        'el salvador': 'SV',
        estonia: 'EE',
        finland: 'FI',
        france: 'FR',
        germany: 'DE',
        greece: 'GR',
        guatemala: 'GT',
        honduras: 'HN',
        hungary: 'HU',
        iceland: 'IS',
        india: 'IN',
        indonesia: 'ID',
        ireland: 'IE',
        israel: 'IL',
        italy: 'IT',
        japan: 'JP',
        kenya: 'KE',
        latvia: 'LV',
        lithuania: 'LT',
        luxembourg: 'LU',
        malaysia: 'MY',
        mexico: 'MX',
        méxico: 'MX',
        morocco: 'MA',
        netherlands: 'NL',
        'new zealand': 'NZ',
        nicaragua: 'NI',
        nigeria: 'NG',
        norway: 'NO',
        panama: 'PA',
        panamá: 'PA',
        paraguay: 'PY',
        peru: 'PE',
        perú: 'PE',
        philippines: 'PH',
        poland: 'PL',
        portugal: 'PT',
        romania: 'RO',
        russia: 'RU',
        'saudi arabia': 'SA',
        singapore: 'SG',
        slovakia: 'SK',
        slovenia: 'SI',
        'south africa': 'ZA',
        'south korea': 'KR',
        korea: 'KR',
        spain: 'ES',
        españa: 'ES',
        sweden: 'SE',
        switzerland: 'CH',
        taiwan: 'TW',
        thailand: 'TH',
        turkey: 'TR',
        uae: 'AE',
        'united arab emirates': 'AE',
        ukraine: 'UA',
        'united kingdom': 'GB',
        uk: 'GB',
        usa: 'US',
        'united states': 'US',
        uruguay: 'UY',
        venezuela: 'VE',
        vietnam: 'VN',
    };
    const iso = raw.length === 2 ? raw.toUpperCase() : map[raw];
    if (!iso || iso.length !== 2 || !/^[A-Z]{2}$/.test(iso)) return '🌐';
    return String.fromCodePoint(
        0x1f1e6 + iso.charCodeAt(0) - 65,
        0x1f1e6 + iso.charCodeAt(1) - 65
    );
}
