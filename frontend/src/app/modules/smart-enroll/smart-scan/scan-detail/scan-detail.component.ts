import { CommonModule } from '@angular/common';
import {
    ChangeDetectorRef,
    Component,
    ElementRef,
    inject,
    OnInit,
    SecurityContext,
    signal,
    ViewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { ScreenDesignService } from 'app/core/screen-design/screen-design.service';
import { DataRetentionService } from 'app/core/data-retention/data-retention.service';
import { manualEraseErrorKey, projectIdFromRef } from 'app/core/data-retention/manual-erase.util';
import { DateTime } from 'luxon';
import { FuseHighlightService } from '@fuse/components/highlight/highlight.service';
import {
    BarcodeValidationPanelComponent,
    type CedulaBarcodeValidation,
} from '../../projects/barcode-validation-panel.component';
import { MrzValidationPanelComponent } from '../../projects/mrz-validation-panel.component';
import type { MrzValidation } from '../../projects/mrz-validation.util';
import { DocumentLivenessForensicsPanelComponent } from '../document-liveness/document-liveness-forensics-panel.component';
import {
    buildDefaultLivenessConfig,
    buildLivenessRequestPayload,
    normalizeLivenessPercent,
    resolveDocumentLivenessObject,
    sanitizeLivenessForRawJson,
} from '../document-liveness/document-liveness-forensics.util';
import { ScanDeleteConfirmDialogComponent } from '../scan-delete-confirm-dialog.component';
import { ScanToolSmartCheckResultComponent } from '../scan-tool/scan-tool-smart-check-result.component';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { SmartScanService } from '../smart-scan.service';
import {
    resolveEnrollmentRecordLink,
    type DocumentClassification,
    type DocumentLivenessResult,
    type DocumentLivenessRunConfig,
    type DocumentType,
    type DocumentTypeField,
    type DocumentValidation,
    type ScanResult,
    type SmartCheckResult,
} from '../smart-scan.types';
import { isEphemeral, isNoStorage, isPurged } from '../smart-scan-retention.util';
import { ScanResultComponent, type CheckFailure } from './scan-result/scan-result.component';

const SUMMARY_RING_RADIUS = 34;
const SUMMARY_RING_CIRCUMFERENCE = 2 * Math.PI * SUMMARY_RING_RADIUS;

@Component({
    selector: 'scan-detail',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        MatButtonModule,
        MatDialogModule,
        MatIconModule,
        MatMenuModule,
        BarcodeValidationPanelComponent,
        MrzValidationPanelComponent,
        DocumentLivenessForensicsPanelComponent,
        ScanResultComponent,
        ScanToolSmartCheckResultComponent,
        MatProgressSpinnerModule,
        MatSnackBarModule,
        MatTooltipModule,
        TranslocoModule,
    ],
    templateUrl: './scan-detail.component.html',
    styleUrls: ['./scan-detail.component.scss'],
})
export class ScanDetailComponent implements OnInit {
    @ViewChild('evidenceLightbox') evidenceLightboxRef?: ElementRef<HTMLDialogElement>;

    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _scanService = inject(SmartScanService);
    private _cdr = inject(ChangeDetectorRef);
    private _dialog = inject(MatDialog);
    private _snackBar = inject(MatSnackBar);
    private _retention = inject(DataRetentionService);
    private _transloco = inject(TranslocoService);
    private _accountEnv = inject(AccountEnvironmentService);
    private _highlightService = inject(FuseHighlightService);
    private _domSanitizer = inject(DomSanitizer);

    readonly screen = inject(ScreenDesignService);

    readonly ringRadius = SUMMARY_RING_RADIUS;
    readonly ringCircumference = SUMMARY_RING_CIRCUMFERENCE;

    scan: DocumentValidation | null = null;
    documentType: DocumentType | null = null;
    templateFields: DocumentTypeField[] = [];
    loading = true;
    errorMessage: string | null = null;
    deleteLoading = false;
    deleteError: string | null = null;
    /** `null` means the flag could not be resolved, so the button stays available. */
    allowManualDelete: boolean | null = null;
    eraseAccessLoading = false;
    eraseLoading = false;
    eraseErrorKey: string | null = null;
    showRawJson = false;
    showClassificationReason = false;
    frontImageFailed = false;
    backImageFailed = false;
    copyFeedback = false;
    idCopyFeedback = false;
    private _copyFeedbackTimeout: ReturnType<typeof setTimeout> | null = null;
    private _idCopyTimeout: ReturnType<typeof setTimeout> | null = null;

    // Document Liveness & Forensics interactive state
    livenessConfig = signal<DocumentLivenessRunConfig>(buildDefaultLivenessConfig(true));
    livenessLoading = signal<boolean>(false);
    livenessError = signal<string | null>(null);
    /** The scan only has the id of its check, so the result can't be told before it arrives. */
    savedCheck = signal<'loading' | 'ready' | 'failed'>('ready');
    checkFailure = signal<CheckFailure | null>(null);

    // Native top-layer <dialog> lightbox state
    lightboxSrc: string | null = null;
    lightboxTitle = '';

    ngOnInit() {
        const id = this._route.snapshot.paramMap.get('id');
        if (!id) {
            this.goBack();
            return;
        }

        this._scanService.getScan(id).subscribe({
            next: (res) => {
                this.scan = res.data;
                this.frontImageFailed = false;
                this.backImageFailed = false;
                const cls = this.getClassification();
                this.showClassificationReason = cls ? !cls.isMatch : false;
                this.loading = false;
                this.loadTemplateFields();
                this.loadDocumentTypeMeta();
                this.loadEraseAccess();
                this.hydrateLivenessIfNeeded();
                this._cdr.markForCheck();
            },
            error: () => {
                this.errorMessage = 'Failed to load scan details';
                this.loading = false;
                this._cdr.markForCheck();
            },
        });
    }

    private hydrateLivenessIfNeeded(): void {
        const raw = this.scan?.documentLiveness;
        this.savedCheck.set('ready');
        if (typeof raw === 'string' && raw.trim()) {
            this.savedCheck.set('loading');
            this._scanService.getDocumentLiveness(raw).subscribe({
                next: (res) => {
                    this.savedCheck.set(res?.data ? 'ready' : 'failed');
                    if (this.scan && res?.data) {
                        this.scan = { ...this.scan, documentLiveness: res.data };
                        this._cdr.markForCheck();
                    }
                },
                error: () => {
                    this.savedCheck.set('failed');
                    this._cdr.markForCheck();
                },
            });
        }
    }

    get resolvedLiveness(): DocumentLivenessResult | null {
        return resolveDocumentLivenessObject(this.scan?.documentLiveness);
    }

    get livenessScorePercent(): number {
        const liv = this.resolvedLiveness;
        return liv ? normalizeLivenessPercent(liv.aggregatedScore) : 0;
    }

    get hasPrimaryImage(): boolean {
        return Boolean(this.scan?.url && !this.frontImageFailed);
    }

    get shortScanId(): string {
        const id = this.scan?._id || '';
        return id.length > 6 ? `#${id.slice(-6).toUpperCase()}` : id ? `#${id.toUpperCase()}` : '';
    }

    get primaryDisplayTitle(): string {
        if (!this.scan) return '';
        const name = this.scan.scanTemplate?.name || this.documentType?.name;
        if (name && name.toLowerCase() !== (this.scan.documentType || '').toLowerCase()) {
            return `${this.scan.documentType} — ${name}`;
        }
        return this.scan.documentType || this._transloco.translate('smartScan.detail');
    }

    get summaryRingPercent(): number | null {
        if (this.resolvedLiveness) return this.livenessScorePercent;
        const cls = this.getClassification();
        if (cls) return this.confidencePercent;
        return null;
    }

    get summaryRingIsAlert(): boolean {
        if (this.resolvedLiveness) return !this.resolvedLiveness.isLive;
        const cls = this.getClassification();
        if (cls) return !cls.isMatch;
        return false;
    }

    get summaryRingDashOffset(): number {
        const pct = this.summaryRingPercent ?? 0;
        return SUMMARY_RING_CIRCUMFERENCE * (1 - pct / 100);
    }

    onLivenessConfigChange(next: DocumentLivenessRunConfig): void {
        this.livenessConfig.set(next);
    }

    runDocumentLiveness(cfg: DocumentLivenessRunConfig = this.livenessConfig()): void {
        if (!this.scan?._id || !this.scan.url || this.livenessLoading()) return;

        this.livenessConfig.set({ ...cfg, enabled: true });
        this.livenessLoading.set(true);
        this.livenessError.set(null);
        this.checkFailure.set(null);

        const payload = buildLivenessRequestPayload(this.scan.url, cfg, this.scan._id);
        this._scanService.runDocumentLiveness(payload).subscribe({
            next: (res) => {
                const livenessData = res?.data ?? null;
                if (this.scan && livenessData) {
                    this.scan = { ...this.scan, documentLiveness: livenessData };
                }
                this.livenessLoading.set(false);
                this._snackBar.open(
                    this._transloco.translate('smartScan.liveness.completedToast'),
                    undefined,
                    { duration: 3500 }
                );
                this._cdr.markForCheck();
            },
            error: (err) => {
                const refused = this._accountEnv.refusalMessage(err);
                const rawMsg =
                    refused ||
                    err?.error?.message ||
                    err?.message ||
                    this._transloco.translate('smartScan.liveness.failedToast');
                this.livenessError.set(String(rawMsg).replace(/^\d{3}:\s*/, ''));
                this.checkFailure.set(
                    refused ? 'limit' : err?.status === 403 && /credits/i.test(String(rawMsg)) ? 'credits' : 'other'
                );
                this.livenessLoading.set(false);
                this._cdr.markForCheck();
            },
        });
    }

    scrollToForensics(): void {
        const el = document.getElementById('scan-liveness-forensics');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    copyScanId(): void {
        if (!this.scan?._id) return;
        navigator.clipboard.writeText(this.scan._id).then(() => {
            if (this._idCopyTimeout) clearTimeout(this._idCopyTimeout);
            this.idCopyFeedback = true;
            this._cdr.markForCheck();
            this._idCopyTimeout = setTimeout(() => {
                this.idCopyFeedback = false;
                this._idCopyTimeout = null;
                this._cdr.markForCheck();
            }, 1500);
        });
    }

    openImagePreview(imageSrc: string | undefined, title?: string): void {
        if (!imageSrc) return;
        this.lightboxSrc = imageSrc;
        this.lightboxTitle = title || this.scan?.documentType || 'Document';
        this._cdr.detectChanges();
        const dialog = this.evidenceLightboxRef?.nativeElement;
        if (dialog && !dialog.open) {
            dialog.showModal();
        }
    }

    closeLightbox(): void {
        const dialog = this.evidenceLightboxRef?.nativeElement;
        if (dialog?.open) {
            dialog.close();
        }
    }

    onLightboxClick(event: MouseEvent): void {
        const dialog = this.evidenceLightboxRef?.nativeElement;
        if (dialog && event.target === dialog) {
            dialog.close();
        }
    }

    get resolvedSmartCheck(): SmartCheckResult | null {
        if (!this.scan) return null;
        if (this.scan.smartCheck?.status) {
            const { creditsCharged: _c, ...clean } = this.scan.smartCheck;
            return clean;
        }
        const score = this.scan.scoreValidation as Record<string, unknown> | null | undefined;
        if (!score || typeof score !== 'object') return null;
        if (typeof score['status'] === 'string') {
            const { creditsCharged: _c, ocrCreditsCharged: _o, ...clean } = score;
            return clean as unknown as SmartCheckResult;
        }
        if (
            score['fullName'] ||
            score['firstName'] ||
            score['lastName'] ||
            Array.isArray(score['arrayName'])
        ) {
            return {
                status: 'completed',
                data: score,
            };
        }
        return null;
    }

    get resolvedCost(): { ocr: number; smartCheck: number; total: number } | null {
        if (!this.scan) return null;
        if (this.scan.cost && (this.scan.cost.ocr != null || this.scan.cost.smartCheck != null)) {
            const ocr = this.scan.cost.ocr || 0;
            const smartCheck = this.scan.cost.smartCheck || 0;
            return {
                ocr,
                smartCheck,
                total: this.scan.cost.total ?? Number((ocr + smartCheck).toFixed(6)),
            };
        }
        const score = this.scan.scoreValidation;
        const ocr = this.scan.creditsCharged ?? score?.ocrCreditsCharged;
        const smartCheck = this.scan.smartCheck?.creditsCharged ?? score?.creditsCharged;
        if (ocr == null && smartCheck == null) return null;
        return {
            ocr: ocr || 0,
            smartCheck: smartCheck || 0,
            total: Number(((ocr || 0) + (smartCheck || 0)).toFixed(6)),
        };
    }

    get scanAsResult(): ScanResult | null {
        if (!this.scan) return null;
        const cost = this.resolvedCost;
        return {
            _id: this.scan._id,
            documentType: this.scan.documentType,
            documentNumber: this.scan.documentNumber,
            OCRExtraction: this.scan.OCRExtraction,
            status: this.scan.status,
            url: this.scan.url,
            backUrl: this.scan.backUrl,
            cost,
            creditsCharged: cost?.ocr,
            smartCheck: this.resolvedSmartCheck,
            fieldMapping: this.scan.fieldMapping,
            documentLiveness: this.resolvedLiveness,
        };
    }

    get isBusinessMode(): boolean {
        return this._router.url.startsWith('/smart-business');
    }

    get basePath(): string {
        return this.isBusinessMode ? '/smart-business/smart-scan' : '/smart-enroll/smart-scan';
    }

    goBack() {
        this._router.navigate([`${this.basePath}/list`]);
    }

    scanAnother(): void {
        const code = this.scan?.documentType;
        if (!code) return;
        this._router.navigate([`${this.basePath}/new`], { queryParams: { documentType: code } });
    }

    onFrontImageError(): void {
        this.frontImageFailed = true;
        this._cdr.markForCheck();
    }

    onBackImageError(): void {
        this.backImageFailed = true;
        this._cdr.markForCheck();
    }

    get singlePhoto(): boolean {
        const template = this.scan?.scanTemplate;
        if (template) return !template.requiresBackSide;
        const back = this.scan?.fieldMapping?.back;
        return !this.scan?.backUrl && !back;
    }

    get isPurged(): boolean {
        return isPurged(this.scan?.retention);
    }

    get isNoStorage(): boolean {
        return isNoStorage(this.scan?.retention);
    }

    get isEphemeral(): boolean {
        return isEphemeral(this.scan?.retention);
    }

    get purgeDate(): string | null {
        return this.scan?.retention?.purgedAt ? this.formatDate(this.scan.retention.purgedAt) : null;
    }

    get scheduledPurgeDate(): string | null {
        return this.scan?.retention?.purgeAfter ? this.formatDate(this.scan.retention.purgeAfter) : null;
    }

    loadEraseAccess(): void {
        this.eraseAccessLoading = true;
        this._retention
            .resolveAllowManualDelete({ projectId: projectIdFromRef(this.scan?.project) })
            .pipe(
                finalize(() => {
                    this.eraseAccessLoading = false;
                    this._cdr.markForCheck();
                })
            )
            .subscribe((allowed) => {
                this.allowManualDelete = allowed;
            });
    }

    confirmEraseData(): void {
        if (!this.scan?._id || this.eraseLoading || this.eraseAccessLoading || this.allowManualDelete === false) return;

        this.eraseErrorKey = null;
        this._dialog
            .open(ScanDeleteConfirmDialogComponent, {
                width: '440px',
                data: {
                    titleKey: 'settings.dataRetention.eraseConfirmTitle',
                    messageKey: 'settings.dataRetention.eraseConfirmScan',
                    cancelKey: 'settings.dataRetention.eraseConfirmCancel',
                    confirmKey: 'settings.dataRetention.eraseConfirmAction',
                },
            })
            .afterClosed()
            .subscribe((confirmed) => {
                if (!confirmed || !this.scan?._id) return;
                const id = this.scan._id;
                this.eraseLoading = true;
                this._cdr.markForCheck();
                this._retention
                    .eraseDocumentValidationFiles(id)
                    .pipe(
                        finalize(() => {
                            this.eraseLoading = false;
                            this._cdr.markForCheck();
                        })
                    )
                    .subscribe({
                        next: () => {
                            this._snackBar.open(this._transloco.translate('settings.dataRetention.eraseSuccess'), undefined, {
                                duration: 4000,
                            });
                            this.reloadScan(id);
                        },
                        error: (err: unknown) => this.showEraseError(err),
                    });
            });
    }

    confirmDelete(): void {
        if (!this.scan?._id || this.deleteLoading) return;

        this.deleteError = null;
        this._dialog
            .open(ScanDeleteConfirmDialogComponent, {
                width: '400px',
                data: {
                    titleKey: 'smartScan.deleteScanTitle',
                    messageKey: 'smartScan.deleteScanMessage',
                    cancelKey: 'smartScan.deleteScanCancel',
                    confirmKey: 'smartScan.deleteScanConfirm',
                },
            })
            .afterClosed()
            .subscribe((confirmed) => {
                if (!confirmed) return;
                this.deleteLoading = true;
                this._cdr.markForCheck();
                this._scanService
                    .deleteScan(this.scan!._id)
                    .pipe(
                        finalize(() => {
                            this.deleteLoading = false;
                            this._cdr.markForCheck();
                        })
                    )
                    .subscribe({
                        next: () => {
                            this._scanService.getScans(1, this._scanService.pageSize()).subscribe({ error: () => {} });
                            this.goBack();
                        },
                        error: (err: { error?: { message?: string }; message?: string }) => {
                            const msg =
                                err?.error?.message ||
                                err?.message ||
                                this._transloco.translate('smartScan.deleteScanError');
                            this.deleteError = msg;
                        },
                    });
            });
    }

    private reloadScan(id: string): void {
        this._scanService.getScan(id).subscribe({
            next: (res) => {
                this.scan = res.data;
                this.frontImageFailed = false;
                this.backImageFailed = false;
                this.hydrateLivenessIfNeeded();
                this._cdr.markForCheck();
            },
            error: () => {
                this.eraseErrorKey = 'settings.dataRetention.eraseRefreshFailed';
                this._snackBar.open(this._transloco.translate(this.eraseErrorKey), undefined, { duration: 5000 });
                this._cdr.markForCheck();
            },
        });
    }

    private showEraseError(err: unknown): void {
        const key = manualEraseErrorKey(err);
        if (key === 'settings.dataRetention.eraseDisabled') this.allowManualDelete = false;
        this.eraseErrorKey = key;
        this._snackBar.open(this._transloco.translate(key), undefined, { duration: 5000 });
        this._cdr.markForCheck();
    }

    enrollmentRecordLink(): string[] | null {
        const link = resolveEnrollmentRecordLink(this.scan);
        if (!link) return null;
        return ['/smart-enroll/projects', link.projectId, 'records', link.recordId];
    }

    getClassification(): DocumentClassification | null {
        const ocr = this.scan?.OCRExtraction as { documentClassification?: DocumentClassification } | undefined;
        return ocr?.documentClassification ?? null;
    }

    get confidencePercent(): number {
        const cls = this.getClassification();
        return Math.round((cls?.confidence ?? 0) * 100);
    }

    mrzValidation(): MrzValidation | null {
        const extraction = this.scan?.OCRExtraction as { mrzValidation?: MrzValidation } | undefined;
        return extraction?.mrzValidation ?? null;
    }

    barcodeValidation(): CedulaBarcodeValidation | null {
        const extraction = this.scan?.OCRExtraction as { barcodeValidation?: CedulaBarcodeValidation } | undefined;
        return extraction?.barcodeValidation || null;
    }

    getExtractionFields(): Array<{ key: string; value: unknown }> {
        const extraction = this.scan?.OCRExtraction;
        if (!extraction || typeof extraction !== 'object') return [];
        return Object.entries(extraction)
            .filter(
                ([k]) =>
                    k !== 'documentClassification' &&
                    k !== 'barcodeValidation' &&
                    k !== 'mrzValidation' &&
                    !k.startsWith('_')
            )
            .map(([key, value]) => ({ key, value }));
    }

    extractionSections(): Array<{ id: string; labelKey: string; fields: Array<{ key: string; value: unknown }> }> {
        const rows = this.getExtractionFields();
        const { front, back } = this.sideKeys();
        if (!front.size && !back.size) return [{ id: 'all', labelKey: '', fields: rows }];

        return [
            { id: 'front', labelKey: 'smartScan.frontPhotoTitle', fields: rows.filter((row) => front.has(row.key)) },
            {
                id: 'back',
                labelKey: 'smartScan.backPhotoTitle',
                fields: this.singlePhoto ? [] : rows.filter((row) => back.has(row.key)),
            },
            {
                id: 'other',
                labelKey: 'smartScan.otherFields',
                fields: rows.filter((row) => !front.has(row.key) && !back.has(row.key)),
            },
        ];
    }

    private loadDocumentTypeMeta() {
        const code = this.scan?.documentType;
        if (!code) return;

        this._scanService.getDocumentTypesByCode(code).subscribe({
            next: (types) => {
                const owned = types.find((type) => type.client);
                this.documentType = owned || types[0] || null;
                this._cdr.markForCheck();
            },
            error: () => {
                this.documentType = null;
            },
        });
    }

    private loadTemplateFields() {
        const mapping = this.scan?.fieldMapping;
        if ((mapping?.front && Object.keys(mapping.front).length) || (mapping?.back && Object.keys(mapping.back).length)) return;
        const code = this.scan?.documentType;
        if (!code) return;

        this._scanService.getPromptTemplatesByCode(code).subscribe({
            next: (response) => {
                const rows = Array.isArray(response.data) ? response.data : [];
                this.templateFields = rows.find((row) => row.fields?.length)?.fields || [];
                this._cdr.markForCheck();
            },
            error: () => {
                this.templateFields = [];
            },
        });
    }

    private sideKeys(): { front: Set<string>; back: Set<string> } {
        const mapping = this.scan?.fieldMapping;
        if (mapping?.front || mapping?.back) {
            return {
                front: new Set(Object.keys(mapping.front || {})),
                back: new Set(Object.keys(mapping.back || {})),
            };
        }

        return {
            front: new Set(this.templateFields.filter((field) => field.page !== 1).map((field) => field.mapKey).filter(Boolean)),
            back: new Set(this.templateFields.filter((field) => field.page === 1).map((field) => field.mapKey).filter(Boolean)),
        };
    }

    formatDate(date: string | undefined): string {
        if (!date) return '—';
        return DateTime.fromISO(date).toFormat('MMM dd, yyyy HH:mm');
    }

    getStatusDotClass(status: string): string {
        if (status === 'ACTIVE' || status === 'ACTIVE_BUT_UNVERIFIED') return 'bg-emerald-500';
        if (status === 'ASSESSING') return 'bg-zinc-400';
        return 'bg-rose-500';
    }

    getStatusPillClass(status: string): string {
        if (status === 'ACTIVE' || status === 'ACTIVE_BUT_UNVERIFIED' || status === 'ASSESSING') {
            return 'border-zinc-200/90 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100';
        }
        return 'border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200';
    }

    getStatusLabel(status: string): string {
        if (status === 'ACTIVE' || status === 'ACTIVE_BUT_UNVERIFIED') return 'Active';
        if (status === 'ASSESSING') return 'Assessing';
        return status;
    }

    getMethodLabel(method: string): string {
        const map: Record<string, string> = {
            SCAN_AGENT: 'Scan Agent ★',
            SCAN_STUDIO: 'Scan Studio v3',
            SCAN_PROMPT: 'Scan Prompt',
        };
        return map[method] ?? method;
    }

    get formattedJson(): string {
        if (!this.scan) return '';
        const cost = this.resolvedCost;
        const smartCheck = this.resolvedSmartCheck;
        const liveness = sanitizeLivenessForRawJson(this.resolvedLiveness);
        if (!smartCheck && !cost && !liveness) {
            return this.scan.OCRExtraction != null
                ? JSON.stringify(this.scan.OCRExtraction, null, 2)
                : '';
        }
        const payload: Record<string, unknown> = {
            OCRExtraction: this.scan.OCRExtraction,
        };
        if (liveness) payload['documentLiveness'] = liveness;
        if (smartCheck) payload['smartCheck'] = smartCheck;
        if (cost) payload['cost'] = cost;
        return JSON.stringify(payload, null, 2);
    }

    get highlightedJson(): string {
        const json = this.formattedJson;
        if (!json) return '';
        const html = this._highlightService.highlight(json, 'json');
        const sanitized = this._domSanitizer.sanitize(SecurityContext.HTML, html);
        return sanitized ?? '';
    }

    copyJson(): void {
        const json = this.formattedJson;
        if (!json) return;
        navigator.clipboard.writeText(json).then(() => {
            if (this._copyFeedbackTimeout) clearTimeout(this._copyFeedbackTimeout);
            this.copyFeedback = true;
            this._cdr.markForCheck();
            this._copyFeedbackTimeout = setTimeout(() => {
                this.copyFeedback = false;
                this._copyFeedbackTimeout = null;
                this._cdr.markForCheck();
            }, 1500);
        });
    }
}
