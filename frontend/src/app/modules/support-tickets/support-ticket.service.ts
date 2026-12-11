import { Injectable, inject, signal } from '@angular/core';
import { HttpWrapperService } from 'app/core/services/http-wrapper.service';
import { environment } from 'environments/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import {
    SupportTicketFilters,
    SupportTicketFormData,
    SupportTicketListResponse,
    SupportTicketPriority,
    SupportTicketQueryParams,
    SupportTicketResponse,
    SupportTicketStatus,
    SupportTicketThread,
} from './support-ticket.types';

/**
 * Client-facing support responses may include `canEscalate`.
 * Only an explicit `true` allows priority changes. A missing flag is not permission.
 */
export function readSupportCanEscalate(response: unknown): boolean | undefined {
    if (!response || typeof response !== 'object') return undefined;

    const record = response as Record<string, unknown>;
    if (Object.prototype.hasOwnProperty.call(record, 'canEscalate')) {
        return record['canEscalate'] === true;
    }

    const data = record['data'];
    if (data && typeof data === 'object' && !Array.isArray(data)) {
        const ticket = data as Record<string, unknown>;
        if (Object.prototype.hasOwnProperty.call(ticket, 'canEscalate')) {
            return ticket['canEscalate'] === true;
        }
    }

    return undefined;
}

/** Priority sent on create when the API has allowed escalation. Omitted otherwise. */
export function clientTicketPriority(
    canEscalate: boolean,
    urgent: boolean
): { priority?: Extract<SupportTicketPriority, 'critical' | 'normal'> } {
    if (!canEscalate) return {};
    return { priority: urgent ? 'critical' : 'normal' };
}

/** Drops client priority / urgent fields unless escalation is allowed. */
export function withoutClientPriority<T extends { priority?: unknown }>(
    body: T,
    canEscalate: boolean
): T {
    if (canEscalate) return body;
    const next = { ...body } as T & { priority?: unknown; urgent?: unknown };
    delete next.priority;
    delete next.urgent;
    return next;
}

@Injectable({ providedIn: 'root' })
export class SupportTicketService {
    private readonly _http = inject(HttpWrapperService);

    /** Latest explicit `canEscalate` from a client-facing support response. Defaults to false. */
    readonly canEscalate = signal(false);

    private get _base(): string {
        return `${environment.apiUrl}/v2/support-tickets`;
    }

    getSupportTickets(filters: SupportTicketFilters = {}): Observable<SupportTicketListResponse> {
        const params = this._buildQueryParams(filters);

        return this._http.sendRequest('get', this._base, params).pipe(
            map((response: SupportTicketListResponse) => this._captureEscalation(response)),
            catchError((err) => throwError(() => err))
        );
    }

    /**
     * Backend MongoORM runs thread population only when `populates` is present on the query
     * (see verifik-backend `parseRelations`).
     */
    getSupportTicket(id: string): Observable<SupportTicketResponse> {
        const params = {
            populates: ['threads.attachments', 'threads.client', 'threads.superAdmin'],
            populateSelects: JSON.stringify({
                'threads.client': '_id name avatar email',
                'threads.superAdmin': '_id name email',
            }),
        };
        return this._http.sendRequest('get', `${this._base}/${id}`, params).pipe(
            map((response: SupportTicketResponse) => this._captureEscalation(response)),
            catchError((err) => throwError(() => err))
        );
    }

    createSupportTicket(data: SupportTicketFormData): Observable<SupportTicketResponse> {
        const payload = withoutClientPriority(
            {
                originApp: 'smart_agent' as const,
                ...data,
            },
            this.canEscalate()
        );
        return this._http.sendRequest('post', `${this._base}/insert`, payload).pipe(
            map((response: SupportTicketResponse) => this._captureEscalation(response)),
            catchError((err) => throwError(() => err))
        );
    }

    escalateTicket(ticketId: string, reason?: string): Observable<SupportTicketResponse> {
        if (!this.canEscalate()) {
            return throwError(() => new Error('support_escalation_unavailable'));
        }

        return this._http
            .sendRequest('post', `${this._base}/${ticketId}/escalate`, { reason: reason || '' })
            .pipe(
                map((response: SupportTicketResponse) => this._captureEscalation(response)),
                catchError((err) => throwError(() => err))
            );
    }

    createThread(
        ticketId: string,
        body: { message: string; attachments?: string[] }
    ): Observable<{ data: SupportTicketThread }> {
        return this._http
            .sendRequest('post', `${this._base}/${ticketId}/thread`, body)
            .pipe(catchError((err) => throwError(() => err)));
    }

    markThreadsAsSeen(threadIds: string[]): Observable<unknown> {
        return this._http
            .sendRequest('put', `${this._base}/threads/seen`, { threadIds })
            .pipe(catchError((err) => throwError(() => err)));
    }

    private _buildQueryParams(filters: SupportTicketFilters): SupportTicketQueryParams {
        const params: SupportTicketQueryParams = {};

        if (filters.search?.trim()) {
            const searchTerm = filters.search.trim();
            if (!isNaN(Number(searchTerm))) {
                params['?like_number'] = searchTerm;
            } else {
                params['?like_title'] = searchTerm;
                params['?like_subject'] = searchTerm;
            }
        }

        if (filters.status) {
            if (Array.isArray(filters.status) && filters.status.length > 0) {
                params['?in_status'] = filters.status as SupportTicketStatus[];
            } else if (typeof filters.status === 'string' && filters.status.trim()) {
                params['?where_status'] = filters.status as SupportTicketStatus;
            }
        }

        if (filters.category?.trim()) {
            params['?where_category'] = filters.category.trim();
        }

        if (filters.page && filters.page > 0) params.page = filters.page;
        if (filters.limit && filters.limit > 0) params.limit = filters.limit;

        if (filters.sortBy?.trim()) {
            const sortDirection = filters.sortOrder === 'asc' ? '' : '-';
            params.sort = `${sortDirection}${filters.sortBy.trim()}`;
        }

        params.countByStatus = true;
        params.populates = ['client', 'assignee'];

        return params;
    }

    private _captureEscalation<T>(response: T): T {
        const allowed = readSupportCanEscalate(response);
        if (allowed !== undefined) this.canEscalate.set(allowed);
        return response;
    }
}
