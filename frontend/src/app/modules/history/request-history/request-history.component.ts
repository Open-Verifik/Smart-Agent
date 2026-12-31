import { JsonPipe, NgTemplateOutlet } from '@angular/common';
import {
    afterRenderEffect,
    ChangeDetectionStrategy,
    Component,
    computed,
    ElementRef,
    inject,
    signal,
    viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { StaffPermissionService, StaffRbacApiService, type TeamDto } from 'app/core/permissions';
import { InPlaceService } from 'app/core/screen-design/in-place.service';
import { PageHeadComponent } from 'app/core/screen-design/page-head.component';
import { countryName } from 'app/core/usage/country-geo';
import { UsageApiService, type CostCenter } from 'app/core/usage/usage-api.service';
import { DateTime } from 'luxon';
import {
    catchError,
    concat,
    debounceTime,
    distinctUntilChanged,
    firstValueFrom,
    map,
    of,
    switchMap,
} from 'rxjs';
import { getHistoryBillingTooltipParams } from '../../postman/postman-billing.util';
import { getAppFeatureCatalogCopy } from '../../postman/postman-endpoint-copy.util';
import {
    countryNameToIso,
    inferPostmanCountryFromCodeAndUrl,
    stripCountryPrefixFromTitle,
} from '../../postman/postman-country.util';
import { createdAtRangeParams } from '../../settings/usage-history/usage-history-date-params.util';
import { writeHistoryExport, type HistoryExportFormat } from '../history-export.util';
import { rememberHistoryRequest } from '../history-repeat.util';
import {
    HistoryService,
    type ApiRequest,
    type HistoryFeatureMeta,
    type HistoryFigures,
    type HistoryListParams,
    type HistoryTopSalesResult,
} from '../history.service';
import {
    answerFacts,
    askedFacts,
    countryOf,
    fieldTextKey,
    groupByDay,
    isCharged,
    isExample,
    isPhotoRequest,
    PERIODS,
    periodRange,
    priceText,
    readableKey,
    reasonOf,
    servicesNamed,
    statusOf,
    subjectOf,
    sumText,
    type HistoryDay,
    type HistoryEntry,
    type HistoryFact,
    type Period,
    type RequestStatus,
} from './request-history.util';

type Bucket = RequestStatus | 'all';

const PAGE = 20;
/** The same failure many times in a row is one line, so these pages hold more. */
const FAILED_PAGE = 60;
const EXPORT_PAGE = 200;
const EXPORT_MAX = 10000;
const MOST_USED = 5;
const FACTS = 6;
const COPIED_MS = 1500;
const MORE_COLUMNS = 'duration country isSandbox exception.code exception.message';

interface RowsState {
    rows: ApiRequest[];
    total: number;
    page: number;
    state: 'failed' | 'loading' | 'ready' | 'tooLong';
}

const EMPTY: RowsState = { rows: [], total: 0, page: 1, state: 'loading' };

/** Every request of the account: what was asked, what came back and what it cost. */
@Component({
    selector: 'request-history',
    standalone: true,
    imports: [
        JsonPipe,
        MatMenuModule,
        NgTemplateOutlet,
        PageHeadComponent,
        RouterLink,
        TranslocoPipe,
    ],
    templateUrl: './request-history.component.html',
    styleUrls: ['../../../core/screen-design/admin-look.scss', './request-history.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestHistoryComponent {
    private readonly _history = inject(HistoryService);
    private readonly _usage = inject(UsageApiService);
    private readonly _rbac = inject(StaffRbacApiService);
    private readonly _permissions = inject(StaffPermissionService);
    private readonly _router = inject(Router);
    private readonly _route = inject(ActivatedRoute);
    private readonly _place = inject(InPlaceService);
    private readonly _snack = inject(MatSnackBar);
    private readonly _transloco = inject(TranslocoService);

    private readonly _head = viewChild(PageHeadComponent);
    private readonly _back = viewChild<ElementRef<HTMLElement>>('back');
    private readonly _panel = viewChild<ElementRef<HTMLElement>>('panel');
    private readonly _searchBox = viewChild<ElementRef<HTMLInputElement>>('search');
    private readonly _params = toSignal(this._route.queryParamMap, {
        initialValue: this._route.snapshot.queryParamMap,
    });
    readonly lang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });

    readonly periods = PERIODS;
    readonly figureKinds = ['all', 'success', 'failed'] as const;
    readonly formats: HistoryExportFormat[] = ['xlsx', 'csv', 'json'];
    readonly formatKeys: Record<HistoryExportFormat, string> = {
        xlsx: 'history.exportAsExcel',
        csv: 'history.exportAsCsv',
        json: 'history.exportAsJson',
    };
    readonly againMark = 'M4 5v5h5M4.6 10A8 8 0 1 1 4 13.5';

    readonly query = signal('');
    readonly bucket = signal<Bucket>('all');
    readonly period = signal<Period>('last_30');
    readonly custom = signal({ from: '', to: '' });
    readonly service = signal('');
    readonly costCenter = signal('');
    readonly team = signal('');
    /** In the link, because the globe on Home opens the history of one country. */
    readonly country = computed(() => {
        const asked = this._params().get('country') ?? '';
        return /^[a-z]{2}$/i.test(asked) ? asked.toUpperCase() : '';
    });

    readonly countries = signal<{ code: string; name: string }[]>([]);
    readonly costCenters = signal<CostCenter[]>([]);
    readonly teams = signal<TeamDto[]>([]);
    private readonly _catalog = signal<HistoryFeatureMeta[]>([]);
    private readonly _names = computed(() => {
        this.lang();
        return this._catalog().map((item) => ({
            code: item.code,
            name: this.serviceName(item.code, item),
        }));
    });

    /** What the server searches: not every letter, and nothing shorter than two characters. */
    readonly term = toSignal(
        toObservable(this.query).pipe(
            debounceTime(350),
            map((text) => text.trim().replace(/\s+/g, ' ')),
            map((text) => (text.length > 1 ? text : '')),
            distinctUntilChanged()
        ),
        { initialValue: '' }
    );

    private readonly _filters = computed((): HistoryListParams => {
        const range = periodRange(this.period(), this.custom());
        const search = this.term();
        return {
            ...(search && {
                search,
                searchCodes: servicesNamed(this._names(), search).join(',') || undefined,
            }),
            where_code: this.service() || undefined,
            country: this.country() || undefined,
            costCenter: this.costCenter() || undefined,
            team: this.team() || undefined,
            ...(range && createdAtRangeParams(range.start, range.end)),
        };
    });
    private readonly _filtersText = computed(() => JSON.stringify(this._filters()));
    private readonly _tries = signal(0);
    private readonly _asked = computed(
        () => `${this._tries()} ${this.bucket()} ${this._filtersText()}`
    );

    readonly list = signal<RowsState>(EMPTY);
    readonly loadingMore = signal(false);
    readonly figures = signal<HistoryTopSalesResult | null>(null);

    readonly days = computed(() => groupByDay(this.list().rows));
    readonly hasMore = computed(() => this.list().rows.length < this.list().total);
    readonly services = computed(() =>
        (this.figures()?.rows.slice(0, MOST_USED) ?? []).map((row) => {
            const country = this._serviceCountry(row._id);
            return {
                ...row,
                name: this._withoutCountry(this.serviceName(row._id, row.feature), country),
                country: country && countryName(country, this.lang()),
            };
        })
    );
    readonly mostRequests = computed(() => Math.max(1, ...this.services().map((row) => row.total)));
    readonly totals = computed(() => {
        const totals = this.figures()?.totals;
        return totals
            ? { all: totals.total, ...(totals.history ?? this._olderFigures(totals)) }
            : null;
    });
    /** Hardly any account has requests without an answer, so that tab is there when it has something. */
    readonly tabs = computed((): Bucket[] =>
        this.totals()?.pending || this.bucket() === 'pending'
            ? ['all', 'success', 'failed', 'pending']
            : ['all', 'success', 'failed']
    );
    /** Services to choose from: the ones used in the period, else the whole catalog. */
    readonly serviceOptions = computed(() => {
        const used = this.figures()?.rows.map((row) => ({
            code: row._id,
            name: this.serviceName(row._id, row.feature),
        }));
        const options = used?.length && !this.service() ? used : this._names();
        const collator = new Intl.Collator(this.lang());
        return [...options].sort((left, right) => collator.compare(left.name, right.name));
    });
    readonly filterCount = computed(
        () =>
            [this.service(), this.country(), this.costCenter(), this.team()].filter(Boolean).length
    );
    readonly narrowed = computed(
        () => !!this.term() || this.filterCount() > 0 || this.bucket() !== 'all'
    );

    /** Named in the link, so on a phone it has its own view and the browser's back button leaves it. */
    readonly askedId = computed(() => {
        const id = this._params().get('request') ?? '';
        return /^[a-f0-9]{24}$/i.test(id) ? id : '';
    });
    private readonly _shownId = computed(() => this.askedId() || this.list().rows[0]?._id || '');
    /** The answer isn't in the list, so it is asked for when a request is on show. */
    private readonly _detail = toSignal(
        toObservable(this._shownId).pipe(
            switchMap((id) =>
                id
                    ? concat(
                          of(null),
                          this._history.getRequestDetail(id).pipe(
                              map(({ data }) => ({ id, row: data as ApiRequest | null })),
                              catchError(() => of({ id, row: null }))
                          )
                      )
                    : of(null)
            )
        ),
        { initialValue: null }
    );
    readonly shown = computed(() => {
        const id = this._shownId();
        return this.list().rows.find((row) => row._id === id) ?? this._detail()?.row ?? null;
    });
    /** Opened from a link and not there, or of another account. */
    readonly missing = computed(() => !!this._detail() && !this.shown());
    readonly answer = computed(() => {
        const detail = this._detail();
        if (detail?.id !== this._shownId()) return { state: 'loading' as const };
        if (!detail.row) return { state: 'failed' as const };
        const body = detail.row.apiResponse ?? detail.row.response;
        if (body == null) return { state: 'gone' as const };
        const facts = answerFacts(body);
        return { state: 'ready' as const, body, facts: facts.slice(0, FACTS) };
    });
    readonly whole = signal(false);
    readonly wholeAsked = signal(false);
    /** Everything that was sent, as it was sent. */
    readonly sent = computed(() => {
        const detail = this._detail();
        const row = (detail?.id === this._shownId() && detail.row) || this.shown();
        const params = row?.params;
        return params && typeof params === 'object' && Object.keys(params).length ? params : null;
    });
    readonly copied = signal(false);
    readonly shownStatus = computed(() => {
        const row = this.shown();
        return row ? statusOf(row) : 'pending';
    });
    /** The numbers of the service on show, while the list isn't about one search. */
    readonly shownService = computed(() => {
        const row = this.shown();
        if (!row || this.term()) return null;
        const found = this.figures()?.rows.find((item) => item._id === row.code);
        return found
            ? { requests: found.total, failed: found.history?.failed ?? found.failed }
            : null;
    });

    readonly exporting = signal(false);

    readonly sumText = sumText;
    readonly isCharged = isCharged;

    constructor() {
        // The answer makes the card taller, and next to the last lines there is no room for it.
        afterRenderEffect(() => {
            this.answer();
            this.whole();
            if (this.askedId()) this._keepPanelInView();
        });

        toObservable(this._asked)
            .pipe(
                switchMap(() => concat(of(EMPTY), this._page(1))),
                takeUntilDestroyed()
            )
            .subscribe((state) => this.list.set(state));

        toObservable(computed(() => `${this._tries()} ${this._filtersText()}`))
            .pipe(
                switchMap(() => {
                    const { country, costCenter, team, search, searchCodes, where_code, ...range } =
                        this._filters();
                    return this._history
                        .getTopSales({
                            source: 'requests',
                            limit: 100,
                            country,
                            costCenter,
                            team,
                            search,
                            searchCodes,
                            where_code,
                            ...range,
                        })
                        .pipe(catchError(() => of(null)));
                }),
                takeUntilDestroyed()
            )
            .subscribe((figures) => this.figures.set(figures));

        this._history
            .getFeatureCatalog()
            .pipe(
                catchError(() => of([])),
                takeUntilDestroyed()
            )
            .subscribe((rows) => this._catalog.set(rows.filter((row) => !!row?.code)));
        this._loadFilterOptions();
    }

    // Words

    say(key: string, params?: Record<string, unknown>): string {
        return this._transloco.translate(`requestHistory.${key}`, params, this.lang());
    }

    count(count: number): string {
        return this.say(`count.${count === 1 ? 'one' : 'many'}`, { count: this.number(count) });
    }

    number(value: number): string {
        return value.toLocaleString(this.lang());
    }

    serviceName(code: string | undefined, feature?: HistoryFeatureMeta | null): string {
        if (!code) return this.say('filter.service');
        const translated = getAppFeatureCatalogCopy(this._transloco, code).title;
        if (translated) return this._capital(translated);
        const meta = feature ?? this._catalog().find((item) => item.code === code);
        const name = this.lang() === 'es' ? meta?.nameES || meta?.name : meta?.name;
        return this._capital(name && name !== code ? name : readableKey(code.replace(/-/g, '_')));
    }

    private _capital(text: string): string {
        return text.charAt(0).toLocaleUpperCase(this.lang()) + text.slice(1);
    }

    /** Without "Colombia - " in front, because the country is on the line below. */
    shortName(row: ApiRequest): string {
        return this._withoutCountry(this.serviceName(row.code), countryOf(row));
    }

    private _withoutCountry(name: string, country: string): string {
        if (!country) return name;
        // Translated names have the country in the same language: "コロンビア - ".
        const local = countryName(country, this.lang());
        const rest = name.startsWith(local) ? name.slice(local.length) : '';
        const short = /^\s*[-–—]\s/.test(rest) ? rest.replace(/^\s*[-–—]\s+/, '') : name;
        return this._capital(stripCountryPrefixFromTitle(short, country));
    }

    /** The figures per service come without a country, but the code begins with it. */
    private _serviceCountry(code: string): string {
        const iso = countryNameToIso(inferPostmanCountryFromCodeAndUrl(code, ''));
        return iso?.length === 2 ? iso.toUpperCase() : '';
    }

    countryText(row: ApiRequest): string {
        const code = countryOf(row);
        return code ? countryName(code, this.lang()) : '';
    }

    /** The plate, document or name, or that it was a photo. */
    searched(row: ApiRequest): string {
        return subjectOf(row) || (isPhotoRequest(row) ? this.say('photo') : '');
    }

    /** The country, or why there is no answer: "The source didn't answer, 6 times in a row". */
    about({ row, status, times }: HistoryEntry, cut = false): string {
        if (status === 'success') {
            const dynamic =
                this.dynamicPrice(row) && this._transloco.translate('history.dynamicQuery.badge');
            return [this.countryText(row), dynamic].filter(Boolean).join(' · ');
        }
        const reason = this.say(`reason.${status === 'failed' ? reasonOf(row) : 'pending'}`);
        const again = times > 1 && this.say('inARow', { count: cut ? `${times}+` : times });
        return this._capital([reason, again].filter(Boolean).join(', '));
    }

    /** The last line of the list may go on in the part that isn't loaded. */
    isCut(day: HistoryDay, entry: HistoryEntry): boolean {
        return this.hasMore() && day === this.days().at(-1) && entry === day.entries.at(-1);
    }

    dayName(day: HistoryDay): string {
        const near = this._nearDay(day.date);
        if (near) return this.say(`day.${near}`);
        const date = day.date.setLocale(this.lang());
        const daysAgo = DateTime.now().startOf('day').diff(date.startOf('day'), 'days').days;
        const text =
            daysAgo < 7 ? date.toFormat('cccc') : date.toLocaleString(this._dateFormat(date));
        return text.charAt(0).toLocaleUpperCase(this.lang()) + text.slice(1);
    }

    /** Today says how many, once the whole day is in the list. Older days say their date. */
    dayNote(day: HistoryDay, index: number): string {
        const whole = index < this.days().length - 1 || !this.hasMore();
        const near = this._nearDay(day.date);
        if (near === 'today') return whole ? this.count(day.requests) : '';
        const date = day.date.setLocale(this.lang());
        const daysAgo = DateTime.now().startOf('day').diff(date.startOf('day'), 'days').days;
        return daysAgo < 7 ? date.toLocaleString(this._dateFormat(date)) : '';
    }

    timeOf(row: ApiRequest): string {
        return DateTime.fromISO(row.createdAt)
            .setLocale(this.lang())
            .toLocaleString(DateTime.TIME_SIMPLE);
    }

    statusName(status: RequestStatus): string {
        return this.say(`status.${status}`);
    }

    tabName(kind: Bucket): string {
        if (kind === 'all') return this.say('filter.any');
        return this.say(kind === 'pending' ? 'filter.pending' : `figures.${kind}`);
    }

    foundTitle(): string {
        const count = this.list().total;
        const size = count > 1 ? 'many' : count ? 'one' : 'none';
        return this.say(`found.${size}`, { count: this.number(count), query: this.term() });
    }

    /** "Today, 9:41 AM" */
    whenAsked(row: ApiRequest): string {
        const date = DateTime.fromISO(row.createdAt).setLocale(this.lang());
        const near = this._nearDay(date);
        const day = near ? this.say(`day.${near}`) : date.toLocaleString(this._dateFormat(date));
        return `${day}, ${this.timeOf(row)}`;
    }

    /** "Colombia · Answered in 1.2 seconds · $0.20" */
    facts(row: ApiRequest): string {
        const answered = statusOf(row) === 'success' && this.title(row);
        return [this.countryText(row), answered, this.price(row)].filter(Boolean).join(' · ');
    }

    title(row: ApiRequest): string {
        const status = statusOf(row);
        if (status === 'failed') return this.say(`head.${reasonOf(row)}`);
        if (status === 'pending') return this.say('head.pending');
        const time = this._seconds(row);
        return time ? this.say('head.answeredIn', { time }) : this.say('head.answered');
    }

    explanation(row: ApiRequest): string {
        const status = statusOf(row);
        if (status === 'success') return isExample(row) ? this.say('exampleText') : '';
        const reason = status === 'failed' ? reasonOf(row) : 'pending';
        const time = this._seconds(row) || this.say('someTime');
        const service = status === 'failed' && this.shownService();
        return [
            this.say(`text.${reason}`, { time }),
            !isCharged(row) && this.say('notChargedText'),
            service &&
                service.failed > 1 &&
                this.say('serviceFails', {
                    failed: this.number(service.failed),
                    requests: this.number(service.requests),
                }),
        ]
            .filter(Boolean)
            .join(' ');
    }

    price(row: ApiRequest): string {
        if (isExample(row)) return this.say('example');
        return isCharged(row) ? priceText(row.cost) : this.say('notCharged');
    }

    /** A longer way to the answer was used and it cost more: both prices. */
    dynamicPrice(row: ApiRequest): { standard: string; charged: string } | null {
        const billing = isCharged(row) && !isExample(row) && getHistoryBillingTooltipParams(row);
        if (!billing) return null;
        return {
            standard: priceText(row.billingStandardCost),
            charged: priceText(row.cost),
        };
    }

    /** "Status code: 404 · Code: colombia_api_identity_lookup" */
    technical(row: ApiRequest): string {
        const named = (key: string, value: unknown) =>
            value ? `${this._transloco.translate(`history.table.${key}`)}: ${value}` : '';
        return [named('statusCode', row.statusCode), named('code', row.code)]
            .filter(Boolean)
            .join(' · ');
    }

    asked(row: ApiRequest): HistoryFact[] {
        return askedFacts(row).slice(0, FACTS);
    }

    label(fact: HistoryFact): string {
        if (fact.key === 'document' || fact.key === 'photo') return this.say(`field.${fact.key}`);
        const key = fieldTextKey(fact.key);
        return key ? this.say(`field.${key}`) : readableKey(fact.key);
    }

    value(fact: HistoryFact): string {
        if ('photo' in fact) return this.say('yes');
        if ('yes' in fact) return this.say(fact.yes ? 'yes' : 'no');
        if ('text' in fact) return fact.text;
        const size = fact.records > 1 ? 'many' : fact.records ? 'one' : 'none';
        return this.say(`records.${size}`, { count: this.number(fact.records) });
    }

    failedIn(row: { failed: number; history?: HistoryFigures }): number {
        return row.history?.failed ?? row.failed;
    }

    // What the person does

    clearSearch(): void {
        this.query.set('');
        this._searchBox()?.nativeElement.focus();
    }

    clearFilters(): void {
        this.query.set('');
        this.bucket.set('all');
        this.service.set('');
        this.costCenter.set('');
        this.team.set('');
        if (this.country()) this._go({ country: null });
    }

    chooseCountry(code: string): void {
        this._go({ country: code || null });
    }

    chooseService(code: string): void {
        this.service.set(code);
        this._toList();
    }

    onlyFailed(row: ApiRequest): void {
        this.service.set(row.code);
        this.bucket.set('failed');
        this._toList();
    }

    choose(row: ApiRequest): void {
        this.whole.set(false);
        this.wholeAsked.set(false);
        // Only a narrow page swaps the list for the request, and only there the way back is on the page.
        this._go({ request: row._id }, () => this._back()?.nativeElement);
    }

    backToList(): void {
        const id = this.askedId();
        this._go({ request: null }, () => document.getElementById(`request-${id}`));
    }

    retry(): void {
        this._tries.update((tries) => tries + 1);
    }

    askAgain(row: ApiRequest): void {
        rememberHistoryRequest(row, 'credits');
        this._router.navigate(['/postman'], { queryParams: { code: row.code } });
    }

    copy(text: string): void {
        navigator.clipboard?.writeText(text).then(
            () => {
                this.copied.set(true);
                setTimeout(() => this.copied.set(false), COPIED_MS);
            },
            () => undefined
        );
    }

    more(): void {
        if (this.loadingMore()) return;
        this.loadingMore.set(true);
        const asked = this._asked();
        const page = this.list().page + 1;
        this._page(page).subscribe((next) => {
            this.loadingMore.set(false);
            // The filters changed while it was on its way.
            if (asked !== this._asked()) return;
            if (next.state !== 'ready') {
                this._snack.open(this.say('loadFailed'), undefined, { duration: 3000 });
                return;
            }
            this.list.update(({ rows }) => {
                // New requests push older ones onto the next page.
                const known = new Set(rows.map((row) => row._id));
                return {
                    ...next,
                    rows: [...rows, ...next.rows.filter((row) => !known.has(row._id))],
                };
            });
        });
    }

    async download(format: HistoryExportFormat): Promise<void> {
        if (this.exporting()) return;
        this.exporting.set(true);
        try {
            const params = { ...this._filters(), historyBucket: this.bucket() };
            const rows: ApiRequest[] = [];
            let total = 0;
            for (let page = 1; rows.length < EXPORT_MAX; page += 1) {
                const answer = await firstValueFrom(
                    this._history.listForExport({
                        ...params,
                        page,
                        limit: EXPORT_PAGE,
                        moreColumns: MORE_COLUMNS,
                    })
                );
                rows.push(...(answer.data ?? []));
                total = answer.total ?? 0;
                if (!answer.data?.length || rows.length >= total) break;
            }
            if (!rows.length) return this._tell('exportEmpty');
            writeHistoryExport(format, rows, this._fileName(format), {
                text: (key) => this._transloco.translate(key),
                status: (row) => this.statusName(statusOf(row)),
                service: (row) => this.serviceName(row.code),
                document: subjectOf,
                date: (row) =>
                    DateTime.fromISO(row.createdAt)
                        .setLocale(this.lang())
                        .toLocaleString(DateTime.DATETIME_SHORT),
                cost: (row) => this.price(row),
            });
            if (total > rows.length)
                this._tell('exportTruncated', { exported: rows.length, total });
        } catch {
            this._tell('exportFailed');
        } finally {
            this.exporting.set(false);
        }
    }

    // Loading

    private _page(page: number) {
        return this._history
            .listForExport({
                ...this._filters(),
                historyBucket: this.bucket(),
                page,
                limit: this.bucket() === 'failed' ? FAILED_PAGE : PAGE,
                moreColumns: MORE_COLUMNS,
            })
            .pipe(
                map((answer): RowsState => {
                    return {
                        rows: answer.data ?? [],
                        total: answer.total ?? 0,
                        page,
                        state: 'ready',
                    };
                }),
                catchError((error) => {
                    const tooLong = error?.error?.message === 'search_period_too_long';
                    return of<RowsState>({ ...EMPTY, state: tooLong ? 'tooLong' : 'failed' });
                })
            );
    }

    private _loadFilterOptions(): void {
        const end = DateTime.now();
        this._usage
            .getUsage({
                groupBy: 'country',
                startDate: end.minus({ years: 1 }).startOf('day').toUTC().toISO()!,
                endDate: end.toUTC().toISO()!,
                limit: 100,
            })
            .pipe(
                catchError(() => of(null)),
                takeUntilDestroyed()
            )
            .subscribe((report) => {
                const codes = (report?.groups ?? []).map((group) => group.key).filter(Boolean);
                this.countries.set(
                    (codes as string[])
                        .map((code) => ({ code, name: countryName(code, this.lang()) }))
                        .sort((left, right) => left.name.localeCompare(right.name))
                );
            });
        this._usage
            .listCostCenters()
            .pipe(
                catchError(() => of([])),
                takeUntilDestroyed()
            )
            .subscribe((centers) => this.costCenters.set(centers));
        if (!this._permissions.canViewAllTeams()) return;
        this._rbac
            .listTeams()
            .pipe(
                catchError(() => of([])),
                takeUntilDestroyed()
            )
            .subscribe((teams) => this.teams.set(teams));
    }

    /** Servers before 2026-12-30 count by the saved status alone. */
    private _olderFigures(totals: { ok: number; failed: number; costUSD: number }): HistoryFigures {
        return { success: totals.ok, failed: totals.failed, pending: 0, costUSD: totals.costUSD };
    }

    private _seconds(row: ApiRequest): string {
        const seconds = Number(row.duration) / 1000;
        if (!(seconds > 0)) return '';
        const count = seconds.toLocaleString(this.lang(), {
            minimumFractionDigits: seconds < 10 ? 1 : 0,
            maximumFractionDigits: seconds < 10 ? 1 : 0,
        });
        return this.say('seconds', { count });
    }

    private _nearDay(date: DateTime): 'today' | 'yesterday' | null {
        const now = DateTime.now();
        if (date.hasSame(now, 'day')) return 'today';
        return date.hasSame(now.minus({ days: 1 }), 'day') ? 'yesterday' : null;
    }

    private _dateFormat(date: DateTime): Intl.DateTimeFormatOptions {
        return {
            day: 'numeric',
            month: 'long',
            ...(date.year !== DateTime.now().year && { year: 'numeric' as const }),
        };
    }

    private _fileName(format: HistoryExportFormat): string {
        const range = periodRange(this.period(), this.custom());
        const day = (date?: DateTime): string => date?.toFormat('yyyy-MM-dd') ?? 'all';
        return `verifik-requests_${this.bucket()}_${day(range?.start)}_${day(range?.end)}.${format}`;
    }

    private _tell(key: string, params?: Record<string, unknown>): void {
        this._snack.open(this._transloco.translate(`history.${key}`, params), undefined, {
            duration: 4000,
        });
    }

    /** The page moves up as far as the card's top went behind the header. The chosen line stays on it. */
    private _keepPanelInView(): void {
        const panel = this._panel()?.nativeElement;
        if (!panel) return;
        const { position, top } = getComputedStyle(panel);
        const hidden = parseFloat(top) - panel.getBoundingClientRect().top;
        if (position === 'sticky' && hidden > 1) window.scrollBy({ top: -hidden });
    }

    /** Back to the list, from the top, because the figures are other ones too. */
    private _toList(): void {
        this._go({ request: null }, () => this._head()?.heading);
    }

    private _go(
        queryParams: Record<string, string | null>,
        target?: () => HTMLElement | null | undefined
    ): void {
        this._place.go(this._route, queryParams, target);
    }
}
