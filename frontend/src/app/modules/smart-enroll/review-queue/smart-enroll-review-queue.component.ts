import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    HostListener,
    OnDestroy,
    OnInit,
    inject,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { StaffPermissionService } from 'app/core/permissions';
import { environment } from 'environments/environment';
import { Observable, Subject, catchError, forkJoin, map, of, takeUntil } from 'rxjs';

export type QueueSourceType = 'all' | 'kyc' | 'ticket';
export type SlaTier = 'ok' | 'warn' | 'breach';

export const REVIEW_QUEUE_KYC_STORAGE_KEY = 'verifik_review_queue_kyc_v1';

export interface ReviewQueueKycSnapshotItem {
    projectId: string;
    recordId: string;
    title: string;
}

export interface SmartAgentReviewItem {
    id: string;
    type: Exclude<QueueSourceType, 'all'>;
    title: string;
    subtitle: string;
    projectOrCategory: string;
    status: string;
    createdAt: string;
    ageMinutes: number;
    sla: SlaTier;
    link: string;
    queryParams?: Record<string, string>;
}

@Component({
    selector: 'app-smart-enroll-review-queue',
    templateUrl: './smart-enroll-review-queue.component.html',
    styleUrls: ['./smart-enroll-review-queue.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatIconModule,
        MatProgressSpinnerModule,
        TranslocoPipe,
    ],
})
export class SmartEnrollReviewQueueComponent implements OnInit, OnDestroy {
    private readonly _http = inject(HttpClient);
    private readonly _permissions = inject(StaffPermissionService);
    private readonly _router = inject(Router);
    private readonly _transloco = inject(TranslocoService);
    private readonly _cdr = inject(ChangeDetectorRef);
    private readonly _destroy$ = new Subject<void>();

    loading = false;
    items: SmartAgentReviewItem[] = [];
    failedSources: string[] = [];
    activeType: QueueSourceType = 'all';
    onlySlaRisk = false;
    selectedIndex = 0;
    searchControl = new FormControl('', { nonNullable: true });
    lastUpdatedAt: Date | null = null;

    ngOnInit(): void {
        this.searchControl.valueChanges
            .pipe(takeUntil(this._destroy$))
            .subscribe(() => {
                this.selectedIndex = 0;
                this._cdr.markForCheck();
            });
        this.loadQueue();
    }

    ngOnDestroy(): void {
        this._destroy$.next();
        this._destroy$.complete();
    }

    @HostListener('document:keydown', ['$event'])
    onKeydown(event: KeyboardEvent): void {
        const target = event.target as HTMLElement | null;
        if (
            target &&
            (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName) ||
                target.isContentEditable ||
                Boolean(target.closest('button, a, [role="button"], [role="dialog"]')))
        ) {
            return;
        }
        if (document.querySelector('[role="dialog"], .cdk-overlay-pane')) {
            return;
        }
        if (event.metaKey || event.ctrlKey || event.altKey) {
            return;
        }
        const list = this.filteredItems;
        const key = event.key.toLowerCase();
        if (key === 'j' || key === 'arrowdown') {
            if (!list.length) return;
            event.preventDefault();
            this.selectedIndex = Math.min(list.length - 1, this.selectedIndex + 1);
            this._cdr.markForCheck();
        } else if (key === 'k' || key === 'arrowup') {
            if (!list.length) return;
            event.preventDefault();
            this.selectedIndex = Math.max(0, this.selectedIndex - 1);
            this._cdr.markForCheck();
        } else if (key === 'enter') {
            const current = list[this.selectedIndex];
            if (current) {
                event.preventDefault();
                this.openItem(current);
            }
        } else if (key === 'r') {
            event.preventDefault();
            this.loadQueue();
        }
    }

    get counts() {
        return {
            all: this.items.length,
            slaRisk: this.items.filter((i) => i.sla === 'breach').length,
            kyc: this.items.filter((i) => i.type === 'kyc').length,
            ticket: this.items.filter((i) => i.type === 'ticket').length,
        };
    }

    get filteredItems(): SmartAgentReviewItem[] {
        const term = this.searchControl.value.trim().toLowerCase();
        return this.items.filter((item) => {
            if (this.activeType !== 'all' && item.type !== this.activeType) {
                return false;
            }
            if (this.onlySlaRisk && item.sla !== 'breach') {
                return false;
            }
            if (!term) return true;
            return (
                item.title.toLowerCase().includes(term) ||
                item.subtitle.toLowerCase().includes(term) ||
                item.projectOrCategory.toLowerCase().includes(term) ||
                item.status.toLowerCase().includes(term)
            );
        });
    }

    setType(type: QueueSourceType): void {
        this.activeType = type;
        this.onlySlaRisk = false;
        this.selectedIndex = 0;
        this._cdr.markForCheck();
    }

    toggleSlaRisk(): void {
        this.onlySlaRisk = !this.onlySlaRisk;
        this.selectedIndex = 0;
        this._cdr.markForCheck();
    }

    openItem(item: SmartAgentReviewItem): void {
        if (item.type === 'kyc' && item.queryParams?.from === 'review-queue') {
            try {
                const snapshot: ReviewQueueKycSnapshotItem[] = this.filteredItems
                    .filter((row) => row.type === 'kyc' && row.queryParams?.from === 'review-queue')
                    .map((row) => {
                        const parts = row.link.split('/');
                        return {
                            projectId: parts[3] || '',
                            recordId: parts[5] || '',
                            title: row.title,
                        };
                    })
                    .filter((entry) => Boolean(entry.projectId && entry.recordId));
                sessionStorage.setItem(REVIEW_QUEUE_KYC_STORAGE_KEY, JSON.stringify(snapshot));
            } catch {
                // Ignore storage quota or restricted-mode errors
            }
        }
        void this._router.navigate([item.link], {
            queryParams: item.queryParams,
        });
    }

    loadQueue(): void {
        this.loading = true;
        this.failedSources = [];
        this._cdr.markForCheck();

        const token = typeof localStorage !== 'undefined' ? localStorage.getItem('accessToken') : null;
        const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
        const apiUrl = environment.apiUrl;
        const requests: Array<Observable<SmartAgentReviewItem[]>> = [];

        if (this._permissions.canAny([['smartEnrollRecords', 'read'], ['smartEnrollProjects', 'read'], ['humanAuthn', 'read']])) {
            requests.push(
                this._http
                    .get<{ data?: any[] }>(`${apiUrl}/v2/app-registrations`, {
                        headers,
                        params: {
                            where_status: 'NEEDS_MANUAL_VERIFICATION',
                            perPage: '50',
                            page: '1',
                            sort: 'createdAt',
                            populates: ['project', 'informationValidation'],
                        },
                    })
                    .pipe(
                        map((res) =>
                            (res?.data || []).map((rec) => {
                                const createdAt = rec.createdAt || rec.updatedAt || '';
                                const ageMinutes = this._minutesSince(createdAt);
                                const projObj = typeof rec.project === 'object' ? rec.project : null;
                                const projId = projObj?._id || (typeof rec.project === 'string' ? rec.project : '');
                                const info = typeof rec.informationValidation === 'object' ? rec.informationValidation : null;
                                const displayName =
                                    info?.fullName ||
                                    [info?.firstName, info?.lastName].filter(Boolean).join(' ') ||
                                    rec.name ||
                                    rec.email ||
                                    rec._id;
                                return {
                                    id: `kyc-${rec._id}`,
                                    type: 'kyc' as const,
                                    title: displayName,
                                    subtitle: [rec.email || info?.email, rec.phone || info?.phone].filter(Boolean).join(' · '),
                                    projectOrCategory: projObj?.name || 'SmartEnroll',
                                    status: rec.status || 'NEEDS_MANUAL_VERIFICATION',
                                    createdAt,
                                    ageMinutes,
                                    sla: this._slaTier(ageMinutes),
                                    link: projId
                                        ? `/smart-enroll/projects/${projId}/records/${rec._id}`
                                        : '/smart-enroll/projects',
                                    queryParams: projId ? { from: 'review-queue' } : undefined,
                                };
                            })
                        ),
                        catchError(() => {
                            this.failedSources.push('SmartEnroll');
                            return of([] as SmartAgentReviewItem[]);
                        })
                    )
            );
        }

        if (this._permissions.can('supportTickets', 'read')) {
            requests.push(
                this._http
                    .get<{ data?: any[] }>(`${apiUrl}/v2/support-tickets`, {
                        headers,
                        params: {
                            in_status: ['pending', 'progress'],
                            limit: '25',
                            page: '1',
                            sort: 'createdAt',
                        },
                    })
                    .pipe(
                        map((res) =>
                            (res?.data || []).map((t) => {
                                const createdAt = t.createdAt || t.updatedAt || '';
                                const ageMinutes = this._minutesSince(createdAt);
                                return {
                                    id: `tkt-${t._id}`,
                                    type: 'ticket' as const,
                                    title: `#${t.number} ${t.title}`,
                                    subtitle: t.subject || '',
                                    projectOrCategory: t.category || 'support',
                                    status: t.status || 'pending',
                                    createdAt,
                                    ageMinutes,
                                    sla: this._slaTier(ageMinutes),
                                    link: `/support/${t._id}`,
                                };
                            })
                        ),
                        catchError(() => {
                            this.failedSources.push('Support');
                            return of([] as SmartAgentReviewItem[]);
                        })
                    )
            );
        }

        if (!requests.length) {
            this.items = [];
            this.loading = false;
            this.lastUpdatedAt = new Date();
            this._cdr.markForCheck();
            return;
        }

        forkJoin(requests)
            .pipe(takeUntil(this._destroy$))
            .subscribe((groups) => {
                this.items = groups.flat().sort((a, b) => b.ageMinutes - a.ageMinutes);
                this.selectedIndex = 0;
                this.loading = false;
                this.lastUpdatedAt = new Date();
                this._cdr.markForCheck();
            });
    }

    typeIcon(type: SmartAgentReviewItem['type']): string {
        return type === 'kyc' ? 'badge' : 'support_agent';
    }

    slaClass(sla: SlaTier): string {
        switch (sla) {
            case 'breach':
                return 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-300';
            case 'warn':
                return 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-300';
            default:
                return 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300';
        }
    }

    slaDotClass(sla: SlaTier): string {
        switch (sla) {
            case 'breach':
                return 'bg-rose-500 animate-pulse';
            case 'warn':
                return 'bg-amber-500';
            default:
                return 'bg-emerald-500';
        }
    }

    formatAge(minutes: number): string {
        if (minutes < 1) return this._transloco.translate('reviewQueue.justNow');
        if (minutes < 60) return `${Math.round(minutes)}m`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ${Math.round(minutes % 60)}m`;
        const days = Math.floor(hours / 24);
        return `${days}d ${hours % 24}h`;
    }

    private _minutesSince(iso: string): number {
        if (!iso) return 0;
        const ts = Date.parse(iso);
        if (!Number.isFinite(ts)) return 0;
        return Math.max(0, (Date.now() - ts) / 60000);
    }

    private _slaTier(minutes: number): SlaTier {
        if (minutes >= 240) return 'breach';
        if (minutes >= 60) return 'warn';
        return 'ok';
    }
}
