import { CommonModule } from '@angular/common';
import {
    Component,
    ElementRef,
    HostListener,
    OnDestroy,
    OnInit,
    ViewChild,
    computed,
    inject,
    signal,
} from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { VerifikDocsLinkComponent } from 'app/shared/components/docs-link/verifik-docs-link.component';
import { DateTime } from 'luxon';
import { StaffPermissionService } from 'app/core/permissions';
import { isSafeRasterImageDataUrl } from 'app/core/security/safe-url.util';
import { LIVENESS_VERDICT_KEYS } from 'app/core/utils/liveness-verdict.util';
import { isNumericStepValue } from 'app/modules/smart-access/projects/setup/smart-access-setup-draft.util';
import { environment } from 'environments/environment';
import { from } from 'rxjs';
import { catchError, concatMap, finalize } from 'rxjs/operators';
import { of } from 'rxjs';
import { isFaceNoStorage, isFacePurged, pickEnrollmentFaceMedia } from '../app-registration-record.utils';
import { enrollmentSegment, flowEnrollmentClient } from '../enrollment-client.util';
import { SmartEnrollProjectsService } from '../smart-enroll-projects.service';
import type {
    AppRegistrationFunnel,
    AppRegistrationListFilters,
    AppRegistrationRow,
    AppRegistrationStatus,
    AppRegistrationStep,
    EnrollProject,
    EnrollProjectFlow,
    ResolvableAppRegistrationStatus,
} from '../smart-enroll-projects.types';
import {
    buildRecordsCsv,
    buildRecordsCsvFilename,
    triggerBlobDownload,
} from './project-records-export.util';
import {
    computeVerificationChecks,
    extractRiskSignals,
    formatRelativeTimestamp,
    resolveEnrolleeDocumentTag,
    resolveEnrolleeEmail,
    resolveEnrolleeHeadline,
    resolveEnrolleeInitials,
    resolveEnrolleePhone,
    resolveStatusTone,
    summarizeFunnelMetrics,
    type EnrolleeDocumentTag,
    type RiskSignalChip,
    type StatusTone,
    type VerificationChecksSummary,
    type VerificationStageState,
} from './project-records.util';
import { UnopenedProjectService } from 'app/core/projects/unopened-project.service';

type DatePreset = 'all' | 'today' | 'thisWeek' | 'lastWeek' | 'thisMonth' | 'custom';
type RecordsViewMode = 'table' | 'cards';
type RecordsSortField = 'createdAt' | 'status';

const VIEW_MODE_STORAGE_KEY = 'verifik.smartEnroll.records.viewMode';
const LIVE_REFRESH_INTERVAL_MS = 30_000;

/** Status tabs ordered by operational priority for KYC review teams. */
const STATUS_TABS: Array<AppRegistrationStatus | 'all'> = [
    'all',
    'COMPLETED',
    'NEEDS_MANUAL_VERIFICATION',
    'FAILED',
    'ONGOING',
    'STARTED',
    'COMPLETED_WITHOUT_KYC',
    'EXPIRED',
];

/** In flow order, so the dropdown reads as the journey the enrollee takes. */
const STEP_OPTIONS: Array<AppRegistrationStep | 'all'> = [
    'all',
    '1',
    'instructions',
    'signUpForm',
    'basicInformation',
    'document',
    'liveness',
    'form',
    'end',
    'skipKYC',
];

const DATE_PRESETS: DatePreset[] = ['all', 'today', 'thisWeek', 'lastWeek', 'thisMonth', 'custom'];

const RING_RADIUS = 38;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export interface EnrichedRecordRow {
    row: AppRegistrationRow;
    headline: { primary: string; secondary: string | null; hasExplicitName: boolean };
    initials: string;
    email: string | null;
    phone: string | null;
    docTag: EnrolleeDocumentTag | null;
    checks: VerificationChecksSummary;
    signals: RiskSignalChip[];
    tone: StatusTone;
    avatarSrc: SafeUrl | null;
    noStorage: boolean;
    purged: boolean;
    relativeCreated: string;
    exactCreated: string;
    shortId: string;
    canInlineReview: boolean;
}

export interface ReviewDialogState {
    item: EnrichedRecordRow;
    targetStatus: ResolvableAppRegistrationStatus;
}

@Component({
    selector: 'project-records',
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
    templateUrl: './project-records.component.html',
    styleUrl: './project-records.component.scss',
})
export class ProjectRecordsComponent implements OnInit, OnDestroy {
    readonly livenessVerdictKeys = LIVENESS_VERDICT_KEYS;

    @ViewChild('reviewDialog') private _reviewDialogRef?: ElementRef<HTMLDialogElement>;
    @ViewChild('searchField') private _searchFieldRef?: ElementRef<HTMLInputElement>;

    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _unopened = inject(UnopenedProjectService);
    private _projectsService = inject(SmartEnrollProjectsService);
    private _perm = inject(StaffPermissionService);
    private _sanitizer = inject(DomSanitizer);
    private _transloco = inject(TranslocoService);
    private _searchDebounce: ReturnType<typeof setTimeout> | null = null;
    private _copyResetTimer: ReturnType<typeof setTimeout> | null = null;
    private _toastTimer: ReturnType<typeof setTimeout> | null = null;
    private _liveTimer: ReturnType<typeof setInterval> | null = null;
    private _dialogBackdropPressedOutside = false;

    readonly statusTabs = STATUS_TABS;
    readonly stepOptions = STEP_OPTIONS;
    readonly datePresets = DATE_PRESETS;
    readonly pageSizeOptions = [10, 25, 50];
    readonly skeletonRows = [0, 1, 2, 3, 4, 5];
    readonly ringRadius = RING_RADIUS;
    readonly ringCircumference = RING_CIRCUMFERENCE;

    rows = signal<AppRegistrationRow[]>([]);
    loading = signal(true);
    refreshing = signal(false);
    errorKey = signal<string | null>(null);
    projectId = '';
    project = signal<EnrollProject | null>(null);
    projectName = signal<string | null>(null);
    funnel = signal<AppRegistrationFunnel | null>(null);
    total = signal(0);
    pageSize = signal(10);
    pageIndex = signal(0);

    viewMode = signal<RecordsViewMode>(this._readStoredViewMode());
    selectedRecordId = signal<string | null>(null);
    selectedIds = signal<Set<string>>(new Set());
    copiedId = signal(false);
    copiedLiveLink = signal(false);
    liveRefresh = signal(false);
    liveAnnouncement = signal('');
    toastMessage = signal<{ text: string; tone: 'success' | 'info' | 'error' } | null>(null);

    // Quick-action busy states
    exportingCsv = signal(false);
    downloadingPdfId = signal<string | null>(null);
    resendingLinkId = signal<string | null>(null);
    bulkResending = signal(false);

    // Native <dialog> compliance triage state
    reviewModal = signal<ReviewDialogState | null>(null);
    reviewNote = signal('');
    reviewSubmitting = signal(false);
    reviewError = signal<string | null>(null);

    // Filters (URL-synced)
    searchInput = signal('');
    statusFilter = signal<AppRegistrationStatus | 'all'>('all');
    stepFilter = signal<AppRegistrationStep | 'all'>('all');
    datePreset = signal<DatePreset>('all');
    flaggedOnly = signal(false);
    humanIdOnly = signal(false);
    rangeStart = new FormControl<DateTime | null>(null);
    rangeEnd = new FormControl<DateTime | null>(null);
    sortField = signal<RecordsSortField>('createdAt');
    sortDirection = signal<'asc' | 'desc'>('desc');

    // Permissions
    canApprove = computed(() => this._perm.can('smartEnrollRecords', 'approve'));
    canExport = computed(() => this._perm.can('smartEnrollRecords', 'export'));
    canUpdate = computed(() => this._perm.can('smartEnrollRecords', 'update'));

    activeFilterCount = computed(() => {
        let count = 0;
        if (this.searchInput().trim()) count += 1;
        if (this.statusFilter() !== 'all') count += 1;
        if (this.stepFilter() !== 'all') count += 1;
        if (this.datePreset() !== 'all') count += 1;
        if (this.flaggedOnly()) count += 1;
        if (this.humanIdOnly()) count += 1;
        return count;
    });

    funnelMetrics = computed(() => summarizeFunnelMetrics(this.funnel(), this.total()));

    ringDashOffset = computed(() => {
        const pct = Math.max(0, Math.min(100, this.funnelMetrics().completionRatePercent));
        return RING_CIRCUMFERENCE * (1 - pct / 100);
    });

    liveEnrollmentUrl = computed<string | null>(() => {
        const p = this.project();
        if (!p?._id) return null;
        const base = (environment.kycBaseUrl ?? '').replace(/\/+$/, '');
        if (!base) return null;
        return `${base}/${enrollmentSegment(flowEnrollmentClient(this._currentProjectFlow(p)))}/${p._id}`;
    });

    enrichedRows = computed<EnrichedRecordRow[]>(() => {
        const retention = this.project()?.dataRetention;
        const allowReview = this.canApprove();
        return this.rows().map((row) => {
            const checks = computeVerificationChecks(row, retention);
            const signals = extractRiskSignals(row, checks);
            const statusUpper = (row.status ?? '').toUpperCase();
            return {
                row,
                headline: resolveEnrolleeHeadline(row),
                initials: resolveEnrolleeInitials(row),
                email: resolveEnrolleeEmail(row),
                phone: resolveEnrolleePhone(row),
                docTag: resolveEnrolleeDocumentTag(row),
                checks,
                signals,
                tone: resolveStatusTone(row.status),
                avatarSrc: this._resolveAvatarSrc(row),
                noStorage: isFaceNoStorage(row, retention),
                purged: isFacePurged(row),
                relativeCreated: formatRelativeTimestamp(row.createdAt),
                exactCreated: this.formatDate(row.createdAt),
                shortId: row._id ? `#${row._id.slice(-6).toUpperCase()}` : '—',
                canInlineReview: allowReview && statusUpper !== 'COMPLETED',
            };
        });
    });

    selectedEnriched = computed<EnrichedRecordRow | null>(() => {
        const list = this.enrichedRows();
        if (!list.length) return null;
        const id = this.selectedRecordId();
        return list.find((item) => item.row._id === id) ?? list[0];
    });

    allOnPageSelected = computed(() => {
        const list = this.enrichedRows();
        if (!list.length) return false;
        const set = this.selectedIds();
        return list.every((item) => set.has(item.row._id));
    });

    someOnPageSelected = computed(() => {
        const list = this.enrichedRows();
        const set = this.selectedIds();
        return list.some((item) => set.has(item.row._id)) && !this.allOnPageSelected();
    });

    selectedRowsForBulk = computed(() => {
        const set = this.selectedIds();
        return this.enrichedRows().filter((item) => set.has(item.row._id));
    });

    selectedResendableCount = computed(
        () =>
            this.selectedRowsForBulk().filter(
                (item) => Boolean(item.email) && (item.row.status ?? '').toUpperCase() !== 'COMPLETED'
            ).length
    );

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
        this.projectId = this._route.snapshot.paramMap.get('projectId') ?? '';
        if (!this.projectId) {
            this._router.navigate(['/smart-enroll/projects']);
            return;
        }

        this._hydrateFiltersFromQueryParams();
        this._loadProjectName();
        this._loadFunnel();
        this.fetchRecords();
    }

    ngOnDestroy(): void {
        if (this._searchDebounce) clearTimeout(this._searchDebounce);
        if (this._copyResetTimer) clearTimeout(this._copyResetTimer);
        if (this._toastTimer) clearTimeout(this._toastTimer);
        if (this._liveTimer) clearInterval(this._liveTimer);
    }

    @HostListener('window:keydown', ['$event'])
    onWindowKeydown(event: KeyboardEvent): void {
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        const dialogEl = this._reviewDialogRef?.nativeElement;
        if (dialogEl?.open) return;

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
            this._searchFieldRef?.nativeElement?.focus();
            return;
        }

        const list = this.enrichedRows();
        if (!list.length) return;

        if (event.key === 'j' || event.key === 'ArrowDown') {
            event.preventDefault();
            this._stepSelectedRecord(1);
        } else if (event.key === 'k' || event.key === 'ArrowUp') {
            event.preventDefault();
            this._stepSelectedRecord(-1);
        } else if (event.key === 'Enter' && target?.tagName !== 'BUTTON' && target?.tagName !== 'A') {
            const current = this.selectedEnriched();
            if (current) {
                event.preventDefault();
                this.openRecord(current.row);
            }
        }
    }

    setViewMode(mode: RecordsViewMode): void {
        this.viewMode.set(mode);
        try {
            localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
        } catch {
            // Ignore storage unavailability in private browsing modes.
        }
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
                if (this._reviewDialogRef?.nativeElement?.open) return;
                this.refreshNow(true);
            }, LIVE_REFRESH_INTERVAL_MS);
            this._showToast(this._transloco.translate('smartEnrollProjects.records.liveEnabledToast'), 'success');
        } else {
            this._showToast(this._transloco.translate('smartEnrollProjects.records.livePausedToast'), 'info');
        }
    }

    refreshNow(silent = false): void {
        if (!silent) {
            this.refreshing.set(true);
        }
        this._loadFunnel();
        this.fetchRecords(false, true);
    }

    onSearchModelChange(value: string): void {
        this.searchInput.set(value);
        if (this._searchDebounce) clearTimeout(this._searchDebounce);
        this._searchDebounce = setTimeout(() => {
            this._searchDebounce = null;
            this.pageIndex.set(0);
            this._syncQueryParams();
            this.fetchRecords();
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
        this.fetchRecords();
    }

    onStatusChange(value: AppRegistrationStatus | 'all'): void {
        if (this.statusFilter() === value) return;
        this.statusFilter.set(value);
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.fetchRecords(true);
    }

    onKpiTileClick(status: AppRegistrationStatus | 'all'): void {
        const next = this.statusFilter() === status && status !== 'all' ? 'all' : status;
        this.onStatusChange(next);
    }

    toggleFlaggedOnly(): void {
        this.flaggedOnly.set(!this.flaggedOnly());
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.fetchRecords(true);
    }

    toggleHumanIdOnly(): void {
        this.humanIdOnly.set(!this.humanIdOnly());
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.fetchRecords(true);
    }

    onStepChange(value: AppRegistrationStep | 'all'): void {
        this.stepFilter.set(value);
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.fetchRecords(true);
    }

    onDatePresetChange(value: DatePreset): void {
        this.datePreset.set(value);
        if (value !== 'custom') {
            this.rangeStart.setValue(null, { emitEvent: false });
            this.rangeEnd.setValue(null, { emitEvent: false });
        }
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.fetchRecords(true);
    }

    onCustomRangeChange(): void {
        if (!this.rangeStart.value && !this.rangeEnd.value) return;
        this.datePreset.set('custom');
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.fetchRecords(true);
    }

    toggleSort(field: RecordsSortField): void {
        if (this.sortField() === field) {
            this.sortDirection.set(this.sortDirection() === 'asc' ? 'desc' : 'asc');
        } else {
            this.sortField.set(field);
            this.sortDirection.set(field === 'createdAt' ? 'desc' : 'asc');
        }
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.fetchRecords(true);
    }

    ariaSortFor(field: RecordsSortField): 'ascending' | 'descending' | 'none' {
        if (this.sortField() !== field) return 'none';
        return this.sortDirection() === 'asc' ? 'ascending' : 'descending';
    }

    onRowClick(item: EnrichedRecordRow, event?: MouseEvent): void {
        const target = event?.target as HTMLElement | null;
        if (target?.closest('a, button, input, label')) {
            return;
        }
        if (typeof window !== 'undefined' && window.innerWidth < 1280) {
            this.openRecord(item.row);
            return;
        }
        this.selectedRecordId.set(item.row._id);
    }

    onRowDoubleClick(item: EnrichedRecordRow): void {
        this.openRecord(item.row);
    }

    openRecord(row: AppRegistrationRow): void {
        this._router.navigate(['/smart-enroll/projects', this.projectId, 'records', row._id]);
    }

    // --- Multi-Select Bulk Selection ---
    toggleSelectAllOnPage(): void {
        const list = this.enrichedRows();
        const next = new Set(this.selectedIds());
        if (this.allOnPageSelected()) {
            for (const item of list) next.delete(item.row._id);
        } else {
            for (const item of list) next.add(item.row._id);
        }
        this.selectedIds.set(next);
    }

    toggleRowSelection(id: string, event?: Event): void {
        event?.stopPropagation();
        const next = new Set(this.selectedIds());
        if (next.has(id)) {
            next.delete(id);
        } else {
            next.add(id);
        }
        this.selectedIds.set(next);
    }

    isRowChecked(id: string): boolean {
        return this.selectedIds().has(id);
    }

    clearSelection(): void {
        this.selectedIds.set(new Set());
    }

    // --- Share Live Enrollment Link ---
    copyLiveUrl(): void {
        const url = this.liveEnrollmentUrl();
        if (!url || typeof navigator === 'undefined' || !navigator.clipboard) return;
        void navigator.clipboard.writeText(url).then(() => {
            this.copiedLiveLink.set(true);
            this._showToast(this._transloco.translate('smartEnrollProjects.records.liveLinkCopied'), 'success');
            setTimeout(() => this.copiedLiveLink.set(false), 1800);
        });
    }

    openLiveUrl(): void {
        const url = this.liveEnrollmentUrl();
        if (!url || typeof window === 'undefined') return;
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    copyRecordId(id: string): void {
        if (!id || typeof navigator === 'undefined' || !navigator.clipboard) return;
        void navigator.clipboard.writeText(id).then(() => {
            this.copiedId.set(true);
            this._announce(this._transloco.translate('smartEnrollProjects.records.idCopied'));
            if (this._copyResetTimer) clearTimeout(this._copyResetTimer);
            this._copyResetTimer = setTimeout(() => {
                this.copiedId.set(false);
            }, 1800);
        });
    }

    // --- Exports (Instant Filtered CSV + Selected CSV + 1-Click PDF) ---
    exportFilteredCsv(): void {
        if (this.exportingCsv() || !this.canExport()) return;
        this.exportingCsv.set(true);
        const filters = this._buildCurrentFilters();

        this._projectsService
            .listAppRegistrations(this.projectId, 1, 500, filters)
            .pipe(finalize(() => this.exportingCsv.set(false)))
            .subscribe({
                next: (res) => {
                    const list = res.data ?? [];
                    if (!list.length) {
                        this._showToast(this._transloco.translate('smartEnrollProjects.recordsEmpty'), 'info');
                        return;
                    }
                    const csv = buildRecordsCsv(list, this.project()?.dataRetention);
                    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                    triggerBlobDownload(blob, buildRecordsCsvFilename(this.projectName()));
                    this._showToast(
                        this._transloco.translate('smartEnrollProjects.records.csvExported', { count: list.length }),
                        'success'
                    );
                },
                error: () => {
                    this._showToast(this._transloco.translate('smartEnrollProjects.records.exportError'), 'error');
                },
            });
    }

    exportSelectedCsv(): void {
        const selected = this.selectedRowsForBulk().map((i) => i.row);
        if (!selected.length) return;
        const csv = buildRecordsCsv(selected, this.project()?.dataRetention);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        triggerBlobDownload(blob, buildRecordsCsvFilename(this.projectName()));
        this._showToast(
            this._transloco.translate('smartEnrollProjects.records.csvExported', { count: selected.length }),
            'success'
        );
    }

    downloadCompliancePdf(item: EnrichedRecordRow): void {
        if (this.downloadingPdfId() || !this.canExport()) return;
        this.downloadingPdfId.set(item.row._id);
        const lang = this._transloco.getActiveLang() || 'en';
        this._projectsService
            .exportAppRegistrationCV(item.row._id, lang, item.headline.primary)
            .pipe(finalize(() => this.downloadingPdfId.set(null)))
            .subscribe({
                next: ({ blob, filename }) => {
                    triggerBlobDownload(blob, filename);
                    this._showToast(this._transloco.translate('smartEnrollProjects.records.pdfDownloaded'), 'success');
                },
                error: () => {
                    this._showToast(this._transloco.translate('smartEnrollProjects.records.exportError'), 'error');
                },
            });
    }

    resendOrCopyLink(item: EnrichedRecordRow, sendEmail: boolean): void {
        if (this.resendingLinkId() || !this.canUpdate()) return;
        this.resendingLinkId.set(item.row._id);
        this._projectsService
            .resendAppRegistrationLink(item.row._id, sendEmail)
            .pipe(finalize(() => this.resendingLinkId.set(null)))
            .subscribe({
                next: (res) => {
                    const link = res?.data?.link;
                    if (!sendEmail && link && typeof navigator !== 'undefined' && navigator.clipboard) {
                        void navigator.clipboard.writeText(link);
                        this._showToast(
                            this._transloco.translate('smartEnrollProjects.records.resumeLinkCopied'),
                            'success'
                        );
                    } else {
                        this._showToast(
                            this._transloco.translate('smartEnrollProjects.records.reminderSent'),
                            'success'
                        );
                    }
                },
                error: () => {
                    this._showToast(this._transloco.translate('smartEnrollProjects.records.actionError'), 'error');
                },
            });
    }

    bulkResendLinks(): void {
        if (this.bulkResending() || !this.canUpdate()) return;
        const targets = this.selectedRowsForBulk().filter(
            (item) => Boolean(item.email) && (item.row.status ?? '').toUpperCase() !== 'COMPLETED'
        );
        if (!targets.length) return;

        this.bulkResending.set(true);
        let sentCount = 0;
        from(targets)
            .pipe(
                concatMap((item) =>
                    this._projectsService.resendAppRegistrationLink(item.row._id, true).pipe(
                        catchError(() => of(null))
                    )
                ),
                finalize(() => {
                    this.bulkResending.set(false);
                    this.clearSelection();
                    this._showToast(
                        this._transloco.translate('smartEnrollProjects.records.bulkRemindersSent', {
                            count: sentCount,
                        }),
                        sentCount > 0 ? 'success' : 'error'
                    );
                })
            )
            .subscribe((res) => {
                if (res?.data?.link) sentCount += 1;
            });
    }

    // --- Native <dialog> Inline Compliance Review (Approve / Decline) ---
    openReviewDialog(item: EnrichedRecordRow, targetStatus: ResolvableAppRegistrationStatus): void {
        if (!this.canApprove()) return;
        this.reviewModal.set({ item, targetStatus });
        this.reviewNote.set('');
        this.reviewError.set(null);
        setTimeout(() => {
            const dialog = this._reviewDialogRef?.nativeElement;
            if (dialog && !dialog.open) {
                dialog.returnValue = '';
                dialog.showModal();
            }
        });
    }

    closeReviewDialog(): void {
        const dialog = this._reviewDialogRef?.nativeElement;
        if (dialog?.open) {
            dialog.close('cancel');
        }
        this.reviewModal.set(null);
        this.reviewError.set(null);
    }

    onReviewDialogClose(): void {
        const dialog = this._reviewDialogRef?.nativeElement;
        if (dialog) dialog.returnValue = '';
        this.reviewModal.set(null);
        this.reviewError.set(null);
    }

    onReviewDialogPointerDown(event: PointerEvent): void {
        if ('closedBy' in HTMLDialogElement.prototype) return;
        this._dialogBackdropPressedOutside = this._isPointerOutsideDialog(event);
    }

    onReviewDialogPointerUp(event: PointerEvent): void {
        if ('closedBy' in HTMLDialogElement.prototype) return;
        if (this._dialogBackdropPressedOutside && this._isPointerOutsideDialog(event)) {
            this.closeReviewDialog();
        }
        this._dialogBackdropPressedOutside = false;
    }

    submitReviewDecision(): void {
        const modal = this.reviewModal();
        if (!modal || this.reviewSubmitting()) return;

        this.reviewSubmitting.set(true);
        this.reviewError.set(null);
        const note = this.reviewNote().trim() || undefined;

        this._projectsService
            .overrideAppRegistrationStatus(modal.item.row._id, modal.targetStatus, note)
            .pipe(finalize(() => this.reviewSubmitting.set(false)))
            .subscribe({
                next: (res) => {
                    const updatedStatus = res?.data?.status ?? modal.targetStatus;
                    this.rows.update((list) =>
                        list.map((r) =>
                            r._id === modal.item.row._id
                                ? { ...r, status: updatedStatus, notes: note ? note : r.notes }
                                : r
                        )
                    );
                    this._loadFunnel();
                    this.closeReviewDialog();
                    const toastKey =
                        modal.targetStatus === 'COMPLETED'
                            ? 'smartEnrollProjects.records.reviewApprovedToast'
                            : 'smartEnrollProjects.records.reviewDeclinedToast';
                    this._showToast(this._transloco.translate(toastKey), 'success');
                },
                error: () => {
                    this.reviewError.set(this._transloco.translate('smartEnrollProjects.records.actionError'));
                },
            });
    }

    onPageSizeChange(size: number): void {
        if (!size || size === this.pageSize()) return;
        this.pageSize.set(size);
        this.pageIndex.set(0);
        this.fetchRecords();
    }

    prevPage(): void {
        if (this.pageIndex() <= 0) return;
        this.pageIndex.set(this.pageIndex() - 1);
        this.fetchRecords();
    }

    nextPage(): void {
        if (this.pageIndex() + 1 >= this.totalPages()) return;
        this.pageIndex.set(this.pageIndex() + 1);
        this.fetchRecords();
    }

    clearFilters(): void {
        this.searchInput.set('');
        this.statusFilter.set('all');
        this.stepFilter.set('all');
        this.datePreset.set('all');
        this.flaggedOnly.set(false);
        this.humanIdOnly.set(false);
        this.rangeStart.setValue(null, { emitEvent: false });
        this.rangeEnd.setValue(null, { emitEvent: false });
        this.sortField.set('createdAt');
        this.sortDirection.set('desc');
        this.pageIndex.set(0);
        this._syncQueryParams();
        this.fetchRecords(true);
    }

    goToProject(): void {
        this._router.navigate(['/smart-enroll/projects', this.projectId]);
    }

    goToList(): void {
        this._router.navigate(['/smart-enroll/projects']);
    }

    tabCount(status: AppRegistrationStatus | 'all'): number | null {
        const f = this.funnel();
        if (!f) return null;
        if (status === 'all') return this.funnelMetrics().total;
        return this.funnelMetrics().statusCounts[status] ?? 0;
    }

    formatDate(date?: string): string {
        if (!date) return '—';
        return DateTime.fromISO(date).toFormat('MMM dd, yyyy HH:mm');
    }

    statusLabelKey(status?: string): string {
        if (!status) return '';
        return STATUS_TABS.includes(status as AppRegistrationStatus)
            ? `smartEnrollProjects.status.${status}`
            : '';
    }

    isNumericStep(step?: string): boolean {
        return isNumericStepValue(step);
    }

    stepLabelKey(step?: string): string {
        if (!step) return 'smartEnrollProjects.step.1';
        return step === 'adminOverride' || STEP_OPTIONS.includes(step as AppRegistrationStep)
            ? `smartEnrollProjects.step.${step}`
            : '';
    }

    stageSegmentClass(state: VerificationStageState): string {
        switch (state) {
            case 'passed':
                return 'bg-zinc-800 dark:bg-zinc-200';
            case 'review':
            case 'skipped':
                return 'bg-zinc-400 dark:bg-zinc-500';
            case 'failed':
                return 'bg-rose-500 dark:bg-rose-400';
            case 'pending':
            default:
                return 'bg-zinc-200/90 dark:bg-zinc-800';
        }
    }

    stageBadgeClass(state: VerificationStageState): string {
        switch (state) {
            case 'passed':
            case 'skipped':
                return 'text-zinc-600 dark:text-zinc-300';
            case 'review':
                return 'font-semibold text-zinc-900 dark:text-zinc-100';
            case 'failed':
                return 'font-semibold text-rose-600 dark:text-rose-400';
            case 'pending':
            default:
                return 'text-zinc-400 dark:text-zinc-500';
        }
    }

    stageTooltip(checks: VerificationChecksSummary): string {
        const parts: string[] = [`${checks.progressPercent}%`];
        if (checks.liveness) {
            const verdict = this._transloco.translate(LIVENESS_VERDICT_KEYS[checks.liveness]);
            parts.push(`${this._transloco.translate('smartEnrollProjects.records.livenessLabel')}: ${verdict}`);
        }
        if (checks.comparePercent !== null) {
            parts.push(
                `${this._transloco.translate('smartEnrollProjects.records.faceMatchLabel')}: ${checks.comparePercent}%`
            );
        }
        return parts.join(' · ');
    }

    private _stepSelectedRecord(delta: 1 | -1): void {
        const list = this.enrichedRows();
        if (!list.length) return;
        const currentId = this.selectedEnriched()?.row._id;
        const currentIdx = list.findIndex((item) => item.row._id === currentId);
        const nextIdx =
            currentIdx < 0
                ? 0
                : Math.max(0, Math.min(list.length - 1, currentIdx + delta));
        this.selectedRecordId.set(list[nextIdx].row._id);
    }

    private _isPointerOutsideDialog(event: PointerEvent): boolean {
        const dialog = this._reviewDialogRef?.nativeElement;
        if (!dialog) return false;
        const r = dialog.getBoundingClientRect();
        return (
            event.clientX < r.left ||
            event.clientX > r.right ||
            event.clientY < r.top ||
            event.clientY > r.bottom
        );
    }

    private _hydrateFiltersFromQueryParams(): void {
        const qp = this._route.snapshot.queryParamMap;
        const step = qp.get('step');
        if (step && STEP_OPTIONS.includes(step as AppRegistrationStep)) {
            this.stepFilter.set(step as AppRegistrationStep);
        }
        const status = qp.get('status');
        if (status && STATUS_TABS.includes(status as AppRegistrationStatus)) {
            this.statusFilter.set(status as AppRegistrationStatus);
        }
        const search = qp.get('search');
        if (search) this.searchInput.set(search);

        const datePreset = qp.get('datePreset');
        if (datePreset && DATE_PRESETS.includes(datePreset as DatePreset) && datePreset !== 'custom') {
            this.datePreset.set(datePreset as DatePreset);
        }
        if (qp.get('flagged') === 'true') this.flaggedOnly.set(true);
        if (qp.get('humanId') === 'true') this.humanIdOnly.set(true);

        const sort = qp.get('sort');
        if (sort === 'createdAt' || sort === '-createdAt' || sort === 'status' || sort === '-status') {
            this.sortDirection.set(sort.startsWith('-') ? 'desc' : 'asc');
            this.sortField.set(sort.replace(/^-/, '') as RecordsSortField);
        }
    }

    private _syncQueryParams(): void {
        const sortParam = this.sortDirection() === 'asc' ? this.sortField() : `-${this.sortField()}`;
        const queryParams: Record<string, string | null> = {
            status: this.statusFilter() !== 'all' ? this.statusFilter() : null,
            step: this.stepFilter() !== 'all' ? this.stepFilter() : null,
            search: this.searchInput().trim() || null,
            datePreset: this.datePreset() !== 'all' && this.datePreset() !== 'custom' ? this.datePreset() : null,
            flagged: this.flaggedOnly() ? 'true' : null,
            humanId: this.humanIdOnly() ? 'true' : null,
            sort: sortParam !== '-createdAt' ? sortParam : null,
        };
        void this._router.navigate([], {
            relativeTo: this._route,
            queryParams,
            queryParamsHandling: 'merge',
            replaceUrl: true,
        });
    }

    private _currentProjectFlow(project: EnrollProject): EnrollProjectFlow | null {
        const flows = project.projectFlows ?? [];
        if (!flows.length) return null;
        return flows.find((f) => f.status === 'active') ?? flows[0] ?? null;
    }

    private _announce(text: string): void {
        this.liveAnnouncement.set('');
        setTimeout(() => this.liveAnnouncement.set(text), 20);
    }

    private _showToast(text: string, tone: 'success' | 'info' | 'error' = 'info'): void {
        this.toastMessage.set({ text, tone });
        this._announce(text);
        if (this._toastTimer) clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => {
            this.toastMessage.set(null);
        }, 3200);
    }

    private _readStoredViewMode(): RecordsViewMode {
        try {
            const raw = localStorage.getItem(VIEW_MODE_STORAGE_KEY);
            if (raw === 'cards' || raw === 'table') return raw;
        } catch {
            // Ignore storage errors.
        }
        return 'table';
    }

    private _resolveAvatarSrc(row: AppRegistrationRow): SafeUrl | null {
        const f = pickEnrollmentFaceMedia(row);
        if (!f) return null;
        if (f.base64) {
            const cleaned = String(f.base64 || '').replace(/^data:.*;base64,/, '').trim();
            const candidate = `data:image/jpeg;base64,${cleaned}`;
            if (cleaned && isSafeRasterImageDataUrl(candidate)) {
                return this._sanitizer.bypassSecurityTrustUrl(candidate);
            }
            return null;
        }
        if (f.url && isSafeRasterImageDataUrl(f.url)) {
            return this._sanitizer.bypassSecurityTrustUrl(f.url.trim());
        }
        return null;
    }

    private _loadProjectName(): void {
        this._projectsService.getProject(this.projectId).subscribe({
            next: (p) => {
                if (!p) this._unopened.leave('/smart-enroll/projects');
                this.project.set(p);
                this.projectName.set(p?.name ?? null);
            },
            error: () => {
                this.project.set(null);
                this.projectName.set(null);
            },
        });
    }

    private _loadFunnel(): void {
        this._projectsService.getProjectFunnel(this.projectId).subscribe({
            next: (f) => this.funnel.set(f),
            error: () => this.funnel.set(null),
        });
    }

    private _buildCurrentFilters(): AppRegistrationListFilters {
        const sortKey = this.sortField();
        const sortParam = this.sortDirection() === 'asc' ? sortKey : `-${sortKey}`;
        return {
            search: this.searchInput().trim() || undefined,
            status: this.statusFilter(),
            currentStep: this.stepFilter(),
            sort: sortParam,
            flaggedOnly: this.flaggedOnly() || undefined,
            humanIdOnly: this.humanIdOnly() || undefined,
            ...this._resolveDateRange(),
        };
    }

    private fetchRecords(announce = false, silent = false): void {
        if (!silent) {
            this.loading.set(true);
        }
        this.errorKey.set(null);

        const filters = this._buildCurrentFilters();

        this._projectsService
            .listAppRegistrations(this.projectId, this.pageIndex() + 1, this.pageSize(), filters)
            .subscribe({
                next: (res) => {
                    const list = res.data ?? [];
                    this.rows.set(list);
                    this.total.set(res.total ?? list.length);
                    if (list.length > 0) {
                        const currentSelected = this.selectedRecordId();
                        if (!currentSelected || !list.some((r) => r._id === currentSelected)) {
                            this.selectedRecordId.set(list[0]._id);
                        }
                    } else {
                        this.selectedRecordId.set(null);
                    }
                    this.loading.set(false);
                    this.refreshing.set(false);
                    if (announce) {
                        this._announce(
                            this._transloco.translate('smartEnrollProjects.records.liveResultsCount', {
                                count: res.total ?? list.length,
                            })
                        );
                    }
                },
                error: () => {
                    this.errorKey.set('smartEnrollProjects.recordsLoadError');
                    this.loading.set(false);
                    this.refreshing.set(false);
                },
            });
    }

    private _resolveDateRange(): { createdFrom?: string; createdTo?: string } {
        const preset = this.datePreset();
        if (preset === 'all') return {};

        const now = DateTime.local();
        let fromDt: DateTime | null = null;
        let toDt: DateTime | null = null;

        switch (preset) {
            case 'today':
                fromDt = now.startOf('day');
                toDt = now.endOf('day');
                break;
            case 'thisWeek':
                fromDt = now.startOf('week');
                toDt = now.endOf('week');
                break;
            case 'lastWeek': {
                const lastWeek = now.minus({ weeks: 1 });
                fromDt = lastWeek.startOf('week');
                toDt = lastWeek.endOf('week');
                break;
            }
            case 'thisMonth':
                fromDt = now.startOf('month');
                toDt = now.endOf('month');
                break;
            case 'custom': {
                const start = this.rangeStart.value;
                const end = this.rangeEnd.value;
                if (start) fromDt = start.startOf('day');
                if (end) toDt = end.endOf('day');
                break;
            }
        }

        const range: { createdFrom?: string; createdTo?: string } = {};
        if (fromDt?.isValid) range.createdFrom = fromDt.toUTC().toISO() ?? undefined;
        if (toDt?.isValid) range.createdTo = toDt.toUTC().toISO() ?? undefined;
        return range;
    }
}
