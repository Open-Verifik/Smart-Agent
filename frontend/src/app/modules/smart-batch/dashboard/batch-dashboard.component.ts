import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { appFeatureLabel } from '../app-feature-label.util';
import { HasStaffPermissionDirective, StaffPermissionService } from 'app/core/permissions';
import { WebhookEventsComponent } from '../../smart-monitor/webhooks/webhook-events.component';
import { WebhooksService } from '../../smart-monitor/webhooks/webhooks.service';
import { SmartReportAgentKitComponent } from '../agent-kit/smart-report-agent-kit.component';
import { SmartReportKitContext } from '../agent-kit/smart-report-kit-builders.util';
import { BatchExecutorControlComponent } from '../batch-executor-control.component';
import { needsThisTab } from '../current-owner.util';
import { extractRequiredFieldsFromConfig } from '../batch-required-fields.util';
import {
    BatchConfiguration,
    DEFAULT_PER_PAGE,
    SmartBatch,
    SmartBatchExecutor,
    SmartBatchService,
    SmartBatchStats,
} from '../smart-batch.service';
import { getCountryFlag as flagForCountry } from '../smart-batch-country.util';
import { inferBatchCategory, SmartBatchInputModeService } from '../smart-batch-input-mode.service';

@Component({
    selector: 'batch-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        TranslocoModule,
        RouterModule,
        MatButtonModule,
        MatIconModule,
        MatTooltipModule,
        MatProgressSpinnerModule,
        MatProgressBarModule,
        MatSnackBarModule,
        WebhookEventsComponent,
        BatchExecutorControlComponent,
        SmartReportAgentKitComponent,
        HasStaffPermissionDirective,
    ],
    templateUrl: './batch-dashboard.component.html',
    encapsulation: ViewEncapsulation.None,
})
export class BatchDashboardComponent implements OnInit {
    readonly needsThisTab = needsThisTab;

    private _smartBatchService = inject(SmartBatchService);
    private _router = inject(Router);
    private _route = inject(ActivatedRoute);
    private _inputModeService = inject(SmartBatchInputModeService);
    private _webhooksService = inject(WebhooksService);
    private _transloco = inject(TranslocoService);
    private _snackBar = inject(MatSnackBar);
    readonly permService = inject(StaffPermissionService);

    readonly canViewResults = computed(() => this.permService.can('smartReportsResults', 'read'));

    configId = signal<string | null>(null);
    configuration = signal<BatchConfiguration | null>(null);
    batches = signal<SmartBatch[]>([]);
    stats = signal<SmartBatchStats | null>(null);
    isLoading = signal(true);
    isLoadingBatches = signal(false);

    page = signal(1);
    perPage = signal(DEFAULT_PER_PAGE);
    totalBatches = signal(0);
    totalPages = signal(1);

    rangeStart = computed(() =>
        this.totalBatches() === 0 ? 0 : (this.page() - 1) * this.perPage() + 1
    );
    rangeEnd = computed(() => Math.min(this.page() * this.perPage(), this.totalBatches()));
    canGoPrevious = computed(() => this.page() > 1 && !this.isLoadingBatches());
    canGoNext = computed(() => this.page() < this.totalPages() && !this.isLoadingBatches());

    // Panel visibility
    showStepsPanel = signal(false);
    showCostPanel = signal(false);
    showAgentKitPanel = signal(false);
    webhookId = signal<string | null>(null);
    webhookName = signal('');
    webhookUrl = computed(() => this.configuration()?.notification?.webhookUrl || '');
    webhookLabel = computed(() => {
        const name = this.webhookName().trim();
        if (name) return name;
        const url = this.webhookUrl();
        if (!url) return '';
        try {
            return new URL(url).host;
        } catch {
            return url;
        }
    });
    canOpenWebhook = computed(() => Boolean(this.webhookId() || this.webhookUrl()));
    savingExecutor = signal(false);

    // Computed values
    stepsCount = computed(() => this.configuration()?.steps?.length ?? 0);

    stepsDetails = computed(() => {
        const config = this.configuration();
        if (!config?.steps) return [];
        return config.steps
            .sort((a, b) => a.sequence - b.sequence)
            .map((step) => {
                const feature = step.appFeature as any;
                return {
                    sequence: step.sequence,
                    name: appFeatureLabel(this._transloco, feature) || this._transloco.translate('batchDashboard.unknownStepName'),
                    url: feature?.url || '',
                    price: feature?.price || feature?.smartCheckPrice || 0,
                    enabled: step.enabled,
                };
            });
    });

    estimatedCostPerRow = computed(() => {
        return this.stepsDetails().reduce((sum, step) => sum + step.price, 0);
    });

    agentKitContext = computed<SmartReportKitContext>(() => {
        const configuration = this.configuration();
        const preferredTemplate = configuration?.preferredReportTemplate;
        const templateId =
            typeof preferredTemplate === 'string'
                ? preferredTemplate
                : (preferredTemplate as { _id?: string } | undefined)?._id;
        const requiredFields = configuration ? extractRequiredFieldsFromConfig(configuration) : [];

        return {
            configId: this.configId() || configuration?._id || configuration?.id,
            configName: configuration?.name,
            templateId,
            webhookUrl: this.webhookUrl() || undefined,
            requiredInputs: requiredFields.map((requiredField) => ({
                field: requiredField.field,
                required: requiredField.required,
                enumValues: requiredField.enumValues,
            })),
        };
    });

    toggleAgentKitPanel() {
        this.showAgentKitPanel.update((isVisible) => !isVisible);
    }

    toggleStepsPanel() {
        this.showStepsPanel.update((v) => !v);
        if (this.showStepsPanel()) {
            this.showCostPanel.set(false);
        }
    }

    toggleCostPanel() {
        this.showCostPanel.update((v) => !v);
        if (this.showCostPanel()) {
            this.showStepsPanel.set(false);
        }
    }

    ngOnInit() {
        const id = this._route.snapshot.paramMap.get('configId');
        if (id) {
            this.configId.set(id);
            this.loadData(id);
        } else {
            this._router.navigate(['/smart-batch/workspace']);
        }
    }

    loadData(configId: string) {
        this.isLoading.set(true);

        // Load configuration
        this._smartBatchService.getConfiguration(configId).subscribe({
            next: (res) => {
                this.configuration.set(res.data);
                this.resolveWebhook(res.data);
                if (!this.canViewResults()) {
                    this.isLoading.set(false);
                }
            },
            error: (err) => {
                if (err?.status === 404) {
                    this._router.navigate(['/access-restricted'], { queryParams: { reason: 'not_found' } });
                    return;
                }
                this._router.navigate(['/smart-batch/workspace']);
            },
        });

        if (!this.canViewResults()) {
            this.batches.set([]);
            this.stats.set(null);
            this.isLoadingBatches.set(false);
            return;
        }

        this.loadBatches(1);

        // Load stats
        this._smartBatchService.getSmartBatchStats(configId).subscribe({
            next: (res) => {
                this.stats.set(res.data);
            },
        });
    }

    copyId(value?: string | null): void {
        if (!value || typeof navigator === 'undefined' || !navigator.clipboard) return;
        void navigator.clipboard.writeText(value);
        this._snackBar.open(
            `${this._transloco.translate('staffRbac.common.copy') || 'Copied'}: ${value}`,
            undefined,
            { duration: 2500 }
        );
    }

    private resolveWebhook(config?: BatchConfiguration | null): void {
        const ref = config?.notification?.webhook;
        const storedId = typeof ref === 'object' && ref ? ref._id : typeof ref === 'string' ? ref : '';

        if (storedId) {
            this.webhookId.set(storedId);
            this.webhookName.set(typeof ref === 'object' && ref?.name ? ref.name : '');
            return;
        }

        const trimmed = (config?.notification?.webhookUrl || '').trim();

        if (!trimmed) {
            this.webhookId.set(null);
            this.webhookName.set('');
            return;
        }

        this._webhooksService.get({ where_url: trimmed, where_isActive: true, perPage: 1 }).subscribe({
            next: (res) => {
                const match = (res.data || []).find((webhook: { url?: string; name?: string }) => webhook.url === trimmed);
                this.webhookId.set(match?._id ?? null);
                this.webhookName.set(match?.name ?? '');
            },
            error: () => {
                this.webhookId.set(null);
                this.webhookName.set('');
            },
        });
    }

    openLinkedWebhook(): void {
        const id = this.webhookId();
        if (id) {
            this._router.navigate(['/smart-monitor/webhooks', id]);
            return;
        }
        if (this.webhookUrl()) {
            this._router.navigate(['/smart-monitor/webhooks']);
        }
    }

    loadBatches(page: number) {
        const configId = this.configId();
        if (!configId) return;

        this.isLoadingBatches.set(true);

        this._smartBatchService
            .getSmartBatches(configId, { page, perPage: this.perPage() })
            .subscribe({
                next: (res) => {
                    this.batches.set(res.data || []);
                    this.page.set(res.page ?? page);
                    this.perPage.set(res.limit ?? this.perPage());
                    this.totalBatches.set(res.total ?? res.data?.length ?? 0);
                    this.totalPages.set(Math.max(1, res.pages ?? 1));
                    this.isLoadingBatches.set(false);
                    this.isLoading.set(false);
                },
                error: () => {
                    this.isLoadingBatches.set(false);
                    this.isLoading.set(false);
                },
            });
    }

    previousPage() {
        if (!this.canGoPrevious()) return;
        this.loadBatches(this.page() - 1);
    }

    nextPage() {
        if (!this.canGoNext()) return;
        this.loadBatches(this.page() + 1);
    }

    setConfigExecutor(executor: SmartBatchExecutor): void {
        const config = this.configuration();
        const id = this.configId();
        if (!id || !config || this.savingExecutor() || config.executor === executor) return;

        this.savingExecutor.set(true);
        this._smartBatchService.updateConfiguration(id, { executor }).subscribe({
            next: (res) => {
                this.configuration.set({ ...config, ...res.data, executor });
                this.savingExecutor.set(false);
            },
            error: () => {
                this.savingExecutor.set(false);
                this._snackBar.open(
                    this._transloco.translate('batchDashboard.executorUpdateFailed'),
                    undefined,
                    { duration: 4000 }
                );
            },
        });
    }

    createBatch() {
        const configId = this.configId();
        if (!configId) {
            return;
        }

        const title = this.configuration()?.name ?? '';
        const category = inferBatchCategory(title);

        this._inputModeService
            .openModeDialog({
                context: 'useTemplate',
                title,
                category,
            })
            .subscribe((mode) => {
                if (!mode) {
                    return;
                }

                if (mode === 'single') {
                    this._router.navigate(
                        ['/smart-batch', configId, 'quick-validate'],
                        { queryParams: { from: 'dashboard' } }
                    );
                    return;
                }

                this._router.navigate(['/smart-batch', configId, 'batch', 'new']);
            });
    }

    viewBatch(batchId: string) {
        this._router.navigate(['/smart-batch', this.configId(), 'batch', batchId]);
    }

    addInputs(batchId: string) {
        const configId = this.configId();
        if (!configId) {
            return;
        }

        const batch = this.batches().find((b) => b._id === batchId);
        if (batch?.status === 'processing') {
            return;
        }

        const title = batch?.name ?? this.configuration()?.name ?? '';
        const category = inferBatchCategory(title || this.configuration()?.name);

        this._inputModeService
            .openModeDialog({
                context: 'addInputs',
                title,
                category,
            })
            .subscribe((mode) => {
                if (!mode) {
                    return;
                }

                if (mode === 'single') {
                    this._router.navigate([
                        '/smart-batch',
                        configId,
                        'batch',
                        batchId,
                        'quick-validate',
                    ]);
                    return;
                }

                this._router.navigate(['/smart-batch', configId, 'batch', batchId, 'inputs']);
            });
    }

    canAddInputs(batch: SmartBatch): boolean {
        return batch.status !== 'processing';
    }

    getCountryFlag(country?: string): string {
        return flagForCountry(country);
    }

    getStatusColor(status: string): string {
        const colors: Record<string, string> = {
            draft: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
            pending: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
            processing: 'bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60',
            completed: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60',
            failed: 'bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60',
            cancelled: 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400',
        };
        return colors[status] || colors.draft;
    }

    getBatchProgress(batch: SmartBatch): number {
        if (batch.totalRows === 0) return 0;
        return (
            ((batch.completedRows + batch.failedRows + (batch.partialRows || 0)) /
                batch.totalRows) *
            100
        );
    }

    formatDate(dateString?: string): string {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    }
}
