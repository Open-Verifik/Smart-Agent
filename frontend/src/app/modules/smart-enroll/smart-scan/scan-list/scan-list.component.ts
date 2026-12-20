import { CommonModule } from '@angular/common';
import {
    Component,
    DestroyRef,
    ElementRef,
    HostListener,
    OnDestroy,
    OnInit,
    ViewChild,
    computed,
    inject,
    signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import { StaffPermissionService } from 'app/core/permissions';
import { AuthRequiredGateService } from 'app/core/services/auth-required-gate.service';
import { VerifikDocsLinkComponent } from 'app/shared/components/docs-link/verifik-docs-link.component';
import { triggerBlobDownload } from '../../projects/project-records/project-records-export.util';
import { formatRelativeTimestamp } from '../../projects/project-records/project-records.util';
import {
    getRetentionBadge,
    isEphemeral,
    isNoStorage,
    isPurged,
    type RetentionBadgeInfo,
} from '../smart-scan-retention.util';
import {
    SmartScanService,
    type ScanListQueryFilters,
    type ScanListSummaryResponse,
} from '../smart-scan.service';
import {
    resolveEnrollmentRecordLink,
    type DocumentValidation,
} from '../smart-scan.types';
import { buildScansCsv, buildScansCsvFilename } from './scan-list-export.util';
import {
    buildCountryFilterOptions,
    computeScanChecks,
    extractScanSignals,
    normalizeCountryLabel,
    resolveScanHeadline,
    resolveScanStatusTone,
    statusesForTab,
    summarizeScanMetrics,
    type ScanChecksSummary,
    type ScanCountryOption,
    type ScanSignalChip,
    type ScanStageState,
    type ScanStatusTab,
    type ScanStatusTone,
} from './scan-list.util';

type DatePreset = 'all' | 'today' | 'thisWeek' | 'lastWeek' | 'thisMonth' | 'custom';
type ScansViewMode = 'table' | 'cards';
type ScansSortField = 'createdAt' | 'status' | 'documentType';

const VIEW_MODE_STORAGE_KEY = 'verifik.smartScan.list.viewMode';
const LIVE_REFRESH_INTERVAL_MS = 30_000;

const STATUS_TABS: ScanStatusTab[] = [
    'all',
    'ACTIVE',
    'ASSESSING',
    'NEEDS_MANUAL_VERIFICATION',
    'FAILED',
    'EXPIRED',
];

const DATE_PRESETS: DatePreset[] = ['all', 'today', 'thisWeek', 'lastWeek', 'thisMonth', 'custom'];

const RING_RADIUS = 38;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export interface EnrichedScanRow {
    scan: DocumentValidation;
    headline: { primary: string; secondary: string | null; isMasked: boolean };
    countryLabel: string;
    tone: ScanStatusTone;
    checks: ScanChecksSummary;
    signals: ScanSignalChip[];
    retentionBadge: RetentionBadgeInfo | null;
    purged: boolean;
    noStorage: boolean;
    ephemeral: boolean;
    enrollmentLink: { projectId: string; recordId: string } | null;
    relativeCreated: string;
    exactCreated: string;
    shortId: string;
}

@Component({
    selector: 'scan-list',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        MatButtonModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatTooltipModule,
        TranslocoModule,
        VerifikDocsLinkComponent,
    ],
    templateUrl: './scan-list.component.html',
    styleUrl: './scan-list.component.scss',
})
export class ScanListComponent implements OnInit, OnDestroy {
    @ViewChild('searchField') private _searchFieldRef?: ElementRef<HTMLInputElement>;
    @ViewChild('deleteDialog') private _deleteDialogRef?: ElementRef<HTMLDialogElement>;

    private _scanService = inject(SmartScanService);
    private _router = inject(Router);
    private _route = inject(ActivatedRoute);
    private _authGate = inject(AuthRequiredGateService);
    private _perm = inject(StaffPermissionService);
    private _transloco = inject(TranslocoService);
    private _destroyRef = inject(DestroyRef);

    private _searchDebounce: ReturnType<typeof setTimeout> | null = null;
    private _copyResetTimer: ReturnType<typeof setTimeout> | null = null;
    private _toastTimer: ReturnType<typeof setTimeout> | null = null;
    private _liveTimer: ReturnType<typeof setInterval> | null = null;
    private _dialogBackdropPressedOutside = false;

    readonly statusTabs = STATUS_TABS;
    readonly datePresets = DATE_PRESETS;
    readonly pageSizeOptions = [12, 24, 48];
    readonly skeletonRows = [0, 1, 2, 3, 4, 5];
    readonly ringRadius = RING_RADIUS;
    readonly ringCircumference = RING_CIRCUMFERENCE;

    // Store signals
    scans = this._scanService.scans;
    total = this._scanService.total;
    loading = this._scanService.loading;
    error = this._scanService.error;
    pageSize = this._scanService.pageSize;
    pageIndex = this._scanService.pageIndex;

    // Local UI state
    summary = signal<ScanListSummaryResponse | null>(null);
    viewMode = signal<ScansViewMode>(this._readStoredViewMode());
    selectedScanId = signal<string | null>(null);
    selectedIds = signal<Set<string>>(new Set());
    inspectorSide = signal<'front' | 'back'>('front');
    failedImageIds = signal<Set<string>>(new Set());
    failedBackImageIds = signal<Set<string>>(new Set());

    refreshing = signal(false);
    liveRefresh = signal(false);
    exportingCsv = signal(false);
    copiedId = signal(false);
    liveAnnouncement = signal('');
    toastMessage = signal<{ text: string; tone: 'success' | 'info' | 'error' } | null>(null);

    // Native <dialog> delete confirmation state
    deleteModalScan = signal<EnrichedScanRow | null>(null);
    deleting = signal(false);
    deleteError = signal<string | null>(null);

    // Filters
    searchInput = signal('');
    statusFilter = signal<ScanStatusTab>('all');
    documentTypeFilter = signal('all');
    countryFilter = signal('all');
    datePreset = signal<DatePreset>('all');
    livenessCheckedOnly = signal(false);
    flaggedOnly = signal(false);
    rangeStart = new FormControl<DateTime | null>(null);
    rangeEnd = new FormControl<DateTime | null>(null);
    sortField = signal<ScansSortField>('createdAt');
    sortDirection = signal<'asc' | 'desc'>('desc');

    // Permissions
    canDelete = computed(() =>
        this._perm.can(this.isBusinessMode ? 'smartBusinessProjects' : 'smartEnrollScan', 'delete')
    );

    get isBusinessMode(): boolean {
        return this._router.url.startsWith('/smart-business');
    }

    get scanTarget(): 'business' | 'personal' {
        return this.isBusinessMode ? 'business' : 'personal';
    }

    get basePath(): string {
        return this.isBusinessMode ? '/smart-business/smart-scan' : '/smart-enroll/smart-scan';
    }

    get templatesRoute(): string[] {
        return this.isBusinessMode
            ? ['/smart-business/document-templates']
            : ['/smart-enroll/document-templates'];
    }

    documentTypeOptions = computed<string[]>(() => {
        const fromSummary = this.summary()?.documentTypes ?? [];
        const fromPage = this.scans()
            .map((s) => s.documentType)
            .filter((v): v is string => Boolean(v));
        return [...new Set([...fromSummary, ...fromPage])].sort((a, b) => a.localeCompare(b));
    });

    countryOptions = computed<ScanCountryOption[]>(() => {
        const fromSummary = this.summary()?.countries ?? [];
        const fromPage = this.scans()
            .map((s) => s.country)
            .filter((v): v is string => Boolean(v));
        return buildCountryFilterOptions([...fromSummary, ...fromPage]);
    });

    activeFilterCount = computed(() => {
        let count = 0;
        if (this.searchInput().trim()) count += 1;
        if (this.statusFilter() !== 'all') count += 1;
        if (this.documentTypeFilter() !== 'all') count += 1;
        if (this.countryFilter() !== 'all') count += 1;
        if (this.datePreset() !== 'all') count += 1;
        if (this.livenessCheckedOnly()) count += 1;
        if (this.flaggedOnly()) count += 1;
        return count;
    });

    metrics = computed(() => summarizeScanMetrics(this.summary(), this.scans(), this.total()));

    ringDashOffset = computed(() => {
        const pct = Math.max(0, Math.min(100, this.metrics().activeRatePercent));
        return RING_CIRCUMFERENCE * (1 - pct / 100);
    });

    enrichedScans = computed<EnrichedScanRow[]>(() =>
        this.scans().map((scan) => {
            const checks = computeScanChecks(scan);
            const signals = extractScanSignals(scan, checks);
            return {
                scan,
                headline: resolveScanHeadline(scan),
                countryLabel: normalizeCountryLabel(scan.country),
                tone: resolveScanStatusTone(scan.status),
                checks,
                signals,
                retentionBadge: getRetentionBadge(scan.retention),
                purged: isPurged(scan.retention),
                noStorage: isNoStorage(scan.retention),
                ephemeral: isEphemeral(scan.retention),
                enrollmentLink: resolveEnrollmentRecordLink(scan),
                relativeCreated: formatRelativeTimestamp(scan.createdAt),
                exactCreated: this.formatDate(scan.createdAt),
                shortId: scan._id ? `#${scan._id.slice(-6).toUpperCase()}` : '—',
            };
        })
    );

    selectedEnriched = computed<EnrichedScanRow | null>(() => {
        const list = this.enrichedScans();
        if (!list.length) return null;
        const id = this.selectedScanId();
        return list.find((item) => item.scan._id === id) ?? list[0];
    });

    allOnPageSelected = computed(() => {
        const list = this.enrichedScans();
        if (!list.length) return false;
        const set = this.selectedIds();
        return list.every((item) => set.has(item.scan._id));
    });

    someOnPageSelected = computed(() => {
        const list = this.enrichedScans();
        const set = this.selectedIds();
        return list.some((item) => set.has(item.scan._id)) && !this.allOnPageSelected();
    });

    selectedScansForBulk = computed(() => {
        const set = this.selectedIds();
        return this.enrichedScans()
            .filter((item) => set.has(item.scan._id))
            .map((item) => item.scan);
    });

    pageRangeStart = computed(() => {
        if (this.total() === 0) return 0;
        return this.pageIndex() * this.pageSize() + 1;
    });

    pageRangeEnd = computed(() => {
        if (this.total() === 0) return 0;
        return Math.min(this.total(), (this.pageIndex() + 1) * this.pageSize());
    });

    totalPages = computed(() => {
        const size = this.pageSize();
        return size > 0 ? Math.max(1, Math.ceil(this.total() / size)) : 1;
    });

    ngOnInit(): void {
        this._authGate.runWithAuthOrDialog({
            onAuthenticated: () => this._initScanListFromRoute(),
            panelClass: 'auth-required-dialog',
        });
    }

    ngOnDestroy(): void {
        if (this._searchDebounce) clearTimeout(this._searchDebounce);
        if (this._copyResetTimer) clearTimeout(this._copyResetTimer);
        if (this._toastTimer) clearTimeout(this._toastTimer);
        if (this._liveTimer) clearInterval(this._liveTimer);
    }

    private _initScanListFromRoute(): void {
        let hasLoaded = false;

        this._route.queryParams.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
            const view = params['view'];
            if (view === 'cards' || view === 'table') {
                if (this.viewMode() !== view) {
                    this.viewMode.set(view);
                }
            }
            if (!hasLoaded) {
                hasLoaded = true;
                this._hydrateFiltersFromParams(params);
                this._loadSummary();
                this.loadData();
            }
        });
    }

    private _hydrateFiltersFromParams(params: Record<string, string>): void {
        if (params['search']) this.searchInput.set(params['search']);
        if (params['status'] && STATUS_TABS.includes(params['status'] as ScanStatusTab)) {
            this.statusFilter.set(params['status'] as ScanStatusTab);
        }
        if (params['docType']) this.documentTypeFilter.set(params['docType']);
        if (params['country']) this.countryFilter.set(params['country']);
        if (params['date'] && DATE_PRESETS.includes(params['date'] as DatePreset)) {
            this.datePreset.set(params['date'] as DatePreset);
        }
        if (params['liveness'] === '1') this.livenessCheckedOnly.set(true);
        if (params['flagged'] === '1') this.flaggedOnly.set(true);
    }

    private _syncQueryParams(): void {
        const queryParams: Record<string, string | null> = {
            view: this.viewMode(),
            search: this.searchInput().trim() || null,
            status: this.statusFilter() !== 'all' ? this.statusFilter() : null,
            docType: this.documentTypeFilter() !== 'all' ? this.documentTypeFilter() : null,
            country: this.countryFilter() !== 'all' ? this.countryFilter() : null,
            date: this.datePreset() !== 'all' ? this.datePreset() : null,
            liveness: this.livenessCheckedOnly() ? '1' : null,
            flagged: this.flaggedOnly() ? '1' : null,
        };
        this._router.navigate([], {
            relativeTo: this._route,
            queryParams,
            queryParamsHandling: 'merge',
            replaceUrl: true,
        });
    }

    @HostListener('window:keydown', ['$event'])
    onWindowKeydown(event: KeyboardEvent): void {
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        if (this._deleteDialogRef?.nativeElement?.open) return;

        const target = event.target as HTMLElement | null;
        if (
            target &&
            (target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.tagName === 'SELECT' ||
                target.isContentEditable)
        ) {
            return;
        }

        if (event.key === '/') {
            event.preventDefault();
            event.stopPropagation();
            this._searchFieldRef?.nativeElement?.focus();
            return;
        }

        const list = this.enrichedScans();
        if (!list.length) return;

        if (event.key === 'j' || event.key === 'ArrowDown') {
            event.preventDefault();
            this._stepSelectedScan(1);
        } else if (event.key === 'k' || event.key === 'ArrowUp') {
            event.preventDefault();
            this._stepSelectedScan(-1);
        } else if (event.key === 'Enter' && target?.tagName !== 'BUTTON' && target?.tagName !== 'A') {
            const current = this.selectedEnriched();
            if (current) {
                event.preventDefault();
                this.goToDetail(current.scan._id);
            }
        }
    }

    private _stepSelectedScan(delta: number): void {
        const list = this.enrichedScans();
        if (!list.length) return;
        const currentId = this.selectedEnriched()?.scan._id;
        const currentIdx = list.findIndex((i) => i.scan._id === currentId);
        const nextIdx = Math.max(0, Math.min(list.length - 1, (currentIdx < 0 ? 0 : currentIdx) + delta));
        this.selectedScanId.set(list[nextIdx].scan._id);
        this.inspectorSide.set('front');
    }

    private _readStoredViewMode(): ScansViewMode {
        try {
            const stored = localStorage.getItem(VIEW_MODE_STORAGE_KEY);
            if (stored === 'cards' || stored === 'table') return stored;
        } catch {
            // Ignore private mode storage errors
        }
        return 'table';
    }

    setViewMode(mode: ScansViewMode): void {
        this.viewMode.set(mode);
        try {
            localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
        } catch {
            // Ignore private mode storage errors
        }
        this._syncQueryParams();
    }

    toggleLiveRefresh(): void {
        const next = !this.liveRefresh();
        this.liveRefresh.set(next);
        if (this._liveTimer) {
            clearInterval(this._liveTimer);
            this._liveTimer = null;
        }
        if (next) {
            this._liveTimer = setInterval(() => {
                if (typeof document !== 'undefined' && document.hidden) return;
                if (this._deleteDialogRef?.nativeElement?.open) return;
                this.refreshNow(true);
            }, LIVE_REFRESH_INTERVAL_MS);
            this._showToast(this._transloco.translate('smartScan.list.liveEnabledToast'), 'success');
        } else {
            this._showToast(this._transloco.translate('smartScan.list.livePausedToast'), 'info');
        }
    }

    refreshNow(silent = false): void {
        if (!silent) this.refreshing.set(true);
        this._loadSummary();
        this.loadData(silent);
    }

    private _resolveDateRange(): { dateFrom?: string; dateTo?: string } {
        const preset = this.datePreset();
        const now = DateTime.local();

        switch (preset) {
            case 'today':
                return {
                    dateFrom: now.startOf('day').toUTC().toISO() ?? undefined,
                    dateTo: now.endOf('day').toUTC().toISO() ?? undefined,
                };
            case 'thisWeek':
                return {
                    dateFrom: now.startOf('week').toUTC().toISO() ?? undefined,
                    dateTo: now.endOf('day').toUTC().toISO() ?? undefined,
                };
            case 'lastWeek': {
                const lastWeek = now.minus({ weeks: 1 });
                return {
                    dateFrom: lastWeek.startOf('week').toUTC().toISO() ?? undefined,
                    dateTo: lastWeek.endOf('week').toUTC().toISO() ?? undefined,
                };
            }
            case 'thisMonth':
                return {
                    dateFrom: now.startOf('month').toUTC().toISO() ?? undefined,
                    dateTo: now.endOf('day').toUTC().toISO() ?? undefined,
                };
            case 'custom': {
                const start = this.rangeStart.value;
                const end = this.rangeEnd.value;
                return {
                    dateFrom: start?.isValid ? (start.startOf('day').toUTC().toISO() ?? undefined) : undefined,
                    dateTo: end?.isValid ? (end.endOf('day').toUTC().toISO() ?? undefined) : undefined,
                };
            }
            case 'all':
            default:
                return {};
        }
    }

    private _buildCurrentFilters(): ScanListQueryFilters {
        const filters: ScanListQueryFilters = {};
        const sortPrefix = this.sortDirection() === 'desc' ? '-' : '';
        filters.sort = `${sortPrefix}${this.sortField()}`;

        const search = this.searchInput().trim();
        if (search) filters.search = search;

        const tabStatuses = statusesForTab(this.statusFilter());
        if (tabStatuses.length === 1) {
            filters.status = tabStatuses[0];
        } else if (tabStatuses.length > 1) {
            filters.statuses = tabStatuses;
        }

        if (this.documentTypeFilter() !== 'all') {
            filters.documentType = this.documentTypeFilter();
        }

        if (this.countryFilter() !== 'all') {
            const matchOpt = this.countryOptions().find((opt) => opt.label === this.countryFilter());
            if (matchOpt && matchOpt.rawValues.length > 1) {
                filters.countries = matchOpt.rawValues;
            } else if (matchOpt && matchOpt.rawValues.length === 1) {
                filters.country = matchOpt.rawValues[0];
            } else {
                filters.country = this.countryFilter();
            }
        }

        const { dateFrom, dateTo } = this._resolveDateRange();
        if (dateFrom) filters.dateFrom = dateFrom;
        if (dateTo) filters.dateTo = dateTo;

        if (this.flaggedOnly()) {
            filters.livenessFilter = 'flagged';
        } else if (this.livenessCheckedOnly()) {
            filters.livenessFilter = 'checked';
        }

        return filters;
    }

    private _loadSummary(): void {
        const { dateFrom, dateTo } = this._resolveDateRange();
        this._scanService
            .getScanSummary({
                target: this.scanTarget,
                dateFrom,
                dateTo,
            })
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((res) => {
                if (res) this.summary.set(res);
            });
    }

    loadData(silent = false): void {
        if (!silent) {
            this.failedImageIds.set(new Set());
            this.failedBackImageIds.set(new Set());
        }
        this._scanService.pageIndex.set(this.pageIndex());
        this._scanService.pageSize.set(this.pageSize());

        const filters = this._buildCurrentFilters();
        this._scanService
            .getScans(this.pageIndex() + 1, this.pageSize(), filters, this.scanTarget, silent)
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: () => {
                    this.refreshing.set(false);
                    const list = this.scans();
                    const cur = this.selectedScanId();
                    if (!cur || !list.some((s) => s._id === cur)) {
                        this.selectedScanId.set(list[0]?._id ?? null);
                        this.inspectorSide.set('front');
                    }
                },
                error: () => {
                    this.refreshing.set(false);
                },
            });
    }

    // Filter handlers
    onSearchModelChange(value: string): void {
        this.searchInput.set(value);
        if (this._searchDebounce) clearTimeout(this._searchDebounce);
        this._searchDebounce = setTimeout(() => {
            this._searchDebounce = null;
            this.pageIndex.set(0);
            this._syncQueryParams();
            this.loadData();
        }, 350);
    }

    clearSearch(): void {
        this.searchInput.set('');
        if (this._searchDebounce) {
            clearTimeout(this._searchDebounce);
            this._searchDebounce = null;
        }
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.loadData();
    }

    onStatusChange(tab: ScanStatusTab): void {
        if (this.statusFilter() === tab) return;
        this.statusFilter.set(tab);
        this.pageIndex.set(0);
        this._syncQueryParams();
        this._announce(this._transloco.translate('smartScan.list.filterUpdatedAnnouncement'));
        this.loadData();
    }

    onKpiTileClick(tab: ScanStatusTab): void {
        this.onStatusChange(this.statusFilter() === tab && tab !== 'all' ? 'all' : tab);
    }

    onDocumentTypeChange(value: string): void {
        this.documentTypeFilter.set(value || 'all');
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.loadData();
    }

    onCountryChange(value: string): void {
        this.countryFilter.set(value || 'all');
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.loadData();
    }

    onDatePresetChange(preset: DatePreset): void {
        this.datePreset.set(preset);
        this.pageIndex.set(0);
        this._syncQueryParams();
        if (preset !== 'custom') {
            this._loadSummary();
            this.loadData();
        }
    }

    onCustomRangeChange(): void {
        if (this.rangeStart.value && this.rangeEnd.value) {
            this.pageIndex.set(0);
            this._loadSummary();
            this.loadData();
        }
    }

    toggleLivenessCheckedOnly(): void {
        const next = !this.livenessCheckedOnly();
        this.livenessCheckedOnly.set(next);
        if (next) this.flaggedOnly.set(false);
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.loadData();
    }

    toggleFlaggedOnly(): void {
        const next = !this.flaggedOnly();
        this.flaggedOnly.set(next);
        if (next) this.livenessCheckedOnly.set(false);
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.loadData();
    }

    clearFilters(): void {
        this.searchInput.set('');
        this.statusFilter.set('all');
        this.documentTypeFilter.set('all');
        this.countryFilter.set('all');
        this.datePreset.set('all');
        this.livenessCheckedOnly.set(false);
        this.flaggedOnly.set(false);
        this.rangeStart.setValue(null);
        this.rangeEnd.setValue(null);
        this.pageIndex.set(0);
        this._syncQueryParams();
        this._loadSummary();
        this.loadData();
    }

    // Sorting
    toggleSort(field: ScansSortField): void {
        if (this.sortField() === field) {
            this.sortDirection.set(this.sortDirection() === 'desc' ? 'asc' : 'desc');
        } else {
            this.sortField.set(field);
            this.sortDirection.set(field === 'createdAt' ? 'desc' : 'asc');
        }
        this.pageIndex.set(0);
        this._announce(`Sorted by ${field}, ${this.sortDirection()}`);
        this.loadData();
    }

    ariaSortFor(field: ScansSortField): 'ascending' | 'descending' | null {
        if (this.sortField() !== field) return null;
        return this.sortDirection() === 'asc' ? 'ascending' : 'descending';
    }

    // Selection & Row Interactions
    onRowClick(item: EnrichedScanRow, event: MouseEvent): void {
        const target = event.target as HTMLElement | null;
        if (target?.closest('a, button, input')) return;
        this.selectedScanId.set(item.scan._id);
        this.inspectorSide.set('front');
    }

    onRowDoubleClick(item: EnrichedScanRow): void {
        this.goToDetail(item.scan._id);
    }

    isRowChecked(id: string): boolean {
        return this.selectedIds().has(id);
    }

    toggleRowSelection(id: string, event: Event): void {
        event.stopPropagation();
        const next = new Set(this.selectedIds());
        if (next.has(id)) next.delete(id);
        else next.add(id);
        this.selectedIds.set(next);
    }

    toggleSelectAllOnPage(): void {
        const list = this.enrichedScans();
        const next = new Set(this.selectedIds());
        if (this.allOnPageSelected()) {
            for (const item of list) next.delete(item.scan._id);
        } else {
            for (const item of list) next.add(item.scan._id);
        }
        this.selectedIds.set(next);
    }

    clearSelection(): void {
        this.selectedIds.set(new Set());
    }

    // Pagination
    onPageSizeChange(size: number): void {
        if (!size || size === this.pageSize()) return;
        this.pageIndex.set(0);
        this.pageSize.set(size);
        this.loadData();
    }

    prevPage(): void {
        if (this.pageIndex() <= 0) return;
        this.pageIndex.set(this.pageIndex() - 1);
        this.loadData();
    }

    nextPage(): void {
        if (this.pageIndex() + 1 >= this.totalPages()) return;
        this.pageIndex.set(this.pageIndex() + 1);
        this.loadData();
    }

    // CSV Export
    exportFilteredCsv(): void {
        if (this.exportingCsv()) return;
        this.exportingCsv.set(true);
        const filters = this._buildCurrentFilters();
        this._scanService
            .getScans(1, Math.min(Math.max(this.total(), 100), 500), filters, this.scanTarget, true)
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    const rows = Array.isArray(res.data) ? res.data : res.data ? [res.data] : [];
                    const csv = buildScansCsv(rows);
                    triggerBlobDownload(
                        new Blob([csv], { type: 'text/csv;charset=utf-8;' }),
                        buildScansCsvFilename(this.isBusinessMode)
                    );
                    this.exportingCsv.set(false);
                    this._showToast(
                        this._transloco.translate('smartScan.list.csvExportedToast', { count: rows.length }),
                        'success'
                    );
                    // Re-sync current page view cleanly
                    this.loadData(true);
                },
                error: () => {
                    this.exportingCsv.set(false);
                    this._showToast(this._transloco.translate('smartScan.list.csvExportError'), 'error');
                },
            });
    }

    exportSelectedCsv(): void {
        const selected = this.selectedScansForBulk();
        if (!selected.length) return;
        const csv = buildScansCsv(selected);
        triggerBlobDownload(
            new Blob([csv], { type: 'text/csv;charset=utf-8;' }),
            buildScansCsvFilename(this.isBusinessMode)
        );
        this._showToast(
            this._transloco.translate('smartScan.list.csvExportedToast', { count: selected.length }),
            'success'
        );
    }

    // Navigation & Inspector Actions
    goToNewScan(): void {
        this._router.navigate([`${this.basePath}/new`]);
    }

    goToDetail(id: string): void {
        this._router.navigate([this.basePath, id]);
    }

    copyScanId(id: string): void {
        if (!id || typeof navigator === 'undefined' || !navigator.clipboard) return;
        navigator.clipboard.writeText(id).then(() => {
            this.copiedId.set(true);
            if (this._copyResetTimer) clearTimeout(this._copyResetTimer);
            this._copyResetTimer = setTimeout(() => this.copiedId.set(false), 1800);
        });
    }

    // Native <dialog> delete confirmation
    openDeleteDialog(item: EnrichedScanRow): void {
        this.deleteError.set(null);
        this.deleteModalScan.set(item);
        queueMicrotask(() => {
            const dialog = this._deleteDialogRef?.nativeElement;
            if (dialog && !dialog.open) {
                dialog.showModal();
            }
        });
    }

    closeDeleteDialog(): void {
        const dialog = this._deleteDialogRef?.nativeElement;
        if (dialog?.open) dialog.close();
        this.deleteModalScan.set(null);
        this.deleteError.set(null);
    }

    onDeleteDialogClose(): void {
        this.deleteModalScan.set(null);
        this.deleteError.set(null);
    }

    onDeleteDialogPointerDown(event: PointerEvent): void {
        this._dialogBackdropPressedOutside = event.target === this._deleteDialogRef?.nativeElement;
    }

    onDeleteDialogPointerUp(event: PointerEvent): void {
        if (this._dialogBackdropPressedOutside && event.target === this._deleteDialogRef?.nativeElement) {
            this.closeDeleteDialog();
        }
        this._dialogBackdropPressedOutside = false;
    }

    confirmDeleteScan(): void {
        const target = this.deleteModalScan();
        if (!target || this.deleting()) return;
        this.deleting.set(true);
        this.deleteError.set(null);

        this._scanService
            .deleteScan(target.scan._id)
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: () => {
                    this.deleting.set(false);
                    const nextSelected = new Set(this.selectedIds());
                    nextSelected.delete(target.scan._id);
                    this.selectedIds.set(nextSelected);
                    this.closeDeleteDialog();
                    this._showToast(this._transloco.translate('smartScan.list.deletedToast'), 'success');
                    this._loadSummary();
                    this.loadData();
                },
                error: () => {
                    this.deleting.set(false);
                    this.deleteError.set(this._transloco.translate('smartScan.deleteScanError'));
                },
            });
    }

    // Image error tracking
    onImageError(scanId: string, side: 'front' | 'back' = 'front'): void {
        if (!scanId) return;
        const sig = side === 'back' ? this.failedBackImageIds : this.failedImageIds;
        if (sig().has(scanId)) return;
        const next = new Set(sig());
        next.add(scanId);
        sig.set(next);
    }

    hasImageFailed(scanId: string, side: 'front' | 'back' = 'front'): boolean {
        const sig = side === 'back' ? this.failedBackImageIds : this.failedImageIds;
        return Boolean(scanId && sig().has(scanId));
    }

    // Display helpers
    tabLabelKey(tab: ScanStatusTab): string {
        switch (tab) {
            case 'all':
                return 'smartScan.list.tabAll';
            case 'ACTIVE':
                return 'smartScan.statusActive';
            case 'ASSESSING':
                return 'smartScan.statusAssessing';
            case 'NEEDS_MANUAL_VERIFICATION':
                return 'smartScan.list.statusNeedsReview';
            case 'FAILED':
                return 'smartScan.statusFailed';
            case 'EXPIRED':
                return 'smartScan.list.statusExpired';
        }
    }

    tabCount(tab: ScanStatusTab): number {
        return this.metrics().tabCounts[tab] ?? 0;
    }

    stageSegmentClass(state: ScanStageState): string {
        switch (state) {
            case 'passed':
                return 'bg-zinc-900 dark:bg-zinc-100';
            case 'failed':
                return 'bg-rose-500';
            case 'review':
                return 'bg-zinc-500 dark:bg-zinc-400';
            case 'skipped':
                return 'bg-zinc-300 dark:bg-zinc-600';
            case 'pending':
            default:
                return 'bg-zinc-200 dark:bg-zinc-800';
        }
    }

    stageBadgeClass(state: ScanStageState): string {
        switch (state) {
            case 'passed':
                return 'text-zinc-900 dark:text-zinc-100';
            case 'failed':
                return 'text-rose-600 dark:text-rose-400';
            case 'review':
                return 'text-zinc-700 dark:text-zinc-300';
            case 'skipped':
            case 'pending':
            default:
                return 'text-zinc-400 dark:text-zinc-500';
        }
    }

    stageTooltip(checks: ScanChecksSummary): string {
        return checks.stages
            .map((s) => `${this._transloco.translate(s.labelKey)}: ${this._transloco.translate('smartScan.list.stageState.' + s.state)}`)
            .join(' · ');
    }

    getMethodLabel(method: string): string {
        if (method === 'SCAN_AGENT') return 'smartScan.methodScanAgent';
        if (method === 'SCAN_STUDIO') return 'smartScan.methodScanStudio';
        if (method === 'SCAN_PROMPT') return 'smartScan.methodScanPrompt';
        return method;
    }

    formatDate(date: string | undefined): string {
        if (!date) return '—';
        return DateTime.fromISO(date).toFormat('MMM dd, yyyy HH:mm');
    }

    private _announce(message: string): void {
        this.liveAnnouncement.set('');
        queueMicrotask(() => this.liveAnnouncement.set(message));
    }

    private _showToast(text: string, tone: 'success' | 'info' | 'error'): void {
        this.toastMessage.set({ text, tone });
        if (this._toastTimer) clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => this.toastMessage.set(null), 3200);
    }
}
