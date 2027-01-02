import { Location, NgTemplateOutlet } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    effect,
    inject,
    input,
    output,
    SecurityContext,
    signal,
    untracked,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { FuseHighlightService } from '@fuse/components/highlight/highlight.service';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { PageHeadComponent } from 'app/core/screen-design/page-head.component';
import { ReportsStartState } from 'app/modules/smart-batch/reports-start/reports-start.state';
import { formatPrice } from 'app/modules/smart-batch/reports-start/reports-start.util';
import { countryIso2 } from 'app/modules/smart-batch/smart-batch-country.util';
import { SmartBatchService } from 'app/modules/smart-batch/smart-batch.service';
import { DateTime } from 'luxon';
import { catchError, of } from 'rxjs';
import { barcodeFieldsOf } from '../../../projects/barcode-validation-panel.component';
import { MrzValidationPanelComponent } from '../../../projects/mrz-validation-panel.component';
import { mrzOnlyOnBackOf, mrzRowsOf, mrzVerdictOf } from '../../../projects/mrz-validation.util';
import { DocumentLivenessForensicsPanelComponent } from '../../document-liveness/document-liveness-forensics-panel.component';
import { buildDefaultLivenessConfig } from '../../document-liveness/document-liveness-forensics.util';
import { resolveScanStatusTone } from '../../scan-list/scan-list.util';
import { ScanToolSmartCheckResultComponent } from '../../scan-tool/scan-tool-smart-check-result.component';
import { isEphemeral, isNoStorage, isPurged } from '../../smart-scan-retention.util';
import type {
    DocumentLivenessResult,
    DocumentLivenessRunConfig,
    DocumentType,
    DocumentValidation,
    ScanResult,
    SmartCheckResult,
} from '../../smart-scan.types';
import {
    barcodeOf,
    cleanNumber,
    classificationOf,
    fieldGroupsOf,
    fieldsOf,
    isBackNotSaved,
    isFake,
    isPaper,
    isUnread,
    mrzOf,
    outcomeOf,
    reportSubjectOf,
    sealsOf,
    unreadFieldsOf,
    type ScanEvidence,
    type ScanOutcome,
    type ScanSeal,
} from './scan-result.util';

const LIVENESS_FEATURE = 'document-liveness';
const COPIED_MS = 1500;
const OPEN_OUTCOMES: ReadonlySet<ScanOutcome> = new Set<ScanOutcome>([
    'erased',
    'review',
    'checkUnloaded',
    'unchecked',
    'uncheckable',
    'almost',
]);

/** Why a real document still has an open check. */
const ALMOST_TEXTS: Partial<Record<ScanSeal['key'], string>> = { barcode: 'almostBarcode', mrz: 'almostMrz' };

/** Longer names of a document don't fit under a seal, which then says "Document". */
const LONGEST_SEAL = 28;

/** Texts that say "card" have a second version for documents that aren't one. */
const PAPER_TEXTS = new Set(['title.unchecked', 'title.passed', 'data.title', 'seal.real', 'action.check']);

type ActionId = 'again' | 'choose' | 'another' | 'check' | 'report' | 'signUp';
type RowId = 'dev' | 'privacy';

/** Ways of reading a document that have a name on the page. The older ones show their code. */
const METHOD_NAMES: Readonly<Record<string, string>> = {
    SCAN_AGENT: 'smartScan.methodScanAgent',
    SCAN_STUDIO: 'smartScan.methodScanStudio',
    SCAN_PROMPT: 'smartScan.methodScanPrompt',
};

interface AboutLine {
    key: string;
    value: string;
}

export type CheckFailure = 'credits' | 'limit' | 'other';

export interface ScanPhotoOpened {
    src: string;
    title: string;
}

/** The result of a scan: what it means in one sentence, what to do next, and the document with its seals. */
@Component({
    selector: 'scan-result',
    standalone: true,
    imports: [
        DocumentLivenessForensicsPanelComponent,
        MrzValidationPanelComponent,
        NgTemplateOutlet,
        PageHeadComponent,
        RouterLink,
        ScanToolSmartCheckResultComponent,
        TranslocoPipe,
    ],
    templateUrl: './scan-result.component.html',
    styleUrls: ['../../../../../core/screen-design/admin-look.scss', './scan-result.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScanResultComponent {
    private readonly _transloco = inject(TranslocoService);
    private readonly _batch = inject(SmartBatchService);
    private readonly _reports = inject(ReportsStartState);
    private readonly _router = inject(Router);
    private readonly _location = inject(Location);
    private readonly _highlight = inject(FuseHighlightService);
    private readonly _sanitizer = inject(DomSanitizer);
    private readonly _destroyRef = inject(DestroyRef);

    readonly scan = input<DocumentValidation | null>(null);
    readonly documentType = input<DocumentType | null>(null);
    readonly liveness = input<DocumentLivenessResult | null>(null);
    readonly registry = input<SmartCheckResult | null>(null);
    /** The scan as the registry's result reads it. */
    readonly result = input<ScanResult | null>(null);
    readonly loading = input(false);
    /** The scan has a check that couldn't be loaded, so nothing is said about whether the document is real. */
    readonly savedCheckFailed = input(false);
    readonly frontFailed = input(false);
    readonly backFailed = input(false);
    readonly signUpLink = input<string[] | null>(null);
    readonly basePath = input.required<string>();
    readonly json = input('');
    readonly cost = input<number | null>(null);

    readonly checking = input(false);
    readonly checkFailure = input<CheckFailure | null>(null);
    /** What the server said when the check failed. */
    readonly checkError = input<string | null>(null);
    readonly checkConfig = input<DocumentLivenessRunConfig>(buildDefaultLivenessConfig(true));
    readonly canErase = input(true);
    readonly erasing = input(false);
    readonly deleting = input(false);
    readonly deleteProblem = input<string | null>(null);

    readonly check = output<DocumentLivenessRunConfig>();
    readonly checkConfigChange = output<DocumentLivenessRunConfig>();
    readonly photoFailed = output<'front' | 'back'>();
    readonly openPhoto = output<ScanPhotoOpened>();
    readonly erase = output<void>();
    readonly remove = output<void>();

    readonly longestSeal = LONGEST_SEAL;
    readonly lang = toSignal(this._transloco.langChanges$, { initialValue: this._transloco.getActiveLang() });

    readonly hasPhoto = computed(() => Boolean(this.scan()?.url) && !this.frontFailed());
    readonly hasBack = computed(() => Boolean(this.scan()?.backUrl) && !this.backFailed());
    readonly side = signal<'front' | 'back'>('front');
    readonly shownSide = computed(() => (this.side() === 'back' && this.hasBack()) || !this.hasPhoto() ? 'back' : 'front');
    readonly photo = computed(() => {
        if (this.shownSide() === 'back') return this.hasBack() ? this.scan()?.backUrl : null;
        return this.scan()?.url;
    });

    private readonly _evidence = computed<ScanEvidence | null>(() => {
        const scan = this.scan();
        if (!scan) return null;
        return {
            scan,
            liveness: this.liveness(),
            registry: this.registry(),
            hasPhoto: this.hasPhoto(),
            checkUnloaded: this.savedCheckFailed(),
        };
    });
    readonly outcome = computed<ScanOutcome | null>(() => {
        const evidence = this._evidence();
        return evidence ? outcomeOf(evidence) : null;
    });
    /** The color of the verdict: fine, not usable, or still open. */
    readonly tone = computed<'good' | 'bad' | 'open'>(() => {
        const outcome = this.outcome();
        if (outcome === 'passed') return 'good';
        if (!outcome || OPEN_OUTCOMES.has(outcome)) return 'open';
        return 'bad';
    });
    readonly seals = computed<ScanSeal[]>(() => {
        const evidence = this._evidence();
        return evidence ? sealsOf(evidence) : [];
    });
    readonly sealsInPlace = computed(() => this.seals().filter((seal) => seal.ok).length);
    readonly fields = computed(() => {
        const scan = this.scan();
        return scan ? fieldsOf(scan, this.lang()) : [];
    });

    /** Everything the document should say, under the side it is on. What wasn't read says so. */
    readonly fieldGroups = computed(() => {
        const scan = this.scan();
        return scan ? fieldGroupsOf(scan, [...this.fields(), ...unreadFieldsOf(scan, this.lang())]) : [];
    });
    readonly barcode = computed(() => {
        const scan = this.scan();
        return scan ? barcodeOf(scan) : null;
    });
    readonly barcodeFields = computed(() => barcodeFieldsOf(this.barcode()));
    readonly mrz = computed(() => {
        const scan = this.scan();
        return scan ? mrzOf(scan) : null;
    });
    readonly mrzVerdict = computed(() => mrzVerdictOf(this.mrz()));
    readonly backNotSaved = computed(() => {
        const scan = this.scan();
        return !!scan && isBackNotSaved(scan);
    });
    /** Help for the next photo. */
    readonly showsTips = computed(() => {
        const outcome = this.outcome();
        return !!outcome && isUnread(outcome);
    });
    /** Nothing useful was read and there is no photo, so there is no document to show. */
    readonly noDocument = computed(() => {
        const outcome = this.outcome();
        return !this.photo() && !!outcome && (isUnread(outcome) || outcome === 'erased');
    });

    readonly documentName = computed(() => {
        const scan = this.scan();
        const code = scan?.documentType ?? '';
        const key = `reportsStart.types.${code}`;
        const name = this._translate(key);
        // The reports write the code after the name: "Citizen ID (CC)".
        if (code && name !== key) return name.replace(/\s*\([^)]*\)$/, '');
        const known = code && code !== 'None' ? this.documentType()?.name || scan?.scanTemplate?.name || code : '';
        return known.trim() || this._translate('scanResult.seal.document');
    });

    readonly text = computed(() => {
        const outcome = this.outcome();
        const scan = this.scan();
        if (!outcome || !scan) return '';
        const document = this.documentName();
        const T = 'scanResult.text.';
        const found = classificationOf(scan);
        // The reader explains itself in Spanish, whatever the language of the page.
        const reason = this.lang() === 'es' ? (found?.reason ?? '').trim() : '';
        if (outcome === 'notChosen') {
            return reason
                ? `${this._translate(`${T}chose`, { document })} ${reason}`
                : this._translate(`${T}notChosen`, { document });
        }
        if (outcome === 'otherDocument') {
            const name = found?.detectedDocumentName || found?.detectedDocumentType || '';
            return this._translate(`${T}otherDocument`, { document, found: name });
        }
        if (outcome === 'almost') {
            return this.seals()
                .filter((seal) => !seal.ok)
                .map((seal) => this._translate(T + (ALMOST_TEXTS[seal.key] ?? 'almostRegistry')))
                .join(' ');
        }
        if (outcome === 'passed') {
            const has = (key: ScanSeal['key']) => !isPaper(scan) && this.seals().some((seal) => seal.key === key);
            return this._translate(T + (has('barcode') ? 'passedBarcode' : has('mrz') ? 'passedMrz' : 'passed'));
        }
        return this._translate(T + outcome);
    });

    /** What the reader wrote about the photo, unless the page already says it. */
    readonly note = computed(() => {
        const scan = this.scan();
        if (!scan) return '';
        const description = (scan.OCRExtraction as { description?: unknown } | undefined)?.description;
        return [...new Set([classificationOf(scan)?.reason, description])]
            .filter((note): note is string => typeof note === 'string' && !!note.trim() && !this.text().includes(note.trim()))
            .join(' ');
    });

    /** How the scan was made and what came out of each part, also when a part didn't run. */
    readonly about = computed<AboutLine[]>(() => {
        const scan = this.scan();
        if (!scan) return [];
        const T = 'scanResult.about.';
        const found = classificationOf(scan);
        const registry = this.registry();
        const method = METHOD_NAMES[scan.validationMethod];
        const name = (found?.detectedDocumentName || found?.detectedDocumentType || '').trim();
        const seen = !name || /^(unknown|none)$/i.test(name) ? this._translate(`${T}unknown`) : name;
        const percent = Math.round(Number(found?.confidence ?? 0) * 100);
        const cost = this.costText();
        return [
            { key: 'chosen', value: this.documentName() },
            {
                key: 'seen',
                value: percent > 0 ? this._translate(`${T}seenAs`, { document: seen, percent }) : this._translate(`${T}notCompared`),
            },
            { key: 'number', value: cleanNumber(scan.documentNumber) || this._translate('scanResult.data.unread') },
            { key: 'status', value: this._translate(resolveScanStatusTone(scan.status).labelKey) },
            { key: 'registry', value: this._translate(T + (registry ? `registry_${registry.status}` : 'registry_none')) },
            { key: 'photos', value: this._photosTaken(scan) },
            { key: 'method', value: method ? this._translate(method) : (scan.validationMethod ?? '') },
            { key: 'template', value: scan.scanTemplate ? this._translate(`${T}${scan.scanTemplate.owned ? 'yours' : 'verifik'}`) : '' },
            { key: 'cost', value: cost },
        ].filter((line) => line.value);
    });

    readonly caption = computed(() => {
        const scan = this.scan();
        const outcome = this.outcome();
        if (!scan || !outcome) return '';
        if (!this.photo()) return this._whyNoPhoto(scan);
        if (outcome === 'screen' || outcome === 'copy') return this._translate('scanResult.side.notThere');
        if (isFake(outcome)) return this._translate('scanResult.side.doubt');
        if (outcome === 'passed') {
            const date = this._date(this.liveness()?.createdAt ?? scan.createdAt);
            return this._translate('scanResult.side.checkedOn', { date });
        }
        return classificationOf(scan)?.isMatch ? this._translate('scanResult.side.chosen') : '';
    });

    readonly scannedAt = computed(() => {
        const iso = this.scan()?.createdAt;
        return iso ? DateTime.fromISO(iso).setLocale(this.lang()).toLocaleString(DateTime.DATETIME_MED) : '';
    });
    readonly shortId = computed(() => `#${(this.scan()?._id ?? '').slice(-6).toUpperCase()}`);
    readonly costText = computed(() => {
        const cost = this.cost();
        return cost === null ? '' : formatPrice(cost);
    });
    readonly privacy = computed(() => {
        const scan = this.scan();
        if (scan && isEphemeral(scan.retention) && scan.retention?.purgeAfter) {
            return this._translate('scanResult.row.privacy.until', { date: this._date(scan.retention.purgeAfter) });
        }
        return this._translate(`scanResult.row.privacy.${this.offersErase() ? 'both' : 'scan'}`);
    });
    readonly offersErase = computed(() => this.canErase() && Boolean(this.scan()?.url || this.scan()?.backUrl));

    /** This account's price for the check, once the server says it. */
    readonly price = signal<number | null>(null);
    readonly sandbox = signal(false);
    private _priceAsked = false;
    private readonly _checkedHere = signal(false);
    /** The check ran on this visit in Sandbox mode, where every answer is an example. */
    readonly isExample = computed(
        () => this.sandbox() && this._checkedHere() && !!this.liveness() && !this.checking() && !this.checkFailure()
    );

    readonly subject = computed(() => {
        const scan = this.scan();
        return scan ? reportSubjectOf(scan) : null;
    });
    readonly actions = computed<ActionId[]>(() => {
        const outcome = this.outcome();
        if (!outcome) return [];
        const typed = this._typeCode() !== null;
        const possible: ActionId[] = [];
        const add = (...ids: ActionId[]) => possible.push(...ids);
        if (isUnread(outcome)) add('again', this.signUpLink() ? 'signUp' : 'choose');
        else if (isFake(outcome) || ['sidesMismatch', 'barcodeMismatch', 'mrzMismatch', 'expired'].includes(outcome)) add('again', 'signUp');
        else if (outcome === 'unchecked') add('check', 'report', 'signUp');
        else if (['duplicate', 'otherPerson', 'rejected', 'review'].includes(outcome)) add('signUp', 'again');
        else if (outcome === 'notFound') add('again', 'signUp');
        else if (outcome === 'erased') add('another');
        else add('report', 'signUp', 'another');
        return possible
            .filter((id) => id !== 'signUp' || this.signUpLink())
            .filter((id) => id !== 'report' || this.subject())
            .filter((id) => id !== 'choose' || typed)
            .slice(0, 2);
    });
    /** The page offers a new scan of the same kind once, as a button or as a row. */
    readonly offersAnother = computed(
        () => this._typeCode() !== null && !this.actions().some((id) => id === 'again' || id === 'another')
    );

    /** The way to the person's sign-up is always on the page, as a button or as a row. */
    readonly offersSignUp = computed(() => Boolean(this.signUpLink()) && !this.actions().includes('signUp'));

    readonly open = signal<RowId | null>(null);
    readonly jsonHtml = computed(() => {
        if (this.open() !== 'dev' || !this.json()) return '';
        return this._sanitizer.sanitize(SecurityContext.HTML, this._highlight.highlight(this.json(), 'json')) ?? '';
    });
    readonly copied = signal<'data' | 'json' | 'id' | null>(null);
    private _copiedTimer: ReturnType<typeof setTimeout> | null = null;

    constructor() {
        effect(() => {
            if (this.outcome() !== 'unchecked') return;
            untracked(() => this._askPrice());
        });
        this._destroyRef.onDestroy(() => this._copiedTimer && clearTimeout(this._copiedTimer));
    }

    /** Texts that change when the document isn't a card. */
    word(key: string): string {
        const scan = this.scan();
        const isCard = scan && !isPaper(scan) && !(key === 'data.title' && this.showsTips());
        return `scanResult.${key}${scan && !isCard && PAPER_TEXTS.has(key) ? 'Paper' : ''}`;
    }

    actionLabel(id: ActionId): string {
        if (id === 'check') {
            if (this.checking()) return this._translate('scanResult.action.checking');
            const price = this.price();
            return price === null || this.sandbox()
                ? this._translate('scanResult.action.checkFree')
                : this._translate(this.word('action.check'), { price: formatPrice(price) });
        }
        if (id === 'report' && this.subject()?.kind === 'company') return this._translate('scanResult.action.reportCompany');
        return this._translate(`scanResult.action.${id}`);
    }

    act(id: ActionId): void {
        if (id === 'check') this.runCheck(buildDefaultLivenessConfig(true));
        else if (id === 'report') this._openReport();
        else if (id === 'signUp') void this._router.navigate(this.signUpLink() ?? []);
        else this.scanNew(id !== 'choose');
    }

    /** Back to where the scan was opened from, with its search and filters. Opened from a link, to the list. */
    close(): void {
        if (Number(window.history.state?.navigationId) > 1) this._location.back();
        else void this._router.navigate([`${this.basePath()}/list`]);
    }

    runCheck(config: DocumentLivenessRunConfig): void {
        if (this.checking()) return;
        this._askPrice();
        this._checkedHere.set(true);
        this.check.emit(config);
    }

    scanNew(sameType: boolean): void {
        const documentType = sameType ? this._typeCode() : null;
        void this._router.navigate([`${this.basePath()}/new`], { queryParams: documentType ? { documentType } : {} });
    }

    toggle(row: RowId): void {
        this.open.update((open) => (open === row ? null : row));
    }

    copy(what: 'data' | 'json' | 'id'): void {
        const text =
            what === 'json'
                ? this.json()
                : what === 'id'
                  ? (this.scan()?._id ?? '')
                  : [
                        ...this.fields().map((field) => `${this._fieldName(field)}: ${field.value}`),
                        ...this._mrzLines(),
                    ].join('\n');
        void navigator.clipboard.writeText(text).then(() => {
            this.copied.set(what);
            if (this._copiedTimer) clearTimeout(this._copiedTimer);
            this._copiedTimer = setTimeout(() => this.copied.set(null), COPIED_MS);
        });
    }

    enlarge(): void {
        const src = this.photo();
        if (src) this.openPhoto.emit({ src, title: this.documentName() });
    }

    private _fieldName(field: { labelKey: string | null; label: string }): string {
        return field.labelKey ? this._translate(`scanResult.field.${field.labelKey}`) : field.label;
    }

    /** What the back says, for whoever copies the data. */
    private _mrzLines(): string[] {
        const validation = this.mrz();
        if (!validation) return [];
        const M = 'smartEnrollProjects.recordDetail.mrz.';
        const name = (key: string) => this._translate(`${M}field.${key}`);
        const back = this._translate(`${M}back`);
        return [
            `${this._translate(`${M}title`)}: ${this._translate(`${M}verdict.${this.mrzVerdict()}`)}`,
            ...[...mrzRowsOf(validation, this.lang()).map((row) => ({ key: row.key, value: row.back })), ...mrzOnlyOnBackOf(validation, this.lang())].map(
                ({ key, value }) => `${name(key)} (${back}): ${['male', 'female'].includes(value) ? this._translate(M + value) : value}`
            ),
        ];
    }

    /** The scan's document type, when it has one: a failed scan can say "None". */
    private _typeCode(): string | null {
        const code = this.scan()?.documentType?.trim();
        return code && code !== 'None' ? code : null;
    }

    private _openReport(): void {
        const subject = this.subject();
        if (!subject) return;
        this._reports.kind.set(subject.kind);
        const iso = countryIso2(this.scan()?.country);
        if (iso) this._reports.iso.set(iso);
        this._reports.clearValues(subject.kind);
        this._reports.type('documentType', subject.documentType);
        this._reports.type('documentNumber', subject.documentNumber);
        if (subject.fullName) this._reports.type('fullName', subject.fullName);
        void this._router.navigateByUrl('/smart-reports/builder/country');
    }

    private _askPrice(): void {
        if (this._priceAsked) return;
        this._priceAsked = true;
        this._batch
            .quoteReport([LIVENESS_FEATURE])
            .pipe(
                catchError(() => of(null)),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe((quote) => {
                this.price.set(quote?.sources?.find((source) => source.code === LIVENESS_FEATURE)?.credits ?? null);
                this.sandbox.set(Boolean(quote?.isSandbox));
            });
    }

    private _photosTaken(scan: DocumentValidation): string {
        const T = 'scanResult.about.';
        if (!scan.url && !scan.backUrl) return this._whyNoPhoto(scan);
        if (scan.url && scan.backUrl) return this._translate(`${T}twoPhotos`);
        if (isBackNotSaved(scan)) return this._translate(`${T}backNotSaved`);
        const needsBack = scan.scanTemplate ? scan.scanTemplate.requiresBackSide : Object.keys(scan.fieldMapping?.back ?? {}).length > 0;
        return this._translate(T + (needsBack ? 'backMissing' : 'onePhoto'));
    }

    private _whyNoPhoto(scan: DocumentValidation): string {
        if (isPurged(scan.retention)) {
            return this._translate('scanResult.photo.deleted', { date: this._date(scan.retention?.purgedAt) });
        }
        if (isNoStorage(scan.retention)) return this._translate('scanResult.photo.noStorage');
        return this._translate(`scanResult.photo.${scan.url || scan.backUrl ? 'broken' : 'notSaved'}`);
    }

    private _date(iso: string | null | undefined): string {
        return iso ? DateTime.fromISO(iso).setLocale(this.lang()).toLocaleString(DateTime.DATE_MED) : '';
    }

    private _translate(key: string, params?: Record<string, unknown>): string {
        return this._transloco.translate(key, params, this.lang());
    }
}
