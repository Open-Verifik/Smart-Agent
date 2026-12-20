import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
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

    activeTab: UnifiedPricingTab = 'smartcheck';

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
    }

    get activeRows(): UnifiedPricingRow[] {
        return UNIFIED_PRICING_TABLES[this.activeTab] || [];
    }

    setTab(tab: UnifiedPricingTab): void {
        this.activeTab = tab;
    }

    isFreeValue(val: string): boolean {
        return val === '$0.00' || val === 'Included';
    }
}
