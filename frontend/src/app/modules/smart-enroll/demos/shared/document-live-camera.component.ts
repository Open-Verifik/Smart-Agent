import {
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    OnDestroy,
    OnInit,
    computed,
    input,
    output,
    signal,
    viewChild,
} from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import {
    DOCUMENT_GUIDE,
    documentGuideRect,
    advanceHold,
    inspectDocumentFrame,
    expandRect,
    toGrayFrame,
    type DocumentVerdict,
    type GrayFrame,
    type HoldState,
} from '../services/document-guided-capture.service';
import { coverLayout, type Rect } from '../services/face-guided-capture.service';

type CameraState = 'starting' | 'live' | 'blocked' | 'captured';

const STATUS_KEYS: Record<DocumentVerdict, string> = {
    searching: 'fitDocument',
    dark: 'moreLight',
    glare: 'avoidGlare',
    moving: 'holdStill',
    blurry: 'focusDocument',
    ok: 'holdStill',
};

/**
 * Live camera for an ID document. Takes the photo by itself once the document fills the guide and is
 * still and sharp. The shutter button stays available for documents the automatic capture misses.
 */
@Component({
    selector: 'app-document-live-camera',
    standalone: true,
    imports: [TranslocoModule],
    templateUrl: './document-live-camera.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'block w-full' },
})
export class DocumentLiveCameraComponent implements OnInit, OnDestroy {
    /** Good time, added up, before the photo is taken. Small movements pause it and do not restart it. */
    readonly holdMs = input<number>(DOCUMENT_GUIDE.holdMs);
    readonly tickMs = input(130);

    readonly captured = output<{ dataUrl: string; base64: string }>();

    private readonly _video = viewChild.required<ElementRef<HTMLVideoElement>>('video');
    private readonly _view = viewChild.required<ElementRef<HTMLDivElement>>('view');

    readonly state = signal<CameraState>('starting');
    readonly verdict = signal<DocumentVerdict>('searching');
    readonly viewSize = signal<{ width: number; height: number } | null>(null);
    /** Share of the hold time already added up, from 0 to 100. */
    readonly progress = signal(0);

    readonly guide = computed<Rect | null>(() => {
        const size = this.viewSize();
        return size ? documentGuideRect(size.width, size.height) : null;
    });

    readonly statusKey = computed(
        () => `smartEnrollDemos.documentLiveness.camera.${STATUS_KEYS[this.verdict()]}`
    );

    /** State names shared with the selfie camera, which drive the ring colors and animations. */
    readonly viewState = computed(() => {
        if (this.state() === 'captured') return 'captured';
        if (this.state() !== 'live') return 'idle';
        // Once the count has started, a frame that moves does not take the green frame away.
        if (this.verdict() === 'ok' || (this.progress() > 0 && this._waits(this.verdict()))) return 'ok';
        return this.verdict() === 'searching' ? 'searching' : 'adjust';
    });

    readonly guidePath = computed(() => {
        const g = this.guide();
        if (!g) return '';
        const r = g.width * 0.04;
        const arc = (x: number, y: number) => `A${r} ${r} 0 0 1 ${x} ${y}`;
        return (
            `M${g.x + g.width / 2} ${g.y}H${g.x + g.width - r}${arc(g.x + g.width, g.y + r)}` +
            `V${g.y + g.height - r}${arc(g.x + g.width - r, g.y + g.height)}` +
            `H${g.x + r}${arc(g.x, g.y + g.height - r)}V${g.y + r}${arc(g.x + r, g.y)}Z`
        );
    });

    readonly maskPath = computed(() => {
        const size = this.viewSize();
        return size ? `M0 0H${size.width}V${size.height}H0Z ${this.guidePath()}` : '';
    });

    private _stream: MediaStream | null = null;
    private _tick: ReturnType<typeof setInterval> | null = null;
    private _finish: ReturnType<typeof setTimeout> | null = null;
    private _resize: ResizeObserver | null = null;
    private _previous: GrayFrame | null = null;
    private _hold: HoldState = { heldMs: 0, lostMs: 0 };
    private _lastTick = 0;
    /** The sharpest good frame seen while counting. It is the photo that is kept. */
    private _best: { canvas: HTMLCanvasElement; sharpness: number } | null = null;
    private _destroyed = false;
    private readonly _analysis = document.createElement('canvas');

    ngOnInit(): void {
        void this.start();
    }

    ngOnDestroy(): void {
        this._destroyed = true;
        if (this._finish) clearTimeout(this._finish);
        this._stop();
    }

    async start(): Promise<void> {
        this.state.set('starting');
        this.verdict.set('searching');
        this._previous = null;
        this._resetHold();
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } },
                audio: false,
            });
            if (this._destroyed) {
                stream.getTracks().forEach((track) => track.stop());
                return;
            }
            this._stream = stream;
            const video = this._video().nativeElement;
            video.srcObject = stream;
            await video.play();
            if (this._destroyed) return;
            this._watchSize();
            this.state.set('live');
            // On a phone the frame and the shutter start below the fold.
            this._view().nativeElement.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            this._tick = setInterval(() => this._analyze(), this.tickMs());
        } catch {
            if (this._destroyed) return;
            this._stop();
            this.state.set('blocked');
        }
    }

    /** Takes the photo now, from the shutter button. */
    capture(): void {
        const photo = this._snapshot();
        if (photo) this._finishWith(photo);
    }

    private _waits(verdict: DocumentVerdict): boolean {
        return verdict === 'moving' || verdict === 'blurry';
    }

    private _resetHold(): void {
        this._hold = { heldMs: 0, lostMs: 0 };
        this._lastTick = 0;
        this._best = null;
        this.progress.set(0);
    }

    /** The guide and its margin, as the camera sees them now. */
    private _snapshot(): HTMLCanvasElement | null {
        const source = this._guideInVideo();
        if (this.state() !== 'live' || !source) return null;
        const video = this._video().nativeElement;
        const crop = expandRect(source, DOCUMENT_GUIDE.cropMarginRatio, video.videoWidth, video.videoHeight);
        const photo = document.createElement('canvas');
        photo.width = crop.width;
        photo.height = crop.height;
        photo
            .getContext('2d')
            ?.drawImage(video, crop.x, crop.y, crop.width, crop.height, 0, 0, crop.width, crop.height);
        return photo;
    }

    private _finishWith(photo: HTMLCanvasElement): void {
        const video = this._video().nativeElement;
        const dataUrl = photo.toDataURL('image/jpeg', 0.92);
        this.progress.set(100);

        video.pause();
        this._stop(false);
        this.state.set('captured');
        this._finish = setTimeout(() => {
            this.captured.emit({ dataUrl, base64: dataUrl.slice(dataUrl.indexOf(',') + 1) });
        }, 600);
    }

    private _stop(clearVideo = true): void {
        if (this._tick) clearInterval(this._tick);
        this._tick = null;
        this._resize?.disconnect();
        this._resize = null;
        this._stream?.getTracks().forEach((track) => track.stop());
        this._stream = null;
        if (clearVideo) this._video().nativeElement.srcObject = null;
    }

    private _watchSize(): void {
        const view = this._view().nativeElement;
        const measure = () => this.viewSize.set({ width: view.clientWidth, height: view.clientHeight });
        measure();
        this._resize = new ResizeObserver(measure);
        this._resize.observe(view);
    }

    /** The on-screen guide in camera pixels, undoing the crop that object-fit: cover applies. */
    private _guideInVideo(): Rect | null {
        const video = this._video().nativeElement;
        const guide = this.guide();
        const size = this.viewSize();
        if (!guide || !size || !video.videoWidth) return null;
        const { scale, ox, oy } = coverLayout(size.width, size.height, video.videoWidth, video.videoHeight);
        return {
            x: (guide.x - ox) / scale,
            y: (guide.y - oy) / scale,
            width: guide.width / scale,
            height: guide.height / scale,
        };
    }

    private _analyze(): void {
        const source = this._guideInVideo();
        if (this.state() !== 'live' || !source) return;
        const video = this._video().nativeElement;
        const area = expandRect(source, DOCUMENT_GUIDE.cropMarginRatio, video.videoWidth, video.videoHeight);
        const scale = DOCUMENT_GUIDE.analysisWidth / source.width;
        const width = Math.round(area.width * scale);
        const height = Math.round(area.height * scale);
        if (this._analysis.width !== width || this._analysis.height !== height) {
            this._analysis.width = width;
            this._analysis.height = height;
        }
        const context = this._analysis.getContext('2d', { willReadFrequently: true });
        if (!context) return;
        context.drawImage(video, area.x, area.y, area.width, area.height, 0, 0, width, height);

        const frame = toGrayFrame(context.getImageData(0, 0, width, height));
        const guide: Rect = {
            x: (source.x - area.x) * scale,
            y: (source.y - area.y) * scale,
            width: source.width * scale,
            height: source.height * scale,
        };
        const { verdict, sharpness } = inspectDocumentFrame(frame, guide, this._previous);
        this._previous = frame;
        this.verdict.set(verdict);

        const now = performance.now();
        // A tab that was in the background must not count as time well framed.
        const elapsed = this._lastTick ? Math.min(now - this._lastTick, this.tickMs() * 2) : this.tickMs();
        this._lastTick = now;
        this._hold = advanceHold(this._hold, verdict, elapsed);
        if (!this._hold.heldMs) this._best = null;
        this.progress.set(Math.min(100, (this._hold.heldMs / this.holdMs()) * 100));

        if (verdict !== 'ok') return;
        if (!this._best || sharpness > this._best.sharpness) {
            const canvas = this._snapshot();
            if (canvas) this._best = { canvas, sharpness };
        }
        if (this._hold.heldMs >= this.holdMs() && this._best) this._finishWith(this._best.canvas);
    }
}
