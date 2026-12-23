import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    ElementRef,
    EventEmitter,
    Input,
    OnDestroy,
    OnInit,
    Output,
    ViewChild,
    inject,
} from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import * as faceapi from '@vladmandic/face-api';
import { FaceCropService } from '../services/face-crop.service';
import {
    DEFAULT_FACE_GUIDE,
    coverLayout,
    evaluateGuidedFrame,
    faceCenteredCrop,
    getCenterAndRadius,
    type FrameDirection,
    type GuideVerdict,
    type Rect,
} from '../services/face-guided-capture.service';

export type FaceGuidedCapturePayload = { dataUrl: string; base64: string };

/** What the viewfinder is showing; drives the ring colour and the animations. */
type ViewState = 'idle' | 'searching' | 'adjust' | 'ok' | 'captured';

/** The guide oval in viewfinder pixels, plus the size of the viewfinder it was computed for. */
type OvalOnScreen = { w: number; h: number; cx: number; cy: number; rx: number; ry: number };

const OPPOSITE: Record<FrameDirection, FrameDirection> = { left: 'right', right: 'left', up: 'down', down: 'up' };

const MOVE_KEY: Record<FrameDirection, string> = {
    left: 'smartEnrollDemos.guidedCamera.moveLeft',
    right: 'smartEnrollDemos.guidedCamera.moveRight',
    up: 'smartEnrollDemos.guidedCamera.moveUp',
    down: 'smartEnrollDemos.guidedCamera.moveDown',
};

@Component({
    selector: 'app-face-guided-camera',
    standalone: true,
    imports: [TranslocoModule],
    templateUrl: './face-guided-camera.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'flex min-h-0 w-full flex-col',
        '[class.flex-1]': 'fillFrame',
        '[class.h-full]': 'fillFrame',
    },
})
export class FaceGuidedCameraComponent implements OnInit, OnDestroy {
    @ViewChild('video') videoRef?: ElementRef<HTMLVideoElement>;
    @ViewChild('container') containerRef?: ElementRef<HTMLDivElement>;

    @Input() disabled = false;
    @Input() mirror = true;
    @Input() hideIdleExplainer = false;
    @Input() fillFrame = false;
    /** Open the camera as soon as the face models are ready, without a second click. */
    @Input() autoStart = false;
    @Input() captureSuccessFeedbackMs = 700;
    /** How long the face must stay aligned before auto-capture (ms). */
    @Input() holdStillMs = 800;
    @Input() tickMs = 160;

    @Output() captured = new EventEmitter<FaceGuidedCapturePayload>();
    @Output() captureError = new EventEmitter<string>();

    private _faceCrop = inject(FaceCropService);
    private _cdr = inject(ChangeDetectorRef);

    private stream: MediaStream | null = null;
    private tickInterval: ReturnType<typeof setInterval> | null = null;
    private rafRetryRef: number | null = null;
    private captureTimeoutRef: ReturnType<typeof setTimeout> | null = null;
    private holdStillTimeoutRef: ReturnType<typeof setTimeout> | null = null;
    private resizeObserver: ResizeObserver | null = null;
    private capturing = false;
    private tickInFlight = false;
    private destroyed = false;
    private dimRetryCount = 0;
    private lastGoodFrame: HTMLCanvasElement | null = null;
    private lastGoodBox: Rect | null = null;

    private readonly maxDimRetries = 90;

    /** True until the automatic start has been tried once, so the idle screen shows progress, not a button. */
    autoStartPending = false;
    modelsReady = false;
    modelsError: string | null = null;
    cameraStarting = false;
    cameraBlocked = false;
    streamActive = false;
    verdict: GuideVerdict | null = null;
    detectionFailed = false;
    captureSuccess = false;
    oval: OvalOnScreen | null = null;

    ngOnInit(): void {
        this.autoStartPending = this.autoStart;
        void this._faceCrop.loadFaceModels().then(
            () => {
                if (this.destroyed) return;
                this.modelsReady = true;
                this._cdr.markForCheck();
                if (this.autoStart) {
                    // The viewfinder is rendered by the change detection pass this schedules.
                    setTimeout(() => {
                        void this.startCamera().finally(() => {
                            this.autoStartPending = false;
                            this._cdr.markForCheck();
                        });
                    });
                }
            },
            (e) => {
                this.modelsError = e instanceof Error ? e.message : 'Failed to load face models';
                this.captureError.emit(this.modelsError);
                this._cdr.markForCheck();
            }
        );
    }

    ngOnDestroy(): void {
        this.destroyed = true;
        this.stopStream();
    }

    get viewState(): ViewState {
        if (this.captureSuccess) return 'captured';
        if (!this.streamActive) return 'idle';
        if (this.verdict?.state === 'ok') return 'ok';
        if (!this.verdict || this.verdict.state === 'no_face') return 'searching';
        return 'adjust';
    }

    /** Headline under the oval: what the person should do right now. */
    get statusKey(): string {
        const base = 'smartEnrollDemos.guidedCamera.';
        if (this.captureSuccess) return base + 'photoCaptured';
        if (this.detectionFailed) return base + 'detectionUnavailable';
        switch (this.verdict?.state) {
            case 'ok':
                return base + 'holdStill';
            case 'closer':
                return base + 'moveCloser';
            case 'farther':
                return base + 'moveBack';
            case 'center':
                return this.screenMoves.length ? MOVE_KEY[this.screenMoves[0]] : base + 'centerFace';
            case 'no_face':
                return base + 'noFace';
            default:
                return base + 'alignFace';
        }
    }

    /** Directions to move, as the person sees them on the (mirrored) viewfinder. */
    get screenMoves(): FrameDirection[] {
        if (this.verdict?.state !== 'center') return [];
        const moves: FrameDirection[] = [];
        if (this.verdict.moveX) moves.push(this.mirror ? OPPOSITE[this.verdict.moveX] : this.verdict.moveX);
        if (this.verdict.moveY) moves.push(this.verdict.moveY);
        return moves;
    }

    /** Arrows drawn just outside the oval, pointing the way the face has to move on screen. */
    get arrows(): { direction: FrameDirection; icon: string; left: number; top: number }[] {
        const o = this.oval;
        if (!o) return [];
        const gap = 22;
        const place: Record<FrameDirection, { icon: string; left: number; top: number }> = {
            left: { icon: 'arrow_back', left: Math.max(gap, o.cx - o.rx - gap), top: o.cy },
            right: { icon: 'arrow_forward', left: Math.min(o.w - gap, o.cx + o.rx + gap), top: o.cy },
            up: { icon: 'arrow_upward', left: o.cx, top: Math.max(gap, o.cy - o.ry - gap) },
            down: { icon: 'arrow_downward', left: o.cx, top: Math.min(o.h - gap, o.cy + o.ry + gap) },
        };
        return this.screenMoves.map((direction) => ({ direction, ...place[direction] }));
    }

    /** Outline of the dimmed area: the whole viewfinder with the oval cut out. */
    get maskPath(): string {
        const o = this.oval;
        if (!o) return '';
        return `M0 0H${o.w}V${o.h}H0Z ${this.ovalPath}`;
    }

    /** The oval as a path that starts at its top, so the progress stroke fills clockwise from 12 o'clock. */
    get ovalPath(): string {
        const o = this.oval;
        if (!o) return '';
        return `M${o.cx} ${o.cy - o.ry}A${o.rx} ${o.ry} 0 1 1 ${o.cx - 0.01} ${o.cy - o.ry}Z`;
    }

    async startCamera(): Promise<void> {
        if (this.disabled || !this.modelsReady || this.capturing || this.cameraStarting || this.streamActive) return;
        this.cameraStarting = true;
        this.cameraBlocked = false;
        this.captureSuccess = false;
        this.verdict = null;
        this.detectionFailed = false;
        this._cdr.markForCheck();

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
                audio: false,
            });
            if (this.destroyed) {
                stream.getTracks().forEach((t) => t.stop());
                return;
            }
            this.stream = stream;
            const video = this.videoRef?.nativeElement;
            if (!video) throw new Error('Camera preview unavailable');
            video.srcObject = stream;
            video.setAttribute('playsinline', 'true');
            await video.play();
            this.streamActive = true;
            // Bring the whole oval on screen; the viewfinder is taller than the space left under the form.
            this.containerRef?.nativeElement.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            this.clearHoldStill();
            this.lastGoodFrame = null;
            this.lastGoodBox = null;

            const startLoop = () => {
                this.layoutOval();
                if (this.tickInterval) clearInterval(this.tickInterval);
                this.tickInterval = setInterval(() => void this.runTick(), this.tickMs);
                this.connectResizeObserver();
            };

            let started = false;
            const onReady = () => {
                if (started) return;
                started = true;
                startLoop();
            };

            if (video.videoWidth > 0 && video.videoHeight > 0) {
                onReady();
            } else {
                video.addEventListener('loadedmetadata', onReady, { once: true });
                video.addEventListener('playing', onReady, { once: true });
            }
        } catch {
            this.stream?.getTracks().forEach((t) => t.stop());
            this.stream = null;
            this.cameraBlocked = true;
            this.captureError.emit('Camera access denied or unavailable');
        } finally {
            this.cameraStarting = false;
            this._cdr.markForCheck();
        }
    }

    private clearHoldStill(): void {
        if (this.holdStillTimeoutRef) {
            clearTimeout(this.holdStillTimeoutRef);
            this.holdStillTimeoutRef = null;
        }
    }

    private stopStream(): void {
        if (this.tickInterval) {
            clearInterval(this.tickInterval);
            this.tickInterval = null;
        }
        if (this.rafRetryRef != null) {
            cancelAnimationFrame(this.rafRetryRef);
            this.rafRetryRef = null;
        }
        if (this.captureTimeoutRef) {
            clearTimeout(this.captureTimeoutRef);
            this.captureTimeoutRef = null;
        }
        this.clearHoldStill();
        this.disconnectResizeObserver();
        this.stream?.getTracks().forEach((t) => t.stop());
        this.stream = null;
        const video = this.videoRef?.nativeElement;
        if (video) video.srcObject = null;
        this.streamActive = false;
        this.capturing = false;
        this.tickInFlight = false;
        this.captureSuccess = false;
        this.verdict = null;
        this.detectionFailed = false;
        this.oval = null;
        this.lastGoodFrame = null;
        this.lastGoodBox = null;
        this.dimRetryCount = 0;
    }

    private beginCapture(): void {
        if (this.capturing) return;
        const frame = this.lastGoodFrame;
        const box = this.lastGoodBox;
        if (!frame || !box) return;

        this.capturing = true;
        this.captureSuccess = true;
        this.clearHoldStill();
        if (this.tickInterval) {
            clearInterval(this.tickInterval);
            this.tickInterval = null;
        }
        this._cdr.markForCheck();

        const finalize = () => {
            const crop = faceCenteredCrop(box, frame.width, frame.height);
            const out = document.createElement('canvas');
            out.width = crop.width;
            out.height = crop.height;
            out.getContext('2d')?.drawImage(
                frame,
                crop.x,
                crop.y,
                crop.width,
                crop.height,
                0,
                0,
                crop.width,
                crop.height
            );
            const dataUrl = out.toDataURL('image/jpeg', 0.92);
            const comma = dataUrl.indexOf(',');
            const base64 = comma === -1 ? '' : dataUrl.slice(comma + 1);
            this.stopStream();
            this.captured.emit({ dataUrl, base64 });
            this._cdr.markForCheck();
        };

        if (this.captureSuccessFeedbackMs > 0) {
            this.captureTimeoutRef = setTimeout(() => {
                this.captureTimeoutRef = null;
                finalize();
            }, this.captureSuccessFeedbackMs);
        } else {
            finalize();
        }
    }

    private armHoldStill(): void {
        if (this.holdStillTimeoutRef || this.capturing) return;
        this.holdStillTimeoutRef = setTimeout(() => {
            this.holdStillTimeoutRef = null;
            this.beginCapture();
        }, this.holdStillMs);
    }

    private connectResizeObserver(): void {
        const el = this.containerRef?.nativeElement;
        if (!el || typeof ResizeObserver === 'undefined') return;
        this.disconnectResizeObserver();
        this.resizeObserver = new ResizeObserver(() => this.layoutOval());
        this.resizeObserver.observe(el);
    }

    private disconnectResizeObserver(): void {
        this.resizeObserver?.disconnect();
        this.resizeObserver = null;
    }

    /** Places the guide oval over the video, following the same cover crop the browser applies. */
    private layoutOval(): void {
        const container = this.containerRef?.nativeElement;
        const video = this.videoRef?.nativeElement;
        if (!container || !video?.videoWidth || !video.videoHeight) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (!w || !h) return;
        const { scale, ox, oy } = coverLayout(w, h, video.videoWidth, video.videoHeight);
        const guide = getCenterAndRadius(video.videoHeight, video.videoWidth);
        this.oval = {
            w,
            h,
            cx: ox + guide.center.x * scale,
            cy: oy + guide.center.y * scale,
            rx: guide.radius.x * scale,
            ry: guide.radius.y * scale,
        };
        this._cdr.markForCheck();
    }

    private setVerdict(verdict: GuideVerdict, frame: HTMLCanvasElement | null, box: Rect | null): void {
        this.detectionFailed = false;
        this.verdict = verdict;
        if (verdict.state === 'ok') {
            this.lastGoodFrame = frame;
            this.lastGoodBox = box;
            this.armHoldStill();
        } else {
            this.clearHoldStill();
            this.lastGoodFrame = null;
            this.lastGoodBox = null;
        }
        if (!this.oval) this.layoutOval();
        this._cdr.markForCheck();
    }

    private async runTick(): Promise<void> {
        const video = this.videoRef?.nativeElement;
        if (!video || this.capturing || this.disabled || this.tickInFlight) return;
        const w = video.videoWidth;
        const h = video.videoHeight;
        if (!w || !h) {
            if (this.dimRetryCount < this.maxDimRetries) {
                this.dimRetryCount += 1;
                this.rafRetryRef = requestAnimationFrame(() => {
                    this.rafRetryRef = null;
                    void this.runTick();
                });
            }
            return;
        }
        this.dimRetryCount = 0;
        this.tickInFlight = true;

        const oval = getCenterAndRadius(h, w);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d')?.drawImage(video, 0, 0, w, h);

        try {
            await this._faceCrop.ensureTfReady();
            if (this.capturing || this.disabled || !this.streamActive) return;

            const detections = await faceapi.detectAllFaces(
                canvas,
                new faceapi.SsdMobilenetv1Options({ minConfidence: DEFAULT_FACE_GUIDE.ssdMinConfidence })
            );

            if (this.capturing || this.disabled || !this.streamActive) return;

            const largest = detections.reduce<faceapi.FaceDetection | null>(
                (best, cur) => (!best || cur.box.width * cur.box.height > best.box.width * best.box.height ? cur : best),
                null
            );
            const faceBox: Rect | null = largest
                ? { x: largest.box.x, y: largest.box.y, width: largest.box.width, height: largest.box.height }
                : null;

            this.setVerdict(evaluateGuidedFrame({ oval, faceBox }), canvas, faceBox);
        } catch {
            this.clearHoldStill();
            this.lastGoodFrame = null;
            this.lastGoodBox = null;
            this.verdict = null;
            this.detectionFailed = true;
            this._cdr.markForCheck();
        } finally {
            this.tickInFlight = false;
        }
    }
}
