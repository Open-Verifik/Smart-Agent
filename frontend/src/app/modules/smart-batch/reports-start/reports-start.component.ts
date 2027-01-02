import {
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    ElementRef,
    inject,
    input,
    OnInit,
    output,
    signal,
    viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { requestShortage } from 'app/core/account/account-access';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { AccountLimitCardComponent } from 'app/core/account/account-limit-card.component';
import { PageHeadComponent } from 'app/core/screen-design/page-head.component';
import { UserService } from 'app/core/user/user.service';
import { catchError, firstValueFrom, from, map, mergeMap, of, Subscription, toArray } from 'rxjs';
import { countryFlagImageUrl } from '../smart-batch-country.util';
import { SmartBatchService, type AppFeature } from '../smart-batch.service';
import {
    SmartReportService,
    type SampleReportData,
    type SmartReportTemplate,
    type WhiteLabelEntitlement,
} from '../smart-report.service';
import { SystemDossierPreviewFrameComponent } from '../system-dossier/system-dossier-preview-frame.component';
import type { SimpleTierId } from '../visita-guide/simple-endpoint-packs.util';
import { countryNameForIso, type GuideEntity, type GuideInputField } from '../visita-guide/visita-guide.catalog';
import { ReportsStartState } from './reports-start.state';
import { documentTypesFor, isPastDate, problemWith, type FormProblem } from './report-rules';
import {
    cleanValue,
    countriesFor,
    documentName,
    fieldsFor,
    flowForLevel,
    formatPrice,
    isCalendarDate,
    latestReport,
    levelForDocument,
    levelsFor,
    matchingLookup,
    REPORT_KINDS,
    reportLink,
    runName,
    slashDate,
    sourcesFor,
    type LatestReport,
    type ReportLevel,
    type ReportOrder,
} from './reports-start.util';

const FIRST_REPORTS = 3;
const ALL_REPORTS = 10;
const SAMPLES_AT_ONCE = 6;
const LOOKUPS_TO_SEARCH = 100;
/** Dollars. Less than this is rounding, not a new price. */
const SAME_PRICE = 0.0005;

const EXAMPLES: Record<string, string> = {
    plate: 'JKX 482',
    vin: '9BWZZZ377VT004251',
    NIT: '900.123.456',
    fullName: 'Andrea Ruiz',
};

/** Why the report didn't start. */
type Notice =
    | { kind: 'missing' }
    | { kind: 'wrong'; problem: FormProblem }
    | { kind: 'credits'; missing: number }
    | { kind: 'price'; price: number }
    | null;

/** One box of the form. A document is one box: its type and its number. */
interface FormBox {
    field: GuideInputField;
    type: GuideInputField | null;
}

/** SmartReports start: what to check, how much to look up and what it costs, on one page. */
@Component({
    selector: 'reports-start',
    standalone: true,
    imports: [AccountLimitCardComponent, NgTemplateOutlet, PageHeadComponent, RouterLink, SystemDossierPreviewFrameComponent, TranslocoPipe],
    templateUrl: './reports-start.component.html',
    styleUrls: ['../../../core/screen-design/admin-look.scss', './reports-start.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportsStartComponent implements OnInit {
    private readonly _transloco = inject(TranslocoService);
    private readonly _batch = inject(SmartBatchService);
    private readonly _reports = inject(SmartReportService);
    private readonly _account = inject(AccountEnvironmentService);
    private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly _destroyRef = inject(DestroyRef);
    private readonly _user = toSignal(inject(UserService).user$, { initialValue: null });
    readonly state = inject(ReportsStartState);

    readonly features = input<AppFeature[]>([]);
    readonly loading = input(false);
    readonly failed = input(false);
    /** Why the last report couldn't be run, already in the person's language. */
    readonly runError = input<string | null>(null);

    readonly run = output<ReportOrder>();
    readonly chooseSources = output<ReportOrder>();
    readonly retry = output<void>();
    /** The two goals of the guide this page has no form for: a report with an own design, and a design alone. */
    readonly goal = output<'report' | 'blank'>();

    readonly kinds = REPORT_KINDS;
    readonly facts = ['lookup', 'template', 'many'];
    readonly price = formatPrice;
    readonly link = reportLink;
    readonly flag = (iso: string) => countryFlagImageUrl(countryNameForIso(iso));

    readonly lang = toSignal(this._transloco.langChanges$, { initialValue: this._transloco.getActiveLang() });
    readonly kind = this.state.kind;

    readonly countries = computed(() => {
        const names = new Intl.DisplayNames([this.lang()], { type: 'region' });
        return countriesFor(this.features(), this.kind())
            .map((country) => ({ iso: country.iso, name: this._regionName(names, country.iso, country.name) }))
            .sort((left, right) => left.name.localeCompare(right.name, this.lang()));
    });
    /** The country chosen, or the first one with sources when that one has none for this kind of report. */
    readonly iso = computed(() => {
        const countries = this.countries();
        const chosen = this.state.iso();
        return !countries.length || countries.some((country) => country.iso === chosen) ? chosen : countries[0].iso;
    });
    readonly countryName = computed(
        () => this.countries().find((country) => country.iso === this.iso())?.name ?? countryNameForIso(this.iso())
    );

    private readonly _sources = computed(() => sourcesFor(this.features(), this.iso(), this.kind()));
    /** The levels whatever the document is. A list uses these, because each of its rows can have another one. */
    private readonly _anyLevels = computed(() => levelsFor(this._sources(), this.iso(), this.kind()));
    private readonly _documentType = computed(() => {
        const types = documentTypesFor(this.iso(), this.kind());
        const typed = this.state.values()[this.kind()]?.['documentType'] ?? '';
        return types.includes(typed) ? typed : (types[0] ?? '');
    });
    private readonly _hasIssueDate = computed(() => isPastDate(this.state.values()[this.kind()]?.['date'] ?? ''));
    readonly levels = computed(() => {
        const typed = { type: this._documentType(), issueDate: this._hasIssueDate() };
        return this._anyLevels().map((level) => levelForDocument(level, this._sources(), this.iso(), this.kind(), typed));
    });
    readonly level = computed<ReportLevel | null>(() => {
        const levels = this.levels();
        const chosen = this.state.levels()[this.kind()] ?? 'standard';
        return levels.find((level) => level.id === chosen) ?? levels[0] ?? null;
    });
    private readonly _graph = computed(() => {
        const level = this.level();
        return level ? flowForLevel(level) : null;
    });
    readonly fields = computed<GuideInputField[]>(() => {
        const level = this.level();
        const graph = this._graph();
        return level && graph ? fieldsFor(level, graph, this.iso(), this.kind(), this._documentType()) : [];
    });
    readonly boxes = computed<FormBox[]>(() => {
        const fields = this.fields();
        const type = fields.find((field) => field.key === 'documentType') ?? null;
        const boxes = fields
            .filter((field) => field !== type)
            .map((field) => ({ field, type: field.key === 'documentNumber' ? type : null }));
        // A car is known by its plate: that box goes first.
        const first = (box: FormBox) => (box.field.key === 'plate' || box.field.key === 'vin' ? 0 : 1);
        return boxes.sort((left, right) => first(left) - first(right));
    });

    /** Without identity verification, more sources than the live requests left would stop the report halfway. */
    readonly shortage = computed(() => requestShortage(this._account.access(), this.level()?.features.length ?? 0));

    readonly checked = signal(false);
    readonly busy = signal(false);
    readonly notice = signal<Notice>(null);

    private readonly _latest = signal<LatestReport[]>([]);
    readonly latestAll = signal(false);
    readonly latest = computed(() => (this.latestAll() ? this._latest() : this._latest().slice(0, FIRST_REPORTS)));
    readonly hasMore = computed(() => this._latest().length > this.latest().length);
    readonly lookups = signal(0);
    readonly brand = signal<WhiteLabelEntitlement | null>(null);
    readonly designs = computed(() => this._reports.templates().filter((template) => template.type === 'System').length);

    private readonly _sampleDialog = viewChild<ElementRef<HTMLDialogElement>>('sampleDialog');
    readonly sample = signal<{ template: Partial<SmartReportTemplate>; data: SampleReportData } | null>(null);
    readonly sampleOpen = signal(false);
    readonly sampleFailed = signal(false);
    private _sampleLoad: Subscription | null = null;

    ngOnInit(): void {
        this._account.loadAccess();
        this._loadLatest();
        this._batch
            .getConfigurations({ page: 1, perPage: 1 })
            .pipe(
                catchError(() => of(null)),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe((page) => this.lookups.set(page?.total ?? 0));
        this._reports
            .getBrandingEntitlement()
            .pipe(
                catchError(() => of(null)),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe((brand) => this.brand.set(brand));
    }

    chooseKind(kind: GuideEntity): void {
        this.kind.set(kind);
        this._reset();
    }

    chooseCountry(event: Event): void {
        this.state.chooseCountry((event.target as HTMLSelectElement).value);
        this._reset();
    }

    chooseLevel(level: SimpleTierId): void {
        this.state.chooseLevel(level);
        this.notice.set(null);
    }

    typeIn(field: GuideInputField, event: Event): void {
        this.state.type(field.key, (event.target as HTMLInputElement | HTMLSelectElement).value);
        this.notice.set(null);
    }

    value(field: GuideInputField): string {
        const typed = this.state.values()[this.kind()]?.[field.key] ?? '';
        if (field.key !== 'documentType') return typed;
        const options = field.options ?? [];
        return options.includes(typed) ? typed : (options[0] ?? '');
    }

    isWrong(field: GuideInputField): boolean {
        return this.checked() && this._problem(field) !== null;
    }

    readonly isDate = isCalendarDate;
    readonly today = new Date().toISOString().slice(0, 10);

    /** What stops the report: an empty box, or something no source would recognize. */
    private _problem(field: GuideInputField): FormProblem | 'missing' | null {
        const value = this._clean(field);
        if (!value) return field.required ? 'missing' : null;
        if (isCalendarDate(field)) return isPastDate(this.value(field)) ? null : 'date';
        return problemWith(field.key, value, this._documentType(), this.iso(), this.kind());
    }

    private _clean(field: GuideInputField): string {
        return isCalendarDate(field) ? slashDate(this.value(field)) : cleanValue(field.key, this.value(field), this.iso());
    }

    label(box: FormBox): string {
        const { field, type } = box;
        const t = (key: string, params?: Record<string, string>) => this._transloco.translate(key, params);
        if (field.key === 'documentNumber') {
            const name = t(`reportsStart.document.${this.kind()}`);
            const only = type?.options?.length === 1 ? documentName(type.options[0]) : '';
            return only ? `${name} (${only})` : name;
        }
        if (field.key === 'date') return t('reportsStart.issueDate');
        if (field.key === 'dv') return t('reportsStart.document.checkDigit');
        return field.labelText ? t(field.labelKey, { field: field.labelText }) : t(field.labelKey);
    }

    /** "Citizen ID (CC)" in the list. Types we have no name for show their code. */
    typeName(code: string): string {
        const key = `reportsStart.types.${code}`;
        const name = this._transloco.translate(key);
        return name && name !== key ? name : documentName(code);
    }

    about(level: ReportLevel): string {
        const key = `reportsStart.about.${level.aboutKey}`;
        const text = this._transloco.translate(key);
        if (text && text !== key) return text;
        const names = level.items.map((item) => this.itemName(item)).join(', ');
        return names.replace(/, (\p{L})/gu, (_all, letter: string) => `, ${letter.toLocaleLowerCase(this.lang())}`);
    }

    itemName(item: ReportLevel['items'][number]): string {
        const key = `reportsStart.items.${item.id}`;
        const text = this._transloco.translate(key);
        return text && text !== key ? text : item.label[this.lang() === 'es' ? 'es' : 'en'];
    }

    /** What the drawing on the paper says: what was typed, or an example. */
    readonly subject = computed(() => {
        const box = this.boxes()[0];
        if (!box) return { box: null, text: '', typed: false };
        const typed = this.value(box.field).trim();
        const type = box.type ? this.value(box.type) : '';
        return {
            box,
            text: typed || EXAMPLES[type] || EXAMPLES[box.field.key] || (this.iso() === 'co' ? '1.000.123.456' : '123456789'),
            typed: Boolean(typed),
        };
    });

    async getReport(): Promise<void> {
        if (this.busy()) return;
        const level = this.level();
        if (!level || !this._hasEverything()) return;

        this.busy.set(true);
        const offered = this.notice();
        this.notice.set(null);
        const [short, quote, order] = await Promise.all([
            this._account.checkRequestsLeft(level.features.length),
            firstValueFrom(
                this._batch.quoteReport(level.features.map((feature) => feature.code)).pipe(catchError(() => of(null)))
            ),
            this._withLookup(this._order(level, 'single')),
        ]);
        this.busy.set(false);

        if (short) return;
        if (quote) {
            const shown = offered?.kind === 'price' ? offered.price : level.price;
            if (Math.abs(quote.totalCredits - shown) > SAME_PRICE) {
                this.notice.set({ kind: 'price', price: quote.totalCredits });
                return;
            }
            // In Sandbox mode the results are examples and nothing is charged.
            if (!quote.sufficientCredits && !this._isSandbox()) {
                this.notice.set({ kind: 'credits', missing: quote.shortfall });
                return;
            }
        }
        this.run.emit(order);
    }

    async uploadList(): Promise<void> {
        const chosen = this.level();
        const level = this._anyLevels().find((item) => item.id === chosen?.id);
        if (!level || this.busy()) return;
        this.busy.set(true);
        const order = await this._withLookup(this._order(level, 'batch'));
        this.busy.set(false);
        this.run.emit(order);
    }

    openSources(): void {
        this.chooseSources.emit(this._order(this.level(), 'single'));
    }

    reportName(report: LatestReport): string {
        return report.subject || (report.kind ? this._transloco.translate(`reportsStart.kind.${report.kind}`) : '—');
    }

    /** "Vehicle, Standard" in the reader's language, whichever language the run was made in. */
    reportDetail(report: LatestReport): string {
        if (!report.kind || !report.level) return report.detail;
        return `${this._transloco.translate(`reportsStart.kind.${report.kind}`)}, ${this._transloco.translate(`reportsStart.level.${report.level}`)}`;
    }

    /** Which drawing a row gets. A run made elsewhere has a free name, so it gets a sheet of paper. */
    iconOf(report: LatestReport): GuideEntity | 'paper' {
        return report.kind ?? 'paper';
    }

    /** "9 ready-made. Choose what it shows. You can add your logo." */
    readonly designsText = computed(() => {
        const t = (key: string, params?: Record<string, unknown>) =>
            this._transloco.translate(`reportsStart.ways.${key}`, params, this.lang());
        const logo = this.brand();
        return [
            this.designs() ? t('designsReady', { count: this.designs() }) : t('designsText'),
            logo ? t(logo.included || !logo.addonUsd ? 'logo' : 'logoPrice', { price: this.whole(logo.addonUsd) }) : '',
        ]
            .filter(Boolean)
            .join(' ');
    });

    whole(usd: number): string {
        return Number.isInteger(usd) ? `$${usd}` : formatPrice(usd);
    }

    day(date: Date): string {
        const start = (value: Date) => new Date(value.getFullYear(), value.getMonth(), value.getDate()).getTime();
        const days = Math.round((start(date) - start(new Date())) / 86_400_000);
        if (days === 0 || days === -1) {
            const word = new Intl.RelativeTimeFormat(this.lang(), { numeric: 'auto' }).format(days, 'day');
            return word.charAt(0).toLocaleUpperCase(this.lang()) + word.slice(1);
        }
        const thisYear = date.getFullYear() === new Date().getFullYear();
        return new Intl.DateTimeFormat(this.lang(), {
            day: 'numeric',
            month: 'short',
            ...(thisYear ? {} : { year: 'numeric' }),
        }).format(date);
    }

    openSample(): void {
        const level = this.level();
        if (!level) return;
        this.sampleOpen.set(true);
        this.sampleFailed.set(false);
        this.sample.set(null);
        this._sampleDialog()?.nativeElement.showModal();
        this._sampleLoad?.unsubscribe();
        this._sampleLoad = from(level.features.map((feature, index) => ({ feature, sequence: index + 1 })))
            .pipe(
                mergeMap(
                    ({ feature, sequence }) =>
                        this._reports.getSimulatedResponse(feature.code).pipe(
                            map((answer) => ({ feature, sequence, sample: answer?.found ? answer.sample : null })),
                            catchError(() => of({ feature, sequence, sample: null }))
                        ),
                    SAMPLES_AT_ONCE
                ),
                toArray(),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe((answers) => {
                const found = answers.filter((answer) => answer.sample);
                if (!found.length) {
                    this.sampleFailed.set(true);
                    return;
                }
                found.sort((left, right) => left.sequence - right.sequence);
                this.sample.set({
                    template: {
                        name: this._transloco.translate(`reportsStart.report.${this.kind()}`),
                        category: this.kind(),
                        renderMode: 'system_dossier',
                        sections: [],
                        language: this.reportLanguage(),
                    },
                    data: {
                        inputData: {},
                        results: Object.fromEntries(found.map((answer) => [answer.sequence, answer.sample])),
                        steps: found.map(({ feature, sequence }) => ({
                            sequence,
                            featureCode: feature.code,
                            appFeature: feature,
                        })),
                    } as SampleReportData,
                });
            });
    }

    closeSample(): void {
        this._sampleLoad?.unsubscribe();
        this.sampleOpen.set(false);
        this.sample.set(null);
        const dialog = this._sampleDialog()?.nativeElement;
        if (dialog?.open) dialog.close();
    }

    /** Reports are written in these three languages. */
    reportLanguage(): 'es' | 'en' | 'pt' {
        const lang = this.lang();
        return lang === 'es' || lang === 'pt' ? lang : 'en';
    }

    private _order(level: ReportLevel | null, mode: ReportOrder['mode']): ReportOrder {
        const t = (key: string) => this._transloco.translate(`reportsStart.${key}`);
        const kind = this.kind();
        const kindName = t(`kind.${kind}`);
        const levelName = level ? t(`level.${level.id}`) : '';
        const values = Object.fromEntries(
            this.fields().map((field) => [field.key, this._clean(field)] as const).filter(([, value]) => value)
        );
        const subject = this.boxes()[0]?.field.key ?? '';
        return {
            mode,
            entity: kind,
            iso: this.iso(),
            features: level?.features ?? [],
            graph: level ? flowForLevel(level) : null,
            values,
            configId: null,
            lookupName: runName(kindName, levelName, this.countryName()),
            designName: t(`report.${kind}`),
            language: this.reportLanguage(),
            runName: runName(values[subject] ?? '', kindName, levelName),
        };
    }

    /** Uses the lookup an earlier report left, so the list of saved lookups doesn't grow with every report. */
    private async _withLookup(order: ReportOrder): Promise<ReportOrder> {
        const page = await firstValueFrom(
            this._batch.getConfigurations({ page: 1, perPage: LOOKUPS_TO_SEARCH }).pipe(catchError(() => of(null)))
        );
        return { ...order, configId: matchingLookup(page?.data ?? [], order.lookupName, order.features) };
    }

    private _hasEverything(): boolean {
        this.checked.set(true);
        const field = this.boxes()
            .map((box) => box.field)
            .find((item) => this._problem(item));
        const problem = field ? this._problem(field) : null;
        if (!field || !problem) return true;
        this.notice.set(problem === 'missing' ? { kind: 'missing' } : { kind: 'wrong', problem });
        this._host.nativeElement.querySelector<HTMLElement>(`#rs-${CSS.escape(field.key)}`)?.focus();
        return false;
    }

    private _reset(): void {
        this.checked.set(false);
        this.notice.set(null);
    }

    private _isSandbox(): boolean {
        const user = this._user();
        return Boolean(user?.clientSettings?.sandboxMode ?? user?.settings?.sandboxMode);
    }

    private _loadLatest(): void {
        this._batch
            .getLatestSmartBatches({ perPage: ALL_REPORTS })
            .pipe(
                catchError(() => of(null)),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe((page) => {
                this._latest.set(
                    (page?.data ?? [])
                        .filter((batch) => batch.source !== 'smart_fleet')
                        .map(latestReport)
                        .filter((report): report is LatestReport => report !== null)
                );
            });
    }

    private _regionName(names: Intl.DisplayNames, iso: string, fallback: string): string {
        try {
            return names.of(iso.toUpperCase()) ?? fallback;
        } catch {
            return fallback;
        }
    }
}
