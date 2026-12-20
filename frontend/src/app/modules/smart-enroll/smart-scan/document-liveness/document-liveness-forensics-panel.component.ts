import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    input,
    output,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import { VerifikDocsLinkComponent } from 'app/shared/components/docs-link/verifik-docs-link.component';
import {
    DocumentLivenessCalibration,
    DocumentLivenessResult,
    DocumentLivenessRunConfig,
} from '../smart-scan.types';
import {
    buildDefaultLivenessConfig,
    buildForensicPipelines,
    CALIBRATION_THRESHOLDS,
    countEnabledPipelines,
    ForensicPipelineKey,
    ForensicPipelineView,
    humanizeQualityWarning,
    normalizeLivenessPercent,
    resolveCalibration,
} from './document-liveness-forensics.util';

const RING_RADIUS = 34;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export interface CalibrationOption {
    value: DocumentLivenessCalibration;
    threshold: number;
    labelKey: string;
}

@Component({
    selector: 'document-liveness-forensics-panel',
    standalone: true,
    imports: [CommonModule, MatIconModule, TranslocoModule, VerifikDocsLinkComponent],
    templateUrl: './document-liveness-forensics-panel.component.html',
    styleUrl: './document-liveness-forensics-panel.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentLivenessForensicsPanelComponent {
    readonly liveness = input<DocumentLivenessResult | null>(null);
    readonly loading = input<boolean>(false);
    readonly error = input<string | null>(null);
    readonly canRun = input<boolean>(true);
    readonly hasImage = input<boolean>(true);
    readonly compact = input<boolean>(false);
    readonly config = input<DocumentLivenessRunConfig>(buildDefaultLivenessConfig(true));

    readonly configChange = output<DocumentLivenessRunConfig>();
    readonly runRequested = output<DocumentLivenessRunConfig>();

    readonly ringRadius = RING_RADIUS;
    readonly ringCircumference = RING_CIRCUMFERENCE;

    readonly calibrationOptions: readonly CalibrationOption[] = [
        { value: 'SOFT', threshold: CALIBRATION_THRESHOLDS.SOFT, labelKey: 'smartScan.liveness.calibration.soft' },
        { value: 'REGULAR', threshold: CALIBRATION_THRESHOLDS.REGULAR, labelKey: 'smartScan.liveness.calibration.regular' },
        { value: 'HARD', threshold: CALIBRATION_THRESHOLDS.HARD, labelKey: 'smartScan.liveness.calibration.hard' },
    ];

    readonly pipelines = computed<ForensicPipelineView[]>(() =>
        buildForensicPipelines(this.liveness())
    );

    readonly enabledResultCount = computed<number>(() =>
        this.pipelines().filter((p) => p.enabled).length
    );

    readonly passedResultCount = computed<number>(() =>
        this.pipelines().filter((p) => p.enabled && p.passed).length
    );

    readonly enabledConfigCount = computed<number>(() =>
        countEnabledPipelines(this.config())
    );

    readonly aggregatedScorePercent = computed<number>(() => {
        const res = this.liveness();
        if (!res) return 0;
        return normalizeLivenessPercent(res.aggregatedScore);
    });

    readonly ringDashOffset = computed<number>(() => {
        const pct = this.aggregatedScorePercent();
        return RING_CIRCUMFERENCE * (1 - pct / 100);
    });

    readonly primaryCalibration = computed<DocumentLivenessCalibration>(() => {
        const res = this.liveness();
        if (!res) return resolveCalibration(this.config().calibration);
        return resolveCalibration(
            res.screenReplayCalibration ??
                res.sreenReplayCalibration ??
                res.printedCopyCalibration ??
                res.portraitSubstitutionCalibration ??
                res.digitalManipulationCalibration
        );
    });

    readonly primaryThreshold = computed<number>(
        () => CALIBRATION_THRESHOLDS[this.primaryCalibration()]
    );

    readonly qualityWarnings = computed<string[]>(() => {
        const res = this.liveness();
        if (!res?.aggregateWarnings?.length) return [];
        return res.aggregateWarnings.map(humanizeQualityWarning).filter(Boolean);
    });

    readonly forensicSummary = computed<string>(() =>
        String(this.liveness()?.forensicAnalysis?.summary || '').trim()
    );

    readonly visualIndicators = computed<string[]>(() => {
        const items = this.liveness()?.forensicAnalysis?.visualIndicators;
        if (!Array.isArray(items)) return [];
        return items.map((s) => String(s || '').trim()).filter(Boolean);
    });

    readonly suspiciousRegions = computed(() => {
        const regions = this.liveness()?.forensicAnalysis?.suspiciousRegions;
        if (!Array.isArray(regions)) return [];
        return regions.filter((r) => r && (r.region || r.finding));
    });

    readonly recommendation = computed<'APPROVE' | 'MANUAL_REVIEW' | 'REJECT' | null>(() => {
        const raw = String(this.liveness()?.forensicAnalysis?.recommendation || '').toUpperCase();
        if (raw === 'APPROVE' || raw === 'MANUAL_REVIEW' || raw === 'REJECT') {
            return raw;
        }
        return null;
    });

    readonly hasForensicBreakdown = computed<boolean>(
        () =>
            Boolean(this.forensicSummary()) ||
            this.visualIndicators().length > 0 ||
            this.suspiciousRegions().length > 0
    );

    togglePipeline(key: ForensicPipelineKey): void {
        const current = this.config();
        const next: DocumentLivenessRunConfig = { ...current };
        if (key === 'screenReplay') next.validateScreenReplay = !current.validateScreenReplay;
        if (key === 'printedCopy') next.validatePrintedCopy = !current.validatePrintedCopy;
        if (key === 'portraitSubstitution') next.validatePortraitSubstitution = !current.validatePortraitSubstitution;
        if (key === 'digitalManipulation') next.validateDigitalManipulation = !current.validateDigitalManipulation;

        // Require at least one pipeline enabled
        if (countEnabledPipelines(next) === 0) return;
        this.configChange.emit(next);
    }

    isPipelineEnabledInConfig(key: ForensicPipelineKey): boolean {
        const cfg = this.config();
        if (key === 'screenReplay') return cfg.validateScreenReplay;
        if (key === 'printedCopy') return cfg.validatePrintedCopy;
        if (key === 'portraitSubstitution') return cfg.validatePortraitSubstitution;
        return cfg.validateDigitalManipulation;
    }

    setCalibration(value: DocumentLivenessCalibration): void {
        this.configChange.emit({ ...this.config(), calibration: value });
    }

    toggleFlag(
        field:
            | 'includeForensicReport'
            | 'ignoreDocumentCroppedValidation'
            | 'ignoreColourLessValidation'
    ): void {
        const current = this.config();
        this.configChange.emit({ ...current, [field]: !current[field] });
    }

    requestRun(): void {
        if (this.loading() || !this.canRun() || !this.hasImage()) return;
        if (this.enabledConfigCount() === 0) return;
        this.runRequested.emit({ ...this.config(), enabled: true });
    }

    severityClass(severity: string): string {
        const upper = String(severity || '').toUpperCase();
        if (upper === 'HIGH') {
            return 'border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200';
        }
        if (upper === 'MEDIUM') {
            return 'border-zinc-300 bg-zinc-100 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200';
        }
        return 'border-zinc-200/80 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400';
    }

    humanizeWarning(code: string): string {
        return humanizeQualityWarning(code);
    }

    formatTimestamp(value?: string): string {
        if (!value) return '';
        const d = new Date(value);
        if (Number.isNaN(d.getTime())) return '';
        return d.toLocaleString(undefined, {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    }
}
