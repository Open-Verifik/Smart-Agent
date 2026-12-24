import { ChangeDetectionStrategy, Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { getVerifikDocsTopicUrl } from 'app/core/docs/verifik-docs-urls';
import { Observable, Subscription, catchError, forkJoin, map, of, switchMap } from 'rxjs';
import { DocumentLivenessForensicsPanelComponent } from '../../../smart-scan/document-liveness/document-liveness-forensics-panel.component';
import {
    buildDefaultLivenessConfig,
    buildLivenessRequestPayload,
} from '../../../smart-scan/document-liveness/document-liveness-forensics.util';
import type { CedulaBarcodeValidation } from '../../../projects/barcode-validation-panel.component';
import type { DocumentLivenessResult, ScanResult } from '../../../smart-scan/smart-scan.types';
import { BiometricsDemoApiService } from '../../services/biometrics-demo-api.service';
import type { ApiErrorResponse } from '../../services/biometrics-demo.types';
import { isInsufficientCreditsError } from '../../services/biometrics-demo.util';
import {
    type DocumentChoice,
    type DocumentKind,
    SidesVerdict,
    countryLabel,
    documentCountries,
    documentFields,
    documentsOfCountry,
    isCedulaCode,
    fieldLabel,
    frontDataForBarcode,
    isColombianCedula,
    mrzSidesVerdict,
    mrzValidationOf,
    sidesVerdict,
} from '../../services/document-sides.util';
import type { CaptureMethod } from '../../shared/demo-capture-panel.component';
import { DemoPageShellComponent } from '../../shared/demo-page-shell.component';
import { DemoRelatedDocsSectionComponent } from '../../shared/demo-related-docs-section.component';
import type { DemoRelatedDocItem } from '../../shared/demo-related-docs-section.types';
import { DemoResultActionsComponent } from '../../shared/demo-result-actions.component';
import { DemoSandboxResultBannerComponent } from '../../shared/demo-sandbox-result-banner.component';
import { DemoStageHeroComponent } from '../../shared/demo-stage-hero.component';
import { DemoStepPillsComponent } from '../../shared/demo-step-pills.component';
import { DocumentLiveCameraComponent } from '../../shared/document-live-camera.component';

type Step = 'choose' | 'capture' | 'review' | 'processing' | 'result';
type Side = 'front' | 'back';
type ErrorKind = 'credits' | 'wrongDocument' | 'noNumber' | 'failed';
type StepError = { kind: ErrorKind; title: string; message: string; code: string; insufficientCredits: boolean };

/** Answers of the reading that say what is wrong with the document. */
const ERROR_KINDS: Record<string, ErrorKind> = {
    document_type_mismatch: 'wrongDocument',
    document_number_is_not_extracted: 'noNumber',
};
const ERROR_TEXTS: Record<ErrorKind, { title: string; message: string }> = {
    credits: { title: 'title', message: 'credits' },
    wrongDocument: { title: 'wrongDocumentTitle', message: 'wrongDocument' },
    noNumber: { title: 'noNumberTitle', message: 'noNumber' },
    failed: { title: 'title', message: 'failed' },
};
/** One request of the check: it has a result, or the reason it has none. */
type Outcome<T> = { result: T | null; error: StepError | null };
type SidesState = SidesVerdict | 'noBack' | 'failed';

const SIDES_LOOK: Record<SidesState, { icon: string; tone: string }> = {
    match: { icon: 'check_circle', tone: 'text-emerald-600 dark:text-emerald-400' },
    mismatch: { icon: 'error', tone: 'text-rose-600 dark:text-rose-400' },
    unreadable: { icon: 'help', tone: 'text-stone-500 dark:text-stone-400' },
    unsupported: { icon: 'info', tone: 'text-stone-500 dark:text-stone-400' },
    noBack: { icon: 'flip', tone: 'text-stone-500 dark:text-stone-400' },
    failed: { icon: 'error', tone: 'text-rose-600 dark:text-rose-400' },
};

/** The last country chosen, so the list opens on it next time. */
const COUNTRY_KEY = 'verifik.demos.documentCountry';

/** The API refuses photos over 8 MB and works at 1536 pixels, so larger files are reduced first. */
const MAX_UPLOAD_BYTES = 6 * 1024 * 1024;
const MAX_UPLOAD_EDGE = 3000;

const readAsDataUrl = (file: Blob): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });

/** Reads the photo and fails when the browser cannot show it, before it is sent or charged. */
const loadPhoto = async (file: File): Promise<string> => {
    const bitmap = await createImageBitmap(file);
    try {
        if (file.size <= MAX_UPLOAD_BYTES) return await readAsDataUrl(file);
        const scale = Math.min(1, MAX_UPLOAD_EDGE / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(bitmap.width * scale);
        canvas.height = Math.round(bitmap.height * scale);
        canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg', 0.92);
    } finally {
        bitmap.close();
    }
};

@Component({
    selector: 'app-document-liveness-demo',
    standalone: true,
    imports: [
        RouterLink,
        TranslocoModule,
        DemoPageShellComponent,
        DemoRelatedDocsSectionComponent,
        DemoResultActionsComponent,
        DemoSandboxResultBannerComponent,
        DemoStageHeroComponent,
        DemoStepPillsComponent,
        DocumentLiveCameraComponent,
        DocumentLivenessForensicsPanelComponent,
    ],
    templateUrl: './document-liveness-demo.component.html',
    styleUrl: '../../styles/_demos-theme.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentLivenessDemoComponent implements OnDestroy {
    private readonly _api = inject(BiometricsDemoApiService);
    private readonly _transloco = inject(TranslocoService);
    private _request: Subscription | null = null;
    private _choices: Subscription | null = null;

    readonly stepLabels = [
        'smartEnrollDemos.documentLiveness.stepDocument',
        'smartEnrollDemos.documentLiveness.stepScan',
        'smartEnrollDemos.documentLiveness.stepResult',
    ];

    readonly checks = [
        { id: 'screen', icon: 'screenshot_monitor', labelKey: 'smartScan.liveness.pipeline.screenReplay' },
        { id: 'print', icon: 'print', labelKey: 'smartScan.liveness.pipeline.printedCopy' },
        { id: 'portrait', icon: 'portrait', labelKey: 'smartScan.liveness.pipeline.portraitSubstitution' },
        { id: 'edit', icon: 'auto_fix_high', labelKey: 'smartScan.liveness.pipeline.digitalManipulation' },
    ];

    readonly countryLabel = countryLabel;
    readonly kindIcons: Record<DocumentKind, string> = {
        government_id: 'id_card',
        passport: 'menu_book',
        license: 'directions_car',
    };

    readonly step = signal<Step>('choose');
    /** Every document we have a template for. Empty while loading, and when the list can't be loaded. */
    readonly choices = signal<DocumentChoice[]>([]);
    readonly choicesState = signal<'loading' | 'ready' | 'failed'>('loading');
    readonly country = signal(localStorage.getItem(COUNTRY_KEY) ?? '');
    /** The document being scanned. Null reads it without a template. */
    readonly choice = signal<DocumentChoice | null>(null);
    readonly countries = computed(() => documentCountries(this.choices()));
    readonly documents = computed(() => documentsOfCountry(this.choices(), this.country()));
    readonly isCedula = computed(
        () => isCedulaCode(this.choice()?.code) || isColombianCedula(this.reading()?.result ?? null)
    );
    /** True when the reading says this is not the document that was chosen. */
    readonly wrongDocument = computed(
        () => this.reading()?.result?.OCRExtraction?.documentClassification?.isMatch === false
    );

    readonly captureMode = signal<CaptureMethod>('camera');
    /** The side being photographed. */
    readonly side = signal<Side>('front');
    readonly front = signal('');
    /** Optional: without it the front is checked alone, and the sides are not compared. */
    readonly back = signal('');
    readonly uploadError = signal(false);

    readonly liveness = signal<Outcome<DocumentLivenessResult> | null>(null);
    readonly reading = signal<Outcome<ScanResult> | null>(null);
    readonly barcode = signal<Outcome<CedulaBarcodeValidation> | null>(null);

    readonly sides = computed(() =>
        (['front', 'back'] as const).flatMap((id) => (this[id]() ? [{ id, photo: this[id]() }] : []))
    );
    readonly currentStep = computed(() => (this.step() === 'result' ? 3 : this.step() === 'choose' ? 1 : 2));

    /** The first request that failed. Trying again sends only the requests that have no result. */
    readonly error = computed(() => this.liveness()?.error ?? this.reading()?.error ?? this.barcode()?.error ?? null);
    readonly fields = computed(() =>
        documentFields(this.reading()?.result ?? null).map((field) => ({ ...field, label: this._label(field.key) }))
    );
    /** Set when the reading compared the front with the lines of letters and digits on the back. */
    readonly mrz = computed(() => (this.back() ? mrzValidationOf(this.reading()?.result ?? null) : null));
    readonly sidesState = computed<SidesState>(() => {
        if (!this.back()) return 'noBack';
        const scan = this.reading()?.result ?? null;
        if (!scan || this.barcode()?.error) return 'failed';
        const mrz = this.mrz();
        if (mrz) return mrzSidesVerdict(mrz);

        return sidesVerdict(this.isCedula(), this.barcode()?.result ?? null);
    });
    readonly sidesLook = computed(() => SIDES_LOOK[this.sidesState()]);
    /** Front against barcode, field by field, when the barcode was read. */
    readonly comparison = computed(() => {
        const mrz = this.mrz();
        if (mrz) {
            return (mrz.compared ?? []).map((row) => ({
                key: row.field,
                front: this._sideValue(row.field, row.front),
                back: this._sideValue(row.field, row.back),
                label: this._label(row.field),
                differs: row.agrees === false,
            }));
        }
        const code = this.barcode()?.result;
        if (!code?.barcode) return [];
        const front = frontDataForBarcode(this.reading()?.result ?? null);
        const differs = new Set(code.disagreements ?? []);
        const rows = [
            { key: 'documentNumber', front: front.documentNumber, back: code.barcode.documentNumber },
            { key: 'fullName', front: [front.firstName, front.lastName].filter(Boolean).join(' '), back: code.barcode.fullName },
        ];

        return rows
            .filter((row) => row.front || row.back)
            .map((row) => ({
                ...row,
                label: this._label(row.key),
                differs: differs.has(row.key) || (row.key === 'fullName' && (differs.has('firstName') || differs.has('lastName'))),
            }));
    });

    readonly relatedDocs: DemoRelatedDocItem[] = (
        ['documentLiveness', 'documentLivenessScoring', 'documentLivenessCreate'] as const
    ).map((topic, i) => ({
        href: getVerifikDocsTopicUrl(topic, this._transloco.getActiveLang()),
        title: this._transloco.translate(`smartEnrollDemos.documentLiveness.relatedDocs.${i}.title`),
        description: this._transloco.translate(`smartEnrollDemos.documentLiveness.relatedDocs.${i}.description`),
        badge: this._transloco.translate(`smartEnrollDemos.documentLiveness.relatedDocs.${i}.badge`),
    }));

    constructor() {
        if (!this._api.ensureAuthenticated()) return;
        this._choices = this._api.listDocumentChoices().subscribe({
            next: (choices) => {
                this.choices.set(choices);
                this.choicesState.set(choices.length ? 'ready' : 'failed');
                if (!this.countries().includes(this.country())) this.country.set('');
            },
            error: () => this.choicesState.set('failed'),
        });
    }

    setCountry(country: string): void {
        this.country.set(country);
        this.choice.set(null);
        localStorage.setItem(COUNTRY_KEY, country);
    }

    /** Starts the scan for one document, or for any document when none is given. */
    start(choice: DocumentChoice | null): void {
        this.choice.set(choice);
        this.reset();
    }

    /** Back to the list of documents. The photos belong to the document that was chosen, so they go. */
    changeDocument(): void {
        this._clear();
        this.step.set('choose');
    }

    ngOnDestroy(): void {
        this._choices?.unsubscribe();
        this._request?.unsubscribe();
    }

    setMode(mode: CaptureMethod): void {
        this.captureMode.set(mode);
        this.uploadError.set(false);
    }

    async onFiles(files: FileList | null | undefined): Promise<void> {
        const file = files?.[0];
        if (!file) return;
        this.uploadError.set(false);
        try {
            this.onPhoto(await loadPhoto(file));
        } catch {
            this.uploadError.set(true);
        }
    }

    onPhoto(photo: string): void {
        const side = this.side();
        this[side].set(photo);
        // A new photo makes what was read from the old one wrong.
        if (side === 'front') this.liveness.set(null);
        this.reading.set(null);
        this.barcode.set(null);
        this.step.set('review');
    }

    /** Photographs one side, and keeps the photo of the other one. */
    capture(side: Side): void {
        this.side.set(side);
        this.uploadError.set(false);
        this.step.set('capture');
    }

    /** Goes back to the review without a new photo. */
    cancelCapture(): void {
        this.step.set('review');
    }

    /**
     * Sent only after the person has seen the photos, because every request is charged. Liveness runs
     * on the front alone, as in a sign-up, so a document is charged once. On a retry, a request that
     * already has its result is not sent, or charged, again.
     */
    check(): void {
        if (!this.front() || this.step() === 'processing' || !this._api.ensureAuthenticated()) return;
        this.step.set('processing');
        const back = this.back();
        const liveness$ = this._once(this.liveness(), () =>
            this._api.checkDocumentLiveness(buildLivenessRequestPayload(this.front(), buildDefaultLivenessConfig(true)))
        );
        const reading$ = this._once(this.reading(), () => this._api.readDocument(this.front(), back || undefined, this.choice()?.code));

        this._request = forkJoin([liveness$, reading$])
            .pipe(
                switchMap(([liveness, reading]) => {
                    this.liveness.set(liveness);
                    this.reading.set(reading);
                    // Without the data of the front there is nothing to compare the barcode with.
                    if (!back || !reading.result || !this.isCedula()) return of(null);

                    return this._once(this.barcode(), () =>
                        this._api.compareCedulaBarcode(back, frontDataForBarcode(reading.result))
                    );
                })
            )
            .subscribe((barcode) => {
                this.barcode.set(barcode);
                this.step.set('result');
            });
    }

    /** Scans another document of the same type. */
    reset(): void {
        this._clear();
        this.capture('front');
    }

    private _clear(): void {
        this._request?.unsubscribe();
        this.front.set('');
        this.back.set('');
        this.liveness.set(null);
        this.reading.set(null);
        this.barcode.set(null);
    }

    private _once<T>(done: Outcome<T> | null, request: () => Observable<T | null>): Observable<Outcome<T>> {
        if (done?.result) return of(done);

        return request().pipe(
            map((result) => ({ result, error: result ? null : this._describe(null) })),
            catchError((err: ApiErrorResponse) => of({ result: null, error: this._describe(err) }))
        );
    }

    /** A compared value as it is shown: the sex comes as a word of the API. */
    private _sideValue(field: string, value?: string): string {
        if (field !== 'sex' || (value !== 'male' && value !== 'female')) return value ?? '';

        return this._transloco.translate(`smartEnrollDemos.documentLiveness.sides.${value}`);
    }

    /** A translated name for a field, or its key in plain words. */
    private _label(key: string): string {
        const path = `smartEnrollDemos.documentLiveness.fields.${key}`;
        const label = this._transloco.translate(path);

        return label === path ? fieldLabel(key) : label;
    }

    private _describe(err: ApiErrorResponse | null): StepError {
        const insufficientCredits = isInsufficientCreditsError(err);
        const code = String(err?.message ?? err?.error ?? '').replace(/^\d{3}:/, '').trim();
        const kind: ErrorKind = insufficientCredits ? 'credits' : (ERROR_KINDS[code] ?? 'failed');
        const texts = ERROR_TEXTS[kind];
        const base = 'smartEnrollDemos.documentLiveness';
        const document = this.choice()?.name ?? this._transloco.translate(`${base}.choose.otherChosen`);

        return {
            kind,
            insufficientCredits,
            // Only a short code is shown as it came. Anything longer could be a raw server message.
            code: kind === 'failed' && /^[a-z0-9_]{3,60}$/.test(code) ? code : '',
            title: this._transloco.translate(`${base}.errors.${texts.title}`),
            message: this._transloco.translate(`${base}.errors.${texts.message}`, { document }),
        };
    }
}
