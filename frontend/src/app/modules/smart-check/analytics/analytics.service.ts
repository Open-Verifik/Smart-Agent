import { Injectable, inject } from '@angular/core';
import { UsageApiService, type UsageGroup } from 'app/core/usage/usage-api.service';
import { DateTime } from 'luxon';
import { catchError, from, map, mergeMap, type Observable, of } from 'rxjs';
import { CreditsService } from '../../add-credits/services/credits.service';
import {
    HistoryService,
    type ApiRequest,
    type HistoryTopSalesRow,
} from '../../history/history.service';
import { SettingsService, type NotificationSettings } from '../../settings/settings.service';
import { createdAtRangeParams } from '../../settings/usage-history/usage-history-date-params.util';
import { laneOf, type StatusLane } from '../../status-check/status-lane.util';
import { StatusCheckService } from '../../status-check/status-check.service';
import type {
    AppFeature,
    ClientSubscription,
    SubscriptionPlan,
} from '../../subscription-plans/subscription-plan.types';
import { SubscriptionService } from '../../subscription-plans/subscription.service';
import { windowOf, type Span } from './analytics.util';

/** The emails that are told when a service stops answering. */
export interface ServiceAlert {
    _id: string;
    emails: string[];
    appFeature?: { code?: string };
}

const MAX_EMAILS = 5;
const AT_ONCE = 4;

const listOf = <T>(answer: unknown): T[] => {
    const data = (answer as { data?: unknown })?.data ?? answer;
    return Array.isArray(data) ? (data as T[]) : [];
};

/** Saved lists can come as one text with commas. */
const emailsOf = (alert: ServiceAlert): string[] =>
    [alert.emails ?? []]
        .flat()
        .flatMap((text) => String(text).split(','))
        .map((email) => email.trim())
        .filter(Boolean);

/** Everything the Analytics page of SmartCheck asks for. */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
    private readonly _usage = inject(UsageApiService);
    private readonly _history = inject(HistoryService);
    private readonly _status = inject(StatusCheckService);
    private readonly _settings = inject(SettingsService);
    private readonly _subscriptions = inject(SubscriptionService);
    private readonly _credits = inject(CreditsService);

    /** The days of the page and as many before them. */
    days(span: Span, code: string): Observable<UsageGroup[]> {
        const { before, end } = windowOf(span);
        return this._usage
            .getUsage({
                groupBy: 'day',
                startDate: before.toUTC().toISO()!,
                endDate: end.toUTC().toISO()!,
                timezone: DateTime.local().zoneName ?? undefined,
                code: code || undefined,
                limit: 200,
            })
            .pipe(map((report) => report.groups));
    }

    services(span: Span): Observable<HistoryTopSalesRow[]> {
        const { start, end } = windowOf(span);
        return this._history
            .getTopSales({ source: 'requests', limit: 100, ...createdAtRangeParams(start, end) })
            .pipe(map(({ rows }) => rows.filter((row) => row._id && row.total > 0)));
    }

    latest(code: string, limit: number): Observable<ApiRequest[]> {
        return this._history
            .listForExport({
                limit,
                // Without it the server leaves out the ones that failed.
                historyBucket: 'all',
                where_code: code || undefined,
                moreColumns: 'duration country isSandbox exception.code exception.message',
            })
            .pipe(map(({ data }) => data ?? []));
    }

    /** How each service is right now, one after the other as they arrive. */
    lanes(codes: string[]): Observable<{ code: string; lane: StatusLane }> {
        return from(codes).pipe(
            mergeMap(
                (code) =>
                    this._status
                        .getStatusRecord({
                            where_code: code,
                            page: 1,
                            perPage: 1,
                            sort: '-createdAt',
                        })
                        .pipe(
                            map((answer) => listOf<{ status?: string }>(answer)[0]?.status ?? ''),
                            catchError(() => of('')),
                            map((status) => ({ code, lane: laneOf(status) }))
                        ),
                AT_ONCE
            )
        );
    }

    alerts(): Observable<ServiceAlert[]> {
        return this._status.getIncidentsSubscriptions({ populates: ['appFeature'] }).pipe(
            map((answer) =>
                listOf<ServiceAlert>(answer).map((alert) => ({
                    ...alert,
                    emails: emailsOf(alert),
                }))
            )
        );
    }

    /** Adds one address, and leaves those that others added. `full` when there is no room for it. */
    addAlert(code: string, email: string, alert?: ServiceAlert): Observable<'full' | 'saved'> {
        if (!alert)
            return this._status
                .postIncidentsSubscriptions(alertBody(code, [email]))
                .pipe(map(() => 'saved' as const));
        if (alert.emails.length >= MAX_EMAILS) return of('full' as const);
        return this._status
            .putIncidentsSubscriptions({
                _id: alert._id,
                ...alertBody(code, [...alert.emails, email]),
            })
            .pipe(map(() => 'saved' as const));
    }

    removeAlert(code: string, email: string, alert: ServiceAlert): Observable<unknown> {
        const emails = alert.emails.filter((item) => item.toLowerCase() !== email.toLowerCase());
        return emails.length
            ? this._status.putIncidentsSubscriptions({
                  _id: alert._id,
                  ...alertBody(code, emails),
              })
            : this._status.deleteIncidentsSubscriptions({ _id: alert._id });
    }

    mails(clientId: string): Observable<NotificationSettings | null> {
        return this._settings.getNotificationSettings(clientId).pipe(map(({ data }) => data));
    }

    saveMails(
        saved: NotificationSettings | null,
        change: Partial<NotificationSettings>
    ): Observable<NotificationSettings | null> {
        return (
            saved?._id
                ? this._settings.updateNotificationSettings(saved._id, { ...change, _id: saved._id })
                : this._settings.createNotificationSettings(change)
        ).pipe(map(({ data }) => data));
    }

    plans(): Observable<SubscriptionPlan[]> {
        return this._subscriptions
            .getPricingTableDisplay()
            .pipe(map(({ data }) => data?.plans ?? []));
    }

    subscription(): Observable<ClientSubscription | null> {
        return this._subscriptions
            .getMySubscription({ where_active: true, findOne: 1 })
            .pipe(map(({ data }) => data ?? null));
    }

    /** With the prices this account has. */
    features(): Observable<AppFeature[]> {
        return this._subscriptions.getMyListAppFeatures().pipe(
            map(({ data }) => {
                const list = data as unknown as AppFeature[] | { docs?: AppFeature[] };
                return Array.isArray(list) ? list : (list?.docs ?? []);
            })
        );
    }

    rechargesAlone(): Observable<boolean> {
        return this._credits
            .getAutoRechargeConfig()
            .pipe(map(({ data }) => !!data?.autoCharge?.hasAutoCharge));
    }
}

const alertBody = (code: string, emails: string[]) => ({
    emails,
    appFeature: code,
    alias: `${code}@mg.verifik.co`,
});
