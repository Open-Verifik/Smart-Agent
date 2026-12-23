import { DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    ElementRef,
    NgZone,
    OnInit,
    booleanAttribute,
    computed,
    inject,
    input,
    model,
    output,
    signal,
    viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';
import { normalizeToSupportedLang } from 'app/core/transloco/initial-language.util';
import type { SupportedAppLang } from 'app/core/transloco/initial-language.util';
import { faceCenteredCrop } from 'app/modules/smart-enroll/demos/services/face-guided-capture.service';
import { FACE_TRIANGLES } from './core/canonical-face.data';
import {
    type FaceMesh,
    GUIDE_FACE,
    drawFaceMesh,
    meshFromLandmarks,
    prepareCanvas,
} from './core/face-mesh.renderer';
import { FaceTracker } from './core/face-tracker';
import type { Point2 } from './core/head-pose.util';
import {
    type LivenessFailure,
    type LivenessHint,
    type LivenessMetrics,
    type LivenessMode,
    type LivenessPose,
    type LivenessState,
    Liveness3dEngine,
} from './core/liveness-3d.engine';
import { LIVENESS_3D_I18N, type Liveness3dKey } from './liveness-3d.i18n';

export interface Liveness3dResult {
    /** Mirrored JPEG data URLs, held in memory only. */
    poses: { pose: LivenessPose; image: string }[];
    metrics: LivenessMetrics;
}

/** The front-facing photo, not mirrored and cut around the face, ready to send to the API. */
export interface Liveness3dPhoto {
    dataUrl: string;
    base64: string;
}

type View = 'intro' | 'camera' | 'success' | 'problem';

/** As shown on screen, which matches the mirrored preview. */
const STEP_ORDER: readonly LivenessPose[] = ['left', 'center', 'right'];
const MODE_STORAGE_KEY = 'verifik.livenessCaptureMode';
const RING_TICKS = 90;
const SNAPSHOT_SIZE = 240;
const FACE_POINTS = 468;
/** Lets the last pose finish its animation before the result appears. */
const FINISH_MS = 900;

/**
 * Guided 3D liveness check: look ahead, then turn to each side in a random order.
 * In 2D mode the same screen asks for the front pose only.
 *
 * Everything runs in the browser. It is a demo and not yet part of any verification flow:
 * a client-side pass must never be trusted as proof on its own.
 */
@Component({
    selector: 'app-liveness-3d',
    standalone: true,
    imports: [DecimalPipe],
    templateUrl: './liveness-3d.component.html',
    styleUrl: './liveness-3d.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { '[class.is-embedded]': 'embedded()' },
})
export class Liveness3dComponent implements OnInit {
    /** 3D is the default. The person's last choice is remembered on this device. */
    readonly mode = model<LivenessMode>(readStoredMode());
    /** For use inside another screen: no card or intro, and the camera opens right away. */
    readonly embedded = input(false, { transform: booleanAttribute });

    /** The front photo, sent once the whole check has passed. */
    readonly captured = output<Liveness3dPhoto>();
    readonly completed = output<Liveness3dResult>();
    readonly failed = output<LivenessFailure>();

    private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly _zone = inject(NgZone);
    private readonly _transloco = inject(TranslocoService);

    private readonly _video = viewChild<ElementRef<HTMLVideoElement>>('video');
    private readonly _ring = viewChild<ElementRef<HTMLCanvasElement>>('ring');
    private readonly _overlay = viewChild<ElementRef<HTMLCanvasElement>>('overlay');
    private readonly _guide = viewChild<ElementRef<HTMLCanvasElement>>('guide');
    private readonly _stage = viewChild<ElementRef<HTMLCanvasElement>>('stage');

    readonly modes: readonly LivenessMode[] = ['3d', '2d'];
    readonly view = signal<View>('intro');
    readonly ready = signal(false);
    readonly result = signal<Liveness3dResult | null>(null);
    readonly problem = signal<{ title: Liveness3dKey; body: Liveness3dKey }>({
        title: 'failedTitle',
        body: 'timeout',
    });

    private readonly _pose = signal<LivenessPose>('center');
    private readonly _hint = signal<LivenessHint | null>(null);
    private readonly _captured = signal<readonly LivenessPose[]>([]);
    private readonly _lang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });

    readonly copy = computed(
        () => LIVENESS_3D_I18N[(normalizeToSupportedLang(this._lang()) ?? 'en') as SupportedAppLang]
    );
    readonly instruction = computed(() =>
        this.ready() ? this.copy()[this._pose()] : this.copy().loading
    );
    readonly hint = computed(() => {
        const stepCount = this.mode() === '2d' ? 1 : STEP_ORDER.length;
        if (!this.ready() || this._captured().length === stepCount) return '';
        const hint = this._hint();
        if (hint) return this.copy()[hint];
        return this._pose() === 'center' ? '' : this.copy().keepTurning;
    });
    readonly successBody = computed(() => {
        const copy = this.copy();
        if (this.embedded()) return copy.capturedBody;
        return (this.result()?.poses.length ?? 0) > 1 ? copy.successBody : copy.successBody2d;
    });
    /** The result, when it has turns to show. A 2D capture has the front pose only. */
    readonly turnsResult = computed(() => {
        const result = this.result();
        return result && result.poses.length > 1 ? result : null;
    });
    readonly steps = computed(() =>
        STEP_ORDER.map((pose) => ({
            pose,
            label: this.poseLabel(pose),
            done: this._captured().includes(pose),
            active: this.ready() && this._pose() === pose,
        }))
    );

    private _tracker: Promise<FaceTracker> | null = null;
    private _stream: MediaStream | null = null;
    private _engine = new Liveness3dEngine();
    private _state: LivenessState | null = null;
    /** Changes on every start, so work left over from an earlier attempt can tell and stop. */
    private _run = 0;
    private _raf = 0;
    private _destroyed = false;
    private _reduceMotion = false;

    private _lastVideoTime = -1;
    private _brightness = 255;
    private _brightnessAt = -Infinity;
    private _probe: CanvasRenderingContext2D | null = null;
    private _shownProgress = 0;
    private _flashAt = -Infinity;
    private _poseSince = 0;
    private _finishAt = 0;
    private _poses: Liveness3dResult['poses'] = [];
    private _front: Liveness3dPhoto | null = null;
    private _faceMesh: FaceMesh = GUIDE_FACE;
    private _tint: [number, number, number] = [38, 66, 255];
    private _done: [number, number, number] = [5, 150, 105];

    private _ringBase = 0.18;

    private _drag: { x: number; y: number } | null = null;
    private _spin = { yaw: 0, pitch: 0, idleSince: 0 };

    constructor() {
        this._reduceMotion =
            typeof matchMedia === 'function' &&
            matchMedia('(prefers-reduced-motion: reduce)').matches;
        // Load ahead of time so the check starts quickly. A failure shows up on start().
        this._loadTracker().catch(() => undefined);
        this._zone.runOutsideAngular(() => {
            this._raf = requestAnimationFrame(this._tick);
        });
        inject(DestroyRef).onDestroy(() => {
            this._destroyed = true;
            this._run++;
            cancelAnimationFrame(this._raf);
            this._stopCamera();
            this._tracker?.then((tracker) => tracker.close()).catch(() => undefined);
        });
    }

    ngOnInit(): void {
        if (this.embedded()) void this.start();
    }

    setMode(mode: LivenessMode): void {
        if (mode === this.mode()) return;
        this.mode.set(mode);
        try {
            localStorage.setItem(MODE_STORAGE_KEY, mode);
        } catch {
            // Private browsing: the choice lasts for this visit only.
        }
        // Keep the camera open and begin the check again under the new rules.
        if (this.view() === 'camera' && !this._finishAt) this._resetCheck();
    }

    poseLabel(pose: LivenessPose): string {
        const copy = this.copy();
        return { center: copy.stepCenter, left: copy.stepLeft, right: copy.stepRight }[pose];
    }

    async start(): Promise<void> {
        const run = ++this._run;
        this._stopCamera();
        this._resetCheck();
        this._lastVideoTime = -1;
        this.result.set(null);
        this.ready.set(false);
        this.view.set('camera');

        try {
            const [stream] = await Promise.all([this._openCamera(run), this._loadTracker()]);
            if (run !== this._run) return;
            const video = this._video()?.nativeElement;
            if (!video) throw new Error('Video element is missing');
            video.srcObject = stream;
            await video.play();
            if (run !== this._run) return;
            this._poseSince = performance.now();
            this.ready.set(true);
        } catch (error) {
            if (run !== this._run) return;
            const name = error instanceof DOMException ? error.name : '';
            if (name === 'NotAllowedError' || name === 'SecurityError') {
                this._showProblem('cameraBlockedTitle', 'cameraBlocked');
            } else if (name === 'NotFoundError' || name === 'OverconstrainedError') {
                this._showProblem('cameraBlockedTitle', 'cameraMissing');
            } else {
                this._showProblem('loadFailedTitle', 'loadFailed');
            }
        }
    }

    private _resetCheck(): void {
        this._engine = new Liveness3dEngine(Math.random, this.mode());
        this._state = null;
        this._poses = [];
        this._front = null;
        this._shownProgress = 0;
        this._finishAt = 0;
        this._poseSince = performance.now();
        this._pose.set('center');
        this._hint.set(null);
        this._captured.set([]);
    }

    dragStart(event: PointerEvent): void {
        (event.target as HTMLElement).setPointerCapture(event.pointerId);
        this._drag = { x: event.clientX, y: event.clientY };
    }

    dragMove(event: PointerEvent): void {
        if (!this._drag) return;
        const limit = (value: number, max: number) => Math.max(-max, Math.min(max, value));
        this._spin.yaw = limit(this._spin.yaw + (event.clientX - this._drag.x) * 0.012, 1.2);
        this._spin.pitch = limit(this._spin.pitch + (event.clientY - this._drag.y) * 0.008, 0.6);
        this._drag = { x: event.clientX, y: event.clientY };
    }

    dragEnd(): void {
        this._drag = null;
        this._spin.idleSince = performance.now();
    }

    private _loadTracker(): Promise<FaceTracker> {
        this._tracker ??= FaceTracker.create().catch((error) => {
            this._tracker = null;
            throw error;
        });
        return this._tracker;
    }

    private async _openCamera(run: number): Promise<MediaStream> {
        if (!navigator.mediaDevices?.getUserMedia) {
            throw new DOMException('No camera support', 'NotFoundError');
        }
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
            audio: false,
        });
        if (run !== this._run) {
            stream.getTracks().forEach((track) => track.stop());
            return stream;
        }
        this._stream = stream;
        return stream;
    }

    private _stopCamera(): void {
        this._stream?.getTracks().forEach((track) => track.stop());
        this._stream = null;
        this.ready.set(false);
    }

    private _showProblem(title: Liveness3dKey, body: Liveness3dKey): void {
        this._run++;
        this._stopCamera();
        this.problem.set({ title, body });
        this.view.set('problem');
    }

    private readonly _tick = (now: number): void => {
        if (this._destroyed) return;
        this._raf = requestAnimationFrame(this._tick);
        this._readColors();
        const view = this.view();
        if (view === 'camera') this._tickCamera(now);
        else if (view === 'intro') this._tickIntro(now);
        else if (view === 'success') this._tickResult(now);
    };

    private _tickIntro(now: number): void {
        const canvas = this._stage()?.nativeElement;
        if (!canvas) return;
        const yaw = this._reduceMotion ? 0.35 : Math.sin(now / 1100) * 0.62;
        drawFaceMesh(canvas, GUIDE_FACE, yaw, 0.04, this._tint);
    }

    private _tickResult(now: number): void {
        const canvas = this._stage()?.nativeElement;
        if (!canvas) return;
        if (!this._drag && !this._reduceMotion && now - this._spin.idleSince > 1200) {
            this._spin.yaw += (Math.sin(now / 1400) * 0.6 - this._spin.yaw) * 0.04;
            this._spin.pitch *= 0.96;
        }
        drawFaceMesh(canvas, this._faceMesh, this._spin.yaw, this._spin.pitch, this._tint);
    }

    private _tickCamera(now: number): void {
        const video = this._video()?.nativeElement;
        if (this.ready() && video && !this._finishAt) this._analyse(video, now);
        if (this.view() !== 'camera') return;

        const target = this._state?.progress ?? 0;
        this._shownProgress += (target - this._shownProgress) * 0.25;
        this._drawRing(now);
        this._drawGuide(now);
        if (this._finishAt && now >= this._finishAt) this._finish(now);
    }

    private _analyse(video: HTMLVideoElement, now: number): void {
        if (!video.videoWidth || video.currentTime === this._lastVideoTime) return;
        this._lastVideoTime = video.currentTime;
        const run = this._run;
        void this._tracker?.then((tracker) => {
            // The tracker is already loaded, so this runs right after the current task.
            if (run !== this._run || this._finishAt || !this._stream) return;
            this._readFrame(tracker, video, now);
        });
    }

    private _readFrame(tracker: FaceTracker, video: HTMLVideoElement, now: number): void {
        let face: ReturnType<FaceTracker['track']>;
        try {
            face = tracker.track(video, now);
        } catch {
            this._tracker = null;
            tracker.close();
            this._showProblem('loadFailedTitle', 'loadFailed');
            return;
        }

        const { videoWidth: w, videoHeight: h } = video;
        const side = Math.min(w, h);
        const points: Point2[] = face.landmarks.slice(0, FACE_POINTS).map((p) => ({
            x: (p.x * w - (w - side) / 2) / side,
            y: (p.y * h - (h - side) / 2) / side,
        }));
        const box = faceBox(face.landmarks, w, h);
        const state = this._engine.update({
            timeMs: now,
            faceCount: face.faceCount,
            faceSidePx: box ? Math.min(box.width, box.height) : undefined,
            points,
            yaw: face.yaw,
            pitch: face.pitch,
            brightness: this._readBrightness(video, now),
        });
        this._state = state;
        this._drawOverlay(points, now);

        if (state.restarted) {
            this._poses = [];
            this._front = null;
            this._shownProgress = 0;
        }
        if (state.pose !== this._pose()) {
            this._pose.set(state.pose);
            this._poseSince = now;
        }
        this._hint.set(state.hint);
        this._captured.set(state.captured);

        if (state.justCaptured) {
            this._flashAt = now;
            this._shownProgress = 0;
            navigator.vibrate?.(25);
            const frame = this._snapshot(video);
            this._poses.push({
                pose: state.justCaptured,
                image: frame.canvas.toDataURL('image/jpeg', 0.85),
            });
            if (state.justCaptured === 'center' && box) {
                this._front = this._capturePhoto(video, box);
                this._faceMesh = this._buildMesh(video, face.landmarks);
            }
        }
        if (state.status === 'passed') this._finishAt = now + FINISH_MS;
        if (state.status === 'failed' && state.failure) {
            const failure = state.failure;
            this._showProblem('failedTitle', failure);
            this._zone.run(() => this.failed.emit(failure));
        }
    }

    private _finish(now: number): void {
        const poses = [...this._poses].sort(
            (a, b) => STEP_ORDER.indexOf(a.pose) - STEP_ORDER.indexOf(b.pose)
        );
        const result = { poses, metrics: this._engine.metrics };
        this._run++;
        this._stopCamera();
        this._spin = { yaw: 0, pitch: 0, idleSince: now };
        this.result.set(result);
        this.view.set('success');
        const front = this._front;
        this._zone.run(() => {
            if (front) this.captured.emit(front);
            this.completed.emit(result);
        });
    }

    /**
     * The photo the API receives: the camera frame as it is, cut around the face with half a
     * face of room on every side, so a face a little off centre still arrives centred.
     */
    private _capturePhoto(video: HTMLVideoElement, box: FaceBox): Liveness3dPhoto {
        const crop = faceCenteredCrop(box, video.videoWidth, video.videoHeight);
        const canvas = document.createElement('canvas');
        canvas.width = crop.width;
        canvas.height = crop.height;
        canvas
            .getContext('2d')!
            .drawImage(
                video,
                crop.x,
                crop.y,
                crop.width,
                crop.height,
                0,
                0,
                crop.width,
                crop.height
            );
        const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
        return { dataUrl, base64: dataUrl.slice(dataUrl.indexOf(',') + 1) };
    }

    private _snapshot(video: HTMLVideoElement): CanvasRenderingContext2D {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = SNAPSHOT_SIZE;
        const ctx = canvas.getContext('2d')!;
        const side = Math.min(video.videoWidth, video.videoHeight);
        ctx.translate(SNAPSHOT_SIZE, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(
            video,
            (video.videoWidth - side) / 2,
            (video.videoHeight - side) / 2,
            side,
            side,
            0,
            0,
            SNAPSHOT_SIZE,
            SNAPSHOT_SIZE
        );
        return ctx;
    }

    private _buildMesh(
        video: HTMLVideoElement,
        landmarks: ReturnType<FaceTracker['track']>['landmarks']
    ): FaceMesh {
        const canvas = document.createElement('canvas');
        canvas.width = 480;
        canvas.height = Math.round((480 * video.videoHeight) / video.videoWidth);
        const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        return meshFromLandmarks(landmarks, ctx.getImageData(0, 0, canvas.width, canvas.height));
    }

    private _readBrightness(video: HTMLVideoElement, now: number): number {
        if (now - this._brightnessAt < 400) return this._brightness;
        this._brightnessAt = now;
        if (!this._probe) {
            const canvas = document.createElement('canvas');
            canvas.width = canvas.height = 16;
            this._probe = canvas.getContext('2d', { willReadFrequently: true });
        }
        const ctx = this._probe;
        if (!ctx) return this._brightness;
        // The middle of the picture, where the face is.
        const side = Math.min(video.videoWidth, video.videoHeight) * 0.6;
        ctx.drawImage(
            video,
            (video.videoWidth - side) / 2,
            (video.videoHeight - side) / 2,
            side,
            side,
            0,
            0,
            16,
            16
        );
        const { data } = ctx.getImageData(0, 0, 16, 16);
        let sum = 0;
        for (let i = 0; i < data.length; i += 4) {
            sum += data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11;
        }
        this._brightness = sum / 256;
        return this._brightness;
    }

    /** A fine 3D net over the face, brighter for a moment when a pose is captured. */
    private _drawOverlay(points: readonly Point2[], now: number): void {
        const canvas = this._overlay()?.nativeElement;
        if (!canvas) return;
        const { ctx, width, height } = prepareCanvas(canvas);
        if (points.length < FACE_POINTS) return;
        const flash = Math.max(0, 1 - (now - this._flashAt) / 700);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.16 + flash * 0.6})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        for (let t = 0; t < FACE_TRIANGLES.length; t += 3) {
            const a = points[FACE_TRIANGLES[t]];
            const b = points[FACE_TRIANGLES[t + 1]];
            const c = points[FACE_TRIANGLES[t + 2]];
            ctx.moveTo(a.x * width, a.y * height);
            ctx.lineTo(b.x * width, b.y * height);
            ctx.lineTo(c.x * width, c.y * height);
        }
        ctx.stroke();
    }

    /** The preview is mirrored, so the person's left is also left on the screen. */
    private _drawRing(now: number): void {
        const canvas = this._ring()?.nativeElement;
        if (!canvas) return;
        const { ctx, width } = prepareCanvas(canvas);
        const centre = width / 2;
        const inner = width * 0.432;
        const pose = this._pose();
        const captured = this._captured();
        const passed = this._state?.status === 'passed';
        const running = this.ready();
        ctx.lineCap = 'round';
        ctx.lineWidth = 3;

        for (let i = 0; i < RING_TICKS; i++) {
            const angle = (i / RING_TICKS) * Math.PI * 2;
            const x = Math.cos(angle);
            const y = Math.sin(angle);
            const side = x < 0 ? 'left' : 'right';
            // 0 at the middle of the side, 1 at the top and bottom of the ring.
            const spread = Math.abs(Math.atan2(y, Math.abs(x))) / (Math.PI / 2);

            let lit = 0;
            let color = this._tint;
            if (passed || captured.includes(side)) {
                lit = 1;
                color = this._done;
            } else if (running && pose === 'center') {
                lit = this._shownProgress > (i / RING_TICKS + 0.25) % 1 ? 1 : 0;
            } else if (running && pose === side) {
                lit = Math.max(0, Math.min(1, (this._shownProgress * 1.12 - spread) * 7));
            }

            let alpha = this._ringBase + lit * (1 - this._ringBase);
            if (!running && !this._reduceMotion) {
                alpha = 0.12 + 0.5 * Math.max(0, Math.cos(angle - now / 320)) ** 4;
            } else if (lit === 0 && pose === side && !this._reduceMotion) {
                alpha += 0.14 * (1 - spread) * (1 + Math.sin(now / 260));
            }
            const length = width * (0.026 + lit * 0.022);
            ctx.strokeStyle = `rgba(${color.join(', ')}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(centre + x * inner, centre + y * inner);
            ctx.lineTo(centre + x * (inner + length), centre + y * (inner + length));
            ctx.stroke();
        }
    }

    /** Shows the move to copy: a small head that turns the way the person should. */
    private _drawGuide(now: number): void {
        const canvas = this._guide()?.nativeElement;
        if (!canvas || !this.ready()) return;
        const pose = this._pose();
        const passed = this._state?.status === 'passed';
        let yaw = 0;
        if (pose !== 'center' && !passed) {
            const phase = this._reduceMotion ? 0.5 : ((now - this._poseSince) % 1900) / 1900;
            const eased = Math.min(1, Math.sin(phase * Math.PI) * 1.35);
            yaw = eased * 0.75 * (pose === 'left' ? -1 : 1);
        }
        drawFaceMesh(canvas, GUIDE_FACE, yaw, 0.02, passed ? this._done : this._tint);
    }

    private _readColors(): void {
        const dark = !!this._host.nativeElement.closest('.dark');
        this._tint = dark ? [107, 128, 255] : [38, 66, 255];
        this._ringBase = dark ? 0.32 : 0.18;
        this._done = dark ? [52, 211, 153] : [5, 150, 105];
    }
}

type FaceBox = Parameters<typeof faceCenteredCrop>[0];

/** The face's bounding box in camera pixels. */
function faceBox(
    landmarks: ReturnType<FaceTracker['track']>['landmarks'],
    width: number,
    height: number
): FaceBox | null {
    if (landmarks.length < FACE_POINTS) return null;
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < FACE_POINTS; i++) {
        minX = Math.min(minX, landmarks[i].x);
        maxX = Math.max(maxX, landmarks[i].x);
        minY = Math.min(minY, landmarks[i].y);
        maxY = Math.max(maxY, landmarks[i].y);
    }
    return {
        x: minX * width,
        y: minY * height,
        width: (maxX - minX) * width,
        height: (maxY - minY) * height,
    };
}

function readStoredMode(): LivenessMode {
    try {
        return localStorage.getItem(MODE_STORAGE_KEY) === '2d' ? '2d' : '3d';
    } catch {
        return '3d';
    }
}
