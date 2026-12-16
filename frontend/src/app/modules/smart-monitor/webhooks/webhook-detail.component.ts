import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    OnDestroy,
    OnInit,
    inject,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { FuseConfirmationService } from '@fuse/services/confirmation';
import { FuseSplashScreenService } from '@fuse/services/splash-screen';
import { VerifikDocsLinkComponent } from 'app/shared/components/docs-link/verifik-docs-link.component';
import { Subject, takeUntil } from 'rxjs';
import { LinkProjectDialogComponent } from './dialogs/link-project-dialog.component';
import { NewWebhookDialogComponent, WebhookDialogCloseResult } from './dialogs/new-webhook-dialog.component';
import { WebhookEventsComponent } from './webhook-events.component';
import { WebhookStatsBarsComponent } from './webhook-stats-bars.component';
import {
    WEBHOOK_SAMPLE_EVENT_TYPES,
    WebhookSampleEventType,
    WebhookTestResult,
    WebhooksService,
} from './webhooks.service';

@Component({
    selector: 'webhook-detail',
    standalone: true,
    imports: [
        ClipboardModule,
        CommonModule,
        FormsModule,
        RouterModule,
        TranslocoModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatSlideToggleModule,
        WebhookStatsBarsComponent,
        WebhookEventsComponent,
        VerifikDocsLinkComponent,
    ],
    templateUrl: './webhook-detail.component.html',
    styleUrls: ['./webhook-detail.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WebhookDetailComponent implements OnInit, OnDestroy {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _service = inject(WebhooksService);
    private _splash = inject(FuseSplashScreenService);
    private _cdr = inject(ChangeDetectorRef);
    private _dialog = inject(MatDialog);
    private _confirm = inject(FuseConfirmationService);
    private _snack = inject(MatSnackBar);
    private _transloco = inject(TranslocoService);
    private _clipboard = inject(Clipboard);
    private _unsub = new Subject<void>();

    readonly sampleEventTypes = WEBHOOK_SAMPLE_EVENT_TYPES;

    loading = true;
    webhookId = '';
    webhookData: any;
    eventsData: any[] = [];
    eventsMeta: { total?: number; pages?: number; limit?: number } = {};
    projectFlows: any[] = [];
    projectFlowSelected = '';

    // Signing & Secret rotation state
    rotatingSecret = false;
    revealedSecret: string | null = null;
    secretCopied = false;

    // Signed test webhook state
    selectedTestType: WebhookSampleEventType = 'health_check';
    testingWebhook = false;
    testResult: WebhookTestResult | null = null;

    ngOnInit(): void {
        this._route.paramMap.pipe(takeUntil(this._unsub)).subscribe((pm) => {
            const id = pm.get('id');
            if (id) {
                this.webhookId = id;
                this.revealedSecret = null;
                this.testResult = null;
                this._load();
            }
        });
    }

    ngOnDestroy(): void {
        this._unsub.next();
        this._unsub.complete();
    }

    back(): void {
        this._router.navigate(['/smart-monitor/webhooks']);
    }

    get subscribedEvents(): string[] {
        const raw = this.webhookData?.events;
        return Array.isArray(raw) ? raw.filter((e: unknown): e is string => typeof e === 'string' && e.length > 0) : [];
    }

    get effectiveTimeoutMs(): number {
        const val = Number(this.webhookData?.timeoutMs);
        return Number.isFinite(val) && val > 0 ? val : 10000;
    }

    get hasSigningSecret(): boolean {
        return Boolean(this.webhookData?.signingSecretPreview);
    }

    /** Human-readable remaining grace window (e.g. "23h 40m") if previous secret is still valid. */
    get graceWindowRemaining(): string | null {
        const raw = this.webhookData?.previousSigningSecretExpiresAt;
        if (!raw) return null;
        const expiresAt = new Date(raw).getTime();
        if (!Number.isFinite(expiresAt)) return null;
        const diffMs = expiresAt - Date.now();
        if (diffMs <= 0) return null;
        const totalMinutes = Math.ceil(diffMs / 60000);
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        if (hours > 0 && minutes > 0) return `${hours}h ${minutes}m`;
        if (hours > 0) return `${hours}h`;
        return `${minutes}m`;
    }

    private _load(): void {
        this.loading = true;
        this._cdr.markForCheck();
        this._service.getProjectFlows().subscribe({
            next: (r) => {
                this.projectFlows = r.data || [];
                this._cdr.markForCheck();
            },
            error: () => {},
        });
        this._service.getDetails(this.webhookId).subscribe({
            next: (details) => {
                this.webhookData = details.data;
                this._fetchEvents();
            },
            error: () => {
                this.loading = false;
                this._cdr.markForCheck();
                this._router.navigate(['/smart-monitor/webhooks']);
            },
        });
    }

    private _fetchEvents(): void {
        this._service
            .getEvents({
                where_webhook: this.webhookId,
                page: 1,
                perPage: 10,
            })
            .subscribe({
                next: (response) => {
                    this.eventsData = response.data || [];
                    this.eventsMeta = {
                        total: response.total,
                        pages: response.pages,
                        limit: response.limit,
                    };
                    this.loading = false;
                    this._cdr.markForCheck();
                },
                error: () => {
                    this.loading = false;
                    this._cdr.markForCheck();
                },
            });
    }

    activeWebhook(): void {
        if (!this.webhookData) return;
        this._splash.show();
        const t0 = Date.now();
        this._service.activeWebhook(this.webhookData._id, this.webhookData.isActive).subscribe({
            next: (response) => {
                this.webhookData.isActive = response.data.isActive;
                this._closeSplash(t0);
            },
            error: () => this._closeSplash(t0),
        });
    }

    private _closeSplash(start: number): void {
        const wait = Math.max(0, 1000 - (Date.now() - start));
        setTimeout(() => {
            this._splash.hide();
            this._cdr.markForCheck();
        }, wait);
    }

    /** Handles `MatDialogRef` payloads from legacy plain documents and new `{ savedWebhook }` wraps. */
    private _mergeWebhookEditDialogResult(result: unknown): void {
        if (!result || typeof result !== 'object') return;

        const partial = result as Partial<WebhookDialogCloseResult> & Record<string, unknown>;

        if (partial.deleted === true) {
            void this._router.navigate(['/smart-monitor/webhooks']);
            return;
        }

        if ('savedWebhook' in partial) {
            const doc = partial.savedWebhook;
            if (doc && typeof doc === 'object') {
                this.webhookData = { ...this.webhookData, ...doc };
                this._cdr.markForCheck();
            }
            return;
        }

        if ('_id' in partial) {
            this.webhookData = { ...this.webhookData, ...partial };
            this._cdr.markForCheck();
        }
    }

    edit(): void {
        this._dialog
            .open(NewWebhookDialogComponent, {
                data: this.webhookData,
                width: '640px',
                maxWidth: '94vw',
                panelClass: 'webhook-dialog-panel',
            })
            .afterClosed()
            .subscribe((result: unknown) => {
                this._mergeWebhookEditDialogResult(result);
            });
    }

    confirmRotateSecret(): void {
        if (!this.webhookData?._id || this.rotatingSecret) return;
        const isGenerate = !this.hasSigningSecret;

        this._confirm
            .open({
                title: this._transloco.translate(
                    isGenerate ? 'webhooks.signing.generate_confirm_title' : 'webhooks.signing.rotate_confirm_title'
                ),
                message: this._transloco.translate(
                    isGenerate ? 'webhooks.signing.generate_confirm_message' : 'webhooks.signing.rotate_confirm_message'
                ),
                icon: {
                    show: true,
                    name: 'heroicons_outline:shield-check',
                    color: 'primary',
                },
                actions: {
                    confirm: {
                        label: this._transloco.translate(
                            isGenerate ? 'webhooks.signing.generate_btn' : 'webhooks.signing.rotate_btn'
                        ),
                        color: 'primary',
                    },
                    cancel: { label: this._transloco.translate('webhooks.new.cancel') },
                },
            })
            .afterClosed()
            .subscribe((choice) => {
                if (choice !== 'confirmed') return;
                this._executeRotateSecret();
            });
    }

    private _executeRotateSecret(): void {
        if (!this.webhookData?._id) return;
        this.rotatingSecret = true;
        this._cdr.markForCheck();

        this._service.rotateSecret(this.webhookData._id).subscribe({
            next: (response) => {
                const data = response?.data;
                this.rotatingSecret = false;
                if (data) {
                    this.webhookData = {
                        ...this.webhookData,
                        signingSecretPreview: data.signingSecretPreview,
                        previousSigningSecretExpiresAt: data.previousSecretExpiresAt,
                    };
                    this.revealedSecret = data.signingSecret || null;
                    this.secretCopied = false;
                }
                this._snack.open(this._transloco.translate('webhooks.signing.rotated_toast'), undefined, { duration: 3000 });
                this._cdr.markForCheck();
            },
            error: () => {
                this.rotatingSecret = false;
                this._snack.open(this._transloco.translate('webhooks.messages.request_failed'), undefined, { duration: 3000 });
                this._cdr.markForCheck();
            },
        });
    }

    copyRevealedSecret(): void {
        if (!this.revealedSecret) return;
        this._clipboard.copy(this.revealedSecret);
        this.secretCopied = true;
        this._snack.open(this._transloco.translate('webhooks.details.copied'), undefined, { duration: 2500 });
        this._cdr.markForCheck();
    }

    dismissRevealedSecret(): void {
        this.revealedSecret = null;
        this.secretCopied = false;
        this._cdr.markForCheck();
    }

    runSignedTest(): void {
        if (!this.webhookData?._id || this.testingWebhook) return;
        this.testingWebhook = true;
        this.testResult = null;
        this._cdr.markForCheck();

        this._service
            .test({
                webhookId: this.webhookData._id,
                type: this.selectedTestType,
            })
            .subscribe({
                next: (response) => {
                    this.testingWebhook = false;
                    this.testResult = response?.data || null;
                    const ok = this.testResult?.status === 'success' || this.testResult?.reachable === true;
                    this._snack.open(
                        this._transloco.translate(ok ? 'webhooks.new.test_success' : 'webhooks.new.test_failed'),
                        undefined,
                        { duration: 3000 }
                    );
                    this._cdr.markForCheck();
                },
                error: (error) => {
                    this.testingWebhook = false;
                    this.testResult = {
                        status: 'fail',
                        reachable: false,
                        errorCode: error?.error?.errorCode || null,
                        message: error?.error?.message || this._transloco.translate('webhooks.new.test_error'),
                    };
                    this._snack.open(this._transloco.translate('webhooks.new.test_error'), undefined, { duration: 3000 });
                    this._cdr.markForCheck();
                },
            });
    }

    openLinkProject(): void {
        this._dialog
            .open(LinkProjectDialogComponent, {
                data: { projects: this.projectFlows, currentWebhookId: this.webhookData._id },
                width: '560px',
                maxWidth: '92vw',
                panelClass: 'webhook-dialog-panel',
            })
            .afterClosed()
            .subscribe((selected) => {
                if (!selected) return;
                this._service.update(this.webhookData._id, { link: [selected._id] }).subscribe({
                    next: (response) => {
                        if (response.data) this._applyWebhookUpdate(response.data);
                    },
                    error: () =>
                        this._snack.open(this._transloco.translate('webhooks.messages.request_failed'), undefined, { duration: 3000 }),
                });
            });
    }

    unlinkProject(projectFlow: any): void {
        this._confirm
            .open({
                title: this._transloco.translate('webhooks.details.unlink_title'),
                message: this._transloco.translate('webhooks.details.unlink_message'),
                actions: {
                    confirm: { label: this._transloco.translate('webhooks.details.unlink_confirm') },
                    cancel: { label: this._transloco.translate('webhooks.new.cancel') },
                },
            })
            .afterClosed()
            .subscribe((r) => {
                if (r !== 'confirmed') return;
                this._service.update(this.webhookData._id, { unlink: [projectFlow._id] }).subscribe({
                    next: (response) => {
                        if (response.data) this._applyWebhookUpdate(response.data);
                    },
                    error: () =>
                        this._snack.open(this._transloco.translate('webhooks.messages.request_failed'), undefined, { duration: 3000 }),
                });
            });
    }

    private _applyWebhookUpdate(newData: any): void {
        const raw = newData.projectFlow || [];
        const ids = raw.map((x: any) => (typeof x === 'string' ? x : x._id));
        this.webhookData.projectFlow = this.projectFlows.filter((pf) => ids.includes(pf._id));
        this._cdr.markForCheck();
    }

    onProjectFlowFilterChange(value: string): void {
        this.projectFlowSelected = value;
        this._cdr.markForCheck();
    }

    hasLinkedSources(webhook: any): boolean {
        return Boolean(webhook?.projectFlow?.length || webhook?.batchConfigurations?.length);
    }

    batchConfigName(config: any): string {
        if (!config) return '';
        if (typeof config === 'string') return config;
        return config.name || String(config._id || '');
    }

    batchConfigId(config: any): string | null {
        if (!config) return null;
        if (typeof config === 'string') return config;
        return config._id || null;
    }
}
