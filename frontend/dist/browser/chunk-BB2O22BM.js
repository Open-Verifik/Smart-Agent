import {
  SeasonalThemeService
} from "./chunk-RVIRKJXS.js";
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  NgZone,
  effect,
  inject,
  input,
  setClassMetadata,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵqueryAdvance,
  ɵɵviewQuerySignal
} from "./chunk-QFOMXKRG.js";

// src/app/shared/components/snowfall/snowfall.component.ts
var _c0 = ["canvas"];
var VerifikSnowfallComponent = class _VerifikSnowfallComponent {
  constructor() {
    this._hostRef = inject(ElementRef);
    this._destroyRef = inject(DestroyRef);
    this._ngZone = inject(NgZone);
    this._document = inject(DOCUMENT);
    this.seasonalTheme = inject(SeasonalThemeService);
    this.density = input(74);
    this._canvasRef = viewChild("canvas");
    this._ctx = null;
    this._flakes = [];
    this._width = 0;
    this._height = 0;
    this._rafId = null;
    this._lastTimestamp = 0;
    this._isVisibleInViewport = true;
    this._isContentSkipped = false;
    this._isInitialized = false;
    this._tick = (ts) => {
      if (!this._canAnimate() || !this._ctx) {
        this._rafId = null;
        return;
      }
      if (this._width <= 0 || this._height <= 0) {
        this._resizeCanvas();
      }
      const dt = this._lastTimestamp ? Math.min((ts - this._lastTimestamp) / 1e3, 0.05) : 0.016;
      this._lastTimestamp = ts;
      const w = this._width;
      const h = this._height;
      if (w > 0 && h > 0) {
        const scheme = this.seasonalTheme.resolvedScheme();
        this._ctx.clearRect(0, 0, w, h);
        for (const f of this._flakes) {
          f.y += f.vy * dt;
          f.x += Math.sin(ts / 1e3 * f.driftFreq + f.phase) * f.driftAmp * dt;
          if (f.y - f.r > h) {
            f.y = -f.r * 2;
            f.x = Math.random() * w;
          }
          if (f.x < -10) {
            f.x = w + 10;
          } else if (f.x > w + 10) {
            f.x = -10;
          }
          if (scheme === "light") {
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
    effect(() => {
      this.seasonalTheme.snowActive();
      this.seasonalTheme.resolvedScheme();
      if (this._isInitialized) {
        this._ngZone.runOutsideAngular(() => this._syncAnimationState());
      }
    });
  }
  ngAfterViewInit() {
    const canvasEl = this._canvasRef()?.nativeElement;
    if (!canvasEl) {
      return;
    }
    try {
      this._ctx = canvasEl.getContext("2d");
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
  _bindLifecycleObservers() {
    const hostEl = this._hostRef.nativeElement;
    if (typeof ResizeObserver !== "undefined") {
      const resizeObserver = new ResizeObserver(() => {
        this._resizeCanvas();
        if (this._flakes.length === 0) {
          this._seedFlakes();
        }
      });
      resizeObserver.observe(hostEl);
      this._destroyRef.onDestroy(() => resizeObserver.disconnect());
    }
    if (typeof IntersectionObserver !== "undefined") {
      const intersectionObserver = new IntersectionObserver((entries) => {
        this._isVisibleInViewport = entries.some((entry) => entry.isIntersecting);
        this._syncAnimationState();
      }, { threshold: 0 });
      intersectionObserver.observe(hostEl);
      this._destroyRef.onDestroy(() => intersectionObserver.disconnect());
    }
    const onContentVisibility = (event) => {
      const skipped = event.skipped;
      this._isContentSkipped = Boolean(skipped);
      this._syncAnimationState();
    };
    hostEl.addEventListener("contentvisibilityautostatechange", onContentVisibility);
    this._destroyRef.onDestroy(() => hostEl.removeEventListener("contentvisibilityautostatechange", onContentVisibility));
    const onVisibilityChange = () => {
      this._syncAnimationState();
    };
    this._document.addEventListener("visibilitychange", onVisibilityChange);
    this._destroyRef.onDestroy(() => {
      this._document.removeEventListener("visibilitychange", onVisibilityChange);
      this._stopLoop(false);
    });
  }
  _resizeCanvas() {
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
  _seedFlakes() {
    const width = this._width || 1e3;
    const height = this._height || 700;
    const count = this.density();
    this._flakes = Array.from({ length: count }, (_, idx) => {
      const layer = idx % 3;
      const tint = idx % 5 === 0 ? "blue" : idx % 3 === 0 ? "sky" : "snow";
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: layer === 0 ? 1.5 + Math.random() * 1 : layer === 1 ? 2.2 + Math.random() * 1.25 : 3.1 + Math.random() * 1.35,
        vy: layer === 0 ? 16 + Math.random() * 12 : layer === 1 ? 26 + Math.random() * 16 : 36 + Math.random() * 18,
        driftAmp: 10 + Math.random() * 16,
        driftFreq: 0.4 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        alpha: layer === 0 ? 0.55 + Math.random() * 0.25 : layer === 1 ? 0.68 + Math.random() * 0.22 : 0.78 + Math.random() * 0.2,
        tint
      };
    });
  }
  _flakeFillStyle(flake, scheme) {
    if (scheme === "dark") {
      if (flake.tint === "blue") {
        return `rgba(147, 197, 253, ${flake.alpha * 0.74})`;
      }
      if (flake.tint === "sky") {
        return `rgba(186, 230, 253, ${flake.alpha * 0.86})`;
      }
      return `rgba(241, 245, 249, ${flake.alpha * 0.82})`;
    }
    if (flake.tint === "blue") {
      return `rgba(59, 130, 246, ${flake.alpha * 0.44})`;
    }
    if (flake.tint === "sky") {
      return `rgba(14, 165, 233, ${flake.alpha * 0.54})`;
    }
    return `rgba(56, 189, 248, ${flake.alpha * 0.48})`;
  }
  _canAnimate() {
    return this.seasonalTheme.snowActive() && !this._document.hidden && this._isVisibleInViewport && !this._isContentSkipped;
  }
  _syncAnimationState() {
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
  _stopLoop(clearCanvas) {
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    this._lastTimestamp = 0;
    if (clearCanvas && this._ctx && this._width > 0 && this._height > 0) {
      this._ctx.clearRect(0, 0, this._width, this._height);
    }
  }
  static {
    this.\u0275fac = function VerifikSnowfallComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VerifikSnowfallComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VerifikSnowfallComponent, selectors: [["verifik-snowfall"]], viewQuery: function VerifikSnowfallComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._canvasRef, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { density: [1, "density"] }, decls: 2, vars: 0, consts: [["canvas", ""], ["aria-hidden", "true", 1, "pointer-events-none", "block", "h-full", "w-full", "select-none"]], template: function VerifikSnowfallComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "canvas", 1, 0);
      }
    }, styles: ["\n\n[_nghost-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: block;\n  overflow: hidden;\n  pointer-events: none;\n}\n/*# sourceMappingURL=snowfall.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VerifikSnowfallComponent, [{
    type: Component,
    args: [{ selector: "verifik-snowfall", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
        <canvas
            #canvas
            aria-hidden="true"
            class="pointer-events-none block h-full w-full select-none"
        ></canvas>
    `, styles: ["/* angular:styles/component:scss;4a02ebcaae828f50fc6700c6688a8656579af7afe66e4c2071d2ad62ecbc64a9;/private/tmp/promote-wave/Smart-Agent-dev-dist/frontend/src/app/shared/components/snowfall/snowfall.component.ts */\n:host {\n  position: absolute;\n  inset: 0;\n  display: block;\n  overflow: hidden;\n  pointer-events: none;\n}\n/*# sourceMappingURL=snowfall.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VerifikSnowfallComponent, { className: "VerifikSnowfallComponent", filePath: "src/app/shared/components/snowfall/snowfall.component.ts", lineNumber: 58 });
})();

export {
  VerifikSnowfallComponent
};
//# sourceMappingURL=chunk-BB2O22BM.js.map
