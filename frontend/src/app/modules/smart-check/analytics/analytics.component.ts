import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { PageHeadComponent } from 'app/core/screen-design/page-head.component';
import { countryName } from 'app/core/usage/country-geo';
import { UserService } from 'app/core/user/user.service';
import { DateTime } from 'luxon';
import {
    catchError,
    concat,
    concatMap,
    from,
    last,
    map,
    type Observable,
    of,
    shareReplay,
    switchMap,
    toArray,
} from 'rxjs';
import type { ApiRequest, HistoryTopSalesRow } from '../../history/history.service';
import {
    countryOf,
    isCharged,
    isExample,
    isPhotoRequest,
    priceText,
    reasonOf,
    statusOf,
    subjectOf,
    sumText,
} from '../../history/request-history/request-history.util';
import { ServiceNames } from '../../history/service-names.service';
import { UsageChartsComponent } from '../../home/usage-charts/usage-charts.component';
import {
    UsageGlobeComponent,
    type UsageGlobeService,
} from '../../home/usage-globe/usage-globe.component';
import type { NotificationSettings } from '../../settings/settings.service';
import { getBusinessUserClientId } from '../../settings/utils/settings-business-user.util';
import type { StatusLane } from '../../status-check/status-lane.util';
import { SubscribeComponent } from '../../status-check/subscribe/subscribe.component';
import { AnalyticsService, type ServiceAlert } from './analytics.service';
import {
    addUp,
    changeOf,
    cheaperPlans,
    daysLeft,
    everyDay,
    failsOften,
    figuresOf,
    inBars,
    requestsOf,
    SPANS,
    topOf,
    windowOf,
    type Day,
    type Figures,
    type Span,
} from './analytics.util';

interface ServiceRow extends Figures {
    code: string;
    name: string;
    country: string;
    requests: number;
    /** In percent, without those that got no answer saved. */
    rate: number | null;
    time: string;
}

type Loaded<T> = { state: 'failed' | 'loading' } | { state: 'ready'; value: T };
type MailKind = 'creditsExpiring' | 'lowBalance' | 'webhookErrors';

const FEW = 8;
/** Asking for the status is a call per service. */
const MOST = 30;
const LATEST = 6;
const SHORT_OF_DAYS = 14;
const SHORT_OF_CREDITS = 25;

const loaded = <T>(source: Observable<T>): Observable<Loaded<T>> =>
    concat(
        of({ state: 'loading' as const }),
        source.pipe(
            map((value) => ({ state: 'ready' as const, value })),
            catchError(() => of({ state: 'failed' as const }))
        )
    );

const valueOf = <T>(answer: Loaded<T>): T | null =>
    answer.state === 'ready' ? answer.value : null;

const orNothing = <T>(source: Observable<T>): Observable<T | null> =>
    source.pipe(catchError(() => of(null)));

/** How SmartCheck goes: what was asked, which services answer, what it costs and what needs somebody. */
@Component({
    selector: 'smart-check-analytics',
    standalone: true,
    imports: [
        NgTemplateOutlet,
        PageHeadComponent,
        RouterLink,
        TranslocoPipe,
        UsageChartsComponent,
        UsageGlobeComponent,
    ],
    templateUrl: './analytics.component.html',
    styleUrls: ['../../../core/screen-design/admin-look.scss', './analytics.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnalyticsComponent {
    private readonly _data = inject(AnalyticsService);
    private readonly _names = inject(ServiceNames);
    private readonly _dialog = inject(MatDialog);
    private readonly _snack = inject(MatSnackBar);
    private readonly _transloco = inject(TranslocoService);

    readonly lang = toSignal(
        this._transloco.langChanges$.pipe(
            switchMap((lang) => orNothing(this._transloco.load(lang)).pipe(map(() => lang)))
        ),
        { initialValue: this._transloco.getActiveLang() }
    );
    private readonly _user = toSignal(inject(UserService).user$, { initialValue: null });

    readonly spans = SPANS;
    readonly modes = ['requests', 'cost'] as const;
    readonly mailKinds: MailKind[] = ['lowBalance', 'creditsExpiring', 'webhookErrors'];
    readonly sumText = sumText;
    readonly requestsOf = requestsOf;

    readonly span = signal<Span>(30);
    readonly mode = signal<(typeof this.modes)[number]>('requests');
    /** The code of the service that the whole page is about. */
    readonly picked = signal('');
    readonly pointed = signal<number | null>(null);
    readonly showAll = signal(false);
    readonly moreCharts = signal(false);
    private readonly _tries = signal(0);

    // What the page asks for

    private readonly _days = toSignal(
        toObservable(
            computed(() => ({ span: this.span(), code: this.picked(), tries: this._tries() }))
        ).pipe(
            switchMap(({ span, code }) =>
                loaded(this._data.days(span, code).pipe(map((groups) => ({ span, groups }))))
            )
        ),
        { initialValue: { state: 'loading' as const } }
    );
    /** The credits and the plans are about thirty days, whatever the page shows. */
    private readonly _month$ = this._data.services(30).pipe(shareReplay(1));
    private readonly _month = toSignal(orNothing(this._month$), { initialValue: null });
    private readonly _services = toSignal(
        toObservable(computed(() => ({ span: this.span(), tries: this._tries() }))).pipe(
            switchMap(({ span, tries }) =>
                loaded(span === 30 && !tries ? this._month$ : this._data.services(span))
            )
        ),
        { initialValue: { state: 'loading' as const } }
    );
    private readonly _latest = toSignal(
        toObservable(computed(() => ({ code: this.picked(), tries: this._tries() }))).pipe(
            switchMap(({ code }) => loaded(this._data.latest(code, LATEST)))
        ),
        { initialValue: { state: 'loading' as const } }
    );
    private readonly _features = toSignal(orNothing(this._data.features()), { initialValue: null });
    private readonly _plans = toSignal(orNothing(this._data.plans()), { initialValue: null });
    /** `undefined` until it is known, so nobody hears about a plan they have. */
    private readonly _subscription = toSignal(
        this._data.subscription().pipe(catchError(() => of(undefined)))
    );
    private readonly _rechargesAlone = toSignal(orNothing(this._data.rechargesAlone()));

    // The figures

    readonly failed = computed(
        () => this._days().state === 'failed' && this._services().state === 'failed'
    );
    private readonly _bothSpans = computed(() => {
        const answer = valueOf(this._days());
        if (!answer) return null;
        const { before } = windowOf(answer.span);
        const days = everyDay(answer.groups, before, answer.span * 2);
        return { before: days.slice(0, answer.span), now: days.slice(answer.span) };
    });
    readonly totals = computed(() => {
        const spans = this._bothSpans();
        return spans ? addUp(spans.now) : null;
    });
    private readonly _before = computed(() => {
        const spans = this._bothSpans();
        return spans ? addUp(spans.before) : null;
    });
    /** Nobody has asked anything yet: the page says how to begin. */
    readonly nothingYet = computed(() => {
        const totals = this.totals();
        const before = this._before();
        return (
            !this.picked() &&
            !!totals &&
            !!before &&
            !requestsOf(totals) &&
            !requestsOf(before) &&
            valueOf(this._services())?.length === 0
        );
    });

    readonly bars = computed(() => {
        const spans = this._bothSpans();
        if (!spans) return null;
        const days = inBars(spans.now);
        const cost = this.mode() === 'cost';
        const top = topOf(days.map((day) => (cost ? day.cost : requestsOf(day))));
        const every = Math.ceil(days.length / 8);
        return {
            ticks: [top, top / 2, 0].map((value) => (cost ? `$${this.number(value)}` : this.number(value))),
            items: days.map((day, index) => ({
                day,
                main: ((cost ? day.cost : day.answered + day.pending) / top) * 100,
                failed: cost ? 0 : (day.failed / top) * 100,
                name: (days.length - 1 - index) % every === 0 ? this._shortDate(day.date) : '',
                // On a phone only every other date fits.
                spare: (days.length - 1 - index) % (every * 2) !== 0,
            })),
        };
    });
    readonly readout = computed(() => {
        const day = this.bars()?.items[this.pointed() ?? -1]?.day;
        return day ? this._dayText(day) : '';
    });

    // The services

    readonly services = computed((): ServiceRow[] => {
        const features = new Map((this._features() ?? []).map((item) => [item.code, item]));
        return (valueOf(this._services()) ?? [])
            .map((row) => this._serviceRow(row, features.get(row._id)))
            .sort((a, b) => b.requests - a.requests);
    });
    readonly servicesState = computed(() => this._services().state);
    readonly rows = computed(() => this.services().slice(0, this.showAll() ? undefined : FEW));
    readonly most = computed(() => Math.max(1, ...this.services().map((row) => row.requests)));
    readonly pickedService = computed(
        () => this.services().find((row) => row.code === this.picked()) ?? null
    );
    readonly globeServices = computed((): UsageGlobeService[] =>
        this.services().map((row) => ({ code: row.code, label: row.name, count: row.requests }))
    );
    readonly globeWindow = computed(() => {
        const { start, end } = windowOf(this.span());
        return { startDate: start.toUTC().toISO()!, endDate: end.toUTC().toISO()! };
    });

    private readonly _asked = new Set<string>();
    private readonly _lanes = signal<Record<string, StatusLane>>({});

    // Who is told

    private readonly _alerts = signal<Record<string, ServiceAlert>>({});
    readonly alertsReady = signal(false);
    readonly busy = signal<ReadonlySet<string>>(new Set());
    readonly email = computed(() => this._user()?.email?.trim() ?? '');
    readonly allAlerted = computed(
        () => this.rows().length > 0 && this.rows().every((row) => this.isAlerted(row.code))
    );
    readonly mails = signal<NotificationSettings | null>(null);
    readonly mailsReady = signal(false);
    /** In the settings `active` means that every email is paused. */
    readonly mailsPaused = computed(() => this.mails()?.active === true);

    // What needs somebody

    readonly downServices = computed(() =>
        this.services()
            .filter((row) => this.laneOf(row.code) === 'down')
            .slice(0, 3)
    );
    /** They answer others, or nobody measures them, but most of these requests failed. */
    readonly failingServices = computed(() =>
        this.services()
            .filter((row) => this.laneOf(row.code) !== 'down' && failsOften(row))
            .sort((a, b) => b.failed - a.failed)
            .slice(0, 3)
    );
    private readonly _spentInMonth = computed(() =>
        addUp((this._month() ?? []).map(figuresOf)).cost
    );
    readonly credits = computed(() => {
        const credits = this._user()?.credits;
        if (typeof credits !== 'number' || !this._month() || this._rechargesAlone()) return null;
        const days = daysLeft(credits, this._spentInMonth());
        if (days === null ? credits >= SHORT_OF_CREDITS : days > SHORT_OF_DAYS) return null;
        return { credits, days, aDay: this._spentInMonth() / 30 };
    });
    readonly plans = computed(() => {
        const month = this._month();
        const [features, plans, subscription] = [
            this._features(),
            this._plans(),
            this._subscription(),
        ];
        if (!month || !features || !plans || subscription === undefined) return null;
        return cheaperPlans(month, features, plans, subscription);
    });
    readonly mostPlan = computed(() =>
        Math.max(1, ...(this.plans()?.rows.map((row) => row.cost) ?? []))
    );
    readonly calm = computed(
        () =>
            !this.downServices().length &&
            !this.failingServices().length &&
            !this.credits() && !this.plans()
    );

    // The latest requests

    readonly latestState = computed(() => this._latest().state);
    readonly latest = computed(() =>
        (valueOf(this._latest()) ?? []).map((row) => this._request(row))
    );

    constructor() {
        toObservable(computed(() => this.rows().map((row) => row.code)))
            .pipe(
                map((codes) => codes.filter((code) => !this._asked.has(code)).slice(0, MOST)),
                concatMap((codes) => {
                    codes.forEach((code) => this._asked.add(code));
                    return this._data.lanes(codes);
                })
            )
            .subscribe(({ code, lane }) =>
                this._lanes.update((lanes) => ({ ...lanes, [code]: lane }))
            );
        this._loadAlerts();

        const clientId = getBusinessUserClientId();
        if (clientId) {
            orNothing(this._data.mails(clientId)).subscribe((mails) => {
                this.mails.set(mails);
                this.mailsReady.set(true);
            });
        }
    }

    // Words

    say(key: string, params?: Record<string, unknown>): string {
        return this._transloco.translate(`smartCheckAnalytics.${key}`, params, this.lang());
    }

    number(value: number): string {
        return value.toLocaleString(this.lang());
    }

    percent(part: number, whole: number): string {
        return (whole ? part / whole : 0).toLocaleString(this.lang(), {
            style: 'percent',
            maximumFractionDigits: 1,
        });
    }

    /** "12% more than the 30 days before" */
    change(kind: 'cost' | 'requests'): string {
        const [now, before] = [this.totals(), this._before()];
        if (!now || !before) return '';
        const change =
            kind === 'cost'
                ? changeOf(now.cost, before.cost)
                : changeOf(requestsOf(now), requestsOf(before));
        if (change === null) return this.say('change.new', { days: this.span() });
        const size = change === 0 ? 'same' : change > 0 ? 'more' : 'less';
        return this.say(`change.${size}`, {
            percent: this.number(Math.abs(change)),
            days: this.span(),
        });
    }

    laneOf(code: string): StatusLane | 'loading' {
        return this._lanes()[code] ?? 'loading';
    }

    planName(plan: { displayName?: string; name?: string } | null): string {
        return plan ? plan.displayName || plan.name || '' : this.say('plans.none');
    }

    alertTip(row: ServiceRow): string {
        const emails = this._alerts()[row.code]?.emails ?? [];
        return emails.length ? this.say('alert.goTo', { emails: emails.join(', ') }) : '';
    }

    // What the person does

    retry(): void {
        this._tries.update((tries) => tries + 1);
    }

    choose(span: Span): void {
        this.pointed.set(null);
        this.span.set(span);
    }

    pick(code: string): void {
        this.pointed.set(null);
        this.picked.update((picked) => (picked === code ? '' : code));
    }

    /** The bars are one stop for the keyboard, and the arrows go along them. */
    onKey(event: KeyboardEvent): void {
        const count = this.bars()?.items.length ?? 0;
        const now = this.pointed() ?? count;
        const moves: Record<string, number> = {
            ArrowLeft: now - 1,
            ArrowRight: this.pointed() === null ? 0 : now + 1,
            Home: 0,
            End: count - 1,
        };
        if (!(event.key in moves) || !count) return;
        event.preventDefault();
        this.pointed.set(Math.min(count - 1, Math.max(0, moves[event.key])));
    }

    isAlerted(code: string): boolean {
        const email = this.email().toLowerCase();
        return !!this._alerts()[code]?.emails.some((item) => item.toLowerCase() === email);
    }

    toggleAlert(code: string): void {
        if (this.busy().has(code) || !this.email()) return;
        const alert = this._alerts()[code];
        this._save(
            [code],
            this.isAlerted(code)
                ? this._data.removeAlert(code, this.email(), alert)
                : this._data.addAlert(code, this.email(), alert)
        );
    }

    /** Only those of the list, one after the other. */
    alertAll(): void {
        const codes = this.rows()
            .map((row) => row.code)
            .filter((code) => !this.isAlerted(code) && !this.busy().has(code));
        if (!codes.length || !this.email()) return;
        this._save(
            codes,
            from(codes).pipe(
                concatMap((code) =>
                    this._data
                        .addAlert(code, this.email(), this._alerts()[code])
                        .pipe(catchError(() => of('failed' as const)))
                ),
                toArray(),
                map((answers) => answers.find((answer) => answer !== 'saved') ?? 'saved')
            )
        );
    }

    /** Other people's addresses, in the window of System status. */
    changeEmails(row: ServiceRow): void {
        const method = { code: row.code, currentTranslation: row.name };
        const subscription = this._alerts()[row.code] ?? null;
        this._dialog
            .open(SubscribeComponent, {
                data: { subject: { method, subscription } },
                width: '512px',
                maxWidth: '100vw',
                autoFocus: false,
            })
            .afterClosed()
            .subscribe((changed) => changed && this._loadAlerts());
    }

    isMailed(kind: MailKind): boolean {
        return !this.mailsPaused() && !!this.mails()?.[kind];
    }

    toggleMail(kind: MailKind): void {
        if (this.busy().has(kind) || this.mailsPaused()) return;
        const before = this.mails();
        const change = { [kind]: !before?.[kind] };
        this._setBusy([kind], true);
        this.mails.set({ ...before, ...change });
        this._data.saveMails(before, { ...before, ...change }).subscribe({
            next: (saved) => {
                this.mails.set({ ...this.mails(), _id: saved?._id ?? before?._id });
                this._setBusy([kind], false);
            },
            error: () => {
                this.mails.set(before);
                this._setBusy([kind], false);
                this._tell('notSaved');
            },
        });
    }

    private _save(codes: string[], work: Observable<unknown>): void {
        this._setBusy(codes, true);
        work.pipe(last(null, null)).subscribe({
            next: (answer) => {
                if (answer === 'full') this._tell('alert.full');
                if (answer === 'failed') this._tell('notSaved');
                this._loadAlerts(codes);
            },
            error: () => {
                this._tell('notSaved');
                this._loadAlerts(codes);
            },
        });
    }

    private _loadAlerts(saved: string[] = []): void {
        orNothing(this._data.alerts()).subscribe((alerts) => {
            if (alerts) {
                this._alerts.set(
                    Object.fromEntries(
                        alerts
                            .filter((alert) => alert.appFeature?.code)
                            .map((alert) => [alert.appFeature!.code!, alert])
                    )
                );
                this.alertsReady.set(true);
            }
            this._setBusy(saved, false);
        });
    }

    private _setBusy(keys: string[], on: boolean): void {
        this.busy.update((busy) => {
            const next = new Set(busy);
            keys.forEach((key) => (on ? next.add(key) : next.delete(key)));
            return next;
        });
    }

    private _tell(key: string): void {
        this._snack.open(this.say(key), undefined, { duration: 4000 });
    }

    private _serviceRow(row: HistoryTopSalesRow, feature?: { name?: string }): ServiceRow {
        const figures = figuresOf(row);
        const country = this._names.country(row._id);
        const answers = figures.answered + figures.failed;
        const meta = row.feature?.name ? row.feature : { ...row.feature, ...feature, code: row._id };
        return {
            ...figures,
            code: row._id,
            name: this._names.short(
                this._names.full(row._id, this.lang(), meta),
                country,
                this.lang()
            ),
            country: country && countryName(country, this.lang()),
            requests: requestsOf(figures),
            rate: answers ? figures.answered / answers : null,
            time: this._seconds(row.avgDuration),
        };
    }

    private _request(row: ApiRequest) {
        const status = statusOf(row);
        const country = countryOf(row);
        const history = (key: string) =>
            this._transloco.translate(`requestHistory.${key}`, {}, this.lang());
        const reason = status === 'failed' ? history(`reason.${reasonOf(row)}`) : '';
        const date = DateTime.fromISO(row.createdAt).setLocale(this.lang());
        const time = date.toLocaleString(DateTime.TIME_SIMPLE);
        return {
            id: row._id,
            status,
            statusName: history(`status.${status}`),
            name: this._names.short(
                this._names.full(
                    row.code,
                    this.lang(),
                    valueOf(this._services())?.find((item) => item._id === row.code)?.feature
                ),
                country,
                this.lang()
            ),
            about: reason
                ? reason.charAt(0).toLocaleUpperCase(this.lang()) + reason.slice(1)
                : country && countryName(country, this.lang()),
            subject: subjectOf(row) || (isPhotoRequest(row) ? history('photo') : ''),
            when: date.hasSame(DateTime.now(), 'day') ? time : `${this._shortDate(date)}, ${time}`,
            price: isExample(row)
                ? history('example')
                : isCharged(row)
                  ? priceText(row.cost)
                  : history('notCharged'),
        };
    }

    private _seconds(milliseconds?: number | null): string {
        if (!milliseconds) return '–';
        return new Intl.NumberFormat(this.lang(), {
            style: 'unit',
            unit: 'second',
            unitDisplay: 'short',
            maximumFractionDigits: 1,
            minimumFractionDigits: 1,
        }).format(Math.max(0.1, milliseconds / 1000));
    }

    private _shortDate(date: DateTime): string {
        return date.setLocale(this.lang()).toLocaleString({ month: 'short', day: 'numeric' });
    }

    /** "Dec 28: 61 answered, 3 failed, $12.20" */
    private _dayText(day: Day): string {
        const last = day.date.plus({ days: day.days - 1 });
        return this.say('chart.day', {
            day:
                day.days > 1
                    ? `${this._shortDate(day.date)} – ${this._shortDate(last)}`
                    : this._shortDate(day.date),
            answered: this.number(day.answered),
            failed: this.number(day.failed),
            cost: sumText(day.cost),
        });
    }
}
