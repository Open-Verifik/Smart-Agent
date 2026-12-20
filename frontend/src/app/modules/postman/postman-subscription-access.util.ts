import type { ClientSubscription } from 'app/modules/subscription-plans/subscription-plan.types';

/** Catalog row fields the explorer uses to decide if Send should stay locked. */
export interface PostmanSubscriptionAccess {
    requiresClientFeature?: boolean;
    clientHasAccess?: boolean;
}

/**
 * Non-subscription sibling for a gated endpoint.
 * Plate-only RUNT still has the owner-document route, which does not use this gate.
 */
export interface PostmanSubscriptionAlternative {
    featureCode: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    path: string;
    /** Transloco key for the alternative's display name. */
    nameKey: string;
}

export const POSTMAN_SUBSCRIPTION_ALTERNATIVES: Record<string, PostmanSubscriptionAlternative> = {
    colombia_api_runt_vehicle_by_plate_only: {
        featureCode: 'colombia_api_vehicle_complete_by_plate',
        method: 'GET',
        path: '/v2/co/runt/vehicle-by-plate',
        nameKey: 'postman.subscriptionLock.alternatives.runtVehicleByPlate',
    },
};

export interface SubscriptionRequiredErrorView {
    status: number;
    code: string | null;
    /** Human sentence from the API, when the body is more than a machine code. */
    message: string | null;
    featureCode: string | null;
    featureName: string | null;
}

const MACHINE_ACCESS_CODES = new Set([
    'subscription_required',
    'requires_client_feature',
    'missing_client_feature',
    'forbidden',
]);

/**
 * Premium catalog endpoints the signed-in client cannot call yet.
 * Missing `clientHasAccess` counts as no access once the feature is gated.
 */
export function endpointNeedsSubscriptionUpgrade(
    endpoint: PostmanSubscriptionAccess | null | undefined
): boolean {
    return endpoint?.requiresClientFeature === true && endpoint.clientHasAccess !== true;
}

export function subscriptionAlternativeFor(
    featureCode: string | null | undefined
): PostmanSubscriptionAlternative | null {
    if (!featureCode) return null;
    return POSTMAN_SUBSCRIPTION_ALTERNATIVES[featureCode] ?? null;
}

/**
 * Active paid plan (Basic and above). Pay-as-you-go and inactive rows stay false
 * so the upgrade card still leads with the Basic plan.
 */
export function clientHasActivePaidSubscription(
    subscription: ClientSubscription | null | undefined
): boolean {
    if (!subscription?.active) return false;
    const plan = subscription.subscriptionPlan;
    const amount = Number(
        subscription.amount ??
            subscription.amountByMonth ??
            plan?.amount ??
            plan?.amountByMonth ??
            0
    );
    if (Number.isFinite(amount) && amount > 0) return true;
    const key = `${plan?.code || ''} ${plan?.name || ''} ${subscription.name || ''}`.toLowerCase();
    if (
        key.includes('payg') ||
        key.includes('pay as you go') ||
        key.includes('pay-as-you-go')
    ) {
        return false;
    }
    return (
        key.includes('basic') ||
        key.includes('plus') ||
        key.includes('business') ||
        key.includes('enterprise')
    );
}

function readErrorBody(error: unknown): { status: number; body: Record<string, unknown> } | null {
    if (!error || typeof error !== 'object') return null;
    const status = (error as { status?: unknown }).status;
    if (status !== 403) return null;

    const raw = (error as { error?: unknown }).error;
    if (typeof raw === 'string' && raw.trim()) {
        return { status, body: { message: raw.trim() } };
    }
    if (!raw || typeof raw !== 'object') return null;
    return { status, body: raw as Record<string, unknown> };
}

function asCleanString(value: unknown): string | null {
    if (typeof value !== 'string') return null;
    const trimmed = value.trim();
    return trimmed.length ? trimmed : null;
}

function isMachineAccessToken(value: string): boolean {
    const normalized = value.trim().toLowerCase().replace(/[\s-]+/g, '_');
    return MACHINE_ACCESS_CODES.has(normalized);
}

/**
 * 403s that mean the endpoint needs a subscription and Verifik activation,
 * including the enriched `subscription_required` body and the legacy
 * "no access to this feature" message. Credit and staff-policy 403s stay out.
 */
export function readSubscriptionRequiredError(error: unknown): SubscriptionRequiredErrorView | null {
    const parsed = readErrorBody(error);
    if (!parsed) return null;

    const code = asCleanString(parsed.body['code']) || asCleanString(parsed.body['error']);
    const reason = asCleanString(parsed.body['reason']);
    const message = asCleanString(parsed.body['message']);
    const combined = `${code ?? ''} ${reason ?? ''} ${message ?? ''}`.toLowerCase();
    const mentionsCredits =
        combined.includes('credit') || combined.includes('enought') || combined.includes('not enough');
    if (mentionsCredits) return null;
    if (combined.includes('endpoint_restricted') || combined.includes('insufficient_staff')) return null;

    const subscriptionGate =
        combined.includes('subscription_required') ||
        combined.includes('requires_client_feature') ||
        combined.includes('requiresclientfeature') ||
        combined.includes('no access to this feature') ||
        combined.includes('missing_client_feature');
    if (!subscriptionGate) return null;

    const explicitFeatureCode = asCleanString(parsed.body['featureCode']);
    const featureCode =
        explicitFeatureCode || (code && !isMachineAccessToken(code) ? code : null);
    let normalizedCode = code ? code.toLowerCase().replace(/[\s-]+/g, '_') : null;
    if (!normalizedCode || normalizedCode === 'forbidden') {
        if (reason) {
            normalizedCode = reason.toLowerCase().replace(/[\s-]+/g, '_');
        } else if (combined.includes('no access to this feature')) {
            normalizedCode = 'subscription_required';
        }
    }

    return {
        status: parsed.status,
        code: normalizedCode,
        message: message && !isMachineAccessToken(message) && message.includes(' ') ? message : null,
        featureCode,
        featureName: asCleanString(parsed.body['featureName']) || asCleanString(parsed.body['name']),
    };
}
