import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    DestroyRef,
    effect,
    inject,
    OnInit,
    signal,
    ViewEncapsulation,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { SmartReportService } from 'app/modules/smart-batch/smart-report.service';
import {
    FleetCountryChoice,
    getFleetCountryFlag,
    mergeFleetCountries,
} from '../fleet-country.util';
import { FleetNavComponent } from '../fleet-nav.component';
import {
    FleetAlert,
    FleetAlertDelivery,
    FleetAsset,
    FleetAvailableCheck,
    FleetCheckType,
    FleetSavedReport,
    FleetSnapshot,
    FleetWatchRule,
    savedReportsOf,
    SmartFleetService,
} from '../smart-fleet.service';
import { FleetAssetDrawerComponent, FleetAssetSavedEvent } from './fleet-asset-drawer.component';
import { findDriversForVehicle, findVehicleForDriver } from './fleet-asset-drawer.util';
import { fleetReportFileName, pdfBlobFromResponse } from './fleet-vehicle-report.util';

type DetailTab = 'report' | 'pdfs' | 'timeline' | 'alerts' | 'rules' | 'inspect';
type DispatchStatus = 'compliant' | 'expiring' | 'grounded' | 'unchecked';

interface ReportRow {
    labelKey: string;
    value: string;
    variant: 'ok' | 'warning' | 'critical' | 'neutral';
}

interface ReportSection {
    checkType: FleetCheckType | string;
    observedAt?: string;
    isSuccessful: boolean;
    error?: string | null;
    rows: ReportRow[];
    listTitle?: string;
    list?: Record<string, unknown>[];
}

interface FieldDef {
    keys: string[];
    labelKey: string;
}

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const ALERT_TYPE_KEY_OVERRIDES: Record<string, string> = {
    fine_amount_changed: 'smartFleet.alerts.type_comparendo_amount_changed',
};

const OK_THRESHOLD_STATUSES: Record<string, string[]> = {
    soat: ['VIGENTE'],
    rtm: ['APROBADA', 'VIGENTE'],
    driver_license: ['ACTIVA', 'VIGENTE'],
};

const CRITICAL_STATUS_VALUES = new Set([
    'VENCIDO',
    'VENCIDA',
    'NO VIGENTE',
    'SUSPENDIDA',
    'SUSPENDIDO',
    'CANCELADA',
    'INACTIVA',
    'RECHAZADA',
]);

const OK_STATUS_VALUES = new Set(['VIGENTE', 'APROBADA', 'ACTIVA', 'ACTIVO']);

const FIELD_MAP: Record<string, FieldDef[]> = {
    soat: [
        { keys: ['policyNumber', 'id'], labelKey: 'smartFleet.field.policyNumber' },
        { keys: ['insurer', 'issuer'], labelKey: 'smartFleet.field.insurer' },
        { keys: ['issuedAt'], labelKey: 'smartFleet.field.issuedAt' },
        { keys: ['expiresAt'], labelKey: 'smartFleet.field.expiresAt' },
        { keys: ['status'], labelKey: 'smartFleet.field.status' },
    ],
    rtm: [
        { keys: ['certificateNumber', 'id'], labelKey: 'smartFleet.field.certificateNumber' },
        { keys: ['facility', 'issuer'], labelKey: 'smartFleet.field.facility' },
        { keys: ['issuedAt'], labelKey: 'smartFleet.field.issuedAt' },
        { keys: ['expiresAt'], labelKey: 'smartFleet.field.expiresAt' },
        { keys: ['status'], labelKey: 'smartFleet.field.status' },
    ],
    comparendos: [
        { keys: ['total', 'count'], labelKey: 'smartFleet.field.ticketCount' },
        { keys: ['totalAmount'], labelKey: 'smartFleet.field.totalAmount' },
    ],
    ownership: [
        { keys: ['ownerCount'], labelKey: 'smartFleet.field.ownerCount' },
        { keys: ['primaryOwner'], labelKey: 'smartFleet.field.primaryOwner' },
    ],
    claims: [{ keys: ['total', 'count'], labelKey: 'smartFleet.field.claimCount' }],
    driver_license: [
        { keys: ['fullName'], labelKey: 'smartFleet.field.fullName' },
        { keys: ['driverStatus'], labelKey: 'smartFleet.field.driverStatus' },
        { keys: ['documentNumber', 'id'], labelKey: 'smartFleet.drivers.documentNumber' },
        { keys: ['category'], labelKey: 'smartFleet.field.category' },
        { keys: ['issuedAt'], labelKey: 'smartFleet.field.issuedAt' },
        { keys: ['expiresAt'], labelKey: 'smartFleet.field.expiresAt' },
        { keys: ['status'], labelKey: 'smartFleet.field.status' },
        { keys: ['restrictions'], labelKey: 'smartFleet.field.restrictions' },
    ],
    driver_fines: [
        { keys: ['total', 'count'], labelKey: 'smartFleet.field.ticketCount' },
        { keys: ['totalAmount'], labelKey: 'smartFleet.field.totalAmount' },
    ],
};

@Component({
    selector: 'fleet-asset-detail',
    standalone: true,
    imports: [
        CommonModule,
        TranslocoModule,
        RouterModule,
        MatButtonModule,
        MatIconModule,
        MatTooltipModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
        FleetNavComponent,
        FleetAssetDrawerComponent,
    ],
    templateUrl: './fleet-asset-detail.component.html',
    encapsulation: ViewEncapsulation.None,
    styles: [
        `
            .fleet-detail-tablist {
                display: flex;
                flex-wrap: nowrap;
                align-items: center;
                gap: 0.25rem;
                overflow-x: auto;
                overscroll-behavior-x: contain;
                scrollbar-width: none;
            }

            .fleet-detail-tablist::-webkit-scrollbar {
                display: none;
            }

            .fleet-detail-tab {
                position: relative;
                display: inline-flex;
                align-items: center;
                gap: 0.375rem;
                flex: 0 0 auto;
                padding: 0.7rem 0.875rem;
                font-size: 0.8125rem;
                font-weight: 500;
                white-space: nowrap;
                color: rgb(113 113 122);
                transition: color 150ms ease;
                cursor: pointer;
            }

            .fleet-detail-tab::after {
                content: '';
                position: absolute;
                inset-inline: 0.5rem;
                inset-block-end: 0;
                block-size: 2px;
                border-radius: 9999px;
                background-color: transparent;
                transition: background-color 150ms ease;
            }

            .fleet-detail-tab:hover {
                color: rgb(24 24 27);
            }

            .fleet-detail-tab[aria-selected='true'] {
                color: rgb(24 24 27);
                font-weight: 600;
            }

            .fleet-detail-tab[aria-selected='true']::after {
                background-color: #18181b;
            }

            .dark .fleet-detail-tab {
                color: rgb(161 161 170);
            }

            .dark .fleet-detail-tab:hover {
                color: rgb(250 250 250);
            }

            .dark .fleet-detail-tab[aria-selected='true'] {
                color: rgb(255 255 255);
            }

            .dark .fleet-detail-tab[aria-selected='true']::after {
                background-color: #fafafa;
            }
        `,
    ],
})
export class FleetAssetDetailComponent implements OnInit {
    private _fleetService = inject(SmartFleetService);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _transloco = inject(TranslocoService);
    private _snackBar = inject(MatSnackBar);
    private _reports = inject(SmartReportService);
    private _destroyRef = inject(DestroyRef);
    private _lastSandboxRevision = 0;

    assetId = signal<string>('');
    asset = signal<FleetAsset | null>(null);
    snapshots = signal<FleetSnapshot[]>([]);
    alerts = signal<FleetAlert[]>([]);
    rules = signal<FleetWatchRule[]>([]);
    fleetDirectory = signal<FleetAsset[]>([]);
    groupNames = signal<string[]>([]);
    availableChecks = signal<FleetAvailableCheck[]>([]);
    countryOptions = signal<FleetCountryChoice[]>(mergeFleetCountries([{ code: 'co', available: true }]));

    isLoading = signal(false);
    isChecking = signal(false);
    showEditForm = signal(false);

    readonly allTabs: DetailTab[] = ['report', 'pdfs', 'timeline', 'alerts', 'rules', 'inspect'];
    activeTab = signal<DetailTab>('report');

    isDriver = computed(() => this.asset()?.type === 'driver');

    visibleTabs = computed<DetailTab[]>(() =>
        this.isDriver() ? ['report', 'timeline', 'alerts', 'rules', 'inspect'] : this.allTabs
    );

    driverDocLabel = computed(() => {
        const current = this.asset();

        if (!current?.ownerDocumentNumber) return '-';

        return `${current.ownerDocumentType || 'ID'} ${current.ownerDocumentNumber}`.trim();
    });

    licenseCategory = computed(() => {
        const current = this.asset();
        const metaCat = current?.metadata?.['licenseCategory'];

        if (typeof metaCat === 'string' && metaCat.trim()) return metaCat.trim().toUpperCase();

        const stateCat = current?.lastKnownState?.['driver_license']?.['category'];

        return typeof stateCat === 'string' && stateCat.trim() ? stateCat.trim().toUpperCase() : null;
    });

    assignedPlate = computed(() => {
        const raw = this.asset()?.metadata?.['assignedPlate'];

        return typeof raw === 'string' && raw.trim() ? raw.trim().toUpperCase() : null;
    });

    /** Drivers whose `metadata.assignedPlate` matches this vehicle's plate. */
    linkedDrivers = computed(() => {
        const current = this.asset();

        if (!current || current.type === 'driver') return [];

        return findDriversForVehicle(current, this.fleetDirectory());
    });

    /** Fleet vehicle matching this driver's `metadata.assignedPlate` (if in fleet). */
    linkedVehicle = computed(() => {
        const current = this.asset();

        if (!current || current.type !== 'driver') return null;

        return findVehicleForDriver(current, this.fleetDirectory());
    });

    headerTitle = computed(() => {
        const current = this.asset();

        if (!current) return '-';

        if (current.type === 'driver') {
            return current.nickname?.trim() || this.driverDocLabel();
        }

        return current.plate || current.vin || '-';
    });

    dispatchStatus = computed<DispatchStatus>(() => {
        const current = this.asset();

        if (!current) return 'unchecked';

        const type = current.type === 'driver' ? 'driver' : 'vehicle';
        const state = current.lastKnownState ?? {};
        const thresholdChecks = type === 'driver' ? ['driver_license'] : ['soat', 'rtm'];
        const deltaChecks = type === 'driver' ? ['driver_fines'] : ['comparendos', 'ownership', 'claims'];

        let hasThresholdSignal = false;
        let isGrounded = (current.alertCounts?.critical ?? 0) > 0;
        let isExpiring = (current.alertCounts?.warning ?? 0) > 0;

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
    });

    savedReports = computed(() => savedReportsOf(this.asset()));
    downloadingReport = signal<string | null>(null);

    report = computed<ReportSection[]>(() => {
        const newest = new Map<string, FleetSnapshot>();

        for (const snapshot of this.snapshots()) {
            if (!newest.has(snapshot.checkType)) newest.set(snapshot.checkType, snapshot);
        }

        return [...newest.values()].map((snapshot) => this._buildSection(snapshot));
    });

    openAlerts = computed(() => this.alerts().filter((alert) => !alert.acknowledgedAt));

    activeRules = computed(() => this.rules().filter((rule) => rule.isActive !== false));

    scheduleHint = computed(() => {
        const active = this.activeRules();

        if (!active.length) {
            return this._transloco.translate('smartFleet.detail.scheduleNoRules');
        }

        const labels = [
            ...new Set(
                active.map((rule) => {
                    if (rule.frequency === 'custom' && rule.intervalDays) {
                        return this._transloco.translate('smartFleet.rules.customFrequencySummary', {
                            days: rule.intervalDays,
                        });
                    }

                    return this._transloco.translate(`smartFleet.frequency.${rule.frequency || 'weekly'}`);
                })
            ),
        ];

        return this._transloco.translate('smartFleet.detail.scheduleHint', {
            frequencies: labels.join(', '),
            count: active.length,
        });
    });

    inspectPayload = computed(() => {
        const newestByType: Record<string, FleetSnapshot> = {};

        for (const snapshot of this.snapshots()) {
            if (!newestByType[snapshot.checkType]) newestByType[snapshot.checkType] = snapshot;
        }

        return {
            asset: {
                id: this.asset()?._id,
                type: this.asset()?.type || 'vehicle',
                plate: this.asset()?.plate,
                ownerDocumentType: this.asset()?.ownerDocumentType,
                ownerDocumentNumber: this.asset()?.ownerDocumentNumber,
                country: this.asset()?.country,
                nextCheckAt: this.asset()?.nextCheckAt,
                lastCheckedAt: this.asset()?.lastCheckedAt,
                lastKnownState: this.asset()?.lastKnownState ?? {},
            },
            rules: this.rules().map((rule) => ({
                id: rule._id,
                checkType: rule.checkType,
                featureCode: rule.featureCode,
                frequency: rule.frequency,
                channels: rule.channels,
                isActive: rule.isActive,
                thresholdDays: rule.thresholdDays,
                webhookUrl: rule.webhookUrl,
            })),
            newestSnapshots: Object.fromEntries(
                Object.entries(newestByType).map(([checkType, snapshot]) => [
                    checkType,
                    {
                        featureCode: snapshot.featureCode,
                        fingerprint: snapshot.fingerprint,
                        creditsSpent: snapshot.creditsSpent,
                        observedAt: snapshot.observedAt,
                        isSuccessful: snapshot.isSuccessful,
                        error: snapshot.error,
                        normalized: snapshot.normalized,
                    },
                ])
            ),
        };
    });

    constructor() {
        effect(() => {
            const revision = this._fleetService.sandboxRevision();

            if (revision > 0 && revision !== this._lastSandboxRevision) {
                this._lastSandboxRevision = revision;

                if (this.assetId()) {
                    this._load();
                }
            }
        });
    }

    ngOnInit(): void {
        this._loadCountries();
        this._loadAvailableChecks();
        this._loadDirectoryAndGroups();

        this._route.paramMap
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((params) => {
                const id = params.get('id') ?? '';

                this.assetId.set(id);
                this.activeTab.set('report');
                this.showEditForm.set(this._route.snapshot.queryParamMap.get('edit') === '1');
                if (id) {
                    this._load();
                }
            });
    }

    setActiveTab(tab: DetailTab): void {
        this.activeTab.set(tab);
    }

    onTabKeydown(event: KeyboardEvent): void {
        const tabs = this.visibleTabs();
        const currentIndex = tabs.indexOf(this.activeTab());

        if (currentIndex === -1) return;

        let nextIndex = -1;

        if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex === -1) return;

        event.preventDefault();
        const nextTab = tabs[nextIndex];
        this.setActiveTab(nextTab);

        if (typeof document !== 'undefined') {
            const el = document.getElementById(`fleet-detail-tab-${nextTab}`);

            el?.focus();
            el?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
    }

    dispatchBadgeClasses(status: DispatchStatus): string {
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

    dispatchBadgeIcon(status: DispatchStatus): string {
        switch (status) {
            case 'compliant':
                return 'verified';
            case 'expiring':
                return 'schedule';
            case 'grounded':
                return 'block';
            default:
                return 'hourglass_empty';
        }
    }

    dispatchBadgeKey(status: DispatchStatus): string {
        switch (status) {
            case 'compliant':
                return 'smartFleet.assets.statusCompliant';
            case 'expiring':
                return 'smartFleet.dashboard.readinessExpiringSoon';
            case 'grounded':
                return 'smartFleet.assets.statusGrounded';
            default:
                return 'smartFleet.dashboard.readinessNoData';
        }
    }

    alertTitle(alert: FleetAlert): string {
        const key = ALERT_TYPE_KEY_OVERRIDES[alert.type] ?? `smartFleet.alerts.type_${alert.type}`;
        const translated = this._transloco.translate(key);

        return translated && translated !== key ? translated : alert.title;
    }

    getCountryFlag(country?: string | null): string {
        return getFleetCountryFlag(country);
    }

    countryLabel(code?: string | null): string {
        return this._transloco.translate(`smartFleet.countries.${code || 'co'}`);
    }

    openEdit(): void {
        if (!this.asset()) return;

        this.showEditForm.set(true);
    }

    cancelEdit(): void {
        this.showEditForm.set(false);
    }

    onDrawerSaved(event: FleetAssetSavedEvent): void {
        this.asset.set(event.asset);
        this.showEditForm.set(false);
        this._loadDirectoryAndGroups();
    }

    onGroupCreated(name: string): void {
        this.groupNames.update((list) =>
            list.includes(name) ? list : [...list, name].sort((a, b) => a.localeCompare(b))
        );
    }

    private _loadCountries(): void {
        this._fleetService.getCountries().subscribe({
            next: (response) => {
                this.countryOptions.set(mergeFleetCountries(response.data?.countries ?? []));
            },
            error: () => {
                this.countryOptions.set(mergeFleetCountries([{ code: 'co', available: true }]));
            },
        });
    }

    private _loadAvailableChecks(): void {
        this._fleetService.getAvailableChecks('co').subscribe({
            next: (response) => this.availableChecks.set(response.data?.checks ?? []),
            error: () => {},
        });
    }

    private _loadDirectoryAndGroups(): void {
        this._fleetService.listAssets(200).subscribe({
            next: (res) => this.fleetDirectory.set(res.data ?? []),
            error: () => {},
        });

        this._fleetService.listGroups().subscribe({
            next: (res) => {
                const names = (res.data ?? []).map((g) => g.name).filter(Boolean);

                this.groupNames.set([...new Set(names)].sort((a, b) => a.localeCompare(b)));
            },
            error: () => {},
        });
    }

    checkNow(): void {
        this.isChecking.set(true);

        this._fleetService.checkAssetNow(this.assetId()).subscribe({
            next: (response) => {
                this.isChecking.set(false);

                const types = response.data?.checkTypes?.length ?? 0;
                const message = response.data?.settled
                    ? this._transloco.translate('smartFleet.assets.checkCompleted', { count: types })
                    : this._transloco.translate('smartFleet.assets.checkQueued');

                this._snackBar.open(message, undefined, { duration: 5000 });
                this._load();
                this.activeTab.set('report');
            },
            error: (err) => {
                this.isChecking.set(false);
                console.error('[SmartFleet] checkNow error', err);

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

                this._snackBar.open(
                    key
                        ? this._transloco.translate(`smartFleet.assets.checkSkipped.${key}`)
                        : this._transloco.translate('smartFleet.assets.checkFailed'),
                    this._transloco.translate('smartFleet.dismiss'),
                    { duration: 7000 }
                );
            },
        });
    }

    reportKey(report: FleetSavedReport): string {
        return `${report.reportId}:${report.rowIndex}`;
    }

    async downloadSavedReport(report: FleetSavedReport): Promise<void> {
        const asset = this.asset();

        if (!asset || this.downloadingReport()) return;

        this.downloadingReport.set(this.reportKey(report));

        try {
            const pdf = await pdfBlobFromResponse(
                await firstValueFrom(this._reports.downloadReport(report.reportId, report.rowIndex))
            );

            if (!pdf) throw new Error('pdf');

            const url = URL.createObjectURL(pdf);
            const anchor = document.createElement('a');

            anchor.href = url;
            anchor.download = fleetReportFileName(asset, report.templateName);
            anchor.click();
            setTimeout(() => URL.revokeObjectURL(url), 2000);
        } catch (err) {
            console.error('[SmartFleet] download saved report error', err);
            this._snackBar.open(this._transloco.translate('smartFleet.assets.reportFailed'), undefined, {
                duration: 4000,
            });
        } finally {
            this.downloadingReport.set(null);
        }
    }

    acknowledge(alert: FleetAlert): void {
        this._fleetService.acknowledgeAlert(alert._id!).subscribe({
            next: () => this._loadAlerts(),
            error: (err) => console.error('[SmartFleet] acknowledge error', err),
        });
    }

    severityClasses(severity: string): string {
        switch (severity) {
            case 'critical':
                return 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800/60';
            case 'warning':
                return 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/60';
            default:
                return 'bg-zinc-100 text-zinc-700 ring-1 ring-inset ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700/60';
        }
    }

    rowClasses(variant: ReportRow['variant']): string {
        switch (variant) {
            case 'critical':
                return 'text-rose-600 dark:text-rose-400';
            case 'warning':
                return 'text-blue-600 dark:text-blue-400';
            case 'ok':
                return 'text-emerald-600 dark:text-emerald-400';
            default:
                return 'text-zinc-900 dark:text-white';
        }
    }

    formatDate(value?: string | null): string {
        if (!value) return '-';

        const date = new Date(value);

        return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
    }

    deliverySummary(alert: FleetAlert): string {
        if (!alert.deliveries?.length) {
            return this._transloco.translate('smartFleet.detail.noDeliveries');
        }

        return alert.deliveries.map((delivery) => `${delivery.channel}: ${delivery.status}`).join(', ');
    }

    deliveryClasses(delivery: FleetAlertDelivery): string {
        switch (delivery.status) {
            case 'sent':
                return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300';
            case 'failed':
                return 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300';
            case 'skipped':
                return 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300';
            default:
                return 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300';
        }
    }

    createRuleLink(): string[] {
        return ['/smart-fleet/watch-rules'];
    }

    createRuleQuery(): Record<string, string> {
        return { asset: this.assetId(), create: '1' };
    }

    editRuleQuery(rule: FleetWatchRule): Record<string, string> {
        return { edit: rule._id! };
    }

    inspectJson(): string {
        return JSON.stringify(this.inspectPayload(), null, 2);
    }

    copyInspect(): void {
        void navigator.clipboard?.writeText(this.inspectJson()).then(() => {
            this._snackBar.open(this._transloco.translate('smartFleet.detail.inspectCopied'), undefined, {
                duration: 2000,
            });
        });
    }

    listColumns(rows?: Record<string, unknown>[]): string[] {
        if (!rows?.length) return [];

        return Object.keys(rows[0]).slice(0, 5);
    }

    cell(row: Record<string, unknown>, column: string): string {
        const value = row[column];

        if (value === null || value === undefined) return '-';

        if (typeof value === 'object') return JSON.stringify(value);

        return String(value);
    }

    snapshotSummary(snapshot: FleetSnapshot): string {
        if (snapshot.isSuccessful === false) return '';

        const normalized = (snapshot.normalized ?? {}) as Record<string, unknown>;
        const current =
            normalized['current'] && typeof normalized['current'] === 'object'
                ? (normalized['current'] as Record<string, unknown>)
                : null;

        if (
            snapshot.checkType === 'driver_license' ||
            snapshot.checkType === 'soat' ||
            snapshot.checkType === 'rtm'
        ) {
            const parts: string[] = [];
            const category = normalized['category'] ?? current?.['category'];
            const status = normalized['status'] ?? current?.['status'];
            const expiresAt = normalized['expiresAt'] ?? current?.['expiresAt'];

            if (category) parts.push(String(category));
            if (status) parts.push(String(status));
            if (expiresAt) {
                const date = new Date(String(expiresAt));

                parts.push(Number.isNaN(date.getTime()) ? String(expiresAt) : date.toLocaleDateString());
            }

            return parts.join(' · ');
        }

        if (snapshot.checkType === 'comparendos' || snapshot.checkType === 'driver_fines') {
            const count = Number(normalized['total'] ?? normalized['count'] ?? 0);
            const totalAmount = Number(normalized['totalAmount'] ?? 0);

            if (count === 0) return this._transloco.translate('smartFleet.assets.finesClearChip');

            const finesLabel = this._transloco.translate('smartFleet.assets.finesChip', { count });

            return totalAmount > 0 ? `${finesLabel} · ${totalAmount.toLocaleString()}` : finesLabel;
        }

        return '';
    }

    private _load(): void {
        this.isLoading.set(true);

        this._fleetService.getAsset(this.assetId()).subscribe({
            next: (response) => {
                this.asset.set(response.data);
                this.isLoading.set(false);

                if (response.data?.type === 'driver' && this.activeTab() === 'pdfs') {
                    this.activeTab.set('report');
                }
            },
            error: (err) => {
                this.isLoading.set(false);
                console.error('[SmartFleet] getAsset error', err);
            },
        });

        this._fleetService.getAssetTimeline(this.assetId(), { limit: 60 }).subscribe({
            next: (response) => {
                const payload = response.data;
                const snapshots = Array.isArray(payload) ? payload : (payload?.snapshots ?? []);

                this.snapshots.set(snapshots);
            },
            error: (err) => console.error('[SmartFleet] getAssetTimeline error', err),
        });

        this._loadAlerts();
        this._loadRules();
    }

    private _loadRules(): void {
        this._fleetService.getApplicableRules(this.assetId()).subscribe({
            next: (response) => this.rules.set(response.data?.rules ?? []),
            error: (err) => console.error('[SmartFleet] getApplicableRules error', err),
        });
    }

    ruleScopeLabel(rule: FleetWatchRule): string {
        const assetId = typeof rule.asset === 'string' ? rule.asset : rule.asset?._id || null;

        if (assetId) return this._transloco.translate('smartFleet.rules.scopeAsset');

        if (rule.group) return rule.group;

        return this._transloco.translate('smartFleet.rules.scopeFleet');
    }

    snapshotErrorText(snapshot: FleetSnapshot): string | null {
        const error = snapshot.error;

        if (!error) return null;

        return typeof error === 'string' ? error : error.message || null;
    }

    private _loadAlerts(): void {
        this._fleetService.getAlerts({ asset: this.assetId(), status: 'all', perPage: 50 }).subscribe({
            next: (response) => this.alerts.set(response.data ?? []),
            error: (err) => console.error('[SmartFleet] getAlerts error', err),
        });
    }

    private _variantForExpiry(value: unknown): ReportRow['variant'] {
        const timestamp = new Date(String(value)).getTime();

        if (Number.isNaN(timestamp)) return 'neutral';

        const days = Math.floor((timestamp - Date.now()) / MS_PER_DAY);

        if (days < 0) return 'critical';

        if (days <= 30) return 'warning';

        return 'ok';
    }

    private _variantForField(key: string, value: unknown, checkType: string): ReportRow['variant'] {
        if (key === 'expiresAt') return this._variantForExpiry(value);

        if (key === 'status' || key === 'driverStatus') {
            const upper = String(value).trim().toUpperCase();

            if (CRITICAL_STATUS_VALUES.has(upper)) return 'critical';
            if (OK_STATUS_VALUES.has(upper)) return 'ok';
        }

        if (
            (checkType === 'comparendos' || checkType === 'driver_fines') &&
            (key === 'total' || key === 'count' || key === 'totalAmount')
        ) {
            return Number(value) > 0 ? 'warning' : 'ok';
        }

        return 'neutral';
    }

    private _formatFieldValue(key: string, value: unknown): string {
        if (typeof value === 'object') return JSON.stringify(value);

        if (key === 'issuedAt' || key === 'expiresAt') {
            const date = new Date(String(value));

            if (!Number.isNaN(date.getTime())) return date.toLocaleDateString();
        }

        if (key === 'totalAmount' && typeof value === 'number') {
            return value.toLocaleString();
        }

        return String(value);
    }

    private _buildSection(snapshot: FleetSnapshot): ReportSection {
        const normalized = (snapshot.normalized ?? {}) as Record<string, unknown>;
        const current =
            normalized['current'] && typeof normalized['current'] === 'object'
                ? (normalized['current'] as Record<string, unknown>)
                : null;
        const fields = FIELD_MAP[snapshot.checkType] ?? [];

        const rows: ReportRow[] = [];

        for (const field of fields) {
            let matchedKey = field.keys[0];
            let value: unknown;

            for (const candidateKey of field.keys) {
                const candidate = normalized[candidateKey] ?? current?.[candidateKey];

                if (candidate !== null && candidate !== undefined && candidate !== '') {
                    matchedKey = candidateKey;
                    value = candidate;
                    break;
                }
            }

            if (value === undefined && snapshot.checkType === 'ownership') {
                const owners = Array.isArray(normalized['owners'])
                    ? (normalized['owners'] as Record<string, unknown>[])
                    : [];

                if (matchedKey === 'ownerCount' && owners.length) value = owners.length;
                if (matchedKey === 'primaryOwner' && owners[0]?.['fullName']) value = owners[0]['fullName'];
            }

            if (value === null || value === undefined || value === '') continue;

            rows.push({
                labelKey: field.labelKey,
                value: this._formatFieldValue(matchedKey, value),
                variant: this._variantForField(matchedKey, value, snapshot.checkType),
            });
        }

        const listKey = ['comparendos', 'owners', 'claims', 'items'].find(
            (key) => Array.isArray(normalized[key]) && (normalized[key] as unknown[]).length > 0
        );

        return {
            checkType: snapshot.checkType,
            observedAt: snapshot.observedAt,
            isSuccessful: snapshot.isSuccessful !== false,
            error: this.snapshotErrorText(snapshot),
            rows,
            listTitle: listKey,
            list: listKey ? (normalized[listKey] as Record<string, unknown>[]) : undefined,
        };
    }
}
