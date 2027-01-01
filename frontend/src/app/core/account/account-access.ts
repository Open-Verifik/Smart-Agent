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

export type AccountAccessRefusal = 'limit' | 'verification_required';

/** Reads the two refusals an account without KYC can get from a live request. */
export function readAccountAccessRefusal(error: unknown): AccountAccessRefusal | null {
    if (!(error instanceof HttpErrorResponse)) return null;

    const message = String(error.error?.message ?? '');

    if (error.status === 429 && message === 'identity_verification_limit') return 'limit';
    if (error.status === 403 && message === 'identity_verification_required') {
        return 'verification_required';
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

/** Lets the HTTP interceptor report what it saw without depending on the account service. */
@Injectable({ providedIn: 'root' })
export class AccountAccessEvents {
    readonly refused$ = new Subject<AccountAccessRefusal>();
    readonly used$ = new Subject<void>();
}
