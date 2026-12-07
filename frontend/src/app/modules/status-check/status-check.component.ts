import { CommonModule } from '@angular/common';
import {
    ChangeDetectorRef,
    Component,
    inject,
    OnDestroy,
    OnInit,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import { catchError, forkJoin, Observable, of, Subject, takeUntil } from 'rxjs';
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

    private _unsubscribeAll: Subject<any> = new Subject<any>();

    public dataSource: any[] = [];
    public filteredData: any[] = [];
    public loading: boolean = false;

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
    private sameData: any[] = [];

    private _subscriptions: any[] = [];

    constructor() {}

    ngOnInit(): void {
        this.loading = true;
        this.getFeatures();
        this.getSubscriptions();

        // Subscribe to language changes to update feature names
        this._translocoService.langChanges$.pipe(takeUntil(this._unsubscribeAll)).subscribe(() => {
            this.updateTranslations();
        });
    }

    ngOnDestroy(): void {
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

    private updateSubscriptionInfo(): void {
        if (!this.dataSource.length || !this._subscriptions.length) return;

        this.dataSource.forEach((item) => {
            const found = this._subscriptions.find(
                (sub) => sub.appFeature?.code === item.subject.method.code
            );
            item.subject.isSubscribed = !!found;
            item.subject.subscription = found || null;
        });

        this.applyFilters();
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
        const promises = this.generatePromises(this.featureCodes);

        const methodMap = promises.map((p) => p.method);
        const obsList = promises.map((p) => p.promise);

        if (obsList.length === 0) {
            this.loading = false;
            return;
        }

        this.dataSource = [];
        this.sameData = [];

        forkJoin(obsList)
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe({
                next: (results) => {
                    for (let index = 0; index < results.length; index++) {
                        const resultData = results[index]?.data || [];
                        const method = methodMap[index];

                        if (this.sameCodeData.includes(method.code)) {
                            if (!this.sameData.length) {
                                this.sameData = resultData;
                            }
                            this.processStatusRecord([...this.sameData], method);
                            continue;
                        }

                        this.processStatusRecord(resultData, method);
                    }

                    /** Unmeasured endpoints sort last: they are not 100%, they are unknown. */
                    this.dataSource.sort((a, b) => {
                        const left = a.subject.percentage;
                        const right = b.subject.percentage;

                        if (left === null && right === null) return 0;
                        if (left === null) return 1;
                        if (right === null) return -1;

                        return right - left;
                    });

                    this.applyFilters();
                    this.refreshOverviewSummary();
                    this.loading = false;
                    this._cdr.markForCheck();
                },
                error: (err) => {
                    this.loading = false;
                    this._cdr.markForCheck();
                },
                complete: () => {
                    this.updateSubscriptionInfo();
                },
            });
    }

    generatePromises(features: any[]): Array<{ method: any; promise: Observable<any> }> {
        const promises = [];
        for (const method of features) {
            const payload = {
                where_code: method.code,
                page: 1,
                perPage: HISTORY_POINTS,
                sort: '-createdAt',
            };

            promises.push({
                method: method,
                promise: this._statusCheckService
                    .getStatusRecord(payload)
                    .pipe(catchError(() => of({ data: [] }))),
            });
        }
        return promises;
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
        const points = adminChartPoints(listStatusRecord, HISTORY_POINTS);
        const latest = latestChartPoint(points);

        const record = {
            data: points,
            subject: {
                method: method,
                showGraph: false,
                /**
                 * Only the down lane is downtime, the unmeasured lane is left out of the
                 * denominator, and nothing measurable yields null rather than 100.
                 */
                percentage: uptimePercentage(points),
                measuredPoints: measuredCount(points),
                firstDate: points.find((point) => point.createdAt)?.createdAt,
                lastDate: latest?.createdAt,
                lastResponseTime: latest?.responseTime ?? null,
                currentStatus: cardStatus(latest),
                sparkline: buildStatusLatencySparkline(points, 260, 56),
                publicMessage: latest?.publicMessage || null,
                isSubscribed: false,
                subscription: null,
            },
        };

        this.dataSource.push(record);
    }

    toggleView(item: any, mode: 'uptime' | 'graph'): void {
        if (mode === 'graph' && !item.subject.sparkline) {
            item.subject.sparkline = buildStatusLatencySparkline(item.data, 260, 56);
        }
        item.subject.showGraph = mode === 'graph';
    }

    // Unified Filter
    applyFilters(): void {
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
                const lane = this.currentLane(item);
                return lane === 'degraded' || lane === 'down';
            });
        } else if (this.healthFilter === 'subscribed' || this.showOnlySubscribed) {
            data = data.filter((item) => item.subject?.isSubscribed);
        }

        this.filteredData = data;
    }

    setHealthFilter(mode: 'all' | 'issues' | 'subscribed'): void {
        this.healthFilter = mode;
        this.showOnlySubscribed = mode === 'subscribed';
        this.applyFilters();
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
        this.applyFilters();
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
        this.overviewSummary = summarizeStatusOverview(
            this.dataSource.map((item) => ({
                lane: laneOf(this.latestPoint(item)?.status),
                lastResponseTime: item.subject?.lastResponseTime ?? null,
                subscribed: !!item.subject?.isSubscribed,
            }))
        );
    }

    openDialog(item: any): void {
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
        this.applyFilters();
    }

    toggleCountry(country: string | null): void {
        if (!country || this.selectedCountry === country) {
            this.selectedCountry = null;
        } else {
            this.selectedCountry = country;
        }
        this.applyFilters();
    }

    setCategory(category: string | null): void {
        this.selectedCategory = category || null;
        this.applyFilters();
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
