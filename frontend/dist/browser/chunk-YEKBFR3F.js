import {
  TranslocoModule,
  TranslocoPipe
} from "./chunk-6OLU52GS.js";
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  NgClass,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-H6CGBOPK.js";

// src/app/modules/smart-enroll/demos/shared/demo-related-docs-section.component.ts
var _forTrack0 = ($index, $item) => $item.href;
function DemoRelatedDocsSectionComponent_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 8)(1, "div", 9)(2, "span", 10);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 11);
    \u0275\u0275text(5, " open_in_new ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 12);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 13);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const doc_r1 = ctx.$implicit;
    \u0275\u0275property("href", doc_r1.href, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", doc_r1.badgeMuted ? "border-stone-200 bg-stone-100 text-stone-600 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-400" : "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", doc_r1.badge, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(doc_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(doc_r1.description);
  }
}
var DemoRelatedDocsSectionComponent = class _DemoRelatedDocsSectionComponent {
  constructor() {
    this.items = [];
  }
  static {
    this.\u0275fac = function DemoRelatedDocsSectionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DemoRelatedDocsSectionComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DemoRelatedDocsSectionComponent, selectors: [["app-demo-related-docs-section"]], inputs: { items: "items" }, decls: 16, vars: 6, consts: [["aria-labelledby", "related-docs-heading", 1, "mt-10", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-5", "sm:p-6", "dark:border-gray-800", "dark:bg-gray-900"], [1, "mb-5", "flex", "flex-col", "gap-1", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "flex", "items-center", "gap-3"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-blue-600/10", "text-blue-600", "dark:text-blue-400"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-xl"], ["id", "related-docs-heading", 1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "grid", "gap-3", "sm:grid-cols-2"], ["target", "_blank", "rel", "noopener noreferrer", 1, "group", "flex", "flex-col", "rounded-xl", "border", "border-stone-200", "bg-stone-50/70", "px-4", "py-3.5", "text-left", "transition-colors", "hover:border-blue-500/40", "hover:bg-white", "focus:outline-none", "focus-visible:ring-2", "focus-visible:ring-blue-600/40", "dark:border-gray-800", "dark:bg-gray-800/40", "dark:hover:border-blue-500/50", "dark:hover:bg-gray-800/80", 3, "href"], [1, "mb-2", "flex", "items-start", "justify-between", "gap-2"], [1, "inline-flex", "shrink-0", "items-center", "rounded-md", "border", "px-2", "py-0.5", "font-mono", "text-[0.625rem]", "font-bold", "uppercase", "tracking-wide", "tabular-nums", 3, "ngClass"], ["aria-hidden", "true", 1, "material-symbols-outlined", "shrink-0", "text-lg", "text-stone-400", "transition-colors", "group-hover:text-blue-600", "dark:group-hover:text-blue-400"], [1, "text-sm", "font-semibold", "text-stone-900", "transition-colors", "group-hover:text-blue-600", "dark:text-white", "dark:group-hover:text-blue-400"], [1, "mt-1", "text-xs", "leading-relaxed", "text-stone-500", "dark:text-stone-400"]], template: function DemoRelatedDocsSectionComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3)(4, "span", 4);
        \u0275\u0275text(5, "menu_book");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div")(7, "h3", 5);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "p", 6);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "transloco");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(13, "div", 7);
        \u0275\u0275repeaterCreate(14, DemoRelatedDocsSectionComponent_For_15_Template, 10, 5, "a", 8, _forTrack0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 2, "smartEnrollDemos.common.relatedDocsTitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 4, "smartEnrollDemos.common.relatedDocsSubtitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.items);
      }
    }, dependencies: [NgClass, TranslocoModule, TranslocoPipe], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DemoRelatedDocsSectionComponent, [{
    type: Component,
    args: [{ selector: "app-demo-related-docs-section", standalone: true, imports: [NgClass, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section
    class="mt-10 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-gray-900"
    aria-labelledby="related-docs-heading"
>
    <div class="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div class="flex items-center gap-3">
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400">
                <span class="material-symbols-outlined text-xl" aria-hidden="true">menu_book</span>
            </span>
            <div>
                <h3 id="related-docs-heading" class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                    {{ 'smartEnrollDemos.common.relatedDocsTitle' | transloco }}
                </h3>
                <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                    {{ 'smartEnrollDemos.common.relatedDocsSubtitle' | transloco }}
                </p>
            </div>
        </div>
    </div>

    <div class="grid gap-3 sm:grid-cols-2">
        @for (doc of items; track doc.href) {
            <a
                [href]="doc.href"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex flex-col rounded-xl border border-stone-200 bg-stone-50/70 px-4 py-3.5 text-left transition-colors hover:border-blue-500/40 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 dark:border-gray-800 dark:bg-gray-800/40 dark:hover:border-blue-500/50 dark:hover:bg-gray-800/80"
            >
                <div class="mb-2 flex items-start justify-between gap-2">
                    <span
                        class="inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 font-mono text-[0.625rem] font-bold uppercase tracking-wide tabular-nums"
                        [ngClass]="
                            doc.badgeMuted
                                ? 'border-stone-200 bg-stone-100 text-stone-600 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-400'
                                : 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300'
                        "
                    >
                        {{ doc.badge }}
                    </span>
                    <span
                        class="material-symbols-outlined shrink-0 text-lg text-stone-400 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400"
                        aria-hidden="true"
                    >
                        open_in_new
                    </span>
                </div>
                <p class="text-sm font-semibold text-stone-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">{{ doc.title }}</p>
                <p class="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">{{ doc.description }}</p>
            </a>
        }
    </div>
</section>
` }]
  }], null, { items: [{
    type: Input,
    args: [{ required: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DemoRelatedDocsSectionComponent, { className: "DemoRelatedDocsSectionComponent", filePath: "src/app/modules/smart-enroll/demos/shared/demo-related-docs-section.component.ts", lineNumber: 13 });
})();

export {
  DemoRelatedDocsSectionComponent
};
//# sourceMappingURL=chunk-YEKBFR3F.js.map
