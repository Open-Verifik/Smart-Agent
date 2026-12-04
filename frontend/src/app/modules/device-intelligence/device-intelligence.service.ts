import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import {
    classifyFailure,
    emptySetting,
    normalizeDetail,
    normalizeList,
    normalizeStats,
    projectNameOf,
    readProjectSetting,
} from './device-intelligence.normalize';
import type {
    DeviceContext,
    DeviceDetail,
    DeviceListPage,
    DeviceListQuery,
    DeviceProduct,
    DeviceSetting,
    DeviceStats,
} from './device-intelligence.types';
import { DeviceRequestError } from './device-intelligence.types';

/**
 * Read client for device intelligence.
 *
 * Contract (verifik-backend #1166, still landing on `cursor/device-fingerprint-phase1-ec2d`):
 * - `GET /v2/devices` — `project`, `from`, `to`, `product=smartAccess|smartEnroll`,
 *   `multiIdentity=true`, `vpn=true`, `deviceId` (prefix), `page`, `limit`.
 *   Body: `{ data, total, page, limit, pages }`. Rows carry `network`, `linkedIdentitiesCount`,
 *   `stabilityScore`, and `confidence`.
 * - `GET /v2/devices/:deviceId` — `{ data }` with `ips`, `asns`, masked `identities`, and `events`.
 * - `GET /v2/devices/stats` — same scope filters. `uniqueDevices`, `returningDevices`,
 *   `multiIdentityDevices`, `vpnOrHostingShare`, `newDevicesPerDay` (`{ date, count }`),
 *   `topAsns`, `browsers`, `operatingSystems`.
 *   A daily returning series is plotted only when the payload includes one.
 * - `project.deviceFingerprintEnabled` (boolean, default false) on the v2 and v3 project
 *   models. Read with `GET /v3/projects/:id` and written with `PUT /v3/projects/:id`
 *   `{ deviceFingerprintEnabled }`, which is on the v3 update allowlist.
 *   There is no `/v2/devices/settings` route. Recording also needs
 *   `DEVICE_FINGERPRINT_ENABLED=true` on the API.
 */
@Injectable({ providedIn: 'root' })
export class DeviceIntelligenceService {
    private _http = inject(HttpClient);

    private get apiUrl(): string {
        return environment.apiUrl;
    }

    private get authHeaders(): Record<string, string> {
        const token = localStorage.getItem('accessToken');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }

    list(query: DeviceListQuery): Observable<DeviceListPage> {
        return this._http
            .get<unknown>(`${this.apiUrl}/v2/devices`, {
                headers: this.authHeaders,
                params: this._params(query),
            })
            .pipe(
                map((body) => normalizeList(body, query)),
                catchError((error) => throwError(() => this._asRequestError(error, 'list')))
            );
    }

    get(id: string, project: string, product: DeviceProduct): Observable<DeviceDetail> {
        return this._http
            .get<unknown>(`${this.apiUrl}/v2/devices/${encodeURIComponent(id)}`, {
                headers: this.authHeaders,
                params: { project, product },
            })
            .pipe(
                map((body) => {
                    const detail = normalizeDetail(body);
                    if (!detail) throw new DeviceRequestError('failed', 200);
                    return detail;
                }),
                catchError((error) => throwError(() => this._asRequestError(error, 'detail')))
            );
    }

    stats(
        query: Pick<DeviceListQuery, 'project' | 'product' | 'from' | 'to'>
    ): Observable<DeviceStats> {
        return this._http
            .get<unknown>(`${this.apiUrl}/v2/devices/stats`, {
                headers: this.authHeaders,
                params: this._params({ ...query, page: 1, limit: 1 }),
            })
            .pipe(
                map((body) => normalizeStats(body)),
                catchError((error) => throwError(() => this._asRequestError(error, 'stats')))
            );
    }

    /**
     * Project name and `deviceFingerprintEnabled`.
     * A missing project or a missing flag stays off.
     */
    readContext(projectId: string, _product: DeviceProduct): Observable<DeviceContext> {
        return this._http
            .get<unknown>(`${this.apiUrl}/v3/projects/${encodeURIComponent(projectId)}`, {
                headers: this.authHeaders,
            })
            .pipe(
                map((project) => ({
                    projectName: projectNameOf(project),
                    setting: readProjectSetting(project),
                })),
                catchError(() => of({ projectName: null, setting: emptySetting() }))
            );
    }

    /** Writes only the allowlisted project flag. Other project fields are left alone. */
    updateSetting(projectId: string, _product: DeviceProduct, enabled: boolean): Observable<DeviceSetting> {
        return this._http
            .put<unknown>(
                `${this.apiUrl}/v3/projects/${encodeURIComponent(projectId)}`,
                { deviceFingerprintEnabled: enabled },
                { headers: this.authHeaders }
            )
            .pipe(
                map((body) => readProjectSetting(body)),
                catchError((error) => throwError(() => this._asRequestError(error, 'settings')))
            );
    }

    private _params(query: DeviceListQuery): Record<string, string> {
        const params: Record<string, string> = {
            project: query.project,
            product: query.product,
            page: String(query.page),
            limit: String(query.limit),
        };
        if (query.from) params['from'] = query.from;
        if (query.to) params['to'] = query.to;
        if (query.multiIdentity === true) params['multiIdentity'] = 'true';
        if (query.vpn === true) params['vpn'] = 'true';
        const search = query.search?.trim();
        if (search && /^dev_[a-f0-9]{1,32}$/i.test(search))
            params['deviceId'] = search.toLowerCase();
        return params;
    }

    private _asRequestError(
        error: unknown,
        resource: 'list' | 'detail' | 'stats' | 'settings'
    ): DeviceRequestError {
        if (error instanceof DeviceRequestError) return error;
        const http = error instanceof HttpErrorResponse ? error : null;
        const status = http?.status ?? 0;
        return new DeviceRequestError(classifyFailure(status, http?.error, resource), status);
    }
}
