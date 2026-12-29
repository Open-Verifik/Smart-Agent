import { DecimalPipe, NgTemplateOutlet } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    inject,
    input,
    output,
    signal,
    type TemplateRef,
    untracked,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DesignSwitchComponent } from 'app/core/screen-design/design-switch.component';
import type { Onboarding } from 'app/core/services/onboarding.service';
import { SEAL_PATH } from 'app/modules/smart-enroll/projects/record-review/seal-path';
import { catchError, map, of, switchMap } from 'rxjs';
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

type Panel = 'charts' | 'tools' | 'steps' | 'news';

const LOW_CREDITS = 25;
const FREE_SIGN_INS = 50_000;
const NEXT_STEPS = 3;

const signedInUserId = (): string => {
    try {
        return JSON.parse(localStorage.getItem('verifik_account') ?? '{}')?._id ?? '';
    } catch {
        return '';
    }
};

/** Home in the new design: who is waiting, what you were doing and how much you used. */
@Component({
    selector: 'home-overview',
    standalone: true,
    imports: [DecimalPipe, DesignSwitchComponent, NgTemplateOutlet, RouterLink, TranslocoPipe],
    templateUrl: './home-overview.component.html',
    styleUrls: ['./home-overview.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeOverviewComponent {
    private readonly _overview = inject(HomeOverviewService);
    private readonly _router = inject(Router);
    private readonly _transloco = inject(TranslocoService);

    readonly name = input('');
    readonly credits = input<number | null>(null);
    readonly accountCreatedAt = input<string | null>(null);
    readonly openTickets = input(0);
    readonly onboarding = input<Onboarding | null>(null);
    readonly taskLink = input.required<(taskId: string) => string>();
    readonly offer = input<HomeOffer | null>(null);
    readonly news = input<HomeNews | null>(null);

    /** Parts of today's page, shown in place when they are asked for. */
    readonly verificationPanel = input<TemplateRef<unknown> | null>(null);
    readonly chartsPanel = input.required<TemplateRef<unknown>>();
    readonly toolsPanel = input.required<TemplateRef<unknown>>();
    readonly stepsPanel = input.required<TemplateRef<unknown>>();
    readonly newsPanel = input.required<TemplateRef<unknown>>();

    readonly startVerification = output<void>();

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
    readonly month = toSignal(this._overview.month());

    readonly sealPath = SEAL_PATH;
    readonly freeSignIns = FREE_SIGN_INS;

    readonly moment = computed<HomeMoment>(() => {
        const waiting = this.waiting();
        if (waiting === undefined) return 'loading';
        if (waiting?.longest) return 'waiting';

        const recent = this.recent();
        if (recent === undefined) return 'loading';
        if (!recent.items.length && isRecentAccount(this.accountCreatedAt())) {
            const month = this.month();
            if (month === undefined) return 'loading';
            if (month?.total === 0) return 'first';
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

    readonly steps = computed(() => {
        const tasks = this.onboarding()?.tasks ?? [];
        const open = tasks.filter((task) => task.status !== 'COMPLETED');
        return {
            total: tasks.length,
            done: tasks.length - open.length,
            next: open.slice(0, NEXT_STEPS),
        };
    });
    /** Credits earned with the first steps that aren't in the balance yet. */
    readonly pendingReward = computed(() => {
        const onboarding = this.onboarding();
        return onboarding && !onboarding.isActivated ? onboarding.totalRewardedAmount : 0;
    });

    readonly offerEnds = computed(() => {
        const ends = Date.parse(this.offer()?.expiresAt ?? '');
        return Number.isNaN(ends)
            ? ''
            : new Intl.DateTimeFormat(this.lang(), { dateStyle: 'medium' }).format(ends);
    });

    private readonly _open = signal<ReadonlySet<Panel>>(new Set());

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

    startStep(taskId: string): void {
        if (taskId === 'complete_kyc') this.startVerification.emit();
        else void this._router.navigateByUrl(this.taskLink()(taskId));
    }

    private _inWords(count: number): string {
        this.lang();
        const key = `home.overview.numbers.${count}`;
        const word = this._transloco.translate(key);
        return word === key ? new Intl.NumberFormat(this.lang()).format(count) : word;
    }
}
