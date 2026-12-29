import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    OnDestroy,
    OnInit,
    computed,
    inject,
    signal,
    viewChild,
} from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { environment } from 'environments/environment';
import { DateTime } from 'luxon';
import { catchError, forkJoin, map, of, switchMap, tap } from 'rxjs';
import {
    SmartAccessDeveloperKitComponent,
    SmartAccessNavTarget,
} from '../developer-kit/smart-access-developer-kit.component';
import { normalizeProjectFlows, smartAccessLoginFlow } from '../login-flow.util';
import { SmartAccessProjectsService } from '../smart-access-projects.service';
import type {
    AccessProject,
    AccessProjectFlow,
    AppLoginListFilters,
    AppLoginRow,
    AuthDeviceRow,
    AuthRiskEventRow,
    AuthSessionRow,
    SmartAccessOidcClientConfig,
    SmartAccessWebhookConnectedEvent,
    SmartAccessWebhookSigningConfig,
    SmartAccessWebhookTestResult,
} from '../smart-access-projects.types';
import {
    EnrichedLoginRecord,
    SmartAccessDeveloperTab,
    buildEnrichedLoginRecord,
    resolveProjectDraftState,
    resolveRecordsViewState,
    resolveSmartAccessHostedUrl,
    resolveSmartAccessWebhookState,
    smartAccessRecordStatusClass,
} from './smart-access-records-guide.util';

import { AccessRefusedSignInsComponent } from './access-refused-sign-ins.component';
import { UnopenedProjectService } from 'app/core/projects/unopened-project.service';
/** Status filter — extend as backend enumerations are confirmed */
type LoginStatusOpt = string;

type DatePreset = 'all' | 'today' | 'thisWeek' | 'lastWeek' | 'thisMonth' | 'custom';

const STATUS_OPTIONS: Array<LoginStatusOpt | 'all'> = [
    'all',
    'STARTED',
    'ONGOING',
    'COMPLETED',
    'FAILED',
    'EXPIRED',
];

const DATE_PRESETS: DatePreset[] = ['all', 'today', 'thisWeek', 'lastWeek', 'thisMonth', 'custom'];

@Component({
    selector: 'smart-access-project-records',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        MatButtonModule,
        MatButtonToggleModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatPaginatorModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatSnackBarModule,
        TranslocoModule,
        AccessRefusedSignInsComponent,
        SmartAccessDeveloperKitComponent,
    ],
    templateUrl: './access-project-records.component.html',
    styleUrl: './access-project-records.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessProjectRecordsComponent implements OnInit, OnDestroy {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _unopened = inject(UnopenedProjectService);
    private _projectsService = inject(SmartAccessProjectsService);
    private _snackBar = inject(MatSnackBar);
    private _transloco = inject(TranslocoService);
    private _searchDebounce: ReturnType<typeof setTimeout> | null = null;
    private _stripCopyTimer: ReturnType<typeof setTimeout> | null = null;
    private _inspectorCopyTimer: ReturnType<typeof setTimeout> | null = null;

    kitDialog = viewChild<ElementRef<HTMLDialogElement>>('kitDialog');
    recordDialog = viewChild<ElementRef<HTMLDialogElement>>('recordDialog');
    drawerKit = viewChild<SmartAccessDeveloperKitComponent>('drawerKit');

    readonly statusOptions = STATUS_OPTIONS;
    readonly datePresets = DATE_PRESETS;

    dataSource = signal<AppLoginRow[]>([]);
    authSessions = signal<AuthSessionRow[]>([]);
    authRiskEvents = signal<AuthRiskEventRow[]>([]);
    authDevices = signal<AuthDeviceRow[]>([]);
    enrichedRecords = computed<EnrichedLoginRecord[]>(() => {
        const sessions = this.authSessions();
        const riskEvents = this.authRiskEvents();
        const devices = this.authDevices();
        return this.dataSource().map((row) => buildEnrichedLoginRecord(row, sessions, riskEvents, devices));
    });
    selectedRecord = signal<EnrichedLoginRecord | null>(null);
    inspectorCopiedKey = signal<string | null>(null);

    loading = signal(true);
    errorKey = signal<string | null>(null);
    projectId = '';
    project = signal<AccessProject | null>(null);
    projectName = computed(() => this.project()?.name ?? null);
    flow = computed<AccessProjectFlow | null>(() => smartAccessLoginFlow(this.project()));
    isDraft = computed(() => resolveProjectDraftState(this.project(), this.flow()));
    hostedUrl = computed(() => resolveSmartAccessHostedUrl(environment.kycBaseUrl, this.projectId));

    webhookSigning = signal<SmartAccessWebhookSigningConfig | null>(null);
    oidcConfig = signal<SmartAccessOidcClientConfig | null>(null);
    webhookSummary = computed(() => resolveSmartAccessWebhookState(this.webhookSigning(), this.flow()));

    drawerTab = signal<SmartAccessDeveloperTab>('hosted');
    testingWebhook = signal(false);
    rotatingSecret = signal(false);
    webhookTestResult = signal<SmartAccessWebhookTestResult | null>(null);
    stripCopied = signal(false);

    total = signal(0);
    readonly pageSizeOptions = [10, 25, 50];
    pageSize = 10;
    pageIndex = 0;

    searchInput = signal('');
    statusFilter = signal<LoginStatusOpt | 'all'>('all');
    datePreset = signal<DatePreset>('all');
    rangeStart = new FormControl<DateTime | null>(null);
    rangeEnd = new FormControl<DateTime | null>(null);
    sortDirection = signal<'asc' | 'desc'>('desc');

    activeFilterCount = computed(() => {
        let count = 0;
        if (this.searchInput().trim()) count += 1;
        if (this.statusFilter() !== 'all') count += 1;
        if (this.datePreset() !== 'all') count += 1;
        return count;
    });

    viewState = computed(() =>
        resolveRecordsViewState({
            loading: this.loading(),
            errorKey: this.errorKey(),
            total: this.total(),
            activeFilterCount: this.activeFilterCount(),
            rowCount: this.dataSource().length,
        })
    );

    ngOnInit(): void {
        this.projectId = this._route.snapshot.paramMap.get('projectId') ?? '';
        if (!this.projectId) {
            void this._router.navigate(['/smart-access/projects']);
            return;
        }
        this._loadProjectContext();
        this.fetchRecords();
    }

    ngOnDestroy(): void {
        if (this._searchDebounce) clearTimeout(this._searchDebounce);
        if (this._stripCopyTimer) clearTimeout(this._stripCopyTimer);
        if (this._inspectorCopyTimer) clearTimeout(this._inspectorCopyTimer);
    }

    onSearchInput(value: string): void {
        this.searchInput.set(value);
        if (this._searchDebounce) clearTimeout(this._searchDebounce);
        this._searchDebounce = setTimeout(() => {
            this._searchDebounce = null;
            this.pageIndex = 0;
            this.fetchRecords();
        }, 400);
    }

    onStatusChange(value: LoginStatusOpt | 'all'): void {
        this.statusFilter.set(value);
        this.pageIndex = 0;
        this.fetchRecords();
    }

    onDatePresetChange(value: DatePreset): void {
        this.datePreset.set(value);
        if (value !== 'custom') {
            this.rangeStart.setValue(null, { emitEvent: false });
            this.rangeEnd.setValue(null, { emitEvent: false });
        }
        this.pageIndex = 0;
        this.fetchRecords();
    }

    onCustomRangeChange(): void {
        if (!this.rangeStart.value && !this.rangeEnd.value) return;
        this.datePreset.set('custom');
        this.pageIndex = 0;
        this.fetchRecords();
    }

    toggleCreatedSort(): void {
        this.sortDirection.update((dir) => (dir === 'asc' ? 'desc' : 'asc'));
        this.pageIndex = 0;
        this.fetchRecords();
    }

    onPage(ev: PageEvent): void {
        this.pageIndex = ev.pageIndex;
        this.pageSize = ev.pageSize;
        this.fetchRecords();
    }

    onPageSizeChange(pageSize: number): void {
        if (!pageSize || pageSize === this.pageSize) return;
        this.pageIndex = 0;
        this.pageSize = pageSize;
        this.fetchRecords();
    }

    clearFilters(): void {
        if (this._searchDebounce) {
            clearTimeout(this._searchDebounce);
            this._searchDebounce = null;
        }
        this.searchInput.set('');
        this.statusFilter.set('all');
        this.datePreset.set('all');
        this.rangeStart.setValue(null, { emitEvent: false });
        this.rangeEnd.setValue(null, { emitEvent: false });
        this.sortDirection.set('desc');
        this.pageIndex = 0;
        this.fetchRecords();
    }

    goToProject(): void {
        void this._router.navigate(['/smart-access/projects', this.projectId]);
    }

    goToUsers(): void {
        void this._router.navigate(['/smart-access/projects', this.projectId, 'users']);
    }

    goToSetup(step = 0): void {
        void this._router.navigate(['/smart-access/projects', this.projectId, 'setup', step]);
    }

    goToList(): void {
        void this._router.navigate(['/smart-access/projects']);
    }

    openHostedSignIn(): void {
        window.open(this.hostedUrl(), '_blank', 'noopener,noreferrer');
    }

    async copyStripHostedUrl(): Promise<void> {
        const url = this.hostedUrl();
        if (!url) return;
        if (this._stripCopyTimer) clearTimeout(this._stripCopyTimer);
        try {
            await navigator.clipboard.writeText(url);
            this.stripCopied.set(true);
            this._stripCopyTimer = setTimeout(() => {
                this.stripCopied.set(false);
                this._stripCopyTimer = null;
            }, 1800);
        } catch {
            this.stripCopied.set(false);
        }
    }

    openDeveloperKit(tab: SmartAccessDeveloperTab = 'hosted'): void {
        this.drawerTab.set(tab);
        const dialog = this.kitDialog()?.nativeElement;
        if (dialog && !dialog.open) {
            dialog.returnValue = '';
            dialog.showModal();
        }
    }

    closeDeveloperKit(): void {
        const dialog = this.kitDialog()?.nativeElement;
        if (dialog) {
            dialog.returnValue = '';
            if (dialog.open) dialog.close();
        }
    }

    onKitDialogClose(): void {
        const dialog = this.kitDialog()?.nativeElement;
        if (dialog) dialog.returnValue = '';
    }

    onDrawerBackdropClick(event: MouseEvent): void {
        const dialog = this.kitDialog()?.nativeElement;
        if (dialog && event.target === dialog) {
            this.closeDeveloperKit();
        }
    }

    openRecordInspector(record: EnrichedLoginRecord): void {
        this.selectedRecord.set(record);
        const dialog = this.recordDialog()?.nativeElement;
        if (dialog && !dialog.open) {
            dialog.returnValue = '';
            dialog.showModal();
        }
    }

    closeRecordInspector(): void {
        const dialog = this.recordDialog()?.nativeElement;
        if (dialog) {
            dialog.returnValue = '';
            if (dialog.open) dialog.close();
        }
        this.selectedRecord.set(null);
    }

    onInspectorDialogClose(): void {
        const dialog = this.recordDialog()?.nativeElement;
        if (dialog) dialog.returnValue = '';
        this.selectedRecord.set(null);
    }

    onInspectorBackdropClick(event: MouseEvent): void {
        const dialog = this.recordDialog()?.nativeElement;
        if (dialog && event.target === dialog) {
            this.closeRecordInspector();
        }
    }

    async copyInspectorValue(key: string, value: string): Promise<void> {
        const clean = String(value || '').trim();
        if (!clean) return;
        if (this._inspectorCopyTimer) clearTimeout(this._inspectorCopyTimer);
        try {
            await navigator.clipboard.writeText(clean);
            this.inspectorCopiedKey.set(key);
            this._inspectorCopyTimer = setTimeout(() => {
                this.inspectorCopiedKey.set(null);
                this._inspectorCopyTimer = null;
            }, 1800);
        } catch {
            this.inspectorCopiedKey.set(null);
        }
    }

    formatBotScore(score: number | null): string {
        if (score === null || !Number.isFinite(score)) return 'Clear';
        const pct = score <= 1 ? Math.round(score * 100) : Math.round(score);
        return `${pct}%`;
    }

    handleKitNavigate(target: SmartAccessNavTarget): void {
        this.closeDeveloperKit();
        if (target === 'apiKeys') {
            void this._router.navigate(['/settings/api-keys']);
            return;
        }
        if (target === 'setup') {
            this.goToSetup(0);
            return;
        }
        if (target === 'users') {
            this.goToUsers();
            return;
        }
        void this._router.navigate(['/smart-access/projects', this.projectId], { fragment: target });
    }

    onWebhookUpdated(event: SmartAccessWebhookConnectedEvent): void {
        this.webhookSigning.set(event.webhookSigning);
        this.webhookTestResult.set(null);
        const flowId = this.flow()?._id;
        if (flowId && event.webhookId) {
            this.project.update((cur) => {
                if (!cur) return cur;
                const flows = normalizeProjectFlows(cur.projectFlows).map((f) =>
                    f._id === flowId
                        ? { ...f, webhook: event.webhookId, integrations: { ...f.integrations, webhook: event.webhookId } }
                        : f
                );
                return { ...cur, projectFlows: flows };
            });
        }
        this._snackBar.open(
            this._transloco.translate('smartAccessProjects.developerKit.webhookConnect.connectedToast'),
            this._transloco.translate('smartAccessProjects.close'),
            { duration: 3500 }
        );
    }

    rotateWebhookSecret(): void {
        const flowId = this.flow()?._id;
        if (!flowId || this.rotatingSecret()) return;

        this.rotatingSecret.set(true);
        this._projectsService.rotateWebhookSigningSecret(flowId).subscribe({
            next: (res) => {
                const secret = res?.data?.signingSecret ?? null;
                this.drawerKit()?.setRotatedSecretFromHost(secret);
                this.webhookSigning.update((c) =>
                    c
                        ? {
                              ...c,
                              hasSigningSecret: true,
                              signingSecretPreview: res?.data?.signingSecretPreview || c.signingSecretPreview,
                          }
                        : c
                );
                this.rotatingSecret.set(false);
                this._snackBar.open(
                    this._transloco.translate('smartAccessProjects.detail.webhookSigning.rotatedToast'),
                    this._transloco.translate('smartAccessProjects.close'),
                    { duration: 3500 }
                );
            },
            error: () => {
                this.rotatingSecret.set(false);
                this._snackBar.open(
                    this._transloco.translate('smartAccessProjects.setup.api_error'),
                    this._transloco.translate('smartAccessProjects.close'),
                    { duration: 3000 }
                );
            },
        });
    }

    triggerTestWebhook(): void {
        const flowId = this.flow()?._id;
        if (!flowId || this.testingWebhook()) return;

        this.testingWebhook.set(true);
        this.webhookTestResult.set(null);
        this._projectsService.sendTestAuthWebhook(flowId).subscribe({
            next: (res) => {
                const result: SmartAccessWebhookTestResult = res?.data ?? { delivered: false, skipped: false };
                this.webhookTestResult.set(result);
                this.testingWebhook.set(false);
                const msg = result.delivered
                    ? this._transloco.translate('smartAccessProjects.detail.webhookSigning.testDeliveredToast')
                    : result.error || this._transloco.translate('smartAccessProjects.detail.webhookSigning.testFailedToast');
                this._snackBar.open(msg, this._transloco.translate('smartAccessProjects.close'), { duration: 4000 });
            },
            error: () => {
                this.webhookTestResult.set({ delivered: false, skipped: false });
                this.testingWebhook.set(false);
                this._snackBar.open(
                    this._transloco.translate('smartAccessProjects.detail.webhookSigning.testFailedToast'),
                    this._transloco.translate('smartAccessProjects.close'),
                    { duration: 4000 }
                );
            },
        });
    }

    statusClass(status?: string | null): string {
        return smartAccessRecordStatusClass(status);
    }

    formatDate(date?: string): string {
        if (!date) return '—';
        try {
            return DateTime.fromISO(date).toFormat('MMM dd, yyyy HH:mm');
        } catch {
            return date;
        }
    }

    private _loadProjectContext(): void {
        this._projectsService
            .getProject(this.projectId)
            .pipe(
                tap((project) => {
                    if (!project) this._unopened.leave('/smart-access/projects');
                }),
                catchError(() => of(null)),
                switchMap((project) => {
                    this.project.set(project);
                    const loginFlow = smartAccessLoginFlow(project);
                    if (!loginFlow?._id) {
                        return of({ signing: null, oidc: null, sessions: [], riskEvents: [], devices: [] });
                    }
                    return forkJoin({
                        signing: this._projectsService.getWebhookSigningConfig(loginFlow._id).pipe(
                            map((res) => res?.data ?? null),
                            catchError(() => of(null))
                        ),
                        oidc: this._projectsService.getOidcClientConfig(loginFlow._id).pipe(
                            map((res) => res?.data ?? null),
                            catchError(() => of(null))
                        ),
                        sessions: this._projectsService.listAuthSessions(this.projectId, 1, 100).pipe(
                            map((res) => res?.data ?? []),
                            catchError(() => of([] as AuthSessionRow[]))
                        ),
                        riskEvents: this._projectsService.listAuthRiskEvents(loginFlow._id, 1, 100).pipe(
                            map((res) => res?.data ?? []),
                            catchError(() => of([] as AuthRiskEventRow[]))
                        ),
                        devices: this._projectsService.listAuthDevices(loginFlow._id, 1, 50).pipe(
                            map((res) => res?.data ?? []),
                            catchError(() => of([] as AuthDeviceRow[]))
                        ),
                    });
                })
            )
            .subscribe(({ signing, oidc, sessions, riskEvents, devices }) => {
                this.webhookSigning.set(signing);
                this.oidcConfig.set(oidc);
                this.authSessions.set(sessions);
                this.authRiskEvents.set(riskEvents);
                this.authDevices.set(devices);
            });
    }

    fetchRecords(): void {
        this.loading.set(true);
        this.errorKey.set(null);

        const filters: AppLoginListFilters = {
            search: this.searchInput().trim() || undefined,
            status: this.statusFilter(),
            sort: this.sortDirection() === 'asc' ? 'createdAt' : '-createdAt',
            ...this._resolveDateRange(),
        };

        this._projectsService
            .listAppLogins(this.projectId, this.pageIndex + 1, this.pageSize, filters)
            .subscribe({
                next: (res) => {
                    this.dataSource.set(res.data ?? []);
                    this.total.set(res.total ?? 0);
                    this.loading.set(false);
                },
                error: () => {
                    this.errorKey.set('smartAccessProjects.recordsLoadError');
                    this.loading.set(false);
                },
            });
    }

    private _resolveDateRange(): Pick<AppLoginListFilters, 'createdFrom' | 'createdTo'> {
        const preset = this.datePreset();
        if (preset === 'all') return {};

        const now = DateTime.local();
        let from: DateTime | null = null;
        let to: DateTime | null = null;

        switch (preset) {
            case 'today':
                from = now.startOf('day');
                to = now.endOf('day');
                break;
            case 'thisWeek':
                from = now.startOf('week');
                to = now.endOf('week');
                break;
            case 'lastWeek': {
                const lastWeek = now.minus({ weeks: 1 });
                from = lastWeek.startOf('week');
                to = lastWeek.endOf('week');
                break;
            }
            case 'thisMonth':
                from = now.startOf('month');
                to = now.endOf('month');
                break;
            case 'custom': {
                const start = this.rangeStart.value;
                const end = this.rangeEnd.value;
                if (start) from = start.startOf('day');
                if (end) to = end.endOf('day');
                break;
            }
        }

        const range: { createdFrom?: string; createdTo?: string } = {};
        if (from?.isValid) range.createdFrom = from.toUTC().toISO() ?? undefined;
        if (to?.isValid) range.createdTo = to.toUTC().toISO() ?? undefined;
        return range;
    }
}
