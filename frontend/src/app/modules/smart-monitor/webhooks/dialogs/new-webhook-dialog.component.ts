import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { FuseSplashScreenService } from '@fuse/services/splash-screen';
import {
    WEBHOOK_EVENT_FAMILY_PATTERNS,
    WEBHOOK_INDIVIDUAL_EVENT_OPTIONS,
    WEBHOOK_SAMPLE_EVENT_TYPES,
    WebhookSampleEventType,
    WebhookTestResult,
    WebhooksService,
} from '../webhooks.service';

/** Passed to `MatDialogRef.close` after create/update/delete. */
export interface WebhookDialogCloseResult {
    deleted?: true;
    refreshList?: boolean;
    savedWebhook?: Record<string, unknown> | null;
    signingSecret?: string | null;
}

@Component({
    selector: 'new-webhook-dialog',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        TranslocoModule,
        MatDialogModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
    ],
    templateUrl: './new-webhook-dialog.component.html',
    styleUrls: ['./new-webhook-dialog.component.scss'],
})
export class NewWebhookDialogComponent implements OnInit {
    private _fb = inject(FormBuilder);
    private _service = inject(WebhooksService);
    private _splash = inject(FuseSplashScreenService);
    private _snack = inject(MatSnackBar);
    private _transloco = inject(TranslocoService);
    private _dialogRef = inject(MatDialogRef<NewWebhookDialogComponent>);

    readonly eventFamilyPatterns = WEBHOOK_EVENT_FAMILY_PATTERNS;
    readonly individualEventOptions = WEBHOOK_INDIVIDUAL_EVENT_OPTIONS;
    readonly sampleEventTypes = WEBHOOK_SAMPLE_EVENT_TYPES;

    fieldsForm: FormGroup;
    urlError = false;
    testingWebhook = false;
    testEventType: WebhookSampleEventType = 'health_check';
    testResult: WebhookTestResult | null = null;

    eventsMode: 'all' | 'custom' = 'all';
    selectedEvents: string[] = [];

    constructor(@Inject(MAT_DIALOG_DATA) public data: Record<string, unknown> | null) {
        this.fieldsForm = this._fb.group({
            name: ['', [Validators.required, Validators.maxLength(40)]],
            url: ['', [Validators.required]],
            description: ['', [Validators.required, Validators.maxLength(400)]],
            timeoutMs: [10000, [Validators.min(2000), Validators.max(15000)]],
            isActive: [true],
        });
        if (this.data) {
            this.fieldsForm.patchValue({
                name: this.data['name'] ?? '',
                url: this.data['url'] ?? '',
                description: this.data['description'] ?? '',
                timeoutMs:
                    typeof this.data['timeoutMs'] === 'number' && !Number.isNaN(this.data['timeoutMs'])
                        ? this.data['timeoutMs']
                        : 10000,
                isActive: this.data['isActive'] ?? true,
            });
            const existingEvents = Array.isArray(this.data['events'])
                ? (this.data['events'] as unknown[]).filter((e): e is string => typeof e === 'string' && e.trim().length > 0)
                : [];
            if (existingEvents.length > 0) {
                this.eventsMode = 'custom';
                this.selectedEvents = [...new Set(existingEvents)];
            }
        }
    }

    ngOnInit(): void {}

    get extraCustomEvents(): string[] {
        const known = new Set<string>([...this.eventFamilyPatterns, ...this.individualEventOptions]);
        return this.selectedEvents.filter((eventName) => !known.has(eventName));
    }

    get isEventsSelectionInvalid(): boolean {
        return this.eventsMode === 'custom' && this.selectedEvents.length === 0;
    }

    setEventsMode(mode: 'all' | 'custom'): void {
        this.eventsMode = mode;
        if (mode === 'all') {
            this.selectedEvents = [];
        }
    }

    isEventSelected(pattern: string): boolean {
        return this.selectedEvents.includes(pattern);
    }

    toggleEventPattern(pattern: string): void {
        if (this.selectedEvents.includes(pattern)) {
            this.selectedEvents = this.selectedEvents.filter((item) => item !== pattern);
        } else {
            this.selectedEvents = [...this.selectedEvents, pattern];
        }
    }

    private _buildPayload(): Record<string, unknown> {
        const raw = this.fieldsForm.value;
        const parsedTimeout = Number(raw.timeoutMs);
        const timeoutMs =
            Number.isFinite(parsedTimeout) && parsedTimeout >= 2000 && parsedTimeout <= 15000
                ? Math.round(parsedTimeout)
                : 10000;

        return {
            name: raw.name,
            url: raw.url,
            description: raw.description,
            isActive: raw.isActive,
            events: this.eventsMode === 'custom' ? [...this.selectedEvents] : [],
            timeoutMs,
        };
    }

    private _toast(msg: string, isError: boolean): void {
        this._snack.open(msg, undefined, {
            duration: 3000,
            panelClass: isError ? ['bg-red-900', 'text-white'] : ['bg-gray-900', 'text-white'],
        });
    }

    create(): void {
        this.urlError = false;
        if (!this.validateLastURL(this.fieldsForm.value.url)) {
            this.urlError = true;
            return;
        }
        if (this.isEventsSelectionInvalid) {
            return;
        }
        this._splash.show();
        const body = this._buildPayload();
        this._service.create(body).subscribe({
            next: (response) => {
                this._splash.hide();
                this._toast(this._transloco.translate('webhooks.messages.saved'), false);
                const savedWebhook = (response?.data ?? null) as Record<string, unknown> | null;
                const signingSecret =
                    typeof savedWebhook?.['signingSecret'] === 'string'
                        ? (savedWebhook['signingSecret'] as string)
                        : null;
                const payload: WebhookDialogCloseResult = {
                    refreshList: true,
                    savedWebhook,
                    signingSecret,
                };
                this._dialogRef.close(payload);
            },
            error: () => {
                this._splash.hide();
                this._toast(this._transloco.translate('webhooks.messages.request_failed'), true);
            },
        });
    }

    validateURL(ev: Event): void {
        const input = ev.target as HTMLInputElement;
        const url = input.value;
        if (!url?.length) {
            this.urlError = false;
            return;
        }
        this.urlError = !/^https?:\/\//.test(url);
    }

    validateLastURL(url: string): boolean {
        if (!url?.length) return false;
        return /^https?:\/\//.test(url);
    }

    update(): void {
        if (this.isEventsSelectionInvalid) {
            return;
        }
        this._splash.show();
        const body = this._buildPayload();
        const id = this.data?.['_id'] as string;
        this._service.update(id, body).subscribe({
            next: (response) => {
                this._splash.hide();
                const payload: WebhookDialogCloseResult = {
                    refreshList: true,
                    savedWebhook: response?.data ?? null,
                };
                this._dialogRef.close(payload);
            },
            error: () => {
                this._splash.hide();
                this._toast(this._transloco.translate('webhooks.messages.request_failed'), true);
            },
        });
    }

    delete(): void {
        const id = this.data?.['_id'] as string;
        this._splash.show();
        this._service.delete(id).subscribe({
            next: () => {
                this._splash.hide();
                this._dialogRef.close({ deleted: true });
            },
            error: () => {
                this._splash.hide();
                this._toast(this._transloco.translate('webhooks.messages.request_failed'), true);
            },
        });
    }

    testWebhook(): void {
        const url = this.fieldsForm.get('url')?.value;
        if (!url) {
            this._toast(this._transloco.translate('webhooks.new.url_required_for_test'), true);
            return;
        }
        if (!this.validateLastURL(url)) {
            this.urlError = true;
            this._toast(this._transloco.translate('webhooks.new.invalid_url'), true);
            return;
        }
        this.testingWebhook = true;
        this.testResult = null;
        const webhookId = typeof this.data?.['_id'] === 'string' ? (this.data['_id'] as string) : undefined;
        const testParams = webhookId
            ? { webhookId, url, type: this.testEventType }
            : { url, type: this.testEventType };

        this._service.test(testParams).subscribe({
            next: (response) => {
                this.testingWebhook = false;
                this.testResult = response.data;
                if (response.data?.status === 'success' || response.data?.reachable === true) {
                    this._toast(this._transloco.translate('webhooks.new.test_success'), false);
                } else {
                    this._toast(this._transloco.translate('webhooks.new.test_failed'), true);
                }
            },
            error: (error) => {
                this.testingWebhook = false;
                this.testResult = {
                    status: 'fail',
                    reachable: false,
                    message: error.error?.message || this._transloco.translate('webhooks.new.test_error'),
                };
                this._toast(this._transloco.translate('webhooks.new.test_error'), true);
            },
        });
    }
}
