import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    inject,
} from '@angular/core';
import {
    BlueprintStageId,
    LiveDemoI18nKey,
    LiveDemoStore,
    TrustTier,
} from '../core';

export type StageVisualStatus =
    | 'completed'
    | 'active'
    | 'scanning'
    | 'blocked'
    | 'standby';

export interface BlueprintStageMeta {
    id: BlueprintStageId;
    code: '01' | '02' | '03' | '04';
    slabLabel: string;
    shortTitle: string;
    subtitle: string;
    description: string;
    status: StageVisualStatus;
    statusLabel: string;
    metricLabel: string;
    metricValue: string;
    secondaryLabel: string;
    secondaryValue: string;
    buttonLeftPct: number;
    buttonTopPct: number;
}

export interface AdaptiveTierChip {
    tier: Exclude<TrustTier, 'locked'>;
    label: string;
    shortSvgLabel: string;
    isCurrent: boolean;
    isReached: boolean;
    svgX: number;
    svgY: number;
}

const TIER_ORDER: readonly Exclude<TrustTier, 'locked'>[] = [
    'daily',
    'every-2-days',
    'weekly',
    'monthly',
];

@Component({
    selector: 'fleet-blueprint-flow-2d',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './blueprint-flow-2d.component.html',
    styleUrls: ['./blueprint-flow-2d.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlueprintFlow2dComponent {
    readonly store = inject(LiveDemoStore);

    readonly activeStage = this.store.activeBlueprintStage;
    readonly isPaused = this.store.isPaused;
    readonly vertical = this.store.vertical;
    readonly lang = this.store.lang;
    readonly scenario = this.store.activeScenario;
    readonly stats = this.store.driverStats;
    readonly currentDay = this.store.currentDay;
    readonly currentTier = this.store.computedTierForDay;
    readonly decryptOutcome = this.store.decryptOutcome;

    readonly isScanning = computed(
        () => this.store.decryptOutcome() === 'scanning'
    );

    readonly isInterceptActive = computed(() => {
        if (
            this.store.decryptOutcome() === 'impostor-blocked' ||
            this.store.manualImpostorActive()
        ) {
            return true;
        }
        return (
            this.store.activeScenarioId() === 'impostor-blocked' &&
            this.store.decryptOutcome() !== 'verified' &&
            this.store.currentDayPoint().eventType === 'impostor-blocked'
        );
    });

    readonly isEmeraldFlowActive = computed(
        () => !this.isInterceptActive() && !this.isScanning()
    );

    readonly isLogistics = computed(() => this.store.vertical() === 'logistics');

    readonly zeroBiometricsBadge = computed(() =>
        this.lang() === 'es'
            ? '0 Biometrías Guardadas'
            : '0 Biometrics Stored'
    );

    readonly stage1DocSubtitle = computed(() => {
        const es = this.lang() === 'es';
        if (this.isLogistics()) {
            return es
                ? 'ID Mensajero + Tarjeta Vehículo'
                : 'Courier ID + Vehicle Card';
        }
        return es
            ? 'Cédula + Licencia + SOAT'
            : 'Cédula + License + SOAT';
    });

    readonly stages = computed<readonly BlueprintStageMeta[]>(() => {
        const es = this.lang() === 'es';
        const scenario = this.scenario();
        const stats = this.stats();
        const intercept = this.isInterceptActive();
        const scanning = this.isScanning();
        const isLog = this.isLogistics();
        const tier = this.currentTier();

        const tierLabel = this.tierDisplayLabel(tier);

        const stage3Status: StageVisualStatus = intercept
            ? 'blocked'
            : scanning
              ? 'scanning'
              : 'active';

        const stage4Status: StageVisualStatus = intercept
            ? 'standby'
            : tier === 'monthly' || tier === 'weekly' || tier === 'every-2-days'
              ? 'completed'
              : 'active';

        return [
            {
                id: 1,
                code: '01',
                slabLabel: this.t('stage.1.title'),
                shortTitle: es ? 'Registro y OCR' : 'Onboard & OCR',
                subtitle: this.stage1DocSubtitle(),
                description: isLog
                    ? es
                        ? 'SmartEnroll (AppRegistration · 1× KYC): escaneo único de ID de mensajero, licencia comercial C2 y tarjeta de propiedad + 1× verificación RUNT, generando el registro anclado que se enlaza con HumanAuthn.'
                        : 'SmartEnroll (AppRegistration · 1× KYC): one-time scan of Courier ID, commercial C2 license, and cargo vehicle card + 1× Official Transit Registry (RUNT) check, creating the anchored record linked into HumanAuthn.'
                    : es
                      ? 'SmartEnroll (AppRegistration · 1× KYC): cédula colombiana, licencia y SOAT escaneados una vez + 1× Registro Oficial (RUNT), emitiendo el AppRegistration verificado que se enlaza a HumanAuthn.'
                      : 'SmartEnroll (AppRegistration · 1× KYC): Colombian Cédula, license, and SOAT scanned once + 1× Official Transit Registry (RUNT) check, issuing the verified AppRegistration linked into HumanAuthn.',
                status: 'completed',
                statusLabel: 'SmartEnroll · 1× KYC',
                metricLabel: es ? 'Flujo SmartEnroll' : 'SmartEnroll Flow',
                metricValue: `AppRegistration · ${scenario.ocrDocument.ocrConfidencePct}% OCR`,
                secondaryLabel: es
                    ? 'Placa / Ancla 1× RUNT'
                    : 'Plate / 1× RUNT Anchor',
                secondaryValue: `${scenario.plate} · ${scenario.ocrDocument.cedulaNumber}`,
                buttonLeftPct: 17.85,
                buttonTopPct: 26.3,
            },
            {
                id: 2,
                code: '02',
                slabLabel: this.t('stage.2.title'),
                shortTitle: es ? 'Cifrado HumanID' : 'HumanID Encrypt',
                subtitle: this.zeroBiometricsBadge(),
                description: es
                    ? 'HumanAuthn (HumanID · /decrypt criptográfico real): enlaza el AppRegistration de SmartEnroll en un HumanID sellado en RAM con clave biométrica efímera — cada turno ejecuta /decrypt real con 0 biometrías guardadas.'
                    : 'HumanAuthn (HumanID · real cryptographic /decrypt): links the SmartEnroll AppRegistration into a zero-storage HumanID sealed in RAM with an ephemeral biometric key — shift starts run real cryptographic /decrypt with 0 biometrics stored.',
                status: 'completed',
                statusLabel: es
                    ? 'HumanAuthn · 0 Biometrías'
                    : 'HumanAuthn · 0 Biometrics',
                metricLabel: es ? 'Motor HumanAuthn' : 'HumanAuthn Engine',
                metricValue: es
                    ? 'HumanID · /decrypt Real'
                    : 'HumanID · Real /decrypt',
                secondaryLabel: es
                    ? 'Enlace SmartEnroll → HumanID'
                    : 'SmartEnroll → HumanID Link',
                secondaryValue: scenario.credential.credentialId,
                buttonLeftPct: 33.16,
                buttonTopPct: 42.88,
            },
            {
                id: 3,
                code: '03',
                slabLabel: this.t('stage.3.title'),
                shortTitle: es ? 'Vigilancia Diaria' : 'High-Watch Daily',
                subtitle: intercept
                    ? this.t('stage.impostorDetected')
                    : isLog
                      ? es
                          ? 'Compuerta HumanID de Bodega'
                          : 'Warehouse HumanID Gate'
                      : es
                        ? 'Descifrado al Inicio de Turno'
                        : 'Shift-Start Decryption',
                description: intercept
                    ? es
                        ? 'Intento de suplantación interceptado en dispositivo no reconocido: la entropía facial no reconstruye la clave efímera y el turno se bloquea automáticamente.'
                        : 'Impostor attempt intercepted on a swapped device: live facial entropy fails ephemeral key reconstruction and locks dispatch automatically.'
                    : this.t('stage.3.desc'),
                status: stage3Status,
                statusLabel: intercept
                    ? this.t('driver.status.locked')
                    : scanning
                      ? this.t('driver.phone.scanning')
                      : this.t('driver.status.verified'),
                metricLabel: intercept
                    ? es
                        ? 'Clave Efímera'
                        : 'Ephemeral Key'
                    : this.t('kpi.liveness'),
                metricValue: intercept
                    ? es
                        ? 'Falló Reconstrucción'
                        : 'Reconstruction Failed'
                    : `${stats.livenessPct}% · ${stats.decryptSeconds}s`,
                secondaryLabel: es ? 'Punto de Control' : 'Checkpoint',
                secondaryValue: es
                    ? scenario.verificationGateEs
                    : scenario.verificationGateEn,
                buttonLeftPct: 48.47,
                buttonTopPct: 59.46,
            },
            {
                id: 4,
                code: '04',
                slabLabel: this.t('stage.4.title'),
                shortTitle: es ? 'Confianza Adaptativa' : 'Adaptive Trust',
                subtitle: intercept
                    ? es
                        ? 'En espera hasta recuperación del titular'
                        : 'Paused until verified owner recovery'
                    : `${es ? 'Nivel actual' : 'Current Tier'}: ${tierLabel}`,
                description: this.t('stage.4.desc'),
                status: stage4Status,
                statusLabel: intercept
                    ? es
                        ? 'Flujo Detenido'
                        : 'Flow Halted'
                    : `${tierLabel} · ${stats.trustScore}/100`,
                metricLabel: es ? 'Racha Limpia' : 'Clean Streak',
                metricValue: `${stats.cleanStreakDays} ${this.t('policy.daysUnit')}`,
                secondaryLabel: es ? 'Ahorro KYC' : 'KYC Cost Saved',
                secondaryValue: `-${stats.kycCostReductionPct}% (${stats.checksThisMonth}×/${es ? 'mes' : 'mo'})`,
                buttonLeftPct: 63.78,
                buttonTopPct: 76.04,
            },
        ];
    });

    readonly activeStageMeta = computed<BlueprintStageMeta>(() => {
        const current = this.activeStage();
        return (
            this.stages().find((stage) => stage.id === current) ??
            this.stages()[0]
        );
    });

    readonly tierChips = computed<readonly AdaptiveTierChip[]>(() => {
        const tier = this.currentTier();
        const intercept = this.isInterceptActive();
        const activeIdx =
            intercept || tier === 'locked'
                ? -1
                : TIER_ORDER.indexOf(tier as Exclude<TrustTier, 'locked'>);

        const coords: readonly { x: number; y: number }[] = [
            { x: 586, y: 466 },
            { x: 622, y: 445 },
            { x: 658, y: 424 },
            { x: 694, y: 403 },
        ];

        return TIER_ORDER.map((item, idx) => {
            const label = this.tierDisplayLabel(item);
            return {
                tier: item,
                label,
                shortSvgLabel: label,
                isCurrent: idx === activeIdx,
                isReached: activeIdx >= idx,
                svgX: coords[idx].x,
                svgY: coords[idx].y,
            };
        });
    });

    readonly verifiedCalloutSubtitle = computed(() => {
        const scenario = this.scenario();
        const stats = this.stats();
        return `${scenario.driverName} · ${scenario.plate} · ${stats.decryptSeconds}s`;
    });

    readonly currentTierLabel = computed(() =>
        this.tierDisplayLabel(this.currentTier())
    );

    readonly stageHeadingText = computed(() => {
        const es = this.lang() === 'es';
        if (this.isLogistics()) {
            return es
                ? 'Plano de Prevención de Fraude y Compuerta Logística'
                : 'Logistics Gate & Driver Fraud-Prevention Blueprint';
        }
        return es
            ? 'Plano de Prevención de Fraude y Confianza Adaptativa'
            : 'Driver Fraud-Prevention & Adaptive Trust Blueprint';
    });

    t(key: LiveDemoI18nKey): string {
        return this.store.translate(key);
    }

    selectStage(stage: BlueprintStageId): void {
        this.store.setBlueprintStage(stage);
    }

    selectTierPreview(tier: Exclude<TrustTier, 'locked'>): void {
        const points = this.store.timelinePoints();
        const match = points.find(
            (point) =>
                point.tier === tier && point.eventType !== 'impostor-blocked'
        );
        if (match) {
            this.store.setDay(match.day);
        } else {
            const fallbackDay: Record<Exclude<TrustTier, 'locked'>, number> = {
                daily: 2,
                'every-2-days': 10,
                weekly: 24,
                monthly: 48,
            };
            this.store.setDay(fallbackDay[tier]);
        }
        this.store.setBlueprintStage(4);
    }

    openCryptoInspector(): void {
        this.store.setCryptoDialogOpen(true);
    }

    simulateDecrypt(mode: 'real' | 'impostor'): void {
        this.store.triggerDecrypt(mode);
    }

    private tierDisplayLabel(tier: TrustTier): string {
        switch (tier) {
            case 'daily':
                return this.t('tier.daily');
            case 'every-2-days':
                return this.t('tier.every-2-days');
            case 'weekly':
                return this.t('tier.weekly');
            case 'monthly':
                return this.t('tier.monthly');
            case 'locked':
                return this.t('tier.locked');
        }
    }
}
