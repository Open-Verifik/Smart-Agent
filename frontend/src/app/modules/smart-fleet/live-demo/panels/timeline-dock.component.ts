import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    inject,
    OnDestroy,
    signal,
} from '@angular/core';
import { LiveDemoI18nKey, LiveDemoStore, TrustTier } from '../core';

interface TimelineMilestone {
    day: number;
    pct: number;
    label: string;
    tier: TrustTier;
    isImpostor: boolean;
}

interface DockKpiCard {
    id: string;
    value: string;
    label: string;
    tone: 'violet' | 'emerald' | 'slate' | 'coral';
    icon: 'liveness' | 'shield-zero' | 'savings' | 'bolt';
}

@Component({
    selector: 'fleet-timeline-dock',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './timeline-dock.component.html',
    styleUrls: ['./timeline-dock.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimelineDockComponent implements OnDestroy {
    readonly store = inject(LiveDemoStore);

    readonly isPlaying = signal<boolean>(false);
    private playTimer: ReturnType<typeof setInterval> | null = null;

    readonly scenario = this.store.activeScenario;
    readonly vertical = this.store.vertical;
    readonly currentDay = this.store.currentDay;
    readonly currentDayPoint = this.store.currentDayPoint;
    readonly timelinePoints = this.store.timelinePoints;
    readonly stats = this.store.driverStats;
    readonly roi = this.store.roiMetrics;
    readonly tier = this.store.computedTierForDay;
    readonly lang = this.store.lang;

    readonly currentDayPct = computed<number>(
        () => ((this.currentDay() - 1) / 59) * 100
    );

    readonly impostorPoint = computed(() =>
        this.timelinePoints().find((p) => p.eventType === 'impostor-blocked') ??
        null
    );

    readonly milestones = computed<TimelineMilestone[]>(() => {
        const points = this.timelinePoints();
        const result: TimelineMilestone[] = [];
        const seenDays = new Set<number>();

        const addPoint = (
            day: number,
            tier: TrustTier,
            isImpostor: boolean,
            customLabel?: string
        ): void => {
            if (seenDays.has(day)) return;
            seenDays.add(day);
            const label =
                customLabel ??
                this.t(`tier.${tier}` as LiveDemoI18nKey);
            result.push({
                day,
                pct: ((day - 1) / 59) * 100,
                label,
                tier,
                isImpostor,
            });
        };

        // Always include Day 1
        if (points[0]) {
            addPoint(1, points[0].tier, false);
        }

        // Include impostor spike day if present
        const impostor = points.find((p) => p.eventType === 'impostor-blocked');
        if (impostor) {
            addPoint(
                impostor.day,
                impostor.tier,
                true,
                this.lang() === 'es' ? 'Bloqueado' : 'Blocked'
            );
        }

        // First occurrence of each step-down tier
        const firstTwoDay = points.find((p) => p.tier === 'every-2-days');
        if (firstTwoDay) {
            addPoint(firstTwoDay.day, 'every-2-days', false);
        }

        const firstWeekly = points.find((p) => p.tier === 'weekly');
        if (firstWeekly) {
            addPoint(firstWeekly.day, 'weekly', false);
        }

        const firstMonthly = points.find((p) => p.tier === 'monthly');
        if (firstMonthly) {
            addPoint(firstMonthly.day, 'monthly', false);
        } else if (points[59]) {
            addPoint(60, points[59].tier, false);
        }

        // Ensure Day 60 is shown if no monthly milestone landed near the end
        if (!seenDays.has(60) && (!firstMonthly || firstMonthly.day < 52)) {
            const p60 = points[59];
            if (p60) {
                addPoint(60, p60.tier, false);
            }
        }

        return result.sort((a, b) => a.day - b.day);
    });

    /**
     * Generates an SVG path across viewBox="0 0 600 44" plotting the trust curve
     * (and showing a clear upward coral spike when an impostor incident occurs).
     */
    readonly curvePath = computed<string>(() => {
        const points = this.timelinePoints();
        if (!points.length) {
            return 'M 0 34 L 600 34';
        }
        const coords = points.map((p) => {
            const x = ((p.day - 1) / 59) * 600;
            let y: number;
            if (p.eventType === 'impostor-blocked') {
                y = 6; // Sharp warning spike matching Mockup 2
            } else {
                // Smooth progression from y=34 down/up to y=14 as trust rises
                const norm = Math.max(0, Math.min(1, (p.trustScore - 35) / 65));
                y = 35 - norm * 19;
            }
            return `${x.toFixed(1)} ${y.toFixed(1)}`;
        });
        return `M ${coords[0]} ` + coords.slice(1).map((c) => `L ${c}`).join(' ');
    });

    readonly activeNote = computed<string>(() => {
        const pt = this.currentDayPoint();
        return this.lang() === 'es' ? pt.noteEs : pt.noteEn;
    });

    readonly activeTierLabel = computed<string>(() =>
        this.t(`tier.${this.tier()}` as LiveDemoI18nKey)
    );

    readonly kpiCards = computed<DockKpiCard[]>(() => {
        const stats = this.stats();
        const roi = this.roi();
        const isLogistics = this.vertical() === 'logistics';

        if (isLogistics) {
            const kSavings =
                roi.monthlySavingsUsd >= 1000000
                    ? `$${(roi.monthlySavingsUsd / 1000000).toFixed(1)}M`
                    : `$${Math.round(roi.monthlySavingsUsd / 1000)}K`;
            return [
                {
                    id: 'visibility',
                    value: '100%',
                    label: this.t('kpi.fleetVisibility'),
                    tone: 'violet',
                    icon: 'liveness',
                },
                {
                    id: 'monthly-savings',
                    value: kSavings,
                    label: this.t('kpi.monthlySavings'),
                    tone: 'emerald',
                    icon: 'savings',
                },
                {
                    id: 'zero-bio',
                    value: '0',
                    label: this.t('kpi.biometricsStored'),
                    tone: 'violet',
                    icon: 'shield-zero',
                },
                {
                    id: 'instant-block',
                    value: this.t('kpi.instant'),
                    label: this.t('kpi.impostorBlock'),
                    tone:
                        this.tier() === 'locked' ? 'coral' : 'emerald',
                    icon: 'bolt',
                },
            ];
        }

        return [
            {
                id: 'liveness',
                value: `${stats.livenessPct}%`,
                label: this.t('kpi.liveness'),
                tone: 'violet',
                icon: 'liveness',
            },
            {
                id: 'zero-bio',
                value: '0',
                label: this.t('kpi.biometricsStored'),
                tone: 'slate',
                icon: 'shield-zero',
            },
            {
                id: 'cost-reduction',
                value: `${roi.reductionPct}%`,
                label: this.t('kpi.lowerKycCost'),
                tone: 'emerald',
                icon: 'savings',
            },
            {
                id: 'decrypt-speed',
                value: `${stats.decryptSeconds.toFixed(1)}s`,
                label: this.t('kpi.decrypt'),
                tone: this.tier() === 'locked' ? 'coral' : 'violet',
                icon: 'bolt',
            },
        ];
    });

    readonly playButtonLabel = computed<string>(() => {
        if (this.isPlaying()) {
            return this.lang() === 'es' ? 'Pausar 60d' : 'Pause 60d';
        }
        return this.lang() === 'es' ? 'Reproducir 60d' : 'Play 60d';
    });

    constructor() {
        // Automatically stop time-lapse playback if global motion pause is enabled
        effect(() => {
            if (this.store.isPaused() && this.isPlaying()) {
                this.stopPlayback();
            }
        });
    }

    t(key: LiveDemoI18nKey): string {
        return this.store.translate(key);
    }

    onScrub(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.store.setDay(Number(input.value));
    }

    selectMilestone(day: number): void {
        this.store.setDay(day);
    }

    stepNextDay(): void {
        this.store.advanceDay();
    }

    togglePlayback(): void {
        if (this.isPlaying()) {
            this.stopPlayback();
            return;
        }
        // Respect global pause if user toggled Pause Simulation
        if (this.store.isPaused()) {
            this.store.togglePause();
        }
        this.isPlaying.set(true);
        this.playTimer = setInterval(() => {
            this.store.advanceDay();
        }, 420);
    }

    ngOnDestroy(): void {
        this.stopPlayback();
    }

    private stopPlayback(): void {
        if (this.playTimer !== null) {
            clearInterval(this.playTimer);
            this.playTimer = null;
        }
        this.isPlaying.set(false);
    }
}
