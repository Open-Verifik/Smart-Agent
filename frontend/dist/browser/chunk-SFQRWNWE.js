import {
  ChangeDetectionStrategy,
  Component,
  Input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ZLFIHVQ6.js";

// src/app/modules/smart-enroll/demos/shared/demo-stage-card.component.ts
var _c0 = ["*"];
function DemoStageCardComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.help);
  }
}
var DemoStageCardComponent = class _DemoStageCardComponent {
  constructor() {
    this.number = "01";
    this.title = "";
    this.help = "";
  }
  static {
    this.\u0275fac = function DemoStageCardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DemoStageCardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DemoStageCardComponent, selectors: [["app-demo-stage-card"]], inputs: { number: "number", title: "title", help: "help" }, ngContentSelectors: _c0, decls: 9, vars: 3, consts: [[1, "rounded-2xl", "border", "border-stone-200", "bg-white", "p-5", "sm:p-6", "dark:border-gray-800", "dark:bg-gray-900"], [1, "mb-5", "flex", "items-start", "gap-3"], [1, "inline-flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-stone-900", "text-xs", "font-bold", "text-white", "dark:bg-white", "dark:text-stone-900"], [1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "leading-relaxed", "text-stone-500", "dark:text-stone-400"]], template: function DemoStageCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "section", 0)(1, "header", 1)(2, "span", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div")(5, "h3", 3);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, DemoStageCardComponent_Conditional_7_Template, 2, 1, "p", 4);
        \u0275\u0275elementEnd()();
        \u0275\u0275projection(8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.number, " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.title);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.help ? 7 : -1);
      }
    }, styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=demo-stage-card.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DemoStageCardComponent, [{
    type: Component,
    args: [{ selector: "app-demo-stage-card", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: '<section class="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-gray-900">\n    <header class="mb-5 flex items-start gap-3">\n        <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white dark:bg-white dark:text-stone-900">\n            {{ number }}\n        </span>\n        <div>\n            <h3 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">{{ title }}</h3>\n            @if (help) {\n                <p class="mt-0.5 text-xs leading-relaxed text-stone-500 dark:text-stone-400">{{ help }}</p>\n            }\n        </div>\n    </header>\n    <ng-content />\n</section>\n', styles: ["/* angular:styles/component:scss;c483ff224f1484acb700866912871b7e5c89b6f8fd751c798859cf5ef8b16b4a;/private/tmp/promote-docs-link/smart-agent/dev/frontend/src/app/modules/smart-enroll/demos/shared/demo-stage-card.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=demo-stage-card.component.css.map */\n"] }]
  }], null, { number: [{
    type: Input,
    args: [{ required: true }]
  }], title: [{
    type: Input,
    args: [{ required: true }]
  }], help: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DemoStageCardComponent, { className: "DemoStageCardComponent", filePath: "src/app/modules/smart-enroll/demos/shared/demo-stage-card.component.ts", lineNumber: 10 });
})();

export {
  DemoStageCardComponent
};
//# sourceMappingURL=chunk-SFQRWNWE.js.map
