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
import { Observable, Subject, catchError, forkJoin, map, of, switchMap, takeUntil } from 'rxjs';
import { ReviewDecisionService } from '../projects/record-review/review-decision.service';
import {
    REVIEW_QUEUE_POPULATE_SELECTS,
    buildQueueReasons,
    type ReviewQueueReason,
} from './review-queue.util';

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
    /** Why the sign-up waits for a person. Empty for tickets. */
    reasons: ReviewQueueReason[];
}

type QueueSource = SmartAgentReviewItem['type'];

interface QueuePage {
    source: QueueSource;
    items: SmartAgentReviewItem[];
    /** Every pending case on the server, loaded or not. */
    total: number;
    /** Set by the first page only. */
    overdue?: number;
}

interface QueueSourceState {
    page: number;
    total: number;
    overdue: number;
}

const PAGE_SIZE: Record<QueueSource, number> = { kyc: 50, ticket: 25 };
const SOURCE_NAME: Record<QueueSource, string> = { kyc: 'SmartEnroll', ticket: 'Support' };
const SLA_BREACH_MINUTES = 240;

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
    private readonly _decisions = inject(ReviewDecisionService);
    private readonly _destroy$ = new Subject<void>();

    loading = false;
    items: SmartAgentReviewItem[] = [];
    failedSources: string[] = [];
    activeType: QueueSourceType = 'all';
    onlySlaRisk = false;
    selectedIndex = 0;
    searchControl = new FormControl('', { nonNullable: true });
    lastUpdatedAt: Date | null = null;

    private readonly _reload$ = new Subject<void>();
    private _sources: Partial<Record<QueueSource, QueueSourceState>> = {};

    ngOnInit(): void {
        this.searchControl.valueChanges.pipe(takeUntil(this._destroy$)).subscribe(() => {
            this.selectedIndex = 0;
            this._cdr.markForCheck();
        });
        this._decisions.saved$
            .pipe(takeUntil(this._destroy$))
            .subscribe(({ recordId }) => this._removeDecided(recordId));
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
        const { ticket } = this._sources;
        const decided = this._decidedItems;
        const kyc = Math.max(0, (this._sources.kyc?.total ?? 0) - decided.length);
        const kycOverdue = Math.max(
            0,
            (this._sources.kyc?.overdue ?? 0) - decided.filter((item) => item.sla === 'breach').length
        );
        return {
            all: kyc + (ticket?.total ?? 0),
            slaRisk: kycOverdue + (ticket?.overdue ?? 0),
            kyc,
            ticket: ticket?.total ?? 0,
        };
    }

    /** Loaded sign-ups that are decided and still count as pending on the server. */
    private get _decidedItems(): SmartAgentReviewItem[] {
        const decided = this._decisions.decidedIds();
        return this.items.filter((item) => item.type === 'kyc' && decided.has(item.id.slice(4)));
    }

    private _removeDecided(recordId: string): void {
        const item = this.items.find(({ id }) => id === `kyc-${recordId}`);
        const kyc = this._sources.kyc;
        if (!item || !kyc) return;

        this.items = this.items.filter((other) => other !== item);
        this._sources.kyc = {
            ...kyc,
            total: Math.max(0, kyc.total - 1),
            overdue: Math.max(0, kyc.overdue - (item.sla === 'breach' ? 1 : 0)),
        };
        this._cdr.markForCheck();
    }

    /** Cases the current filters could show if everything were loaded. */
    get visibleTotal(): number {
        const { kyc, ticket } = this._sources;
        const loaded = this._visibleSources;
        const count = (source: QueueSource, state?: QueueSourceState) =>
            (loaded.includes(source) && (this.onlySlaRisk ? state?.overdue : state?.total)) || 0;
        const decided = loaded.includes('kyc')
            ? this._decidedItems.filter((item) => !this.onlySlaRisk || item.sla === 'breach').length
            : 0;
        return Math.max(0, count('kyc', kyc) - decided) + count('ticket', ticket);
    }

    get hasMore(): boolean {
        return this._sourcesWithMore.length > 0;
    }

    get isSearching(): boolean {
        return Boolean(this.searchControl.value.trim());
    }

    private get _visibleSources(): QueueSource[] {
        const loaded = Object.keys(this._sources) as QueueSource[];
        return this.activeType === 'all'
            ? loaded
            : loaded.filter((source) => source === this.activeType);
    }

    private get _sourcesWithMore(): QueueSource[] {
        return this._visibleSources.filter((source) => {
            const state = this._sources[source];
            return state ? state.page * PAGE_SIZE[source] < state.total : false;
        });
    }

    get filteredItems(): SmartAgentReviewItem[] {
        const term = this.searchControl.value.trim().toLowerCase();
        const decided = this._decisions.decidedIds();
        return this.items.filter((item) => {
            // Decided a moment ago: it comes back only if the reviewer takes the decision back.
            if (item.type === 'kyc' && decided.has(item.id.slice(4))) return false;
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
        const sources: QueueSource[] = [];

        if (
            this._permissions.canAny([
                ['smartEnrollRecords', 'read'],
                ['smartEnrollProjects', 'read'],
                ['humanAuthn', 'read'],
            ])
        ) {
            sources.push('kyc');
        }
        if (this._permissions.can('supportTickets', 'read')) {
            sources.push('ticket');
        }

        this._load(
            sources,
            (source) => this._fetchFirstPage(source),
            (pages) => {
                this._sources = {};
                for (const { source, total, overdue } of pages) {
                    this._sources[source] = { page: 1, total, overdue: overdue ?? 0 };
                }
                this.items = this._oldestFirst(pages.flatMap((page) => page.items));
                this.selectedIndex = 0;
            }
        );
    }

    loadMore(): void {
        if (this.loading) return;

        this._load(
            this._sourcesWithMore,
            (source) => this._fetchPage(source, (this._sources[source]?.page ?? 0) + 1),
            (pages) => {
                for (const { source, total } of pages) {
                    const state = this._sources[source];
                    if (state) this._sources[source] = { ...state, page: state.page + 1, total };
                }
                // A case that was resolved meanwhile moves the pages, so one can come back twice.
                const known = new Set(this.items.map((item) => item.id));
                const added = pages
                    .flatMap((page) => page.items)
                    .filter((item) => !known.has(item.id));
                this.items = this._oldestFirst([...this.items, ...added]);
            }
        );
    }

    /** Runs the requests together. A source that fails is named on the page and keeps what it had. */
    private _load(
        sources: QueueSource[],
        fetch: (source: QueueSource) => Observable<QueuePage>,
        apply: (pages: QueuePage[]) => void
    ): void {
        this._reload$.next();
        this.loading = true;
        this.failedSources = [];
        this._cdr.markForCheck();

        const requests = sources.map((source) =>
            fetch(source).pipe(
                catchError(() => {
                    this.failedSources = [...this.failedSources, SOURCE_NAME[source]];
                    return of(null);
                })
            )
        );
        const settled: Observable<(QueuePage | null)[]> = requests.length
            ? forkJoin(requests)
            : of([]);

        settled.pipe(takeUntil(this._reload$), takeUntil(this._destroy$)).subscribe((pages) => {
            apply(pages.filter((page) => page !== null));
            this.loading = false;
            this.lastUpdatedAt = new Date();
            this._cdr.markForCheck();
        });
    }

    /** The oldest cases come first, so the overdue ones only need counting when they fill the page. */
    private _fetchFirstPage(source: QueueSource): Observable<QueuePage> {
        return this._fetchPage(source, 1).pipe(
            switchMap((page) => {
                const overdue = page.items.filter((item) => item.sla === 'breach').length;
                if (overdue < page.items.length || page.items.length >= page.total)
                    return of({ ...page, overdue });

                const limit = new Date(Date.now() - SLA_BREACH_MINUTES * 60000).toISOString();
                return this._request(source, {
                    whereLTE_createdAt: limit,
                    perPage: '1',
                    page: '1',
                }).pipe(
                    map((res) => ({ ...page, overdue: res?.total ?? overdue })),
                    catchError(() => of({ ...page, overdue }))
                );
            })
        );
    }

    private _fetchPage(source: QueueSource, page: number): Observable<QueuePage> {
        const params: Record<string, string | string[]> = {
            perPage: String(PAGE_SIZE[source]),
            page: String(page),
            sort: 'createdAt',
        };

        if (source === 'kyc') {
            params['populates'] = Object.keys(REVIEW_QUEUE_POPULATE_SELECTS);
            params['populateSelects'] = JSON.stringify(REVIEW_QUEUE_POPULATE_SELECTS);
        }

        return this._request(source, params).pipe(
            map((res) => {
                const rows = res?.data ?? [];
                const items = rows.map((row) =>
                    source === 'kyc' ? this._toKycItem(row) : this._toTicketItem(row)
                );
                return { source, items, total: res?.total ?? items.length };
            })
        );
    }

    private _request(
        source: QueueSource,
        params: Record<string, string | string[]>
    ): Observable<{ data?: any[]; total?: number }> {
        const token =
            typeof localStorage !== 'undefined' ? localStorage.getItem('accessToken') : null;
        const pending: Record<string, string | string[]> =
            source === 'kyc'
                ? { where_status: 'NEEDS_MANUAL_VERIFICATION' }
                : { in_status: ['pending', 'progress'] };

        return this._http.get<{ data?: any[]; total?: number }>(
            `${environment.apiUrl}/v2/${source === 'kyc' ? 'app-registrations' : 'support-tickets'}`,
            {
                headers: token ? { Authorization: `Bearer ${token}` } : {},
                params: { ...pending, ...params },
            }
        );
    }

    private _toKycItem(rec: any): SmartAgentReviewItem {
        const createdAt = rec.createdAt || rec.updatedAt || '';
        const ageMinutes = this._minutesSince(createdAt);
        const projObj = typeof rec.project === 'object' ? rec.project : null;
        const projId = projObj?._id || (typeof rec.project === 'string' ? rec.project : '');
        const info =
            typeof rec.informationValidation === 'object' ? rec.informationValidation : null;
        const displayName =
            info?.fullName ||
            [info?.firstName, info?.lastName].filter(Boolean).join(' ') ||
            rec.name ||
            rec.email ||
            rec._id;

        return {
            id: `kyc-${rec._id}`,
            type: 'kyc',
            title: displayName,
            subtitle: [rec.email || info?.email, rec.phone || info?.phone]
                .filter(Boolean)
                .join(' · '),
            projectOrCategory: projObj?.name || 'SmartEnroll',
            status: rec.status || 'NEEDS_MANUAL_VERIFICATION',
            createdAt,
            ageMinutes,
            sla: this._slaTier(ageMinutes),
            link: projId
                ? `/smart-enroll/projects/${projId}/records/${rec._id}`
                : '/smart-enroll/projects',
            queryParams: projId ? { from: 'review-queue' } : undefined,
            reasons: buildQueueReasons(rec),
        };
    }

    private _toTicketItem(ticket: any): SmartAgentReviewItem {
        const createdAt = ticket.createdAt || ticket.updatedAt || '';
        const ageMinutes = this._minutesSince(createdAt);

        return {
            id: `tkt-${ticket._id}`,
            type: 'ticket',
            title: `#${ticket.number} ${ticket.title}`,
            subtitle: ticket.subject || '',
            projectOrCategory: ticket.category || 'support',
            status: ticket.status || 'pending',
            createdAt,
            ageMinutes,
            sla: this._slaTier(ageMinutes),
            link: `/support/${ticket._id}`,
            reasons: [],
        };
    }

    private _oldestFirst(items: SmartAgentReviewItem[]): SmartAgentReviewItem[] {
        return [...items].sort((a, b) => b.ageMinutes - a.ageMinutes);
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
        if (minutes >= SLA_BREACH_MINUTES) return 'breach';
        if (minutes >= 60) return 'warn';
        return 'ok';
    }
}
