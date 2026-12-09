import { CommonModule } from '@angular/common';
import {
    ChangeDetectorRef,
    Component,
    ElementRef,
    inject,
    OnDestroy,
    OnInit,
    ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { SessionService } from 'app/core/services/session.service';
import { DateTime } from 'luxon';
import { catchError, finalize, from, mergeMap, Observable, of, Subject, takeUntil, tap } from 'rxjs';
import { postmanCountryFlagUi, PostmanCountryFlagUi } from '../postman/postman-country.util';
import { AvailabilityCardComponent } from './availability-card/availability-card.component';
import { StatusCheckService } from './status-check.service';
import {
    HISTORY_POINTS,
    adminChartPoints,
    cardStatus,
    laneOf,
    latestChartPoint,
    measuredCount,
    uptimePercentage,
} from './status-lane.util';
import {
    buildStatusLatencySparkline,
    StatusOverviewSummary,
    summarizeStatusOverview,
} from './status-overview.util';
import {
    DEFAULT_STATUS_PAGE_SIZE,
    PageWindowItem,
    STATUS_PAGE_SIZE_OPTIONS,
    buildStatusPageWindow,
    paginateStatusItems,
} from './status-pagination.util';

@Component({
    selector: 'status-check',
    standalone: true,
    imports: [
        CommonModule,
        TranslocoModule,
        MatButtonModule,
        MatIconModule,
        FormsModule,
        MatTooltipModule,
        MatDialogModule,
        AvailabilityCardComponent,
    ],
    templateUrl: './status-check.component.html',
    styleUrls: ['./status-check.component.scss'],
})
export class StatusCheckComponent implements OnInit, OnDestroy {
    private _statusCheckService = inject(StatusCheckService);
    private _cdr = inject(ChangeDetectorRef);
    private _translocoService = inject(TranslocoService);
    private _dialog = inject(MatDialog);
    private _sessionService = inject(SessionService, { optional: true });

    @ViewChild('countryStrip') private _countryStrip?: ElementRef<HTMLElement>;

    private _unsubscribeAll: Subject<any> = new Subject<any>();
    private _pageHydrateCancel$ = new Subject<void>();
    private _scanAllCancel$ = new Subject<void>();

    public dataSource: any[] = [];
    public filteredData: any[] = [];
    public pagedData: any[] = [];
    public loading: boolean = false;

    // Pagination & Lazy Status Loading
    public currentPage: number = 1;
    public pageSize: number = DEFAULT_STATUS_PAGE_SIZE;
    public readonly pageSizeOptions = STATUS_PAGE_SIZE_OPTIONS;
    public totalPages: number = 1;
    public displayStart: number = 0;
    public displayEnd: number = 0;
    public pageNumbers: PageWindowItem[] = [];
    public hydratedCount: number = 0;
    public scanningAll: boolean = false;

    private _statusCache = new Map<string, any[]>();
    private readonly _pageHydrateConcurrency = 6;
    private readonly _scanAllConcurrency = 4;

    // Search & Filters
    public searchInput: string = '';
    public selectedCountry: string | null = null;
    public selectedCategory: string | null = null;
    public showOnlySubscribed: boolean = false;
    public healthFilter: 'all' | 'issues' | 'subscribed' = 'all';
    public overviewSummary: StatusOverviewSummary = summarizeStatusOverview([]);

    // Filter Options
    public countries: any[] = [];
    public categories: string[] = [];

    // Data holders
    public featureCodes: any[] = [];

    // Helper for same-code optimization
    private sameCodeData = [
        'colombia_api_vehicle_complete_by_vin',
        'colombia_api_vehicle_complete_by_plate',
    ];

    private _subscriptions: any[] = [];

    constructor() {}

    get isSignedIn(): boolean {
        if (this._sessionService) {
            return this._sessionService.isTokenValid();
        }
        if (typeof (this._statusCheckService as any).isSignedIn === 'function') {
            return (this._statusCheckService as any).isSignedIn();
        }
        return true;
    }

    ngOnInit(): void {
        this.loading = true;
        this.getFeatures();
        if (this.isSignedIn) {
            this.getSubscriptions();
        }

        // Subscribe to language changes to update feature names
        this._translocoService.langChanges$.pipe(takeUntil(this._unsubscribeAll)).subscribe(() => {
            this.updateTranslations();
        });
    }

    ngOnDestroy(): void {
        this._pageHydrateCancel$.next();
        this._pageHydrateCancel$.complete();
        this._scanAllCancel$.next();
        this._scanAllCancel$.complete();
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    getFeatures(): void {
        this._statusCheckService
            .getAppFeatures({
                in_group: ['apiRequest', 'biometrics', 'faceRecognition'],
                where_isAvailable: true,
                wherenot_legacy: true,
                sort: 'code',
            })
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe({
                next: (result: any) => {
                    const listUserFeatures = [];

                    const data = result.data || result;

                    if (Array.isArray(data)) {
                        data.forEach((e) => {
                            if (e.code !== 'pdf_generator' && e.code !== 'online_postman') {
                                listUserFeatures.push({
                                    code: e.code,
                                    name: e.name,
                                    url: e.url,
                                    country: e.country,
                                    currentTranslation: '', // Will be set by updateTranslations
                                    baseCategory: e.baseCategory,
                                    group: e.group,
                                    price: e.price,
                                });
                            }
                        });
                    }

                    this.featureCodes = listUserFeatures;
                    this.updateTranslations();
                    this.calculateFilters();
                    this.getUptimes();
                },
                error: (err) => {
                    console.error(err);
                    this.loading = false;
                    this._cdr.markForCheck();
                },
            });
    }

    getSubscriptions(): void {
        this._statusCheckService
            .getIncidentsSubscriptions({ populates: ['appFeature'] })
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe({
                next: (result: any) => {
                    this._subscriptions = result.data || result;
                    this.updateSubscriptionInfo();
                },
            });
    }

    private syncSubscriptionsToDataSource(): void {
        if (!this.dataSource.length || !this._subscriptions.length) return;

        this.dataSource.forEach((item) => {
            const found = this._subscriptions.find(
                (sub) => sub.appFeature?.code === item.subject.method.code
            );
            item.subject.isSubscribed = !!found;
            item.subject.subscription = found || null;
        });
    }

    private updateSubscriptionInfo(): void {
        if (!this.dataSource.length || !this._subscriptions.length) return;

        this.syncSubscriptionsToDataSource();
        this.applyFilters(this.healthFilter === 'subscribed');
        this.refreshOverviewSummary();
        this._cdr.markForCheck();
    }

    private updateTranslations(): void {
        if (!this.featureCodes.length) return;

        this.featureCodes.forEach((f) => {
            const key = `appFeatures.${f.code}.title`;
            const translated = this._translocoService.translate(key);
            f.currentTranslation = translated !== key ? translated : f.name;
        });

        // Also update dataSource if it exists
        if (this.dataSource.length) {
            this.dataSource.forEach((item) => {
                const f = item.subject.method;
                const key = `appFeatures.${f.code}.title`;
                const translated = this._translocoService.translate(key);
                f.currentTranslation = translated !== key ? translated : f.name;
            });
        }

        this._cdr.markForCheck();
    }

    calculateFilters(): void {
        // Calculate Countries
        const countryCounts: Record<string, number> = {};
        this.featureCodes.forEach((f) => {
            if (f.country) {
                countryCounts[f.country] = (countryCounts[f.country] || 0) + 1;
            }
        });
        this.countries = Object.entries(countryCounts)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count);

        // Calculate Categories
        const cats = new Set<string>();
        this.featureCodes.forEach((f) => {
            if (f.baseCategory) {
                cats.add(f.baseCategory.toLowerCase());
            }
            // Add Biometrics category if it matches or is explicitly named biometrics
            if (
                ['biometrics', 'facerecognition', 'faceverification'].includes(
                    f.group?.toLowerCase()
                ) ||
                f.baseCategory?.toLowerCase() === 'biometrics' ||
                f.baseCategory?.toLowerCase() === 'faceverification'
            ) {
                cats.add('biometrics');
            }
        });
        this.categories = Array.from(cats).sort();
    }

    getUptimes(): void {
        this._pageHydrateCancel$.next();
        this._scanAllCancel$.next();
        this.scanningAll = false;
        this._statusCache.clear();

        if (this.featureCodes.length === 0) {
            this.dataSource = [];
            this.filteredData = [];
            this.pagedData = [];
            this.hydratedCount = 0;
            this.loading = false;
            this.refreshOverviewSummary();
            this._cdr.markForCheck();
            return;
        }

        this.dataSource = this.featureCodes.map((method) => this.createPendingRecord(method));
        this.syncSubscriptionsToDataSource();
        this.currentPage = 1;
        this.hydratedCount = 0;
        this.loading = false;
        this.refreshOverviewSummary();
        this.applyFilters(true);
        this._cdr.markForCheck();
    }

    private cacheKeyFor(code: string): string {
        return this.sameCodeData.includes(code) ? '__vehicle_complete__' : code;
    }

    private createPendingRecord(method: any): any {
        const points = adminChartPoints([], HISTORY_POINTS);
        return {
            data: points,
            subject: {
                method,
                showGraph: false,
                statusLoaded: false,
                statusLoading: false,
                percentage: null,
                measuredPoints: 0,
                firstDate: null,
                lastDate: null,
                lastResponseTime: null,
                currentStatus: cardStatus(null),
                sparkline: buildStatusLatencySparkline(points, 260, 56),
                publicMessage: null,
                isSubscribed: false,
                subscription: null,
            },
        };
    }

    private applyRecordsToItem(item: any, listStatusRecord: any[]): void {
        const points = adminChartPoints(listStatusRecord, HISTORY_POINTS);
        const latest = latestChartPoint(points);

        item.data = points;
        item.subject.percentage = uptimePercentage(points);
        item.subject.measuredPoints = measuredCount(points);
        item.subject.firstDate = points.find((point) => point.createdAt)?.createdAt ?? null;
        item.subject.lastDate = latest?.createdAt ?? null;
        item.subject.lastResponseTime = latest?.responseTime ?? null;
        item.subject.currentStatus = cardStatus(latest);
        item.subject.sparkline = buildStatusLatencySparkline(points, 260, 56);
        item.subject.publicMessage = latest?.publicMessage || null;
        item.subject.statusLoaded = true;
        item.subject.statusLoading = false;
    }

    private applyRecordsForCacheKey(cacheKey: string, rows: any[]): void {
        this._statusCache.set(cacheKey, rows);

        for (const item of this.dataSource) {
            if (this.cacheKeyFor(item.subject.method.code) === cacheKey) {
                this.applyRecordsToItem(item, rows);
            }
        }

        this.refreshOverviewSummary();

        if (this.healthFilter === 'issues') {
            this.applyFilters(false);
        }
    }

    private clearLoadingForCacheKey(cacheKey: string): void {
        for (const item of this.dataSource) {
            if (this.cacheKeyFor(item.subject.method.code) === cacheKey) {
                item.subject.statusLoading = false;
            }
        }
    }

    private fetchStatusRecordForKey(cacheKey: string, code: string): Observable<any> {
        return this._statusCheckService
            .getStatusRecord({
                where_code: code,
                page: 1,
                perPage: HISTORY_POINTS,
                sort: '-createdAt',
            })
            .pipe(
                catchError(() => of({ data: [] })),
                tap((res) => {
                    this.applyRecordsForCacheKey(cacheKey, res?.data || []);
                }),
                finalize(() => {
                    this.clearLoadingForCacheKey(cacheKey);
                    this._cdr.markForCheck();
                })
            );
    }

    private hydrateVisiblePage(): void {
        this._pageHydrateCancel$.next();

        const requests: Array<{ cacheKey: string; code: string }> = [];
        const queuedKeys = new Set<string>();

        for (const item of this.pagedData) {
            const code = item.subject.method.code;
            const cacheKey = this.cacheKeyFor(code);

            if (this._statusCache.has(cacheKey)) {
                if (!item.subject.statusLoaded) {
                    this.applyRecordsToItem(item, this._statusCache.get(cacheKey) || []);
                }
                continue;
            }

            item.subject.statusLoading = true;
            if (!queuedKeys.has(cacheKey)) {
                queuedKeys.add(cacheKey);
                requests.push({ cacheKey, code });
            }
        }

        if (requests.length === 0) {
            this._cdr.markForCheck();
            return;
        }

        from(requests)
            .pipe(
                mergeMap(
                    (req) => this.fetchStatusRecordForKey(req.cacheKey, req.code),
                    this._pageHydrateConcurrency
                ),
                takeUntil(this._pageHydrateCancel$),
                takeUntil(this._unsubscribeAll)
            )
            .subscribe();
    }

    scanAllStatuses(): void {
        if (this.scanningAll) return;

        this._scanAllCancel$.next();

        const requests: Array<{ cacheKey: string; code: string }> = [];
        const queuedKeys = new Set<string>();

        for (const item of this.dataSource) {
            const code = item.subject.method.code;
            const cacheKey = this.cacheKeyFor(code);

            if (this._statusCache.has(cacheKey)) {
                if (!item.subject.statusLoaded) {
                    this.applyRecordsToItem(item, this._statusCache.get(cacheKey) || []);
                }
                continue;
            }

            if (!queuedKeys.has(cacheKey)) {
                queuedKeys.add(cacheKey);
                requests.push({ cacheKey, code });
            }
        }

        if (requests.length === 0) {
            this.scanningAll = false;
            this.refreshOverviewSummary();
            this._cdr.markForCheck();
            return;
        }

        this.scanningAll = true;
        this._cdr.markForCheck();

        from(requests)
            .pipe(
                mergeMap((req) => {
                    for (const item of this.dataSource) {
                        if (this.cacheKeyFor(item.subject.method.code) === req.cacheKey) {
                            item.subject.statusLoading = true;
                        }
                    }
                    return this.fetchStatusRecordForKey(req.cacheKey, req.code);
                }, this._scanAllConcurrency),
                takeUntil(this._scanAllCancel$),
                takeUntil(this._unsubscribeAll),
                finalize(() => {
                    this.scanningAll = false;
                    this._cdr.markForCheck();
                })
            )
            .subscribe();
    }

    stopScanAll(): void {
        this._scanAllCancel$.next();
        this.scanningAll = false;
        this._cdr.markForCheck();
    }

    // Status lanes, so the template can colour a bar by what it means

    isUp(status: string): boolean {
        return laneOf(status) === 'up';
    }

    isDegraded(status: string): boolean {
        return laneOf(status) === 'degraded';
    }

    isDown(status: string): boolean {
        return laneOf(status) === 'down';
    }

    /** We looked and learned nothing. Rendered distinctly from an interval nobody reported. */
    isUnmeasured(status: string): boolean {
        return laneOf(status) === 'unmeasured';
    }

    isAwaiting(status: string): boolean {
        return laneOf(status) === 'awaiting';
    }

    /**
     * Same as Admin details `tickTooltip`: time · status · ms · source · N req.
     */
    tickTooltip(point: any): string {
        if (this.isAwaiting(point?.status)) {
            return this._translocoService.translate('network.no_data');
        }

        const parts = [
            this.formatDate(point.createdAt),
            point.status,
            point.responseTime ? `${point.responseTime}ms` : null,
            point.source || null,
            point.trafficSamples ? `${point.trafficSamples} req` : null,
        ];

        return parts.filter(Boolean).join(' · ');
    }

    /**
     * Latest measured point on the card (ignores awaiting fillers).
     */
    latestPoint(item: any): any | null {
        return latestChartPoint(item?.data);
    }

    currentLane(item: any): string {
        return laneOf(this.latestPoint(item)?.status);
    }

    publicMessageFor(item: any): string {
        const point = this.latestPoint(item);

        if (point?.publicMessage) return point.publicMessage;

        const lane = this.currentLane(item);

        if (lane === 'down') {
            return this._translocoService.translate('network.lanes.outage_message');
        }

        if (lane === 'unmeasured' || lane === 'awaiting') {
            return this._translocoService.translate('network.lanes.limited_message');
        }

        if (lane === 'degraded') {
            return this._translocoService.translate('network.lanes.degraded_message');
        }

        return this._translocoService.translate('network.lanes.operational_message');
    }

    laneLabel(status: string): string {
        const lane = laneOf(status);

        return this._translocoService.translate(`network.lanes.${lane}`);
    }

    processStatusRecord(listStatusRecord: any[], method: any): void {
        const record = this.createPendingRecord(method);
        this.applyRecordsToItem(record, listStatusRecord);
        this.dataSource.push(record);
    }

    toggleView(item: any, mode: 'uptime' | 'graph'): void {
        if (mode === 'graph' && !item.subject.sparkline) {
            item.subject.sparkline = buildStatusLatencySparkline(item.data, 260, 56);
        }
        item.subject.showGraph = mode === 'graph';
    }

    // Unified Filter + Pagination Slice
    applyFilters(hydrate: boolean = true): void {
        let data = [...this.dataSource];

        // Search
        if (this.searchInput) {
            const lowerQuery = this.searchInput.toLowerCase();
            data = data.filter((item) => {
                const m = item.subject.method;
                return (
                    (m.name && m.name.toLowerCase().includes(lowerQuery)) ||
                    (m.url && m.url.toLowerCase().includes(lowerQuery)) ||
                    (m.currentTranslation &&
                        m.currentTranslation.toLowerCase().includes(lowerQuery))
                );
            });
        }

        // Country
        if (this.selectedCountry) {
            data = data.filter((item) => item.subject.method.country === this.selectedCountry);
        }

        // Category
        if (this.selectedCategory) {
            if (this.selectedCategory === 'biometrics') {
                data = data.filter(
                    (item) =>
                        ['biometrics', 'facerecognition', 'faceverification'].includes(
                            item.subject.method.group?.toLowerCase()
                        ) ||
                        item.subject.method.baseCategory?.toLowerCase() === 'biometrics' ||
                        item.subject.method.baseCategory?.toLowerCase() === 'faceverification'
                );
            } else {
                data = data.filter(
                    (item) =>
                        item.subject.method.baseCategory?.toLowerCase() ===
                        this.selectedCategory.toLowerCase()
                );
            }
        }

        // Health lane / Subscribed filter
        if (this.healthFilter === 'issues') {
            data = data.filter((item) => {
                if (!item.subject?.statusLoaded) return false;
                const lane = this.currentLane(item);
                return lane === 'degraded' || lane === 'down';
            });
        } else if (this.healthFilter === 'subscribed' || this.showOnlySubscribed) {
            data = data.filter((item) => item.subject?.isSubscribed);
        }

        this.filteredData = data;

        const slice = paginateStatusItems(this.filteredData, this.currentPage, this.pageSize);
        this.currentPage = slice.page;
        this.totalPages = slice.totalPages;
        this.displayStart = slice.displayStart;
        this.displayEnd = slice.displayEnd;
        this.pagedData = slice.items;
        this.pageNumbers = buildStatusPageWindow(this.currentPage, this.totalPages);

        if (hydrate) {
            this.hydrateVisiblePage();
        }
    }

    goToPage(page: number | 'ellipsis'): void {
        if (typeof page !== 'number') return;
        const clamped = Math.min(Math.max(1, page), this.totalPages);
        if (clamped === this.currentPage) return;

        this.currentPage = clamped;
        this.applyFilters(true);
    }

    prevPage(): void {
        if (this.currentPage > 1) {
            this.goToPage(this.currentPage - 1);
        }
    }

    nextPage(): void {
        if (this.currentPage < this.totalPages) {
            this.goToPage(this.currentPage + 1);
        }
    }

    setPageSize(size: number | string): void {
        const numeric = Number(size);
        if (!Number.isFinite(numeric) || numeric <= 0) return;

        this.pageSize = numeric;
        this.currentPage = 1;
        this.applyFilters(true);
    }

    scrollCountries(delta: number): void {
        this._countryStrip?.nativeElement?.scrollBy({ left: delta, behavior: 'smooth' });
    }

    countryDisplayLabel(country: string): string {
        if (!country) return '';
        return country.toLowerCase() === 'world' ? 'World' : country;
    }

    setHealthFilter(mode: 'all' | 'issues' | 'subscribed'): void {
        this.healthFilter = mode;
        this.showOnlySubscribed = mode === 'subscribed';
        this.currentPage = 1;
        this.applyFilters(true);
    }

    toggleSubscribedFilter(): void {
        this.setHealthFilter(this.healthFilter === 'subscribed' ? 'all' : 'subscribed');
    }

    clearFilters(): void {
        this.searchInput = '';
        this.selectedCountry = null;
        this.selectedCategory = null;
        this.healthFilter = 'all';
        this.showOnlySubscribed = false;
        this.currentPage = 1;
        this.applyFilters(true);
    }

    hasActiveFilters(): boolean {
        return !!(
            this.searchInput ||
            this.selectedCountry ||
            this.selectedCategory ||
            this.healthFilter !== 'all'
        );
    }

    private refreshOverviewSummary(): void {
        const hydrated = this.dataSource.filter((item) => item.subject?.statusLoaded);
        const summary = summarizeStatusOverview(
            hydrated.map((item) => ({
                lane: laneOf(this.latestPoint(item)?.status),
                lastResponseTime: item.subject?.lastResponseTime ?? null,
                subscribed: false,
            }))
        );

        this.hydratedCount = hydrated.length;
        this.overviewSummary = {
            ...summary,
            total: this.dataSource.length,
            subscribed: this.dataSource.filter((item) => item.subject?.isSubscribed).length,
        };
    }

    openDialog(item: any): void {
        if (!this.isSignedIn) {
            this._sessionService?.openAuthModal();
            return;
        }

        // Dynamic import to avoid circular dependencies or heavy entry loads
        import('./subscribe/subscribe.component').then(({ SubscribeComponent }) => {
            const dialogRef = this._dialog.open(SubscribeComponent, {
                data: item,
                width: '100%',
                maxWidth: '480px',
                maxHeight: '90vh',
                panelClass: 'subscribe-dialog-panel',
            });

            dialogRef.afterClosed().subscribe((result) => {
                if (result) {
                    if (result.create || result.update) {
                        item.subject.isSubscribed = true;
                        item.subject.subscription = result.subscription;
                    } else if (result.delete) {
                        item.subject.isSubscribed = false;
                        item.subject.subscription = null;
                    }
                    this.applyFilters();
                    this.refreshOverviewSummary();
                    this._cdr.markForCheck();
                }
            });
        });
    }

    filterData(query: string): void {
        this.searchInput = query;
        this.currentPage = 1;
        this.applyFilters(true);
    }

    toggleCountry(country: string | null): void {
        if (!country || this.selectedCountry === country) {
            this.selectedCountry = null;
        } else {
            this.selectedCountry = country;
        }
        this.currentPage = 1;
        this.applyFilters(true);
    }

    setCategory(category: string | null): void {
        this.selectedCategory = category || null;
        this.currentPage = 1;
        this.applyFilters(true);
    }

    categoryLabel(category: string): string {
        if (!category) return '';
        const key = `categories.${category}`;
        const translated = this._translocoService.translate(key);
        if (translated && translated !== key) {
            return translated;
        }
        return category.replace(/_/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase());
    }

    laneColor(item: any): string {
        const lane = this.currentLane(item);
        if (lane === 'up') return '#10b981';
        if (lane === 'degraded') return '#f59e0b';
        if (lane === 'down') return '#ef4444';
        return '#6366f1';
    }

    formatDate(dateStr: string): string {
        if (!dateStr) return '';
        return DateTime.fromISO(dateStr).toLocaleString(DateTime.DATETIME_MED);
    }

    countryFlagUi(country: string): PostmanCountryFlagUi {
        return postmanCountryFlagUi(country);
    }

    // Card thumbnails stay SVG images. The filter chips use flag pictures, not emoji.
    getFlagUrl(countryCode: string): string {
        if (!countryCode || countryCode === 'All') return '';
        return `https://cdn.verifik.co/assets/flags/${countryCode}.svg`;
    }
}
