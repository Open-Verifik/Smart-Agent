import type { ClientSubscription } from 'app/modules/subscription-plans/subscription-plan.types';
import {
    clientHasActivePaidSubscription,
    endpointNeedsSubscriptionUpgrade,
    readSubscriptionRequiredError,
    subscriptionAlternativeFor,
} from './postman-subscription-access.util';

describe('postman subscription access', () => {
    it('locks gated endpoints the client cannot call', () => {
        expect(endpointNeedsSubscriptionUpgrade({ requiresClientFeature: true, clientHasAccess: false })).toBe(
            true
        );
        expect(endpointNeedsSubscriptionUpgrade({ requiresClientFeature: true })).toBe(true);
    });

    it('leaves open endpoints and granted premium endpoints unlocked', () => {
        expect(endpointNeedsSubscriptionUpgrade({ requiresClientFeature: false, clientHasAccess: false })).toBe(
            false
        );
        expect(endpointNeedsSubscriptionUpgrade({ requiresClientFeature: true, clientHasAccess: true })).toBe(
            false
        );
        expect(endpointNeedsSubscriptionUpgrade(null)).toBe(false);
    });

    it('points plate-only RUNT at the owner-document route', () => {
        const alternative = subscriptionAlternativeFor('colombia_api_runt_vehicle_by_plate_only');
        expect(alternative?.method).toBe('GET');
        expect(alternative?.path).toBe('/v2/co/runt/vehicle-by-plate');
        expect(alternative?.featureCode).toBe('colombia_api_vehicle_complete_by_plate');
        expect(subscriptionAlternativeFor('colombia_api_cedula')).toBeNull();
    });

    it('treats an active Basic plan as paid and pay-as-you-go as not', () => {
        const paid = {
            active: true,
            amount: 129,
            subscriptionPlan: { code: 'basic_monthly', name: 'Basic', amount: 129 },
        } as ClientSubscription;
        const payg = {
            active: true,
            amount: 0,
            subscriptionPlan: { code: 'payg', name: 'Pay as you go', amount: 0 },
        } as ClientSubscription;
        const inactive = {
            active: false,
            amount: 129,
            subscriptionPlan: { code: 'basic_monthly', name: 'Basic', amount: 129 },
        } as ClientSubscription;

        expect(clientHasActivePaidSubscription(paid)).toBe(true);
        expect(clientHasActivePaidSubscription(payg)).toBe(false);
        expect(clientHasActivePaidSubscription(inactive)).toBe(false);
        expect(clientHasActivePaidSubscription(null)).toBe(false);
    });

    it('reads an enriched subscription_required 403 and ignores credit 403s', () => {
        const subscription = {
            status: 403,
            error: {
                code: 'subscription_required',
                message: 'An active subscription and Verifik approval are required.',
                featureCode: 'colombia_api_runt_vehicle_by_plate_only',
                featureName: 'RUNT vehicle by plate only',
            },
        };
        const view = readSubscriptionRequiredError(subscription);
        expect(view?.code).toBe('subscription_required');
        expect(view?.featureCode).toBe('colombia_api_runt_vehicle_by_plate_only');
        expect(view?.featureName).toBe('RUNT vehicle by plate only');
        expect(view?.message).toContain('Verifik approval');

        const backendPayload = {
            status: 403,
            error: {
                code: 'FORBIDDEN',
                reason: 'subscription_required',
                message:
                    'This is a premium endpoint. It requires an active subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Request access to enable this feature on your account.',
                featureCode: 'colombia_api_runt_vehicle_by_plate_only',
                featureName: 'RUNT Vehicle by Plate Only',
                canRequestAccess: true,
            },
        };
        const backendView = readSubscriptionRequiredError(backendPayload);
        expect(backendView?.code).toBe('subscription_required');
        expect(backendView?.featureCode).toBe('colombia_api_runt_vehicle_by_plate_only');
        expect(backendView?.featureName).toBe('RUNT Vehicle by Plate Only');
        expect(backendView?.message).toContain('Basic plan at USD 129/month');

        const legacy = {
            status: 403,
            error: {
                code: 'Forbidden',
                message: 'Your account has no access to this feature. Please contact support',
            },
        };
        expect(readSubscriptionRequiredError(legacy)?.message).toContain('no access to this feature');

        const credits = {
            status: 403,
            error: { code: 'FORBIDDEN', message: "You don't have enough credits" },
        };
        expect(readSubscriptionRequiredError(credits)).toBeNull();

        const staff = {
            status: 403,
            error: { code: 'Forbidden', message: 'endpoint_restricted' },
        };
        expect(readSubscriptionRequiredError(staff)).toBeNull();
    });
});
