import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HttpWrapperService } from 'app/core/services/http-wrapper.service';
import { environment } from 'environments/environment';
import { Observable } from 'rxjs';
import { ClientSubscription, MonthlyUsageMetric, SubscriptionPlan } from './subscription-plan.types';

@Injectable({
    providedIn: 'root',
})
export class SubscriptionService {
    private baseUrl = environment.apiUrl;

    constructor(
        private _httpWrapper: HttpWrapperService,
        private _httpClient: HttpClient
    ) {}

    /**
     * Get all available subscription plans (legacy - returns all plans)
     */
    getSubscriptions(params: any = {}): Observable<{ data: SubscriptionPlan[] }> {
        return this._httpWrapper.sendRequest(
            'get',
            `${this.baseUrl}/v2/subscription-plans`,
            params
        );
    }

    /**
     * Get plans from the client's pricing table (only plans assigned to their pricing table)
     */
    getPricingTableDisplay(params: { lang?: string } = {}): Observable<{
        data: {
            pricingTable: any;
            plans: SubscriptionPlan[];
            planNameOverrides?: Record<string, any>;
        } | null;
    }> {
        return this._httpWrapper.sendRequest(
            'get',
            `${this.baseUrl}/v2/pricing-tables/display`,
            params
        );
    }

    /**
     * Get current user's subscription
     */
    getMySubscription(params: any = {}): Observable<{ data: ClientSubscription }> {
        return this._httpWrapper.sendRequest(
            'get',
            `${this.baseUrl}/v2/client-subscription-plans`,
            params
        );
    }

    /**
     * Change user's subscription plan
     */
    changeMySubscription(data: { id: string; requestsPerMonth?: number }): Observable<any> {
        const requestData = {
            ...data,
            source: 'smart_agent',
        };
        return this._httpWrapper.sendRequest(
            'put',
            `${this.baseUrl}/v2/subscription-plans/${data.id}/subscribe`,
            requestData
        );
    }

    /**
     * Cancel user's subscription
     */
    cancelSubscription(data: { id: string }): Observable<any> {
        return this._httpWrapper.sendRequest(
            'put',
            `${this.baseUrl}/v2/client-subscription-plans/${data.id}/cancel`,
            data
        );
    }

    /**
     * Get billing configuration
     */
    getBillingConfig(params: any = {}): Observable<any> {
        return this._httpWrapper.sendRequest('get', `${this.baseUrl}/v2/client-settings`, params);
    }

    /**
     * Get API request totals grouped by month for one calendar year (UTC).
     * Used to seed the plan estimator with the client's real volume.
     */
    getMonthlyUsage(year: number): Observable<MonthlyUsageMetric[] | { data: MonthlyUsageMetric[] }> {
        return this._httpWrapper.sendRequest('get', `${this.baseUrl}/v2/api-requests/monthly`, {
            year: year.toString(),
        });
    }

    /** Products the account used in one calendar year, with how many times each. */
    getProductUse(year: number): Observable<{ data?: { _id: string; total: number }[] }> {
        return this._httpWrapper.sendRequest('get', `${this.baseUrl}/v2/api-requests/top-sales`, {
            year: year.toString(),
        });
    }

    /**
     * Get payment cards
     */
    getCards(params: any = {}): Observable<any> {
        return this._httpWrapper.sendRequest('get', `${this.baseUrl}/v2/credit-cards`, params);
    }

    /**
     * Confirm checkout session (backup for missed webhooks).
     * When user returns with session_id in URL, syncs subscription to backend.
     */
    confirmCheckoutSession(
        sessionId: string
    ): Observable<{ data: { alreadyProcessed?: boolean } }> {
        return this._httpWrapper.sendRequest(
            'get',
            `${this.baseUrl}/v2/subscription-plans/session/confirm`,
            {
                session_id: sessionId,
            }
        );
    }

    /**
     * Create Stripe portal session
     */
    createPortalSession(params: any = {}): Observable<any> {
        const requestParams = {
            ...params,
            source: 'smart_agent', // Indicate this request comes from Smart Agent
        };
        return this._httpWrapper.sendRequest(
            'get',
            `${this.baseUrl}/v2/subscription-plans/session/portal`,
            requestParams
        );
    }

    /**
     * Get app features
     */
    getFeatures(params: any = {}): Observable<any> {
        return this._httpWrapper.sendRequest('get', `${this.baseUrl}/v2/app-features`, params);
    }

    /**
     * Get public app features (no auth required, same as Postman).
     * Used for API price breakdown on subscription plans.
     */
    getPublicAppFeatures(params: Record<string, string> = {}): Observable<{ data: any[] }> {
        return this._httpClient.get<{ data: any[] }>(`${this.baseUrl}/v2/public/app-features`, {
            params,
        });
    }

    /**
     * Get app features with current user prices (authenticated).
     * Merges ClientFeature overrides for the logged-in client.
     */
    getMyListAppFeatures(params: Record<string, string> = {}): Observable<{ data: any[] }> {
        return this._httpWrapper.sendRequest(
            'get',
            `${this.baseUrl}/v2/app-features/my-list`,
            params
        );
    }
}
