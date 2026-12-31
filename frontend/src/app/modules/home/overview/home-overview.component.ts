import { DecimalPipe, NgTemplateOutlet } from '@angular/common';
import {
    afterNextRender,
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    ElementRef,
    inject,
    Injector,
    input,
    signal,
    type TemplateRef,
    untracked,
    viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DesignSwitchComponent } from 'app/core/screen-design/design-switch.component';
import { catchError, map, of, switchMap } from 'rxjs';
import type { UsageTotals } from '../home.service';
import { HomeOverviewService } from './home-overview.service';
import { isRecentAccount, lastTouched, waitedFor, type RecentItem } from './home-overview.util';

export type HomeNews = 'smartAccess' | 'humanId' | 'billing';

export interface HomeOffer {
    titleKey: string;
    multiplier?: number;
    expiresAt: string;
}

/** What the top of the page says. `plain` is only a greeting: nobody waits, or it isn't known. */
export type HomeMoment = 'loading' | 'waiting' | 'clear' | 'first' | 'plain';

type Panel = 'charts' | 'tools' | 'news';

const LOW_CREDITS = 25;
const FREE_SIGN_INS = 50_000;

const signedInUserId = (): string => {
    try {
        return JSON.parse(localStorage.getItem('verifik_account') ?? '{}')?._id ?? '';
    } catch {
        return '';
    }
};

/** Home of a signed-in account: who is waiting, how much you used, what you were doing and the quests. */
@Component({
    selector: 'home-overview',
    standalone: true,
    imports: [DecimalPipe, DesignSwitchComponent, NgTemplateOutlet, RouterLink, TranslocoPipe],
    templateUrl: './home-overview.component.html',
    styleUrls: ['../../../core/screen-design/admin-look.scss', './home-overview.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeOverviewComponent {
    private readonly _overview = inject(HomeOverviewService);
    private readonly _router = inject(Router);
    private readonly _transloco = inject(TranslocoService);
    private readonly _injector = inject(Injector);

    readonly name = input('');
    readonly credits = input<number | null>(null);
    /** This month: `undefined` while it loads, `null` when it can't be loaded. */
    readonly stats = input<UsageTotals | null | undefined>(undefined);
    readonly accountCreatedAt = input<string | null>(null);
    readonly openTickets = input(0);
    readonly offer = input<HomeOffer | null>(null);
    readonly news = input<HomeNews | null>(null);

    /** Bigger parts of the page. Charts, tools and news open in place when they are asked for. */
    readonly verificationPanel = input<TemplateRef<unknown> | null>(null);
    readonly questsPanel = input<TemplateRef<unknown> | null>(null);
    readonly chartsPanel = input.required<TemplateRef<unknown>>();
    readonly toolsPanel = input.required<TemplateRef<unknown>>();
    readonly newsPanel = input.required<TemplateRef<unknown>>();

    /** Active language, emitted only after that language's catalog has loaded. */
    readonly lang = toSignal(
        this._transloco.langChanges$.pipe(
            switchMap((lang) =>
                this._transloco.load(lang).pipe(
                    map(() => lang),
                    catchError(() => of(lang))
                )
            )
        ),
        { initialValue: this._transloco.getActiveLang() }
    );

    /** `undefined` while a call is on its way. */
    readonly waiting = toSignal(this._overview.waiting());
    readonly recent = toSignal(this._overview.recent(signedInUserId()));

    readonly freeSignIns = FREE_SIGN_INS;

    readonly moment = computed<HomeMoment>(() => {
        const waiting = this.waiting();
        if (waiting === undefined) return 'loading';
        if (waiting?.longest) return 'waiting';

        const recent = this.recent();
        if (recent === undefined) return 'loading';
        if (!recent.items.length && isRecentAccount(this.accountCreatedAt())) {
            const stats = this.stats();
            if (stats === undefined) return 'loading';
            if (stats?.total === 0) return 'first';
        }
        return waiting && recent.latestProjectId ? 'clear' : 'plain';
    });

    readonly waited = computed(() => waitedFor(this.waiting()?.longest?.since ?? '', this.lang()));
    readonly totalWaiting = computed(() => this.waiting()?.total ?? 0);
    readonly totalInWords = computed(() => this._inWords(this.totalWaiting()));
    readonly headline = computed(() => {
        this.lang();
        const count = this.totalWaiting();
        const text =
            count === 1
                ? this._transloco.translate('home.overview.waiting.one')
                : this._transloco.translate('home.overview.waiting.many', {
                      count: this.totalInWords(),
                  });
        return text.charAt(0).toUpperCase() + text.slice(1);
    });

    readonly monthName = computed(() =>
        new Intl.DateTimeFormat(this.lang(), { month: 'long' }).format(new Date())
    );
    readonly lowCredits = computed(() => (this.credits() ?? LOW_CREDITS) < LOW_CREDITS);

    readonly offerEnds = computed(() => {
        const ends = Date.parse(this.offer()?.expiresAt ?? '');
        return Number.isNaN(ends)
            ? ''
            : new Intl.DateTimeFormat(this.lang(), { dateStyle: 'medium' }).format(ends);
    });

    private readonly _open = signal<ReadonlySet<Panel>>(new Set());
    private readonly _charts = viewChild<ElementRef<HTMLElement>>('charts');
    private readonly _chartsLink = viewChild<ElementRef<HTMLElement>>('chartsLink');
    private readonly _tools = viewChild<ElementRef<HTMLElement>>('tools');
    private readonly _toolsLink = viewChild<ElementRef<HTMLElement>>('toolsLink');

    constructor() {
        // Closing a piece of news brings the next one: as a line, not opened up.
        effect(() => {
            this.news();
            untracked(() => this._close('news'));
        });
    }

    isOpen(panel: Panel): boolean {
        return this._open().has(panel);
    }

    toggle(panel: Panel): void {
        this._open.update((open) => {
            const next = new Set(open);
            if (!next.delete(panel)) next.add(panel);
            return next;
        });
        // The news opens right below its line. The others open further down, so the page goes there.
        if (panel !== 'news') this._goTo(panel, this.isOpen(panel));
    }

    /** To what was opened, or back to the link that opened it. */
    private _goTo(panel: 'charts' | 'tools', opened: boolean): void {
        afterNextRender(
            () => {
                const [content, link] =
                    panel === 'charts'
                        ? [this._charts(), this._chartsLink()]
                        : [this._tools(), this._toolsLink()];
                const target = (opened ? content : link)?.nativeElement;
                if (!target) return;
                target.focus({ preventScroll: true });
                const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
                target.scrollIntoView({
                    behavior: still ? 'auto' : 'smooth',
                    block: opened ? 'start' : 'center',
                });
            },
            { injector: this._injector }
        );
    }

    private _close(panel: Panel): void {
        this._open.update((open) => new Set([...open].filter((one) => one !== panel)));
    }

    touched(item: RecentItem): string {
        return lastTouched(item.at, this.lang());
    }

    openRecent(item: RecentItem): void {
        // The chat opens on the conversation saved here.
        if (item.kind === 'chat') localStorage.setItem('currentConversationId', item.id);
        void this._router.navigate(item.link);
    }

    private _inWords(count: number): string {
        this.lang();
        const key = `home.overview.numbers.${count}`;
        const word = this._transloco.translate(key);
        return word === key ? new Intl.NumberFormat(this.lang()).format(count) : word;
    }
}
