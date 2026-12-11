import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable, catchError, map, throwError } from 'rxjs';
import type {
    ZelfCheckCreateSitePayload,
    ZelfCheckDashboard,
    ZelfCheckSite,
    ZelfCheckUsageResponse,
} from './zelfcheck.models';

/**
 * ZelfCheck dashboard API client.
 *
 * Calls the protected native endpoints (`GET/POST /v2/zelfcheck/sites…`).
 * Authentication is the platform JWT: `authInterceptor` injects the
 * Bearer token and handles 401/403 session and staff-permission
 * responses, so this service sends no auth headers of its own. No site
 * secret is ever sent — the client comes from the JWT server-side.
 */
@Injectable({ providedIn: 'root' })
export class ZelfCheckService {
    private _http = inject(HttpClient);

    private get apiUrl(): string {
        return environment.apiUrl;
    }

    listSites(): Observable<ZelfCheckSite[]> {
        return this._http
            .get<{ data?: ZelfCheckSite[] }>(`${this.apiUrl}/v2/zelfcheck/sites`)
            .pipe(
                map((res) => res?.data ?? []),
                catchError((err) => {
                    console.error('Error loading ZelfCheck sites:', err);
                    return throwError(() => err);
                }),
            );
    }

    /**
     * Creates a site. The raw secret is returned once, at creation, in
     * `secret` — the caller must show it immediately and never store it.
     */
    createSite(payload: ZelfCheckCreateSitePayload): Observable<{ site: ZelfCheckSite; secret: string }> {
        return this._http
            .post<{ data: ZelfCheckSite & { secret: string } }>(`${this.apiUrl}/v2/zelfcheck/sites`, payload)
            .pipe(
                map((res) => {
                    const { secret, ...site } = res.data;
                    return { site, secret };
                }),
                catchError((err) => {
                    console.error('Error creating ZelfCheck site:', err);
                    return throwError(() => err);
                }),
            );
    }

    getSite(siteId: string): Observable<ZelfCheckSite | null> {
        return this._http
            .get<{ data?: ZelfCheckSite }>(`${this.apiUrl}/v2/zelfcheck/sites/${siteId}`)
            .pipe(
                map((res) => res?.data ?? null),
                catchError((err) => throwError(() => err)),
            );
    }

    getDashboard(siteId: string): Observable<ZelfCheckDashboard | null> {
        return this._http
            .get<{ data?: ZelfCheckDashboard }>(`${this.apiUrl}/v2/zelfcheck/sites/${siteId}/dashboard`)
            .pipe(
                map((res) => res?.data ?? null),
                catchError((err) => throwError(() => err)),
            );
    }

    getUsage(siteId: string): Observable<ZelfCheckUsageResponse | null> {
        return this._http
            .get<{ data?: ZelfCheckUsageResponse }>(`${this.apiUrl}/v2/zelfcheck/sites/${siteId}/usage`)
            .pipe(
                map((res) => res?.data ?? null),
                catchError((err) => throwError(() => err)),
            );
    }

    updateDomains(siteId: string, domains: string[]): Observable<string[]> {
        return this._http
            .patch<{ data: { domains: string[] } }>(`${this.apiUrl}/v2/zelfcheck/sites/${siteId}/domains`, {
                domains,
            })
            .pipe(
                map((res) => res?.data?.domains ?? []),
                catchError((err) => throwError(() => err)),
            );
    }

    /**
     * Rotates a site's secret. The old secret stops working immediately
     * and the new one is returned once, in `secret`.
     */
    rotateSecret(siteId: string): Observable<string> {
        return this._http
            .post<{ data: { secret: string } }>(`${this.apiUrl}/v2/zelfcheck/sites/${siteId}/rotate-secret`, {})
            .pipe(
                map((res) => res?.data?.secret ?? ''),
                catchError((err) => throwError(() => err)),
            );
    }
}
