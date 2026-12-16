import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable, map } from 'rxjs';
import { FACE_RECOGNITION_CODES, isFaceRecognitionCode } from '../biometrics/biometrics.constants';
import {
    HUMAN_AUTHN_FEATURE_CODES,
    isHumanAuthnFeatureCode,
} from '../../human-authn/history/human-authn-history.constants';
import { toHttpParams } from '../biometrics/http-params.util';

export const UNIFIED_USAGE_HISTORY_CODES = Array.from(
    new Set<string>([...FACE_RECOGNITION_CODES, ...HUMAN_AUTHN_FEATURE_CODES])
);

export interface ApiRequestRow {
    _id: string;
    endpoint: string;
    code?: string;
    params?: Record<string, unknown>;
    method?: string;
    status?: string;
    statusCode?: number;
    historyStatus?: 'failed' | 'pending' | 'success';
    cost?: number;
    duration?: number;
    createdAt: string;
}

export interface ApiRequestListResponse {
    data: ApiRequestRow[];
    total: number | null;
    limit?: number;
    page?: number;
    pages?: number | null;
}

export const USAGE_HISTORY_LIST_COLUMNS = '_id statusCode status code endpoint createdAt cost';

export interface TopSalesRow {
    _id: string;
    total: number;
    ok: number;
    failed: number;
    credits?: number;
    feature?: { code?: string; name?: string };
}

export interface ApiRequestDetail {
    _id: string;
    endpoint: string;
    code?: string;
    params?: Record<string, unknown>;
    apiResponse?: unknown;
    statusCode?: number;
    cost?: number;
    createdAt?: string;
}

export interface UsageHistoryListParams {
    columns?: string;
    in_code?: string[];
    in_group?: string;
    lean?: boolean | number;
    like_code?: string;
    limit?: number;
    page?: number;
    skipTotal?: boolean | number;
    sort?: string;
    where_code?: string;
    whereGTE_createdAt?: string;
    whereLTE_createdAt?: string;
    historyBucket?: 'all' | 'failed' | 'pending' | 'success';
}

@Injectable({ providedIn: 'root' })
export class SmartEnrollUsageHistoryService {
    private _http = inject(HttpClient);

    private get apiUrl(): string {
        return environment.apiUrl;
    }

    private authHeaders(): Record<string, string> {
        const token = localStorage.getItem('accessToken');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }

    listRequests(params: UsageHistoryListParams = {}): Observable<ApiRequestListResponse> {
        const { like_code, where_code, ...rest } = params;

        const query: Record<string, unknown> = {
            columns: USAGE_HISTORY_LIST_COLUMNS,
            in_code: where_code ? undefined : UNIFIED_USAGE_HISTORY_CODES,
            lean: true,
            sort: '-createdAt',
            ...rest,
        };

        if (where_code) query['where_code'] = where_code;
        if (like_code) query['like_code'] = like_code;

        return this._http.get<ApiRequestListResponse>(`${this.apiUrl}/v2/api-requests`, {
            headers: this.authHeaders(),
            params: toHttpParams(query),
        });
    }

    getRequestDetail(id: string): Observable<{ data: ApiRequestDetail }> {
        return this._http.get<{ data: ApiRequestDetail }>(`${this.apiUrl}/v2/api-requests/${id}/data`, {
            headers: this.authHeaders(),
        });
    }

    getTopSales(params: Record<string, unknown> = {}): Observable<TopSalesRow[]> {
        return this._http
            .get<TopSalesRow[] | { data: TopSalesRow[] }>(`${this.apiUrl}/v2/api-requests/top-sales`, {
                headers: this.authHeaders(),
                params: toHttpParams(params),
            })
            .pipe(
                map((res) => {
                    const rows = Array.isArray(res) ? res : res?.data || [];
                    return rows.filter((r) => {
                        const code = r._id || r.feature?.code;
                        return isFaceRecognitionCode(code) || isHumanAuthnFeatureCode(code);
                    });
                })
            );
    }

    getMonthlyMetrics(year: string): Observable<unknown[]> {
        return this._http.get<unknown[]>(`${this.apiUrl}/v2/api-requests/monthly`, {
            headers: this.authHeaders(),
            params: toHttpParams({ year }),
        });
    }
}
