import { CommonModule, Location } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { samplePicture } from '../document-samples.util';
import { SmartScanService } from '../smart-scan.service';
import type { AppFeatureOption, DocumentType, DocumentTypeField, PromptTemplate } from '../smart-scan.types';
import { numberFieldFor } from './check-picker.util';
import { DocumentTypeWizardDetailsComponent } from './document-type-wizard-details.component';
import { DocumentTypeWizardFieldsComponent } from './document-type-wizard-fields.component';
import { DocumentTypeWizardSidesComponent } from './document-type-wizard-sides.component';
import { DocumentTypeWizardSmartCheckComponent } from './document-type-wizard-smart-check.component';
import { TEMPLATE_COUNTRIES } from '../template-countries';
import { DOCUMENT_TYPE_WIZARD } from './document-type-wizard.token';

@Component({
    selector: 'document-type-wizard',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        TranslocoModule,
        DocumentTypeWizardDetailsComponent,
        DocumentTypeWizardSidesComponent,
        DocumentTypeWizardFieldsComponent,
        DocumentTypeWizardSmartCheckComponent,
    ],
    providers: [{ provide: DOCUMENT_TYPE_WIZARD, useExisting: DocumentTypeWizardComponent }],
    templateUrl: './document-type-wizard.component.html',
    styleUrls: ['./document-type-wizard.component.scss'],
})
export class DocumentTypeWizardComponent implements OnInit {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _location = inject(Location);
    private _scanService = inject(SmartScanService);
    private _transloco = inject(TranslocoService);
    private _cdr = inject(ChangeDetectorRef);
    private _destroyRef = inject(DestroyRef);
    /** True after replaceState swaps /document-type/new for /document-type/:id without remounting. */
    private urlRewritten = false;

    readonly steps = ['details', 'sides', 'fields', 'smartCheck'] as const;
    private readonly _personalCategories = [
        'government_id',
        'passport',
        'license',
        'criminal',
    ];
    private readonly _businessCategories = [
        'business_document',
        'tax_document',
        'bank_document',
        'proof_of_address',
    ];
    readonly fieldTypes = ['string', 'number', 'date', 'boolean'];
    readonly availableCountries = TEMPLATE_COUNTRIES;

    get isBusinessMode(): boolean {
        return this._router.url.startsWith('/smart-business');
    }

    get isTemplatesCatalogRoute(): boolean {
        return this._router.url.includes('/document-templates');
    }

    get scanTarget(): 'business' | 'personal' {
        return this.isBusinessMode ? 'business' : 'personal';
    }

    get basePath(): string {
        return this.isBusinessMode ? '/smart-business/smart-scan' : '/smart-enroll/smart-scan';
    }

    get templatesBasePath(): string {
        return this.isBusinessMode
            ? '/smart-business/document-templates'
            : '/smart-enroll/document-templates';
    }

    get categories(): string[] {
        return this.isBusinessMode ? this._businessCategories : this._personalCategories;
    }

    country = '';
    stepIndex = 0;
    /** Opened from a scan only to connect a check. The other steps stay out of the way. */
    checkOnly = false;
    /** The code the scan had, which a copy that isn't saved yet doesn't change. */
    private scanCode = '';
    saving = false;
    loading = false;
    openedAsEdit = false;
    errorMessage = '';

    name = '';
    code = '';
    category = 'government_id';
    version = '';
    requiresBackSide = true;
    frontImage = '';
    backImage = '';
    fields: DocumentTypeField[] = [this.emptyField(0)];
    expandedField: DocumentTypeField | null = null;
    documentTypeId = '';
    defaultTemplateId = '';

    features: AppFeatureOption[] = [];
    featuresLoading = false;
    selectedFeatureId = '';
    /** The check the document has on the server, so that taking it off is saved too. */
    private savedFeatureId = '';
    fieldMap: Record<string, string> = {};
    extracting = false;
    extractionAttempted = false;
    extractionError = '';
    extractionRows: Array<{ key: string; value: string }> = [];

    ngOnInit() {
        if (this.isBusinessMode) {
            this.category = 'business_document';
            this.requiresBackSide = false;
        }
        const query = this._route.snapshot.queryParamMap;
        this.checkOnly = query.get('from') === 'scan' && query.get('step') === 'smartCheck';
        const id = this._route.snapshot.paramMap.get('id');
        if (id) {
            this.openedAsEdit = true;
            this.documentTypeId = id;
            this.bindStepToUrl();
            this.loadForEdit(id);
            return;
        }
        const forkId = this._route.snapshot.queryParamMap.get('fork');
        if (forkId) {
            this.bindStepToUrl();
            this.loadFork(forkId);
            return;
        }
        this.country = this._route.snapshot.queryParamMap.get('country') || '';
        if (!this.country) {
            if (this.isTemplatesCatalogRoute) {
                this.country = 'colombia';
            } else {
                this._router.navigate([`${this.basePath}/new`]);
                return;
            }
        }
        if (this.isBusinessMode && this.fields.length === 1 && !this.fields[0].name) {
            this.fields = [
                { page: 0, mapKey: 'legalName', name: 'Legal Corporate Name', type: 'string' },
                { page: 0, mapKey: 'taxId', name: 'Tax ID (NIT / RFC / EIN / RUC)', type: 'string' },
                { page: 0, mapKey: 'registrationNumber', name: 'Registration / Filing Number', type: 'string' },
                { page: 0, mapKey: 'entityType', name: 'Legal Entity Type', type: 'string' },
                { page: 0, mapKey: 'legalRepresentativeName', name: 'Legal Representative Name', type: 'string' },
                { page: 0, mapKey: 'registeredAddress', name: 'Registered Fiscal Address', type: 'string' },
                { page: 0, mapKey: 'issuanceDate', name: 'Issuance Date', type: 'date' },
            ];
        }
        this.bindStepToUrl();
    }

    get selectedFeature(): AppFeatureOption | undefined {
        return this.features.find((feature) => feature._id === this.selectedFeatureId);
    }

    get mapKeys(): string[] {
        const keys = this.fields.map((field) => field.mapKey);
        return [...new Set(keys.map((key) => key.trim()).filter(Boolean))];
    }

    isStepCurrent(index: number): boolean {
        return this.stepIndex === index;
    }

    goToStep(index: number) {
        if (this.saving || this.loading || index < 0 || index >= this.steps.length || index === this.stepIndex) return;
        if (!this.openedAsEdit && index > this.stepIndex) return;
        if (index < this.stepIndex) {
            this.moveToStep(index);
            return;
        }
        if (this.stepIndex <= 2) {
            if (!this.canGoNext()) return;
            if (index > this.stepIndex + 1 && !this.canSaveProgress()) return;
            this.persistProgress(index);
            return;
        }
        this.moveToStep(index);
    }

    canTryExtraction(): boolean {
        if (this.saving || this.extracting || !this.frontImage) return false;
        return !this.requiresBackSide || Boolean(this.backImage);
    }

    tryExtraction() {
        if (!this.canTryExtraction()) return;
        this.extractionError = '';
        this.runExtraction();
    }

    get countryLabel(): string {
        return this.formatCountryOption(this.country);
    }

    formatCountryOption(countryKey: string): string {
        const normalized = (countryKey || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
        if (!normalized) return '—';
        if (normalized === 'world') {
            return this._transloco.translate('smartEnrollProjects.setup.documents.category.world');
        }
        const i18nCountries = `countries.${normalized}`;
        const translatedCountries = this._transloco.translate(i18nCountries);
        if (translatedCountries && translatedCountries !== i18nCountries) {
            return translatedCountries;
        }
        const key = `smartScan.countries.${normalized}`;
        const translated = this._transloco.translate(key);
        if (translated === key) {
            return normalized.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
        }
        return translated;
    }

    get titleKey(): string {
        if (this.checkOnly) return 'smartScan.checkStep.title';
        return this.openedAsEdit ? 'smartScan.wizard.editTitle' : 'smartScan.wizard.title';
    }

    get finishKey(): string {
        if (!this.selectedFeatureId && this.savedFeatureId) return 'smartScan.checkStep.remove';
        if (this.valueMissing) return 'smartScan.checkStep.mapMissing';
        if (this.checkOnly) return `smartScan.checkStep.${this.selectedFeatureId ? 'connect' : 'without'}`;
        return this.selectedFeatureId ? 'smartScan.wizard.finish' : 'smartScan.wizard.skip';
    }

    /** The server skips a check that doesn't get everything it requires, and nobody would notice. */
    get valueMissing(): boolean {
        return (
            this.checkOnly &&
            this.featureDependencies(this.selectedFeature).some((dependency) => dependency.required && !this.fieldMap[dependency.field])
        );
    }

    /** The name the document gives to a value, next to its key. */
    fieldName(mapKey: string): string {
        return this.fields.find((field) => field.mapKey.trim() === mapKey)?.name.trim() || mapKey;
    }

    get identityReady(): boolean {
        return Boolean(this.name.trim() && this.code.trim());
    }

    get filledFieldCount(): number {
        return this.fields.filter((field) => field.name.trim() && field.mapKey.trim()).length;
    }

    canGoNext(): boolean {
        if (this.saving || this.loading) return false;
        if (this.stepIndex === 0) return Boolean(this.name.trim() && this.code.trim() && this.category && this.country);
        if (this.stepIndex === 1) {
            if (!this.frontImage) return false;
            return !this.requiresBackSide || Boolean(this.backImage);
        }
        if (this.stepIndex === 2) return this.fields.some((field) => field.name.trim() && field.mapKey.trim());
        return !this.valueMissing;
    }

    previousStep() {
        if (this.stepIndex === 0 || this.checkOnly) {
            this.backToScan();
            return;
        }
        this.writeStep(this.stepIndex - 1);
    }

    nextStep() {
        if (!this.canGoNext()) return;
        this.errorMessage = '';

        if (this.stepIndex <= 2) {
            this.persistProgress(this.stepIndex + 1);
            return;
        }
        if (this.stepIndex === this.steps.length - 1) {
            this.finish();
        }
    }

    backToScan() {
        if (this.isTemplatesCatalogRoute) {
            const queryParams: Record<string, string> = {};
            if (this.country) queryParams['country'] = this.country;
            this._router.navigate([this.templatesBasePath], { queryParams });
            return;
        }
        const queryParams: Record<string, string> = {};
        if (this.country) queryParams['country'] = this.country;
        const code = this.documentTypeId ? this.code.trim() : this.scanCode;
        if (code) {
            queryParams['documentType'] = code;
            if (this.checkOnly) queryParams['step'] = 'review';
        }
        this._router.navigate([`${this.basePath}/new`], { queryParams });
    }

    private loadFork(id: string) {
        this.loading = true;
        this._scanService.getDocumentType(id).subscribe({
            next: (response) => {
                const documentType = response?.data;
                if (!documentType || documentType.client) {
                    if (documentType?.client) {
                        const editBase = this.isTemplatesCatalogRoute
                            ? [this.templatesBasePath, documentType._id]
                            : [`${this.basePath}/document-type`, documentType._id];
                        this._router.navigate(editBase);
                        return;
                    }
                    this.backToScan();
                    return;
                }
                this.prefillFromSystem(documentType);
            },
            error: () => this.backToScan(),
        });
    }

    private prefillFromSystem(documentType: DocumentType) {
        this.documentTypeId = '';
        this.scanCode = documentType.code || '';
        this._scanService.getPromptTemplates(documentType._id).subscribe({
            next: (response) => {
                const rows = Array.isArray(response.data) ? response.data : [];
                const template = rows[0];
                this.applyLoadedType(documentType, template);
                if (template?.fields?.length) this.fields = this.copyFields(template.fields);
                this.openOwnedCopyOrStay(documentType.code);
            },
            error: () => {
                this.applyLoadedType(documentType);
                this.openOwnedCopyOrStay(documentType.code);
            },
        });
    }

    private openOwnedCopyOrStay(code: string) {
        this._scanService.getDocumentTypes(this.country, true, this.scanTarget).subscribe({
            next: () => {
                const owned = this._scanService.documentTypes().find((type) => type.code === code && type.client);
                if (owned) {
                    const editBase = this.isTemplatesCatalogRoute
                        ? [this.templatesBasePath, owned._id]
                        : [`${this.basePath}/document-type`, owned._id];
                    this._router.navigate(editBase, {
                        queryParams: this.checkOnly ? { step: 'smartCheck', from: 'scan' } : {},
                        replaceUrl: this.checkOnly,
                    });
                    return;
                }
                this.loading = false;
                this._cdr.markForCheck();
            },
            error: () => {
                this.loading = false;
                this._cdr.markForCheck();
            },
        });
    }

    onCodeInput(value: string) {
        this.code = value.toUpperCase().replace(/[^A-Z0-9_]/g, '');
    }

    onRequiresBackSideChange(bothSides: boolean) {
        this.requiresBackSide = bothSides;
        if (!bothSides) {
            this.backImage = '';
            this.fields.forEach((field) => {
                if (field.page === 1) field.page = 0;
            });
        }
    }

    onImageSelected(event: Event, side: 'front' | 'back') {
        const file = (event.target as HTMLInputElement).files?.[0];
        if (!file || !file.type.startsWith('image/')) return;

        const reader = new FileReader();
        reader.onload = () => {
            const result = typeof reader.result === 'string' ? reader.result : '';
            if (side === 'front') this.frontImage = result;
            else this.backImage = result;
            this._cdr.markForCheck();
        };
        reader.readAsDataURL(file);
    }

    /** What is saved stays the address the document has. Only the picture on the page changes. */
    sampleOf(side: 'front' | 'back'): string | undefined {
        const { code, frontImage, backImage } = this;
        return samplePicture({ code, client: this.openedAsEdit ? 'own' : null, frontImage, backImage }, side);
    }

    get frontFields(): DocumentTypeField[] {
        return this.fields.filter((field) => field.page !== 1);
    }

    get backFields(): DocumentTypeField[] {
        return this.fields.filter((field) => field.page === 1);
    }

    /**
     * Adds a field on the given side and opens it for editing.
     */
    addField(page: 0 | 1): void {
        const field = this.emptyField(page);
        this.fields.push(field);
        this.expandedField = field;
    }

    /**
     * Opens one field and closes whichever field was open.
     */
    toggleField(field: DocumentTypeField): void {
        this.expandedField = this.expandedField === field ? null : field;
    }

    /**
     * Moves a field between the front and back boxes.
     */
    moveField(field: DocumentTypeField, page: 0 | 1): void {
        field.page = page;
    }

    removeField(field: DocumentTypeField): void {
        if (this.fields.length === 1) return;
        const index = this.fields.indexOf(field);
        if (index < 0) return;
        this.fields.splice(index, 1);
        if (this.expandedField === field) this.expandedField = null;
    }

    fieldLabel(field: DocumentTypeField, index: number): string {
        const name = field.name.trim();
        if (name) return name;
        const title = this._transloco.translate('smartScan.wizard.fieldsStep.fieldTitle');
        return `${title} ${index + 1}`;
    }

    onFeatureChange(featureId: string) {
        this.selectedFeatureId = featureId;
        this.fieldMap = {};
        const number = this.featureDependencies(this.selectedFeature).find((dependency) => dependency.field === 'documentNumber');
        const numberKey =
            number && !this.mapKeys.includes('documentNumber') ? numberFieldFor(number.description, this.fields) : '';
        if (numberKey) this.fieldMap['documentNumber'] = numberKey;
        for (const dependency of this.featureDependencies(this.selectedFeature)) {
            const fixed = this.dependencyEnums(dependency);
            if (fixed.length === 1) {
                this.fieldMap[dependency.field] = `literal:${fixed[0]}`;
                continue;
            }
            const match = this.mapKeys.find((key) => key === dependency.field);
            if (match) {
                this.fieldMap[dependency.field] = match;
                continue;
            }
            // Of the kinds of document the check takes, the one this document is, or the one its number is.
            const kind = [this.code.trim(), numberKey.toUpperCase()].find((value) => value && fixed.includes(value));
            if (kind) this.fieldMap[dependency.field] = `literal:${kind}`;
        }
    }

    /**
     * Values the endpoint accepts as a constant, such as CCPA for documentType.
     */
    dependencyEnums(dependency: { enum?: string[] | null }): string[] {
        if (!Array.isArray(dependency.enum)) return [];
        return dependency.enum.map((value) => String(value).trim()).filter(Boolean);
    }

    /**
     * Dependencies the catalog actually returned as a list.
     */
    featureDependencies(feature?: AppFeatureOption): NonNullable<AppFeatureOption['dependencies']> {
        if (!feature || !Array.isArray(feature.dependencies)) return [];
        return feature.dependencies;
    }

    private persistProgress(nextIndex: number) {
        if (this.documentTypeId) {
            this.updateOwnedDocumentType(nextIndex);
            return;
        }
        this.createDocumentType(nextIndex);
    }

    private createDocumentType(nextIndex: number) {
        this.saving = true;
        this._scanService
            .createDocumentType(this.newDocumentBody())
            .subscribe({
                next: (response) => {
                    this.documentTypeId = response.data?._id || '';
                    this.defaultTemplateId = response.data?.promptTemplate?._id || '';
                    this.adoptSavedImages(response.data);
                    this.rememberDocumentUrl();
                    this.afterOwnedSave(nextIndex);
                },
                error: (err) => {
                    const message = err?.error?.message || err?.message || '';
                    if (String(message).includes('code_already_exists')) {
                        this.saving = false;
                        this.openOwnedCopyOrStay(this.code.trim());
                        return;
                    }
                    this.fail(err);
                },
            });
    }

    private newDocumentBody() {
        return {
            name: this.name.trim(),
            code: this.code.trim(),
            category: this.category,
            country: this.country,
            version: this.version.trim() || undefined,
            fields: this.cleanFields(this.fields),
            frontImage: this.frontImage,
            backImage: this.requiresBackSide ? this.backImage : '',
            requiresBackSide: this.requiresBackSide,
        };
    }

    private loadFeatures() {
        this.featuresLoading = true;
        this._scanService.getSmartCheckFeatures(this.country).subscribe({
            next: (response) => {
                const rows = Array.isArray(response.data) ? response.data : [];
                const country = this.country.trim().toLowerCase();
                this.features = rows
                    .filter((feature) => !country || (feature.country || '').trim().toLowerCase() === country);
                this.applyLiteralDefaults();
                this.featuresLoading = false;
                this._cdr.markForCheck();
            },
            error: () => {
                this.features = [];
                this.featuresLoading = false;
                this._cdr.markForCheck();
            },
        });
    }

    private finish() {
        if (!this.selectedFeatureId && !this.savedFeatureId) {
            this.backToScan();
            return;
        }
        if (!this.documentTypeId) {
            this.createWithCheck();
            return;
        }
        this.saveCheck();
    }

    /** Verifik's documents are shared, so a check goes on the team's own copy. */
    private createWithCheck() {
        this.saving = true;
        this._scanService.createDocumentType(this.newDocumentBody()).subscribe({
            next: (response) => {
                this.documentTypeId = response.data?._id || '';
                this.defaultTemplateId = response.data?.promptTemplate?._id || '';
                if (this.documentTypeId) this.saveCheck();
                else this.fail({});
            },
            error: (err) => this.fail(err),
        });
    }

    private saveCheck() {
        const smartCheckFieldMap = (this.selectedFeature?.dependencies || [])
            .map((dependency) => this.fieldMapRow(dependency.field))
            .filter((row) => row.mapKey || row.literal);

        this.saving = true;
        this._scanService
            .updateDocumentType(this.documentTypeId, {
                appFeature: this.selectedFeatureId || null,
                smartCheckFieldMap: this.selectedFeatureId ? smartCheckFieldMap : [],
            })
            .subscribe({
                next: () => this.backToScan(),
                error: (err) => this.fail(err),
            });
    }

    private fail(err: { error?: { message?: string }; message?: string }) {
        this.saving = false;
        this.errorMessage =
            err?.error?.message || err?.message || this._transloco.translate('smartScan.wizard.saveError');
        this._cdr.markForCheck();
    }

    private cleanFields(fields: DocumentTypeField[]): DocumentTypeField[] {
        return fields
            .filter((field) => field.name.trim() && field.mapKey.trim())
            .map((field) => ({
                name: field.name.trim(),
                type: field.type || 'string',
                mapKey: field.mapKey.trim(),
                page: this.requiresBackSide ? field.page : 0,
            }));
    }

    private emptyField(page: number): DocumentTypeField {
        return { name: '', type: 'string', mapKey: '', page };
    }

    private loadForEdit(id: string) {
        this.loading = true;
        this._scanService.getDocumentType(id).subscribe({
            next: (response) => {
                const documentType = response?.data;
                if (!documentType?.client) {
                    this.backToScan();
                    return;
                }
                this.loadOwnedTemplates(id, documentType);
            },
            error: () => this.backToScan(),
        });
    }

    /**
     * Reads front-only vs both sides from the linked template.
     * Falls back to a back sample only when `requiresBackSide` is undefined.
     */
    private applyLoadedType(documentType: DocumentType, linkedTemplate?: PromptTemplate) {
        this.country = documentType.country || '';
        this.name = documentType.name || '';
        this.code = documentType.code || '';
        this.category = documentType.category || 'government_id';
        this.version = documentType.version || '';
        this.frontImage = documentType.frontImage || '';
        this.backImage = documentType.backImage || '';
        const template = linkedTemplate ?? this.embeddedPromptTemplate(documentType);
        this.requiresBackSide = template?.requiresBackSide ?? Boolean(documentType.backImage);
        this.fields = this.copyFields(documentType.fields);
        this.selectedFeatureId = this.featureId(documentType.appFeature);
        this.savedFeatureId = this.selectedFeatureId;
        this.fieldMap = {};
        for (const row of documentType.smartCheckFieldMap || []) {
            if (!row.dependencyField) continue;
            if (row.literal) this.fieldMap[row.dependencyField] = `literal:${row.literal}`;
            else if (row.mapKey) this.fieldMap[row.dependencyField] = row.mapKey;
        }
        if (this.steps[this.stepIndex] === 'smartCheck') this.loadFeatures();
    }

    private loadOwnedTemplates(documentTypeId: string, documentType: DocumentType) {
        this._scanService.getPromptTemplates(documentTypeId).subscribe({
            next: (response) => {
                const rows = Array.isArray(response.data) ? response.data : [];
                const template = this.splitTemplates(rows, documentType.name || '');
                this.applyLoadedType(documentType, template);
                this.loading = false;
                this._cdr.markForCheck();
            },
            error: () => {
                this.applyLoadedType(documentType);
                this.loading = false;
                this._cdr.markForCheck();
            },
        });
    }

    /** Named template for this document, or the first linked row when the name does not match. */
    private splitTemplates(rows: PromptTemplate[], documentName: string): PromptTemplate | undefined {
        const named = rows.find((row) => row.name === documentName) || rows[0];
        this.defaultTemplateId = named?._id || '';
        return named;
    }

    private embeddedPromptTemplate(documentType: DocumentType): PromptTemplate | undefined {
        const linked = documentType.promptTemplate;
        return linked && typeof linked === 'object' ? linked : undefined;
    }

    private updateOwnedDocumentType(nextIndex = 3) {
        this.saving = true;
        const fields = this.cleanFields(this.fields);
        this._scanService
            .updateDocumentType(this.documentTypeId, {
                name: this.name.trim(),
                code: this.code.trim(),
                category: this.category,
                country: this.country,
                version: this.version.trim() || null,
                fields,
                frontImage: this.frontImage,
                backImage: this.requiresBackSide ? this.backImage : '',
            })
            .subscribe({
                next: (response) => {
                    this.adoptSavedImages(response.data);
                    this.syncDefaultTemplate(fields, nextIndex);
                },
                error: (err) => this.fail(err),
            });
    }

    private syncDefaultTemplate(fields: DocumentTypeField[], nextIndex: number) {
        if (!this.defaultTemplateId) {
            this.afterOwnedSave(nextIndex);
            return;
        }
        this._scanService
            .updatePromptTemplate(this.defaultTemplateId, {
                active: true,
                country: this.country,
                description: this.name.trim(),
                documentCategory: this.category,
                fields,
                format: 'json',
                name: this.name.trim(),
                requiresBackSide: this.requiresBackSide,
            })
            .subscribe({
                next: () => this.afterOwnedSave(nextIndex),
                error: (err) => this.fail(err),
            });
    }

    private afterOwnedSave(nextIndex: number) {
        this.saving = false;
        this.rememberDocumentUrl();
        if (nextIndex !== this.stepIndex) this.moveToStep(nextIndex);
        this._cdr.markForCheck();
    }

    private rememberDocumentUrl() {
        if (!this.documentTypeId) return;
        const url = this.documentUrl(this.steps[this.stepIndex]);
        this._location.replaceState(url);
        this.openedAsEdit = true;
        if (!this._route.snapshot.paramMap.get('id')) this.urlRewritten = true;
    }

    private documentUrl(step: string): string {
        const commands = this.isTemplatesCatalogRoute
            ? [this.templatesBasePath, this.documentTypeId]
            : [`${this.basePath}/document-type`, this.documentTypeId];
        return this._router.serializeUrl(
            this._router.createUrlTree(commands, {
                queryParams: { step },
            })
        );
    }

    private adoptSavedImages(documentType: DocumentType | null | undefined) {
        if (!documentType?.frontImage && !documentType?.backImage) return;
        if (documentType.frontImage) this.frontImage = documentType.frontImage;
        this.backImage = documentType.backImage || '';
    }

    private runExtraction() {
        if (!this.frontImage) return;
        this.extracting = true;
        this.extractionError = '';
        this._scanService.identifyDocumentFields(this.frontImage, this.requiresBackSide ? this.backImage : undefined).subscribe({
            next: (response) => {
                const rows = Array.isArray(response?.data) ? response.data : [];
                const fields = this.toDocumentFields(rows);
                if (fields.length) this.fields = fields;
                this.extractionRows = fields.map((field) => ({ key: field.mapKey, value: field.name }));
                this.extractionAttempted = true;
                this.extracting = false;
                this._cdr.markForCheck();
            },
            error: (err) => {
                this.extracting = false;
                this.extractionError =
                    err?.error?.message || err?.message || this._transloco.translate('smartScan.wizard.fieldsStep.extractionError');
                this._cdr.markForCheck();
            },
        });
    }

    private toDocumentFields(rows: DocumentTypeField[]): DocumentTypeField[] {
        const fields = rows
            .filter((field) => field?.name?.trim() && field?.mapKey?.trim())
            .map((field) => ({
                name: field.name.trim(),
                mapKey: field.mapKey.trim(),
                type: this.normalizeFieldType(field.type),
                page: this.requiresBackSide && (Number(field.page) === 1 || Number(field.page) === 2) ? 1 : 0,
            }));

        return fields;
    }

    private normalizeFieldType(type: string | undefined): string {
        const normalized = (type || '').toLowerCase();
        if (normalized === 'string' || normalized === 'number' || normalized === 'date' || normalized === 'boolean') {
            return normalized;
        }
        return 'string';
    }

    private canSaveProgress(): boolean {
        if (!this.name.trim() || !this.code.trim() || !this.category || !this.frontImage) return false;
        if (this.requiresBackSide && !this.backImage) return false;
        return this.fields.some((field) => field.name.trim() && field.mapKey.trim());
    }

    private moveToStep(index: number) {
        this.writeStep(index);
    }

    /**
     * Keeps the visible step aligned with ?step=, including browser back and forward.
     * Reading the param never saves the document.
     */
    private bindStepToUrl() {
        this._route.queryParamMap.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
            if (this.urlRewritten) return;
            this.syncStepFromParam(params.get('step'));
        });

        const locationSub = this._location.subscribe(() => {
            if (!this.urlRewritten) return;
            const index = this.stepIndexFromParam(this.stepFromLocation());
            this.applyStep(index ?? 0);
        });
        this._destroyRef.onDestroy(() => locationSub.unsubscribe());
    }

    private syncStepFromParam(step: string | null) {
        const index = this.stepIndexFromParam(step);
        if (index == null) {
            this.writeStep(0, { replaceUrl: true });
            return;
        }
        this.applyStep(index);
    }

    private stepIndexFromParam(step: string | null): number | null {
        if (!step) return null;
        const index = (this.steps as readonly string[]).indexOf(step);
        if (!this.canOpenStep(index)) return null;
        return index;
    }

    private canOpenStep(index: number): boolean {
        if (index < 0 || index >= this.steps.length) return false;
        if (this._route.snapshot.paramMap.get('id') || this.documentTypeId) return true;
        return index === 0 || (this.checkOnly && this.steps[index] === 'smartCheck');
    }

    private stepFromLocation(): string | null {
        const path = this._location.path();
        const query = path.includes('?') ? path.slice(path.indexOf('?') + 1) : '';
        return new URLSearchParams(query).get('step');
    }

    private writeStep(index: number, options?: { replaceUrl?: boolean }) {
        if (!this.canOpenStep(index)) return;
        const step = this.steps[index];

        if (this.urlRewritten && this.documentTypeId) {
            const url = this.documentUrl(step);
            const current = this._location.path().split('#')[0];
            if (current !== url) {
                if (options?.replaceUrl) this._location.replaceState(url);
                else this._location.go(url);
            }
            this.applyStep(index);
            return;
        }

        if (this._route.snapshot.queryParamMap.get('step') === step) {
            this.applyStep(index);
            return;
        }

        this._router.navigate([], {
            relativeTo: this._route,
            queryParams: { step },
            queryParamsHandling: 'merge',
            replaceUrl: options?.replaceUrl ?? false,
        });
    }

    private applyStep(index: number) {
        if (index === this.stepIndex) return;
        this.stepIndex = index;
        this.errorMessage = '';
        if (this.steps[index] === 'smartCheck' && this.country) this.loadFeatures();
        this._cdr.markForCheck();
    }

    private copyFields(fields: DocumentTypeField[] | undefined): DocumentTypeField[] {
        if (!fields?.length) return [this.emptyField(0)];
        return fields.map((field) => ({
            name: field.name,
            type: field.type || 'string',
            mapKey: field.mapKey || '',
            page: field.page || 0,
        }));
    }

    private featureId(value: DocumentType['appFeature']): string {
        if (!value) return '';
        if (typeof value === 'string') return value;
        return value._id || '';
    }

    /**
     * A dependency with one accepted code, such as CCPA, is sent as that code unless the user chose a field.
     */
    private applyLiteralDefaults() {
        for (const dependency of this.featureDependencies(this.selectedFeature)) {
            if (this.fieldMap[dependency.field]) continue;
            const fixed = this.dependencyEnums(dependency);
            if (fixed.length !== 1) continue;
            this.fieldMap[dependency.field] = `literal:${fixed[0]}`;
        }
    }

    private fieldMapRow(field: string): { dependencyField: string; mapKey: string; literal: string } {
        const chosen = this.fieldMap[field] || '';
        if (chosen.startsWith('literal:')) {
            return { dependencyField: field, mapKey: '', literal: chosen.slice('literal:'.length) };
        }
        return { dependencyField: field, mapKey: chosen, literal: '' };
    }
}
