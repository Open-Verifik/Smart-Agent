import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  RangeValueAccessor
} from "./chunk-HJZ4SAGZ.js";
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  NgClass,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-H6CGBOPK.js";

// src/app/modules/smart-enroll/demos/shared/demo-score-slider.component.ts
function DemoScoreSliderComponent_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function DemoScoreSliderComponent_Conditional_7_For_2_Template_button_click_0_listener() {
      const preset_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.emitNumber(preset_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.value === preset_r2 ? "border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-300" : "border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275attribute("aria-pressed", ctx_r2.value === preset_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", preset_r2.toFixed(2), " ");
  }
}
function DemoScoreSliderComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275repeaterCreate(1, DemoScoreSliderComponent_Conditional_7_For_2_Template, 2, 3, "button", 5, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.presets);
  }
}
var DemoScoreSliderComponent = class _DemoScoreSliderComponent {
  constructor() {
    this.inputId = "";
    this.name = "minScore";
    this.label = "";
    this.min = 0.5;
    this.max = 0.75;
    this.step = 0.01;
    this.value = 0.65;
    this.presets = [];
    this.valueChange = new EventEmitter();
  }
  emitNumber(raw) {
    const parsed = typeof raw === "number" ? raw : Number.parseFloat(String(raw));
    if (!Number.isNaN(parsed)) {
      this.valueChange.emit(parsed);
    }
  }
  static {
    this.\u0275fac = function DemoScoreSliderComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DemoScoreSliderComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DemoScoreSliderComponent, selectors: [["app-demo-score-slider"]], inputs: { inputId: "inputId", name: "name", label: "label", min: "min", max: "max", step: "step", value: "value", presets: "presets" }, outputs: { valueChange: "valueChange" }, decls: 8, vars: 17, consts: [[1, "mb-2", "flex", "items-center", "justify-between", "gap-2"], [1, "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-200", 3, "for"], [1, "rounded-md", "bg-blue-50", "px-2", "py-0.5", "font-mono", "text-xs", "font-bold", "tabular-nums", "text-blue-700", "dark:bg-blue-950/60", "dark:text-blue-300"], ["type", "range", 1, "demo-range-input", "w-full", 3, "ngModelChange", "id", "ngModel", "name"], [1, "mt-2.5", "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "rounded-lg", "border", "px-2.5", "py-1", "text-[11px]", "font-medium", "tabular-nums", "transition-colors", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-blue-600", 3, "ngClass"], ["type", "button", 1, "rounded-lg", "border", "px-2.5", "py-1", "text-[11px]", "font-medium", "tabular-nums", "transition-colors", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-blue-600", 3, "click", "ngClass"]], template: function DemoScoreSliderComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "label", 1);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "span", 2);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "input", 3);
        \u0275\u0275listener("ngModelChange", function DemoScoreSliderComponent_Template_input_ngModelChange_6_listener($event) {
          return ctx.emitNumber($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, DemoScoreSliderComponent_Conditional_7_Template, 3, 0, "div", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("for", ctx.inputId);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.label, " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.value.toFixed(2), " ");
        \u0275\u0275advance();
        \u0275\u0275styleProp("--attr-min", ctx.min)("--attr-max", ctx.max)("--control-value", ctx.value);
        \u0275\u0275property("id", ctx.inputId)("ngModel", ctx.value)("name", ctx.name);
        \u0275\u0275attribute("min", ctx.min)("max", ctx.max)("step", ctx.step)("aria-valuetext", ctx.value.toFixed(2));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.presets.length ? 7 : -1);
      }
    }, dependencies: [NgClass, FormsModule, DefaultValueAccessor, RangeValueAccessor, NgControlStatus, NgModel], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DemoScoreSliderComponent, [{
    type: Component,
    args: [{
      selector: "app-demo-score-slider",
      standalone: true,
      imports: [NgClass, FormsModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        <div>
            <div class="mb-2 flex items-center justify-between gap-2">
                <label class="text-xs font-semibold text-stone-800 dark:text-stone-200" [for]="inputId">
                    {{ label }}
                </label>
                <span class="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                    {{ value.toFixed(2) }}
                </span>
            </div>
            <input
                [id]="inputId"
                type="range"
                [attr.min]="min"
                [attr.max]="max"
                [attr.step]="step"
                [attr.aria-valuetext]="value.toFixed(2)"
                [ngModel]="value"
                (ngModelChange)="emitNumber($event)"
                [name]="name"
                [style.--attr-min]="min"
                [style.--attr-max]="max"
                [style.--control-value]="value"
                class="demo-range-input w-full"
            />
            @if (presets.length) {
                <div class="mt-2.5 flex flex-wrap gap-1.5">
                    @for (preset of presets; track preset) {
                        <button
                            type="button"
                            [attr.aria-pressed]="value === preset"
                            (click)="emitNumber(preset)"
                            class="rounded-lg border px-2.5 py-1 text-[11px] font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                            [ngClass]="
                                value === preset
                                    ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-300'
                                    : 'border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300'
                            "
                        >
                            {{ preset.toFixed(2) }}
                        </button>
                    }
                </div>
            }
        </div>
    `
    }]
  }], null, { inputId: [{
    type: Input,
    args: [{ required: true }]
  }], name: [{
    type: Input
  }], label: [{
    type: Input,
    args: [{ required: true }]
  }], min: [{
    type: Input
  }], max: [{
    type: Input
  }], step: [{
    type: Input
  }], value: [{
    type: Input
  }], presets: [{
    type: Input
  }], valueChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DemoScoreSliderComponent, { className: "DemoScoreSliderComponent", filePath: "src/app/modules/smart-enroll/demos/shared/demo-score-slider.component.ts", lineNumber: 60 });
})();

// src/app/modules/smart-enroll/demos/shared/demo-search-mode-toggle.component.ts
function DemoSearchModeToggleComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 3);
    \u0275\u0275listener("click", function DemoSearchModeToggleComponent_For_5_Template_button_click_0_listener() {
      const option_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.modeChange.emit(option_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.mode === option_r2 ? "bg-white text-stone-900 shadow-2xs dark:bg-gray-900 dark:text-white" : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r2.mode === option_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", option_r2, " ");
  }
}
var DemoSearchModeToggleComponent = class _DemoSearchModeToggleComponent {
  constructor() {
    this.modes = ["FAST", "ACCURATE"];
    this.labelId = "";
    this.label = "";
    this.mode = "FAST";
    this.modeChange = new EventEmitter();
  }
  static {
    this.\u0275fac = function DemoSearchModeToggleComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DemoSearchModeToggleComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DemoSearchModeToggleComponent, selectors: [["app-demo-search-mode-toggle"]], inputs: { labelId: "labelId", label: "label", mode: "mode" }, outputs: { modeChange: "modeChange" }, decls: 6, vars: 3, consts: [[1, "mb-2", "block", "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-200", 3, "id"], ["role", "group", 1, "grid", "grid-cols-2", "rounded-xl", "border", "border-stone-200", "bg-stone-100", "p-1", "dark:border-gray-700", "dark:bg-gray-800"], ["type", "button", 1, "min-h-[38px]", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-all", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-blue-600", 3, "ngClass"], ["type", "button", 1, "min-h-[38px]", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-all", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-blue-600", 3, "click", "ngClass"]], template: function DemoSearchModeToggleComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div")(1, "span", 0);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 1);
        \u0275\u0275repeaterCreate(4, DemoSearchModeToggleComponent_For_5_Template, 2, 3, "button", 2, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("id", ctx.labelId);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.label, " ");
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-labelledby", ctx.labelId);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.modes);
      }
    }, dependencies: [NgClass], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DemoSearchModeToggleComponent, [{
    type: Component,
    args: [{
      selector: "app-demo-search-mode-toggle",
      standalone: true,
      imports: [NgClass],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        <div>
            <span [id]="labelId" class="mb-2 block text-xs font-semibold text-stone-800 dark:text-stone-200">
                {{ label }}
            </span>
            <div
                role="group"
                [attr.aria-labelledby]="labelId"
                class="grid grid-cols-2 rounded-xl border border-stone-200 bg-stone-100 p-1 dark:border-gray-700 dark:bg-gray-800"
            >
                @for (option of modes; track option) {
                    <button
                        type="button"
                        [attr.aria-pressed]="mode === option"
                        (click)="modeChange.emit(option)"
                        class="min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        [ngClass]="
                            mode === option
                                ? 'bg-white text-stone-900 shadow-2xs dark:bg-gray-900 dark:text-white'
                                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                        "
                    >
                        {{ option }}
                    </button>
                }
            </div>
        </div>
    `
    }]
  }], null, { labelId: [{
    type: Input,
    args: [{ required: true }]
  }], label: [{
    type: Input,
    args: [{ required: true }]
  }], mode: [{
    type: Input
  }], modeChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DemoSearchModeToggleComponent, { className: "DemoSearchModeToggleComponent", filePath: "src/app/modules/smart-enroll/demos/shared/demo-search-mode-toggle.component.ts", lineNumber: 42 });
})();

export {
  DemoScoreSliderComponent,
  DemoSearchModeToggleComponent
};
//# sourceMappingURL=chunk-EPJE2SRO.js.map
