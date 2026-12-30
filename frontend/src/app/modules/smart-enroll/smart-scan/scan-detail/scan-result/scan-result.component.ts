import { NgTemplateOutlet } from '@angular/common';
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
import { DocumentLivenessForensicsPanelComponent } from '../../document-liveness/document-liveness-forensics-panel.component';
import {
    buildDefaultLivenessConfig,
    buildForensicPipelines,
    type ForensicPipelineKey,
} from '../../document-liveness/document-liveness-forensics.util';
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
    classificationOf,
    fieldsOf,
    isFake,
    isPaper,
    isUnread,
    outcomeOf,
    reportSubjectOf,
    sealsOf,
    type ScanEvidence,
    type ScanOutcome,
    type ScanSeal,
} from './scan-result.util';

const LIVENESS_FEATURE = 'document-liveness';
const COPIED_MS = 1500;
const OPEN_OUTCOMES: ReadonlySet<ScanOutcome> = new Set<ScanOutcome>([
    'erased',
    'review',
    'unchecked',
    'uncheckable',
    'almost',
]);

/** Longer names of a document don't fit under a seal, which then says "Document". */
const LONGEST_SEAL = 28;

/** Texts that say "card" have a second version for documents that aren't one. */
const PAPER_TEXTS = new Set(['title.unchecked', 'title.passed', 'data.title', 'seal.real', 'action.check']);

type ActionId = 'again' | 'choose' | 'another' | 'check' | 'report' | 'signUp';
type RowId = 'data' | 'checks' | 'registry' | 'dev' | 'privacy';

interface Looked {
    key: 'screen' | 'copy' | 'face' | 'edited';
    state: 'found' | 'clear' | 'skipped';
}

const LOOKED_FOR: Readonly<Record<ForensicPipelineKey, Looked['key']>> = {
    screenReplay: 'screen',
    printedCopy: 'copy',
    portraitSubstitution: 'face',
    digitalManipulation: 'edited',
};

export type CheckFailure = 'credits' | 'other';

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
    /** The scan has a check that couldn't be loaded, so nothing is said about the document. */
    readonly savedCheckFailed = input(false);
    readonly frontFailed = input(false);
    readonly backFailed = input(false);
    readonly signUpLink = input<string[] | null>(null);
    readonly basePath = input.required<string>();
    readonly json = input('');
    readonly cost = input<number | null>(null);

    readonly checking = input(false);
    readonly checkFailure = input<CheckFailure | null>(null);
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
        return scan ? { scan, liveness: this.liveness(), registry: this.registry(), hasPhoto: this.hasPhoto() } : null;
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

    /** What goes under the title: help for the next photo, what was looked for, or the data. */
    readonly body = computed<'tips' | 'looked' | 'data' | null>(() => {
        const outcome = this.outcome();
        if (!outcome || outcome === 'erased') return null;
        if (isUnread(outcome)) return 'tips';
        return isFake(outcome) && this.liveness() ? 'looked' : 'data';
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
                .map((seal) => this._translate(`${T}almost${seal.key === 'barcode' ? 'Barcode' : 'Registry'}`))
                .join(' ');
        }
        if (outcome === 'passed') {
            const barcode = !isPaper(scan) && this.seals().some((seal) => seal.key === 'barcode');
            return this._translate(`${T}${barcode ? 'passedBarcode' : 'passed'}`);
        }
        return this._translate(T + outcome);
    });

    /** What the reader wrote about the photo. In Spanish the page already says it. */
    readonly note = computed(() => {
        const scan = this.scan();
        const outcome = this.outcome();
        if (!scan || !outcome || !isUnread(outcome)) return '';
        const description = (scan.OCRExtraction as { description?: unknown } | undefined)?.description;
        const note = classificationOf(scan)?.reason || (typeof description === 'string' ? description : '');
        return note && !this.text().includes(note) ? note : '';
    });

    readonly looked = computed<Looked[]>(() =>
        buildForensicPipelines(this.liveness()).map((check) => ({
            key: LOOKED_FOR[check.key],
            state: !check.enabled ? 'skipped' : check.passed ? 'clear' : 'found',
        }))
    );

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
    /** The scores of the check, or the way to run it with other limits. */
    readonly showsChecks = computed(() => Boolean(this.liveness()) || (this.hasPhoto() && this.body() !== 'tips'));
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
        else if (isFake(outcome) || ['sidesMismatch', 'barcodeMismatch', 'expired'].includes(outcome)) add('again', 'signUp');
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
        return `scanResult.${key}${scan && isPaper(scan) && PAPER_TEXTS.has(key) ? 'Paper' : ''}`;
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
                  : this.fields()
                        .map((field) => `${this._fieldName(field)}: ${field.value}`)
                        .join('\n');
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
