import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable, catchError, firstValueFrom, throwError } from 'rxjs';

/** Source bucket for an uploaded attachment (mirrors backend enum). */
export type AttachmentSource = 'project' | 'support-ticket';

/** Minimal attachment shape returned by `POST /v2/attachments`. */
export interface Attachment {
    _id: string;
    name: string;
    url: string;
    signedUrl?: string;
    expiresAt?: string;
    size?: number;
    type?: string;
    source?: AttachmentSource;
    preview?: string;
    metadata?: Record<string, unknown>;
}

interface CreateAttachmentBody {
    file: string;
    name: string;
    size?: number;
    type?: string;
    source?: AttachmentSource;
    expirationDays?: number;
    metadata?: Record<string, unknown>;
}

/**
 * True only when `url` points at the exact origin of the backend API (scheme + host + port).
 * A plain prefix check would also match `https://api.example.com.evil.net/...`.
 */
export function isBackendDownloadUrl(url: string, apiUrl: string): boolean {
    try {
        const backend = new URL(apiUrl);
        return new URL(url, backend).origin === backend.origin;
    } catch {
        return false;
    }
}

/**
 * Thin client for the verifik backend `/v2/attachments` route.
 *
 * Mirrors the surface used by the client-panel `AttachmentService`
 * (file is uploaded as base64 and the response carries the CDN `url`).
 */
@Injectable({ providedIn: 'root' })
export class AttachmentService {
    private _http = inject(HttpClient);

    private get apiUrl(): string {
        return environment.apiUrl;
    }

    private get authHeaders(): Record<string, string> {
        const token = localStorage.getItem('accessToken');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }

    /**
     * Upload a file to the backend; returns the persisted attachment record.
     *
     * The file is read as a base64 data URI and posted to
     * `POST /v2/attachments`. Use {@link deleteAttachment} to clean up later.
     */
    uploadAttachment(
        file: File,
        opts: { source: AttachmentSource; expirationDays?: number; metadata?: Record<string, unknown> } = { source: 'project' }
    ): Observable<{ data: Attachment }> {
        return new Observable((observer) => {
            const reader = new FileReader();
            reader.onload = () => {
                const body: CreateAttachmentBody = {
                    file: reader.result as string,
                    name: file.name,
                    size: file.size,
                    type: file.type,
                    source: opts.source,
                    expirationDays: opts.expirationDays,
                    metadata: { status: 'active', uploadedAt: new Date().toISOString(), ...(opts.metadata || {}) },
                };
                this._http
                    .post<{ data: Attachment }>(`${this.apiUrl}/v2/attachments`, body, { headers: this.authHeaders })
                    .pipe(catchError((err) => throwError(() => err)))
                    .subscribe({
                        next: (res) => observer.next(res),
                        error: (err) => observer.error(err),
                        complete: () => observer.complete(),
                    });
            };
            reader.onerror = () => observer.error(new Error('Failed to read file'));
            reader.readAsDataURL(file);
        });
    }

    /** Best-effort delete (the backend cleans up expired attachments anyway). */
    deleteAttachment(id?: string): Observable<unknown> {
        if (!id) return new Observable((o) => (o.next(null), o.complete()));
        return this._http
            .delete(`${this.apiUrl}/v2/attachments/${id}`, { headers: this.authHeaders })
            .pipe(catchError((err) => throwError(() => err)));
    }

    /** Request a fresh 15-minute signed download URL for a private attachment. */
    refreshAttachmentUrl(
        id: string
    ): Observable<{ data: Attachment & { signedUrl: string; expiresAt: string } }> {
        return this._http
            .post<{ data: Attachment & { signedUrl: string; expiresAt: string } }>(
                `${this.apiUrl}/v2/attachments/${id}/refresh-url`,
                {},
                { headers: this.authHeaders }
            )
            .pipe(catchError((err) => throwError(() => err)));
    }

    /** Resolve relative backend signed paths (`/v2/attachments/signed/...`) against `environment.apiUrl`. */
    resolveDownloadUrl(rawUrl?: string | null): string {
        const value = String(rawUrl || '').trim();
        if (!value) return '';
        if (/^https?:\/\//i.test(value)) return value;
        const base = this.apiUrl.replace(/\/+$/, '');
        return `${base}${value.startsWith('/') ? '' : '/'}${value}`;
    }

    /**
     * Download an attachment via its signed expiring URL.
     * If the token has expired (HTTP 410) or been rejected (403), refreshes the signed link
     * via `POST /v2/attachments/:id/refresh-url` and retries once automatically.
     */
    async downloadAttachmentFromUrl(attachment: Attachment): Promise<void> {
        const initialTarget = this.resolveDownloadUrl(attachment?.signedUrl || attachment?.url);
        if (!initialTarget && !attachment?._id) {
            throw new Error('Attachment URL is missing');
        }

        const fetchFile = async (url: string): Promise<Response> => {
            const isBackendTarget = isBackendDownloadUrl(url, this.apiUrl);
            return fetch(url, {
                credentials: 'omit',
                headers: isBackendTarget ? this.authHeaders : undefined,
            });
        };

        let targetUrl = initialTarget;
        let response = targetUrl ? await fetchFile(targetUrl) : null;

        if ((!response || response.status === 410 || response.status === 403) && attachment?._id) {
            const refreshed = await firstValueFrom(this.refreshAttachmentUrl(attachment._id));
            const nextUrl = this.resolveDownloadUrl(refreshed?.data?.signedUrl || refreshed?.data?.url);
            if (!nextUrl) {
                throw new Error('Failed to refresh attachment download link');
            }
            attachment.url = refreshed.data.url;
            attachment.signedUrl = refreshed.data.signedUrl;
            attachment.expiresAt = refreshed.data.expiresAt;
            targetUrl = nextUrl;
            response = await fetchFile(targetUrl);
        }

        if (!response || !response.ok) {
            throw new Error(`HTTP ${response?.status ?? 'ERR'}`);
        }

        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = objectUrl;
        anchor.download = attachment.name?.trim() || 'attachment';
        anchor.rel = 'noopener noreferrer';
        anchor.click();
        URL.revokeObjectURL(objectUrl);
    }
}
