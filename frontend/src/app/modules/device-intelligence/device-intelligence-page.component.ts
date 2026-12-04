import { CommonModule } from '@angular/common';
import {
    Component,
    DestroyRef,
    ElementRef,
    OnInit,
    computed,
    inject,
    signal,
    viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FuseConfigService } from '@fuse/services/config';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { environment } from 'environments/environment';
import { DateTime } from 'luxon';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { buildNetworkShareChart, buildNewReturningChart } from './device-intelligence.charts';
import {
    emptyDeviceStats,
    sampleDeviceDetail,
    sampleDeviceList,
    sampleDeviceStats,
} from './device-intelligence.fixtures';
import { emptySetting } from './device-intelligence.normalize';
import { DeviceIntelligenceService } from './device-intelligence.service';
import type {
    DeviceDatePreset,
    DeviceDetail,
    DeviceFailure,
    DeviceListItem,
    DeviceListPage,
    DeviceProduct,
    DeviceSetting,
    DeviceStats,
} from './device-intelligence.types';
import { DeviceRequestError } from './device-intelligence.types';

type PagePhase = 'loading' | 'disabled' | 'unavailable' | 'error' | 'ready';
type TriFilter = 'all' | 'yes' | 'no';

const DATE_PRESETS: DeviceDatePreset[] = ['7d', '30d', '90d', 'all', 'custom'];
const KNOWN_EVENTS = new Set(['identify', 'login', 'signup', 'enroll', 'enrollment', 'seen']);
const KNOWN_KINDS = new Set(['login', 'signup', 'enrollment', 'enroll']);

/**
 * Devices section shared by Smart Access and Smart Enroll projects.
 * Route data supplies `product`, `projectsLink`, and `projectsTitleKey`.
 */
@Component({
    selector: 'app-device-intelligence',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterModule,
        MatButtonModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatPaginatorModule,
        MatProgressSpinnerModule,
        MatSlideToggleModule,
        MatSnackBarModule,
        NgApexchartsModule,
        TranslocoModule,
    ],
    templateUrl: './device-intelligence-page.component.html',
    styleUrl: './device-intelligence-page.component.scss',
})
export class DeviceIntelligencePageComponent implements OnInit {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _devices = inject(DeviceIntelligenceService);
    private _transloco = inject(TranslocoService);
    private _snack = inject(MatSnackBar);
    private _config = inject(FuseConfigService);
    private _destroyRef = inject(DestroyRef);
    private _request = 0;
    private _loadKey = '';
    private _pressedOutside = false;

    readonly drawer = viewChild<ElementRef<HTMLDialogElement>>('drawer');
    readonly datePresets = DATE_PRESETS;
    readonly pageSizeOptions = [10, 25, 50];

    product: DeviceProduct = 'smartAccess';
    projectId = '';
    projectsLink = '/smart-access/projects';
    projectsTitleKey = 'smartAccessProjects.title';

    phase = signal<PagePhase>('loading');
    refreshing = signal(false);
    projectName = signal<string | null>(null);
    setting = signal<DeviceSetting>(emptySetting());
    settingSaving = signal(false);
    stats = signal<DeviceStats | null>(null);
    list = signal<DeviceListPage | null>(null);
    statsProblem = signal<DeviceFailure | null>(null);
    listProblem = signal<DeviceFailure | null>(null);
    detail = signal<DeviceDetail | null>(null);
    detailProblem = signal<DeviceFailure | null>(null);
    detailLoading = signal(false);
    detailId = signal<string | null>(null);

    searchInput = '';
    multiFilter = signal<TriFilter>('all');
    vpnFilter = signal<TriFilter>('all');
    datePreset = signal<DeviceDatePreset>('30d');
    pageIndex = 0;
    pageSize = 10;
    rangeStart = new FormControl<DateTime | null>(null);
    rangeEnd = new FormControl<DateTime | null>(null);

    private _lang = signal('en');
    private _dark = signal(false);
    private _preview: string | null = null;
    /** Local override so the preview toggle can switch the explainer without a new query. */
    private _previewEnabled: boolean | null = null;
    private _searchTimer: ReturnType<typeof setTimeout> | null = null;

    readonly dailyChart = computed<ApexOptions | null>(() => {
        this._lang();
        const stats = this.stats();
        if (!stats?.newDevicesPerDay.length) return null;
        const locale = this._locale();
        return buildNewReturningChart(
            stats.newDevicesPerDay.map((point) => ({
                label: this._dayLabel(point.date, locale),
                newDevices: point.newDevices,
                returningDevices: point.returningDevices,
            })),
            this._dark(),
            {
                created: this._transloco.translate('deviceIntelligence.chart.new'),
                returning: this._transloco.translate('deviceIntelligence.chart.returning'),
            }
        );
    });

    readonly networkChart = computed<ApexOptions | null>(() => {
        this._lang();
        const stats = this.stats();
        if (!stats || stats.uniqueDevices <= 0) return null;
        const separate = stats.vpnShare > 0 || stats.hostingShare > 0;
        const vpn = separate
            ? Math.round(stats.vpnShare * stats.uniqueDevices)
            : stats.vpnOrHostingDevices > 0
              ? stats.vpnOrHostingDevices
              : Math.round(stats.vpnOrHostingShare * stats.uniqueDevices);
        const hosting = separate ? Math.round(stats.hostingShare * stats.uniqueDevices) : 0;
        const clear = Math.max(0, stats.uniqueDevices - vpn - hosting);
        return buildNetworkShareChart(
            [
                {
                    label: this._transloco.translate(
                        separate
                            ? 'deviceIntelligence.chart.vpn'
                            : 'deviceIntelligence.chart.vpnOrHosting'
                    ),
                    value: vpn,
                },
                {
                    label: this._transloco.translate('deviceIntelligence.chart.hosting'),
                    value: hosting,
                },
                {
                    label: this._transloco.translate('deviceIntelligence.chart.clear'),
                    value: clear,
                },
            ],
            this._dark()
        );
    });

    readonly maxBreakdown = computed(() => {
        const stats = this.stats();
        if (!stats) return 1;
        return Math.max(
            1,
            ...stats.browsers.map((row) => row.count),
            ...stats.operatingSystems.map((row) => row.count)
        );
    });

    ngOnInit(): void {
        this._transloco.langChanges$
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((lang) => this._lang.set(lang));
        this._config.config$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((config) => {
            const scheme = config?.scheme;
            if (scheme === 'dark') this._dark.set(true);
            else if (scheme === 'light') this._dark.set(false);
            else this._dark.set(document.body.classList.contains('dark'));
        });

        this._route.paramMap.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
            const data = this._route.snapshot.data;
            this.product = data['product'] === 'smartEnroll' ? 'smartEnroll' : 'smartAccess';
            this.projectsLink = data['projectsLink'] || this.projectsLink;
            this.projectsTitleKey = data['projectsTitleKey'] || this.projectsTitleKey;
            this.projectId = params.get('projectId') || '';
            this._syncFromUrl(true);
        });

        this._route.queryParamMap
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => this._syncFromUrl(false));
    }

    onSearchInput(): void {
        if (this._searchTimer) clearTimeout(this._searchTimer);
        this._searchTimer = setTimeout(() => {
            this.pageIndex = 0;
            this.load();
        }, 300);
    }

    onMultiChange(value: TriFilter): void {
        this.multiFilter.set(value);
        this.pageIndex = 0;
        this.load();
    }

    onVpnChange(value: TriFilter): void {
        this.vpnFilter.set(value);
        this.pageIndex = 0;
        this.load();
    }

    setPreset(preset: DeviceDatePreset): void {
        this.datePreset.set(preset);
        if (preset !== 'custom') {
            this.pageIndex = 0;
            this.load();
        }
    }

    onCustomRangeChange(): void {
        if (this.datePreset() !== 'custom') return;
        this.pageIndex = 0;
        this.load();
    }

    clearFilters(): void {
        this.searchInput = '';
        this.multiFilter.set('all');
        this.vpnFilter.set('all');
        this.datePreset.set('30d');
        this.rangeStart.setValue(null);
        this.rangeEnd.setValue(null);
        this.pageIndex = 0;
        this.load();
    }

    onPage(event: PageEvent): void {
        this.pageIndex = event.pageIndex;
        this.pageSize = event.pageSize;
        this.load();
    }

    activeFilterCount(): number {
        let count = 0;
        if (this.searchInput.trim()) count += 1;
        if (this.multiFilter() !== 'all') count += 1;
        if (this.vpnFilter() !== 'all') count += 1;
        if (this.datePreset() !== '30d') count += 1;
        return count;
    }

    openDevice(row: DeviceListItem): void {
        void this._router.navigate([], {
            relativeTo: this._route,
            queryParams: { device: row.id },
            queryParamsHandling: 'merge',
        });
    }

    closeDetail(): void {
        const dialog = this.drawer()?.nativeElement;
        if (dialog?.open) {
            dialog.close();
            return;
        }
        this._clearDeviceQuery();
    }

    onDrawerClose(): void {
        this.detailId.set(null);
        this._clearDeviceQuery();
    }

    onDrawerClick(event: MouseEvent): void {
        if (event.target === this.drawer()?.nativeElement) this.closeDetail();
    }

    onDrawerPointerDown(event: PointerEvent): void {
        this._pressedOutside = this._outsideDialog(event);
    }

    onDrawerPointerUp(event: PointerEvent): void {
        if (this._pressedOutside && this._outsideDialog(event)) this.closeDetail();
        this._pressedOutside = false;
    }

    onToggle(event: MatSlideToggleChange): void {
        const current = this.setting();
        if (this.settingSaving()) {
            event.source.checked = current.enabled;
            return;
        }
        const next = event.checked;
        if (this._preview) {
            this._previewEnabled = next;
            this.setting.set({ enabled: next });
            this.load();
            return;
        }
        this.settingSaving.set(true);
        this._devices.updateSetting(this.projectId, this.product, next).subscribe({
            next: (setting) => {
                this.setting.set(setting);
                this.settingSaving.set(false);
                this._snack.open(
                    this._transloco.translate('deviceIntelligence.toggleSaved'),
                    this._transloco.translate('close'),
                    {
                        duration: 2200,
                    }
                );
                this.load();
            },
            error: () => {
                event.source.checked = current.enabled;
                this.settingSaving.set(false);
                this._snack.open(
                    this._transloco.translate('deviceIntelligence.toggleError'),
                    this._transloco.translate('close'),
                    {
                        duration: 3200,
                    }
                );
            },
        });
    }

    retry(): void {
        this.load();
    }

    formatWhen(value: string | null): string {
        if (!value) return '—';
        const parsed = DateTime.fromISO(value);
        if (!parsed.isValid) return value;
        return parsed.setLocale(this._locale()).toFormat('dd LLL yyyy, HH:mm');
    }

    shareLabel(share: number): string {
        return `${Math.round(share * 100)}%`;
    }

    barWidth(count: number): number {
        return Math.max(0, Math.min(100, Math.round((count / this.maxBreakdown()) * 100)));
    }

    eventLabel(type: string, fallback: string | null): string {
        const key = type.toLowerCase();
        if (KNOWN_EVENTS.has(key))
            return this._transloco.translate(
                `deviceIntelligence.detail.event.${key === 'enroll' ? 'enrollment' : key}`
            );
        return fallback || type;
    }

    kindLabel(kind: string | null): string {
        if (!kind) return '';
        const key = kind.toLowerCase();
        if (!KNOWN_KINDS.has(key)) return kind;
        return this._transloco.translate(
            `deviceIntelligence.detail.identityKind.${key === 'enroll' ? 'enrollment' : key}`
        );
    }

    networkKey(row: { vpn: boolean; hosting: boolean; tor: boolean }): string {
        if (row.tor) return 'deviceIntelligence.network.tor';
        if (row.vpn) return 'deviceIntelligence.network.vpn';
        if (row.hosting) return 'deviceIntelligence.network.hosting';
        return 'deviceIntelligence.network.clear';
    }

    load(): void {
        if (!this.projectId) {
            this.phase.set('error');
            return;
        }
        const token = ++this._request;
        const first = this.phase() === 'loading' || this.list() === null;
        if (first) this.phase.set('loading');
        else this.refreshing.set(true);

        if (this._preview) {
            this._applyPreview(token);
            return;
        }

        this._devices
            .readContext(this.projectId, this.product)
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((context) => {
                if (token !== this._request) return;
                this.projectName.set(context.projectName);
                this.setting.set(context.setting);
                if (!context.setting.enabled) {
                    this.phase.set('disabled');
                    this.stats.set(null);
                    this.list.set(null);
                    this.refreshing.set(false);
                    return;
                }
                this._loadDevices(token);
            });
    }

    private _loadDevices(token: number): void {
        const range = this._range();
        const tri = (value: TriFilter): boolean | undefined =>
            value === 'all' ? undefined : value === 'yes';
        forkJoin({
            stats: this._devices
                .stats({ project: this.projectId, product: this.product, ...range })
                .pipe(catchError((error) => of(error))),
            list: this._devices
                .list({
                    project: this.projectId,
                    product: this.product,
                    ...range,
                    search: this.searchInput.trim() || undefined,
                    multiIdentity: tri(this.multiFilter()),
                    vpn: tri(this.vpnFilter()),
                    page: this.pageIndex + 1,
                    limit: this.pageSize,
                })
                .pipe(catchError((error) => of(error))),
        })
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((result) => {
                if (token !== this._request) return;
                this._applyPayload(result.stats, result.list);
            });
    }

    private _syncFromUrl(projectChanged: boolean): void {
        const preview = this._route.snapshot.queryParamMap.get('preview');
        this._preview = !environment.production && preview ? preview : null;
        const key = `${this.projectId}|${this.product}|${this._preview ?? ''}`;
        if (projectChanged || key !== this._loadKey) {
            this._loadKey = key;
            this._previewEnabled = null;
            this.pageIndex = 0;
            this.detail.set(null);
            this.load();
        }
        this._syncDrawer(this._route.snapshot.queryParamMap.get('device'));
    }

    private _syncDrawer(deviceId: string | null): void {
        if (!deviceId) {
            const dialog = this.drawer()?.nativeElement;
            if (dialog?.open) dialog.close();
            this.detailId.set(null);
            return;
        }
        if (this.detailId() === deviceId && (this.detail() || this.detailLoading())) {
            this._showDrawer();
            return;
        }
        this.detailId.set(deviceId);
        this.detail.set(null);
        this.detailProblem.set(null);
        this.detailLoading.set(true);
        this._showDrawer();
        if (this._preview) {
            const sample = this._preview === 'sample' ? sampleDeviceDetail(deviceId) : null;
            this.detail.set(sample);
            this.detailProblem.set(sample ? null : 'notFound');
            this.detailLoading.set(false);
            return;
        }
        this._devices.get(deviceId, this.projectId, this.product).subscribe({
            next: (detail) => {
                if (this.detailId() !== deviceId) return;
                this.detail.set(detail);
                this.detailLoading.set(false);
            },
            error: (error: unknown) => {
                if (this.detailId() !== deviceId) return;
                this.detailProblem.set(error instanceof DeviceRequestError ? error.kind : 'failed');
                this.detailLoading.set(false);
            },
        });
    }

    private _showDrawer(): void {
        queueMicrotask(() => {
            const dialog = this.drawer()?.nativeElement;
            if (dialog && !dialog.open && this.detailId()) dialog.showModal();
        });
    }

    private _applyPreview(token: number): void {
        const name = this.product === 'smartEnroll' ? 'Andes Enroll' : 'Norte Access';
        this.projectName.set(name);
        const enabled =
            this._previewEnabled ??
            (this._preview !== 'disabled' &&
                this._preview !== 'error' &&
                this._preview !== 'unavailable');
        this.setting.set({ enabled });
        if (this._preview === 'error' && this._previewEnabled === null) {
            this.phase.set('error');
            this.refreshing.set(false);
            return;
        }
        if (this._preview === 'unavailable' && this._previewEnabled === null) {
            this.phase.set('unavailable');
            this.refreshing.set(false);
            return;
        }
        if (!enabled) {
            this.phase.set('disabled');
            this.refreshing.set(false);
            return;
        }
        if (token !== this._request) return;
        if (this._preview === 'empty') {
            this.stats.set(emptyDeviceStats());
            this.list.set({ items: [], total: 0, page: 1, limit: this.pageSize, enabled: true });
        } else {
            this.stats.set(sampleDeviceStats());
            const page = sampleDeviceList();
            const start = this.pageIndex * this.pageSize;
            this.list.set({
                ...page,
                items: page.items.slice(start, start + this.pageSize),
                page: this.pageIndex + 1,
                limit: this.pageSize,
            });
        }
        this.statsProblem.set(null);
        this.listProblem.set(null);
        this.phase.set('ready');
        this.refreshing.set(false);
    }

    private _applyPayload(
        stats: DeviceStats | DeviceRequestError,
        list: DeviceListPage | DeviceRequestError
    ): void {
        this.refreshing.set(false);
        const statsError = stats instanceof DeviceRequestError ? stats : null;
        const listError = list instanceof DeviceRequestError ? list : null;
        const flaggedOff =
            !this.setting().enabled ||
            statsError?.kind === 'disabled' ||
            listError?.kind === 'disabled' ||
            (!(stats instanceof DeviceRequestError) && stats.enabled === false);
        if (flaggedOff) {
            this.phase.set('disabled');
            this.stats.set(null);
            this.list.set(null);
            return;
        }
        if (statsError && listError) {
            this.phase.set(
                statsError.kind === 'unavailable' && listError.kind === 'unavailable'
                    ? 'unavailable'
                    : 'error'
            );
            return;
        }
        this.stats.set(stats instanceof DeviceRequestError ? null : stats);
        this.list.set(list instanceof DeviceRequestError ? null : list);
        this.statsProblem.set(statsError?.kind ?? null);
        this.listProblem.set(listError?.kind ?? null);
        this.phase.set('ready');
    }

    private _range(): { from?: string; to?: string } {
        const preset = this.datePreset();
        if (preset === 'all') return {};
        const now = DateTime.local();
        if (preset === 'custom') {
            const from = this.rangeStart.value?.startOf('day');
            const to = this.rangeEnd.value?.endOf('day');
            return {
                from: from?.isValid ? (from.toUTC().toISO() ?? undefined) : undefined,
                to: to?.isValid ? (to.toUTC().toISO() ?? undefined) : undefined,
            };
        }
        const days = preset === '7d' ? 7 : preset === '90d' ? 90 : 30;
        const from = now.minus({ days }).startOf('day');
        return {
            from: from.toUTC().toISO() ?? undefined,
            to: now.endOf('day').toUTC().toISO() ?? undefined,
        };
    }

    private _locale(): string {
        return this._lang() === 'es' ? 'es' : 'en';
    }

    private _dayLabel(value: string, locale: string): string {
        const parsed = DateTime.fromISO(value);
        return parsed.isValid ? parsed.setLocale(locale).toFormat('d LLL') : value;
    }

    private _clearDeviceQuery(): void {
        if (!this._route.snapshot.queryParamMap.get('device')) return;
        void this._router.navigate([], {
            relativeTo: this._route,
            queryParams: { device: null },
            queryParamsHandling: 'merge',
        });
    }

    private _outsideDialog(event: PointerEvent): boolean {
        const dialog = this.drawer()?.nativeElement;
        if (!dialog) return false;
        const rect = dialog.getBoundingClientRect();
        return (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        );
    }
}
