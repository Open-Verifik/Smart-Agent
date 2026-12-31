import {
    computeCatalogPriceForPlan,
    computeMonthlyTotalForVolume,
    DEFAULT_BASE_REQUEST_PRICE,
    getPlanIncludedRequests,
    type NormalizedPublicPlan,
} from '../../pricing/pricing-page.util';
import type { AppFeature, ClientSubscription, SubscriptionPlan } from '../subscription-plan.types';

/** The checks a month for which one plan is the cheapest, and its part of the slider. */
export interface PlanSpan {
    plan: NormalizedPublicPlan;
    from: number;
    to: number;
}

export type PriceGroup = 'all' | 'used' | 'documents' | 'humanId' | 'vehicles' | 'smartAccess';

/** Shown until the account has used something. */
export const COMMON_PRODUCTS = [
    'colombia_api_identity_lookup',
    'colombia_api_vehicle_complete_by_plate',
    'world_api_ofac',
    'human-id-liveness-one-time',
    'ocr_scan_gpt',
];

const SMART_ACCESS_PRODUCTS = [
    'smart_access_mau',
    'human-id-active-user',
    'human-id-liveness-one-time',
    'communication_global_email_otp',
];

/** Smart Starter pays the prices without a plan, so it only makes sense up to the checks it includes. */
export const isStarter = (plan: Pick<SubscriptionPlan, 'name' | 'amount'>): boolean =>
    /starter/i.test(plan.name) || (plan.amount ?? 0) <= 49;

export const coversVolume = (plan: SubscriptionPlan, checks: number): boolean =>
    !isStarter(plan) || checks <= getPlanIncludedRequests(plan);

export const monthlyCost = (plan: SubscriptionPlan, checks: number): number =>
    computeMonthlyTotalForVolume(plan, checks);

export const costWithoutPlan = (checks: number): number => checks * DEFAULT_BASE_REQUEST_PRICE;

/** Cheapest plan for a number of checks; the smaller plan when two cost the same. */
export function cheapestPlan<T extends SubscriptionPlan>(plans: T[], checks: number): T | null {
    const able = plans.filter((plan) => coversVolume(plan, checks));

    return able.reduce<T | null>(
        (best, plan) =>
            best && monthlyCost(best, checks) <= monthlyCost(plan, checks) + 0.005 ? best : plan,
        null
    );
}

/** The most checks a month that an amount pays for, and the plan that gives them. */
export function checksForBudget<T extends SubscriptionPlan>(
    plans: T[],
    budget: number,
    max: number
): { checks: number; plan: T | null } {
    const paid = (cost: (checks: number) => number): number => {
        let [low, high] = [0, max];
        while (low < high) {
            const middle = Math.ceil((low + high) / 2);
            if (cost(middle) <= budget + 0.005) low = middle;
            else high = middle - 1;
        }
        return low;
    };
    let best: { checks: number; plan: T | null } = { checks: paid(costWithoutPlan), plan: null };
    for (const plan of plans) {
        if (monthlyCost(plan, 0) > budget + 0.005) continue;
        const checks = paid((count) =>
            coversVolume(plan, count) ? monthlyCost(plan, count) : Infinity
        );
        if (checks > best.checks) best = { checks, plan };
    }
    return best;
}

/** Splits 1…max into the stretch where each plan is the cheapest. A plan that never is gets none. */
export function planSpans(plans: NormalizedPublicPlan[], max: number): PlanSpan[] {
    const spans: PlanSpan[] = [];
    let from = 1;

    while (from <= max) {
        const plan = cheapestPlan(plans, from);
        if (!plan) break;

        // Plans are cheapest over one stretch each, so its end can be searched by halves.
        let low = from;
        let high = max + 1;
        while (high - low > 1) {
            const middle = Math.floor((low + high) / 2);
            if (cheapestPlan(plans, middle)?._id === plan._id) low = middle;
            else high = middle;
        }
        spans.push({ plan, from, to: low });
        from = low + 1;
    }

    return spans;
}

/** Steps of the slider inside one plan's part. All parts are equally wide, whatever they cover. */
export const SPAN_STEPS = 250;

export function volumeToStep(spans: PlanSpan[], checks: number): number {
    if (!spans.length) return 0;
    const found = spans.findIndex((span) => checks <= span.to);
    const index = found < 0 ? spans.length - 1 : found;
    const start = spans[index].from - 1;
    const share = (Math.min(checks, spans[index].to) - start) / (spans[index].to - start);

    return Math.round((index + Math.max(0, share)) * SPAN_STEPS);
}

/** Round numbers while dragging: nobody wants to aim for 2,013 checks. */
export function stepToVolume(spans: PlanSpan[], step: number): number {
    if (!spans.length) return 0;
    const index = Math.min(spans.length - 1, Math.floor(step / SPAN_STEPS));
    const { from, to } = spans[index];
    const exact = from - 1 + ((step - index * SPAN_STEPS) / SPAN_STEPS) * (to - from + 1);
    const unit = exact < 1000 ? 10 : exact < 10000 ? 50 : 100;

    return Math.max(0, Math.min(to, Math.round(exact / unit) * unit));
}

/** What the account pays now, once per billing period. */
export function currentCharge(subscription: ClientSubscription): number {
    const plan = subscription.subscriptionPlan;
    if (Number(subscription.amount) > 0) return Number(subscription.amount);

    const monthly = monthlyCost(plan, Number(subscription.limit) || 0);
    return plan.interval === 'year' ? monthly * 12 : monthly;
}

const plain = (text: string): string =>
    text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

/** Products with one fixed price. Messages by SMS and WhatsApp depend on the country, credits aren't checks. */
export const hasListPrice = (
    feature: AppFeature & { isAvailable?: boolean; catalogHidden?: boolean }
): boolean =>
    feature.isAvailable !== false &&
    !feature.catalogHidden &&
    feature.group !== 'credits' &&
    feature.group !== 'apiRequestParent' &&
    !/sms|whatsapp|storage/.test(feature.code) &&
    (feature.price ?? 0) >= 0.0005;

export function featuresOfGroup(
    features: AppFeature[],
    group: PriceGroup,
    usedCodes: string[]
): AppFeature[] {
    const inOrder = (codes: string[]) =>
        codes
            .map((code) => features.find((feature) => feature.code === code))
            .filter((feature): feature is AppFeature => Boolean(feature));

    switch (group) {
        case 'all':
            return features;
        case 'used': {
            const used = inOrder(usedCodes);
            return used.length ? used : inOrder(COMMON_PRODUCTS);
        }
        case 'documents':
            return features.filter(
                (f) => f.group === 'apiRequest' && f.baseCategory === 'identity'
            );
        case 'humanId':
            return features.filter((f) => f.group === 'zelf');
        case 'vehicles':
            return features.filter((f) => f.group === 'apiRequest' && f.baseCategory === 'transit');
        case 'smartAccess':
            return inOrder(SMART_ACCESS_PRODUCTS);
    }
}

/** Every word has to appear in the name (English and Spanish too), the country or the code, without accents. */
export function searchFeatures(
    features: (AppFeature & { nameES?: string })[],
    query: string,
    nameOf: (feature: AppFeature) => string
): AppFeature[] {
    const words = plain(query).split(/\s+/).filter(Boolean);

    return features.filter((feature) => {
        const text = plain(
            [
                nameOf(feature),
                feature.name,
                feature.nameES,
                feature.country,
                feature.code,
                feature.url,
            ].join(' ')
        );
        return words.every((word) => text.includes(word));
    });
}

export const priceForPlan = (feature: AppFeature, plan: SubscriptionPlan | null): number =>
    computeCatalogPriceForPlan(feature, plan);

/** `?focus=` of the links that lead here from other products. */
export function groupFromFocus(focus: string | null | undefined): PriceGroup {
    const text = (focus ?? '').toLowerCase();
    if (/access|mau/.test(text)) return 'smartAccess';
    if (/human|bio|zelf|liveness/.test(text)) return 'humanId';
    if (/fleet/.test(text)) return 'vehicles';
    if (/enroll|kyc/.test(text)) return 'documents';
    return 'used';
}
