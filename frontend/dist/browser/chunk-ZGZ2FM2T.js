import {
  TranslocoModule,
  TranslocoPipe
} from "./chunk-MTVFKSFA.js";
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  NgClass,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵstoreLet,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ZLFIHVQ6.js";

// src/app/modules/smart-enroll/demos/shared/demo-step-pills.component.ts
function DemoStepPillsComponent_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
function DemoStepPillsComponent_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const stepNum_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate1(" ", stepNum_r1, " ");
  }
}
function DemoStepPillsComponent_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 5);
  }
}
function DemoStepPillsComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0)(1)(2);
    \u0275\u0275elementStart(3, "div", 1)(4, "div", 2)(5, "span", 3);
    \u0275\u0275template(6, DemoStepPillsComponent_For_2_Conditional_6_Template, 2, 0, "span", 4)(7, DemoStepPillsComponent_For_2_Conditional_7_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, DemoStepPillsComponent_For_2_Conditional_11_Template, 1, 0, "span", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const label_r2 = ctx.$implicit;
    const \u0275$index_3_r3 = ctx.$index;
    const ctx_r3 = \u0275\u0275nextContext();
    const stepNum_r5 = \u0275\u0275storeLet(\u0275$index_3_r3 + 1);
    const isDone_r6 = ctx_r3.currentStep > stepNum_r5;
    const isCurrent_r7 = ctx_r3.currentStep === stepNum_r5;
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", isCurrent_r7 ? "border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900" : isDone_r6 ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300" : "border-stone-200 bg-white text-stone-500 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-400");
    \u0275\u0275attribute("aria-current", isCurrent_r7 ? "step" : null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(isDone_r6 ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 6, label_r2));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275$index_3_r3 < ctx_r3.labels.length - 1 ? 11 : -1);
  }
}
var DemoStepPillsComponent = class _DemoStepPillsComponent {
  constructor() {
    this.labels = [];
    this.currentStep = 1;
    this.ariaLabel = "Progress";
  }
  static {
    this.\u0275fac = function DemoStepPillsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DemoStepPillsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DemoStepPillsComponent, selectors: [["app-demo-step-pills"]], inputs: { labels: "labels", currentStep: "currentStep", ariaLabel: "ariaLabel" }, decls: 3, vars: 1, consts: [[1, "mb-2", "flex", "flex-wrap", "items-center", "justify-center", "gap-2", "sm:gap-4"], [1, "flex", "items-center", "gap-2", "sm:gap-3"], [1, "flex", "items-center", "gap-2", "rounded-full", "border", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-colors", 3, "ngClass"], [1, "inline-flex", "h-4", "w-4", "items-center", "justify-center", "rounded-full", "text-[11px]", "font-bold"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-sm", "leading-none"], ["aria-hidden", "true", 1, "hidden", "h-px", "w-6", "bg-stone-300", "dark:bg-gray-700", "sm:block"]], template: function DemoStepPillsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "nav", 0);
        \u0275\u0275repeaterCreate(1, DemoStepPillsComponent_For_2_Template, 12, 8, "div", 1, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275attribute("aria-label", ctx.ariaLabel);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.labels);
      }
    }, dependencies: [NgClass, TranslocoModule, TranslocoPipe], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DemoStepPillsComponent, [{
    type: Component,
    args: [{ selector: "app-demo-step-pills", standalone: true, imports: [NgClass, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<nav [attr.aria-label]="ariaLabel" class="mb-2 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
    @for (label of labels; track label; let i = $index) {
        @let stepNum = i + 1;
        @let isDone = currentStep > stepNum;
        @let isCurrent = currentStep === stepNum;
        <div class="flex items-center gap-2 sm:gap-3">
            <div
                class="flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
                [attr.aria-current]="isCurrent ? 'step' : null"
                [ngClass]="
                    isCurrent
                        ? 'border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900'
                        : isDone
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'border-stone-200 bg-white text-stone-500 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-400'
                "
            >
                <span class="inline-flex h-4 w-4 items-center justify-center rounded-full text-[11px] font-bold">
                    @if (isDone) {
                        <span class="material-symbols-outlined text-sm leading-none" aria-hidden="true">check</span>
                    } @else {
                        {{ stepNum }}
                    }
                </span>
                <span>{{ label | transloco }}</span>
            </div>
            @if (i < labels.length - 1) {
                <span class="hidden h-px w-6 bg-stone-300 dark:bg-gray-700 sm:block" aria-hidden="true"></span>
            }
        </div>
    }
</nav>
` }]
  }], null, { labels: [{
    type: Input,
    args: [{ required: true }]
  }], currentStep: [{
    type: Input,
    args: [{ required: true }]
  }], ariaLabel: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DemoStepPillsComponent, { className: "DemoStepPillsComponent", filePath: "src/app/modules/smart-enroll/demos/shared/demo-step-pills.component.ts", lineNumber: 12 });
})();

export {
  DemoStepPillsComponent
};
//# sourceMappingURL=chunk-ZGZ2FM2T.js.map
