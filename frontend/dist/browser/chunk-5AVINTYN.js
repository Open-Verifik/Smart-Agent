import {
  DemoCreditsUsageComponent
} from "./chunk-7HNOHUJS.js";
import {
  faceCropToDataUrl,
  formatDisplayValue,
  isPlainObject
} from "./chunk-CB4ZMDG7.js";
import {
  DemoCapturePanelComponent
} from "./chunk-HKYZS2DG.js";
import "./chunk-A67ANJUH.js";
import {
  DemoRasterImageComponent
} from "./chunk-X6WYFOS7.js";
import {
  DemoStageCardComponent
} from "./chunk-SFQRWNWE.js";
import {
  DemoResultActionsComponent
} from "./chunk-O5WV4RAY.js";
import {
  BiometricsDemoApiService,
  DemoPageShellComponent,
  DemoStageHeroComponent,
  fileToBase64,
  getDemoOs
} from "./chunk-2ISPVPJG.js";
import "./chunk-P3OAUBJ5.js";
import {
  DemoRelatedDocsSectionComponent
} from "./chunk-YM4NB6HZ.js";
import "./chunk-SMRM7GCJ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-2WYJ6R7E.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-MTVFKSFA.js";
import {
  Router
} from "./chunk-6EMV4K5Y.js";
import "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  JsonPipe,
  NgClass,
  Output,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-ZLFIHVQ6.js";
import {
  __async
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/demos/shared/human-id-decrypt-result.component.ts
var _forTrack0 = ($index, $item) => $item[0];
function HumanIdDecryptResultComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 7)(1, "h3", 14);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartEnrollDemos.humanIdDecryptResult.identifierHeading"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.parsed.identifier);
  }
}
function HumanIdDecryptResultComponent_Conditional_14_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "dt", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 20);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const entry_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r2[0]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatValue(entry_r2[1], \u0275\u0275pipeBind1(5, 2, "smartEnrollDemos.common.yes"), \u0275\u0275pipeBind1(6, 4, "smartEnrollDemos.common.no")), " ");
  }
}
function HumanIdDecryptResultComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 7)(1, "h3", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dl", 17);
    \u0275\u0275repeaterCreate(5, HumanIdDecryptResultComponent_Conditional_14_For_6_Template, 7, 6, "div", 18, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "smartEnrollDemos.humanIdDecryptResult.publicDataHeading"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.objectEntries(ctx_r0.parsed.publicData));
  }
}
function HumanIdDecryptResultComponent_Conditional_15_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "dt", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 20);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const entry_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r3[0]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatValue(entry_r3[1], \u0275\u0275pipeBind1(5, 2, "smartEnrollDemos.common.yes"), \u0275\u0275pipeBind1(6, 4, "smartEnrollDemos.common.no")), " ");
  }
}
function HumanIdDecryptResultComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 7)(1, "h3", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dl", 17);
    \u0275\u0275repeaterCreate(5, HumanIdDecryptResultComponent_Conditional_15_For_6_Template, 7, 6, "div", 18, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "smartEnrollDemos.humanIdDecryptResult.metadataHeading"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.objectEntries(ctx_r0.parsed.metadata));
  }
}
function HumanIdDecryptResultComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 7)(1, "h3", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "img", 21);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartEnrollDemos.humanIdDecryptResult.faceCropHeading"));
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r0.faceCropUrl(), \u0275\u0275sanitizeUrl)("alt", \u0275\u0275pipeBind1(5, 5, "smartEnrollDemos.humanIdDecryptResult.faceCropAlt"));
  }
}
var HumanIdDecryptResultComponent = class _HumanIdDecryptResultComponent {
  constructor() {
    this.result = null;
    this.tryAgain = new EventEmitter();
    this.backToDemos = new EventEmitter();
  }
  get parsed() {
    if (!this.result)
      return null;
    const data = isPlainObject(this.result["data"]) ? this.result["data"] : null;
    return {
      identifier: typeof data?.["identifier"] === "string" ? data["identifier"] : "",
      publicData: isPlainObject(data?.["publicData"]) ? data["publicData"] : null,
      metadata: isPlainObject(data?.["metadata"]) ? data["metadata"] : null,
      faceCropBase64: typeof data?.["faceCropBase64"] === "string" ? data["faceCropBase64"] : "",
      difficulty: typeof data?.["difficulty"] === "string" ? data["difficulty"] : "",
      credits: isPlainObject(this.result["credits"]) ? this.result["credits"] : null,
      charged: typeof this.result["charged"] === "boolean" ? this.result["charged"] : void 0,
      requiredLiveness: typeof this.result["requiredLiveness"] === "boolean" ? this.result["requiredLiveness"] : void 0
    };
  }
  formatValue(v, yes, no) {
    return formatDisplayValue(v, yes, no);
  }
  faceCropUrl() {
    return faceCropToDataUrl(this.parsed?.faceCropBase64 ?? "");
  }
  objectEntries(obj) {
    if (!obj)
      return [];
    return Object.entries(obj).filter(([, v]) => v !== void 0 && v !== null);
  }
  static {
    this.\u0275fac = function HumanIdDecryptResultComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HumanIdDecryptResultComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HumanIdDecryptResultComponent, selectors: [["app-human-id-decrypt-result"]], inputs: { result: "result" }, outputs: { tryAgain: "tryAgain", backToDemos: "backToDemos" }, decls: 31, vars: 24, consts: [[1, "mx-auto", "w-full", "max-w-3xl", "space-y-5"], [1, "rounded-2xl", "border", "border-emerald-200", "bg-white", "p-6", "sm:p-8", "dark:border-emerald-800/60", "dark:bg-gray-900"], [1, "mb-6", "flex", "items-center", "gap-3.5"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-emerald-100", "text-emerald-700", "dark:bg-emerald-950/60", "dark:text-emerald-300"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-xl"], [1, "text-lg", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mb-5", "rounded-xl", "border", "border-stone-200", "bg-stone-50/70", "p-4", "dark:border-gray-800", "dark:bg-gray-800/40"], [1, "block", 3, "result"], [1, "rounded-2xl", "border", "border-stone-200", "bg-white", "px-5", "py-3.5", "dark:border-gray-800", "dark:bg-gray-900", "group"], [1, "cursor-pointer", "list-none", "font-semibold", "text-xs", "text-stone-600", "dark:text-stone-300", "flex", "items-center", "justify-between", "gap-2"], [1, "material-symbols-outlined", "text-stone-400", "group-open:rotate-180", "transition-transform", "text-lg"], [1, "mt-3", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-3", "font-mono", "text-[0.7rem]", "text-stone-800", "overflow-x-auto", "whitespace-pre-wrap", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200"], [3, "secondary", "primary", "secondaryLabel", "primaryLabel", "primaryRouterLink"], [1, "mb-2", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-stone-700", "dark:text-stone-300"], [1, "font-mono", "text-sm", "text-stone-900", "break-all", "dark:text-white"], [1, "mb-3", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-stone-700", "dark:text-stone-300"], [1, "space-y-2", "text-sm"], [1, "grid", "grid-cols-1", "sm:grid-cols-[minmax(0,11rem)_1fr]", "gap-x-3", "gap-y-1", "border-b", "border-stone-200/70", "pb-2", "last:border-0", "last:pb-0", "dark:border-gray-700/70"], [1, "text-xs", "font-medium", "text-stone-500", "dark:text-stone-400"], [1, "font-mono", "text-xs", "text-stone-900", "break-all", "dark:text-white"], [1, "max-h-64", "w-auto", "max-w-full", "object-contain", "rounded-xl", "border", "border-stone-200", "dark:border-gray-700", 3, "src", "alt"]], template: function HumanIdDecryptResultComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3)(4, "span", 4);
        \u0275\u0275text(5, "lock_open");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div")(7, "p", 5);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "p", 6);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(13, HumanIdDecryptResultComponent_Conditional_13_Template, 6, 4, "section", 7)(14, HumanIdDecryptResultComponent_Conditional_14_Template, 7, 3, "section", 7)(15, HumanIdDecryptResultComponent_Conditional_15_Template, 7, 3, "section", 7)(16, HumanIdDecryptResultComponent_Conditional_16_Template, 6, 7, "section", 7);
        \u0275\u0275element(17, "app-demo-credits-usage", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "details", 9)(19, "summary", 10)(20, "span");
        \u0275\u0275text(21);
        \u0275\u0275pipe(22, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "span", 11);
        \u0275\u0275text(24, "expand_more");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "pre", 12);
        \u0275\u0275text(26);
        \u0275\u0275pipe(27, "json");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "app-demo-result-actions", 13);
        \u0275\u0275pipe(29, "transloco");
        \u0275\u0275pipe(30, "transloco");
        \u0275\u0275listener("secondary", function HumanIdDecryptResultComponent_Template_app_demo_result_actions_secondary_28_listener() {
          return ctx.tryAgain.emit();
        })("primary", function HumanIdDecryptResultComponent_Template_app_demo_result_actions_primary_28_listener() {
          return ctx.backToDemos.emit();
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 12, "smartEnrollDemos.humanIdDecryptResult.successTitle"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 14, "smartEnrollDemos.humanIdDecryptResult.successSubtitle"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional((ctx.parsed == null ? null : ctx.parsed.identifier) ? 13 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((ctx.parsed == null ? null : ctx.parsed.publicData) ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((ctx.parsed == null ? null : ctx.parsed.metadata) && ctx.objectEntries(ctx.parsed.metadata).length ? 15 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((ctx.parsed == null ? null : ctx.parsed.faceCropBase64) ? 16 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("result", ctx.result);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 16, "smartEnrollDemos.humanIdDecryptResult.rawDebug"));
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 18, ctx.result));
        \u0275\u0275advance(2);
        \u0275\u0275property("secondaryLabel", \u0275\u0275pipeBind1(29, 20, "smartEnrollDemos.humanIdDecryptResult.tryAgain"))("primaryLabel", \u0275\u0275pipeBind1(30, 22, "smartEnrollDemos.humanIdDecryptResult.backToDemos"))("primaryRouterLink", null);
      }
    }, dependencies: [JsonPipe, TranslocoModule, TranslocoPipe, DemoResultActionsComponent, DemoCreditsUsageComponent], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HumanIdDecryptResultComponent, [{
    type: Component,
    args: [{ selector: "app-human-id-decrypt-result", standalone: true, imports: [JsonPipe, TranslocoModule, DemoResultActionsComponent, DemoCreditsUsageComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="mx-auto w-full max-w-3xl space-y-5">
    <div class="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 dark:border-emerald-800/60 dark:bg-gray-900">
        <div class="mb-6 flex items-center gap-3.5">
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <span class="material-symbols-outlined text-xl" aria-hidden="true">lock_open</span>
            </span>
            <div>
                <p class="text-lg font-semibold tracking-tight text-stone-900 dark:text-white">{{ 'smartEnrollDemos.humanIdDecryptResult.successTitle' | transloco }}</p>
                <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">{{ 'smartEnrollDemos.humanIdDecryptResult.successSubtitle' | transloco }}</p>
            </div>
        </div>

        @if (parsed?.identifier) {
            <section class="mb-5 rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                <h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300">{{ 'smartEnrollDemos.humanIdDecryptResult.identifierHeading' | transloco }}</h3>
                <p class="font-mono text-sm text-stone-900 break-all dark:text-white">{{ parsed!.identifier }}</p>
            </section>
        }

        @if (parsed?.publicData) {
            <section class="mb-5 rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                <h3 class="mb-3 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300">{{ 'smartEnrollDemos.humanIdDecryptResult.publicDataHeading' | transloco }}</h3>
                <dl class="space-y-2 text-sm">
                    @for (entry of objectEntries(parsed!.publicData); track entry[0]) {
                        <div class="grid grid-cols-1 sm:grid-cols-[minmax(0,11rem)_1fr] gap-x-3 gap-y-1 border-b border-stone-200/70 pb-2 last:border-0 last:pb-0 dark:border-gray-700/70">
                            <dt class="text-xs font-medium text-stone-500 dark:text-stone-400">{{ entry[0] }}</dt>
                            <dd class="font-mono text-xs text-stone-900 break-all dark:text-white">
                                {{ formatValue(entry[1], ('smartEnrollDemos.common.yes' | transloco), ('smartEnrollDemos.common.no' | transloco)) }}
                            </dd>
                        </div>
                    }
                </dl>
            </section>
        }

        @if (parsed?.metadata && objectEntries(parsed!.metadata).length) {
            <section class="mb-5 rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                <h3 class="mb-3 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300">{{ 'smartEnrollDemos.humanIdDecryptResult.metadataHeading' | transloco }}</h3>
                <dl class="space-y-2 text-sm">
                    @for (entry of objectEntries(parsed!.metadata); track entry[0]) {
                        <div class="grid grid-cols-1 sm:grid-cols-[minmax(0,11rem)_1fr] gap-x-3 gap-y-1 border-b border-stone-200/70 pb-2 last:border-0 last:pb-0 dark:border-gray-700/70">
                            <dt class="text-xs font-medium text-stone-500 dark:text-stone-400">{{ entry[0] }}</dt>
                            <dd class="font-mono text-xs text-stone-900 break-all dark:text-white">
                                {{ formatValue(entry[1], ('smartEnrollDemos.common.yes' | transloco), ('smartEnrollDemos.common.no' | transloco)) }}
                            </dd>
                        </div>
                    }
                </dl>
            </section>
        }

        @if (parsed?.faceCropBase64) {
            <section class="mb-5 rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                <h3 class="mb-3 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300">{{ 'smartEnrollDemos.humanIdDecryptResult.faceCropHeading' | transloco }}</h3>
                <img [src]="faceCropUrl()" [alt]="'smartEnrollDemos.humanIdDecryptResult.faceCropAlt' | transloco" class="max-h-64 w-auto max-w-full object-contain rounded-xl border border-stone-200 dark:border-gray-700" />
            </section>
        }

        <app-demo-credits-usage
            [result]="result"
            class="block"
        />
    </div>

    <details class="rounded-2xl border border-stone-200 bg-white px-5 py-3.5 dark:border-gray-800 dark:bg-gray-900 group">
        <summary class="cursor-pointer list-none font-semibold text-xs text-stone-600 dark:text-stone-300 flex items-center justify-between gap-2">
            <span>{{ 'smartEnrollDemos.humanIdDecryptResult.rawDebug' | transloco }}</span>
            <span class="material-symbols-outlined text-stone-400 group-open:rotate-180 transition-transform text-lg">expand_more</span>
        </summary>
        <pre class="mt-3 rounded-xl border border-stone-200 bg-stone-50 p-3 font-mono text-[0.7rem] text-stone-800 overflow-x-auto whitespace-pre-wrap dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200">{{ result | json }}</pre>
    </details>

    <app-demo-result-actions
        [secondaryLabel]="'smartEnrollDemos.humanIdDecryptResult.tryAgain' | transloco"
        [primaryLabel]="'smartEnrollDemos.humanIdDecryptResult.backToDemos' | transloco"
        [primaryRouterLink]="null"
        (secondary)="tryAgain.emit()"
        (primary)="backToDemos.emit()"
    />
</div>
` }]
  }], null, { result: [{
    type: Input,
    args: [{ required: true }]
  }], tryAgain: [{
    type: Output
  }], backToDemos: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HumanIdDecryptResultComponent, { className: "HumanIdDecryptResultComponent", filePath: "src/app/modules/smart-enroll/demos/shared/human-id-decrypt-result.component.ts", lineNumber: 15 });
})();

// src/app/modules/smart-enroll/demos/pages/humanid-decrypt/humanid-decrypt-demo.component.ts
function HumanidDecryptDemoComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 2);
  }
}
function HumanidDecryptDemoComponent_Conditional_6_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 24);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementStart(4, "span", 25);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "textarea", 26);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275twoWayListener("ngModelChange", function HumanidDecryptDemoComponent_Conditional_6_Conditional_17_Template_textarea_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.humanID, $event) || (ctx_r1.humanID = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "smartEnrollDemos.humanidDecrypt.proofLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, "smartEnrollDemos.common.requiredStar"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.humanID);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 8, "smartEnrollDemos.humanidDecrypt.proofPlaceholder"));
  }
}
function HumanidDecryptDemoComponent_Conditional_6_Conditional_18_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-demo-raster-image", 34);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r1.qrPreview)("alt", \u0275\u0275pipeBind1(1, 4, "smartEnrollDemos.humanidDecrypt.qrPreviewAlt"))("width", 400)("height", 160);
  }
}
function HumanidDecryptDemoComponent_Conditional_6_Conditional_18_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "p", 36);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 37);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartEnrollDemos.humanidDecrypt.extractedHeading"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.humanID);
  }
}
function HumanidDecryptDemoComponent_Conditional_6_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "p", 27);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label", 28);
    \u0275\u0275listener("dragover", function HumanidDecryptDemoComponent_Conditional_6_Conditional_18_Template_label_dragover_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onQrDragOver($event));
    })("dragleave", function HumanidDecryptDemoComponent_Conditional_6_Conditional_18_Template_label_dragleave_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onQrDragLeave($event));
    })("drop", function HumanidDecryptDemoComponent_Conditional_6_Conditional_18_Template_label_drop_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onQrDrop($event));
    });
    \u0275\u0275elementStart(5, "div", 29)(6, "span", 30);
    \u0275\u0275text(7, "qr_code_scanner");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 31);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 32);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "input", 33);
    \u0275\u0275listener("change", function HumanidDecryptDemoComponent_Conditional_6_Conditional_18_Template_input_change_14_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onQrFile($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, HumanidDecryptDemoComponent_Conditional_6_Conditional_18_Conditional_15_Template, 2, 6, "app-demo-raster-image", 34)(16, HumanidDecryptDemoComponent_Conditional_6_Conditional_18_Conditional_16_Template, 6, 4, "div", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 6, "smartEnrollDemos.humanidDecrypt.qrUploadHelp"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.isQrDragging ? "border-blue-600 bg-blue-50/70 dark:bg-blue-950/30" : "border-stone-300 bg-stone-50/70 hover:border-blue-500 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-800/40 dark:hover:border-blue-500");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 8, ctx_r1.qrExtracting ? "smartEnrollDemos.humanidDecrypt.readingQr" : "smartEnrollDemos.humanidDecrypt.chooseQrImage"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 10, "smartEnrollDemos.humanidDecrypt.secondaryPngJpeg"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.qrPreview ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.humanID && ctx_r1.proofMode === "qr" ? 16 : -1);
  }
}
function HumanidDecryptDemoComponent_Conditional_6_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.error, " ");
  }
}
function HumanidDecryptDemoComponent_Conditional_6_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.qrExtractMessage, " ");
  }
}
function HumanidDecryptDemoComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 8);
    \u0275\u0275listener("submit", function HumanidDecryptDemoComponent_Conditional_6_Template_form_submit_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submit($event));
    });
    \u0275\u0275elementStart(1, "div", 9)(2, "app-demo-stage-card", 10);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementStart(5, "div", 11)(6, "div")(7, "p", 12);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 13)(11, "button", 14);
    \u0275\u0275listener("click", function HumanidDecryptDemoComponent_Conditional_6_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setProofMode("paste"));
    });
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 14);
    \u0275\u0275listener("click", function HumanidDecryptDemoComponent_Conditional_6_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setProofMode("qr"));
    });
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(17, HumanidDecryptDemoComponent_Conditional_6_Conditional_17_Template, 9, 10, "div")(18, HumanidDecryptDemoComponent_Conditional_6_Conditional_18_Template, 17, 12, "div", 15);
    \u0275\u0275elementStart(19, "div")(20, "label", 16);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 17);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275twoWayListener("ngModelChange", function HumanidDecryptDemoComponent_Conditional_6_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.password, $event) || (ctx_r1.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(25, "div", 18)(26, "app-demo-capture-panel", 19);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275pipe(30, "transloco");
    \u0275\u0275twoWayListener("captureModeChange", function HumanidDecryptDemoComponent_Conditional_6_Template_app_demo_capture_panel_captureModeChange_26_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.captureMode, $event) || (ctx_r1.captureMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("filePicked", function HumanidDecryptDemoComponent_Conditional_6_Template_app_demo_capture_panel_filePicked_26_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFilePicked($event));
    })("captured", function HumanidDecryptDemoComponent_Conditional_6_Template_app_demo_capture_panel_captured_26_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCapture($event));
    })("captureError", function HumanidDecryptDemoComponent_Conditional_6_Template_app_demo_capture_panel_captureError_26_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.error = $event);
    })("cleared", function HumanidDecryptDemoComponent_Conditional_6_Template_app_demo_capture_panel_cleared_26_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearFace());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(31, HumanidDecryptDemoComponent_Conditional_6_Conditional_31_Template, 2, 1, "div", 20)(32, HumanidDecryptDemoComponent_Conditional_6_Conditional_32_Template, 2, 1, "div", 21);
    \u0275\u0275elementStart(33, "button", 22)(34, "span", 23);
    \u0275\u0275text(35, "lock_open");
    \u0275\u0275elementEnd();
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("title", \u0275\u0275pipeBind1(3, 25, "smartEnrollDemos.demoStage.proofTitle"))("help", \u0275\u0275pipeBind1(4, 27, "smartEnrollDemos.demoStage.proofHelp"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 29, "smartEnrollDemos.humanidDecrypt.humanIdModeLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.proofMode === "paste" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white" : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r1.proofMode === "paste");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 31, "smartEnrollDemos.humanidDecrypt.pasteString"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.proofMode === "qr" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white" : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r1.proofMode === "qr");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 33, "smartEnrollDemos.humanidDecrypt.uploadQrImage"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.proofMode === "paste" ? 17 : 18);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 35, "smartEnrollDemos.humanidDecrypt.passwordOptional"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.password);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(24, 37, "smartEnrollDemos.humanidDecrypt.passwordPlaceholder"));
    \u0275\u0275advance(3);
    \u0275\u0275property("title", \u0275\u0275pipeBind1(27, 39, "smartEnrollDemos.personForm.faceTitle"))("subtitle", \u0275\u0275pipeBind1(28, 41, "smartEnrollDemos.humanidDecrypt.chooseOneDescription"))("required", true)("uploadTitle", \u0275\u0275pipeBind1(29, 43, "smartEnrollDemos.humanidDecrypt.uploadPrimary"))("cameraFooterText", \u0275\u0275pipeBind1(30, 45, "smartEnrollDemos.humanidDecrypt.cameraSubtitle"))("previewUrl", ctx_r1.facePreview)("highlighted", ctx_r1.faceHighlighted);
    \u0275\u0275twoWayProperty("captureMode", ctx_r1.captureMode);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.error ? 31 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.qrExtractMessage ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.canDecrypt);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 47, "smartEnrollDemos.humanidDecrypt.decryptCta"), " ");
  }
}
function HumanidDecryptDemoComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 38);
    \u0275\u0275element(2, "div", 39);
    \u0275\u0275elementStart(3, "p", 40);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "smartEnrollDemos.humanidDecrypt.processing"));
  }
}
function HumanidDecryptDemoComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-human-id-decrypt-result", 41);
    \u0275\u0275listener("tryAgain", function HumanidDecryptDemoComponent_Conditional_8_Template_app_human_id_decrypt_result_tryAgain_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reset());
    })("backToDemos", function HumanidDecryptDemoComponent_Conditional_8_Template_app_human_id_decrypt_result_backToDemos_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.backToDemos());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("result", ctx_r1.result);
  }
}
function HumanidDecryptDemoComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 6)(1, "summary", 42)(2, "span", 43)(3, "span", 44);
    \u0275\u0275text(4, "menu_book");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 45);
    \u0275\u0275text(8, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 46)(10, "p");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, "smartEnrollDemos.humanidDecrypt.apiRefSummary"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 4, "smartEnrollDemos.humanidDecrypt.apiBullet1"));
  }
}
var DOCS_BASE = "https://docs.verifik.co";
var RELATED_DOC_HREFS = [
  `${DOCS_BASE}/biometrics/humanID-decrypt`,
  `${DOCS_BASE}/biometrics/humanID-encrypt`,
  `${DOCS_BASE}/biometrics/humanID-preview`,
  `${DOCS_BASE}/biometrics/humanID-encrypt-qr-code`,
  `${DOCS_BASE}/biometrics/liveness`
];
var HumanidDecryptDemoComponent = class _HumanidDecryptDemoComponent {
  constructor() {
    this.authChecked = false;
    this.step = "form";
    this.proofMode = "paste";
    this.captureMode = "upload";
    this.humanID = "";
    this.password = "";
    this.facePreview = null;
    this.faceB64 = null;
    this.faceHighlighted = false;
    this.result = null;
    this.error = null;
    this.qrPreview = null;
    this.qrExtracting = false;
    this.qrExtractMessage = null;
    this.isQrDragging = false;
    this.relatedDocs = [];
    this._api = inject(BiometricsDemoApiService);
    this._cdr = inject(ChangeDetectorRef);
    this._transloco = inject(TranslocoService);
    this._router = inject(Router);
    this._highlightTimeout = null;
  }
  ngOnInit() {
    if (!this._api.ensureAuthenticated()) {
      this.authChecked = true;
      return;
    }
    this.authChecked = true;
    this.relatedDocs = this.buildRelatedDocs();
  }
  ngOnDestroy() {
    if (this._highlightTimeout)
      clearTimeout(this._highlightTimeout);
  }
  get showApiReference() {
    return this.step !== "result";
  }
  get canDecrypt() {
    return Boolean(this.faceB64 && this.humanID.trim() && !this.qrExtracting);
  }
  _pulseFace() {
    if (this._highlightTimeout)
      clearTimeout(this._highlightTimeout);
    this.faceHighlighted = true;
    this._highlightTimeout = setTimeout(() => {
      this.faceHighlighted = false;
      this._highlightTimeout = null;
      this._cdr.markForCheck();
    }, 2e3);
    this._cdr.markForCheck();
  }
  setProofMode(mode) {
    this.proofMode = mode;
    this.error = null;
    this.qrExtractMessage = null;
    if (mode === "paste") {
      this.qrPreview = null;
      this.humanID = "";
    } else {
      this.humanID = "";
    }
    this._cdr.markForCheck();
  }
  onFilePicked(file) {
    void fileToBase64(file).then((b64) => {
      this.faceB64 = b64;
      this.facePreview = URL.createObjectURL(file);
      this.error = null;
      this._pulseFace();
    });
  }
  onCapture(payload) {
    this.facePreview = payload.dataUrl;
    this.faceB64 = payload.base64;
    this.error = null;
    this._pulseFace();
  }
  clearFace() {
    this.faceB64 = null;
    this.facePreview = null;
    this.faceHighlighted = false;
    this._cdr.markForCheck();
  }
  onQrDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!this.isQrDragging) {
      this.isQrDragging = true;
      this._cdr.markForCheck();
    }
  }
  onQrDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    if (this.isQrDragging) {
      this.isQrDragging = false;
      this._cdr.markForCheck();
    }
  }
  onQrDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    this.isQrDragging = false;
    const file = event.dataTransfer?.files?.[0];
    if (file && file.type.startsWith("image/")) {
      void this._processQrFile(file);
    }
    this._cdr.markForCheck();
  }
  onQrFile(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file)
      return;
    input.value = "";
    void this._processQrFile(file);
  }
  _processQrFile(file) {
    return __async(this, null, function* () {
      this.error = null;
      this.qrExtractMessage = null;
      this.qrPreview = URL.createObjectURL(file);
      this.qrExtracting = true;
      this._cdr.markForCheck();
      if (!this._api.ensureAuthenticated()) {
        this.qrExtracting = false;
        this.error = this._transloco.translate("smartEnrollDemos.common.mustBeSignedIn");
        this._cdr.markForCheck();
        return;
      }
      try {
        const rawB64 = yield fileToBase64(file);
        const mime = file.type?.startsWith("image/") ? file.type : "image/png";
        const humanIDQR = `data:${mime};base64,${rawB64}`;
        this._api.previewHumanIdQr({ humanIDQR }).subscribe({
          next: (data) => {
            const envelope = data;
            const inner = envelope?.["data"];
            const extracted = inner?.["humanID"];
            if (typeof extracted !== "string" || !extracted) {
              this.humanID = "";
              this.error = this._transloco.translate("smartEnrollDemos.humanidDecrypt.errorReadProof");
              this.qrExtractMessage = null;
            } else {
              this.humanID = extracted;
              this.qrExtractMessage = this._transloco.translate("smartEnrollDemos.humanidDecrypt.qrExtractSuccess");
            }
            this.qrExtracting = false;
            this._cdr.markForCheck();
          },
          error: (err) => {
            this.humanID = "";
            this.error = err.error ?? err.message ?? "Request failed";
            this.qrExtractMessage = null;
            this.qrExtracting = false;
            this._cdr.markForCheck();
          }
        });
      } catch {
        this.qrExtracting = false;
        this._cdr.markForCheck();
      }
    });
  }
  submit(event) {
    event.preventDefault();
    if (!this._api.ensureAuthenticated() || !this.faceB64 || !this.humanID.trim())
      return;
    this.step = "processing";
    this.error = null;
    this._cdr.markForCheck();
    this._api.decryptHumanId({
      faceBase64: this.faceB64,
      os: getDemoOs(),
      humanID: this.humanID.trim(),
      password: this.password || void 0
    }).subscribe({
      next: (data) => {
        this.result = data ?? null;
        this.step = "result";
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.error = err.error ?? err.message ?? "Request failed";
        this.step = "form";
        this._cdr.markForCheck();
      }
    });
  }
  reset() {
    if (this._highlightTimeout) {
      clearTimeout(this._highlightTimeout);
      this._highlightTimeout = null;
    }
    this.step = "form";
    this.faceB64 = null;
    this.facePreview = null;
    this.faceHighlighted = false;
    this.result = null;
    this.error = null;
    this.humanID = "";
    this.password = "";
    this.qrExtractMessage = null;
    this.qrPreview = null;
    this.proofMode = "paste";
    this._cdr.markForCheck();
  }
  backToDemos() {
    void this._router.navigate(["/smart-enroll/demos"]);
  }
  buildRelatedDocs() {
    return RELATED_DOC_HREFS.map((href, i) => ({
      href,
      title: this._transloco.translate(`smartEnrollDemos.humanidDecrypt.relatedDocs.${i}.title`),
      description: this._transloco.translate(`smartEnrollDemos.humanidDecrypt.relatedDocs.${i}.description`),
      badge: this._transloco.translate(`smartEnrollDemos.humanidDecrypt.relatedDocs.${i}.badge`),
      badgeMuted: false
    }));
  }
  static {
    this.\u0275fac = function HumanidDecryptDemoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HumanidDecryptDemoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HumanidDecryptDemoComponent, selectors: [["app-humanid-decrypt-demo"]], decls: 11, vars: 12, consts: [["sectionLink", "/smart-enroll/demos", "sectionLabelKey", "nav.smart_enroll", "demosLink", "/smart-enroll/demos"], [3, "eyebrow", "title", "subtitle"], [1, "h-60", "rounded-2xl", "bg-stone-200/70", "animate-pulse", "dark:bg-gray-800"], [1, "grid", "grid-cols-1", "items-start", "gap-6", "lg:grid-cols-12"], [1, "mx-auto", "w-full", "max-w-2xl"], [3, "result"], [1, "rounded-2xl", "border", "border-stone-200", "bg-white", "px-5", "py-3.5", "text-left", "dark:border-gray-800", "dark:bg-gray-900", "group"], [3, "items"], [1, "grid", "grid-cols-1", "items-start", "gap-6", "lg:grid-cols-12", 3, "submit"], [1, "lg:col-span-6"], ["number", "01", 3, "title", "help"], [1, "space-y-5"], ["id", "dec-mode-label", 1, "mb-2", "block", "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-200"], ["role", "group", "aria-labelledby", "dec-mode-label", 1, "grid", "grid-cols-2", "rounded-xl", "border", "border-stone-200", "bg-stone-100", "p-1", "dark:border-gray-700", "dark:bg-gray-800"], ["type", "button", 1, "min-h-[36px]", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-all", 3, "click", "ngClass"], [1, "space-y-3"], ["for", "dec-pw", 1, "mb-1.5", "block", "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-200"], ["id", "dec-pw", "type", "text", "autocomplete", "off", "name", "password", 1, "demo-input", 3, "ngModelChange", "ngModel", "placeholder"], [1, "flex", "flex-col", "gap-5", "lg:col-span-6"], ["fileInputId", "humanid-decrypt-face-file", "stepBadge", "02", 3, "captureModeChange", "filePicked", "captured", "captureError", "cleared", "title", "subtitle", "required", "uploadTitle", "cameraFooterText", "previewUrl", "highlighted", "captureMode"], ["role", "alert", 1, "rounded-xl", "border", "border-red-200", "bg-red-50", "px-4", "py-3", "text-xs", "text-red-700", "dark:border-red-900/60", "dark:bg-red-950/40", "dark:text-red-300"], ["role", "status", 1, "rounded-xl", "border", "border-blue-200", "bg-blue-50", "px-4", "py-3", "text-xs", "text-blue-700", "dark:border-blue-800", "dark:bg-blue-950/40", "dark:text-blue-300"], ["type", "submit", 1, "demo-btn-primary", "w-full", 3, "disabled"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-lg"], ["for", "dec-proof", 1, "mb-1.5", "block", "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-200"], ["aria-hidden", "true", 1, "text-red-600", "dark:text-red-400"], ["id", "dec-proof", "required", "", "rows", "5", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "name", "humanID", 1, "demo-input", "font-mono", "text-xs", "leading-relaxed", 3, "ngModelChange", "ngModel", "placeholder"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], ["for", "dec-qr-file", 1, "flex", "flex-col", "items-center", "justify-center", "rounded-xl", "border-2", "border-dashed", "px-5", "py-7", "text-center", "transition-colors", "cursor-pointer", 3, "dragover", "dragleave", "drop", "ngClass"], [1, "mb-2.5", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-xl", "bg-blue-600/10", "text-blue-600", "dark:text-blue-400"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-xl"], [1, "text-xs", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-[11px]", "text-stone-500", "dark:text-stone-400"], ["id", "dec-qr-file", "type", "file", "accept", "image/png,image/jpeg,image/jpg,image/*", 1, "sr-only", 3, "change"], ["className", "max-h-40 w-auto rounded-xl border border-stone-200 bg-white p-2 object-contain dark:border-gray-700", 3, "src", "alt", "width", "height"], [1, "rounded-xl", "border", "border-emerald-200", "bg-emerald-50/70", "px-3.5", "py-2.5", "dark:border-emerald-800/60", "dark:bg-emerald-950/30"], [1, "mb-1", "text-xs", "font-semibold", "text-emerald-700", "dark:text-emerald-300"], [1, "line-clamp-4", "break-all", "font-mono", "text-[0.7rem]", "text-stone-800", "dark:text-stone-200"], [1, "rounded-2xl", "border", "border-stone-200", "bg-white", "p-12", "text-center", "dark:border-gray-800", "dark:bg-gray-900"], [1, "mx-auto", "mb-4", "h-12", "w-12", "animate-spin", "rounded-full", "border-2", "border-blue-600/30", "border-t-blue-600"], [1, "text-sm", "font-medium", "text-stone-600", "dark:text-stone-300"], [3, "tryAgain", "backToDemos", "result"], [1, "cursor-pointer", "list-none", "font-semibold", "text-xs", "text-stone-700", "dark:text-stone-300", "flex", "items-center", "justify-between", "gap-2"], [1, "flex", "items-center", "gap-2"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-base", "text-blue-600", "dark:text-blue-400"], [1, "material-symbols-outlined", "text-stone-400", "group-open:rotate-180", "transition-transform", "text-lg"], [1, "mt-3", "border-t", "border-stone-100", "pt-3", "text-xs", "leading-relaxed", "text-stone-600", "dark:border-gray-800", "dark:text-stone-400"]], template: function HumanidDecryptDemoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-demo-page-shell", 0);
        \u0275\u0275element(1, "app-demo-stage-hero", 1);
        \u0275\u0275pipe(2, "transloco");
        \u0275\u0275pipe(3, "transloco");
        \u0275\u0275pipe(4, "transloco");
        \u0275\u0275template(5, HumanidDecryptDemoComponent_Conditional_5_Template, 1, 0, "div", 2)(6, HumanidDecryptDemoComponent_Conditional_6_Template, 38, 49, "form", 3)(7, HumanidDecryptDemoComponent_Conditional_7_Template, 6, 3, "div", 4)(8, HumanidDecryptDemoComponent_Conditional_8_Template, 1, 1, "app-human-id-decrypt-result", 5)(9, HumanidDecryptDemoComponent_Conditional_9_Template, 13, 6, "details", 6);
        \u0275\u0275element(10, "app-demo-related-docs-section", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("eyebrow", \u0275\u0275pipeBind1(2, 6, "smartEnrollDemos.demoStage.humanAuthn"))("title", \u0275\u0275pipeBind1(3, 8, ctx.step === "result" ? "smartEnrollDemos.humanidDecrypt.heroTitleResult" : "smartEnrollDemos.humanidDecrypt.heroTitle"))("subtitle", \u0275\u0275pipeBind1(4, 10, "smartEnrollDemos.humanidDecrypt.heroSubtitle"));
        \u0275\u0275advance(4);
        \u0275\u0275conditional(!ctx.authChecked ? 5 : ctx.step === "form" ? 6 : ctx.step === "processing" ? 7 : 8);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.showApiReference ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.relatedDocs);
      }
    }, dependencies: [
      FormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      NgModel,
      NgForm,
      NgClass,
      TranslocoModule,
      TranslocoPipe,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoStageCardComponent,
      DemoCapturePanelComponent,
      DemoRelatedDocsSectionComponent,
      DemoRasterImageComponent,
      HumanIdDecryptResultComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n.smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .material-symbols-outlined[_ngcontent-%COMP%] {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scan-line[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: _ngcontent-%COMP%_demoScanAnim 3s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .blueprint-grid[_ngcontent-%COMP%] {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-cta[_ngcontent-%COMP%] {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-primary[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ring-frost[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ambient[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-frost[_ngcontent-%COMP%] {\n  border-color: var(--frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanning-ring[_ngcontent-%COMP%] {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-low[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-high[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-lowest[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-error-container\\/20[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface-variant[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-primary-container[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-primary[_ngcontent-%COMP%] {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-error[_ngcontent-%COMP%] {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/30[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/15[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/10[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .placeholder-on-surface-variant\\/50[_ngcontent-%COMP%]::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:bg-surface-container[_ngcontent-%COMP%]:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .focus\\:border-primary\\/60[_ngcontent-%COMP%]:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:border-primary\\/40[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .ring-primary-20[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-10[_ngcontent-%COMP%] {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-liveness[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle--on[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--decrypt[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-callout[_ngcontent-%COMP%] {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-tolerance[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%], \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%] {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.dark[_ngcontent-%COMP%]   .human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HumanidDecryptDemoComponent, [{
    type: Component,
    args: [{ selector: "app-humanid-decrypt-demo", standalone: true, imports: [
      FormsModule,
      NgClass,
      TranslocoModule,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoStageCardComponent,
      DemoCapturePanelComponent,
      DemoRelatedDocsSectionComponent,
      DemoRasterImageComponent,
      HumanIdDecryptResultComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<app-demo-page-shell sectionLink="/smart-enroll/demos" sectionLabelKey="nav.smart_enroll" demosLink="/smart-enroll/demos">
    <app-demo-stage-hero
        [eyebrow]="'smartEnrollDemos.demoStage.humanAuthn' | transloco"
        [title]="(step === 'result' ? 'smartEnrollDemos.humanidDecrypt.heroTitleResult' : 'smartEnrollDemos.humanidDecrypt.heroTitle') | transloco"
        [subtitle]="'smartEnrollDemos.humanidDecrypt.heroSubtitle' | transloco"
    />

    @if (!authChecked) {
        <div class="h-60 rounded-2xl bg-stone-200/70 animate-pulse dark:bg-gray-800"></div>
    } @else if (step === 'form') {
        <form class="grid grid-cols-1 items-start gap-6 lg:grid-cols-12" (submit)="submit($event)">
            <!-- Left Column: Encrypted HumanID Proof Input & Optional Password -->
            <div class="lg:col-span-6">
                <app-demo-stage-card
                    number="01"
                    [title]="'smartEnrollDemos.demoStage.proofTitle' | transloco"
                    [help]="'smartEnrollDemos.demoStage.proofHelp' | transloco"
                >
                    <div class="space-y-5">
                        <div>
                            <p id="dec-mode-label" class="mb-2 block text-xs font-semibold text-stone-800 dark:text-stone-200">
                                {{ 'smartEnrollDemos.humanidDecrypt.humanIdModeLabel' | transloco }}
                            </p>
                            <div
                                role="group"
                                aria-labelledby="dec-mode-label"
                                class="grid grid-cols-2 rounded-xl border border-stone-200 bg-stone-100 p-1 dark:border-gray-700 dark:bg-gray-800"
                            >
                                <button
                                    type="button"
                                    [attr.aria-pressed]="proofMode === 'paste'"
                                    (click)="setProofMode('paste')"
                                    class="min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
                                    [ngClass]="
                                        proofMode === 'paste'
                                            ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white'
                                            : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                    "
                                >
                                    {{ 'smartEnrollDemos.humanidDecrypt.pasteString' | transloco }}
                                </button>
                                <button
                                    type="button"
                                    [attr.aria-pressed]="proofMode === 'qr'"
                                    (click)="setProofMode('qr')"
                                    class="min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
                                    [ngClass]="
                                        proofMode === 'qr'
                                            ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white'
                                            : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                    "
                                >
                                    {{ 'smartEnrollDemos.humanidDecrypt.uploadQrImage' | transloco }}
                                </button>
                            </div>
                        </div>

                        @if (proofMode === 'paste') {
                            <div>
                                <label class="mb-1.5 block text-xs font-semibold text-stone-800 dark:text-stone-200" for="dec-proof">
                                    {{ 'smartEnrollDemos.humanidDecrypt.proofLabel' | transloco }}
                                    <span class="text-red-600 dark:text-red-400" aria-hidden="true">{{ 'smartEnrollDemos.common.requiredStar' | transloco }}</span>
                                </label>
                                <textarea
                                    id="dec-proof"
                                    required
                                    rows="5"
                                    autocorrect="off"
                                    autocapitalize="none"
                                    spellcheck="false"
                                    [(ngModel)]="humanID"
                                    name="humanID"
                                    [placeholder]="'smartEnrollDemos.humanidDecrypt.proofPlaceholder' | transloco"
                                    class="demo-input font-mono text-xs leading-relaxed"
                                ></textarea>
                            </div>
                        } @else {
                            <div class="space-y-3">
                                <p class="text-xs text-stone-500 dark:text-stone-400">{{ 'smartEnrollDemos.humanidDecrypt.qrUploadHelp' | transloco }}</p>
                                <label
                                    for="dec-qr-file"
                                    class="flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 py-7 text-center transition-colors cursor-pointer"
                                    [ngClass]="
                                        isQrDragging
                                            ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30'
                                            : 'border-stone-300 bg-stone-50/70 hover:border-blue-500 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-800/40 dark:hover:border-blue-500'
                                    "
                                    (dragover)="onQrDragOver($event)"
                                    (dragleave)="onQrDragLeave($event)"
                                    (drop)="onQrDrop($event)"
                                >
                                    <div class="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400">
                                        <span class="material-symbols-outlined text-xl" aria-hidden="true">qr_code_scanner</span>
                                    </div>
                                    <span class="text-xs font-semibold text-stone-900 dark:text-white">
                                        {{ (qrExtracting ? 'smartEnrollDemos.humanidDecrypt.readingQr' : 'smartEnrollDemos.humanidDecrypt.chooseQrImage') | transloco }}
                                    </span>
                                    <span class="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
                                        {{ 'smartEnrollDemos.humanidDecrypt.secondaryPngJpeg' | transloco }}
                                    </span>
                                </label>
                                <input id="dec-qr-file" type="file" accept="image/png,image/jpeg,image/jpg,image/*" class="sr-only" (change)="onQrFile($event)" />
                                @if (qrPreview) {
                                    <app-demo-raster-image [src]="qrPreview" [alt]="'smartEnrollDemos.humanidDecrypt.qrPreviewAlt' | transloco" [width]="400" [height]="160" className="max-h-40 w-auto rounded-xl border border-stone-200 bg-white p-2 object-contain dark:border-gray-700" />
                                }
                                @if (humanID && proofMode === 'qr') {
                                    <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                                        <p class="mb-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">{{ 'smartEnrollDemos.humanidDecrypt.extractedHeading' | transloco }}</p>
                                        <p class="line-clamp-4 break-all font-mono text-[0.7rem] text-stone-800 dark:text-stone-200">{{ humanID }}</p>
                                    </div>
                                }
                            </div>
                        }

                        <div>
                            <label class="mb-1.5 block text-xs font-semibold text-stone-800 dark:text-stone-200" for="dec-pw">
                                {{ 'smartEnrollDemos.humanidDecrypt.passwordOptional' | transloco }}
                            </label>
                            <input
                                id="dec-pw"
                                type="text"
                                autocomplete="off"
                                [(ngModel)]="password"
                                name="password"
                                [placeholder]="'smartEnrollDemos.humanidDecrypt.passwordPlaceholder' | transloco"
                                class="demo-input"
                            />
                        </div>
                    </div>
                </app-demo-stage-card>
            </div>

            <!-- Right Column: Compact Upload-First Face Capture + Unlock CTA -->
            <div class="flex flex-col gap-5 lg:col-span-6">
                <app-demo-capture-panel
                    fileInputId="humanid-decrypt-face-file"
                    stepBadge="02"
                    [title]="'smartEnrollDemos.personForm.faceTitle' | transloco"
                    [subtitle]="'smartEnrollDemos.humanidDecrypt.chooseOneDescription' | transloco"
                    [required]="true"
                    [uploadTitle]="'smartEnrollDemos.humanidDecrypt.uploadPrimary' | transloco"
                    [cameraFooterText]="'smartEnrollDemos.humanidDecrypt.cameraSubtitle' | transloco"
                    [previewUrl]="facePreview"
                    [highlighted]="faceHighlighted"
                    [(captureMode)]="captureMode"
                    (filePicked)="onFilePicked($event)"
                    (captured)="onCapture($event)"
                    (captureError)="error = $event"
                    (cleared)="clearFace()"
                />

                @if (error) {
                    <div role="alert" class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                        {{ error }}
                    </div>
                }
                @if (qrExtractMessage) {
                    <div role="status" class="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs text-blue-700 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300">
                        {{ qrExtractMessage }}
                    </div>
                }

                <button type="submit" [disabled]="!canDecrypt" class="demo-btn-primary w-full">
                    <span class="material-symbols-outlined text-lg" aria-hidden="true">lock_open</span>
                    {{ 'smartEnrollDemos.humanidDecrypt.decryptCta' | transloco }}
                </button>
            </div>
        </form>
    } @else if (step === 'processing') {
        <div class="mx-auto w-full max-w-2xl">
            <div class="rounded-2xl border border-stone-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-gray-900">
                <div class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-2 border-blue-600/30 border-t-blue-600"></div>
                <p class="text-sm font-medium text-stone-600 dark:text-stone-300">{{ 'smartEnrollDemos.humanidDecrypt.processing' | transloco }}</p>
            </div>
        </div>
    } @else {
        <app-human-id-decrypt-result [result]="result" (tryAgain)="reset()" (backToDemos)="backToDemos()" />
    }

    @if (showApiReference) {
        <details class="rounded-2xl border border-stone-200 bg-white px-5 py-3.5 text-left dark:border-gray-800 dark:bg-gray-900 group">
            <summary class="cursor-pointer list-none font-semibold text-xs text-stone-700 dark:text-stone-300 flex items-center justify-between gap-2">
                <span class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-base text-blue-600 dark:text-blue-400" aria-hidden="true">menu_book</span>
                    {{ 'smartEnrollDemos.humanidDecrypt.apiRefSummary' | transloco }}
                </span>
                <span class="material-symbols-outlined text-stone-400 group-open:rotate-180 transition-transform text-lg">expand_more</span>
            </summary>
            <div class="mt-3 border-t border-stone-100 pt-3 text-xs leading-relaxed text-stone-600 dark:border-gray-800 dark:text-stone-400">
                <p>{{ 'smartEnrollDemos.humanidDecrypt.apiBullet1' | transloco }}</p>
            </div>
        </details>
    }

    <app-demo-related-docs-section [items]="relatedDocs" />
</app-demo-page-shell>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-enroll/demos/styles/_demos-theme.scss */\n.smart-enroll-demos {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos .material-symbols-outlined {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos .glass-panel-dark {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos .scan-line {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: demoScanAnim 3s linear infinite;\n}\n@keyframes demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos .scanner-corner-tl,\n.smart-enroll-demos .scanner-corner-tr,\n.smart-enroll-demos .scanner-corner-bl,\n.smart-enroll-demos .scanner-corner-br {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos .scanner-corner-tl {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-tr {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-bl {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-br {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .blueprint-grid {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos .bg-primary-cta {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos .demo-btn-primary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos .demo-btn-primary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-primary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-primary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .demo-btn-secondary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos .demo-btn-secondary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-secondary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-secondary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .shadow-primary {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos .shadow-ring-frost {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos .shadow-ambient {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos .border-frost {\n  border-color: var(--frost);\n}\n.smart-enroll-demos .scanning-ring {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos .bg-surface {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos .bg-surface-container {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .bg-surface-container-low {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .bg-surface-container-high {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .bg-surface-container-lowest {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos .bg-error-container\\/20 {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos .text-on-surface {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos .text-on-surface-variant {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .text-on-primary-container {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos .text-primary {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .text-error {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos .border-outline-variant\\/20 {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos .border-outline-variant\\/30 {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos .border-outline-variant\\/15 {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos .border-outline-variant\\/10 {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos .border-error\\/20 {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos .border-error {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos .placeholder-on-surface-variant\\/50::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos .hover\\:bg-surface-container:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .focus\\:border-primary\\/60:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos .hover\\:border-primary\\/40:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos .ring-primary-20 {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos .bg-primary-10 {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos .selected-liveness {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .human-id-liveness-toggle:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos .human-id-liveness-toggle--on {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon--on {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--decrypt {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track--on {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-callout {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .selected-tolerance {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos .demo-range-input {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos .demo-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos .demo-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos .demo-range-input {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-input {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos .demo-input::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos .demo-input:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark .smart-enroll-demos {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .glass-panel-dark {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark .smart-enroll-demos .demo-btn-primary {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark .smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark .smart-enroll-demos .demo-btn-secondary {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark .smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark .smart-enroll-demos input[type=date] {\n  color-scheme: dark;\n}\n.dark .smart-enroll-demos input[type=date]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark .smart-enroll-demos .demo-range-input {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark .smart-enroll-demos .demo-input {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark .smart-enroll-demos .demo-input::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark .smart-enroll-demos .demo-input:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark .smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub .demo-card,\n.human-authn-demos-hub .demo-card {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub .demo-card:hover,\n.human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark .smart-enroll-demos-hub .demo-card:hover,\n.dark .human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HumanidDecryptDemoComponent, { className: "HumanidDecryptDemoComponent", filePath: "src/app/modules/smart-enroll/demos/pages/humanid-decrypt/humanid-decrypt-demo.component.ts", lineNumber: 50 });
})();
export {
  HumanidDecryptDemoComponent
};
//# sourceMappingURL=chunk-5AVINTYN.js.map
