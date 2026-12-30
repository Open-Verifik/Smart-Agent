import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    inject,
    input,
    output,
    signal,
    untracked,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { getVerifikDocsTopicUrl } from 'app/core/docs/verifik-docs-urls';
import { PageHeadComponent } from 'app/core/screen-design/page-head.component';
import type { BringBackOffer } from 'app/core/user/user.types';
import {
    DEFAULT_BASE_REQUEST_PRICE,
    getPlanIncludedRequests,
    normalizePlanList,
    type NormalizedPublicPlan,
} from '../../pricing/pricing-page.util';
import type { AppFeature, ClientSubscription, SubscriptionPlan } from '../subscription-plan.types';
import { SMART_ACCESS_FREE_PEOPLE_PER_MONTH } from '../smart-access-promo/smart-access-pricing.util';
import {
    cheapestPlan,
    costWithoutPlan,
    coversVolume,
    currentCharge,
    featuresOfGroup,
    groupFromFocus,
    hasListPrice,
    monthlyCost,
    planSpans,
    priceForPlan,
    searchFeatures,
    SPAN_STEPS,
    stepToVolume,
    volumeToStep,
    type PriceGroup,
} from './plans-overview.util';

const FIRST_ROWS = 5;
const MORE_ROWS = 20;
/** Amounts are in US dollars and written as in the page's header and the payment dialog, in every language. */
const NUMBERS = 'en-US';

/** The account's real use: average of the last full months that had any. */
export interface PlanUse {
    perMonth: number;
    /** First day of the oldest month counted. */
    since: Date;
    months: number;
}

/** What the top of the page is about. */
type Moment = 'none' | 'ending' | 'save' | 'cheapest' | 'unknown';

interface PlanColumn {
    plan: NormalizedPublicPlan;
    shortName: string;
    cost: number;
    checks: number;
    isBest: boolean;
    isCurrent: boolean;
}

/** Subscription plans: your plan, which one is the cheapest for what you use, and what each check costs. */
@Component({
    selector: 'plans-overview',
    standalone: true,
    imports: [NgTemplateOutlet, PageHeadComponent, RouterLink, TranslocoPipe],
    templateUrl: './plans-overview.component.html',
    styleUrls: ['../../../core/screen-design/admin-look.scss', './plans-overview.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlansOverviewComponent {
    private readonly _transloco = inject(TranslocoService);

    readonly ready = input(false);
    readonly plansFailed = input(false);
    readonly subscription = input<ClientSubscription | null>(null);
    /** Monthly and yearly plans of the account's price table. */
    readonly allPlans = input<SubscriptionPlan[]>([]);
    readonly features = input<AppFeature[]>([]);
    readonly usedCodes = input<string[]>([]);
    readonly use = input<PlanUse | null>(null);
    readonly credits = input<number | null>(null);
    readonly offer = input<BringBackOffer | null>(null);
    readonly interval = input<'month' | 'year'>('month');
    /** Checks a month chosen on the slider. */
    readonly checks = input(0);
    readonly maxChecks = input(20000);
    readonly focus = input<string | null>(null);

    readonly intervalChange = output<'month' | 'year'>();
    readonly checksChange = output<number>();
    readonly choosePlan = output<SubscriptionPlan>();
    readonly manageBilling = output<void>();
    readonly retry = output<void>();

    readonly groups: PriceGroup[] = ['used', 'documents', 'humanId', 'vehicles', 'smartAccess'];
    readonly unitPrice = DEFAULT_BASE_REQUEST_PRICE;
    readonly freePeople = SMART_ACCESS_FREE_PEOPLE_PER_MONTH;

    readonly lang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });
    readonly docsUrl = computed(() => getVerifikDocsTopicUrl('plansAndPricing', this.lang()));

    readonly query = signal('');
    readonly group = signal<PriceGroup>('used');
    readonly shownRows = signal(FIRST_ROWS);

    readonly plans = computed(() => normalizePlanList(this.allPlans(), this.interval()));
    readonly spans = computed(() => planSpans(this.plans(), this.maxChecks()));
    readonly best = computed(() => cheapestPlan(this.plans(), this.checks()));
    readonly steps = computed(() => this.spans().length * SPAN_STEPS);
    readonly step = computed(() => volumeToStep(this.spans(), this.checks()));

    readonly columns = computed<PlanColumn[]>(() =>
        this.plans().map((plan) => {
            const included = getPlanIncludedRequests(plan);
            const checks = coversVolume(plan, this.checks()) ? this.checks() : included;

            return {
                plan,
                shortName: this.shortName(plan.displayName),
                cost: monthlyCost(plan, checks) * (this.interval() === 'year' ? 12 : 1),
                checks: Math.max(checks, included),
                isBest: plan._id === this.best()?._id,
                isCurrent: this._isCurrent(plan),
            };
        })
    );

    readonly costWithoutPlan = computed(
        () => costWithoutPlan(this.checks()) * (this.interval() === 'year' ? 12 : 1)
    );

    /**
     * Compares what the account uses with the plans billed like its own, so the advice at the top
     * doesn't move with the slider or the monthly and yearly buttons.
     */
    readonly advice = computed(() => {
        const use = this.use();
        const current = this.subscription()?.subscriptionPlan ?? null;
        if (!use) return null;

        const plans = normalizePlanList(
            this.allPlans(),
            current?.interval === 'year' ? 'year' : 'month'
        );
        const best = cheapestPlan(plans, use.perMonth);
        if (!best) return null;

        const now = current ? monthlyCost(current, use.perMonth) : costWithoutPlan(use.perMonth);
        const then = monthlyCost(best, use.perMonth);

        return {
            best,
            now,
            then,
            saving: Math.floor(now - then),
            withoutPlan: costWithoutPlan(use.perMonth),
        };
    });

    readonly moment = computed<Moment>(() => {
        const subscription = this.subscription();
        const saves = (this.advice()?.saving ?? 0) >= 1;
        if (!subscription) return saves ? 'save' : 'none';
        if (!subscription.autoRenew) return 'ending';
        if (!this.advice()) return 'unknown';
        return saves ? 'save' : 'cheapest';
    });

    /** The plan as its owner knows it: price per period, and the credits of that price still there. */
    readonly pass = computed(() => {
        const subscription = this.subscription();
        if (!subscription) return null;

        const price = currentCharge(subscription);
        const credits = this.credits();
        const monthly = subscription.subscriptionPlan.interval !== 'year';
        // With extra credits bought the balance can be above the plan's: then there is no "of".
        const share =
            monthly && credits !== null && price > 0 && credits <= price ? credits / price : null;

        return {
            name: subscription.subscriptionPlan.name || subscription.name,
            price,
            monthly,
            credits,
            share,
            renews: subscription.autoRenew,
            date: subscription.endDate,
        };
    });

    readonly priced = computed(() => this.features().filter(hasListPrice));
    readonly found = computed(() => {
        const query = this.query().trim();
        this.lang();

        return query
            ? searchFeatures(this.priced(), query, (feature) => this.nameOf(feature))
            : featuresOfGroup(this.priced(), this.group(), this.usedCodes());
    });
    readonly rows = computed(() => this.found().slice(0, this.shownRows()));
    readonly moreRows = computed(() =>
        Math.min(MORE_ROWS, this.found().length - this.rows().length)
    );
    readonly hasUsed = computed(() => {
        const codes = new Set(this.priced().map((feature) => feature.code));
        return this.usedCodes().some((code) => codes.has(code));
    });

    /** On a phone the price list has two columns: what you pay now and the cheapest plan. */
    readonly phonePair = computed(() => {
        const columns = this.columns();
        const best = columns.find((column) => column.isBest);
        const other = columns.find((column) => column.isCurrent && !column.isBest);

        return [other?.plan._id, best?.plan._id];
    });

    constructor() {
        effect(() => {
            const focus = this.focus();
            untracked(() => this.group.set(groupFromFocus(focus)));
        });
    }

    onDrag(event: Event): void {
        this.checksChange.emit(
            stepToVolume(this.spans(), Number((event.target as HTMLInputElement).value))
        );
    }

    /** The parts of the slider aren't to scale, so the keys count checks and not steps. */
    onSliderKey(event: KeyboardEvent): void {
        const now = this.checks();
        const unit = now < 1000 ? 10 : now < 10000 ? 50 : 100;
        const moves: Record<string, number> = {
            ArrowRight: now + unit,
            ArrowUp: now + unit,
            ArrowLeft: now - unit,
            ArrowDown: now - unit,
            PageUp: now + unit * 10,
            PageDown: now - unit * 10,
            Home: 0,
            End: this.maxChecks(),
        };
        if (!(event.key in moves)) return;

        event.preventDefault();
        this.checksChange.emit(Math.max(0, Math.min(this.maxChecks(), moves[event.key])));
    }

    onType(event: Event): void {
        const field = event.target as HTMLInputElement;
        const digits = field.value.replace(/\D/g, '');
        const checks = digits ? Math.min(this.maxChecks(), Number(digits)) : this.checks();
        if (digits) this.checksChange.emit(checks);
        // Written here too: the page doesn't change the field when the number stays the same.
        field.value = this.number(checks);
    }

    choose(plan: SubscriptionPlan): void {
        // Smart Starter stops at the checks it includes: the page shows that price, so that is what is bought.
        if (!coversVolume(plan, this.checks()))
            this.checksChange.emit(getPlanIncludedRequests(plan));
        this.choosePlan.emit(plan);
    }

    /** From the top of the page: the number is the account's use, not what the slider says. */
    chooseAdvised(plan: SubscriptionPlan): void {
        const use = this.use();
        if (use) this.checksChange.emit(use.perMonth);
        this.choosePlan.emit(plan);
    }

    search(event: Event): void {
        this.query.set((event.target as HTMLInputElement).value);
        this.shownRows.set(FIRST_ROWS);
    }

    openGroup(group: PriceGroup): void {
        this.query.set('');
        this.group.set(group);
        this.shownRows.set(FIRST_ROWS);
    }

    showMore(): void {
        this.shownRows.update((rows) => rows + MORE_ROWS);
    }

    nameOf(feature: AppFeature): string {
        const key = `appFeatures.${feature.code}.title`;
        const name = this._transloco.translate(key);
        return name && name !== key ? name : feature.name;
    }

    unit(feature: AppFeature, plan: SubscriptionPlan | null): string {
        return this.money(priceForPlan(feature, plan));
    }

    shortName(name: string): string {
        return name.replace(/^smart\s+/i, '');
    }

    number(value: number): string {
        return new Intl.NumberFormat(NUMBERS).format(value);
    }

    /** "$400", "$3.99", "$0.085": cents only when there are any, never rounded away. */
    money(value: number): string {
        const rounded =
            value >= 10 ? Math.round(value * 100) / 100 : Math.round(value * 10000) / 10000;
        const digits = value >= 1 && Number.isInteger(rounded) ? 0 : 2;

        return `$${new Intl.NumberFormat(NUMBERS, {
            minimumFractionDigits: digits,
            maximumFractionDigits: 4,
        }).format(rounded)}`;
    }

    whole(value: number): string {
        return `$${this.number(Math.round(value))}`;
    }

    day(date: string, month: 'short' | 'long'): string {
        const when = new Date(date);
        // A yearly plan's date can be so far away that the day alone reads as this year's.
        const far = when.getTime() - Date.now() > 300 * 24 * 3600 * 1000;

        return new Intl.DateTimeFormat(this.lang(), {
            day: 'numeric',
            month,
            ...(far ? { year: 'numeric' } : {}),
        }).format(when);
    }

    monthName(date: Date): string {
        return new Intl.DateTimeFormat(this.lang(), { month: 'long' }).format(date);
    }

    private _isCurrent(plan: SubscriptionPlan): boolean {
        const current = this.subscription()?.subscriptionPlan;
        return Boolean(current) && (plan._id === current?._id || plan.code === current?.code);
    }
}
