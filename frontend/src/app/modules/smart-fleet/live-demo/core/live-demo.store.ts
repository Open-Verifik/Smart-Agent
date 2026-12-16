import { computed, inject, Injectable, OnDestroy, signal } from '@angular/core';
import { LiveDemoApiService } from './live-demo-api.service';
import { LiveDemoI18nKey, t } from './live-demo.i18n';
import {
    AdaptivePolicyConfig,
    BlueprintStageId,
    DecryptOutcome,
    DemoLang,
    DemoVertical,
    DemoViewMode,
    DriverRuntimeStats,
    DriverScenarioProfile,
    FlowComparisonMode,
    LiveDemoAlert,
    LiveDemoBootstrapResponse,
    LiveDemoDecryptResult,
    LiveDemoPreviewResult,
    LiveDemoScenarioCryptoSummary,
    LiveScanMode,
    PhoneStep,
    PolicyCadence,
    RightPanelTab,
    RoiInputs,
    RoiMetrics,
    ScenarioId,
    SeededWorkspaceSummary,
    SessionHumanIdState,
    TimelineDayPoint,
    TimelineEventType,
    TrustTier,
} from './live-demo.models';
import {
    LIVE_DEMO_SCENARIOS,
    LIVE_DEMO_SCENARIOS_BY_ID,
} from './live-demo.scenarios';

const LEGACY_COST_PER_DRIVER = 4.8;
const DAILY_TIER_UNIT_COST = 2.4;
const MID_TIER_UNIT_COST = 0.8;
const MONTHLY_TIER_UNIT_COST = 0.17;

const CADENCE_RANK: Record<PolicyCadence, number> = {
    'every-shift': 0,
    daily: 0,
    'every-2-days': 1,
    weekly: 2,
};

const TIER_RANK: Record<TrustTier, number> = {
    locked: -1,
    daily: 0,
    'every-2-days': 1,
    weekly: 2,
    monthly: 3,
};

const CHECKS_PER_MONTH_BY_TIER: Record<TrustTier, number> = {
    locked: 30,
    daily: 26,
    'every-2-days': 13,
    weekly: 4,
    monthly: 1,
};

function clamp(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
}

function roundTo(value: number, decimals: number): number {
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
}

function extractErrorMessage(err: unknown, fallback: string): string {
    if (!err || typeof err !== 'object') {
        return fallback;
    }
    const maybeHttp = err as {
        error?: { message?: string; errorMessage?: string; validationError?: string };
        message?: string;
    };
    return (
        maybeHttp.error?.message ||
        maybeHttp.error?.errorMessage ||
        maybeHttp.error?.validationError ||
        maybeHttp.message ||
        fallback
    );
}

function computeTierFromScoreAndStreak(
    score: number,
    cleanStreak: number,
    policy: AdaptivePolicyConfig
): TrustTier {
    const baseRank = CADENCE_RANK[policy.newDriverCadence];
    const step1Days = Math.max(1, policy.cleanStreakDays);
    const step2Days = Math.max(step1Days + 4, policy.cleanStreakDays * 3 - 1);
    const step3Days = Math.max(step2Days + 8, policy.cleanStreakDays * 6 + 2);

    let rank = baseRank;

    if (
        rank < 1 &&
        cleanStreak >= step1Days &&
        score >= policy.twoDayThreshold
    ) {
        rank = 1;
    }
    if (
        rank < 2 &&
        cleanStreak >= step2Days &&
        score >= policy.weeklyThreshold
    ) {
        rank = 2;
    }
    if (
        rank < 3 &&
        cleanStreak >= step3Days &&
        score >= policy.monthlyThreshold
    ) {
        rank = 3;
    }

    if (rank >= 3) {
        return 'monthly';
    }
    if (rank === 2) {
        return 'weekly';
    }
    if (rank === 1) {
        return 'every-2-days';
    }
    return 'daily';
}

function isCheckDayForTier(day: number, tier: TrustTier): boolean {
    if (tier === 'locked' || tier === 'daily') {
        return true;
    }
    if (tier === 'every-2-days') {
        return day % 2 === 0;
    }
    if (tier === 'weekly') {
        return day % 7 === 0;
    }
    return day === 45 || day === 60 || day % 30 === 0;
}

function generateTimelineForScenario(
    scenario: DriverScenarioProfile,
    policy: AdaptivePolicyConfig
): TimelineDayPoint[] {
    const points: TimelineDayPoint[] = [];
    const impostorDay = scenario.impostorDay;

    let cleanStreak = 0;
    let prevTier: TrustTier =
        policy.newDriverCadence === 'every-shift'
            ? 'daily'
            : policy.newDriverCadence;

    for (let day = 1; day <= 60; day++) {
        let trustScore: number;
        let tier: TrustTier;
        let eventType: TimelineEventType = 'clean';
        let noteEn: string;
        let noteEs: string;

        if (impostorDay !== null && day === impostorDay) {
            cleanStreak = 0;
            trustScore = policy.autoEscalateOnAnomaly ? 18 : 34;
            tier = policy.autoEscalateOnAnomaly ? 'locked' : 'daily';
            eventType = 'impostor-blocked';
            noteEn =
                'Impostor detected on swapped device · Ephemeral key reconstruction failed · Shift locked automatically.';
            noteEs =
                'Impostor detectado en dispositivo distinto · Falló clave efímera · Turno bloqueado automáticamente.';
            points.push({
                day,
                tier,
                trustScore,
                eventType,
                checkPerformed: true,
                noteEn,
                noteEs,
            });
            prevTier = tier;
            continue;
        }

        if (impostorDay !== null && day > impostorDay) {
            const daysSinceIncident = day - impostorDay;
            if (daysSinceIncident === 1) {
                cleanStreak = 1;
                trustScore = policy.autoEscalateOnAnomaly ? 46 : 52;
                tier = 'daily';
                eventType = 'recovered';
                noteEn =
                    'Verified owner completed live HumanID recovery scan · Returned to Daily High-Watch cadence.';
                noteEs =
                    'Conductor titular completó recuperación HumanID en vivo · Reiniciado en vigilancia diaria.';
                points.push({
                    day,
                    tier,
                    trustScore,
                    eventType,
                    checkPerformed: true,
                    noteEn,
                    noteEs,
                });
                prevTier = tier;
                continue;
            }

            cleanStreak = daysSinceIncident;
            const recoveryBase = policy.autoEscalateOnAnomaly ? 46 : 52;
            const span = scenario.trustCurveCeiling - recoveryBase;
            trustScore = Math.round(
                recoveryBase +
                    span *
                        (1 -
                            Math.exp(
                                -(daysSinceIncident - 1) /
                                    scenario.trustCurveTau
                            ))
            );
            tier = computeTierFromScoreAndStreak(
                trustScore,
                cleanStreak,
                policy
            );
        } else {
            cleanStreak = day - 1;
            const span = scenario.trustCurveCeiling - scenario.initialTrustScore;
            trustScore = Math.round(
                scenario.initialTrustScore +
                    span * (1 - Math.exp(-(day - 1) / scenario.trustCurveTau))
            );
            tier = computeTierFromScoreAndStreak(
                trustScore,
                cleanStreak,
                policy
            );
        }

        const checkPerformed = day === 1 || isCheckDayForTier(day, tier);

        if (day === 1) {
            eventType = 'check';
            noteEn =
                'Onboarded with OCR + 1× Official Transit Registry (RUNT) · HumanID encrypted with 0 biometrics stored.';
            noteEs =
                'Registro con OCR + 1× Registro Oficial (RUNT) · HumanID cifrado con 0 biometrías guardadas.';
        } else if (
            TIER_RANK[tier] > TIER_RANK[prevTier] &&
            prevTier !== 'locked'
        ) {
            eventType = 'step-down';
            noteEn = `Clean streak unlocked ${tier.replace(/-/g, ' ')} cadence (Trust Score ${trustScore}).`;
            noteEs = `Racha limpia desbloqueó nivel ${tier.replace(/-/g, ' ')} (Puntaje ${trustScore}).`;
        } else if (checkPerformed) {
            eventType = 'check';
            noteEn =
                'Shift-start HumanID decrypted in RAM · Ephemeral key matched.';
            noteEs =
                'HumanID descifrado en RAM al iniciar turno · Clave efímera válida.';
        } else {
            eventType = 'clean';
            noteEn =
                'Trusted shift started without friction · Adaptive policy skipped redundant check.';
            noteEs =
                'Turno confiable sin fricción · La política adaptativa omitió verificación redundante.';
        }

        points.push({
            day,
            tier,
            trustScore,
            eventType,
            checkPerformed,
            noteEn,
            noteEs,
        });
        prevTier = tier;
    }

    return points;
}

@Injectable({ providedIn: 'root' })
export class LiveDemoStore implements OnDestroy {
    private readonly api = inject(LiveDemoApiService);
    private decryptRequestSeq = 0;
    private previewRequestSeq = 0;
    private bootstrapInFlight: Promise<void> | null = null;

    readonly scenarios = LIVE_DEMO_SCENARIOS;

    // Primary UI state signals
    readonly vertical = signal<DemoVertical>('ridesharing');
    readonly viewMode = signal<DemoViewMode>('3d');
    readonly lang = signal<DemoLang>('en');
    readonly activeScenarioId = signal<ScenarioId>('happy-path');
    readonly rightTab = signal<RightPanelTab>('driver');
    readonly activeBlueprintStage = signal<BlueprintStageId>(4);
    readonly currentDay = signal<number>(45);
    readonly isPaused = signal<boolean>(false);
    readonly phoneStep = signal<PhoneStep>('decrypt');
    readonly decryptOutcome = signal<DecryptOutcome>('verified');
    readonly cryptoDialogOpen = signal<boolean>(false);
    readonly searchQuery = signal<string>('');
    readonly flowComparisonMode = signal<FlowComparisonMode>('linked');

    // Live impostor intercept state (driven by real cryptographic decrypt failures or scenario day 5)
    readonly manualImpostorActive = signal<boolean>(false);

    // Real-selfie biometric test state
    readonly liveScanMode = signal<LiveScanMode>('enrolled');
    readonly customScanPhotoUrl = signal<string | null>(null);
    readonly customScanMatchesOwner = signal<boolean>(true);

    // Real Verifik HumanID backend crypto engine signals
    readonly cryptoEngineReady = signal<boolean>(false);
    readonly cryptoEngineLoading = signal<boolean>(false);
    readonly cryptoEngineError = signal<string | null>(null);
    readonly bootstrapData = signal<LiveDemoBootstrapResponse | null>(null);
    readonly lastDecryptResult = signal<LiveDemoDecryptResult | null>(null);
    readonly lastPreviewResult = signal<LiveDemoPreviewResult | null>(null);
    readonly previewLoading = signal<boolean>(false);
    readonly seedingProjects = signal<boolean>(false);
    readonly seedError = signal<string | null>(null);
    readonly seededWorkspace = signal<SeededWorkspaceSummary | null>(null);
    readonly isAuthenticated = signal<boolean>(this.api.hasAuthToken());
    readonly sessionHumanId = signal<SessionHumanIdState | null>(null);
    readonly enrollingSession = signal<boolean>(false);

    // Adaptive validation policy signal
    readonly policy = signal<AdaptivePolicyConfig>({
        cleanStreakDays: 7,
        twoDayThreshold: 65,
        weeklyThreshold: 80,
        monthlyThreshold: 92,
        autoEscalateOnAnomaly: true,
        newDriverCadence: 'daily',
    });

    // Cost & ROI inputs signal
    readonly roiInputs = signal<RoiInputs>({
        fleetSize: 12500,
        highWatchPct: 14,
        monthlyTierPct: 64,
    });

    // Computed active scenario profile
    readonly activeScenario = computed<DriverScenarioProfile>(() => {
        return LIVE_DEMO_SCENARIOS_BY_ID[this.activeScenarioId()];
    });

    // Computed real crypto metadata for active scenario from bootstrap
    readonly activeScenarioCrypto =
        computed<LiveDemoScenarioCryptoSummary | null>(() => {
            return (
                this.bootstrapData()?.scenarios?.[this.activeScenarioId()] ??
                null
            );
        });

    // Real photo currently loaded in the smartphone scanner
    readonly activeScanPhotoUrl = computed<string>(() => {
        const scenario = this.activeScenario();
        const mode = this.liveScanMode();
        if (mode === 'custom') {
            return this.customScanPhotoUrl() ?? scenario.avatarUrl;
        }
        if (mode === 'impostor') {
            return scenario.impostorAvatarUrl;
        }
        return this.sessionHumanId()?.photoDataUrl ?? scenario.avatarUrl;
    });

    // Filtered scenarios for left rail search
    readonly filteredScenarios = computed<readonly DriverScenarioProfile[]>(
        () => {
            const q = this.searchQuery().trim().toLowerCase();
            if (!q) {
                return this.scenarios;
            }
            return this.scenarios.filter((s) =>
                [
                    s.code,
                    s.driverName,
                    s.plate,
                    s.titleEn,
                    s.titleEs,
                    s.subtitleEn,
                    s.subtitleEs,
                    s.routeOrigin,
                    s.routeDestination,
                ]
                    .join(' ')
                    .toLowerCase()
                    .includes(q)
            );
        }
    );

    // Dynamic 60-day timeline recomputed whenever scenario or policy changes
    readonly timelinePoints = computed<TimelineDayPoint[]>(() => {
        return generateTimelineForScenario(this.activeScenario(), this.policy());
    });

    // Current day point from timeline
    readonly currentDayPoint = computed<TimelineDayPoint>(() => {
        const points = this.timelinePoints();
        const idx = clamp(this.currentDay(), 1, 60) - 1;
        return points[idx] ?? points[0];
    });

    // Dynamic trust tier for active day (accounts for live impostor rejection + policy)
    readonly computedTierForDay = computed<TrustTier>(() => {
        if (
            this.manualImpostorActive() &&
            this.policy().autoEscalateOnAnomaly
        ) {
            return 'locked';
        }
        return this.currentDayPoint().tier;
    });

    // Computed ROI metrics
    readonly roiMetrics = computed<RoiMetrics>(() => {
        const inputs = this.roiInputs();
        const fleetSize = clamp(Math.round(inputs.fleetSize), 500, 100000);
        const highWatchPct = clamp(inputs.highWatchPct, 2, 70);
        const monthlyTierPct = clamp(
            inputs.monthlyTierPct,
            10,
            100 - highWatchPct
        );
        const midTierPct = Math.max(0, 100 - highWatchPct - monthlyTierPct);

        const verifikRaw =
            (highWatchPct / 100) * DAILY_TIER_UNIT_COST +
            (midTierPct / 100) * MID_TIER_UNIT_COST +
            (monthlyTierPct / 100) * MONTHLY_TIER_UNIT_COST;

        const verifikCostPerDriver = roundTo(verifikRaw, 2);
        const savingsPerDriver = roundTo(
            Math.max(0, LEGACY_COST_PER_DRIVER - verifikRaw),
            2
        );
        const reductionPct = Math.round(
            (Math.max(0, LEGACY_COST_PER_DRIVER - verifikRaw) /
                LEGACY_COST_PER_DRIVER) *
                100
        );

        const legacyMonthlyTotalUsd = Math.round(
            fleetSize * LEGACY_COST_PER_DRIVER
        );
        const verifikMonthlyTotalUsd = Math.round(fleetSize * verifikRaw);
        const monthlySavingsUsd = Math.max(
            0,
            legacyMonthlyTotalUsd - verifikMonthlyTotalUsd
        );
        const annualSavingsUsd = monthlySavingsUsd * 12;

        const humanIdRegistryRate = 0.08 * (highWatchPct / 14);
        const avoidedRegistryCalls = Math.max(
            0,
            Math.round(fleetSize * Math.max(0, 1.6 - humanIdRegistryRate))
        );

        const humanIdRemoteChecks =
            (highWatchPct / 100) * 6 +
            (midTierPct / 100) * 2 +
            (monthlyTierPct / 100) * 0.5;
        const avoidedFaceMatchCalls = Math.max(
            0,
            Math.round(fleetSize * Math.max(0, 22 - humanIdRemoteChecks))
        );

        return {
            legacyCostPerDriver: LEGACY_COST_PER_DRIVER,
            verifikCostPerDriver,
            savingsPerDriver,
            reductionPct,
            legacyMonthlyTotalUsd,
            verifikMonthlyTotalUsd,
            monthlySavingsUsd,
            annualSavingsUsd,
            avoidedRegistryCalls,
            avoidedFaceMatchCalls,
            midTierPct,
        };
    });

    // Active alerts for stage callouts & inspector
    readonly activeAlerts = computed<LiveDemoAlert[]>(() => {
        const scenario = this.activeScenario();
        const dayPoint = this.currentDayPoint();
        const lastDecrypt = this.lastDecryptResult();
        const isImpostor =
            this.manualImpostorActive() ||
            this.decryptOutcome() === 'impostor-blocked' ||
            dayPoint.eventType === 'impostor-blocked';

        if (isImpostor) {
            const realErrorDetail =
                lastDecrypt && !lastDecrypt.verified && lastDecrypt.errorCode
                    ? `${lastDecrypt.errorCode} (${lastDecrypt.latencyMs}ms)`
                    : null;

            return [
                {
                    id: 'impostor-detected',
                    severity: 'danger',
                    titleEn: 'Impostor Detected',
                    titleEs: 'Impostor Detectado',
                    detailEn: realErrorDetail
                        ? `Real HumanID decryption failed (${realErrorDetail}) — unauthorized biometric key.`
                        : 'Ephemeral key reconstruction failed — unauthorized biometric entropy.',
                    detailEs: realErrorDetail
                        ? `Falló descifrado real HumanID (${realErrorDetail}) — clave biométrica no autorizada.`
                        : 'Falló la reconstrucción de clave efímera — entropía biométrica no autorizada.',
                    timestampLabel: `Day ${dayPoint.day} · 06:14 COT`,
                },
                {
                    id: 'device-swap',
                    severity: 'warning',
                    titleEn: 'Device Swap Flag',
                    titleEs: 'Alerta de Cambio de Dispositivo',
                    detailEn:
                        'Unrecognized device fingerprint detected at shift start.',
                    detailEs:
                        'Huella de dispositivo no reconocida detectada al inicio de turno.',
                    timestampLabel: `Day ${dayPoint.day} · 06:14 COT`,
                },
                {
                    id: 'shift-locked',
                    severity: 'danger',
                    titleEn: 'Shift Locked Automatically',
                    titleEs: 'Turno Bloqueado Automáticamente',
                    detailEn: this.policy().autoEscalateOnAnomaly
                        ? 'Auto-escalation enforced · Fleet dispatch blocked until owner re-verifies.'
                        : 'Manual review queued · Auto-escalate policy is currently paused.',
                    detailEs: this.policy().autoEscalateOnAnomaly
                        ? 'Auto-escalamiento activo · Despacho de flota bloqueado hasta reverificación.'
                        : 'Revisión manual en cola · Política de auto-escalamiento pausada.',
                    timestampLabel: `Day ${dayPoint.day} · 06:14 COT`,
                },
            ];
        }

        if (scenario.watchFlagsEn.length > 0 && dayPoint.tier === 'daily') {
            return scenario.watchFlagsEn.map((flagEn, idx) => ({
                id: `watch-${idx}`,
                severity: 'warning' as const,
                titleEn: flagEn,
                titleEs: scenario.watchFlagsEs[idx] ?? flagEn,
                detailEn:
                    'Daily HumanID decryption enforced until clean streak completes.',
                detailEs:
                    'Descifrado HumanID diario activo hasta completar racha limpia.',
                timestampLabel: `Day ${dayPoint.day} · Bogotá`,
            }));
        }

        return [
            {
                id: 'humanid-verified',
                severity: 'success',
                titleEn:
                    scenario.vertical === 'logistics'
                        ? 'Warehouse HumanID Gate Cleared'
                        : 'HumanID Shift Verification Passed',
                titleEs:
                    scenario.vertical === 'logistics'
                        ? 'Compuerta HumanID de Bodega Aprobada'
                        : 'Verificación HumanID de Turno Aprobada',
                detailEn: `${scenario.credential.livenessScorePct}% liveness · 0 biometrics stored · Official Transit Registry (1× RUNT) anchored.`,
                detailEs: `${scenario.credential.livenessScorePct}% prueba de vida · 0 biometrías guardadas · Registro Oficial (1× RUNT) anclado.`,
                timestampLabel: `Day ${dayPoint.day} · Bogotá`,
            },
        ];
    });

    // Consolidated KPI & runtime driver stats
    readonly driverStats = computed<DriverRuntimeStats>(() => {
        const scenario = this.activeScenario();
        const dayPoint = this.currentDayPoint();
        const tier = this.computedTierForDay();
        const roi = this.roiMetrics();
        const lastDecrypt = this.lastDecryptResult();
        const isBlocked =
            tier === 'locked' ||
            this.manualImpostorActive() ||
            this.decryptOutcome() === 'impostor-blocked';

        const impostorDay = scenario.impostorDay;
        let cleanStreakDays = Math.max(0, dayPoint.day - 1);
        if (isBlocked) {
            cleanStreakDays = 0;
        } else if (impostorDay !== null && dayPoint.day > impostorDay) {
            cleanStreakDays = dayPoint.day - impostorDay;
        }

        const effectiveLatencyMs =
            lastDecrypt?.latencyMs && lastDecrypt.latencyMs > 0
                ? lastDecrypt.latencyMs
                : scenario.credential.decryptLatencyMs;

        return {
            livenessPct: scenario.credential.livenessScorePct,
            biometricsStored: 0,
            kycCostReductionPct: roi.reductionPct,
            decryptSeconds: roundTo(effectiveLatencyMs / 1000, 1),
            trustScore: isBlocked ? 18 : dayPoint.trustScore,
            tier,
            cleanStreakDays,
            shiftAllowed: !isBlocked,
            checksThisMonth: CHECKS_PER_MONTH_BY_TIER[tier],
            activeFleetNodes: 2410,
            activeVansEnRoute: 104,
        };
    });

    // Helper for reactive translations
    translate(key: LiveDemoI18nKey): string {
        return t(this.lang(), key);
    }

    // Real backend crypto bootstrap
    async bootstrapLiveCrypto(): Promise<void> {
        this.isAuthenticated.set(this.api.hasAuthToken());
        if (this.bootstrapInFlight) {
            return this.bootstrapInFlight;
        }

        this.cryptoEngineLoading.set(true);
        this.cryptoEngineError.set(null);

        const task = (async () => {
            try {
                const data = await this.api.bootstrap();
                this.bootstrapData.set(data);
                this.seededWorkspace.set(data.seededWorkspace ?? null);
                this.cryptoEngineReady.set(Boolean(data.ready));
                this.cryptoEngineError.set(null);

                if (this.cryptoDialogOpen()) {
                    void this.loadLivePreview();
                }
            } catch (err) {
                this.cryptoEngineReady.set(false);
                this.cryptoEngineError.set(
                    extractErrorMessage(
                        err,
                        'Could not connect to live Verifik HumanID engine.'
                    )
                );
            } finally {
                this.cryptoEngineLoading.set(false);
                this.bootstrapInFlight = null;
            }
        })();

        this.bootstrapInFlight = task;
        return task;
    }

    // Real backend /preview fetch for Crypto Proof Inspector
    async loadLivePreview(): Promise<void> {
        const reqSeq = ++this.previewRequestSeq;
        this.previewLoading.set(true);

        try {
            const customHumanId = this.sessionHumanId()?.humanID;
            const res = await this.api.preview({
                scenarioId: this.activeScenarioId(),
                ...(customHumanId ? { customHumanId } : {}),
            });
            if (reqSeq !== this.previewRequestSeq) {
                return;
            }
            this.lastPreviewResult.set(res);
            this.cryptoEngineReady.set(true);
            this.cryptoEngineError.set(null);
        } catch (err) {
            if (reqSeq !== this.previewRequestSeq) {
                return;
            }
            this.cryptoEngineError.set(
                extractErrorMessage(
                    err,
                    'Failed to load live HumanID /preview payload.'
                )
            );
        } finally {
            if (reqSeq === this.previewRequestSeq) {
                this.previewLoading.set(false);
            }
        }
    }

    // Seed real SmartEnroll + HumanAuthn projects & AppRegistrations in authenticated workspace
    async seedRealProjects(): Promise<void> {
        this.isAuthenticated.set(this.api.hasAuthToken());
        if (!this.isAuthenticated()) {
            this.seedError.set(
                this.lang() === 'es'
                    ? 'Inicia sesión para guardar proyectos reales en tu workspace.'
                    : 'Sign in to seed real projects and AppRegistrations in your workspace.'
            );
            return;
        }

        this.seedingProjects.set(true);
        this.seedError.set(null);

        try {
            const data = await this.api.seedProjects();
            this.bootstrapData.set(data);
            this.seededWorkspace.set(data.seededWorkspace ?? null);
            this.cryptoEngineReady.set(Boolean(data.ready));
            this.seedError.set(null);
        } catch (err) {
            this.seedError.set(
                extractErrorMessage(
                    err,
                    'Could not seed SmartEnroll & HumanAuthn workspace projects.'
                )
            );
        } finally {
            this.seedingProjects.set(false);
        }
    }

    // Optional live webcam self-enrollment (ephemeral session HumanID, 0 DB write)
    async enrollSessionFace(dataUrl: string, fullName?: string): Promise<void> {
        this.enrollingSession.set(true);
        this.cryptoEngineError.set(null);

        try {
            const scenario = this.activeScenario();
            const targetName =
                (fullName || '').trim() || `${scenario.driverName} (Live Session)`;
            const res = await this.api.enrollSession({
                faceBase64: dataUrl,
                fullName: targetName,
                plate: scenario.plate,
            });

            this.sessionHumanId.set({
                humanID: res.humanID,
                humanIdPreview: res.humanIdPreview,
                recordId: res.recordId,
                fullName: targetName,
                plate: scenario.plate,
                photoDataUrl: dataUrl,
                publicData: res.publicData,
                createdAt: new Date().toISOString(),
            });
            this.cryptoEngineReady.set(true);
            this.liveScanMode.set('enrolled');
            this.customScanPhotoUrl.set(null);
            this.manualImpostorActive.set(false);
            this.decryptOutcome.set('verified');
            this.phoneStep.set('decrypt');
            this.lastDecryptResult.set({
                verified: true,
                mode: 'real-humanid-crypto',
                latencyMs: res.latencyMs,
                recordId: res.recordId,
                decryptedPublicData: res.publicData,
                decryptedMetadata: {
                    sessionEnrolled: 'true',
                    plate: scenario.plate,
                    biometricsStored: '0',
                },
                biometricsStored: 0,
            });
            void this.loadLivePreview();
        } catch (err) {
            this.cryptoEngineError.set(
                extractErrorMessage(
                    err,
                    'Could not encrypt session HumanID from captured face.'
                )
            );
        } finally {
            this.enrollingSession.set(false);
        }
    }

    clearSessionFace(): void {
        this.sessionHumanId.set(null);
        this.lastDecryptResult.set(null);
        if (this.cryptoDialogOpen()) {
            void this.loadLivePreview();
        }
    }

    // Actions
    selectScenario(id: ScenarioId): void {
        this.decryptRequestSeq++;
        const scenario = LIVE_DEMO_SCENARIOS_BY_ID[id];
        if (!scenario) {
            return;
        }
        this.activeScenarioId.set(id);
        this.vertical.set(scenario.vertical);
        this.currentDay.set(scenario.defaultDay);
        this.activeBlueprintStage.set(scenario.defaultStage);
        this.rightTab.set(scenario.defaultRightTab);
        this.phoneStep.set('decrypt');
        this.decryptOutcome.set(scenario.defaultDecryptOutcome);
        this.manualImpostorActive.set(
            scenario.defaultDecryptOutcome === 'impostor-blocked'
        );
        this.customScanPhotoUrl.set(null);
        this.customScanMatchesOwner.set(true);
        this.liveScanMode.set(
            scenario.defaultDecryptOutcome === 'impostor-blocked'
                ? 'impostor'
                : 'enrolled'
        );
        this.lastDecryptResult.set(null);
        this.lastPreviewResult.set(null);

        if (this.cryptoDialogOpen()) {
            void this.loadLivePreview();
        }
    }

    setVertical(v: DemoVertical): void {
        this.vertical.set(v);
        if (v === 'logistics' && this.activeScenario().vertical !== 'logistics') {
            this.selectScenario('logistics-hub');
        } else if (
            v === 'ridesharing' &&
            this.activeScenario().vertical === 'logistics'
        ) {
            this.selectScenario('happy-path');
        }
    }

    setViewMode(m: DemoViewMode): void {
        this.viewMode.set(m);
    }

    setLang(l: DemoLang): void {
        this.lang.set(l);
    }

    setRightTab(tab: RightPanelTab): void {
        this.rightTab.set(tab);
        if (tab === 'flows') {
            this.isAuthenticated.set(this.api.hasAuthToken());
        }
    }

    setFlowComparisonMode(mode: FlowComparisonMode): void {
        this.flowComparisonMode.set(mode);
    }

    setBlueprintStage(stage: BlueprintStageId): void {
        this.activeBlueprintStage.set(stage);
        if (stage === 1) {
            this.phoneStep.set('ocr');
        } else if (stage === 2) {
            this.phoneStep.set('encrypt');
        } else {
            this.phoneStep.set('decrypt');
        }
    }

    setPhoneStep(step: PhoneStep): void {
        this.phoneStep.set(step);
    }

    setSearchQuery(query: string): void {
        this.searchQuery.set(query);
    }

    setCryptoDialogOpen(open: boolean): void {
        this.cryptoDialogOpen.set(open);
        if (open) {
            void this.loadLivePreview();
        }
    }

    setDay(day: number): void {
        this.decryptRequestSeq++;
        const clampedDay = clamp(Math.round(day), 1, 60);
        this.currentDay.set(clampedDay);
        this.manualImpostorActive.set(false);
        this.customScanPhotoUrl.set(null);

        const point = this.timelinePoints()[clampedDay - 1];
        if (!point) {
            return;
        }

        if (point.eventType === 'impostor-blocked') {
            this.decryptOutcome.set('impostor-blocked');
            this.liveScanMode.set('impostor');
            this.activeBlueprintStage.set(3);
            this.phoneStep.set('decrypt');
        } else {
            this.decryptOutcome.set('verified');
            this.liveScanMode.set('enrolled');
            this.activeBlueprintStage.set(
                point.tier === 'daily' || point.tier === 'locked' ? 3 : 4
            );
        }
    }

    advanceDay(): void {
        const next = this.currentDay() >= 60 ? 1 : this.currentDay() + 1;
        this.setDay(next);
    }

    // Real cryptographic decrypt using bundled selfie presets
    async selectScanPreset(mode: 'enrolled' | 'impostor'): Promise<void> {
        const scenario = this.activeScenario();
        this.customScanPhotoUrl.set(null);
        this.liveScanMode.set(mode);

        const session = this.sessionHumanId();
        if (mode === 'enrolled' && session?.photoDataUrl) {
            await this.runRealDecrypt(session.photoDataUrl);
            return;
        }

        const assetUrl =
            mode === 'impostor'
                ? scenario.impostorAvatarUrl
                : scenario.avatarUrl;

        const reqSeq = ++this.decryptRequestSeq;
        this.phoneStep.set('decrypt');
        this.decryptOutcome.set('scanning');
        this.cryptoEngineError.set(null);

        try {
            const base64 = await this.api.urlToBase64(assetUrl);
            if (reqSeq !== this.decryptRequestSeq) {
                return;
            }
            await this.executeDecryptRequest(base64, reqSeq);
        } catch (err) {
            if (reqSeq !== this.decryptRequestSeq) {
                return;
            }
            this.handleDecryptTransportError(err);
        }
    }

    // Real cryptographic decrypt using user-uploaded image (NO filename heuristics!)
    async uploadCustomScanPhoto(
        dataUrl: string,
        _fileName?: string
    ): Promise<void> {
        this.customScanPhotoUrl.set(dataUrl);
        this.liveScanMode.set('custom');
        await this.runRealDecrypt(dataUrl);
    }

    // Real cryptographic decrypt using live webcam capture
    async verifyWithLivePhoto(dataUrl: string): Promise<void> {
        this.customScanPhotoUrl.set(dataUrl);
        this.liveScanMode.set('custom');
        await this.runRealDecrypt(dataUrl);
    }

    // Backward-compatible trigger that runs real backend cryptographic decrypt
    async triggerDecrypt(mode: 'real' | 'impostor'): Promise<void> {
        await this.selectScanPreset(
            mode === 'impostor' ? 'impostor' : 'enrolled'
        );
    }

    resetScenario(): void {
        this.sessionHumanId.set(null);
        this.selectScenario(this.activeScenarioId());
    }

    togglePause(): void {
        this.isPaused.update((paused) => !paused);
    }

    updatePolicy(patch: Partial<AdaptivePolicyConfig>): void {
        this.policy.update((prev) => {
            const next: AdaptivePolicyConfig = {
                ...prev,
                ...patch,
            };
            next.cleanStreakDays = clamp(
                Math.round(next.cleanStreakDays),
                2,
                30
            );
            next.twoDayThreshold = clamp(
                Math.round(next.twoDayThreshold),
                50,
                80
            );
            next.weeklyThreshold = clamp(
                Math.round(next.weeklyThreshold),
                Math.max(next.twoDayThreshold + 4, 60),
                90
            );
            next.monthlyThreshold = clamp(
                Math.round(next.monthlyThreshold),
                Math.max(next.weeklyThreshold + 4, 72),
                98
            );
            return next;
        });
    }

    updateRoi(patch: Partial<RoiInputs>): void {
        this.roiInputs.update((prev) => {
            let fleetSize = patch.fleetSize ?? prev.fleetSize;
            let highWatchPct = patch.highWatchPct ?? prev.highWatchPct;
            let monthlyTierPct = patch.monthlyTierPct ?? prev.monthlyTierPct;

            fleetSize = clamp(Math.round(fleetSize), 500, 100000);
            highWatchPct = clamp(Math.round(highWatchPct), 2, 70);
            monthlyTierPct = clamp(Math.round(monthlyTierPct), 10, 88);

            if (highWatchPct + monthlyTierPct > 100) {
                if (patch.highWatchPct !== undefined) {
                    monthlyTierPct = Math.max(10, 100 - highWatchPct);
                } else {
                    highWatchPct = Math.max(2, 100 - monthlyTierPct);
                }
            }

            return {
                fleetSize,
                highWatchPct,
                monthlyTierPct,
            };
        });
    }

    ngOnDestroy(): void {
        this.decryptRequestSeq++;
        this.previewRequestSeq++;
    }

    private async runRealDecrypt(base64OrDataUrl: string): Promise<void> {
        const reqSeq = ++this.decryptRequestSeq;
        this.phoneStep.set('decrypt');
        this.decryptOutcome.set('scanning');
        this.cryptoEngineError.set(null);

        try {
            await this.executeDecryptRequest(base64OrDataUrl, reqSeq);
        } catch (err) {
            if (reqSeq !== this.decryptRequestSeq) {
                return;
            }
            this.handleDecryptTransportError(err);
        }
    }

    private async executeDecryptRequest(
        base64OrDataUrl: string,
        reqSeq: number
    ): Promise<void> {
        const customHumanId = this.sessionHumanId()?.humanID;
        const result = await this.api.decrypt({
            scenarioId: this.activeScenarioId(),
            faceBase64: base64OrDataUrl,
            ...(customHumanId ? { customHumanId } : {}),
        });

        if (reqSeq !== this.decryptRequestSeq) {
            return;
        }

        this.lastDecryptResult.set(result);
        this.cryptoEngineReady.set(true);
        this.cryptoEngineError.set(null);

        if (result.verified) {
            this.customScanMatchesOwner.set(true);
            this.manualImpostorActive.set(false);
            this.decryptOutcome.set('verified');
            const tier = this.currentDayPoint().tier;
            this.activeBlueprintStage.set(
                tier === 'daily' || tier === 'locked' ? 3 : 4
            );
        } else {
            this.customScanMatchesOwner.set(false);
            this.manualImpostorActive.set(true);
            this.decryptOutcome.set('impostor-blocked');
            this.activeBlueprintStage.set(3);
        }
    }

    private handleDecryptTransportError(err: unknown): void {
        const msg = extractErrorMessage(
            err,
            'HumanID cryptographic verification request failed.'
        );
        this.cryptoEngineError.set(msg);
        this.customScanMatchesOwner.set(false);
        this.manualImpostorActive.set(true);
        this.decryptOutcome.set('impostor-blocked');
        this.activeBlueprintStage.set(3);
        this.lastDecryptResult.set({
            verified: false,
            mode: 'real-humanid-crypto',
            latencyMs: 0,
            recordId: this.activeScenarioCrypto()?.recordId ?? null,
            errorCode: 'CRYPTO_ENGINE_UNREACHABLE',
            errorMessage: msg,
            biometricsStored: 0,
        });
    }
}
