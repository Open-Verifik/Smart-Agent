import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    DestroyRef,
    Input,
    OnChanges,
    OnInit,
    SimpleChanges,
    inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { forkJoin, Observable } from 'rxjs';

import { SmartAccessProjectsService } from '../../smart-access-projects.service';
import type { SmartAccessWebhookOption } from '../../smart-access-projects.types';
import { SmartAccessSetupService } from '../../smart-access-setup.service';
import { SmartAccessWebhookConnectComponent } from '../../webhook-connect/smart-access-webhook-connect.component';
import {
    WhitelistCsvHandlerComponent,
    StagedWhitelistPayload,
    WhitelistRow,
} from '../csv-handler/whitelist-csv-handler.component';

@Component({
    selector: 'access-whitelist-step',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterModule,
        MatButtonModule,
        MatButtonToggleModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatMenuModule,
        MatPaginatorModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatSnackBarModule,
        TranslocoModule,
        WhitelistCsvHandlerComponent,
        SmartAccessWebhookConnectComponent,
    ],
    templateUrl: './access-whitelist-step.component.html',
    styleUrls: ['./access-whitelist-step.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessWhitelistStepComponent implements OnInit, OnChanges {
    @Input({ required: true }) form!: FormGroup;
    @Input({ required: true }) projectFlowId!: string;
    @Input({ required: true }) projectId!: string;
    @Input() loading = false;
    @Input() saving = false;

    private _cdr = inject(ChangeDetectorRef);
    private _destroyRef = inject(DestroyRef);
    private _snack = inject(MatSnackBar);
    private _tLoco = inject(TranslocoService);
    private _projects = inject(SmartAccessProjectsService);
    private _setup = inject(SmartAccessSetupService);
    private _subscriptionsBound = false;

    // Whitelist list state
    whitelistRows: WhitelistRow[] = [];
    whitelistLoading = false;
    whitelistTotal = 0;
    pageIndex = 0;
    pageSize = 20;
    readonly pageSizeOptions = [20, 50, 100];

    // CSV staging state
    csvAction: 'add' | 'replace' = 'add';
    csvSeedRows: WhitelistRow[] = [];
    pendingCsvPayload: StagedWhitelistPayload | null = null;
    showCsvEditor = false;

    // Deletion
    selected: WhitelistRow[] = [];
    deleting = false;

    // API tester
    sendingTest = false;
    testingData: any = {};
    readonly expectedResponse = {
        name: 'Daniela ...',
        email: 'daniela@company.com',
        phone: '48784784',
        countryCode: '+57',
    };

    // Webhooks
    webhookList: SmartAccessWebhookOption[] = [];
    webhooksRefreshing = false;
    showInlineWebhookCreate = false;

    // Redirect & OAuth test callback helpers
    oauthRedirectUrisText = '';
    redirectCallbackFeedback: { text: string; kind: 'added' | 'exists' } | null = null;
    oauthCallbackFeedback: { text: string; kind: 'added' | 'exists' } | null = null;
    private _editingOauthText = false;

    ngOnInit(): void {
        this._loadWhitelist();
        this._loadWebhooks();
        this._ensureWhitelistStrategy();
        this._syncOauthRedirectUrisText();
        this._bindFormSubscriptions();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['form'] || changes['loading']) {
            if (changes['form']) this._subscriptionsBound = false;
            this._syncOauthRedirectUrisText();
            this._bindFormSubscriptions();
        }
    }

    private _bindFormSubscriptions(): void {
        if (this._subscriptionsBound || !this.form) return;
        this._subscriptionsBound = true;
        this.form.valueChanges
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => {
                if (!this._editingOauthText) {
                    this._syncOauthRedirectUrisText();
                }
                this._cdr.markForCheck();
            });
    }

    integrations(): FormGroup {
        return this.form.get('projectFlow.integrations') as FormGroup;
    }

    oauth(): FormGroup | null {
        return (this.form?.get('projectFlow.oauth') as FormGroup | null) ?? null;
    }

    security(): FormGroup {
        return this.form.get('projectFlow.security') as FormGroup;
    }

    get verifikTestCallbackUrl(): string {
        if (typeof window === 'undefined') return '';
        return `${window.location.origin}/smart-access-callback`;
    }

    get oauthRedirectUrisList(): string[] {
        const raw = this.oauth()?.get('redirectUris')?.value;
        return Array.isArray(raw) ? raw.map((u) => `${u ?? ''}`.trim()).filter(Boolean) : [];
    }

    get hasTestCallbackInRedirect(): boolean {
        const url = this.verifikTestCallbackUrl;
        if (!url) return false;
        return `${this.integrations()?.get('redirectUrl')?.value ?? ''}`.trim() === url;
    }

    get hasTestCallbackInOauth(): boolean {
        const url = this.verifikTestCallbackUrl;
        if (!url) return false;
        return this.oauthRedirectUrisList.includes(url);
    }

    onOauthRedirectUrisInput(text: string): void {
        this._editingOauthText = true;
        this.oauthRedirectUrisText = text;
        const parsed = [
            ...new Set(
                String(text || '')
                    .split(/\r?\n/)
                    .map((l) => l.trim())
                    .filter(Boolean)
            ),
        ];
        const ctrl = this.oauth()?.get('redirectUris');
        if (ctrl) {
            ctrl.setValue(parsed);
            ctrl.markAsDirty();
            ctrl.markAsTouched();
            ctrl.updateValueAndValidity();
        }
        this.form.markAsDirty();
        this.oauthCallbackFeedback = null;
        this._editingOauthText = false;
        this._cdr.markForCheck();
    }

    useVerifikTestCallbackForRedirect(): void {
        const callbackUrl = this.verifikTestCallbackUrl;
        if (!callbackUrl || this.loading || this.saving) return;

        const redirectCtrl = this.integrations()?.get('redirectUrl');
        if (redirectCtrl) {
            redirectCtrl.setValue(callbackUrl);
            redirectCtrl.markAsDirty();
            redirectCtrl.markAsTouched();
            redirectCtrl.updateValueAndValidity();
        }

        const appendedToOauth = this._appendOauthRedirectUri(callbackUrl);
        this.form.markAsDirty();
        this.redirectCallbackFeedback = appendedToOauth
            ? {
                  text: `Redirect URL set to ${callbackUrl} and appended to OAuth Redirect URIs.`,
                  kind: 'added',
              }
            : {
                  text: `Redirect URL set to ${callbackUrl} (already present in OAuth Redirect URIs).`,
                  kind: 'exists',
              };
        this._cdr.markForCheck();
    }

    useVerifikTestCallbackForOauth(): void {
        const callbackUrl = this.verifikTestCallbackUrl;
        if (!callbackUrl || this.loading || this.saving) return;

        const appended = this._appendOauthRedirectUri(callbackUrl);
        this.form.markAsDirty();
        this.oauthCallbackFeedback = appended
            ? {
                  text: `Appended ${callbackUrl} to OAuth Redirect URIs.`,
                  kind: 'added',
              }
            : {
                  text: `${callbackUrl} is already included in OAuth Redirect URIs.`,
                  kind: 'exists',
              };
        this._cdr.markForCheck();
    }

    private _appendOauthRedirectUri(uri: string): boolean {
        const current = this.oauthRedirectUrisList;
        if (current.includes(uri)) return false;
        const next = [...current, uri];
        const ctrl = this.oauth()?.get('redirectUris');
        if (ctrl) {
            ctrl.setValue(next);
            ctrl.markAsDirty();
            ctrl.markAsTouched();
            ctrl.updateValueAndValidity();
        }
        this.oauthRedirectUrisText = next.join('\n');
        return true;
    }

    private _syncOauthRedirectUrisText(): void {
        const list = this.oauthRedirectUrisList;
        this.oauthRedirectUrisText = list.join('\n');
    }

    get source(): string | null {
        return this.security()?.get('source')?.value ?? null;
    }

    set source(val: string) {
        this.security()?.get('source')?.setValue(val);
        this.form.markAsDirty();
        if (val === 'CSV' && !this.showCsvEditor && this.whitelistRows.length === 0) {
            this.openCsvUpload('add');
        }
        this._cdr.markForCheck();
    }

    get sourceLabelKey(): string {
        if (this.source === 'CSV') return 'smartAccessProjects.setup.whitelist.mode_csv';
        if (this.source === 'SMART_ENROLL') return 'smartAccessProjects.setup.whitelist.mode_smart_enroll';
        return 'smartAccessProjects.setup.whitelist.mode_api';
    }

    get redirectStatusLabel(): string | null {
        const raw = String(this.integrations()?.get('redirectUrl')?.value || '').trim();
        if (!raw) return null;
        try {
            const parsed = new URL(raw);
            return parsed.host || raw;
        } catch {
            return raw;
        }
    }

    get exampleRedirectUrl(): string {
        return `${this.integrations()?.get('redirectUrl')?.value || ''}?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`;
    }

    get selectedWebhookName(): string | null {
        const id = this.integrations()?.get('webhook')?.value;
        if (!id) return null;
        const found = this.webhookList.find((w) => w._id === id);
        return found?.name || found?._id || String(id);
    }

    get hasTestError(): boolean {
        return Boolean(this.testingData?.error || this.testingData?.ok === false);
    }

    get hasNewPendingRows(): boolean {
        return (this.pendingCsvPayload?.whiteList?.length ?? 0) > 0;
    }

    openCsvUpload(action: 'add' | 'replace'): void {
        this.csvAction = action;
        this.csvSeedRows = action === 'add' ? [...this.whitelistRows] : [];
        this.showCsvEditor = true;
        this._cdr.markForCheck();
    }

    onStagedWhitelist(payload: StagedWhitelistPayload): void {
        this.pendingCsvPayload = payload;
        this.showCsvEditor = false;
        this.form.markAsDirty();
        this._cdr.markForCheck();
    }

    callTestApi(): void {
        const url = (this.security().get('apiUrl')?.value ?? '').trim();
        const tt = this.security().get('apiTestType')?.value ?? 'email';
        const tv = (this.security().get('apiTestValue')?.value ?? '').trim();
        if (!url || this.sendingTest) return;
        this.sendingTest = true;
        this.testingData = {};
        this._setup.testIdentityUrl({ identityUrl: url, testType: tt, testValue: tv }).subscribe({
            next: (res: any) => {
                this.testingData = res?.data ?? res ?? {};
                this.sendingTest = false;
                this._snack.open(this._t('smartAccessProjects.setup.whitelist.api_ok'), '', { duration: 2500 });
                this._cdr.markForCheck();
            },
            error: (err) => {
                this.sendingTest = false;
                this.testingData = {
                    error: err?.error?.message || 'Request failed',
                    ok: false,
                    status: err?.status || 0,
                };
                this._snack.open(this._t('smartAccessProjects.setup.whitelist.api_fail'), '', { duration: 3500 });
                this._cdr.markForCheck();
            },
        });
    }

    onPageEvent(event: PageEvent): void {
        this.pageIndex = event.pageIndex;
        this.pageSize = event.pageSize;
        this._loadWhitelist();
    }

    onPageSizeChange(pageSize: number): void {
        if (!pageSize || pageSize === this.pageSize) return;
        this.pageIndex = 0;
        this.pageSize = pageSize;
        this._loadWhitelist();
    }

    toggleSelect(row: WhitelistRow): void {
        const idx = this.selected.indexOf(row);
        if (idx === -1) this.selected.push(row);
        else this.selected.splice(idx, 1);
        this._cdr.markForCheck();
    }

    toggleSelectAll(checked: boolean): void {
        this.selected = checked ? [...this.whitelistRows] : [];
        this._cdr.markForCheck();
    }

    isSelected(row: WhitelistRow): boolean {
        return this.selected.includes(row);
    }

    deleteSelected(): void {
        if (this.deleting) return;
        const serverRows = this.selected.filter((r) => (r as Record<string, unknown>)['_id']);
        if (!serverRows.length) {
            this.whitelistRows = this.whitelistRows.filter((r) => !this.selected.includes(r));
            this.selected = [];
            this._cdr.markForCheck();
            return;
        }
        this.deleting = true;
        const calls: Observable<unknown>[] = serverRows.map((r) =>
            this._projects.deleteWhitelistEntry((r as Record<string, unknown>)['_id'] as string)
        );
        forkJoin(calls).subscribe({
            next: () => {
                this.deleting = false;
                this.selected = [];
                this._loadWhitelist();
            },
            error: () => {
                this.deleting = false;
                this._snack.open(this._t('smartAccessProjects.setup.whitelist.delete_fail'), '', { duration: 3000 });
                this._cdr.markForCheck();
            },
        });
    }

    openWebhookSettings(): void {
        window.open('/smart-monitor/webhooks', '_blank', 'noopener,noreferrer');
    }

    onWizardWebhookSelected(created: SmartAccessWebhookOption): void {
        this.webhookList = [created, ...this.webhookList.filter((w) => w._id !== created._id)];
        this.integrations()?.get('webhook')?.enable({ emitEvent: false });
        this.integrations()?.get('webhook')?.setValue(created._id);
        this.integrations()?.get('webhook')?.markAsDirty();
        this.form.markAsDirty();
        this.showInlineWebhookCreate = false;
        this._cdr.markForCheck();
    }

    /** Public alias used by the Reload button in the template. */
    _loadWebhooksPublic(): void {
        this._loadWebhooks();
    }

    private _ensureWhitelistStrategy(): void {
        const st = this.security()?.get('strategy');
        if (st && st.value !== 'whitelist') st.setValue('whitelist', { emitEvent: false });
    }

    private _loadWhitelist(): void {
        this._ensureWhitelistStrategy();
        if (!this.projectFlowId) return;
        this.whitelistLoading = true;
        this._cdr.markForCheck();
        this._projects
            .getProjectFlowWhiteList({
                where_projectFlow: this.projectFlowId,
                where_project: this.projectId,
                page: this.pageIndex + 1,
                perPage: this.pageSize,
                sort: '-createdAt',
            } as Record<string, string | number>)
            .subscribe({
                next: (res) => {
                    this.whitelistRows = Array.isArray(res?.data) ? (res.data as WhitelistRow[]) : [];
                    this.whitelistTotal = typeof res?.total === 'number' ? res.total : this.whitelistRows.length;
                    this.whitelistLoading = false;
                    this._cdr.markForCheck();
                },
                error: () => {
                    this.whitelistRows = [];
                    this.whitelistTotal = 0;
                    this.whitelistLoading = false;
                    this._cdr.markForCheck();
                },
            });
    }

    private _loadWebhooks(): void {
        if (this.webhooksRefreshing) return;
        this.webhooksRefreshing = true;
        this._setup.listWebhooks().subscribe({
            next: (res) => {
                this.webhookList = res?.data ?? [];
                this.webhooksRefreshing = false;
                this.integrations()?.get('webhook')?.enable({ emitEvent: false });
                this._cdr.markForCheck();
            },
            error: () => {
                this.webhooksRefreshing = false;
                this._cdr.markForCheck();
            },
        });
    }

    private _t(k: string): string {
        return this._tLoco.translate(k) ?? k;
    }
}
