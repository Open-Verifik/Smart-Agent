import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    OnInit,
    computed,
    effect,
    inject,
    input,
    output,
    signal,
    untracked,
    viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { catchError, forkJoin, map, of, switchMap } from 'rxjs';
import { SmartAccessProjectsService } from '../smart-access-projects.service';
import type {
    SmartAccessWebhookConnectedEvent,
    SmartAccessWebhookOption,
    SmartAccessWebhookSigningConfig,
} from '../smart-access-projects.types';
import {
    buildSigningConfigAfterConnect,
    countLinkedFlows,
    defaultWebhookLabel,
    isValidWebhookUrl,
    linkedProjectNames,
    normalizeWebhookUrl,
} from './smart-access-webhook-connect.util';

let nextInstanceId = 0;

@Component({
    selector: 'app-smart-access-webhook-connect',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatButtonModule,
        MatCheckboxModule,
        MatIconModule,
        MatProgressSpinnerModule,
        TranslocoModule,
    ],
    templateUrl: './smart-access-webhook-connect.component.html',
    styleUrl: './smart-access-webhook-connect.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmartAccessWebhookConnectComponent implements OnInit {
    private _projects = inject(SmartAccessProjectsService);
    private _transloco = inject(TranslocoService);
    private readonly _uid = ++nextInstanceId;

    readonly urlInputId = `sa-wh-url-${this._uid}`;
    readonly urlHintId = `sa-wh-url-hint-${this._uid}`;
    readonly urlErrorId = `sa-wh-url-err-${this._uid}`;
    readonly nameInputId = `sa-wh-name-${this._uid}`;
    readonly selectInputId = `sa-wh-select-${this._uid}`;

    urlInputEl = viewChild<ElementRef<HTMLInputElement>>('urlInputEl');

    projectId = input<string>('');
    projectName = input<string | null>(null);
    flowId = input<string | null>(null);
    webhookSigning = input<SmartAccessWebhookSigningConfig | null>(null);
    existingWebhooks = input<SmartAccessWebhookOption[] | null>(null);
    mode = input<'full' | 'wizard'>('full');
    autoFocusUrl = input<boolean>(false);
    showCancel = input<boolean>(false);

    connected = output<SmartAccessWebhookConnectedEvent>();
    wizardSelected = output<SmartAccessWebhookOption>();
    cancelled = output<void>();

    sourceMode = signal<'url' | 'existing'>('url');
    urlValue = signal('');
    nameValue = signal('');
    selectedWebhookId = signal('');
    generateSecret = signal(true);
    createNewCopy = signal(false);

    urlTouched = signal(false);
    submitted = signal(false);
    saving = signal(false);
    pinging = signal(false);
    pingResult = signal<{ ok: boolean; statusCode?: number; message?: string } | null>(null);
    errorMessage = signal<string | null>(null);
    isPermissionError = signal(false);
    statusAnnouncement = signal('');
    loadedWebhooks = signal<SmartAccessWebhookOption[]>([]);
    webhooksLoading = signal(false);

    readonly availableWebhooks = computed<SmartAccessWebhookOption[]>(() => {
        const provided = this.existingWebhooks();
        return Array.isArray(provided) ? provided : this.loadedWebhooks();
    });

    readonly isUpdateUrlMode = computed(
        () =>
            this.mode() === 'full' &&
            Boolean(this.webhookSigning()?.webhookId) &&
            !this.createNewCopy() &&
            this.sourceMode() === 'url'
    );

    readonly urlValid = computed(() => isValidWebhookUrl(this.urlValue()));

    readonly urlErrorVisible = computed(
        () => this.sourceMode() === 'url' && (this.urlTouched() || this.submitted()) && !this.urlValid()
    );

    readonly urlDescribedBy = computed(() =>
        this.urlErrorVisible() ? `${this.urlHintId} ${this.urlErrorId}` : this.urlHintId
    );

    readonly selectedExistingOption = computed(
        () => this.availableWebhooks().find((w) => w._id === this.selectedWebhookId()) ?? null
    );

    readonly linkedWebhookOption = computed(() => {
        const id = this.webhookSigning()?.webhookId;
        if (!id) return null;
        return this.availableWebhooks().find((w) => w._id === id) ?? null;
    });

    readonly linkedFlowCount = computed(() => countLinkedFlows(this.linkedWebhookOption()));
    readonly isSharedLinkedWebhook = computed(() => this.linkedFlowCount() > 1);
    readonly sharedProjectNamesLabel = computed(() => linkedProjectNames(this.linkedWebhookOption()).join(', '));

    readonly hasSigningSecret = computed(() => Boolean(this.webhookSigning()?.hasSigningSecret));

    hookLinkedCount(hook: SmartAccessWebhookOption): number {
        return countLinkedFlows(hook);
    }

    constructor() {
        effect(() => {
            const signing = this.webhookSigning();
            const projName = this.projectName();
            const creatingSeparate = untracked(() => this.createNewCopy());
            if (!creatingSeparate && signing?.webhookUrl && !untracked(() => this.urlValue())) {
                this.urlValue.set(signing.webhookUrl);
            }
            if (!creatingSeparate && signing?.webhookName && !untracked(() => this.nameValue())) {
                this.nameValue.set(signing.webhookName);
            } else if (!untracked(() => this.nameValue()) && projName) {
                this.nameValue.set(defaultWebhookLabel(projName));
            }
            if (signing?.webhookId && !untracked(() => this.selectedWebhookId())) {
                this.selectedWebhookId.set(signing.webhookId);
            }
        });

        effect(() => {
            if (this.autoFocusUrl() && this.sourceMode() === 'url') {
                setTimeout(() => {
                    this.urlInputEl()?.nativeElement.focus();
                }, 40);
            }
        });
    }

    ngOnInit(): void {
        if (!this.nameValue()) {
            this.nameValue.set(defaultWebhookLabel(this.projectName()));
        }
        if (this.existingWebhooks() === null) {
            this.loadWebhooks();
        }
    }

    loadWebhooks(): void {
        if (this.webhooksLoading()) return;
        this.webhooksLoading.set(true);
        this._projects
            .listAccountWebhooks()
            .pipe(catchError(() => of([] as SmartAccessWebhookOption[])))
            .subscribe((list) => {
                this.loadedWebhooks.set(list);
                this.webhooksLoading.set(false);
                if (!this.selectedWebhookId() && list.length > 0) {
                    const currentId = this.webhookSigning()?.webhookId;
                    const preferred = (currentId && list.find((w) => w._id === currentId)) || list[0];
                    if (preferred?._id) this.selectedWebhookId.set(preferred._id);
                }
            });
    }

    onUrlInput(value: string): void {
        this.urlValue.set(value);
        this.pingResult.set(null);
        this.errorMessage.set(null);
        if (this.urlValid()) {
            this.submitted.set(false);
        }
    }

    onUrlBlur(): void {
        if (normalizeWebhookUrl(this.urlValue()) || this.submitted()) {
            this.urlTouched.set(true);
        }
    }

    switchSourceMode(next: 'url' | 'existing'): void {
        this.sourceMode.set(next);
        this.errorMessage.set(null);
        this.isPermissionError.set(false);
        this.pingResult.set(null);
        if (next === 'existing' && !this.selectedWebhookId() && this.availableWebhooks().length > 0) {
            this.selectedWebhookId.set(this.availableWebhooks()[0]._id);
        }
    }

    toggleCreateSeparate(): void {
        this.createNewCopy.update((v) => !v);
        this.errorMessage.set(null);
        if (this.createNewCopy()) {
            this.urlValue.set('');
            this.nameValue.set(defaultWebhookLabel(this.projectName()));
            this.urlTouched.set(false);
            this.submitted.set(false);
        } else {
            this.urlValue.set(this.webhookSigning()?.webhookUrl || '');
            this.nameValue.set(this.webhookSigning()?.webhookName || defaultWebhookLabel(this.projectName()));
        }
    }

    pingUrl(): void {
        this.submitted.set(true);
        this.urlTouched.set(true);
        if (!this.urlValid()) {
            this.urlInputEl()?.nativeElement.focus();
            this._announceError(this._transloco.translate('smartAccessProjects.developerKit.webhookConnect.invalidUrl'));
            return;
        }
        const url = normalizeWebhookUrl(this.urlValue());
        this.pinging.set(true);
        this.pingResult.set(null);
        this._projects.testWebhookUrlPreflight(url).subscribe({
            next: (res) => {
                const ok = res?.data?.status === 'success';
                this.pingResult.set({
                    ok,
                    statusCode: res?.data?.statusCode,
                    message: res?.data?.message,
                });
                this.pinging.set(false);
                this.statusAnnouncement.set(
                    ok
                        ? this._transloco.translate('smartAccessProjects.developerKit.webhookConnect.pingSuccess')
                        : res?.data?.message ||
                              this._transloco.translate('smartAccessProjects.developerKit.webhookConnect.pingFailed')
                );
            },
            error: (err: { error?: { message?: string } }) => {
                this.pingResult.set({
                    ok: false,
                    message:
                        err?.error?.message ||
                        this._transloco.translate('smartAccessProjects.developerKit.webhookConnect.pingFailed'),
                });
                this.pinging.set(false);
            },
        });
    }

    submit(): void {
        if (this.saving()) return;
        this.errorMessage.set(null);
        this.isPermissionError.set(false);

        if (this.sourceMode() === 'existing') {
            this._submitExistingWebhook();
            return;
        }

        this.submitted.set(true);
        this.urlTouched.set(true);
        if (!this.urlValid()) {
            this.urlInputEl()?.nativeElement.focus();
            this._announceError(this._transloco.translate('smartAccessProjects.developerKit.webhookConnect.invalidUrl'));
            return;
        }

        const url = normalizeWebhookUrl(this.urlValue());
        const name = (this.nameValue() || defaultWebhookLabel(this.projectName())).trim().slice(0, 40);
        const currentFlowId = this.flowId();

        if (this.mode() === 'wizard') {
            this._runWizardCreate(name, url, currentFlowId || undefined);
            return;
        }

        if (!currentFlowId) {
            this.errorMessage.set(this._transloco.translate('smartAccessProjects.setup.api_error'));
            return;
        }

        const linkedId = this.webhookSigning()?.webhookId;
        if (linkedId && !this.createNewCopy()) {
            this._updateLinkedWebhook(currentFlowId, linkedId, name, url);
        } else {
            this._createAndLinkWebhook(currentFlowId, name, url);
        }
    }

    private _runWizardCreate(name: string, url: string, flowId?: string): void {
        this.saving.set(true);
        this._projects.createWebhook({ name, url, flowId }).subscribe({
            next: (res) => {
                const created = res?.data;
                this.saving.set(false);
                if (!created?._id) {
                    this.errorMessage.set(this._transloco.translate('smartAccessProjects.setup.api_error'));
                    return;
                }
                this.loadedWebhooks.update((list) => [created, ...list.filter((w) => w._id !== created._id)]);
                this.selectedWebhookId.set(created._id);
                this.statusAnnouncement.set(
                    this._transloco.translate('smartAccessProjects.developerKit.webhookConnect.connectedToast')
                );
                this.wizardSelected.emit(created);
            },
            error: (err) => this._handleSaveError(err),
        });
    }

    private _createAndLinkWebhook(flowId: string, name: string, url: string): void {
        this.saving.set(true);
        const shouldGenerateSecret = this.generateSecret() && !this.hasSigningSecret();

        this._projects
            .createWebhook({ name, url, flowId })
            .pipe(
                switchMap((createRes) => {
                    const webhook = createRes?.data;
                    if (!webhook?._id) {
                        throw new Error('webhook_create_failed');
                    }
                    return this._projects.linkFlowIntegrations(flowId, { webhook: webhook._id }).pipe(
                        switchMap(() => {
                            if (!shouldGenerateSecret) {
                                return of({ webhook, rotated: null });
                            }
                            return this._projects.rotateWebhookSigningSecret(flowId).pipe(
                                map((rotRes) => ({ webhook, rotated: rotRes?.data ?? null })),
                                catchError(() => of({ webhook, rotated: null }))
                            );
                        })
                    );
                })
            )
            .subscribe({
                next: ({ webhook, rotated }) => {
                    this.loadedWebhooks.update((list) => [webhook, ...list.filter((w) => w._id !== webhook._id)]);
                    this.selectedWebhookId.set(webhook._id);
                    this.createNewCopy.set(false);
                    this._emitConnected(flowId, webhook, rotated?.signingSecret, rotated?.signingSecretPreview);
                },
                error: (err) => this._handleSaveError(err),
            });
    }

    private _updateLinkedWebhook(flowId: string, webhookId: string, name: string, url: string): void {
        this.saving.set(true);
        const shouldGenerateSecret = this.generateSecret() && !this.hasSigningSecret();

        this._projects
            .updateWebhookEndpoint(webhookId, { url, name })
            .pipe(
                switchMap((updRes) => {
                    const webhook = updRes?.data ?? { _id: webhookId, name, url, isActive: true };
                    if (!shouldGenerateSecret) {
                        return of({ webhook, rotated: null });
                    }
                    return this._projects.rotateWebhookSigningSecret(flowId).pipe(
                        map((rotRes) => ({ webhook, rotated: rotRes?.data ?? null })),
                        catchError(() => of({ webhook, rotated: null }))
                    );
                })
            )
            .subscribe({
                next: ({ webhook, rotated }) => {
                    this.loadedWebhooks.update((list) =>
                        list.map((w) => (w._id === webhook._id ? { ...w, ...webhook } : w))
                    );
                    this._emitConnected(flowId, webhook, rotated?.signingSecret, rotated?.signingSecretPreview);
                },
                error: (err) => this._handleSaveError(err),
            });
    }

    private _submitExistingWebhook(): void {
        const option = this.selectedExistingOption();
        if (!option?._id) {
            this.errorMessage.set(this._transloco.translate('smartAccessProjects.developerKit.webhookConnect.pickOne'));
            return;
        }
        if (this.mode() === 'wizard') {
            this.wizardSelected.emit(option);
            return;
        }
        const flowId = this.flowId();
        if (!flowId) {
            this.errorMessage.set(this._transloco.translate('smartAccessProjects.setup.api_error'));
            return;
        }
        this.saving.set(true);
        const shouldGenerateSecret = this.generateSecret() && !this.hasSigningSecret();

        this._projects
            .linkFlowIntegrations(flowId, { webhook: option._id })
            .pipe(
                switchMap(() => {
                    if (!shouldGenerateSecret) {
                        return of({ rotated: null });
                    }
                    return this._projects.rotateWebhookSigningSecret(flowId).pipe(
                        map((rotRes) => ({ rotated: rotRes?.data ?? null })),
                        catchError(() => of({ rotated: null }))
                    );
                })
            )
            .subscribe({
                next: ({ rotated }) => {
                    this._emitConnected(flowId, option, rotated?.signingSecret, rotated?.signingSecretPreview);
                },
                error: (err) => this._handleSaveError(err),
            });
    }

    private _emitConnected(
        flowId: string,
        webhook: SmartAccessWebhookOption,
        rotatedSecret?: string | null,
        signingSecretPreview?: string
    ): void {
        this.saving.set(false);
        this.errorMessage.set(null);
        const merged = buildSigningConfigAfterConnect({
            current: this.webhookSigning(),
            projectFlowId: flowId,
            projectId: this.projectId(),
            webhook,
            signingSecretPreview,
        });
        this.statusAnnouncement.set(
            this._transloco.translate('smartAccessProjects.developerKit.webhookConnect.connectedToast')
        );
        this.connected.emit({
            webhookSigning: merged,
            rotatedSecret: rotatedSecret ?? null,
            webhookId: webhook._id,
            webhookUrl: webhook.url || '',
            webhookName: webhook.name || '',
        });
    }

    private _handleSaveError(err: { status?: number; error?: { message?: string } }): void {
        this.saving.set(false);
        const status = err?.status;
        if (status === 403) {
            this.isPermissionError.set(true);
            const msg = this._transloco.translate('smartAccessProjects.developerKit.webhookConnect.permissionDenied');
            this.errorMessage.set(msg);
            this._announceError(msg);
            return;
        }
        const msg = err?.error?.message || this._transloco.translate('smartAccessProjects.setup.api_error');
        this.errorMessage.set(msg);
        this._announceError(msg);
    }

    private _announceError(msg: string): void {
        this.statusAnnouncement.set('');
        setTimeout(() => this.statusAnnouncement.set(msg), 20);
    }
}
