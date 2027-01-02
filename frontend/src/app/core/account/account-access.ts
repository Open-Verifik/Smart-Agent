import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

/** What `GET /v2/account-access` says the account may do right now. */
export type AccountAccessLevel = 'test' | 'limited' | 'verification_required' | 'full';

export interface AccountAccessWindow {
    used: number;
    limit: number;
    resetAt: string;
}

export interface AccountAccess {
    level: AccountAccessLevel;
    live: boolean;
    verified: boolean;
    canGoLive: boolean;
    limits: { perHour: number; perDay: number } | null;
    usage: { hour: AccountAccessWindow; day: AccountAccessWindow } | null;
    firstPurchaseLimitUsd: number | null;
    verificationUrl: string | null;
}

export interface AccountAccessRefusal {
    kind: 'limit' | 'verification_required';
    /** Which limit ran out and what it is. Missing when the server answers with the message only. */
    window?: 'hour' | 'day';
    limits?: { perHour: number; perDay: number };
    resetAt?: string;
}

/** Reads the two refusals an account without KYC can get from a live request. */
export function readAccountAccessRefusal(error: unknown): AccountAccessRefusal | null {
    if (!(error instanceof HttpErrorResponse)) return null;

    const { message, window, limits, resetAt } = error.error ?? {};

    if (error.status === 429 && message === 'identity_verification_limit') {
        return { kind: 'limit', window, limits, resetAt };
    }
    if (error.status === 403 && message === 'identity_verification_required') {
        return { kind: 'verification_required' };
    }

    return null;
}

/** Only answers of paid requests are signed, so a signature means that one was used. */
export function isPaidResponse(event: unknown): boolean {
    return (
        event instanceof HttpResponse &&
        Boolean((event.body as { signature?: unknown } | null)?.signature)
    );
}

/** The window that stops the next request, or null while there are requests left. */
export function usedUpWindow(access: AccountAccess | null): AccountAccessWindow | null {
    const usage = access?.usage;

    if (!usage) return null;
    if (usage.day.used >= usage.day.limit) return usage.day;
    if (usage.hour.used >= usage.hour.limit) return usage.hour;

    return null;
}

/** A report or list that needs more live requests than the account has left. */
export interface RequestShortage {
    needed: number;
    left: number;
    window: 'hour' | 'day';
    resetAt: string;
    /** False when waiting is not enough, because it needs more than the limit allows at once. */
    fitsLater: boolean;
}

/** Each source of a report, for each record, counts as one live request. Null when there are enough, or no limit. */
export function requestShortage(access: AccountAccess | null, needed: number): RequestShortage | null {
    if (access?.level !== 'limited' || !access.usage) return null;

    const { hour, day } = access.usage;
    const hourLeft = Math.max(0, hour.limit - hour.used);
    const dayLeft = Math.max(0, day.limit - day.used);
    const window = dayLeft < hourLeft ? 'day' : 'hour';
    const left = Math.min(hourLeft, dayLeft);

    if (needed <= left) return null;

    return { needed, left, window, resetAt: access.usage[window].resetAt, fitsLater: needed <= hour.limit };
}

/** Lets the HTTP interceptor report what it saw without depending on the account service. */
@Injectable({ providedIn: 'root' })
export class AccountAccessEvents {
    readonly refused$ = new Subject<AccountAccessRefusal>();
    readonly used$ = new Subject<void>();
}
