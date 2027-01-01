import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    OnDestroy,
    OnInit,
    ViewChild,
    inject,
    signal,
} from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import { EMPTY, firstValueFrom, Subject } from 'rxjs';
import { catchError, debounceTime, switchMap, takeUntil } from 'rxjs/operators';
import * as XLSX from 'xlsx';
import {
    historyNotChargedExplanationKey,
    isHistoryRequestNotCharged,
    resolveHistoryExportCost,
} from '../../history/history-charge.util';
import { FACE_RECOGNITION_CODES } from '../biometrics/biometrics.constants';
import { HUMAN_AUTHN_FEATURE_CODES } from '../../human-authn/history/human-authn-history.constants';
import {
    ApiRequestDetail,
    ApiRequestRow,
    SmartEnrollUsageHistoryService,
    TopSalesRow,
    UsageHistoryListParams,
} from './usage-history.service';
import { createdAtRangeParams } from '../../settings/usage-history/usage-history-date-params.util';

export type DatePreset = 'all' | 'custom' | 'this_month' | 'this_week' | 'today';
export type HistoryExportFormat = 'csv' | 'json' | 'xlsx';
export type StatusFilter = 'all' | 'failed' | 'pending' | 'success';
export type HistoryStatus = 'failed' | 'pending' | 'success';

const EXPORT_MAX = 10000;
const EXPORT_PAGE_SIZE = 200;

@Component({
    selector: 'app-smart-enroll-usage-history',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterLink,
        MatButtonModule,
        MatButtonToggleModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatMenuModule,
        MatPaginatorModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatSidenavModule,
        MatSnackBarModule,
        MatTableModule,
        MatTooltipModule,
        TranslocoModule,
    ],
    templateUrl: './usage-history.component.html',
    styleUrl: './usage-history.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'flex flex-auto min-w-0 w-full',
    },
})
export class SmartEnrollUsageHistoryComponent implements OnInit, OnDestroy {
    @ViewChild('drawer') drawer?: MatSidenav;

    private _service = inject(SmartEnrollUsageHistoryService);
    private _router = inject(Router);
    private _cdr = inject(ChangeDetectorRef);
    private _transloco = inject(TranslocoService);
    private _snack = inject(MatSnackBar);
    private _searchChange$ = new Subject<string>();
    private _reload$ = new Subject<void>();
    private _destroy$ = new Subject<void>();

    readonly serviceCodes = Array.from(new Set([...FACE_RECOGNITION_CODES, ...HUMAN_AUTHN_FEATURE_CODES]));
    readonly datePresets: DatePreset[] = ['all', 'today', 'this_week', 'this_month', 'custom'];
    readonly displayedColumns = ['status', 'service', 'date', 'cost', 'actions'];
    readonly pageSizeOptions = [10, 25, 50];
    readonly dataSource = new MatTableDataSource<ApiRequestRow>([]);
    readonly rangeStart = new FormControl<DateTime | null>(null);
    readonly rangeEnd = new FormControl<DateTime | null>(null);

    datePreset: DatePreset = 'all';
    loading = signal(false);
    exporting = signal(false);
    searchText = '';
    serviceFilter = '';
    statusFilter: StatusFilter = 'all';
    total = signal<number | null>(null);
    pageIndex = signal(0);
    pageSize = signal(10);
    topEndpoints = signal<TopSalesRow[]>([]);
    detail = signal<ApiRequestDetail | null>(null);
    detailLoading = signal(false);

    ngOnInit(): void {
        this._reload$
            .pipe(
                switchMap(() => {
                    this.loading.set(true);
                    const params: UsageHistoryListParams = {
                        page: this.pageIndex() + 1,
                        limit: this.pageSize(),
                        ...this._buildFilterParams(),
                    };

                    return this._service.listRequests(params).pipe(
                        catchError(() => {
                            this.dataSource.data = [];
                            this.total.set(null);
                            this.loading.set(false);
                            this._cdr.markForCheck();
                            return EMPTY;
                        })
                    );
                }),
                takeUntil(this._destroy$)
            )
            .subscribe((res) => {
                this.dataSource.data = res.data || [];
                this.total.set(res.total ?? null);
                this.loading.set(false);
                this._cdr.markForCheck();
            });

        this._searchChange$.pipe(debounceTime(350), takeUntil(this._destroy$)).subscribe(() => {
            this.pageIndex.set(0);
            this.loadData();
        });

        this.loadData();
        this._loadTopSales();
    }

    ngOnDestroy(): void {
        this._destroy$.next();
        this._destroy$.complete();
    }

    get paginatorLength(): number {
        const exact = this.total();

        if (exact !== null && exact >= 0) return exact;

        const page = this.pageIndex();
        const size = this.pageSize();
        const rows = this.dataSource.data.length;

        return page * size + rows + (rows >= size ? 1 : 0);
    }

    get disabledClearFilters(): boolean {
        return (
            !this.searchText &&
            this.statusFilter === 'all' &&
            !this.serviceFilter &&
            this.datePreset === 'all'
        );
    }

    get canExport(): boolean {
        const total = this.total();
        if (total != null) return total > 0;
        return this.dataSource.data.length > 0;
    }

    loadData(): void {
        this._reload$.next();
    }

    onSearchInput(value: string): void {
        this.searchText = value?.trim() || '';
        this._searchChange$.next(this.searchText);
    }

    onStatusFilterChange(value: StatusFilter): void {
        this.statusFilter = value;
        this.pageIndex.set(0);
        this.loadData();
    }

    onServiceFilterChange(value: string): void {
        this.serviceFilter = value || '';
        this.pageIndex.set(0);
        this.loadData();
    }

    onDatePresetChange(value: DatePreset): void {
        this.datePreset = value;
        this.pageIndex.set(0);
        if (value !== 'custom') {
            this.rangeStart.setValue(null, { emitEvent: false });
            this.rangeEnd.setValue(null, { emitEvent: false });
            this.loadData();
            return;
        }
        this._cdr.markForCheck();
    }

    onCustomRangeChange(): void {
        const start = this.rangeStart.value;
        const end = this.rangeEnd.value;
        if (!start?.isValid || !end?.isValid) return;
        this.pageIndex.set(0);
        this.loadData();
    }

    filterByEndpoint(code: string): void {
        this.serviceFilter = code;
        this.pageIndex.set(0);
        this.loadData();
        this._cdr.markForCheck();
    }

    isEndpointSelected(code: string): boolean {
        return this.serviceFilter === code;
    }

    endpointCardClasses(code: string): Record<string, boolean> {
        const selected = this.isEndpointSelected(code);

        return {
            'border-indigo-300': selected,
            'bg-indigo-50': selected,
            'dark:border-indigo-700': selected,
            'dark:bg-indigo-950/30': selected,
            'border-stone-200/90': !selected,
            'bg-white': !selected,
            'dark:border-gray-800': !selected,
            'dark:bg-gray-900/70': !selected,
        };
    }

    clearFilters(): void {
        this.searchText = '';
        this.statusFilter = 'all';
        this.serviceFilter = '';
        this.datePreset = 'all';
        this.rangeStart.setValue(null, { emitEvent: false });
        this.rangeEnd.setValue(null, { emitEvent: false });
        this.pageIndex.set(0);
        this.loadData();
        this._cdr.markForCheck();
    }

    onPaginatorEvent(event: PageEvent): void {
        this.pageIndex.set(event.pageIndex);
        this.pageSize.set(event.pageSize);
        this.loadData();
    }

    onPageSizeChange(pageSize: number): void {
        if (!pageSize || pageSize === this.pageSize()) return;
        this.pageIndex.set(0);
        this.pageSize.set(pageSize);
        this.loadData();
    }

    openDetail(row: ApiRequestRow): void {
        this.detail.set(null);
        this.detailLoading.set(true);
        this.drawer?.open();
        this._service.getRequestDetail(row._id).subscribe({
            next: (res) => {
                this.detail.set({ ...row, ...res.data });
                this.detailLoading.set(false);
                this._cdr.markForCheck();
            },
            error: () => {
                this.detailLoading.set(false);
                this._cdr.markForCheck();
            },
        });
    }

    closeDrawer(): void {
        this.drawer?.close();
        this.detail.set(null);
    }

    openInApi(row: ApiRequestRow): void {
        if (!row.code) return;
        this._router.navigate(['/smart-enroll/api'], {
            queryParams: { code: row.code },
        });
    }

    formatDate(value?: string): string {
        if (!value) return '—';
        return DateTime.fromISO(value).toLocaleString(DateTime.DATETIME_MED);
    }

    formatCost(cost?: number): string {
        if (cost == null) return '—';
        return `$${Number(cost).toFixed(4)}`;
    }

    isNotCharged(row?: Parameters<typeof isHistoryRequestNotCharged>[0]): boolean {
        return isHistoryRequestNotCharged(row);
    }

    notChargedExplanationKey(row?: Parameters<typeof historyNotChargedExplanationKey>[0]): string {
        return historyNotChargedExplanationKey(row);
    }

    formatServiceLabel(code: string): string {
        return code
            .replace(/^face_recognition_/, '')
            .split('_')
            .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
            .join(' ');
    }

    endpointDisplayName(item: TopSalesRow): string {
        return item.feature?.name || this.formatServiceLabel(item._id);
    }

    resolveHistoryStatus(row?: { historyStatus?: string; status?: string; statusCode?: number } | null): HistoryStatus {
        if (row?.historyStatus === 'success' || row?.historyStatus === 'failed' || row?.historyStatus === 'pending') {
            return row.historyStatus;
        }
        if (row?.status === 'failed' || row?.status === 'timed-out') return 'failed';
        if (row?.status === 'queue') return 'pending';
        if (row?.status === 'ok' && row.statusCode != null && row.statusCode >= 400) return 'failed';
        if (row?.status === 'ok') return 'success';
        return 'pending';
    }

    historyStatusClass(row?: { historyStatus?: string; status?: string; statusCode?: number } | null): string {
        const status = this.resolveHistoryStatus(row);
        if (status === 'success') return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300';
        if (status === 'failed') return 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300';
        return 'bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300';
    }

    historyStatusLabel(row?: { historyStatus?: string; status?: string; statusCode?: number } | null): string {
        const status = this.resolveHistoryStatus(row);
        if (status === 'failed') return this._t('smartEnrollUsageHistory.statusFailed');
        if (status === 'pending') return this._t('smartEnrollUsageHistory.statusPending');
        return this._t('smartEnrollUsageHistory.statusSuccess');
    }

    datePresetKey(preset: DatePreset): string {
        const keys: Record<DatePreset, string> = {
            all: 'smartEnrollUsageHistory.filterDateAll',
            today: 'smartEnrollUsageHistory.filterDateToday',
            this_week: 'smartEnrollUsageHistory.filterDateThisWeek',
            this_month: 'smartEnrollUsageHistory.filterDateThisMonth',
            custom: 'smartEnrollUsageHistory.filterDateCustom',
        };
        return keys[preset];
    }

    /**
     * Downloads every filtered SmartEnroll row, not just the current page.
     */
    async exportList(format: HistoryExportFormat): Promise<void> {
        if (this.exporting() || !this.canExport) return;
        this.exporting.set(true);
        this._cdr.markForCheck();
        try {
            const { rows, total } = await this._collectExportRows();
            if (!rows.length) {
                this._snack.open(this._t('smartEnrollUsageHistory.exportEmpty'), undefined, { duration: 3000 });
                return;
            }
            this._writeExportFile(format, rows);
            if (total > rows.length) {
                this._snack.open(
                    this._t('smartEnrollUsageHistory.exportTruncated', { exported: rows.length, total }),
                    undefined,
                    { duration: 4500 }
                );
            }
        } catch {
            this._snack.open(this._t('smartEnrollUsageHistory.exportFailed'), undefined, { duration: 3000 });
        } finally {
            this.exporting.set(false);
            this._cdr.markForCheck();
        }
    }

    private _buildFilterParams(): UsageHistoryListParams {
        const params: UsageHistoryListParams = {};

        if (this.searchText) params.like_code = this.searchText.toLowerCase();
        if (this.serviceFilter) params.where_code = this.serviceFilter;
        params.historyBucket = this.statusFilter;

        const range = this._dateRangeForPreset(this.datePreset);
        if (range) {
            Object.assign(params, createdAtRangeParams(range.start, range.end));
        }

        return params;
    }

    private _dateRangeForPreset(preset: DatePreset): { end: DateTime; start: DateTime } | null {
        if (preset === 'all') return null;
        if (preset === 'custom') return this._customDateRange();

        const now = DateTime.now();
        switch (preset) {
            case 'today':
                return { start: now.startOf('day'), end: now.endOf('day') };
            case 'this_week':
                return { start: now.startOf('week'), end: now.endOf('week') };
            case 'this_month':
                return { start: now.startOf('month'), end: now.endOf('month') };
            default:
                return null;
        }
    }

    private _customDateRange(): { end: DateTime; start: DateTime } | null {
        const start = this.rangeStart.value;
        const end = this.rangeEnd.value;
        if (!start?.isValid || !end?.isValid) return null;
        return { start: start.startOf('day'), end: end.endOf('day') };
    }

    private async _collectExportRows(): Promise<{ rows: ApiRequestRow[]; total: number }> {
        const rows: ApiRequestRow[] = [];
        let page = 1;
        let total = 0;
        while (rows.length < EXPORT_MAX) {
            const response = await firstValueFrom(
                this._service.listRequests({
                    ...this._buildFilterParams(),
                    page,
                    limit: EXPORT_PAGE_SIZE,
                })
            );
            const chunk = response.data || [];
            total = response.total ?? total;
            rows.push(...chunk);
            if (!chunk.length || chunk.length < EXPORT_PAGE_SIZE || (total && rows.length >= total)) break;
            page += 1;
        }
        return { rows: rows.slice(0, EXPORT_MAX), total: total || rows.length };
    }

    private _writeExportFile(format: HistoryExportFormat, rows: ApiRequestRow[]): void {
        const fileName = this._exportFileName(format);
        if (format === 'json') {
            this._downloadBlob(
                new Blob([JSON.stringify(rows.map((row) => this._mapExportJson(row)), null, 2)], {
                    type: 'application/json;charset=utf-8;',
                }),
                fileName
            );
            return;
        }
        const sheet = XLSX.utils.json_to_sheet(rows.map((row) => this._mapExportSheetRow(row)));
        if (format === 'csv') {
            this._downloadBlob(
                new Blob([`\uFEFF${XLSX.utils.sheet_to_csv(sheet)}`], { type: 'text/csv;charset=utf-8;' }),
                fileName
            );
            return;
        }
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, sheet, 'History');
        XLSX.writeFile(workbook, fileName);
    }

    private _mapExportJson(row: ApiRequestRow): Record<string, unknown> {
        return {
            statusCode: row.statusCode ?? null,
            status: row.status ?? '',
            code: row.code ?? '',
            endpoint: row.endpoint ?? '',
            method: row.method ?? '',
            createdAt: row.createdAt ?? '',
            cost: this._exportCost(row),
        };
    }

    private _mapExportSheetRow(row: ApiRequestRow): Record<string, string | number> {
        return {
            [this._t('smartEnrollUsageHistory.statusCode')]: row.statusCode ?? '',
            [this._t('smartEnrollUsageHistory.status')]: row.status ?? '',
            [this._t('smartEnrollUsageHistory.service')]: row.code ?? '',
            [this._t('smartEnrollUsageHistory.endpoint')]: row.endpoint ?? '',
            [this._t('smartEnrollUsageHistory.date')]: this.formatDate(row.createdAt),
            [this._t('smartEnrollUsageHistory.cost')]: this._exportCost(row),
        };
    }

    private _exportCost(row: ApiRequestRow): string {
        return resolveHistoryExportCost(row, (c) => this.formatCost(c ?? undefined), this._t('history.notCharged'));
    }

    private _exportFileName(format: HistoryExportFormat): string {
        const range = this._dateRangeForPreset(this.datePreset);
        const from = range?.start.toFormat('yyyy-MM-dd') ?? 'all';
        const to = range?.end.toFormat('yyyy-MM-dd') ?? 'all';
        return `smartenroll-history_${from}_${to}_${DateTime.now().toFormat('yyyy-MM-dd_HHmm')}.${format}`;
    }

    private _downloadBlob(blob: Blob, fileName: string): void {
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = fileName;
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        URL.revokeObjectURL(url);
    }

    private _t(key: string, params?: Record<string, string | number>): string {
        return this._transloco.translate(key, params);
    }

    private _loadTopSales(): void {
        const year = DateTime.now().toFormat('yyyy');
        this._service.getTopSales({ year }).subscribe({
            next: (rows) => {
                this.topEndpoints.set(rows.slice(0, 5));
                this._cdr.markForCheck();
            },
            error: () => this.topEndpoints.set([]),
        });
    }
}
