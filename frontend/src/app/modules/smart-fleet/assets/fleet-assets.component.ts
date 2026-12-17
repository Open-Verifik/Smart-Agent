import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    DestroyRef,
    effect,
    inject,
    OnInit,
    signal,
    ViewChild,
    ViewEncapsulation,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FuseConfirmationService } from '@fuse/services/confirmation';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { HasStaffPermissionDirective } from 'app/core/permissions';
import { AuthRequiredGateService } from 'app/core/services/auth-required-gate.service';
import { endpointsNotInAccountCodes } from 'app/modules/smart-batch/account-endpoint-access.util';
import { BatchBrowserRunnerService } from 'app/modules/smart-batch/batch-browser-runner.service';
import { ReportBuilderPreviewDataService } from 'app/modules/smart-batch/report-builder-preview-data.service';
import {
    BatchConfiguration,
    BatchStep,
    SmartBatch,
    SmartBatchService,
} from 'app/modules/smart-batch/smart-batch.service';
import { SmartReportService, SmartReportTemplate } from 'app/modules/smart-batch/smart-report.service';
import {
    FleetCountryChoice,
    getFleetCountryFlag,
    mergeFleetCountries,
} from '../fleet-country.util';
import { FleetNavComponent } from '../fleet-nav.component';
import {
    FleetAsset,
    FleetAvailableCheck,
    FleetCoverageFilter,
    FleetIdentifierFilter,
    FleetSnapshot,
    savedReportsOf,
    SmartFleetService,
} from '../smart-fleet.service';
import { FleetAssetDrawerComponent, FleetAssetSavedEvent } from './fleet-asset-drawer.component';
import { FleetImportEntityType } from './fleet-asset-drawer.util';
import { FleetBulkImportDialogComponent } from './fleet-bulk-import-dialog.component';
import { assetCoverages, CoverageChip, coverageChipClasses } from './fleet-coverage.util';
import { FleetGroupsBoardComponent } from './fleet-groups-board.component';
import {
    assetMatchesTemplate,
    ReportInputKind,
    templateAcceptedKinds,
} from './fleet-report-compatibility.util';
import {
    FleetReportPdfPreviewData,
    FleetReportPdfPreviewDialogComponent,
} from './fleet-report-pdf-preview-dialog.component';
import {
    batchConsultTerminalStatus,
    consultDoneCount,
    FleetReportProgressHub,
    fleetReportPercentFromStage,
    isFleetBatchServerManaged,
    nextPendingStepForRow,
    PreparedFleetReport,
    progressPollTerminalStatus,
    stepFeatureLabel,
} from './fleet-report-progress';
import { FleetReportProgressDialogComponent } from './fleet-report-progress-dialog.component';
import { FleetTemplatePreviewDialogComponent } from './fleet-template-preview-dialog.component';
import { FleetVehicleIconComponent } from './fleet-vehicle-icon.component';
import { buildFleetVehicleSample, fleetReportFileName, pdfBlobFromResponse } from './fleet-vehicle-report.util';

type EntityFilter = 'all' | 'vehicle' | 'driver';
type RegistryViewMode = 'table' | 'groups';
type DispatchStatus = 'compliant' | 'expiring' | 'grounded' | 'unchecked';
type RegistrySortMode = 'default' | 'risk' | 'identifier' | 'alerts' | 'checked';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const OK_THRESHOLD_STATUSES: Record<string, string[]> = {
    soat: ['VIGENTE'],
    rtm: ['APROBADA', 'VIGENTE'],
    driver_license: ['ACTIVA', 'VIGENTE'],
};

const RISK_RANK: Record<DispatchStatus, number> = {
    grounded: 0,
    expiring: 1,
    unchecked: 2,
    compliant: 3,
};

@Component({
    selector: 'fleet-assets',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TranslocoModule,
        RouterModule,
        MatButtonModule,
        MatIconModule,
        MatTooltipModule,
        MatDialogModule,
        MatMenuModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
        FleetNavComponent,
        FleetGroupsBoardComponent,
        FleetVehicleIconComponent,
        FleetAssetDrawerComponent,
        FleetBulkImportDialogComponent,
        HasStaffPermissionDirective,
    ],
    templateUrl: './fleet-assets.component.html',
    encapsulation: ViewEncapsulation.None,
    styles: [
        `
            /* Monochrome Entity Tabs (2px obsidian active indicator) */
            .fleet-entity-tablist {
                display: flex;
                flex-wrap: nowrap;
                align-items: center;
                gap: 0.25rem;
                overflow-x: auto;
                overscroll-behavior-x: contain;
                scrollbar-width: none;
            }

            .fleet-entity-tablist::-webkit-scrollbar {
                display: none;
            }

            .fleet-entity-tab {
                position: relative;
                display: inline-flex;
                align-items: center;
                gap: 0.375rem;
                flex: 0 0 auto;
                padding: 0.7rem 0.875rem;
                font-size: 0.8125rem;
                font-weight: 500;
                line-height: 1.25;
                white-space: nowrap;
                color: rgb(113 113 122);
                transition: color 150ms ease;
                cursor: pointer;
            }

            .fleet-entity-tab::after {
                content: '';
                position: absolute;
                inset-inline: 0.5rem;
                inset-block-end: 0;
                block-size: 2px;
                border-radius: 9999px;
                background-color: transparent;
                transition: background-color 150ms ease;
            }

            .fleet-entity-tab:hover {
                color: rgb(24 24 27);
            }

            .fleet-entity-tab:focus-visible {
                outline: 2px solid #18181b;
                outline-offset: -2px;
                border-radius: 0.375rem;
            }

            .fleet-entity-tab[aria-selected='true'] {
                color: rgb(24 24 27);
                font-weight: 600;
            }

            .fleet-entity-tab[aria-selected='true']::after {
                background-color: #18181b;
            }

            .dark .fleet-entity-tab {
                color: rgb(161 161 170);
            }

            .dark .fleet-entity-tab:hover {
                color: rgb(250 250 250);
            }

            .dark .fleet-entity-tab:focus-visible {
                outline-color: #fafafa;
            }

            .dark .fleet-entity-tab[aria-selected='true'] {
                color: rgb(255 255 255);
            }

            .dark .fleet-entity-tab[aria-selected='true']::after {
                background-color: #fafafa;
            }

            /* Progressive Branded Select (appearance: base-select) */
            select.fleet-registry-select {
                appearance: none !important;
                -webkit-appearance: none !important;
                -moz-appearance: none !important;
                background-image: none !important;
            }

            select.fleet-registry-select::-ms-expand {
                display: none;
            }

            @supports (appearance: base-select) {
                select.fleet-registry-select,
                select.fleet-registry-select::picker(select) {
                    appearance: base-select !important;
                }

                select.fleet-registry-select {
                    display: inline-flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 0.45rem;
                    padding-inline-end: 0.7rem !important;
                }

                select.fleet-registry-select::picker-icon {
                    color: rgb(113 113 122);
                    font-size: 0.7rem;
                    margin-inline-start: auto;
                    transition: transform 150ms ease;
                }

                select.fleet-registry-select:open::picker-icon {
                    transform: rotate(180deg);
                }

                select.fleet-registry-select::picker(select) {
                    margin-block-start: 0.375rem;
                    padding: 0.35rem;
                    border-radius: 0.875rem;
                    border: 1px solid rgb(228 228 231);
                    background-color: #ffffff;
                    color: rgb(24 24 27);
                    box-shadow: 0 12px 28px -8px rgb(15 23 42 / 0.16);
                }

                select.fleet-registry-select option {
                    padding: 0.45rem 0.65rem;
                    border-radius: 0.5rem;
                    font-size: 0.8125rem;
                    font-weight: 500;
                    cursor: pointer;
                }

                select.fleet-registry-select option:hover,
                select.fleet-registry-select option:checked {
                    background-color: rgb(244 244 245);
                    color: rgb(24 24 27);
                }

                select.fleet-registry-select option::checkmark {
                    color: #18181b;
                    font-size: 0.75rem;
                }

                .fleet-registry-select-chevron {
                    display: none !important;
                }

                .dark select.fleet-registry-select::picker(select) {
                    border-color: rgb(63 63 70);
                    background-color: rgb(24 24 27);
                    color: rgb(250 250 250);
                    box-shadow: 0 14px 32px -8px rgb(0 0 0 / 0.55);
                }

                .dark select.fleet-registry-select option:hover,
                .dark select.fleet-registry-select option:checked {
                    background-color: rgb(39 39 42);
                    color: rgb(250 250 250);
                }

                .dark select.fleet-registry-select::picker-icon {
                    color: rgb(161 161 170);
                }
            }

            /* Container-Query Responsive Semantic Table (Modern Web Guidance responsive-table) */
            .fleet-registry-table-wrap {
                container-type: inline-size;
                overflow-x: auto;
                overscroll-behavior-x: contain;
            }

            .fleet-registry-table-wrap:focus-visible {
                outline: 2px solid #18181b;
                outline-offset: -2px;
            }

            .dark .fleet-registry-table-wrap:focus-visible {
                outline-color: #fafafa;
            }

            .fleet-registry-table {
                width: 100%;
                border-collapse: separate;
                border-spacing: 0;
                text-align: left;
            }

            .fleet-registry-table thead th {
                position: sticky;
                inset-block-start: 0;
                z-index: 2;
                padding: 0.65rem 0.75rem;
                font-size: 0.6875rem;
                font-weight: 600;
                letter-spacing: 0.05em;
                text-transform: uppercase;
                white-space: nowrap;
                border-bottom: 1px solid rgb(228 228 231 / 0.9);
                background-color: rgb(250 250 250 / 0.96);
                backdrop-filter: blur(8px);
                color: rgb(113 113 122);
            }

            .fleet-registry-table tbody th,
            .fleet-registry-table tbody td {
                padding: 0.75rem;
                vertical-align: middle;
                border-bottom: 1px solid rgb(244 244 245);
            }

            .fleet-registry-table tbody tr:last-child th,
            .fleet-registry-table tbody tr:last-child td {
                border-bottom: none;
            }

            .dark .fleet-registry-table thead th {
                border-bottom-color: rgb(39 39 42);
                background-color: rgb(24 24 27 / 0.96);
                color: rgb(161 161 170);
            }

            .dark .fleet-registry-table tbody th,
            .dark .fleet-registry-table tbody td {
                border-bottom-color: rgb(39 39 42 / 0.75);
            }

            @container (width < 680px) {
                .fleet-registry-table thead {
                    display: none;
                }

                .fleet-registry-table tbody {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                    padding: 0.75rem;
                }

                .fleet-registry-table tbody tr {
                    display: block;
                    border-radius: 1rem;
                    border: 1px solid rgb(228 228 231);
                    padding: 0.875rem 1rem;
                    background-color: #ffffff;
                }

                .fleet-registry-table tbody th[scope='row'] {
                    display: block;
                    position: static;
                    padding: 0 0 0.65rem 0;
                    border-bottom: 1px dashed rgb(244 244 245);
                    background: transparent;
                }

                .fleet-registry-table tbody td {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 0.75rem;
                    padding: 0.45rem 0;
                    border-bottom: 1px dashed rgb(244 244 245);
                    text-align: right;
                }

                .fleet-registry-table tbody td:last-child {
                    border-bottom: none;
                    padding-bottom: 0;
                    justify-content: flex-end;
                }

                .fleet-registry-table tbody td:last-child::before {
                    display: none;
                }

                .fleet-registry-table tbody td::before {
                    content: attr(data-label);
                    font-size: 0.6875rem;
                    font-weight: 600;
                    letter-spacing: 0.04em;
                    text-transform: uppercase;
                    color: rgb(113 113 122);
                    text-align: left;
                    flex-shrink: 0;
                }

                .dark .fleet-registry-table tbody tr {
                    border-color: rgb(39 39 42);
                    background-color: rgb(24 24 27 / 0.9);
                }

                .dark .fleet-registry-table tbody th[scope='row'],
                .dark .fleet-registry-table tbody td {
                    border-bottom-color: rgb(39 39 42 / 0.8);
                }

                .dark .fleet-registry-table tbody td::before {
                    color: rgb(161 161 170);
                }
            }

            /* Clean Monochrome Report Template Menu (Zero yellow/mint zebra striping) */
            .fleet-report-menu.mat-mdc-menu-panel {
                max-width: 22rem;
                overflow: hidden;
                border-radius: 0.875rem;
                border: 1px solid rgb(228 228 231);
                background: #ffffff;
                box-shadow: 0 16px 36px -10px rgb(9 9 11 / 0.16);
            }

            .fleet-report-menu .mat-mdc-menu-content {
                padding: 0;
            }

            .fleet-report-menu-title {
                padding: 11px 14px;
                font-size: 12px;
                font-weight: 600;
                line-height: 1.35;
                white-space: normal;
                background: #fafafa;
                border-bottom: 1px solid rgb(228 228 231);
                color: rgb(24 24 27);
            }

            .fleet-report-menu-list {
                max-height: 16rem;
                overflow-y: auto;
                padding: 4px 0;
                background: #ffffff;
            }

            .fleet-report-menu-group {
                border-bottom: 1px solid rgb(244 244 245);
            }

            .fleet-report-menu-group:last-child {
                border-bottom: 0;
            }

            .fleet-report-menu-section {
                padding: 8px 14px 4px;
                font-size: 10px;
                font-weight: 600;
                letter-spacing: 0.06em;
                text-transform: uppercase;
                color: rgb(113 113 122);
                background: transparent;
            }

            .fleet-report-menu-row {
                display: flex;
                align-items: center;
                gap: 2px;
                padding: 0 6px 0 8px;
                color: rgb(39 39 42);
                transition: background-color 120ms ease;
            }

            .fleet-report-menu-row:hover {
                background: rgb(244 244 245);
            }

            .fleet-report-menu-name {
                min-width: 0;
                flex: 1;
                overflow: hidden;
                border: 0;
                background: transparent;
                padding: 8px 6px;
                text-align: left;
                font-size: 13px;
                font-weight: 500;
                text-overflow: ellipsis;
                white-space: nowrap;
                color: inherit;
                cursor: pointer;
            }

            .fleet-report-menu-icon {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 30px;
                height: 30px;
                border: 0;
                border-radius: 8px;
                background: transparent;
                color: rgb(113 113 122);
                cursor: pointer;
                transition: background-color 120ms ease, color 120ms ease;
            }

            .fleet-report-menu-icon:hover {
                background: rgb(228 228 231 / 0.7);
                color: rgb(24 24 27);
            }

            .fleet-report-menu-footer.mat-mdc-menu-item {
                background: #fafafa;
                border-top: 1px solid rgb(228 228 231);
                color: rgb(24 24 27);
                font-size: 13px;
                font-weight: 600;
            }

            .fleet-report-menu-footer.mat-mdc-menu-item:hover {
                background: rgb(244 244 245);
            }

            .dark .fleet-report-menu.mat-mdc-menu-panel {
                border-color: rgb(39 39 42);
                background: rgb(24 24 27);
                box-shadow: 0 18px 40px -10px rgb(0 0 0 / 0.55);
            }

            .dark .fleet-report-menu-title,
            .dark .fleet-report-menu-footer.mat-mdc-menu-item {
                background: rgb(9 9 11);
                border-color: rgb(39 39 42);
                color: rgb(250 250 250);
            }

            .dark .fleet-report-menu-footer.mat-mdc-menu-item:hover {
                background: rgb(39 39 42);
            }

            .dark .fleet-report-menu-list {
                background: rgb(24 24 27);
            }

            .dark .fleet-report-menu-group {
                border-bottom-color: rgb(39 39 42);
            }

            .dark .fleet-report-menu-section {
                color: rgb(161 161 170);
            }

            .dark .fleet-report-menu-row {
                color: rgb(228 228 231);
            }

            .dark .fleet-report-menu-row:hover {
                background: rgb(39 39 42);
            }

            .dark .fleet-report-menu-icon {
                color: rgb(161 161 170);
            }

            .dark .fleet-report-menu-icon:hover {
                background: rgb(63 63 70);
                color: rgb(250 250 250);
            }
        `,
    ],
})
export class FleetAssetsComponent implements OnInit {
    private _fleetService = inject(SmartFleetService);
    private _authGate = inject(AuthRequiredGateService);
    private _transloco = inject(TranslocoService);
    private _snackBar = inject(MatSnackBar);
    private _confirm = inject(FuseConfirmationService);
    private _router = inject(Router);
    private _route = inject(ActivatedRoute);
    private _destroyRef = inject(DestroyRef);
    private _reports = inject(SmartReportService);
    private _batches = inject(SmartBatchService);
    private _browserRunner = inject(BatchBrowserRunnerService);
    private _previewData = inject(ReportBuilderPreviewDataService);
    private _dialog = inject(MatDialog);
    readonly env = inject(AccountEnvironmentService);
    private _reportMenu?: MatMenuTrigger;
    private _lastSandboxRevision = 0;
    private _hadQueryCoverage = false;
    private _hadQueryAlerts = false;

    @ViewChild(FleetGroupsBoardComponent) private _groupsBoard?: FleetGroupsBoardComponent;

    readonly isSandboxMode = this.env.isSandboxModeActive;
    assets = this._fleetService.assets;
    isLoading = this._fleetService.isLoadingAssets;

    private _pagination = this._fleetService.assetsPage;
    page = computed(() => this._pagination().page);
    pages = computed(() => this._pagination().pages);
    total = computed(() => this._pagination().total);
    rangeStart = computed(() => {
        const state = this._pagination();

        return state.total === 0 ? 0 : (state.page - 1) * state.perPage + 1;
    });
    rangeEnd = computed(() => {
        const state = this._pagination();

        return Math.min(state.page * state.perPage, state.total);
    });
    canGoPrevious = computed(() => this.page() > 1 && !this.isLoading());
    canGoNext = computed(() => this.page() < this.pages() && !this.isLoading());

    entityType = signal<EntityFilter>('all');
    viewMode = signal<RegistryViewMode>('table');
    isSeedingDemo = signal(false);

    readonly entityTabs: { id: EntityFilter; labelKey: string }[] = [
        { id: 'all', labelKey: 'smartFleet.drivers.tabAll' },
        { id: 'vehicle', labelKey: 'smartFleet.drivers.tabVehicles' },
        { id: 'driver', labelKey: 'smartFleet.drivers.tabDrivers' },
    ];

    search = signal('');
    filterGroup = signal('');
    filterIdentifier = signal<FleetIdentifierFilter | ''>('');
    filterCoverage = signal<FleetCoverageFilter | ''>('');
    filterActive = signal<'all' | 'active' | 'paused'>('all');
    filterAlerts = signal(false);
    sortMode = signal<RegistrySortMode>('default');
    checkingAssetId = signal<string | null>(null);

    // Shared slide-over drawer state
    drawerOpen = signal(false);
    drawerInitialType = signal<'vehicle' | 'driver'>('vehicle');
    drawerEditingAsset = signal<FleetAsset | null>(null);

    // Dedicated bulk import modal state
    importModalOpen = signal(false);
    importModalEntityType = computed<FleetImportEntityType>(() =>
        this.entityType() === 'driver' ? 'driver' : 'vehicle'
    );

    groupTarget = signal<FleetAsset | null>(null);
    rowMenuTarget = signal<FleetAsset | null>(null);
    reportTarget = signal<FleetAsset | null>(null);
    reportTemplates = signal<SmartReportTemplate[]>([]);
    systemReportTemplates = computed(() =>
        this.reportTemplates().filter((template) => template.type === 'System')
    );
    myReportTemplates = computed(() =>
        this.reportTemplates().filter((template) => template.type !== 'System')
    );
    reportingAssetId = signal<string | null>(null);
    readyReports = signal<Record<string, { reportId: string; templateName?: string; rowIndex?: number }>>({});

    bulkMode = signal(false);
    bulkLoading = signal(false);
    bulkWorking = signal(false);
    bulkTemplateId = signal('');
    bulkAssets = signal<FleetAsset[]>([]);
    bulkSteps = signal<BatchStep[]>([]);
    bulkSelected = signal<Record<string, boolean>>({});
    bulkReady = signal(false);
    bulkProgress = signal<{ stage: 'prepare' | 'consult' | 'pdf' | 'save'; done: number; total: number } | null>(
        null
    );
    bulkProgressPercent = computed(() => {
        const progress = this.bulkProgress();

        if (!progress) return 0;
        if (progress.stage === 'prepare') return 5;
        if (progress.stage === 'pdf') return 92;
        if (progress.stage === 'save') return 97;

        return progress.total ? 5 + Math.round((progress.done / progress.total) * 85) : 5;
    });

    availableChecks = signal<FleetAvailableCheck[]>([]);
    countryOptions = signal<FleetCountryChoice[]>(mergeFleetCountries([]));

    /** Client-side sorted view of the current page. */
    sortedAssets = computed(() => {
        const list = [...this.assets()];
        const mode = this.sortMode();

        if (mode === 'default') return list;

        if (mode === 'risk') {
            return list.sort(
                (a, b) =>
                    RISK_RANK[this.dispatchStatus(a)] - RISK_RANK[this.dispatchStatus(b)] ||
                    this.openAlertCount(b) - this.openAlertCount(a)
            );
        }

        if (mode === 'identifier') {
            return list.sort((a, b) => this.assetDisplayId(a).localeCompare(this.assetDisplayId(b)));
        }

        if (mode === 'alerts') {
            return list.sort((a, b) => this.openAlertCount(b) - this.openAlertCount(a));
        }

        if (mode === 'checked') {
            return list.sort((a, b) => {
                const ta = a.lastCheckedAt ? new Date(a.lastCheckedAt).getTime() : 0;
                const tb = b.lastCheckedAt ? new Date(b.lastCheckedAt).getTime() : 0;

                return tb - ta;
            });
        }

        return list;
    });

    pageTitleKey = computed(() => {
        const type = this.entityType();

        if (type === 'driver') return 'smartFleet.drivers.title';
        if (type === 'vehicle') return 'smartFleet.assets.title';

        return 'smartFleet.nav.assets';
    });

    emptyStateCopyKey = computed(() => {
        if (this.hasFilters()) return 'smartFleet.assets.filterEmpty';

        const type = this.entityType();

        if (type === 'driver') return 'smartFleet.drivers.empty';
        if (type === 'vehicle') return 'smartFleet.assets.empty';

        return 'smartFleet.assets.emptyAll';
    });

    constructor() {
        effect(() => {
            const revision = this._fleetService.sandboxRevision();

            if (revision > 0 && revision !== this._lastSandboxRevision) {
                this._lastSandboxRevision = revision;
                this.bulkAssets.set([]);
                this.loadPage(1);
                this._groupsBoard?.reload();
            }
        });
    }

    ngOnInit(): void {
        this._authGate.runWithAuthOrDialog({
            onAuthenticated: () => {
                this._loadCountries();
                this._loadAvailableChecks();
                this._loadReportTemplates();

                this._route.queryParamMap
                    .pipe(takeUntilDestroyed(this._destroyRef))
                    .subscribe((params) => {
                        const typeParam = params.get('type');
                        const nextType: EntityFilter =
                            typeParam === 'vehicle' || typeParam === 'driver' ? typeParam : 'all';

                        this.entityType.set(nextType);

                        if (params.has('coverage')) {
                            const cov = params.get('coverage');

                            this.filterCoverage.set(
                                cov === 'valid' || cov === 'due' || cov === 'expired' || cov === 'unknown'
                                    ? cov
                                    : ''
                            );
                        } else if (this._hadQueryCoverage) {
                            this.filterCoverage.set('');
                        }
                        this._hadQueryCoverage = params.has('coverage');

                        if (params.has('hasAlerts')) {
                            const alertsParam = params.get('hasAlerts');

                            this.filterAlerts.set(alertsParam === '1' || alertsParam === 'true');
                        } else if (this._hadQueryAlerts) {
                            this.filterAlerts.set(false);
                        }
                        this._hadQueryAlerts = params.has('hasAlerts');

                        if (params.get('add') === '1') {
                            this.openCreateForm(nextType === 'driver' ? 'driver' : 'vehicle');
                        }

                        this.loadPage(1);
                    });
            },
            panelClass: 'auth-required-dialog',
        });
    }

    /** Full fleet asset list for duplicate detection and driver vehicle picker inside the drawer. */
    drawerExistingAssets(): FleetAsset[] {
        const boardAssets = this._groupsBoard?.assets() ?? [];

        return boardAssets.length ? boardAssets : this.assets();
    }

    groupOptions(): string[] {
        return this._groupsBoard?.groupNames() ?? [];
    }

    setEntityType(next: EntityFilter): void {
        if (this.bulkWorking() || this.entityType() === next) return;

        this.entityType.set(next);

        if (next === 'driver') {
            this.bulkMode.set(false);
        }

        void this._router.navigate([], {
            relativeTo: this._route,
            queryParams: { type: next === 'all' ? null : next, add: null },
            queryParamsHandling: 'merge',
        });
    }

    onEntityTabKeydown(event: KeyboardEvent): void {
        const tabs = this.entityTabs;
        const currentIndex = tabs.findIndex((tab) => tab.id === this.entityType());

        if (currentIndex === -1) return;

        let nextIndex = -1;

        if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex === -1) return;

        event.preventDefault();
        const nextTab = tabs[nextIndex];
        this.setEntityType(nextTab.id);

        if (typeof document !== 'undefined') {
            const el = document.getElementById(`fleet-entity-tab-${nextTab.id}`);

            el?.focus();
            el?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
    }

    toggleGroupsView(): void {
        if (this.bulkWorking()) return;

        const next: RegistryViewMode = this.viewMode() === 'groups' ? 'table' : 'groups';

        this.viewMode.set(next);

        if (next === 'groups') {
            this.bulkMode.set(false);
        }
    }

    openCreateForm(type: 'vehicle' | 'driver' = 'vehicle'): void {
        if (this.bulkWorking()) return;

        this.drawerEditingAsset.set(null);
        this.drawerInitialType.set(type);
        this.drawerOpen.set(true);
    }

    startEdit(asset: FleetAsset): void {
        if (this.bulkWorking()) return;

        this.drawerEditingAsset.set(asset);
        this.drawerInitialType.set(asset.type === 'driver' ? 'driver' : 'vehicle');
        this.drawerOpen.set(true);
    }

    closeDrawer(): void {
        this.drawerOpen.set(false);
        this.drawerEditingAsset.set(null);

        if (this._route.snapshot.queryParamMap.has('add')) {
            void this._router.navigate([], {
                relativeTo: this._route,
                queryParams: { add: null },
                queryParamsHandling: 'merge',
                replaceUrl: true,
            });
        }
    }

    onDrawerSaved(event: FleetAssetSavedEvent): void {
        this.loadPage(event.isEdit ? this.page() : 1);
        this._groupsBoard?.reload();
    }

    onDrawerGroupCreated(): void {
        this._groupsBoard?.reload();
    }

    openImportModal(): void {
        if (this.bulkWorking()) return;

        this.importModalOpen.set(true);
    }

    closeImportModal(): void {
        this.importModalOpen.set(false);
    }

    onBulkImported(): void {
        this.loadPage(1);
        this._groupsBoard?.reload();
    }

    async seedDemo(): Promise<void> {
        if (this.isSeedingDemo() || this.bulkWorking()) return;

        this.isSeedingDemo.set(true);

        try {
            await firstValueFrom(this._fleetService.seedSandboxDemo());
            this._fleetService.getDashboard().subscribe();
            this._snackBar.open(
                this._transloco.translate('smartFleet.sandbox.seedSuccess'),
                undefined,
                { duration: 3500 }
            );
        } catch (err) {
            console.error('[SmartFleet] seedSandboxDemo error', err);
            this._snackBar.open(
                this._transloco.translate('smartFleet.sandbox.seedError'),
                undefined,
                { duration: 4000 }
            );
        } finally {
            this.isSeedingDemo.set(false);
        }
    }

    private _loadAvailableChecks(): void {
        this._fleetService.getAvailableChecks('co').subscribe({
            next: (response) => this.availableChecks.set(response.data?.checks ?? []),
            error: (err) => console.error('[SmartFleet] getAvailableChecks error', err),
        });
    }

    private _loadReportTemplates(): void {
        this._reports.getTemplates().subscribe({
            next: (templates) => {
                const rank = (template: SmartReportTemplate) => (template.category === 'vehicle' ? 0 : 1);

                this.reportTemplates.set(
                    [...(templates ?? [])].sort(
                        (left, right) => rank(left) - rank(right) || left.name.localeCompare(right.name)
                    )
                );
            },
            error: (err) => console.error('[SmartFleet] getTemplates error', err),
        });
    }

    async generateVehicleReport(template: SmartReportTemplate): Promise<void> {
        const asset = this.reportTarget();

        if (!asset?._id || !template._id || this.reportingAssetId() || this.bulkWorking()) return;

        if (this.readyReport(asset)) {
            this.previewVehicleReport(asset);

            return;
        }

        this.reportingAssetId.set(asset._id);
        const { hub, ref } = this._openReportProgressDialog(this.assetLabel(asset), 1);

        try {
            const ready = await this._generateForAssets(template, [asset], undefined, hub);

            if (!ready) {
                if (ref.getState() === 0) ref.close();

                return;
            }

            hub.finish();
            this._snackBar.open(this._reportDoneMessage('smartFleet.assets.reportPrepared', ready.credits), undefined, {
                duration: 5000,
            });
        } catch (err) {
            console.error('[SmartFleet] generate report error', err);
            const detail = await this._reportErrorDetail(err);

            hub.fail(detail || this._transloco.translate('smartFleet.assets.reportFailed'));
        } finally {
            this.reportingAssetId.set(null);
        }
    }

    readyReport(asset: FleetAsset): { reportId: string; templateName?: string; rowIndex?: number } | null {
        if (!asset._id || asset.type === 'driver') return null;

        return this.readyReports()[asset._id] ?? savedReportsOf(asset)[0] ?? null;
    }

    onReportIcon(asset: FleetAsset, trigger: MatMenuTrigger): void {
        this.reportTarget.set(asset);
        this.rememberReportMenu(trigger);
    }

    previewReportTarget(): void {
        const asset = this.reportTarget();

        if (asset) this.previewVehicleReport(asset);
    }

    downloadReportTarget(): void {
        const asset = this.reportTarget();

        if (asset) void this.downloadVehicleReport(asset);
    }

    regenerateReportTarget(): void {
        const asset = this.reportTarget();

        if (asset) void this.resetVehicleReportForRegeneration(asset);
    }

    async resetVehicleReportForRegeneration(asset: FleetAsset): Promise<void> {
        if (!asset._id || this.reportingAssetId() || this.bulkWorking()) return;

        this.closeReportMenu();

        try {
            const response = await firstValueFrom(this._fleetService.clearAssetReports(asset));

            if (response.data) {
                this._applyAssetUpdate(response.data);
            }

            this.readyReports.update((current) => {
                const next = { ...current };
                delete next[asset._id!];
                return next;
            });

            this.reportTarget.set(asset);
            this._snackBar.open(this._transloco.translate('smartFleet.assets.reportResetReady'), undefined, {
                duration: 5000,
            });
        } catch (err) {
            console.error('[SmartFleet] clear saved report error', err);
            this._snackBar.open(this._transloco.translate('smartFleet.assets.reportFailed'), undefined, {
                duration: 4000,
            });
        }
    }

    previewVehicleReport(asset: FleetAsset): void {
        const ready = this.readyReport(asset);

        if (!ready || this.reportingAssetId() || this.bulkWorking()) return;

        this._dialog.open<FleetReportPdfPreviewDialogComponent, FleetReportPdfPreviewData>(
            FleetReportPdfPreviewDialogComponent,
            {
                data: {
                    reportId: ready.reportId,
                    rowIndex: ready.rowIndex ?? 0,
                    title: this.assetLabel(asset),
                    subtitle: ready.templateName,
                    fileName: fleetReportFileName(asset, ready.templateName),
                    onRegenerate: () => void this.resetVehicleReportForRegeneration(asset),
                },
                autoFocus: false,
                width: '100vw',
                maxWidth: '100vw',
                height: '100dvh',
                maxHeight: '100dvh',
                panelClass: 'fleet-report-pdf-dialog-panel',
            }
        );
    }

    async downloadVehicleReport(asset: FleetAsset): Promise<void> {
        const ready = this.readyReport(asset);

        if (!ready || this.reportingAssetId() || this.bulkWorking()) return;

        try {
            const pdf = await pdfBlobFromResponse(
                await firstValueFrom(this._reports.downloadReport(ready.reportId, ready.rowIndex ?? 0))
            );

            if (!pdf) throw new Error('pdf');

            const url = URL.createObjectURL(pdf);
            const anchor = document.createElement('a');

            anchor.href = url;
            anchor.download = fleetReportFileName(asset, ready.templateName);
            anchor.click();
            setTimeout(() => URL.revokeObjectURL(url), 2000);
        } catch (err) {
            console.error('[SmartFleet] download report error', err);
            const detail = await this._reportErrorDetail(err);

            this._snackBar.open(
                detail || this._transloco.translate('smartFleet.assets.reportPreviewFailed'),
                this._transloco.translate('smartFleet.assets.reportRegenerate'),
                { duration: 7000 }
            )
                .onAction()
                .subscribe(() => void this.resetVehicleReportForRegeneration(asset));
        }
    }

    async toggleBulkMode(): Promise<void> {
        if (this.bulkWorking()) return;

        const next = !this.bulkMode();

        this.bulkMode.set(next);

        if (!next || this.bulkAssets().length) return;

        this.bulkLoading.set(true);

        try {
            const all = await this._fleetService.findAllAssets({ type: 'vehicle' });

            this.bulkAssets.set(all.filter((asset) => asset.type !== 'driver'));
        } catch (err) {
            console.error('[SmartFleet] bulk assets error', err);
            this.bulkMode.set(false);
        } finally {
            this.bulkLoading.set(false);
        }
    }

    async chooseBulkTemplate(templateId: string): Promise<void> {
        this.bulkTemplateId.set(templateId);
        this.bulkSteps.set([]);
        this.bulkSelected.set({});
        this.bulkReady.set(false);

        if (!templateId) return;

        try {
            const full = await firstValueFrom(this._reports.getTemplate(templateId));
            const resolved = await this._ensureFleetRunnableTemplate(full);

            if (!resolved) {
                this._snackBar.open(this._transloco.translate('smartFleet.assets.reportNeedsBatch'), undefined, {
                    duration: 4000,
                });
                return;
            }

            const configuration = await firstValueFrom(this._batches.getConfiguration(resolved.configId));
            const steps = (configuration.data?.steps || []).filter((step) => step.enabled !== false);

            this.bulkSteps.set(steps);
            this.bulkSelected.set(
                Object.fromEntries(
                    this.bulkAssets()
                        .filter(
                            (asset) =>
                                asset.type !== 'driver' &&
                                asset._id &&
                                !this.readyReport(asset) &&
                                assetMatchesTemplate(asset, steps)
                        )
                        .map((asset) => [asset._id!, true])
                )
            );
            this.bulkReady.set(true);
        } catch (err) {
            console.error('[SmartFleet] bulk template error', err);
            this.bulkTemplateId.set('');
        }
    }

    private _bulkMatching(): FleetAsset[] {
        const steps = this.bulkSteps();

        if (!this.bulkTemplateId() || !this.bulkReady()) return [];

        return this.bulkAssets().filter(
            (asset) => asset.type !== 'driver' && assetMatchesTemplate(asset, steps)
        );
    }

    bulkCompatible(): FleetAsset[] {
        return this._bulkMatching().filter((asset) => !this.readyReport(asset));
    }

    bulkSkippedCount(): number {
        if (!this.bulkTemplateId() || !this.bulkReady()) return 0;

        return this.bulkAssets().filter((asset) => asset.type !== 'driver').length - this._bulkMatching().length;
    }

    bulkAlreadyReportedCount(): number {
        return this._bulkMatching().length - this.bulkCompatible().length;
    }

    bulkKindLabels(): string[] {
        const labels: Record<ReportInputKind, string> = {
            plate: this._transloco.translate('smartFleet.assets.bulkNeedPlate'),
            document: this._transloco.translate('smartFleet.assets.bulkNeedDocument'),
            vin: this._transloco.translate('smartFleet.assets.bulkNeedVin'),
        };

        return templateAcceptedKinds(this.bulkSteps()).map((kind) => labels[kind]);
    }

    bulkChecked(asset: FleetAsset): boolean {
        return Boolean(asset._id && this.bulkSelected()[asset._id]);
    }

    toggleBulkAsset(asset: FleetAsset): void {
        if (!asset._id || this.bulkWorking()) return;

        this.bulkSelected.update((current) => ({ ...current, [asset._id!]: !current[asset._id!] }));
    }

    selectBulkCompatible(selected: boolean): void {
        if (this.bulkWorking()) return;

        this.bulkSelected.set(
            selected
                ? Object.fromEntries(this.bulkCompatible().map((asset) => [asset._id!, true]))
                : {}
        );
    }

    bulkSelectedAssets(): FleetAsset[] {
        const selected = this.bulkSelected();

        return this.bulkCompatible().filter((asset) => asset._id && selected[asset._id]);
    }

    async generateBulkReports(): Promise<void> {
        const template = this.reportTemplates().find((item) => item._id === this.bulkTemplateId());
        const assets = this.bulkSelectedAssets();

        if (!template || !assets.length || this.bulkWorking() || this.reportingAssetId()) return;

        this.bulkWorking.set(true);
        this.bulkProgress.set({ stage: 'prepare', done: 0, total: assets.length });
        const bulkTitle = this._transloco.translate('smartFleet.assets.reportProgressBulkTitle', {
            count: assets.length,
        });
        const { hub, ref } = this._openReportProgressDialog(bulkTitle, assets.length);

        try {
            const ready = await this._generateForAssets(
                template,
                assets,
                (progress) => {
                    this.bulkProgress.set(progress);
                    hub.setPercent(fleetReportPercentFromStage(progress.stage, progress.done, progress.total));
                },
                hub
            );

            if (!ready) {
                if (ref.getState() === 0) ref.close();

                return;
            }

            hub.finish();
            this._snackBar.open(this._reportDoneMessage('smartFleet.assets.bulkPrepared', ready.credits), undefined, {
                duration: 5000,
            });
        } catch (err) {
            console.error('[SmartFleet] bulk report error', err);
            const detail = await this._reportErrorDetail(err);

            hub.fail(detail || this._transloco.translate('smartFleet.assets.reportFailed'));
        } finally {
            this.bulkProgress.set(null);
            this.bulkWorking.set(false);
        }
    }

    assetDisplayId(asset: FleetAsset): string {
        if (asset.type === 'driver') {
            if (asset.ownerDocumentNumber) {
                return `${asset.ownerDocumentType || 'ID'} ${asset.ownerDocumentNumber}`.trim();
            }

            return asset.plate || asset.vin || '-';
        }

        return (
            asset.plate ||
            asset.vin ||
            (asset.ownerDocumentNumber
                ? `${asset.ownerDocumentType || 'ID'} ${asset.ownerDocumentNumber}`.trim()
                : '') ||
            '-'
        );
    }

    assetLabel(asset: FleetAsset): string {
        if (asset.type === 'driver') {
            return asset.nickname?.trim() || this.assetDisplayId(asset);
        }

        return asset.plate || asset.vin || asset.nickname || '-';
    }

    driverLicenseCategory(asset: FleetAsset): string | null {
        const meta = asset.metadata?.['licenseCategory'];

        if (typeof meta === 'string' && meta.trim()) return meta.trim().toUpperCase();

        const state = asset.lastKnownState?.['driver_license']?.['category'];

        return typeof state === 'string' && state.trim() ? state.trim().toUpperCase() : null;
    }

    driverAssignedPlate(asset: FleetAsset): string | null {
        const plate = asset.metadata?.['assignedPlate'];

        return typeof plate === 'string' && plate.trim() ? plate.trim().toUpperCase() : null;
    }

    dispatchStatus(asset: FleetAsset): DispatchStatus {
        const type = asset.type === 'driver' ? 'driver' : 'vehicle';
        const state = asset.lastKnownState ?? {};
        const thresholdChecks = type === 'driver' ? ['driver_license'] : ['soat', 'rtm'];
        const deltaChecks = type === 'driver' ? ['driver_fines'] : ['comparendos', 'ownership', 'claims'];

        let hasThresholdSignal = false;
        let isGrounded = (asset.alertCounts?.critical ?? 0) > 0;
        let isExpiring = (asset.alertCounts?.warning ?? 0) > 0;

        for (const checkType of thresholdChecks) {
            const entry = state[checkType];

            if (!entry || typeof entry !== 'object') continue;

            const status = typeof entry.status === 'string' ? entry.status.trim().toUpperCase() : null;
            const okList = OK_THRESHOLD_STATUSES[checkType];
            const hasExpiry = Boolean(entry.expiresAt);

            if (hasExpiry || status) hasThresholdSignal = true;

            if (status && okList && !okList.includes(status)) {
                isGrounded = true;
                continue;
            }

            if (!hasExpiry) continue;

            const timestamp = new Date(String(entry.expiresAt)).getTime();

            if (Number.isNaN(timestamp)) continue;

            const days = Math.floor((timestamp - Date.now()) / MS_PER_DAY);

            if (days < 0) {
                isGrounded = true;
            } else if (days <= 30) {
                isExpiring = true;
            }
        }

        if (type === 'driver' && (state['driver_fines']?.count ?? 0) > 0) isExpiring = true;
        if (type === 'vehicle' && (state['comparendos']?.count ?? 0) > 0) isExpiring = true;

        const hasDeltaSignal = deltaChecks.some((checkType) => Boolean(state[checkType]?.checkedAt));

        if (!hasThresholdSignal && !hasDeltaSignal && !isGrounded && !isExpiring) {
            return 'unchecked';
        }

        if (isGrounded) return 'grounded';
        if (isExpiring) return 'expiring';

        return 'compliant';
    }

    dispatchStatusClasses(status: DispatchStatus): string {
        switch (status) {
            case 'compliant':
                return 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/60';
            case 'expiring':
                return 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/60';
            case 'grounded':
                return 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800/60';
            default:
                return 'bg-zinc-100 text-zinc-600 ring-1 ring-inset ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700/60';
        }
    }

    dispatchStatusKey(status: DispatchStatus): string {
        switch (status) {
            case 'compliant':
                return 'smartFleet.assets.statusCompliant';
            case 'expiring':
                return 'smartFleet.assets.statusExpiring';
            case 'grounded':
                return 'smartFleet.assets.statusGrounded';
            default:
                return 'smartFleet.assets.statusUnchecked';
        }
    }

    rememberReportMenu(trigger: MatMenuTrigger): void {
        this._reportMenu = trigger;
    }

    closeReportMenu(): void {
        this._reportMenu?.closeMenu();
    }

    previewReportTemplate(template: SmartReportTemplate, event: Event): void {
        event.stopPropagation();
        this.closeReportMenu();
        this._dialog.open(FleetTemplatePreviewDialogComponent, {
            data: { templateId: template._id, fallback: template },
            autoFocus: false,
            width: 'min(98vw, 1280px)',
            maxWidth: '100vw',
            height: '96vh',
            maxHeight: '100dvh',
            panelClass: 'fleet-template-preview-panel',
        });
    }

    editReportTemplate(template: SmartReportTemplate, event: Event): void {
        event.stopPropagation();
        this.closeReportMenu();

        if (!template._id) return;

        const configId = this._configIdOf(template);

        void this._router.navigate(['/smart-batch', 'guide', 'layout'], {
            queryParams: {
                templateId: template._id,
                intent: 'template',
                templateChoice: 'mine',
                ...(configId ? { configId } : {}),
            },
        });
    }

    async createReportTemplate(): Promise<void> {
        const asset = this.reportTarget();

        if (!asset) return;

        let sample = buildFleetVehicleSample(asset, []);

        if (asset._id) {
            try {
                sample = await this._sampleFor(asset);
            } catch (err) {
                console.error('[SmartFleet] report sample error', err);
            }
        }

        this._previewData.setPendingPreviewData(sample);
        void this._router.navigate(['/smart-batch', 'guide', 'country'], {
            queryParams: {
                intent: 'template',
                templateChoice: 'scratch',
            },
        });
    }

    private async _reportErrorDetail(err: unknown): Promise<string> {
        if (err instanceof Error && err.message && err.message !== 'pdf' && !err.message.startsWith('Http failure')) {
            return err.message;
        }

        const body = (err as { error?: unknown })?.error;

        if (body instanceof Blob) {
            try {
                const parsed = JSON.parse(await body.text()) as { message?: string };

                return parsed.message || '';
            } catch {
                return '';
            }
        }

        return '';
    }

    private _configIdOf(template: SmartReportTemplate): string | null {
        const linked = template.batchConfiguration;

        if (!linked) return null;

        return typeof linked === 'string' ? linked : linked._id || linked.id || null;
    }

    private async _ensureFleetRunnableTemplate(
        template: SmartReportTemplate
    ): Promise<{ template: SmartReportTemplate; configId: string } | null> {
        let runnable = template;
        let configId = this._configIdOf(runnable);

        if (!configId && runnable.type === 'System' && runnable.systemKey) {
            const cloned = await firstValueFrom(this._batches.cloneSystemPreset(runnable.systemKey));
            runnable = cloned.data?.template ?? runnable;
            const config = cloned.data?.batchConfiguration;
            configId =
                this._configIdOf(runnable) ||
                (config && typeof config === 'object'
                    ? config._id || config.id || null
                    : typeof config === 'string'
                      ? config
                      : null);
        }

        if (!configId) return null;

        return { template: runnable, configId };
    }

    private _plateFieldFor(steps: BatchStep[]): string {
        const ordered = [...steps].sort((left, right) => left.sequence - right.sequence);

        for (const step of ordered) {
            const feature = typeof step.appFeature === 'object' ? step.appFeature : null;

            for (const dependency of feature?.dependencies || []) {
                if (dependency.field && this._isPlateField(dependency.field)) return dependency.field;
            }

            const mapping = step.inputFieldMapping;

            if (!mapping || typeof mapping !== 'object') continue;

            for (const key of Object.keys(mapping as Record<string, unknown>)) {
                if (this._isPlateField(key)) return key;
            }
        }

        return 'plate';
    }

    private _isPlateField(field: string): boolean {
        const token = field.replace(/[^a-z0-9]/gi, '').toLowerCase();

        return /^(plate|placa|licenseplate|vehicleplate)$/.test(token) || token.includes('placa') || token.endsWith('plate');
    }

    private _batchInputFor(asset: FleetAsset, steps: BatchStep[]): Record<string, string> {
        const plateField = this._plateFieldFor(steps);
        const input: Record<string, string> = {};

        if (asset.plate) {
            input[plateField] = asset.plate;
            if (plateField !== 'plate') input.plate = asset.plate;
        }

        if (asset.ownerDocumentType) input.documentType = asset.ownerDocumentType;
        if (asset.ownerDocumentNumber) input.documentNumber = asset.ownerDocumentNumber;
        if (asset.vin) input.vin = asset.vin;

        return input;
    }

    private _openReportProgressDialog(title: string, vehicleCount: number): {
        hub: FleetReportProgressHub;
        ref: MatDialogRef<FleetReportProgressDialogComponent>;
    } {
        const hub = new FleetReportProgressHub();

        hub.title.set(title);
        hub.vehicleCount.set(vehicleCount);
        hub.phase.set('estimate');
        hub.estimateLoading.set(true);

        const ref = this._dialog.open(FleetReportProgressDialogComponent, {
            disableClose: true,
            width: '540px',
            maxWidth: '96vw',
            panelClass: 'fleet-report-progress-dialog-panel',
            data: { hub },
        });

        return { hub, ref };
    }

    private async _prepareFleetReportBatch(
        template: SmartReportTemplate,
        assets: FleetAsset[]
    ): Promise<PreparedFleetReport | null> {
        if (!template._id || !assets.length) return null;

        const full = await firstValueFrom(this._reports.getTemplate(template._id));
        const resolved = await this._ensureFleetRunnableTemplate(full);

        if (!resolved) {
            this._snackBar.open(this._transloco.translate('smartFleet.assets.reportNeedsBatch'), undefined, {
                duration: 4000,
            });
            return null;
        }

        const { template: runnableTemplate, configId } = resolved;
        const configuration = await firstValueFrom(this._batches.getConfiguration(configId));
        const config = configuration.data;
        const steps = (config?.steps || []).filter((step) => step.enabled !== false);

        if (!config || !steps.length) return null;

        const batchName = (
            assets.length === 1
                ? assets[0].nickname || assets[0].plate || assets[0].vin || 'Vehiculo'
                : `Informes ${assets.length}`
        ).slice(0, 150);
        const created = await firstValueFrom(
            this._batches.createSmartBatch({
                batchConfiguration: configId,
                name: batchName,
                source: 'smart_fleet',
                rows: assets.map((asset) => ({ inputData: this._batchInputFor(asset, steps) })),
            })
        );
        const batchId = created.data?._id;

        if (!batchId) throw new Error('batch');

        const estimate = await firstValueFrom(this._batches.getBatchEstimate(batchId));

        if (!estimate.data) throw new Error('estimate');

        return {
            batchId,
            batchName,
            config,
            steps,
            estimate: estimate.data,
            template: runnableTemplate,
        };
    }

    private async _discardFleetReportBatch(batchId: string): Promise<void> {
        try {
            await firstValueFrom(this._batches.cancelSmartBatch(batchId));
        } catch (err) {
            console.error('[SmartFleet] discard report batch error', err);
        }
    }

    private async _executeFleetReportBatch(
        prepared: PreparedFleetReport,
        assets: FleetAsset[],
        onProgress?: (progress: { stage: 'prepare' | 'consult' | 'pdf' | 'save'; done: number; total: number }) => void,
        hub?: FleetReportProgressHub
    ): Promise<{ credits: number } | null> {
        const { batchId, batchName, config, steps, template } = prepared;
        const total = assets.length;
        const notify = (stage: 'prepare' | 'consult' | 'pdf' | 'save', done = 0) => {
            onProgress?.({ stage, done, total });
            hub?.setPercent(fleetReportPercentFromStage(stage, done, total));
        };

        hub?.setPercent(5);
        hub?.beginStep('smartFleet.assets.reportProgressStartConsult');

        notify('consult', 0);

        let started: { data: SmartBatch };
        try {
            started = await firstValueFrom(this._batches.startSmartBatch(batchId));
        } catch (error) {
            const missingEndpoints = endpointsNotInAccountCodes(error);
            if (missingEndpoints) {
                throw new Error(this._transloco.translate('visitaGuide.endpointsNotInAccount', { codes: missingEndpoints }));
            }
            throw error;
        }
        const batch = started.data?.rows?.length
            ? started.data
            : (await firstValueFrom(this._batches.getSmartBatch(batchId))).data;

        const status = await this._consultBatchRows(
            batchId,
            batch,
            config,
            steps,
            assets,
            total,
            hub,
            (done) => notify('consult', done)
        );

        if (status === 'failed') {
            throw new Error(this._transloco.translate('smartFleet.assets.reportNoData'));
        }

        const credits = await this._creditsSpentOn(batchId);

        hub?.beginStep('smartFleet.assets.reportProgressBuildReport');

        notify('pdf', total);

        const report = await firstValueFrom(
            this._reports.createReport({
                template: template._id,
                smartBatch: batchId,
                name: batchName,
            })
        );

        if (!report._id) throw new Error('pdf');

        const reportId = report._id;
        const createdAt = new Date().toISOString();

        this.readyReports.update((current) => {
            const next = { ...current };

            assets.forEach((asset, index) => {
                if (!asset._id) return;

                next[asset._id] = { reportId, templateName: template.name, rowIndex: index };
            });

            return next;
        });

        hub?.beginStep('smartFleet.assets.reportProgressSaveFleet');

        notify('save', total);
        await this._saveReports(assets, { reportId, templateName: template.name, createdAt }, hub);

        return { credits };
    }

    private async _generateForAssets(
        template: SmartReportTemplate,
        assets: FleetAsset[],
        onProgress?: (progress: { stage: 'prepare' | 'consult' | 'pdf' | 'save'; done: number; total: number }) => void,
        hub?: FleetReportProgressHub
    ): Promise<{ credits: number } | null> {
        if (!template._id || !assets.length) return null;

        let prepared: PreparedFleetReport | null = null;

        try {
            prepared = await this._prepareFleetReportBatch(template, assets);
        } finally {
            hub?.estimateLoading.set(false);
        }

        if (!prepared) return null;

        hub?.estimate.set(prepared.estimate);

        if (!hub) {
            if (prepared.estimate.sufficientCredits === false) {
                this._snackBar.open(this._transloco.translate('smartFleet.assets.reportNeedsCredits'), undefined, {
                    duration: 4000,
                });
                await this._discardFleetReportBatch(prepared.batchId);

                return null;
            }

            return this._executeFleetReportBatch(prepared, assets, onProgress);
        }

        const confirmed = await hub.waitForCostConfirm();

        if (!confirmed) {
            await this._discardFleetReportBatch(prepared.batchId);

            return null;
        }

        return this._executeFleetReportBatch(prepared, assets, onProgress, hub);
    }

    private _reportDoneMessage(key: string, credits: number): string {
        const message = this._transloco.translate(key);

        if (!credits) return message;

        return `${message} · ${this._transloco.translate('smartFleet.assets.reportCredits', {
            credits: Number(credits.toFixed(2)),
        })}`;
    }

    private async _creditsSpentOn(batchId: string): Promise<number> {
        try {
            const batch = await firstValueFrom(this._batches.getSmartBatch(batchId));
            const spent = Number(batch.data?.creditsSpent);

            return Number.isFinite(spent) && spent > 0 ? spent : 0;
        } catch (err) {
            console.error('[SmartFleet] report credits error', err);
            return 0;
        }
    }

    private async _saveReports(
        assets: FleetAsset[],
        entry: { reportId: string; templateName?: string; createdAt: string },
        hub?: FleetReportProgressHub
    ): Promise<void> {
        const saved: Record<string, FleetAsset> = {};
        const chunkSize = 5;
        let savedCount = 0;

        for (let start = 0; start < assets.length; start += chunkSize) {
            const chunk = assets.slice(start, start + chunkSize);

            await Promise.all(
                chunk.map(async (asset, offset) => {
                    if (!asset._id) return;

                    const index = start + offset + 1;

                    if (assets.length > 1) {
                        hub?.beginStep('smartFleet.assets.reportProgressSaveVehicle', {
                            label: this.assetLabel(asset),
                            current: index,
                            total: assets.length,
                        });
                    }

                    try {
                        const response = await firstValueFrom(
                            this._fleetService.saveAssetReport(asset, { ...entry, rowIndex: start + offset })
                        );

                        if (response.data) saved[asset._id] = response.data;
                        savedCount += 1;
                        hub?.setPercent(
                            fleetReportPercentFromStage('save', savedCount, assets.length)
                        );
                    } catch (err) {
                        console.error('[SmartFleet] save report history error', err);
                    }
                })
            );
        }

        const merge = (list: FleetAsset[]) =>
            list.map((item) => (item._id && saved[item._id] ? { ...item, metadata: saved[item._id].metadata } : item));

        this._fleetService.assets.update(merge);
        this.bulkAssets.update(merge);
    }

    private _applyAssetUpdate(updated: FleetAsset): void {
        if (!updated._id) return;

        const patch = (list: FleetAsset[]) =>
            list.map((item) => (item._id === updated._id ? { ...item, ...updated } : item));

        this._fleetService.assets.update(patch);
        this.bulkAssets.update(patch);
    }

    private async _consultBatchRows(
        batchId: string,
        batch: SmartBatch | undefined,
        config: BatchConfiguration | undefined,
        steps: BatchStep[],
        assets: FleetAsset[],
        total: number,
        hub?: FleetReportProgressHub,
        onDone?: (done: number) => void
    ): Promise<string> {
        let working = batch;

        if (!working?.rows?.length) {
            working = (await firstValueFrom(this._batches.getSmartBatch(batchId))).data;
        }

        let progressPeek = null;

        try {
            progressPeek = (await firstValueFrom(this._batches.getBatchProgress(batchId))).data;
        } catch (err) {
            console.error('[SmartFleet] batch progress peek error', err);
        }

        const serverManaged = isFleetBatchServerManaged(config?.executor, working, progressPeek);

        hub?.setRunMode(serverManaged ? 'async' : 'sync');
        hub?.beginStep(
            serverManaged
                ? 'smartFleet.assets.reportProgressRunAsync'
                : 'smartFleet.assets.reportProgressRunSync'
        );

        if (serverManaged) {
            hub?.beginStep('smartFleet.assets.reportProgressAsyncQueue');

            return this._pollBatch(
                batchId,
                Math.max(180_000, total * 90_000),
                onDone,
                hub,
                steps,
                assets,
                total
            );
        }

        hub?.beginStep('smartFleet.assets.reportProgressSyncInTab');

        let status = await this._runBatchInBrowser(working!, steps, assets, onDone, hub);
        const refreshed = (await firstValueFrom(this._batches.getSmartBatch(batchId))).data;
        const stillOpen = (refreshed?.rows || []).some(
            (row) => row.status === 'pending' || row.status === 'processing'
        );

        if (stillOpen) {
            let secondPeek = null;

            try {
                secondPeek = (await firstValueFrom(this._batches.getBatchProgress(batchId))).data;
            } catch {
                /* ignore */
            }

            if (isFleetBatchServerManaged(config?.executor, refreshed, secondPeek)) {
                hub?.beginStep('smartFleet.assets.reportProgressAsyncQueue');
                status = await this._pollBatch(
                    batchId,
                    Math.max(180_000, total * 90_000),
                    onDone,
                    hub,
                    steps,
                    assets,
                    total
                );
            } else {
                status = batchConsultTerminalStatus(refreshed);
            }
        }

        return status;
    }

    private async _pollBatch(
        batchId: string,
        waitMs = 180_000,
        onDone?: (done: number) => void,
        hub?: FleetReportProgressHub,
        steps: BatchStep[] = [],
        assets: FleetAsset[] = [],
        total = 0
    ): Promise<string> {
        const started = Date.now();
        let idlePolls = 0;

        while (Date.now() - started < waitMs) {
            const [progress, batchRes] = await Promise.all([
                firstValueFrom(this._batches.getBatchProgress(batchId)),
                firstValueFrom(this._batches.getSmartBatch(batchId)),
            ]);
            const payload = progress.data;
            const liveBatch = batchRes.data;
            const { done, total: rowTotal } = consultDoneCount(liveBatch, payload, total, steps);

            onDone?.(done);

            const terminal = progressPollTerminalStatus(payload, liveBatch, steps);

            if (terminal) return terminal;

            let endpointLabel = '';

            if (steps.length && liveBatch?.rows?.length) {
                const activeRow =
                    liveBatch.rows.find((row) => row.status === 'processing') ??
                    liveBatch.rows.find((row) => row.status === 'pending');
                const step = activeRow ? nextPendingStepForRow(activeRow, steps) : null;

                if (step) endpointLabel = stepFeatureLabel(step);
            }

            if (hub && rowTotal) {
                hub.pulseStep('smartFleet.assets.reportProgressAsyncRows', {
                    done,
                    total: rowTotal,
                    detail: endpointLabel
                        ? ` · ${this._transloco.translate('smartFleet.assets.reportProgressAsyncConsulting', { endpoint: endpointLabel })}`
                        : '',
                });
            }

            if (payload?.serverSide === false && done === 0) {
                idlePolls += 1;
            } else {
                idlePolls = 0;
            }

            if (idlePolls >= 3 && steps.length && payload?.serverSide === false) {
                hub?.setRunMode('sync');
                hub?.beginStep('smartFleet.assets.reportProgressSyncInTab');

                return this._runBatchInBrowser(liveBatch, steps, assets, onDone, hub);
            }

            await new Promise((resolve) => setTimeout(resolve, 2000));
        }

        throw new Error(this._transloco.translate('smartFleet.assets.reportStillRunning'));
    }

    private async _runBatchInBrowser(
        batch: SmartBatch,
        steps: BatchStep[],
        assets: FleetAsset[],
        onDone?: (done: number) => void,
        hub?: FleetReportProgressHub
    ): Promise<string> {
        const batchId = batch._id;

        if (!batchId) return 'failed';

        if (this._browserRunner.running()) {
            this._browserRunner.stop();
            await new Promise((resolve) => setTimeout(resolve, 100));
        }

        let working = batch;

        if (!working.rows?.length) {
            working = (await firstValueFrom(this._batches.getSmartBatch(batchId))).data ?? working;
        }

        let latest = working;
        const assetByRow = new Map(
            (working.rows || []).map((row, index) => [row.rowIndex, assets[index] ?? assets[0]])
        );
        let runError: unknown;

        await this._browserRunner.runBatch(
            working,
            steps,
            (next) => {
                latest = next;
                onDone?.(
                    (next.rows || []).filter(
                        (row) =>
                            row.status === 'completed' || row.status === 'partial' || row.status === 'failed'
                    ).length
                );
            },
            (error) => {
                runError = error;
            },
            {
                onStepStart: ({ step, rowIndex }) => {
                    const asset = assetByRow.get(rowIndex);
                    const endpoint = stepFeatureLabel(step);

                    if (assets.length > 1 && asset) {
                        hub?.pulseStep('smartFleet.assets.reportProgressConsultEndpointRow', {
                            endpoint,
                            vehicle: this.assetLabel(asset),
                        });
                    } else {
                        hub?.pulseStep('smartFleet.assets.reportProgressConsultEndpoint', { endpoint });
                    }
                },
                onStepComplete: ({ ok }) => {
                    if (ok) hub?.completeActiveStep();
                },
            }
        );

        if (runError) throw runError;

        latest = (await firstValueFrom(this._batches.getSmartBatch(batchId))).data ?? latest;

        return batchConsultTerminalStatus(latest);
    }

    private async _sampleFor(asset: FleetAsset, steps: BatchStep[] = []) {
        const response = await firstValueFrom(
            this._fleetService.getAssetTimeline(asset._id!, { limit: 40, includeRaw: true })
        );

        return buildFleetVehicleSample(asset, this._snapshotsOf(response.data), steps);
    }

    private _snapshotsOf(
        data: FleetSnapshot[] | { snapshots?: FleetSnapshot[] } | undefined
    ): FleetSnapshot[] {
        if (Array.isArray(data)) return data;

        return data?.snapshots ?? [];
    }

    private _loadCountries(): void {
        this._fleetService.getCountries().subscribe({
            next: (response) => {
                const supported = response.data?.countries ?? [];

                this.countryOptions.set(mergeFleetCountries(supported));
            },
            error: () => {
                this.countryOptions.set(mergeFleetCountries([{ code: 'co', available: true }]));
            },
        });
    }

    getCountryFlag(country?: string | null): string {
        return getFleetCountryFlag(country);
    }

    countryLabel(code: string): string {
        return this._transloco.translate(`smartFleet.countries.${code}`);
    }

    loadPage(page: number): void {
        const active = this.filterActive();
        const type = this.entityType();

        this._fleetService
            .getAssets({
                page,
                type: type === 'all' ? undefined : type,
                search: this.search().trim() || undefined,
                group: this.filterGroup() || undefined,
                identifier: this.filterIdentifier() || undefined,
                coverage: this.filterCoverage() || undefined,
                hasAlerts: this.filterAlerts() || undefined,
                isActive: active === 'active' ? true : active === 'paused' ? false : undefined,
            })
            .subscribe({
                error: (err) => this._reportFailure('smartFleet.assets.loadFailed', err),
            });
    }

    hasFilters(): boolean {
        return Boolean(
            this.search().trim() ||
                this.filterGroup() ||
                this.filterIdentifier() ||
                this.filterCoverage() ||
                this.filterAlerts() ||
                this.filterActive() !== 'all' ||
                this.sortMode() !== 'default'
        );
    }

    applyFilters(): void {
        if (this.bulkWorking()) return;

        this.loadPage(1);
    }

    clearSearch(): void {
        this.search.set('');
        this.applyFilters();
    }

    clearFilters(): void {
        if (this.bulkWorking()) return;

        this.search.set('');
        this.filterGroup.set('');
        this.filterIdentifier.set('');
        this.filterCoverage.set('');
        this.filterAlerts.set(false);
        this.filterActive.set('all');
        this.sortMode.set('default');

        if (this._hadQueryCoverage || this._hadQueryAlerts) {
            this._hadQueryCoverage = false;
            this._hadQueryAlerts = false;
            void this._router.navigate([], {
                relativeTo: this._route,
                queryParams: { coverage: null, hasAlerts: null },
                queryParamsHandling: 'merge',
            });
            return;
        }

        this.loadPage(1);
    }

    coverages(asset: FleetAsset): CoverageChip[] {
        return assetCoverages(asset);
    }

    coverageClasses(chip: CoverageChip): string {
        return coverageChipClasses(chip.tone);
    }

    coverageText(chip: CoverageChip): string {
        if (chip.tone === 'unknown') return this._transloco.translate('smartFleet.assets.coverageUnknown');

        if (chip.checkType === 'comparendos' || chip.checkType === 'driver_fines') {
            return (chip.count ?? 0) > 0
                ? this._transloco.translate('smartFleet.assets.finesChip', { count: chip.count })
                : this._transloco.translate('smartFleet.assets.finesClearChip');
        }

        const label = this._transloco.translate(`smartFleet.checkType.${chip.checkType}`);

        if (chip.tone === 'expired') {
            return `${label} · ${this._transloco.translate('smartFleet.assets.coverageExpired')}`;
        }

        if (chip.days !== null && chip.days !== undefined) {
            return `${label} · ${this._transloco.translate('smartFleet.assets.coverageDays', { days: chip.days })}`;
        }

        return `${label} · ${chip.status || '-'}`;
    }

    previousPage(): void {
        if (this.bulkWorking() || !this.canGoPrevious()) return;

        this.loadPage(this.page() - 1);
    }

    nextPage(): void {
        if (this.bulkWorking() || !this.canGoNext()) return;

        this.loadPage(this.page() + 1);
    }

    applySearch(): void {
        if (this.bulkWorking()) return;

        this.loadPage(1);
    }

    async deleteAsset(asset: FleetAsset): Promise<void> {
        if (this.bulkWorking()) return;

        const isDriver = asset.type === 'driver';
        const confirmed = await firstValueFrom(
            this._confirm
                .open({
                    title: this._transloco.translate(
                        isDriver ? 'smartFleet.drivers.deleteTitle' : 'smartFleet.assets.deleteTitle'
                    ),
                    message: this._transloco.translate(
                        isDriver
                            ? 'smartFleet.drivers.deleteConfirmation'
                            : 'smartFleet.assets.deleteConfirmation',
                        isDriver
                            ? { name: this.assetLabel(asset) }
                            : { plate: asset.plate || asset.vin || this.assetLabel(asset) }
                    ),
                    actions: {
                        confirm: {
                            label: this._transloco.translate('smartFleet.assets.deleteConfirm'),
                        },
                        cancel: { label: this._transloco.translate('smartFleet.cancel') },
                    },
                })
                .afterClosed()
        );

        if (confirmed !== 'confirmed') return;

        this._fleetService.deleteAsset(asset._id!).subscribe({
            next: () => {
                this._snackBar.open(
                    this._transloco.translate(
                        isDriver ? 'smartFleet.drivers.deleted' : 'smartFleet.assets.deleted'
                    ),
                    undefined,
                    { duration: 3000 }
                );
                this.loadPage(this.page());
                this._groupsBoard?.reload();
            },
            error: (err) => this._reportFailure('smartFleet.assets.deleteFailed', err),
        });
    }

    toggleActive(asset: FleetAsset): void {
        if (this.bulkWorking()) return;

        this._fleetService.updateAsset(asset._id!, { isActive: !asset.isActive }).subscribe({
            next: () => this.loadPage(this.page()),
            error: (err) => this._reportFailure('smartFleet.assets.updateFailed', err),
        });
    }

    checkNow(asset: FleetAsset): void {
        if (this.bulkWorking()) return;

        this.checkingAssetId.set(asset._id!);

        this._fleetService.checkAssetNow(asset._id!).subscribe({
            next: (response) => {
                this.checkingAssetId.set(null);

                const types = response.data?.checkTypes?.length ?? 0;
                const message = response.data?.settled
                    ? this._transloco.translate('smartFleet.assets.checkCompleted', { count: types })
                    : this._skipMessage(response.data?.reason);

                this._snackBar.open(message, undefined, { duration: 5000 });
                this.loadPage(this.page());
            },
            error: (err) => {
                this.checkingAssetId.set(null);

                const detail = (err as { error?: { message?: string; code?: string } })?.error;
                const code = detail?.message || detail?.code || '';

                if (String(code).includes('fleet_plan_required') || String(code).includes('insufficient_credits')) {
                    this._snackBar
                        .open(
                            this._transloco.translate('smartFleet.assets.checkSkipped.insufficient_credits'),
                            this._transloco.translate('smartFleet.dashboard.addCredits'),
                            { duration: 8000 }
                        )
                        .onAction()
                        .subscribe(() => void this._router.navigate(['/add-credits']));
                    return;
                }

                const known = [
                    'no_active_rules',
                    'no_due_rules',
                    'insufficient_credits',
                    'client_inactive',
                    'missing_identifiers',
                ];
                const key = known.find((entry) => String(code).includes(entry));

                if (key) {
                    this._snackBar.open(
                        this._transloco.translate(`smartFleet.assets.checkSkipped.${key}`),
                        this._transloco.translate('smartFleet.dismiss'),
                        { duration: 7000 }
                    );

                    return;
                }

                this._reportFailure('smartFleet.assets.checkFailed', err);
            },
        });
    }

    private _skipMessage(reason?: string | null): string {
        if (!reason) return this._transloco.translate('smartFleet.assets.checkQueued');

        const known = [
            'no_active_rules',
            'no_due_rules',
            'insufficient_credits',
            'client_inactive',
            'missing_identifiers',
            'fleet_plan_required',
        ];

        return known.includes(reason)
            ? this._transloco.translate(`smartFleet.assets.checkSkipped.${reason}`)
            : reason;
    }

    openAsset(asset: FleetAsset): void {
        if (this.bulkWorking()) return;

        this._router.navigate(['/smart-fleet/assets', asset._id]);
    }

    assignGroup(group: string | null): void {
        if (this.bulkWorking()) return;

        const asset = this.groupTarget();

        if (!asset?._id || (asset.group || null) === group) return;

        this._fleetService.updateAsset(asset._id, { group }).subscribe({
            next: () => {
                this._snackBar.open(
                    this._transloco.translate('smartFleet.assets.groupAssigned'),
                    undefined,
                    { duration: 3000 }
                );
                this.loadPage(this.page());
                this._groupsBoard?.reload();
            },
            error: (err) => this._reportFailure('smartFleet.groups.moveFailed', err),
        });
    }

    editRules(asset: FleetAsset): void {
        if (!asset._id || this.bulkWorking()) return;

        this._router.navigate(['/smart-fleet/watch-rules'], {
            queryParams: { asset: asset._id },
        });
    }

    alertBadgeClasses(asset: FleetAsset): string {
        if (asset.alertCounts?.critical)
            return 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800/60';

        if (asset.alertCounts?.warning)
            return 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/60';

        return 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300';
    }

    openAlertCount(asset: FleetAsset): number {
        const counts = asset.alertCounts;

        return (counts?.critical ?? 0) + (counts?.warning ?? 0) + (counts?.info ?? 0);
    }

    formatDate(value?: string | null): string {
        if (!value) return '-';

        const date = new Date(value);

        return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
    }

    private _reportFailure(key: string, error: unknown): void {
        const detail = (error as { error?: { message?: string; code?: string } })?.error;
        const code = detail?.code || '';

        if (`${code} ${detail?.message || ''}`.includes('fleet_asset_limit_reached')) {
            console.error('[SmartFleet]', key, error);
            this._snackBar
                .open(
                    this._transloco.translate('smartFleet.assets.limitReached'),
                    this._transloco.translate('smartFleet.assets.limitReachedAction'),
                    { duration: 8000 }
                )
                .onAction()
                .subscribe(() =>
                    void this._router.navigate(['/subscription-plans'], {
                        queryParams: { focus: 'smart-fleet' },
                    })
                );
            return;
        }

        const message =
            code.includes('fleet_asset_owner_docs_or_vin_required') ||
            String(detail?.message || '').includes('fleet_asset_owner_docs_or_vin_required')
                ? this._transloco.translate('smartFleet.assets.ownerDocsOrVinRequired')
                : this._transloco.translate(key);

        console.error('[SmartFleet]', key, error);

        this._snackBar.open(
            detail?.message && !code.includes('fleet_asset_owner_docs_or_vin_required')
                ? `${message}: ${detail.message}`
                : message,
            this._transloco.translate('smartFleet.dismiss'),
            { duration: 6000 }
        );
    }
}
