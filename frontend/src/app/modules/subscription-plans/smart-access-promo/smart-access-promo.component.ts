import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    EventEmitter,
    Input,
    Output,
    computed,
    signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import type { UnifiedPlanTier } from 'app/modules/smart-enroll/projects/unified-billing.util';
import {
    MAX_HUMANID_DISCOUNT_PERCENT,
    SMART_ACCESS_CHECKS_PRESETS,
    SMART_ACCESS_FREE_PEOPLE_PER_MONTH,
    SMART_ACCESS_PEOPLE_PRESETS,
    SMART_ACCESS_PLAN_TIERS,
    SMART_ACCESS_PRICING,
    SMART_ACCESS_SCENARIO_CHECKS,
    estimateSmartAccessTotal,
    humanIdBreakEvenChecks,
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

const PLAN_NAMES: Record<UnifiedPlanTier, string | null> = {
    payg: null,
    basic: 'SmartBasic',
    plus: 'SmartPlus',
    business: 'SmartBusiness',
    enterprise: 'SmartEnterprise',
};

const DEFAULT_MONTHLY_FEES: Record<UnifiedPlanTier, number> = {
    payg: 0,
    basic: 129,
    plus: 299,
    business: 649,
    enterprise: 1300,
};

/**
 * SmartAccess promotion: free monthly allowance, interactive Active User vs Per-Check
 * calculator (with extra-MAU waiver above the free allowance), billing explainer,
 * scenario table, and per-plan discount table. All unit rates come from `smart-access-pricing.util.ts`.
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
    /** Shows the per-plan discount table and explainer. Off on the home page, where the card stays short. */
    @Input() showPlans = true;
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

    private readonly _planMonthlyFees = signal<Partial<Record<UnifiedPlanTier, number>> | null>(null);

    readonly selectedTier = signal<UnifiedPlanTier>('payg');
    readonly peopleCount = signal<number>(1_000);
    readonly checksPerPerson = signal<number>(8);

    readonly selectedPricing = computed<SmartAccessTierPricing>(
        () => SMART_ACCESS_PRICING[this.selectedTier()] ?? SMART_ACCESS_PRICING.payg
    );

    readonly estimate = computed(() =>
        estimateSmartAccessTotal(this.peopleCount(), this.checksPerPerson(), this.selectedTier())
    );

    readonly peopleProgress = computed(() =>
        Math.max(0, Math.min(100, ((this.peopleCount() - this.peopleMin) / (this.peopleMax - this.peopleMin)) * 100))
    );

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
        const overrides = this._planMonthlyFees();
        return SMART_ACCESS_PLAN_TIERS.map((tier) => ({
            ...SMART_ACCESS_PRICING[tier],
            name: PLAN_NAMES[tier],
            monthlyFee: overrides?.[tier] ?? DEFAULT_MONTHLY_FEES[tier] ?? null,
        }));
    });

    tierLabel(tier: UnifiedPlanTier): string | null {
        return PLAN_NAMES[tier];
    }

    selectTier(tier: UnifiedPlanTier, event?: Event): void {
        this.selectedTier.set(tier);
        if (event?.currentTarget instanceof HTMLElement) {
            event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
    }

    setPeople(value: number | string): void {
        const parsed = Math.round(Number(value));
        if (!Number.isFinite(parsed)) return;
        this.peopleCount.set(Math.max(this.peopleMin, Math.min(this.peopleMax, parsed)));
    }

    setChecks(value: number | string): void {
        const parsed = Math.round(Number(value));
        if (!Number.isFinite(parsed)) return;
        this.checksPerPerson.set(Math.max(this.checksMin, Math.min(this.checksMax, parsed)));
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
}
