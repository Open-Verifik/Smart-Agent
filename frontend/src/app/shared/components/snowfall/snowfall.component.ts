import { DOCUMENT } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    ElementRef,
    effect,
    inject,
    input,
    NgZone,
    viewChild,
} from '@angular/core';
import { SeasonalThemeService } from 'app/core/appearance/seasonal-theme.service';

type FlakeTint = 'snow' | 'sky' | 'blue';

interface SnowFlake {
    x: number;
    y: number;
    r: number;
    vy: number;
    driftAmp: number;
    driftFreq: number;
    phase: number;
    alpha: number;
    tint: FlakeTint;
}

/**
 * Lightweight ambient falling-snow Canvas 2D overlay.
 * Pauses offscreen via IntersectionObserver, document visibility, and content-visibility state,
 * adapts particle contrast automatically between Light and Dark schemes, and never captures pointer events.
 */
@Component({
    selector: 'verifik-snowfall',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <canvas
            #canvas
            aria-hidden="true"
            class="pointer-events-none block h-full w-full select-none"
        ></canvas>
    `,
    styles: [
        `
            :host {
                position: absolute;
                inset: 0;
                display: block;
                overflow: hidden;
                pointer-events: none;
            }
        `,
    ],
})
export class VerifikSnowfallComponent implements AfterViewInit {
    private readonly _hostRef = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly _destroyRef = inject(DestroyRef);
    private readonly _ngZone = inject(NgZone);
    private readonly _document = inject(DOCUMENT);
    readonly seasonalTheme = inject(SeasonalThemeService);

    readonly density = input<number>(74);
    private readonly _canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('canvas');

    private _ctx: CanvasRenderingContext2D | null = null;
    private _flakes: SnowFlake[] = [];
    private _width = 0;
    private _height = 0;
    private _rafId: number | null = null;
    private _lastTimestamp = 0;
    private _isVisibleInViewport = true;
    private _isContentSkipped = false;
    private _isInitialized = false;

    constructor() {
        effect(() => {
            // Track reactive snow state and color scheme changes cleanly outside frame loop setup.
            this.seasonalTheme.snowActive();
            this.seasonalTheme.resolvedScheme();
            if (this._isInitialized) {
                this._ngZone.runOutsideAngular(() => this._syncAnimationState());
            }
        });
    }

    ngAfterViewInit(): void {
        const canvasEl = this._canvasRef()?.nativeElement;
        if (!canvasEl) {
            return;
        }

        try {
            this._ctx = canvasEl.getContext('2d');
        } catch {
            this._ctx = null;
        }

        if (!this._ctx) {
            return;
        }

        this._isInitialized = true;
        this._ngZone.runOutsideAngular(() => {
            this._resizeCanvas();
            this._seedFlakes();
            this._bindLifecycleObservers();
            this._syncAnimationState();
        });
    }

    private _bindLifecycleObservers(): void {
        const hostEl = this._hostRef.nativeElement;

        if (typeof ResizeObserver !== 'undefined') {
            const resizeObserver = new ResizeObserver(() => {
                this._resizeCanvas();
                if (this._flakes.length === 0) {
                    this._seedFlakes();
                }
            });
            resizeObserver.observe(hostEl);
            this._destroyRef.onDestroy(() => resizeObserver.disconnect());
        }

        if (typeof IntersectionObserver !== 'undefined') {
            const intersectionObserver = new IntersectionObserver(
                (entries) => {
                    this._isVisibleInViewport = entries.some((entry) => entry.isIntersecting);
                    this._syncAnimationState();
                },
                { threshold: 0 }
            );
            intersectionObserver.observe(hostEl);
            this._destroyRef.onDestroy(() => intersectionObserver.disconnect());
        }

        const onContentVisibility = (event: Event): void => {
            const skipped = (event as Event & { skipped?: boolean }).skipped;
            this._isContentSkipped = Boolean(skipped);
            this._syncAnimationState();
        };
        hostEl.addEventListener('contentvisibilityautostatechange', onContentVisibility);
        this._destroyRef.onDestroy(() =>
            hostEl.removeEventListener('contentvisibilityautostatechange', onContentVisibility)
        );

        const onVisibilityChange = (): void => {
            this._syncAnimationState();
        };
        this._document.addEventListener('visibilitychange', onVisibilityChange);
        this._destroyRef.onDestroy(() => {
            this._document.removeEventListener('visibilitychange', onVisibilityChange);
            this._stopLoop(false);
        });
    }

    private _resizeCanvas(): void {
        const canvasEl = this._canvasRef()?.nativeElement;
        const hostEl = this._hostRef.nativeElement;
        if (!canvasEl || !this._ctx) {
            return;
        }

        const width = hostEl.clientWidth;
        const height = hostEl.clientHeight;
        if (width <= 0 || height <= 0) {
            this._width = 0;
            this._height = 0;
            return;
        }

        const win = this._document?.defaultView;
        const dpr = Math.min(win?.devicePixelRatio || 1, 2);
        this._width = width;
        this._height = height;
        canvasEl.width = Math.floor(width * dpr);
        canvasEl.height = Math.floor(height * dpr);
        this._ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    private _seedFlakes(): void {
        const width = this._width || 1000;
        const height = this._height || 700;
        const count = this.density();

        this._flakes = Array.from({ length: count }, (_, idx) => {
            const layer = idx % 3;
            const tint: FlakeTint = idx % 5 === 0 ? 'blue' : idx % 3 === 0 ? 'sky' : 'snow';
            return {
                x: Math.random() * width,
                y: Math.random() * height,
                r:
                    layer === 0
                        ? 1.5 + Math.random() * 1.0
                        : layer === 1
                          ? 2.2 + Math.random() * 1.25
                          : 3.1 + Math.random() * 1.35,
                vy:
                    layer === 0
                        ? 16 + Math.random() * 12
                        : layer === 1
                          ? 26 + Math.random() * 16
                          : 36 + Math.random() * 18,
                driftAmp: 10 + Math.random() * 16,
                driftFreq: 0.4 + Math.random() * 0.65,
                phase: Math.random() * Math.PI * 2,
                alpha:
                    layer === 0
                        ? 0.55 + Math.random() * 0.25
                        : layer === 1
                          ? 0.68 + Math.random() * 0.22
                          : 0.78 + Math.random() * 0.2,
                tint,
            };
        });
    }

    private _flakeFillStyle(flake: SnowFlake, scheme: 'light' | 'dark'): string {
        if (scheme === 'dark') {
            if (flake.tint === 'blue') {
                return `rgba(147, 197, 253, ${flake.alpha * 0.74})`;
            }
            if (flake.tint === 'sky') {
                return `rgba(186, 230, 253, ${flake.alpha * 0.86})`;
            }
            return `rgba(241, 245, 249, ${flake.alpha * 0.82})`;
        }

        // Light mode: soft glacial sky/periwinkle snow dots (unstroked) for crisp contrast without bubble outlines.
        if (flake.tint === 'blue') {
            return `rgba(59, 130, 246, ${flake.alpha * 0.44})`;
        }
        if (flake.tint === 'sky') {
            return `rgba(14, 165, 233, ${flake.alpha * 0.54})`;
        }
        return `rgba(56, 189, 248, ${flake.alpha * 0.48})`;
    }

    private _canAnimate(): boolean {
        return (
            this.seasonalTheme.snowActive() &&
            !this._document.hidden &&
            this._isVisibleInViewport &&
            !this._isContentSkipped
        );
    }

    private _syncAnimationState(): void {
        if (!this._ctx) {
            return;
        }

        if (!this._canAnimate()) {
            this._stopLoop(!this.seasonalTheme.snowActive());
            return;
        }

        if (this._rafId === null) {
            this._lastTimestamp = 0;
            this._rafId = requestAnimationFrame(this._tick);
        }
    }

    private _stopLoop(clearCanvas: boolean): void {
        if (this._rafId !== null) {
            cancelAnimationFrame(this._rafId);
            this._rafId = null;
        }
        this._lastTimestamp = 0;

        if (clearCanvas && this._ctx && this._width > 0 && this._height > 0) {
            this._ctx.clearRect(0, 0, this._width, this._height);
        }
    }

    private readonly _tick = (ts: number): void => {
        if (!this._canAnimate() || !this._ctx) {
            this._rafId = null;
            return;
        }

        if (this._width <= 0 || this._height <= 0) {
            this._resizeCanvas();
        }

        const dt = this._lastTimestamp ? Math.min((ts - this._lastTimestamp) / 1000, 0.05) : 0.016;
        this._lastTimestamp = ts;

        const w = this._width;
        const h = this._height;
        if (w > 0 && h > 0) {
            const scheme = this.seasonalTheme.resolvedScheme();
            this._ctx.clearRect(0, 0, w, h);

            for (const f of this._flakes) {
                f.y += f.vy * dt;
                f.x += Math.sin((ts / 1000) * f.driftFreq + f.phase) * f.driftAmp * dt;

                if (f.y - f.r > h) {
                    f.y = -f.r * 2;
                    f.x = Math.random() * w;
                }
                if (f.x < -10) {
                    f.x = w + 10;
                } else if (f.x > w + 10) {
                    f.x = -10;
                }

                if (scheme === 'light') {
                    // Soft frost outer halo behind a crisp icy disc (avoids bubble-ring stroke edges).
                    this._ctx.beginPath();
                    this._ctx.arc(f.x, f.y, f.r * 1.35, 0, Math.PI * 2);
                    this._ctx.fillStyle = `rgba(125, 211, 252, ${f.alpha * 0.24})`;
                    this._ctx.fill();
                }

                this._ctx.beginPath();
                this._ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                this._ctx.fillStyle = this._flakeFillStyle(f, scheme);
                this._ctx.fill();
            }
        }

        this._rafId = requestAnimationFrame(this._tick);
    };
}
