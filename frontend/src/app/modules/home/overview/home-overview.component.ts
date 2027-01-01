import { DecimalPipe, NgTemplateOutlet } from '@angular/common';
import {
    afterNextRender,
    ChangeDetectionStrategy,
    Component,
    computed,
    ElementRef,
    inject,
    Injector,
    input,
    signal,
    type TemplateRef,
    viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { catchError, map, of, switchMap } from 'rxjs';
import type { UsageTotals } from '../home.service';
import { HomeOverviewService } from './home-overview.service';
import { isRecentAccount, lastTouched, waitedFor, type RecentItem } from './home-overview.util';

/** What the top of the page says. `plain` is only a greeting: nobody waits, or it isn't known. */
export type HomeMoment = 'loading' | 'waiting' | 'clear' | 'first' | 'plain';

type Panel = 'charts' | 'tools';

const CLOSED_KEY = 'verifik_home_closed';

const LOW_CREDITS = 25;

const signedInUserId = (): string => {
    try {
        return JSON.parse(localStorage.getItem('verifik_account') ?? '{}')?._id ?? '';
    } catch {
        return '';
    }
};

const savedClosed = (): ReadonlySet<Panel> => {
    try {
        const saved: unknown = JSON.parse(localStorage.getItem(CLOSED_KEY) ?? '[]');
        return new Set(Array.isArray(saved) ? saved : []);
    } catch {
        return new Set();
    }
};

/** Home of a signed-in account: who is waiting, how much you used, what you were doing and the quests. */
@Component({
    selector: 'home-overview',
    standalone: true,
    imports: [DecimalPipe, NgTemplateOutlet, RouterLink, TranslocoPipe],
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

    /** Bigger parts of the page. */
    readonly focusPanel = input<TemplateRef<unknown> | null>(null);
    readonly offersPanel = input<TemplateRef<unknown> | null>(null);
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

    /** The charts and the tools are on the page until someone hides them, and stay as they were left. */
    private readonly _closed = signal<ReadonlySet<Panel>>(savedClosed());
    private readonly _charts = viewChild<ElementRef<HTMLElement>>('charts');

    isOpen(panel: Panel): boolean {
        return !this._closed().has(panel);
    }

    toggle(panel: Panel): void {
        this._closed.update((closed) => {
            const next = new Set(closed);
            if (!next.delete(panel)) next.add(panel);
            return next;
        });
        localStorage.setItem(CLOSED_KEY, JSON.stringify([...this._closed()]));
    }

    /** From the figures, further up: the page goes to the charts, or nothing seems to happen. */
    showCharts(): void {
        this.toggle('charts');
        afterNextRender(
            () => {
                const target = this._charts()?.nativeElement;
                if (!target) return;
                target.focus({ preventScroll: true });
                const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
                target.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
            },
            { injector: this._injector }
        );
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
