import { ChangeDetectionStrategy, Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { getVerifikDocsTopicUrl } from 'app/core/docs/verifik-docs-urls';
import { Subscription } from 'rxjs';
import { DocumentLivenessForensicsPanelComponent } from '../../../smart-scan/document-liveness/document-liveness-forensics-panel.component';
import {
    buildDefaultLivenessConfig,
    buildLivenessRequestPayload,
} from '../../../smart-scan/document-liveness/document-liveness-forensics.util';
import type { DocumentLivenessResult } from '../../../smart-scan/smart-scan.types';
import { BiometricsDemoApiService } from '../../services/biometrics-demo-api.service';
import type { ApiErrorResponse } from '../../services/biometrics-demo.types';
import { isInsufficientCreditsError } from '../../services/biometrics-demo.util';
import type { CaptureMethod } from '../../shared/demo-capture-panel.component';
import { DemoPageShellComponent } from '../../shared/demo-page-shell.component';
import { DemoRelatedDocsSectionComponent } from '../../shared/demo-related-docs-section.component';
import type { DemoRelatedDocItem } from '../../shared/demo-related-docs-section.types';
import { DemoResultActionsComponent } from '../../shared/demo-result-actions.component';
import { DemoSandboxResultBannerComponent } from '../../shared/demo-sandbox-result-banner.component';
import { DemoStageHeroComponent } from '../../shared/demo-stage-hero.component';
import { DemoStepPillsComponent } from '../../shared/demo-step-pills.component';
import { DocumentLiveCameraComponent } from '../../shared/document-live-camera.component';

type Step = 'capture' | 'review' | 'processing' | 'result';

/** The API refuses photos over 8 MB and works at 1536 pixels, so larger files are reduced first. */
const MAX_UPLOAD_BYTES = 6 * 1024 * 1024;
const MAX_UPLOAD_EDGE = 3000;

const readAsDataUrl = (file: Blob): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });

/** Reads the photo and fails when the browser cannot show it, before it is sent or charged. */
const loadPhoto = async (file: File): Promise<string> => {
    const bitmap = await createImageBitmap(file);
    try {
        if (file.size <= MAX_UPLOAD_BYTES) return await readAsDataUrl(file);
        const scale = Math.min(1, MAX_UPLOAD_EDGE / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(bitmap.width * scale);
        canvas.height = Math.round(bitmap.height * scale);
        canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg', 0.92);
    } finally {
        bitmap.close();
    }
};

@Component({
    selector: 'app-document-liveness-demo',
    standalone: true,
    imports: [
        RouterLink,
        TranslocoModule,
        DemoPageShellComponent,
        DemoRelatedDocsSectionComponent,
        DemoResultActionsComponent,
        DemoSandboxResultBannerComponent,
        DemoStageHeroComponent,
        DemoStepPillsComponent,
        DocumentLiveCameraComponent,
        DocumentLivenessForensicsPanelComponent,
    ],
    templateUrl: './document-liveness-demo.component.html',
    styleUrl: '../../styles/_demos-theme.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentLivenessDemoComponent implements OnDestroy {
    private readonly _api = inject(BiometricsDemoApiService);
    private readonly _transloco = inject(TranslocoService);
    private _request: Subscription | null = null;

    readonly stepLabels = [
        'smartEnrollDemos.documentLiveness.stepScan',
        'smartEnrollDemos.documentLiveness.stepResult',
    ];

    readonly checks = [
        { id: 'screen', icon: 'screenshot_monitor', labelKey: 'smartScan.liveness.pipeline.screenReplay' },
        { id: 'print', icon: 'print', labelKey: 'smartScan.liveness.pipeline.printedCopy' },
        { id: 'portrait', icon: 'portrait', labelKey: 'smartScan.liveness.pipeline.portraitSubstitution' },
        { id: 'edit', icon: 'auto_fix_high', labelKey: 'smartScan.liveness.pipeline.digitalManipulation' },
    ];

    readonly step = signal<Step>('capture');
    readonly captureMode = signal<CaptureMethod>('camera');
    readonly photo = signal<string | null>(null);
    readonly result = signal<DocumentLivenessResult | null>(null);
    readonly error = signal<{ message: string; insufficientCredits: boolean } | null>(null);
    readonly uploadError = signal(false);

    readonly currentStep = computed(() => (this.step() === 'result' ? 2 : 1));

    readonly relatedDocs: DemoRelatedDocItem[] = (
        ['documentLiveness', 'documentLivenessScoring', 'documentLivenessCreate'] as const
    ).map((topic, i) => ({
        href: getVerifikDocsTopicUrl(topic, this._transloco.getActiveLang()),
        title: this._transloco.translate(`smartEnrollDemos.documentLiveness.relatedDocs.${i}.title`),
        description: this._transloco.translate(`smartEnrollDemos.documentLiveness.relatedDocs.${i}.description`),
        badge: this._transloco.translate(`smartEnrollDemos.documentLiveness.relatedDocs.${i}.badge`),
    }));

    constructor() {
        this._api.ensureAuthenticated();
    }

    ngOnDestroy(): void {
        this._request?.unsubscribe();
    }

    setMode(mode: CaptureMethod): void {
        this.captureMode.set(mode);
        this.uploadError.set(false);
    }

    async onFiles(files: FileList | null | undefined): Promise<void> {
        const file = files?.[0];
        if (!file) return;
        this.uploadError.set(false);
        try {
            this.onPhoto(await loadPhoto(file));
        } catch {
            this.uploadError.set(true);
        }
    }

    onPhoto(dataUrl: string): void {
        this.photo.set(dataUrl);
        this.step.set('review');
    }

    /** Sent only after the person has seen the photo, because every check is charged. */
    check(): void {
        const photo = this.photo();
        if (!photo || this.step() === 'processing' || !this._api.ensureAuthenticated()) return;
        this.step.set('processing');
        this.error.set(null);
        this.result.set(null);
        this._request = this._api
            .checkDocumentLiveness(buildLivenessRequestPayload(photo, buildDefaultLivenessConfig(true)))
            .subscribe({
                next: (result) => {
                    if (result) this.result.set(result);
                    else this._fail(null);
                    this.step.set('result');
                },
                error: (err: ApiErrorResponse) => {
                    this._fail(err);
                    this.step.set('result');
                },
            });
    }

    reset(): void {
        this._request?.unsubscribe();
        this.photo.set(null);
        this.result.set(null);
        this.error.set(null);
        this.step.set('capture');
    }

    private _fail(err: ApiErrorResponse | null): void {
        const insufficientCredits = isInsufficientCreditsError(err);
        this.error.set({
            insufficientCredits,
            message: this._transloco.translate(
                `smartEnrollDemos.documentLiveness.errors.${insufficientCredits ? 'credits' : 'failed'}`
            ),
        });
    }
}
