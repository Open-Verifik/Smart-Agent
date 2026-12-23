import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import type { UnifiedPlanTier } from 'app/modules/smart-enroll/projects/unified-billing.util';
import {
    MAX_HUMANID_DISCOUNT_PERCENT,
    SMART_ACCESS_FREE_PEOPLE_PER_MONTH,
    SMART_ACCESS_PLAN_TIERS,
    SMART_ACCESS_PRICING,
    SMART_ACCESS_WORKED_EXAMPLE,
    humanIdBreakEvenChecks,
    type SmartAccessTierPricing,
} from './smart-access-pricing.util';

interface PlanDiscountRow extends SmartAccessTierPricing {
    /** Plan brand name. Not translated; pay-as-you-go uses a translation key instead. */
    name: string | null;
}

const PLAN_NAMES: Record<UnifiedPlanTier, string | null> = {
    payg: null,
    basic: 'SmartBasic',
    plus: 'SmartPlus',
    business: 'SmartBusiness',
    enterprise: 'SmartEnterprise',
};

/**
 * SmartAccess promotion: 50,000 people a month free, the two ways to pay for HumanID sign-ins
 * with a worked example, and what each Smart plan takes off. All prices come from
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
    /** Shows the per-plan discount table. Off on the home page, where the card stays short. */
    @Input() showPlans = true;
    /** Shows the "Compare plans" link. Off on the plans page itself. */
    @Input() showPlansLink = true;
    @Input() dismissible = false;
    @Output() dismissed = new EventEmitter<void>();

    readonly freePeople = SMART_ACCESS_FREE_PEOPLE_PER_MONTH;
    readonly payg = SMART_ACCESS_PRICING.payg;
    readonly maxDiscount = MAX_HUMANID_DISCOUNT_PERCENT;
    readonly example = SMART_ACCESS_WORKED_EXAMPLE;
    readonly breakEvenChecks = humanIdBreakEvenChecks('payg');
    /** First check count at which paying per active user is the cheaper option. */
    readonly cheaperFromCheck = Math.floor(this.breakEvenChecks) + 1;
    /** Width of the "per active user" bar relative to the "per check" bar, in percent. */
    readonly exampleActiveUserShare =
        this.example.perCheck > 0 ? Math.round((this.example.activeUser / this.example.perCheck) * 100) : 0;

    readonly rows: PlanDiscountRow[] = SMART_ACCESS_PLAN_TIERS.map((tier) => ({
        ...SMART_ACCESS_PRICING[tier],
        name: PLAN_NAMES[tier],
    }));
}
