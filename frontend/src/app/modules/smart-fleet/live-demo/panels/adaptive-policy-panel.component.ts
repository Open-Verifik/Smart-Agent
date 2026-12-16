import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    inject,
} from '@angular/core';
import {
    LiveDemoI18nKey,
    LiveDemoStore,
    PolicyCadence,
    TrustTier,
} from '../core';

interface TierLadderChip {
    tier: TrustTier;
    labelKey: LiveDemoI18nKey;
}

@Component({
    selector: 'fleet-adaptive-policy-panel',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './adaptive-policy-panel.component.html',
    styleUrls: ['./adaptive-policy-panel.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdaptivePolicyPanelComponent {
    readonly store = inject(LiveDemoStore);

    readonly policy = this.store.policy;
    readonly scenario = this.store.activeScenario;
    readonly stats = this.store.driverStats;
    readonly tier = this.store.computedTierForDay;
    readonly decryptOutcome = this.store.decryptOutcome;
    readonly activeScanPhotoUrl = this.store.activeScanPhotoUrl;
    readonly isPaused = this.store.isPaused;
    readonly lang = this.store.lang;

    readonly tierLadder: readonly TierLadderChip[] = [
        { tier: 'daily', labelKey: 'tier.daily' },
        { tier: 'every-2-days', labelKey: 'tier.every-2-days' },
        { tier: 'weekly', labelKey: 'tier.weekly' },
        { tier: 'monthly', labelKey: 'tier.monthly' },
    ];

    readonly isBlocked = computed<boolean>(
        () =>
            this.decryptOutcome() === 'impostor-blocked' ||
            this.tier() === 'locked' ||
            this.store.manualImpostorActive()
    );

    readonly cleanStreakPct = computed<number>(() => {
        const val = this.policy().cleanStreakDays;
        return Math.min(100, Math.max(0, ((val - 3) / (14 - 3)) * 100));
    });

    readonly triggerLabels = computed<{
        plusDay: string;
        impostor: string;
        reset: string;
    }>(() =>
        this.lang() === 'es'
            ? {
                  plusDay: 'Simular +1 Día Limpio',
                  impostor: 'Simular Impostor',
                  reset: 'Reiniciar Ruta',
              }
            : {
                  plusDay: 'Simulate +1 Clean Day',
                  impostor: 'Simulate Impostor Attempt',
                  reset: 'Reset Journey',
              }
    );

    t(key: LiveDemoI18nKey): string {
        return this.store.translate(key);
    }

    onCadenceChange(event: Event): void {
        const select = event.target as HTMLSelectElement;
        this.store.updatePolicy({
            newDriverCadence: select.value as PolicyCadence,
        });
    }

    onCleanStreakChange(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.store.updatePolicy({
            cleanStreakDays: Number(input.value),
        });
    }

    onTwoDayThresholdChange(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.store.updatePolicy({
            twoDayThreshold: Number(input.value),
        });
    }

    onWeeklyThresholdChange(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.store.updatePolicy({
            weeklyThreshold: Number(input.value),
        });
    }

    onMonthlyThresholdChange(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.store.updatePolicy({
            monthlyThreshold: Number(input.value),
        });
    }

    toggleAutoEscalate(): void {
        this.store.updatePolicy({
            autoEscalateOnAnomaly: !this.policy().autoEscalateOnAnomaly,
        });
    }

    simulateCleanDay(): void {
        this.store.advanceDay();
    }

    simulateImpostor(): void {
        this.store.selectScanPreset('impostor');
    }

    resetJourney(): void {
        this.store.resetScenario();
    }
}
