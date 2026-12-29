import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import type { AppFeature, SubscriptionPlan } from '../subscription-plan.types';
import { withLivePrices } from './live-pricing.util';
import {
    UNIFIED_PRICING_TABLES,
    UnifiedPricingRow,
    UnifiedPricingTab,
    normalizeUnifiedPricingTab,
} from './unified-pricing-matrix.data';

@Component({
    selector: 'app-unified-pricing-matrix',
    standalone: true,
    imports: [CommonModule, MatIconModule, RouterModule],
    templateUrl: './unified-pricing-matrix.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnifiedPricingMatrixComponent implements OnChanges {
    @Input() focus: string | null = null;
    /** Hides auth-gated settings links when embedded on the public `/pricing` page. */
    @Input() isPublic = false;
    /** Public products and plans of the database; the table shows their prices once they are here. */
    @Input() features: AppFeature[] | null = null;
    @Input() plans: SubscriptionPlan[] | null = null;
    @Output() tabChange = new EventEmitter<UnifiedPricingTab>();

    activeTab: UnifiedPricingTab = 'smartcheck';
    activeRows: UnifiedPricingRow[] = UNIFIED_PRICING_TABLES['smartcheck'];

    readonly tabs: Array<{ id: UnifiedPricingTab; label: string }> = [
        { id: 'smartcheck', label: 'SmartCheck' },
        { id: 'smartfleet', label: 'SmartFleet' },
        { id: 'human', label: 'HumanID & Liveness' },
        { id: 'liveness', label: 'OCR & Doc Liveness' },
        { id: 'enroll', label: 'SmartEnroll' },
        { id: 'access', label: 'SmartAccess' },
    ];

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['focus'] && this.focus) {
            this.activeTab = normalizeUnifiedPricingTab(this.focus);
        }
        this._refreshRows();
    }

    private _refreshRows(): void {
        this.activeRows = withLivePrices(
            UNIFIED_PRICING_TABLES[this.activeTab] || [],
            this.features,
            this.plans
        );
    }

    setTab(tab: UnifiedPricingTab, event?: Event): void {
        this.activeTab = tab;
        this._refreshRows();
        this.tabChange.emit(tab);
        if (event?.currentTarget instanceof HTMLElement) {
            event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
    }

    isFreeValue(val: string): boolean {
        return val === '$0.00' || val === 'Included';
    }
}
