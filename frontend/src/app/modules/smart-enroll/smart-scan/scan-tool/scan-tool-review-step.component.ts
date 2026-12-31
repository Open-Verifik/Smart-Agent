import { CommonModule } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslocoModule } from '@jsverse/transloco';
import { VerifikDocsLinkComponent } from 'app/shared/components/docs-link/verifik-docs-link.component';
import { ImagePreviewDialogComponent } from '../../projects/image-preview-dialog.component';
import {
    buildDefaultLivenessConfig,
    CALIBRATION_THRESHOLDS,
    countEnabledPipelines,
    ForensicPipelineKey,
} from '../document-liveness/document-liveness-forensics.util';
import { samplePicture } from '../document-samples.util';
import type {
    DocumentLivenessCalibration,
    DocumentLivenessRunConfig,
    DocumentType,
    DocumentTypeField,
} from '../smart-scan.types';

@Component({
    selector: 'scan-tool-review-step',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        MatSlideToggleModule,
        TranslocoModule,
        VerifikDocsLinkComponent,
    ],
    templateUrl: './scan-tool-review-step.component.html',
    styleUrls: ['./scan-tool-review-step.component.scss'],
})
export class ScanToolReviewStepComponent {
    private readonly _dialog = inject(MatDialog);

    readonly documentType = input.required<DocumentType>();
    readonly frontSample = computed(() => samplePicture(this.documentType(), 'front'));
    readonly backSample = computed(() => samplePicture(this.documentType(), 'back'));
    readonly requiresBackSide = input(false);
    readonly frontFields = input<DocumentTypeField[]>([]);
    readonly backFields = input<DocumentTypeField[]>([]);
    /** Each photo the document needs, with its sample. */
    readonly photos = computed(() => [
        { side: 'front', label: 'smartScan.frontPhotoTitle', src: this.frontSample() },
        ...(this.requiresBackSide() ? [{ side: 'back', label: 'smartScan.backPhotoTitle', src: this.backSample() }] : []),
    ]);
    readonly fieldGroups = computed(() =>
        [
            { label: 'smartScan.frontPhotoTitle', fields: this.frontFields() },
            { label: 'smartScan.backPhotoTitle', fields: this.requiresBackSide() ? this.backFields() : [] },
        ].filter((group) => group.fields.length)
    );
    readonly flag = input('');
    readonly countryLabel = input('');
    readonly categoryLabel = input('');
    readonly livenessConfig = input<DocumentLivenessRunConfig>(buildDefaultLivenessConfig(false));

    readonly changeDocument = output<void>();
    readonly proceed = output<void>();
    readonly changeFields = output<void>();
    readonly connectCheck = output<void>();
    readonly livenessConfigChange = output<DocumentLivenessRunConfig>();

    readonly calibrationOptions: ReadonlyArray<{
        value: DocumentLivenessCalibration;
        threshold: number;
        labelKey: string;
    }> = [
        { value: 'SOFT', threshold: CALIBRATION_THRESHOLDS.SOFT, labelKey: 'smartScan.liveness.calibration.soft' },
        { value: 'REGULAR', threshold: CALIBRATION_THRESHOLDS.REGULAR, labelKey: 'smartScan.liveness.calibration.regular' },
        { value: 'HARD', threshold: CALIBRATION_THRESHOLDS.HARD, labelKey: 'smartScan.liveness.calibration.hard' },
    ];

    readonly enabledPipelineCount = computed<number>(() =>
        countEnabledPipelines(this.livenessConfig())
    );

    linkedFeature(): { name: string; url: string } | null {
        const feature = this.documentType().appFeature;
        if (!feature || typeof feature === 'string' || !feature.name) return null;
        return { name: feature.name, url: feature.url || '' };
    }

    toggleLivenessEnabled(enabled: boolean): void {
        this.livenessConfigChange.emit({ ...this.livenessConfig(), enabled });
    }

    togglePipeline(key: ForensicPipelineKey): void {
        const current = this.livenessConfig();
        const next: DocumentLivenessRunConfig = { ...current };
        if (key === 'screenReplay') next.validateScreenReplay = !current.validateScreenReplay;
        if (key === 'printedCopy') next.validatePrintedCopy = !current.validatePrintedCopy;
        if (key === 'portraitSubstitution') next.validatePortraitSubstitution = !current.validatePortraitSubstitution;
        if (key === 'digitalManipulation') next.validateDigitalManipulation = !current.validateDigitalManipulation;
        if (countEnabledPipelines(next) === 0) return;
        this.livenessConfigChange.emit(next);
    }

    isPipelineEnabled(key: ForensicPipelineKey): boolean {
        const cfg = this.livenessConfig();
        if (key === 'screenReplay') return cfg.validateScreenReplay;
        if (key === 'printedCopy') return cfg.validatePrintedCopy;
        if (key === 'portraitSubstitution') return cfg.validatePortraitSubstitution;
        return cfg.validateDigitalManipulation;
    }

    setCalibration(calibration: DocumentLivenessCalibration): void {
        this.livenessConfigChange.emit({ ...this.livenessConfig(), calibration });
    }

    toggleForensicReport(): void {
        const current = this.livenessConfig();
        this.livenessConfigChange.emit({
            ...current,
            includeForensicReport: !current.includeForensicReport,
        });
    }

    /**
     * Opens the sample photo full screen so it can be zoomed.
     */
    openImagePreview(imageSrc: string | undefined, title?: string): void {
        if (!imageSrc) return;
        this._dialog.open(ImagePreviewDialogComponent, {
            data: { imageSrc, title },
            panelClass: 'image-preview-dialog-panel',
            width: '100%',
            maxWidth: '100vw',
            maxHeight: '100vh',
            height: '100%',
        });
    }
}
