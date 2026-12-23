import { NgClass } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    EventEmitter,
    Input,
    OnChanges,
    Output,
    SimpleChanges,
    inject,
} from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import type { LivenessMode } from 'app/modules/liveness-3d/core/liveness-3d.engine';
import { Liveness3dComponent } from 'app/modules/liveness-3d/liveness-3d.component';
import {
    LivenessModeSwitchComponent,
    readStoredLivenessMode,
} from 'app/modules/liveness-3d/liveness-mode-switch.component';
import { DemoRasterImageComponent } from './demo-raster-image.component';
import { DemoScannerShellComponent } from './demo-scanner-shell.component';
import { FaceGuidedCameraComponent } from './face-guided-camera.component';

export type CaptureMethod = 'upload' | 'camera';

@Component({
    selector: 'app-demo-capture-panel',
    standalone: true,
    imports: [
        NgClass,
        TranslocoModule,
        DemoRasterImageComponent,
        DemoScannerShellComponent,
        FaceGuidedCameraComponent,
        Liveness3dComponent,
        LivenessModeSwitchComponent,
    ],
    templateUrl: './demo-capture-panel.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DemoCapturePanelComponent implements OnChanges {
    @Input() fileInputId = 'demo-capture-file';
    @Input() stepBadge = '01';
    @Input() title = '';
    @Input() subtitle = '';
    @Input() required = false;
    @Input() uploadTitle = '';
    @Input() uploadHint = '';
    @Input() uploadButtonLabel = '';
    @Input() cameraFooterText = '';
    @Input() previewUrl: string | null = null;
    @Input() previewAlt = '';
    @Input() highlighted = false;
    @Input() disabled = false;
    @Input() remountKey: string | number = 1;
    @Input() hideCameraExplainer = false;
    @Input() captureMode: CaptureMethod = 'upload';
    @Input() multiple = false;
    @Input() multiPreviews: readonly string[] = [];
    /**
     * Offer a 3D / 2D switch above the camera. 3D, the default, is the guided capture: look ahead,
     * then turn to each side. 2D is the oval camera. Either way the photo that comes out is the
     * front one, and the API still makes the liveness decision.
     */
    @Input() guidedTurns = false;

    @Output() captureModeChange = new EventEmitter<CaptureMethod>();
    @Output() filePicked = new EventEmitter<File>();
    @Output() filesPicked = new EventEmitter<File[]>();
    @Output() captured = new EventEmitter<{ dataUrl: string; base64: string }>();
    @Output() captureError = new EventEmitter<string>();
    @Output() cleared = new EventEmitter<void>();
    @Output() multiPreviewRemoved = new EventEmitter<number>();

    isDragging = false;
    /** The current photo came from the guided capture, which stays on screen with its 3D result. */
    guidedResultShown = false;
    guidedKey = 0;
    cameraDepth: LivenessMode = readStoredLivenessMode();

    private _cdr = inject(ChangeDetectorRef);

    ngOnChanges(changes: SimpleChanges): void {
        // The page dropped the photo: start the guided capture again.
        if (changes['previewUrl'] && !this.previewUrl && this.guidedResultShown) {
            this.guidedResultShown = false;
            this.guidedKey += 1;
        }
    }

    onGuidedCaptured(photo: { dataUrl: string; base64: string }): void {
        this.guidedResultShown = true;
        this.captured.emit(photo);
    }

    setMode(mode: CaptureMethod): void {
        if (this.captureMode === mode) return;
        this.captureMode = mode;
        this.captureModeChange.emit(mode);
        this._cdr.markForCheck();
    }

    onInputChanged(event: Event): void {
        const input = event.target as HTMLInputElement;
        const files = Array.from(input.files ?? []);
        if (!files.length) return;
        if (this.multiple) {
            this.filesPicked.emit(files);
        } else {
            this.filePicked.emit(files[0]);
        }
        input.value = '';
    }

    onDragOver(event: DragEvent): void {
        event.preventDefault();
        event.stopPropagation();
        if (!this.disabled && !this.isDragging) {
            this.isDragging = true;
            this._cdr.markForCheck();
        }
    }

    onDragLeave(event: DragEvent): void {
        event.preventDefault();
        event.stopPropagation();
        if (this.isDragging) {
            this.isDragging = false;
            this._cdr.markForCheck();
        }
    }

    onFileDrop(event: DragEvent): void {
        event.preventDefault();
        event.stopPropagation();
        this.isDragging = false;
        if (this.disabled) {
            this._cdr.markForCheck();
            return;
        }
        const imageFiles = Array.from(event.dataTransfer?.files ?? []).filter((f) => f.type.startsWith('image/'));
        if (imageFiles.length) {
            if (this.multiple) {
                this.filesPicked.emit(imageFiles);
            } else {
                this.filePicked.emit(imageFiles[0]);
            }
        }
        this._cdr.markForCheck();
    }
}
