/**
 * Customer-facing support ticket shapes (aligned with verifik-backend + admin panel).
 */

import type { Attachment } from 'app/core/services/attachment.service';

export type SupportTicketCategory =
    | 'billing'
    | 'integration'
    | 'smartCheck'
    | 'smartScan'
    | 'smartEnroll'
    | 'smartAccess'
    | 'other';

export type SupportTicketStatus = 'pending' | 'progress' | 'resolved' | 'cancelled';

export type SupportTicketThreadParticipant = {
    _id: string;
    name?: string;
    email?: string;
};

export interface SupportTicketThread {
    _id: string;
    client: string | SupportTicketThreadParticipant;
    superAdmin?: string | SupportTicketThreadParticipant;
    supportTicket: string;
    message: string;
    /** ObjectIds when unpopulated; full documents when `threads.attachments` is populated. */
    attachments?: (string | Attachment)[];
    seenAt?: string;
    createdAt: string;
    updatedAt: string;
}

export interface SupportTicket {
    _id: string;
    client: string | { _id: string; name?: string; email?: string };
    category: SupportTicketCategory;
    assignee?: string | { _id: string; name?: string };
    number: number;
    status: SupportTicketStatus;
    priority?: SupportTicketPriority;
    threads: SupportTicketThread[];
    title: string;
    subject?: string;
    api?: string;
    source?: string;
    sourceCategory?: string;
    slaAnchorAt?: string | null;
    firstResponseDueAt?: string | null;
    resolutionDueAt?: string | null;
    firstRespondedAt?: string | null;
    slaBreached?: boolean;
    slaContinuous?: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface SupportTicketFilters {
    search?: string;
    status?: SupportTicketStatus | SupportTicketStatus[] | '';
    category?: SupportTicketCategory | '';
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

export interface SupportTicketListResponse {
    data: SupportTicket[];
    total: number;
    limit: number;
    page: number;
    pages: number;
    counts?: { all: number; open: number; closed: number };
    /** Set by the API. Missing means the caller cannot change priority. */
    canEscalate?: boolean;
}

export interface SupportTicketResponse {
    data: SupportTicket;
    /** Set by the API. Missing means the caller cannot change priority. */
    canEscalate?: boolean;
}

export type SupportTicketPriority = 'low' | 'normal' | 'high' | 'critical';

export interface SupportTicketFormData {
    title: string;
    category: SupportTicketCategory;
    priority?: SupportTicketPriority;
    originApp?: 'dashboard' | 'smart_agent' | 'reports_b2c' | 'inbound_email' | 'mcp' | 'api';
    threads: { message: string; attachments?: string[] }[];
    subject?: string;
    api?: string;
}

export interface SupportTicketQueryParams {
    page?: number;
    limit?: number;
    sort?: string;
    countByStatus?: boolean;
    populates?: string | string[];
    [key: string]: unknown;
}

/** Monochrome Obsidian/Zinc + Crisp Blue/Indigo/Emerald/Rose status pill classes (light & dark parity). */
export function supportTicketStatusBadgeClass(status: SupportTicketStatus | string | undefined): string {
    switch (status) {
        case 'pending':
            return 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/60';
        case 'progress':
            return 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200/80 dark:bg-indigo-950/50 dark:text-indigo-300 dark:ring-indigo-800/60';
        case 'resolved':
            return 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/60';
        case 'cancelled':
            return 'bg-zinc-100 text-zinc-700 ring-1 ring-inset ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700/80';
        default:
            return 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/60';
    }
}

export function supportTicketStatusDotClass(status: SupportTicketStatus | string | undefined): string {
    switch (status) {
        case 'pending':
            return 'bg-blue-500 dark:bg-blue-400';
        case 'progress':
            return 'bg-indigo-500 dark:bg-indigo-400';
        case 'resolved':
            return 'bg-emerald-500 dark:bg-emerald-400';
        case 'cancelled':
            return 'bg-zinc-400 dark:bg-zinc-500';
        default:
            return 'bg-blue-500 dark:bg-blue-400';
    }
}

/** Monochrome Obsidian/Zinc + Crisp Rose/Indigo/Zinc priority pill classes (light & dark parity). */
export function supportTicketPriorityBadgeClass(priority: SupportTicketPriority | string | undefined): string {
    switch (priority) {
        case 'critical':
        case 'high':
            return 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800/60';
        case 'low':
            return 'bg-zinc-100 text-zinc-600 ring-1 ring-inset ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-700/80';
        default:
            return 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200/80 dark:bg-indigo-950/50 dark:text-indigo-300 dark:ring-indigo-800/60';
    }
}

export function supportTicketPriorityDotClass(priority: SupportTicketPriority | string | undefined): string {
    switch (priority) {
        case 'critical':
        case 'high':
            return 'bg-rose-500 dark:bg-rose-400';
        case 'low':
            return 'bg-zinc-400 dark:bg-zinc-500';
        default:
            return 'bg-indigo-500 dark:bg-indigo-400';
    }
}
