import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { toHttpParams } from 'app/modules/smart-enroll/biometrics/http-params.util';
import { environment } from 'environments/environment';
import { Observable, catchError, finalize, map, tap, throwError } from 'rxjs';

export interface ApiRequest {
    _id: string;
    project: string;
    endpoint: string;
    code: string;
    params: any;
    method: string;
    status: string;
    statusCode: number;
    historyStatus?: 'failed' | 'pending' | 'success';
    cost?: number;
    billingAdjustmentType?: string;
    billingStandardCost?: number;
    billingStandardCode?: string;
    duration: number;
    createdAt: string;
    client: string;
    paymentTx?: string;
    paymentWallet?: string;
    paymentAmount?: string;
    apiResponse?: unknown;
    timestamp?: string | number;
    serviceId?: string;
    country?: string;
    /** A simulated answer. */
    isSandbox?: boolean;
    exception?: { code?: string | number; message?: string } | null;
    response?: unknown;
}

export interface ApiRequestResponse {
    data: ApiRequest[];
    total: number;
    limit: number;
    page: number;
    pages: number;
}

export interface HistoryListParams {
    /** A plate, document, name, service or request id. */
    search?: string;
    /** Codes of the services whose translated name matches `search`, comma separated. */
    searchCodes?: string;
    /** More columns than the usual ones. */
    moreColumns?: string;
    like_code?: string;
    limit?: number;
    page?: number;
    where_code?: string;
    whereGTE_createdAt?: string;
    whereLTE_createdAt?: string;
    historyBucket?: 'all' | 'failed' | 'pending' | 'success';
    /** ISO-2 country; matched on the `/v2/{country}/` endpoint prefix so older rows are included. */
    country?: string;
    /** Cost center id. */
    costCenter?: string;
    /** Sub-team id or 'none' for unassigned (when caller has team.readAll). */
    team?: string;
}

export interface HistoryFeatureMeta {
    code: string;
    name?: string;
    nameES?: string;
}

/** Counted like the history list, with only the credits that were really taken. */
export interface HistoryFigures {
    success: number;
    failed: number;
    pending: number;
    costUSD: number;
}

export interface HistoryTopSalesRow {
    /** Missing on servers before 2026-12-30. */
    history?: HistoryFigures;
    _id: string;
    total: number;
    ok: number;
    failed: number;
    costUSD?: number;
    credits?: number;
    /** Milliseconds of an answer. Missing on servers before 2027-01-02. */
    avgDuration?: number | null;
    feature?: HistoryFeatureMeta;
}

export interface HistoryTopSalesTotals {
    history?: HistoryFigures;
    total: number;
    ok: number;
    failed: number;
    costUSD: number;
}

export interface HistoryTopSalesResult {
    totals: HistoryTopSalesTotals;
    rows: HistoryTopSalesRow[];
}

const emptyTopSalesTotals = (): HistoryTopSalesTotals => ({ total: 0, ok: 0, failed: 0, costUSD: 0 });

/**
 * Accept the `{ totals, rows }` payload and the older bare array.
 * @param res top-sales body
 */
const normalizeTopSales = (res: HistoryTopSalesResult | HistoryTopSalesRow[] | { data?: HistoryTopSalesRow[] } | null): HistoryTopSalesResult => {
    if (res && !Array.isArray(res) && Array.isArray((res as HistoryTopSalesResult).rows)) {
        const body = res as HistoryTopSalesResult;

        return { totals: body.totals || emptyTopSalesTotals(), rows: body.rows };
    }

    const rows = Array.isArray(res) ? res : res && 'data' in res ? res.data || [] : [];

    return {
        totals: rows.reduce(
            (sum, row) => ({
                total: sum.total + (row.total || 0),
                ok: sum.ok + (row.ok || 0),
                failed: sum.failed + (row.failed || 0),
                costUSD: sum.costUSD + (row.costUSD || 0),
            }),
            emptyTopSalesTotals()
        ),
        rows,
    };
};

const LIST_COLUMNS = '_id statusCode status code endpoint method createdAt cost billingAdjustmentType billingStandardCost billingStandardCode paymentTx paymentAmount params';

@Injectable({
    providedIn: 'root',
})
export class HistoryService {
    private _httpClient = inject(HttpClient);

    requests = signal<ApiRequest[]>([]);
    total = signal<number>(0);
    loading = signal<boolean>(false);
    error = signal<string | null>(null);
    pageSize = signal<number>(10);
    pageIndex = signal<number>(0);

    getHistory = (params: HistoryListParams = {}) => {
        this.loading.set(true);
        this.error.set(null);

        return this._httpClient
            .get<ApiRequestResponse>(`${environment.apiUrl}/v2/api-requests`, {
                headers: this._authHeaders(),
                params: toHttpParams(this._listQuery(params)),
            })
            .pipe(
                tap((response) => {
                    this.requests.set(response.data || []);
                    this.total.set(response.total || 0);
                    this.loading.set(false);
                }),
                catchError((err) => {
                    this.requests.set([]);
                    this.total.set(0);
                    this.error.set('Failed to load history');
                    this.loading.set(false);
                    return throwError(() => err);
                })
            );
    };

    /**
     * Same list query as getHistory without writing table signals.
     */
    listForExport = (params: HistoryListParams = {}): Observable<ApiRequestResponse> =>
        this._httpClient.get<ApiRequestResponse>(`${environment.apiUrl}/v2/api-requests`, {
            headers: this._authHeaders(),
            params: toHttpParams(this._listQuery(params)),
        });

    getPublicHistory = (wallet: string, page: number = 1, limit: number = 10) => {
        this.loading.set(true);
        this.error.set(null);

        return this._httpClient
            .get<ApiRequestResponse>(`${environment.apiUrl}/v2/public/api-requests`, {
                params: toHttpParams({
                    wallet,
                    page,
                    limit,
                    sort: '-createdAt',
                }),
            })
            .pipe(
                tap((response) => {
                    this.requests.set(response.data || []);
                    this.total.set(response.total || 0);
                }),
                catchError((err) => {
                    this.error.set('Failed to load history');
                    return throwError(() => err);
                }),
                finalize(() => this.loading.set(false))
            );
    };

    /**
     * Public x402 list without writing table signals.
     */
    listPublicForExport = (
        wallet: string,
        page: number = 1,
        limit: number = 200
    ): Observable<ApiRequestResponse> =>
        this._httpClient.get<ApiRequestResponse>(`${environment.apiUrl}/v2/public/api-requests`, {
            params: toHttpParams({
                wallet,
                page,
                limit,
                sort: '-createdAt',
            }),
        });

    getRequestDetail = (id: string): Observable<{ data: ApiRequest }> =>
        this._httpClient.get<{ data: ApiRequest }>(`${environment.apiUrl}/v2/api-requests/${id}/data`, {
            headers: this._authHeaders(),
        });

    getFeatureCatalog = (): Observable<HistoryFeatureMeta[]> =>
        this._httpClient
            .get<HistoryFeatureMeta[] | { data: HistoryFeatureMeta[] }>(`${environment.apiUrl}/v2/app-features`, {
                headers: this._authHeaders(),
                params: toHttpParams({ columns: 'code name nameES', lean: true }),
            })
            .pipe(map((res) => (Array.isArray(res) ? res : res?.data || [])));

    getTopSales = (params: Record<string, unknown> = {}): Observable<HistoryTopSalesResult> =>
        this._httpClient
            .get<HistoryTopSalesResult | HistoryTopSalesRow[] | { data: HistoryTopSalesRow[] }>(
                `${environment.apiUrl}/v2/api-requests/top-sales`,
                {
                    headers: this._authHeaders(),
                    params: toHttpParams(params),
                }
            )
            .pipe(map((res) => normalizeTopSales(res)));

    private _listQuery = (params: HistoryListParams = {}) => ({
        columns: params.moreColumns ? `${LIST_COLUMNS} ${params.moreColumns}` : LIST_COLUMNS,
        lean: true,
        sort: '-createdAt',
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        like_code: params.like_code,
        search: params.search,
        searchCodes: params.searchCodes,
        where_code: params.where_code,
        historyBucket: params.historyBucket,
        whereGTE_createdAt: params.whereGTE_createdAt,
        whereLTE_createdAt: params.whereLTE_createdAt,
        prefix_endpoint: params.country ? `/v2/${params.country.toLowerCase()}/` : undefined,
        where_costCenter: params.costCenter,
        team: params.team,
    });

    private _authHeaders = (): Record<string, string> => {
        const token = localStorage.getItem('accessToken');
        return token ? { Authorization: `Bearer ${token}` } : {};
    };
}
