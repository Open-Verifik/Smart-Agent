import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from 'environments/environment';
import { firstValueFrom, timeout } from 'rxjs';
import {
    LiveDemoBootstrapResponse,
    LiveDemoDecryptRequest,
    LiveDemoDecryptResult,
    LiveDemoEnrollSessionRequest,
    LiveDemoEnrollSessionResponse,
    LiveDemoPreviewRequest,
    LiveDemoPreviewResult,
} from './live-demo.models';

interface ApiDataEnvelope<T> {
    data?: T;
}

const REQUEST_TIMEOUT_MS = 35_000;

@Injectable({ providedIn: 'root' })
export class LiveDemoApiService {
    private readonly http = inject(HttpClient);
    private readonly assetBase64Cache = new Map<string, Promise<string>>();

    private get baseUrl(): string {
        return `${(environment.baseUrl || '').replace(/\/$/, '')}/v2/fleet/live-demo`;
    }

    hasAuthToken(): boolean {
        return Boolean(this.readAccessToken());
    }

    stripDataUrlPrefix(base64OrDataUrl: string): string {
        return (base64OrDataUrl || '')
            .trim()
            .replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, '');
    }

    async urlToBase64(assetUrl: string): Promise<string> {
        const cached = this.assetBase64Cache.get(assetUrl);
        if (cached) {
            return cached;
        }

        const promise = (async () => {
            const response = await fetch(assetUrl);
            if (!response.ok) {
                throw new Error(
                    `Failed to load selfie asset (${response.status}): ${assetUrl}`
                );
            }
            const blob = await response.blob();
            const dataUrl = await new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => {
                    if (typeof reader.result === 'string') {
                        resolve(reader.result);
                    } else {
                        reject(new Error('Could not convert asset blob to base64'));
                    }
                };
                reader.onerror = () =>
                    reject(
                        reader.error ?? new Error('FileReader error loading asset')
                    );
                reader.readAsDataURL(blob);
            });
            return this.stripDataUrlPrefix(dataUrl);
        })();

        this.assetBase64Cache.set(assetUrl, promise);
        try {
            return await promise;
        } catch (err) {
            this.assetBase64Cache.delete(assetUrl);
            throw err;
        }
    }

    async bootstrap(): Promise<LiveDemoBootstrapResponse> {
        const res = await firstValueFrom(
            this.http
                .get<
                    LiveDemoBootstrapResponse | ApiDataEnvelope<LiveDemoBootstrapResponse>
                >(`${this.baseUrl}/bootstrap`, {
                    headers: this.buildHeaders(),
                })
                .pipe(timeout(REQUEST_TIMEOUT_MS))
        );
        return this.unwrap<LiveDemoBootstrapResponse>(res);
    }

    async seedProjects(): Promise<LiveDemoBootstrapResponse> {
        const res = await firstValueFrom(
            this.http
                .post<
                    LiveDemoBootstrapResponse | ApiDataEnvelope<LiveDemoBootstrapResponse>
                >(
                    `${this.baseUrl}/seed`,
                    {},
                    { headers: this.buildHeaders() }
                )
                .pipe(timeout(REQUEST_TIMEOUT_MS))
        );
        return this.unwrap<LiveDemoBootstrapResponse>(res);
    }

    async decrypt(
        payload: LiveDemoDecryptRequest
    ): Promise<LiveDemoDecryptResult> {
        const body: LiveDemoDecryptRequest = {
            scenarioId: payload.scenarioId,
            faceBase64: this.stripDataUrlPrefix(payload.faceBase64),
            ...(payload.customHumanId
                ? { customHumanId: payload.customHumanId }
                : {}),
        };

        const res = await firstValueFrom(
            this.http
                .post<
                    LiveDemoDecryptResult | ApiDataEnvelope<LiveDemoDecryptResult>
                >(`${this.baseUrl}/decrypt`, body, {
                    headers: this.buildHeaders(),
                })
                .pipe(timeout(REQUEST_TIMEOUT_MS))
        );
        return this.unwrap<LiveDemoDecryptResult>(res);
    }

    async preview(
        payload: LiveDemoPreviewRequest
    ): Promise<LiveDemoPreviewResult> {
        const body: LiveDemoPreviewRequest = {
            scenarioId: payload.scenarioId,
            ...(payload.customHumanId
                ? { customHumanId: payload.customHumanId }
                : {}),
        };

        const res = await firstValueFrom(
            this.http
                .post<
                    LiveDemoPreviewResult | ApiDataEnvelope<LiveDemoPreviewResult>
                >(`${this.baseUrl}/preview`, body, {
                    headers: this.buildHeaders(),
                })
                .pipe(timeout(REQUEST_TIMEOUT_MS))
        );
        return this.unwrap<LiveDemoPreviewResult>(res);
    }

    async enrollSession(
        payload: LiveDemoEnrollSessionRequest
    ): Promise<LiveDemoEnrollSessionResponse> {
        const body: LiveDemoEnrollSessionRequest = {
            faceBase64: this.stripDataUrlPrefix(payload.faceBase64),
            fullName: payload.fullName,
            plate: payload.plate,
        };

        const res = await firstValueFrom(
            this.http
                .post<
                    | LiveDemoEnrollSessionResponse
                    | ApiDataEnvelope<LiveDemoEnrollSessionResponse>
                >(`${this.baseUrl}/enroll-session`, body, {
                    headers: this.buildHeaders(),
                })
                .pipe(timeout(REQUEST_TIMEOUT_MS))
        );
        return this.unwrap<LiveDemoEnrollSessionResponse>(res);
    }

    private readAccessToken(): string | null {
        try {
            if (typeof window === 'undefined' || !window.localStorage) {
                return null;
            }
            const token = window.localStorage.getItem('accessToken');
            return token && token.trim().length > 0 ? token.trim() : null;
        } catch {
            return null;
        }
    }

    private buildHeaders(): HttpHeaders {
        let headers = new HttpHeaders({
            'Content-Type': 'application/json',
            Accept: 'application/json',
        });
        const token = this.readAccessToken();
        if (token) {
            headers = headers.set('Authorization', `Bearer ${token}`);
        }
        return headers;
    }

    private unwrap<T>(response: T | ApiDataEnvelope<T>): T {
        if (
            response &&
            typeof response === 'object' &&
            'data' in response &&
            (response as ApiDataEnvelope<T>).data !== undefined
        ) {
            return (response as ApiDataEnvelope<T>).data as T;
        }
        return response as T;
    }
}
