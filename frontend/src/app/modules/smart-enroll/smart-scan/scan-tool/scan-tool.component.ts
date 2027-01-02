import { CommonModule, Location } from '@angular/common';
import {
    ChangeDetectorRef,
    Component,
    DestroyRef,
    ElementRef,
    inject,
    OnDestroy,
    OnInit,
    signal,
    ViewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { Subscription } from 'rxjs';
import { readAccountAccessRefusal } from 'app/core/account/account-access';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { AccountLimitCardComponent } from 'app/core/account/account-limit-card.component';
import {
    BarcodeValidationPanelComponent,
    type CedulaBarcodeValidation,
} from '../../projects/barcode-validation-panel.component';
import { MrzValidationPanelComponent } from '../../projects/mrz-validation-panel.component';
import type { MrzValidation } from '../../projects/mrz-validation.util';
import { ImagePreviewDialogComponent } from '../../projects/image-preview-dialog.component';
import { samplePicture } from '../document-samples.util';
import { SmartScanService, type SmartScanOcrEngine } from '../smart-scan.service';
import { DocumentLivenessForensicsPanelComponent } from '../document-liveness/document-liveness-forensics-panel.component';
import {
    buildDefaultLivenessConfig,
    buildLivenessRequestPayload,
    CALIBRATION_THRESHOLDS,
    countEnabledPipelines,
    ForensicPipelineKey,
    resolveDocumentLivenessObject,
    sanitizeLivenessForRawJson,
} from '../document-liveness/document-liveness-forensics.util';
import { ScanToolReviewStepComponent } from './scan-tool-review-step.component';
import { ScanToolSmartCheckResultComponent } from './scan-tool-smart-check-result.component';
import type {
    DocumentLivenessCalibration,
    DocumentLivenessResult,
    DocumentLivenessRunConfig,
    DocumentType,
    DocumentClassification,
    DocumentTypeField,
    RecentDocumentType,
    SmartCheckResult,
} from '../smart-scan.types';

type ScanToolStep = 'select' | 'preview' | 'upload' | 'results';

const COUNTRY_FLAGS: Record<string, string> = {
    argentina: '🇦🇷', bolivia: '🇧🇴', brazil: '🇧🇷', canada: '🇨🇦',
    chile: '🇨🇱', colombia: '🇨🇴', 'costa rica': '🇨🇷', cuba: '🇨🇺',
    'dominican republic': '🇩🇴', ecuador: '🇪🇨', 'el salvador': '🇸🇻',
    guatemala: '🇬🇹', honduras: '🇭🇳', mexico: '🇲🇽', nicaragua: '🇳🇮',
    panama: '🇵🇦', paraguay: '🇵🇾', peru: '🇵🇪', 'puerto rico': '🇵🇷',
    spain: '🇪🇸', 'united states': '🇺🇸', uruguay: '🇺🇾', venezuela: '🇻🇪',
    portugal: '🇵🇹', france: '🇫🇷', germany: '🇩🇪', italy: '🇮🇹',
    'united kingdom': '🇬🇧', japan: '🇯🇵', 'south korea': '🇰🇷', china: '🇨🇳',
    india: '🇮🇳', australia: '🇦🇺', 'new zealand': '🇳🇿',
    'south africa': '🇿🇦', nigeria: '🇳🇬', kenya: '🇰🇪', egypt: '🇪🇬',
    'saudi arabia': '🇸🇦', 'united arab emirates': '🇦🇪', israel: '🇮🇱',
    turkey: '🇹🇷', russia: '🇷🇺', poland: '🇵🇱', netherlands: '🇳🇱',
    belgium: '🇧🇪', switzerland: '🇨🇭', austria: '🇦🇹', sweden: '🇸🇪',
    norway: '🇳🇴', denmark: '🇩🇰', finland: '🇫🇮', ireland: '🇮🇪',
    philippines: '🇵🇭', thailand: '🇹🇭', indonesia: '🇮🇩', malaysia: '🇲🇾',
    singapore: '🇸🇬', vietnam: '🇻🇳', taiwan: '🇹🇼', 'hong kong': '🇭🇰',
    world: '🌐',
};

@Component({
    selector: 'scan-tool',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        MatButtonModule,
        MatDialogModule,
        MatIconModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatChipsModule,
        MatMenuModule,
        MatProgressSpinnerModule,
        MatSlideToggleModule,
        TranslocoModule,
        ScanToolReviewStepComponent,
        ScanToolSmartCheckResultComponent,
        BarcodeValidationPanelComponent,
        MrzValidationPanelComponent,
        DocumentLivenessForensicsPanelComponent,
        AccountLimitCardComponent,
    ],
    templateUrl: './scan-tool.component.html',
    styleUrls: ['./scan-tool.component.scss'],
})
export class ScanToolComponent implements OnInit, OnDestroy {
    @ViewChild('frontInput') frontInput!: ElementRef<HTMLInputElement>;
    @ViewChild('backInput') backInput!: ElementRef<HTMLInputElement>;
    @ViewChild('editMenuTrigger') editMenuTrigger?: MatMenuTrigger;

    private _scanService = inject(SmartScanService);
    private _cdr = inject(ChangeDetectorRef);
    private _router = inject(Router);
    private _route = inject(ActivatedRoute);
    private _location = inject(Location);
    private _transloco = inject(TranslocoService);
    private _accountEnv = inject(AccountEnvironmentService);
    private _dialog = inject(MatDialog);
    private _destroyRef = inject(DestroyRef);

    step: ScanToolStep = 'select';
    /** UX-4: Default OCR engine is Scan Agent ★ (from $0.025). */
    ocrEngine: SmartScanOcrEngine = 'SCAN_AGENT';
    /** Review or upload requested in the URL before the document type has loaded. */
    private pendingStep: ScanToolStep | null = null;

    selectedCountry = '';
    countryPickerOpen = false;
    searchQuery = '';
    selectedCategory = '';
    countries: string[] = [];
    categories: string[] = [];
    documentTypesLoading = false;
    showMine = false;
    flippedCardId: string | null = null;
    readonly sampleOf = samplePicture;
    recentTypes: RecentDocumentType[] = [];
    recentLoading = false;
    private requestedCode = '';
    private requestedValidationId = '';

    private _countriesSub: Subscription | null = null;
    private _documentTypesSub: Subscription | null = null;

    lastCountry = '';
    lastCategory = '';
    lastSearchQuery = '';

    documentTypes = this._scanService.documentTypes;
    selectedDocType = this._scanService.selectedDocumentType;

    frontFile: File | null = null;
    frontUrl: string | null = null;
    backFile: File | null = null;
    backUrl: string | null = null;
    requiresBackSide = false;
    colombianBarcodeValidation = false;

    scanResult = this._scanService.scanResult;
    scanLoading = this._scanService.scanLoading;
    errorMessage: string | null = null;
    /** The scan the account's limit stopped. */
    refusedScan: unknown = null;

    livenessConfig = signal<DocumentLivenessRunConfig>(buildDefaultLivenessConfig(false));
    livenessLoading = signal(false);
    livenessError = signal<string | null>(null);
    private lastFrontImageBase64: string | null = null;

    readonly livenessCalibrationOptions: ReadonlyArray<{
        value: DocumentLivenessCalibration;
        threshold: number;
        labelKey: string;
    }> = [
        { value: 'SOFT', threshold: CALIBRATION_THRESHOLDS.SOFT, labelKey: 'smartScan.liveness.calibration.soft' },
        { value: 'REGULAR', threshold: CALIBRATION_THRESHOLDS.REGULAR, labelKey: 'smartScan.liveness.calibration.regular' },
        { value: 'HARD', threshold: CALIBRATION_THRESHOLDS.HARD, labelKey: 'smartScan.liveness.calibration.hard' },
    ];

    showRawJson = false;
    showClassificationReason = false;

    readonly ACCEPTED = '.jpg,.jpeg,.png,image/jpeg,image/png';

    readonly flowStepDefs: ReadonlyArray<{ id: ScanToolStep; labelKey: string }> = [
        { id: 'select', labelKey: 'smartScan.flowStepSelect' },
        { id: 'preview', labelKey: 'smartScan.flowStepReview' },
        { id: 'upload', labelKey: 'smartScan.flowStepUpload' },
        { id: 'results', labelKey: 'smartScan.flowStepResults' },
    ];

    private readonly _flowStepOrder: ScanToolStep[] = ['select', 'preview', 'upload', 'results'];

    get isBusinessMode(): boolean {
        return this._router.url.startsWith('/smart-business');
    }

    get scanTarget(): 'business' | 'personal' {
        return this.isBusinessMode ? 'business' : 'personal';
    }

    get basePath(): string {
        return this.isBusinessMode ? '/smart-business/smart-scan' : '/smart-enroll/smart-scan';
    }

    ngOnInit() {
        this._scanService.resetScanState();
        this._scanService.documentTypes.set([]);
        this.requestedCode = (this._route.snapshot.queryParamMap.get('documentType') || '').trim();
        this.requestedValidationId = (this._route.snapshot.queryParamMap.get('documentValidation') || '').trim();
        const held = this._scanService.heldLiveness;
        this._scanService.heldLiveness = null;
        if (held && held.code === this.requestedCode) this.livenessConfig.set(held.config);
        const requestedCountry = this._route.snapshot.queryParamMap.get('country') || '';
        this.bindStepToUrl();
        if (this.requestedValidationId) this.loadRequestedValidation(this.requestedValidationId);
        this.loadRecentTypes();
        this._countriesSub = this._scanService.getDocumentTypeCountries(this.scanTarget).subscribe({
            next: (countries) => {
                this.countries = countries;
                const match = countries.find(
                    (country) => country.toLowerCase() === requestedCountry.toLowerCase()
                );
                if (match) {
                    this.toggleCountry(match);
                } else if (this.isBusinessMode && countries.length > 0) {
                    const defaultKybCountry =
                        countries.find((c) => c.toLowerCase() === 'colombia') || countries[0];
                    this.toggleCountry(defaultKybCountry);
                    this.countryPickerOpen = true;
                }
                this._cdr.markForCheck();
            },
            error: () => {
                this.errorMessage = 'Failed to load document types';
                this._cdr.markForCheck();
            },
        });
    }

    ngOnDestroy() {
        this._countriesSub?.unsubscribe();
        this._documentTypesSub?.unsubscribe();
    }

    get stepTitleKey(): string {
        const titles: Record<ScanToolStep, string> = {
            select: 'smartScan.stepSelectTitle',
            preview: 'smartScan.stepReviewTitle',
            upload: 'smartScan.stepUploadTitle',
            results: 'smartScan.stepResultsTitle',
        };
        return titles[this.step];
    }

    get stepHelpKey(): string {
        const help: Record<ScanToolStep, string> = {
            select: 'smartScan.stepSelectHelp',
            preview: this.requiresBackSide ? 'smartScan.stepReviewHelp' : 'smartScan.stepReviewHelpOne',
            upload: 'smartScan.stepUploadHelp',
            results: 'smartScan.stepResultsHelp',
        };
        return help[this.step];
    }

    get choiceLabel(): string {
        const selected = this.selectedDocType();
        if (!selected) return this._transloco.translate('smartScan.choiceNone');
        return `${selected.code} — ${selected.name}`;
    }

    get choiceDetail(): string {
        if (this.step === 'upload' || this.step === 'preview' || this.step === 'results') {
            return this._transloco.translate(this.requiresBackSide ? 'smartScan.review.twoPhotos' : 'smartScan.review.onePhoto');
        }
        if (this.recentTypes.length) {
            return this._transloco.translate('smartScan.recentCount', { count: this.recentTypes.length });
        }
        return this._transloco.translate('smartScan.choiceCatalog');
    }

    formatLastUsed(value: string | undefined): string {
        if (!value) return '';
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return '';
        return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
    }

    /**
     * Opens the document photo full screen so it can be zoomed.
     */
    openImagePreview(imageSrc: string | undefined, title?: string): void {
        if (!imageSrc) return;
        this._dialog.open(ImagePreviewDialogComponent, {
            data: { imageSrc, title },
            panelClass: 'image-preview-dialog-panel',
            width: '100%',
            maxWidth: '100vw',
            maxHeight: '100vh',
            height: '100%',
        });
    }

    useMyFields(documentType: DocumentType, event?: Event) {
        event?.stopPropagation();
        this._router.navigate([`${this.basePath}/document-type/new`], {
            queryParams: { fork: documentType._id },
        });
    }

    /** The document with that code: the team's own first, from the country of the scan. */
    private pickRequestedType(types: DocumentType[], recent?: DocumentType): DocumentType | undefined {
        const plain = (country?: string) => (country || '').trim().toLowerCase().replace(/[\s_-]+/g, ' ');
        const country = plain(this._route.snapshot.queryParamMap.get('country') || recent?.country);
        const local = types.filter((type) => plain(type.country) === country);
        const rows = local.length ? local : types;
        return rows.find((type) => type.client) || rows[0] || recent;
    }

    private loadRecentTypes() {
        this.recentLoading = true;
        this._scanService.getRecentDocumentTypes(this.scanTarget).subscribe({
            next: (rows) => {
                this.recentTypes = rows;
                this.recentLoading = false;
                if (this.requestedCode) this.openRequestedType(this.requestedCode);
                this._cdr.markForCheck();
            },
            error: () => {
                this.recentLoading = false;
                if (this.requestedCode) this.openRequestedType(this.requestedCode);
                this._cdr.markForCheck();
            },
        });
    }

    private openRequestedType(code: string) {
        // Asked again even for a recent document, which may have just got a check or its own fields.
        const recent = this.recentTypes.find((row) => row.documentType?.code === code)?.documentType;
        this._scanService.getDocumentTypesByCode(code).subscribe({
            next: (types) => {
                const chosen = this.pickRequestedType(types, recent);
                this.requestedCode = '';
                if (chosen) this.openRequestedDocument(chosen);
                else {
                    this.pendingStep = null;
                    this.writeStep(this.fallbackStep(), true);
                }
                this._cdr.markForCheck();
            },
            error: () => {
                this.requestedCode = '';
                this.pendingStep = null;
                this.writeStep(this.fallbackStep(), true);
            },
        });
    }

    getFlag(country: string): string {
        const key = country?.toLowerCase().replace(/_/g, ' ');
        return COUNTRY_FLAGS[key ?? ''] ?? '🏳️';
    }

    getCountryLabel(country: string): string {
        if (!country) return '';
        const normalized = country.trim().toLowerCase().replace(/[\s-]+/g, '_');
        const key = `smartScan.countries.${normalized}`;
        const translated = this._transloco.translate(key);
        if (translated === key) {
            return country.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        }
        return translated;
    }

    getCategoryLabel(category: string): string {
        if (!category) return '';
        const key = `smartScan.categories.${category}`;
        const translated = this._transloco.translate(key);
        if (translated === key) {
            return category.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        }
        return translated;
    }

    toggleCountry(country: string) {
        if (this.selectedCountry === country) {
            this.clearCountrySelection();
            return;
        }

        this.selectedCountry = country;
        this.countryPickerOpen = false;
        this.selectedCategory = '';
        this.searchQuery = '';
        this.flippedCardId = null;
        this.loadDocumentTypes(country);
    }

    /**
     * Shows every country again without clearing the current choice.
     */
    openCountryPicker(): void {
        this.countryPickerOpen = true;
    }

    toggleCategory(category: string) {
        this.selectedCategory = this.selectedCategory === category ? '' : category;
    }

    toggleMine(mine: boolean) {
        if (this.showMine === mine || !this.selectedCountry) return;
        this.showMine = mine;
        this.selectedCategory = '';
        this.loadDocumentTypes(this.selectedCountry);
    }

    private loadDocumentTypes(country: string) {
        if (!country) return;

        this._documentTypesSub?.unsubscribe();
        this.documentTypesLoading = true;
        this.categories = [];
        this._scanService.documentTypes.set([]);
        this._cdr.markForCheck();

        this._documentTypesSub = this._scanService
            .getDocumentTypes(country, this.showMine, this.scanTarget)
            .subscribe({
            next: () => {
                const types = this._scanService.documentTypes();
                this.categories = [...new Set(types.map((t) => t.category).filter(Boolean))].sort();
                this.documentTypesLoading = false;
                this._cdr.markForCheck();
            },
            error: () => {
                this.documentTypesLoading = false;
                this.errorMessage = 'Failed to load document types';
                this._cdr.markForCheck();
            },
        });
    }

    private clearCountrySelection() {
        this._documentTypesSub?.unsubscribe();
        this._documentTypesSub = null;
        this.selectedCountry = '';
        this.selectedCategory = '';
        this.searchQuery = '';
        this.categories = [];
        this.documentTypesLoading = false;
        this.flippedCardId = null;
        this._scanService.documentTypes.set([]);
        this._cdr.markForCheck();
    }

    private restoreSelectStep() {
        this.writeStep('select');
    }

    get filteredDocumentTypes(): DocumentType[] {
        if (!this.selectedCountry) return [];

        let types = this.documentTypes();

        if (this.selectedCategory) {
            types = types.filter((t) => t.category === this.selectedCategory);
        }
        if (this.searchQuery) {
            const q = this.searchQuery.toLowerCase();
            types = types.filter(
                (t) =>
                    t.name?.toLowerCase().includes(q) ||
                    t.code?.toLowerCase().includes(q) ||
                    t.category?.toLowerCase().includes(q)
            );
        }

        return types;
    }

    flipCard(id: string, event: Event) {
        event.stopPropagation();
        this.flippedCardId = this.flippedCardId === id ? null : id;
    }

    menuX = 0;
    menuY = 0;
    contextDocumentType: DocumentType | null = null;

    onOwnedCardContextMenu(event: MouseEvent, documentType: DocumentType) {
        if (!documentType.client) return;
        event.preventDefault();
        event.stopPropagation();
        this.contextDocumentType = documentType;
        this.menuX = event.clientX;
        this.menuY = event.clientY;
        this._cdr.detectChanges();
        this.editMenuTrigger?.openMenu();
    }

    editDocumentType(documentType: DocumentType, event?: Event) {
        event?.stopPropagation();
        this._router.navigate([`${this.basePath}/document-type`, documentType._id]);
    }

    editContextDocumentType() {
        if (!this.contextDocumentType) return;
        this.editDocumentType(this.contextDocumentType);
    }

    selectDocumentType(dt: DocumentType) {
        this.pendingStep = null;
        this.openDocument(dt, 'preview');
    }

    /**
     * Opens a document requested from the URL, keeping upload when that step was requested.
     */
    private openRequestedDocument(dt: DocumentType) {
        if (this.pendingStep === 'results' || this.requestedValidationId) {
            this.loadDocumentContext(dt);
            return;
        }
        const next = this.pendingStep === 'upload' ? 'upload' : 'preview';
        this.pendingStep = null;
        this.openDocument(dt, next);
    }

    /**
     * Loads the document type and its templates without changing the active step.
     */
    private loadDocumentContext(dt: DocumentType) {
        this._scanService.selectedDocumentType.set(dt);
        this._scanService.getPromptTemplates(dt._id).subscribe({
            next: () => {
                const tpl = this._scanService.promptTemplates()[0];
                this.requiresBackSide = tpl?.requiresBackSide ?? false;
                this._scanService.selectedPromptTemplate.set(tpl ?? null);
                this._cdr.markForCheck();
            },
            error: () => {
                this.requiresBackSide = false;
                this._cdr.markForCheck();
            },
        });
    }

    /**
     * Restores the scan result when reloading `?step=results&documentValidation=:id`.
     */
    private loadRequestedValidation(id: string) {
        this._scanService.getScan(id).subscribe({
            next: (res) => {
                const scan = res?.data;
                this.requestedValidationId = '';
                if (!scan) {
                    this.pendingStep = null;
                    this.writeStep(this.fallbackStep(), true);
                    return;
                }
                const score = scan.scoreValidation;
                const savedSmartCheck =
                    scan.smartCheck ?? (score?.status ? (score as SmartCheckResult) : null);
                const ocrCost = scan.cost?.ocr ?? scan.creditsCharged ?? score?.ocrCreditsCharged;
                const smartCheckCost = scan.cost?.smartCheck ?? score?.creditsCharged;
                this._scanService.scanResult.set({
                    _id: scan._id,
                    documentType: scan.documentType,
                    documentNumber: scan.documentNumber,
                    OCRExtraction: scan.OCRExtraction,
                    status: scan.status,
                    url: scan.url,
                    backUrl: scan.backUrl,
                    cost:
                        scan.cost ??
                        (ocrCost != null || smartCheckCost != null
                            ? {
                                  ocr: ocrCost || 0,
                                  smartCheck: smartCheckCost || 0,
                                  total: Number(((ocrCost || 0) + (smartCheckCost || 0)).toFixed(6)),
                              }
                            : null),
                    creditsCharged: ocrCost,
                    smartCheck: savedSmartCheck,
                    fieldMapping: scan.fieldMapping,
                    documentLiveness: scan.documentLiveness ?? null,
                });
                const cls = this.getClassification();
                this.showClassificationReason = cls ? !cls.isMatch : false;
                if (!this.selectedDocType() && scan.documentType && !this.requestedCode) {
                    this.openRequestedType(scan.documentType);
                }
                if (this.pendingStep === 'results') {
                    this.pendingStep = null;
                    this.writeStep('results', true);
                }
                this._cdr.markForCheck();
            },
            error: () => {
                this.requestedValidationId = '';
                this.pendingStep = null;
                this.writeStep(this.fallbackStep(), true);
            },
        });
    }

    private openDocument(dt: DocumentType, next: ScanToolStep) {
        this._scanService.selectedDocumentType.set(dt);

        this.lastCountry = this.selectedCountry;
        this.lastCategory = this.selectedCategory;
        this.lastSearchQuery = this.searchQuery;

        this._scanService.getPromptTemplates(dt._id).subscribe({
            next: () => {
                const templates = this._scanService.promptTemplates();
                const tpl = templates[0];
                this.requiresBackSide = tpl?.requiresBackSide ?? false;
                this._scanService.selectedPromptTemplate.set(tpl ?? null);
                this.writeStep(next);
                this._cdr.markForCheck();
            },
            error: () => {
                this.requiresBackSide = false;
                this.writeStep(next);
                this._cdr.markForCheck();
            },
        });
    }

    get selectedTemplateFields(): DocumentTypeField[] {
        const tpl = this._scanService.selectedPromptTemplate();
        if (!tpl?.fields) return [];
        return tpl.fields.filter((f) => f.page === 0);
    }

    get selectedTemplateBackFields(): DocumentTypeField[] {
        const tpl = this._scanService.selectedPromptTemplate();
        if (!tpl?.fields) return [];
        return tpl.fields.filter((f) => f.page === 1);
    }

    /**
     * Opens the field editor for an owned type, or starts a copy of a Verifik type.
     */
    changeSelectedFields(): void {
        const documentType = this.selectedDocType();
        if (!documentType) return;
        if (documentType.client) {
            this.editDocumentType(documentType);
            return;
        }
        this.useMyFields(documentType);
    }

    /**
     * Opens the step that connects a check, on the team's document or on a copy of Verifik's.
     */
    connectGovernmentCheck(): void {
        const documentType = this.selectedDocType();
        if (!documentType) return;
        this._scanService.heldLiveness = { code: documentType.code, config: this.livenessConfig() };
        const queryParams = { step: 'smartCheck', from: 'scan' };
        if (documentType.client) {
            this._router.navigate([`${this.basePath}/document-type`, documentType._id], { queryParams });
            return;
        }
        this._router.navigate([`${this.basePath}/document-type/new`], {
            queryParams: { fork: documentType._id, ...queryParams },
        });
    }

    proceedToUpload() {
        this.writeStep('upload');
    }

    backToSelect() {
        this.restoreSelectStep();
    }

    scanSimilar() {
        if (this.frontUrl) URL.revokeObjectURL(this.frontUrl);
        if (this.backUrl) URL.revokeObjectURL(this.backUrl);
        this.frontFile = null;
        this.frontUrl = null;
        this.backFile = null;
        this.backUrl = null;
        this.lastFrontImageBase64 = null;
        this.livenessLoading.set(false);
        this.livenessError.set(null);
        this._scanService.scanResult.set(null);
        this._scanService.selectedDocumentType.set(null);
        this._scanService.selectedPromptTemplate.set(null);
        this.showRawJson = false;

        this.restoreSelectStep();
    }

    triggerFrontInput() {
        this.frontInput?.nativeElement?.click();
    }

    triggerBackInput() {
        this.backInput?.nativeElement?.click();
    }

    onFrontSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];
        if (file) this.loadFrontFile(file);
        input.value = '';
    }

    onBackSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];
        if (file) this.loadBackFile(file);
        input.value = '';
    }

    onDropFront(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        const file = event.dataTransfer?.files?.[0];
        if (file) this.loadFrontFile(file);
    }

    onDropBack(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        const file = event.dataTransfer?.files?.[0];
        if (file) this.loadBackFile(file);
    }

    onDragOver(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
    }

    loadFrontFile(file: File) {
        if (!file.type.startsWith('image/')) return;
        if (this.frontUrl) URL.revokeObjectURL(this.frontUrl);
        this.frontFile = file;
        this.frontUrl = URL.createObjectURL(file);
        this._cdr.markForCheck();
    }

    loadBackFile(file: File) {
        if (!file.type.startsWith('image/')) return;
        if (this.backUrl) URL.revokeObjectURL(this.backUrl);
        this.backFile = file;
        this.backUrl = URL.createObjectURL(file);
        this._cdr.markForCheck();
    }

    fileToBase64(file: File): Promise<string> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    async scanDocument() {
        const docType = this.selectedDocType();
        if (!docType || !this.frontFile) return;

        this.errorMessage = null;
        this.refusedScan = null;
        this.livenessError.set(null);
        const image = await this.fileToBase64(this.frontFile);
        this.lastFrontImageBase64 = image;
        const backImage = this.backFile ? await this.fileToBase64(this.backFile) : undefined;

        const templateId = this._scanService.selectedPromptTemplate()?._id;
        const barcodeCheck =
            this.colombianBarcodeValidation && this.offersColombianBarcodeValidation();
        this._scanService
            .scanDocument(docType.code, image, backImage, templateId, barcodeCheck, this.ocrEngine)
            .subscribe({
            next: () => {
                this.writeStep('results', true);
                const cls = this.getClassification();
                this.showClassificationReason = cls ? !cls.isMatch : false;
                if (this.livenessConfig().enabled) {
                    this.runDocumentLivenessOnResult(this.livenessConfig());
                }
                this._cdr.markForCheck();
            },
            error: (err) => {
                if (readAccountAccessRefusal(err)) this.refusedScan = err;
                else this.errorMessage = err?.error?.message || err?.message || 'Scan failed';
                this._cdr.markForCheck();
            },
        });
    }

    onLivenessConfigChange(next: DocumentLivenessRunConfig): void {
        this.livenessConfig.set(next);
    }

    toggleUploadLiveness(enabled: boolean): void {
        this.livenessConfig.update((cfg) => ({ ...cfg, enabled }));
    }

    toggleUploadLivenessPipeline(key: ForensicPipelineKey): void {
        const current = this.livenessConfig();
        const next: DocumentLivenessRunConfig = { ...current };
        if (key === 'screenReplay') next.validateScreenReplay = !current.validateScreenReplay;
        if (key === 'printedCopy') next.validatePrintedCopy = !current.validatePrintedCopy;
        if (key === 'portraitSubstitution') next.validatePortraitSubstitution = !current.validatePortraitSubstitution;
        if (key === 'digitalManipulation') next.validateDigitalManipulation = !current.validateDigitalManipulation;
        if (countEnabledPipelines(next) === 0) return;
        this.livenessConfig.set(next);
    }

    isUploadLivenessPipelineEnabled(key: ForensicPipelineKey): boolean {
        const cfg = this.livenessConfig();
        if (key === 'screenReplay') return cfg.validateScreenReplay;
        if (key === 'printedCopy') return cfg.validatePrintedCopy;
        if (key === 'portraitSubstitution') return cfg.validatePortraitSubstitution;
        return cfg.validateDigitalManipulation;
    }

    setUploadLivenessCalibration(calibration: DocumentLivenessCalibration): void {
        this.livenessConfig.update((cfg) => ({ ...cfg, calibration }));
    }

    toggleUploadForensicReport(): void {
        this.livenessConfig.update((cfg) => ({
            ...cfg,
            includeForensicReport: !cfg.includeForensicReport,
        }));
    }

    enabledLivenessPipelinesCount(): number {
        return countEnabledPipelines(this.livenessConfig());
    }

    currentResultLiveness(): DocumentLivenessResult | null {
        return resolveDocumentLivenessObject(this.scanResult()?.documentLiveness);
    }

    hasLivenessImageSource(): boolean {
        return Boolean(this.scanResult()?.url || this.lastFrontImageBase64);
    }

    runDocumentLivenessOnResult(cfg: DocumentLivenessRunConfig): void {
        const currentResult = this.scanResult();
        const imageSource = currentResult?.url || this.lastFrontImageBase64;
        if (!currentResult || !imageSource || this.livenessLoading()) return;

        this.livenessConfig.set({ ...cfg, enabled: true });
        this.livenessLoading.set(true);
        this.livenessError.set(null);

        const payload = buildLivenessRequestPayload(imageSource, cfg, currentResult._id);
        this._scanService.runDocumentLiveness(payload).subscribe({
            next: (res) => {
                const livenessData = res?.data ?? null;
                this._scanService.scanResult.update((prev) =>
                    prev ? { ...prev, documentLiveness: livenessData } : prev
                );
                this.livenessLoading.set(false);
                this._cdr.markForCheck();
            },
            error: (err) => {
                const rawMsg =
                    this._accountEnv.refusalMessage(err) ||
                    err?.error?.message ||
                    err?.message ||
                    'Document liveness verification failed';
                this.livenessError.set(String(rawMsg).replace(/^\d{3}:\s*/, ''));
                this.livenessLoading.set(false);
                this._cdr.markForCheck();
            },
        });
    }

    sanitizedScanResultForJson(): Record<string, unknown> | null {
        const result = this.scanResult();
        if (!result) return null;
        const copy: Record<string, unknown> = { ...result };
        const liv = resolveDocumentLivenessObject(result.documentLiveness);
        if (liv) {
            copy['documentLiveness'] = sanitizeLivenessForRawJson(liv);
        }
        return copy;
    }

    reset() {
        if (this.frontUrl) URL.revokeObjectURL(this.frontUrl);
        if (this.backUrl) URL.revokeObjectURL(this.backUrl);
        this._scanService.resetScanState();
        this.frontFile = null;
        this.frontUrl = null;
        this.backFile = null;
        this.backUrl = null;
        this.lastFrontImageBase64 = null;
        this.colombianBarcodeValidation = false;
        this.livenessLoading.set(false);
        this.livenessError.set(null);
        this.clearCountrySelection();
        this.lastCountry = '';
        this.lastCategory = '';
        this.lastSearchQuery = '';
        this.showRawJson = false;
        this.writeStep('select');
        this._cdr.markForCheck();
    }

    goBack(): void {
        const navigationId = window.history.state?.navigationId;
        if (typeof navigationId === 'number' && navigationId > 1) {
            this._location.back();
            return;
        }
        this._router.navigate([`${this.basePath}/list`]);
    }

    goToList() {
        this._router.navigate([`${this.basePath}/list`]);
    }

    getExtractionFields(): Array<{ key: string; value: unknown }> {
        const extraction = this.scanResult()?.OCRExtraction;
        if (!extraction || typeof extraction !== 'object') return [];
        return Object.entries(extraction)
            .filter(
                ([k]) =>
                    k !== 'documentClassification' &&
                    k !== 'barcodeValidation' &&
                    k !== 'mrzValidation' &&
                    k !== 'smartCheck' &&
                    !k.startsWith('_')
            )
            .map(([key, value]) => ({ key, value }));
    }

    mrzValidation(): MrzValidation | null {
        const extraction = this.scanResult()?.OCRExtraction as { mrzValidation?: MrzValidation } | undefined;
        return extraction?.mrzValidation ?? null;
    }

    barcodeValidation(): CedulaBarcodeValidation | null {
        const extraction = this.scanResult()?.OCRExtraction as {
            barcodeValidation?: CedulaBarcodeValidation;
        } | undefined;
        return extraction?.barcodeValidation ?? null;
    }

    offersColombianBarcodeValidation(): boolean {
        const doc = this.selectedDocType();
        if (!doc) return false;
        const country = (doc.country || '').trim().toLowerCase();
        if (country !== 'colombia') return false;
        const code = (doc.code || '').trim().toUpperCase();
        return code === 'CC' || code.includes('CEDULA') || code.includes('CÉDULA');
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
                fields: this.requiresBackSide ? rows.filter((row) => back.has(row.key)) : [],
            },
            {
                id: 'other',
                labelKey: 'smartScan.otherFields',
                fields: rows.filter((row) => !front.has(row.key) && !back.has(row.key)),
            },
        ];
    }

    private sideKeys(): { front: Set<string>; back: Set<string> } {
        const mapping = this.scanResult()?.fieldMapping;
        if (mapping?.front || mapping?.back) {
            return {
                front: new Set(Object.keys(mapping.front || {})),
                back: new Set(Object.keys(mapping.back || {})),
            };
        }

        return {
            front: new Set(this.selectedTemplateFields.map((field) => field.mapKey).filter(Boolean)),
            back: new Set(this.selectedTemplateBackFields.map((field) => field.mapKey).filter(Boolean)),
        };
    }

    get smartCheck(): SmartCheckResult | null {
        return this.scanResult()?.smartCheck ?? null;
    }

    getClassification(): DocumentClassification | null {
        const extraction = this.scanResult()?.OCRExtraction as { documentClassification?: DocumentClassification } | undefined;
        return extraction?.documentClassification ?? null;
    }

    get confidencePercent(): number {
        const cls = this.getClassification();
        return Math.round((cls?.confidence ?? 0) * 100);
    }

    canOpenFlowStep(stepId: ScanToolStep): boolean {
        if (stepId === 'select') return true;
        if (stepId === 'preview' || stepId === 'upload') return Boolean(this.selectedDocType());
        return Boolean(this.scanResult());
    }

    /**
     * Moves to a step the scan has already reached.
     */
    goToFlowStep(stepId: ScanToolStep): void {
        if (stepId === this.step || !this.canOpenFlowStep(stepId)) return;
        if (stepId === 'select') {
            this.restoreSelectStep();
            return;
        }
        this.writeStep(stepId);
    }

    isFlowStepCurrent(stepId: ScanToolStep): boolean {
        return this.step === stepId;
    }

    isFlowStepDone(stepId: ScanToolStep): boolean {
        const currentIdx = this._flowStepOrder.indexOf(this.step);
        const stepIdx = this._flowStepOrder.indexOf(stepId);
        return stepIdx >= 0 && stepIdx < currentIdx;
    }

    /**
     * Keeps ?step= aligned with the visible scan step. Reading it never starts a scan.
     */
    private bindStepToUrl() {
        this._route.queryParamMap.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
            this.syncStepFromParam(params.get('step'));
        });
    }

    private syncStepFromParam(raw: string | null) {
        const requested = raw ? this.stepFromQuery(raw) : null;
        if (!requested) {
            this.writeStep('select', true);
            return;
        }
        if (!this.canOpenFlowStep(requested)) {
            if (this.requestedValidationId && requested === 'results') {
                this.pendingStep = 'results';
                return;
            }
            if (this.requestedCode && (requested === 'preview' || requested === 'upload')) {
                this.pendingStep = requested;
                return;
            }
            this.writeStep(this.fallbackStep(), true);
            return;
        }
        this.pendingStep = null;
        if (raw !== this.queryForStep(requested)) {
            this.writeStep(requested, true);
            return;
        }
        this.applyStep(requested);
    }

    private stepFromQuery(value: string): ScanToolStep | null {
        if (value === 'select') return 'select';
        if (value === 'review' || value === 'preview') return 'preview';
        if (value === 'upload') return 'upload';
        if (value === 'results') return 'results';
        return null;
    }

    private queryForStep(step: ScanToolStep): string {
        return step === 'preview' ? 'review' : step;
    }

    private fallbackStep(): ScanToolStep {
        if (this.scanResult()) return 'results';
        if (this.selectedDocType()) return 'preview';
        return 'select';
    }

    private writeStep(step: ScanToolStep, replaceUrl = false) {
        if (!this.canOpenFlowStep(step) && step !== 'select') return;
        const queryStep = this.queryForStep(step);
        const validationId = step === 'results' ? this.scanResult()?._id || null : null;
        this.applyStep(step);
        const currentParams = this._route.snapshot.queryParamMap;
        if (
            currentParams.get('step') === queryStep &&
            (currentParams.get('documentValidation') || null) === validationId
        ) {
            return;
        }
        this._router.navigate([], {
            relativeTo: this._route,
            queryParams: {
                step: queryStep,
                documentValidation: validationId,
            },
            queryParamsHandling: 'merge',
            replaceUrl,
        });
    }

    private applyStep(step: ScanToolStep) {
        if (step === 'select' && this.step !== 'select') {
            this.selectedCountry = this.lastCountry;
            this.selectedCategory = this.lastCategory;
            this.searchQuery = this.lastSearchQuery;
            if (this.selectedCountry && this.documentTypes().length === 0) {
                this.loadDocumentTypes(this.selectedCountry);
            }
        }
        if (this.step === step) return;
        this.step = step;
        this._cdr.markForCheck();
    }
}
