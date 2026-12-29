import { HttpBackend, HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { StaffPermissionService } from 'app/core/permissions';
import { UsageApiService } from 'app/core/usage/usage-api.service';
import { projectHasOnboardingFlow } from 'app/modules/smart-enroll/projects/onboarding-flow.util';
import { SmartEnrollProjectsService } from 'app/modules/smart-enroll/projects/smart-enroll-projects.service';
import type {
    AppRegistrationDetail,
    EnrollProject,
} from 'app/modules/smart-enroll/projects/smart-enroll-projects.types';
import { environment } from 'environments/environment';
import { catchError, forkJoin, map, type Observable, of, timeout } from 'rxjs';
import {
    latestFirst,
    toWaitingPerson,
    WAITING_POPULATE_SELECTS,
    WAITING_POPULATES,
    type MonthUsage,
    type RecentItem,
    type WaitingPerson,
} from './home-overview.util';

export interface WaitingPeople {
    total: number;
    longest: WaitingPerson | null;
}

export interface RecentWork {
    items: RecentItem[];
    /** Where sign-ups arrive, or null when the account has no SmartEnroll project it can open. */
    latestProjectId: string | null;
}

/** Recent work waits for its slowest list, so none of them may hold it for long. */
const LIST_TIMEOUT_MS = 8000;

/** Everything here answers `null` or nothing when a call fails: Home never stops for one of them. */
@Injectable({ providedIn: 'root' })
export class HomeOverviewService {
    private readonly _http = inject(HttpClient);
    /** Past the interceptors: a 401 from the chat server must not sign anyone out of Home. */
    private readonly _quietHttp = new HttpClient(inject(HttpBackend));
    private readonly _permissions = inject(StaffPermissionService);
    private readonly _projects = inject(SmartEnrollProjectsService);
    private readonly _usage = inject(UsageApiService);

    /** `null` when it isn't known, so Home doesn't say that nobody waits. */
    waiting(): Observable<WaitingPeople | null> {
        if (
            !this._permissions.canAny([
                ['smartEnrollRecords', 'read'],
                ['smartEnrollProjects', 'read'],
                ['humanAuthn', 'read'],
            ])
        ) {
            return of(null);
        }

        return this._http
            .get<{ data?: AppRegistrationDetail[]; total?: number }>(
                `${environment.apiUrl}/v2/app-registrations`,
                {
                    headers: this._headers(),
                    params: {
                        where_status: 'NEEDS_MANUAL_VERIFICATION',
                        sort: 'createdAt',
                        page: '1',
                        perPage: '1',
                        populates: WAITING_POPULATES,
                        populateSelects: JSON.stringify(WAITING_POPULATE_SELECTS),
                    },
                }
            )
            .pipe(
                map((res) => {
                    const [first] = res?.data ?? [];
                    return {
                        total: res?.total ?? (first ? 1 : 0),
                        longest: first ? toWaitingPerson(first) : null,
                    };
                }),
                catchError(() => of(null))
            );
    }

    recent(userId: string): Observable<RecentWork> {
        return forkJoin([this._enrollProjects(), this._reports(), this._chats(userId)]).pipe(
            map(([projects, reports, chats]) => ({
                items: latestFirst([
                    ...projects.map(
                        (project): RecentItem => ({
                            kind: 'project',
                            id: project._id,
                            name: project.name,
                            at: project.updatedAt || project.createdAt || '',
                            link: ['/smart-enroll/projects', project._id, 'records'],
                        })
                    ),
                    ...reports,
                    ...chats,
                ]),
                latestProjectId: projects[0]?._id ?? null,
            }))
        );
    }

    /** The same count as the globe and the usage report, so Home never shows two totals for one month. */
    month(): Observable<MonthUsage | null> {
        const now = new Date();
        return this._usage
            .getUsage({
                groupBy: 'country',
                startDate: new Date(now.getFullYear(), now.getMonth(), 1).toISOString(),
                endDate: now.toISOString(),
                limit: 1,
            })
            .pipe(
                map(({ totals }) => ({
                    total: totals.totalRequests,
                    found: totals.ok,
                    notFound: totals.failed + totals.timedOut,
                })),
                catchError(() => of(null))
            );
    }

    private _enrollProjects(): Observable<EnrollProject[]> {
        if (
            !this._permissions.canAny([
                ['smartEnrollRecords', 'read'],
                ['smartEnrollProjects', 'read'],
            ])
        )
            return of([]);
        return this._projects.listProjects().pipe(
            map((projects) => projects.filter(projectHasOnboardingFlow)),
            map((projects) =>
                [...projects].sort(
                    (a, b) => Date.parse(b.updatedAt ?? '') - Date.parse(a.updatedAt ?? '')
                )
            ),
            timeout(LIST_TIMEOUT_MS),
            catchError(() => of([]))
        );
    }

    private _reports(): Observable<RecentItem[]> {
        if (!this._permissions.can('smartReportsBatch', 'read')) return of([]);
        return this._http
            .get<{
                data?: { _id: string; name: string; updatedAt?: string }[];
            }>(`${environment.apiUrl}/v2/batch-configurations`, {
                headers: this._headers(),
                params: { page: '1', perPage: '3', sort: '-updatedAt' },
            })
            .pipe(
                map((res) =>
                    (res?.data ?? []).map(
                        (report): RecentItem => ({
                            kind: 'report',
                            id: report._id,
                            name: report.name,
                            at: report.updatedAt ?? '',
                            link: ['/smart-reports', report._id],
                        })
                    )
                ),
                timeout(LIST_TIMEOUT_MS),
                catchError(() => of([]))
            );
    }

    private _chats(userId: string): Observable<RecentItem[]> {
        if (!userId) return of([]);
        return this._quietHttp
            .get<
                { id: string; title: string; updated_at: string }[]
            >(`${environment.smartAgentUrl}/api/agent/conversations`, { headers: this._headers(), params: { walletAddress: userId } })
            .pipe(
                map((chats) =>
                    (Array.isArray(chats) ? chats : []).map(
                        (chat): RecentItem => ({
                            kind: 'chat',
                            id: chat.id,
                            name: chat.title,
                            at: chat.updated_at,
                            link: ['/chat'],
                        })
                    )
                ),
                timeout(LIST_TIMEOUT_MS),
                catchError(() => of([]))
            );
    }

    private _headers(): Record<string, string> {
        const token =
            typeof localStorage === 'undefined' ? null : localStorage.getItem('accessToken');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }
}
