import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    inject,
} from '@angular/core';
import { LiveDemoI18nKey, LiveDemoStore } from '../core';

interface MiniMilestoneNode {
    id: string;
    label: string;
    state: 'completed' | 'active' | 'pending' | 'blocked';
}

@Component({
    selector: 'fleet-cost-roi-panel',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './cost-roi-panel.component.html',
    styleUrls: ['./cost-roi-panel.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CostRoiPanelComponent {
    readonly store = inject(LiveDemoStore);

    readonly roiInputs = this.store.roiInputs;
    readonly roiMetrics = this.store.roiMetrics;
    readonly scenario = this.store.activeScenario;
    readonly tier = this.store.computedTierForDay;
    readonly decryptOutcome = this.store.decryptOutcome;
    readonly lang = this.store.lang;

    readonly isBlocked = computed<boolean>(
        () =>
            this.decryptOutcome() === 'impostor-blocked' ||
            this.tier() === 'locked' ||
            this.store.manualImpostorActive()
    );

    readonly verifikBarHeightPct = computed<number>(() => {
        const m = this.roiMetrics();
        if (m.legacyCostPerDriver <= 0) {
            return 14;
        }
        const ratio = (m.verifikCostPerDriver / m.legacyCostPerDriver) * 100;
        return Math.min(96, Math.max(14, Math.round(ratio)));
    });

    readonly fleetSliderPct = computed<number>(() => {
        const v = this.roiInputs().fleetSize;
        return Math.min(100, Math.max(0, ((v - 500) / (50000 - 500)) * 100));
    });

    readonly highWatchSliderPct = computed<number>(() => {
        const v = this.roiInputs().highWatchPct;
        return Math.min(100, Math.max(0, ((v - 2) / (60 - 2)) * 100));
    });

    readonly monthlySliderPct = computed<number>(() => {
        const v = this.roiInputs().monthlyTierPct;
        return Math.min(100, Math.max(0, ((v - 10) / (88 - 10)) * 100));
    });

    readonly formattedMonthlySavings = computed<string>(() => {
        const usd = this.roiMetrics().monthlySavingsUsd;
        if (usd >= 1000000) {
            return `$${(usd / 1000000).toFixed(2)}M`;
        }
        if (usd >= 1000) {
            return `$${(usd / 1000).toFixed(1)}K`;
        }
        return `$${usd.toLocaleString('en-US')}`;
    });

    readonly formattedAnnualSavings = computed<string>(() => {
        const usd = this.roiMetrics().annualSavingsUsd;
        if (usd >= 1000000) {
            return `$${(usd / 1000000).toFixed(2)}M`;
        }
        return `$${Math.round(usd / 1000)}K`;
    });

    readonly partnerShortRole = computed<string>(() => {
        const s = this.scenario();
        if (s.vertical === 'logistics') {
            return this.lang() === 'es' ? 'Van de Carga' : 'Cargo Van';
        }
        return this.lang() === 'es' ? s.partnerTypeEs : s.partnerTypeEn;
    });

    readonly miniBadge = computed<{
        tone: 'verified' | 'blocked';
        label: string;
    }>(() => {
        if (this.isBlocked()) {
            return {
                tone: 'blocked',
                label: this.t('driver.status.locked'),
            };
        }
        return {
            tone: 'verified',
            label:
                this.scenario().vertical === 'logistics'
                    ? this.t('stage.gateDecrypted')
                    : this.t('driver.status.verified'),
        };
    });

    readonly miniMilestones = computed<MiniMilestoneNode[]>(() => {
        const s = this.scenario();
        const blocked = this.isBlocked();
        const isEs = this.lang() === 'es';

        if (s.vertical === 'logistics' && s.logisticsMilestones?.length) {
            return s.logisticsMilestones.map((m, idx) => ({
                id: m.id,
                label: isEs ? m.labelEs : m.labelEn,
                state:
                    blocked && idx === 0
                        ? 'blocked'
                        : blocked && idx > 0
                          ? 'pending'
                          : m.status,
            }));
        }

        return [
            { id: 'ocr', label: this.t('driver.step.ocr'), state: 'completed' },
            { id: 'registry', label: this.t('driver.step.registry'), state: 'completed' },
            {
                id: 'humanid',
                label: this.t('driver.step.humanid'),
                state: blocked ? 'blocked' : 'completed',
            },
            {
                id: 'shift',
                label: this.t('driver.step.onShift'),
                state: blocked ? 'blocked' : 'active',
            },
        ];
    });

    t(key: LiveDemoI18nKey): string {
        return this.store.translate(key);
    }

    formatUsd(amount: number): string {
        return `$${amount.toFixed(2)}`;
    }

    onFleetSizeChange(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.store.updateRoi({ fleetSize: Number(input.value) });
    }

    onHighWatchChange(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.store.updateRoi({ highWatchPct: Number(input.value) });
    }

    onMonthlyTierChange(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.store.updateRoi({ monthlyTierPct: Number(input.value) });
    }

    openDriverInspector(): void {
        this.store.setRightTab('driver');
    }
}
