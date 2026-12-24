import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    EventEmitter,
    Input,
    Output,
    computed,
    inject,
    signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import type { UnifiedPlanTier } from 'app/modules/smart-enroll/projects/unified-billing.util';
import {
    DEFAULT_SMART_ACCESS_MONTHLY_FEES,
    MAX_HUMANID_DISCOUNT_PERCENT,
    SMART_ACCESS_CHECKS_PRESETS,
    SMART_ACCESS_FREE_PEOPLE_PER_MONTH,
    SMART_ACCESS_PEOPLE_PRESETS,
    SMART_ACCESS_PLAN_TIERS,
    SMART_ACCESS_PRICING,
    SMART_ACCESS_SCENARIO_CHECKS,
    estimateSmartAccessTotal,
    humanIdBreakEvenChecks,
    peopleToSliderPosition,
    resolveBestTierForSmartAccess,
    sliderPositionToPeople,
    type SmartAccessTierPricing,
} from './smart-access-pricing.util';

interface PlanDiscountRow extends SmartAccessTierPricing {
    /** Plan brand name. Not translated; pay-as-you-go uses a translation key instead. */
    name: string | null;
    monthlyFee: number | null;
}

interface ScenarioRow {
    checks: number;
    activeUserTotal: number;
    perCheckTotal: number;
    cheaper: 'active_user' | 'per_check' | 'equal';
}

interface PeopleSliderTick {
    value: number;
    label: string;
    position: number;
    isLast: boolean;
}

const PLAN_NAMES: Record<UnifiedPlanTier, string | null> = {
    payg: null,
    basic: 'SmartBasic',
    plus: 'SmartPlus',
    business: 'SmartBusiness',
    enterprise: 'SmartEnterprise',
};

const TICK_VALUES = [500, 1_000, 5_000, 10_000, 50_000, 100_000] as const;

const toCents = (value: number): number => Math.round(value * 100) / 100;

/**
 * SmartAccess promotion: free monthly allowance, interactive Active User vs Per-Check
 * calculator (with credit-aware auto-tier switching, extra-MAU waiver above the free allowance),
 * billing explainer, scenario table, and per-plan discount table. All unit rates come from
 * `smart-access-pricing.util.ts`.
 */
@Component({
    selector: 'smart-access-promo',
    standalone: true,
    imports: [CommonModule, RouterModule, MatIconModule, TranslocoPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrls: ['./smart-access-promo.component.scss'],
    templateUrl: './smart-access-promo.component.html',
})
export class SmartAccessPromoComponent {
    private readonly _transloco = inject(TranslocoService, { optional: true });

    /** Shows the per-plan discount table, tier strip, and explainer. Off on the home page, where the card stays short and PAYG. */
    @Input()
    set showPlans(value: boolean) {
        this._showPlans.set(Boolean(value));
    }
    get showPlans(): boolean {
        return this._showPlans();
    }
    /** Shows the "Compare plans" link. Off on the plans page itself. */
    @Input() showPlansLink = true;
    /** When true, "Compare plans" stays on the current page and emits `comparePlans` instead of routing to `/subscription-plans`. */
    @Input() inPageCompare = false;
    /** Optional href for "Compare plans" when navigating away (defaults to `/subscription-plans`). */
    @Input() plansHref = '/subscription-plans';
    /** When true, clicking "Set up SmartAccess" emits `setupRequested` instead of routing straight to an auth-gated page. */
    @Input() interceptSetupClick = false;
    /** Optional live monthly plan fees supplied by `/pricing` so numbers always stay synced with the DB. */
    @Input()
    set planMonthlyFees(value: Partial<Record<UnifiedPlanTier, number>> | null | undefined) {
        this._planMonthlyFees.set(value ?? null);
    }
    @Input() dismissible = false;

    @Output() dismissed = new EventEmitter<void>();
    @Output() comparePlans = new EventEmitter<void>();
    @Output() viewFullRates = new EventEmitter<'access' | 'human'>();
    @Output() setupRequested = new EventEmitter<void>();

    readonly freePeople = SMART_ACCESS_FREE_PEOPLE_PER_MONTH;
    readonly tiers = SMART_ACCESS_PLAN_TIERS;
    readonly paygPricing = SMART_ACCESS_PRICING.payg;
    readonly peoplePresets = SMART_ACCESS_PEOPLE_PRESETS;
    readonly checksPresets = SMART_ACCESS_CHECKS_PRESETS;
    readonly maxDiscount = MAX_HUMANID_DISCOUNT_PERCENT;
    readonly breakEvenChecks = humanIdBreakEvenChecks('payg');
    /** First check count at which paying per active user is strictly cheaper at <= 50k people. */
    readonly cheaperFromCheck = Math.floor(this.breakEvenChecks) + 1;
    readonly peopleMin = 100;
    readonly peopleMax = 100_000;
    readonly checksMin = 1;
    readonly checksMax = 30;

    readonly peopleSliderTicks: readonly PeopleSliderTick[] = TICK_VALUES.map((value) => ({
        value,
        label: value >= 1_000 ? `${value / 1_000}k` : `${value}`,
        position: peopleToSliderPosition(value),
        isLast: value === this.peopleMax,
    }));

    private readonly _showPlans = signal(true);
    private readonly _planMonthlyFees = signal<Partial<Record<UnifiedPlanTier, number>> | null>(null);
    private readonly _manualTier = signal<UnifiedPlanTier | null>(null);

    readonly autoTier = computed(() => this._manualTier() === null);
    readonly peopleCount = signal<number>(1_000);
    readonly checksPerPerson = signal<number>(8);
    readonly tierAnnouncement = signal<string>('');
    readonly tierPulsePhase = signal<0 | 1 | 2>(0);

    readonly effectiveMonthlyFees = computed<Record<UnifiedPlanTier, number>>(() => {
        const overrides = this._planMonthlyFees();
        return {
            payg: overrides?.payg ?? DEFAULT_SMART_ACCESS_MONTHLY_FEES.payg,
            basic: overrides?.basic ?? DEFAULT_SMART_ACCESS_MONTHLY_FEES.basic,
            plus: overrides?.plus ?? DEFAULT_SMART_ACCESS_MONTHLY_FEES.plus,
            business: overrides?.business ?? DEFAULT_SMART_ACCESS_MONTHLY_FEES.business,
            enterprise: overrides?.enterprise ?? DEFAULT_SMART_ACCESS_MONTHLY_FEES.enterprise,
        };
    });

    readonly bestTierResult = computed(() =>
        resolveBestTierForSmartAccess(this.peopleCount(), this.checksPerPerson(), this.effectiveMonthlyFees())
    );

    readonly selectedTier = computed<UnifiedPlanTier>(() => {
        if (!this._showPlans()) return 'payg';
        return this._manualTier() ?? this.bestTierResult().tier;
    });

    readonly selectedPricing = computed<SmartAccessTierPricing>(
        () => SMART_ACCESS_PRICING[this.selectedTier()] ?? SMART_ACCESS_PRICING.payg
    );

    readonly selectedMonthlyFee = computed(() => this.effectiveMonthlyFees()[this.selectedTier()] ?? 0);

    readonly estimate = computed(() =>
        estimateSmartAccessTotal(this.peopleCount(), this.checksPerPerson(), this.selectedTier())
    );

    readonly selectedEffectiveTotal = computed(() => {
        const est = this.estimate();
        return toCents(Math.max(this.selectedMonthlyFee(), Math.min(est.activeUserTotal, est.perCheckTotal)));
    });

    readonly showUpgradeSuggestion = computed(
        () =>
            this._showPlans() &&
            !this.autoTier() &&
            this.bestTierResult().tier !== this.selectedTier() &&
            this.bestTierResult().effectiveTotal < this.selectedEffectiveTotal()
    );

    readonly upgradeSavingsVsSelected = computed(() =>
        toCents(Math.max(0, this.selectedEffectiveTotal() - this.bestTierResult().effectiveTotal))
    );

    readonly peopleSliderPosition = computed(() => peopleToSliderPosition(this.peopleCount()));
    readonly peopleProgress = this.peopleSliderPosition;

    readonly checksProgress = computed(() =>
        Math.max(0, Math.min(100, ((this.checksPerPerson() - this.checksMin) / (this.checksMax - this.checksMin)) * 100))
    );

    readonly exampleActiveUserShare = computed(() => {
        const est = this.estimate();
        const maxTotal = Math.max(est.activeUserTotal, est.perCheckTotal);
        return maxTotal > 0 ? Math.round((est.activeUserTotal / maxTotal) * 100) : 0;
    });

    readonly examplePerCheckShare = computed(() => {
        const est = this.estimate();
        const maxTotal = Math.max(est.activeUserTotal, est.perCheckTotal);
        return maxTotal > 0 ? Math.round((est.perCheckTotal / maxTotal) * 100) : 0;
    });

    readonly scenarios = computed<ScenarioRow[]>(() => {
        const people = this.peopleCount();
        const tier = this.selectedTier();
        return SMART_ACCESS_SCENARIO_CHECKS.map((checks) => {
            const est = estimateSmartAccessTotal(people, checks, tier);
            return {
                checks,
                activeUserTotal: est.activeUserTotal,
                perCheckTotal: est.perCheckTotal,
                cheaper: est.cheaper,
            };
        });
    });

    readonly rows = computed<PlanDiscountRow[]>(() => {
        const fees = this.effectiveMonthlyFees();
        return SMART_ACCESS_PLAN_TIERS.map((tier) => ({
            ...SMART_ACCESS_PRICING[tier],
            name: PLAN_NAMES[tier],
            monthlyFee: fees[tier] ?? null,
        }));
    });

    tierLabel(tier: UnifiedPlanTier): string | null {
        return PLAN_NAMES[tier];
    }

    bestTierLabel(): string {
        return this.resolvedTierName(this.bestTierResult().tier);
    }

    selectTier(tier: UnifiedPlanTier, event?: Event): void {
        const changed = tier !== this.selectedTier();
        this._manualTier.set(tier);
        if (changed) {
            this.triggerTierPulse();
        }
        this.tierAnnouncement.set('');
        if (event?.currentTarget instanceof HTMLElement) {
            event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
    }

    enableAutoTier(): void {
        const beforeTier = this.selectedTier();
        this._manualTier.set(null);
        const afterTier = this.selectedTier();
        if (afterTier !== beforeTier) {
            this.triggerTierPulse();
            this.announceAutoSwitch(afterTier);
        }
    }

    toggleAutoTier(): void {
        if (this.autoTier()) {
            this._manualTier.set(this.selectedTier());
            this.tierAnnouncement.set('');
        } else {
            this.enableAutoTier();
        }
    }

    setPeopleFromSlider(position: number | string): void {
        const parsed = Number(position);
        if (!Number.isFinite(parsed)) return;
        this.setPeople(sliderPositionToPeople(parsed));
    }

    setPeople(value: number | string): void {
        const parsed = Math.round(Number(value));
        if (!Number.isFinite(parsed)) return;
        this.applyVolumeChange(() => {
            this.peopleCount.set(Math.max(this.peopleMin, Math.min(this.peopleMax, parsed)));
        });
    }

    setChecks(value: number | string): void {
        const parsed = Math.round(Number(value));
        if (!Number.isFinite(parsed)) return;
        this.applyVolumeChange(() => {
            this.checksPerPerson.set(Math.max(this.checksMin, Math.min(this.checksMax, parsed)));
        });
    }

    onComparePlans(event: Event): void {
        if (!this.inPageCompare) return;
        event.preventDefault();
        this.comparePlans.emit();
    }

    onSetupClick(event: Event): void {
        if (!this.interceptSetupClick) return;
        event.preventDefault();
        this.setupRequested.emit();
    }

    onViewFullRates(tab: 'access' | 'human'): void {
        this.viewFullRates.emit(tab);
    }

    private applyVolumeChange(update: () => void): void {
        const shouldTrack = this._showPlans() && this.autoTier();
        const beforeTier = shouldTrack ? this.selectedTier() : null;
        update();
        if (shouldTrack && beforeTier !== null) {
            const afterTier = this.selectedTier();
            if (afterTier !== beforeTier) {
                this.triggerTierPulse();
                this.announceAutoSwitch(afterTier);
            }
        }
    }

    private triggerTierPulse(): void {
        this.tierPulsePhase.update((phase) => (phase === 1 ? 2 : 1));
    }

    private resolvedTierName(tier: UnifiedPlanTier): string {
        return PLAN_NAMES[tier] ?? this._transloco?.translate('smartAccessPromo.plans.payg') ?? 'Pay-as-you-go';
    }

    private announceAutoSwitch(tier: UnifiedPlanTier): void {
        const plan = this.resolvedTierName(tier);
        const msg = this._transloco?.translate('smartAccessPromo.calculator.autoSwitched', { plan });
        this.tierAnnouncement.set(msg && msg !== 'smartAccessPromo.calculator.autoSwitched' ? msg : plan);
    }
}
