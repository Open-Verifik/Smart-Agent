import {
  StatusCheckService
} from "./chunk-CGHJX754.js";
import {
  UsageApiService
} from "./chunk-6GQPN36I.js";
import "./chunk-Y7NLVJFT.js";
import {
  postmanCountryFlagUi
} from "./chunk-OP3KD47S.js";
import {
  getVerifikDocsUrls
} from "./chunk-LLKZBS5Z.js";
import {
  DateTime
} from "./chunk-KEGR3TMU.js";
import "./chunk-FQKE4M5F.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-OF3FUPUM.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import {
  SessionService
} from "./chunk-ZR4PLY7J.js";
import "./chunk-VSMCVSAC.js";
import "./chunk-M3252ONK.js";
import {
  MatDialog,
  MatDialogModule
} from "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import {
  MatButtonModule
} from "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-XSG62WKF.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService,
  takeUntilDestroyed
} from "./chunk-QWSFT3VT.js";
import "./chunk-3IWEH3PB.js";
import "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DecimalPipe,
  DestroyRef,
  NgClass,
  Subject,
  ViewChild,
  catchError,
  computed,
  finalize,
  from,
  inject,
  mergeMap,
  of,
  setClassMetadata,
  signal,
  takeUntil,
  tap,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵpureFunction5,
  ɵɵqueryRefresh,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-QFOMXKRG.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/status-check/availability-card/availability-card.component.ts
var _c0 = (a0) => ({ target: a0 });
var _c1 = (a0, a1) => ({ met: a0, total: a1 });
var _c2 = (a0, a1, a2) => ({ ok: a0, failed: a1, excluded: a2 });
var _forTrack0 = ($index, $item) => $item.month;
var _forTrack1 = ($index, $item) => $item.code;
function AvailabilityCardComponent_ng_container_0_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275element(1, "span", 13);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r1("network.overview.sla_badge", \u0275\u0275pureFunction1(4, _c0, \u0275\u0275pipeBind2(3, 1, ctx_r1.target() * 100, "1.0-1"))), " ");
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r1("network.availability.monthsMet", \u0275\u0275pureFunction2(1, _c1, ctx_r1.monthsMet(), ctx_r1.closedMonths().length)), " ");
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "div", 14)(2, "div", 15)(3, "div", 16)(4, "div", 14)(5, "div", 15)(6, "div", 16);
    \u0275\u0275elementEnd();
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r1("network.availability.error"), " ");
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r1("network.availability.empty"), " ");
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_For_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
  }
  if (rf & 2) {
    const bar_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, bar_r3.percent, "1.1-1"), "% ");
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_For_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2014 ");
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "span", 25);
    \u0275\u0275template(2, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_For_6_Conditional_2_Template, 2, 4)(3, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_For_6_Conditional_3_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 26);
    \u0275\u0275element(5, "div", 27);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const bar_r3 = ctx.$implicit;
    const t_r1 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275conditional(bar_r3.percent !== null ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275classMap(bar_r3.tone);
    \u0275\u0275styleProp("height", bar_r3.height, "%");
    \u0275\u0275classProp("opacity-65", bar_r3.partial);
    \u0275\u0275property("matTooltip", t_r1("network.availability.barTooltip", \u0275\u0275pureFunction3(12, _c2, bar_r3.successes, bar_r3.serviceFailures, bar_r3.clientErrors)));
    \u0275\u0275attribute("aria-label", bar_r3.label + ": " + (bar_r3.percent !== null ? \u0275\u0275pipeBind2(6, 9, bar_r3.percent, "1.1-2") + "%" : "\u2014"));
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_For_9_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r1("network.availability.partial"), " ");
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23)(1, "span", 28);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_For_9_Conditional_3_Template, 2, 1, "span", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bar_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(bar_r4.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(bar_r4.partial ? 3 : -1);
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_Conditional_10_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 32)(1, "span", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 34);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_17_0;
    const service_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(service_r5.name || service_r5.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 2, ((tmp_17_0 = service_r5.sli) !== null && tmp_17_0 !== void 0 ? tmp_17_0 : 0) * 100, "1.1-2"), "% ");
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "p", 30);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 31);
    \u0275\u0275repeaterCreate(4, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_Conditional_10_For_5_Template, 6, 5, "li", 32, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r1("network.availability.belowTarget"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.weakServices());
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18);
    \u0275\u0275element(2, "div", 19);
    \u0275\u0275pipe(3, "number");
    \u0275\u0275elementStart(4, "div", 20);
    \u0275\u0275repeaterCreate(5, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_For_6_Template, 7, 16, "div", 21, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 22);
    \u0275\u0275repeaterCreate(8, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_For_9_Template, 4, 2, "span", 23, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_Conditional_10_Template, 6, 1, "div", 24);
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r1("network.availability.title"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("bottom", ctx_r1.targetOffset(), "%");
    \u0275\u0275attribute("aria-label", t_r1("network.availability.targetLine", \u0275\u0275pureFunction1(8, _c0, \u0275\u0275pipeBind2(3, 5, ctx_r1.target() * 100, "1.0-1"))));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.bars());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.bars());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.weakServices().length ? 10 : -1);
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_0_Template, 2, 1, "p", 10)(1, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Conditional_1_Template, 11, 10);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(!ctx_r1.hasData() ? 0 : 1);
  }
}
function AvailabilityCardComponent_ng_container_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 1)(1, "div")(2, "div", 2)(3, "div", 3)(4, "h3", 4);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 5);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 6);
    \u0275\u0275template(10, AvailabilityCardComponent_ng_container_0_Conditional_1_Conditional_10_Template, 4, 6, "span", 7)(11, AvailabilityCardComponent_ng_container_0_Conditional_1_Conditional_11_Template, 2, 4, "span", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_12_Template, 7, 0, "div", 9)(13, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_13_Template, 2, 1, "p", 10)(14, AvailabilityCardComponent_ng_container_0_Conditional_1_Case_14_Template, 2, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 11);
    \u0275\u0275text(16);
    \u0275\u0275elementStart(17, "a", 12);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_8_0;
    const t_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-busy", ctx_r1.state() === "loading");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r1("network.availability.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r1("network.availability.subtitle", \u0275\u0275pureFunction1(12, _c0, \u0275\u0275pipeBind2(8, 9, ctx_r1.target() * 100, "1.0-1"))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.state() === "ready" ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.state() === "ready" && ctx_r1.closedMonths().length ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_8_0 = ctx_r1.state()) === "loading" ? 12 : tmp_8_0 === "error" ? 13 : tmp_8_0 === "ready" ? 14 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r1("network.availability.footnote"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.docsUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r1("network.availability.docs"), " ");
  }
}
function AvailabilityCardComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AvailabilityCardComponent_ng_container_0_Conditional_1_Template, 19, 14, "section", 1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.state() !== "hidden" ? 1 : -1);
  }
}
var BAR_TONES = { met: "bg-emerald-500", missed: "bg-rose-500", none: "bg-gray-200 dark:bg-gray-800" };
var CHART_FLOOR = 0.9;
var AvailabilityCardComponent = class _AvailabilityCardComponent {
  constructor() {
    this._usageApi = inject(UsageApiService);
    this._transloco = inject(TranslocoService);
    this._destroyRef = inject(DestroyRef);
    this.state = signal("loading");
    this.report = signal(null);
    this.target = computed(() => this.report()?.target ?? 0.95);
    this.targetOffset = computed(() => this._barHeight(this.target()));
    this.bars = computed(() => {
      const lang = this._transloco.getActiveLang() || "en";
      const formatter = new Intl.DateTimeFormat(lang === "es" ? "es" : "en", { month: "short", year: "numeric", timeZone: "UTC" });
      return (this.report()?.months ?? []).map((month) => __spreadProps(__spreadValues({}, month), {
        label: formatter.format(/* @__PURE__ */ new Date(`${month.month}-01T00:00:00Z`)),
        percent: month.sli === null ? null : month.sli * 100,
        height: month.sli === null ? 0 : this._barHeight(month.sli),
        tone: month.met === true ? BAR_TONES.met : month.met === false ? BAR_TONES.missed : BAR_TONES.none
      }));
    });
    this.hasData = computed(() => this.bars().some((bar) => bar.sli !== null));
    this.closedMonths = computed(() => this.bars().filter((bar) => !bar.partial && bar.sli !== null));
    this.monthsMet = computed(() => this.closedMonths().filter((bar) => bar.met).length);
    this.weakServices = computed(() => {
      const latest = [...this.bars()].reverse().find((bar) => bar.sli !== null);
      if (!latest)
        return [];
      return latest.services.filter((service) => service.sli !== null && service.sli < this.target()).sort((a, b) => (a.sli ?? 0) - (b.sli ?? 0)).slice(0, 3);
    });
    this.docsUrl = () => getVerifikDocsUrls(this._transloco.getActiveLang()).usageApi;
    this._barHeight = (sli) => {
      const clamped = Math.min(1, Math.max(CHART_FLOOR, sli));
      return Math.max(4, (clamped - CHART_FLOOR) / (1 - CHART_FLOOR) * 100);
    };
  }
  ngOnInit() {
    if (!localStorage.getItem("accessToken")) {
      this.state.set("hidden");
      return;
    }
    this._usageApi.getAvailability(6).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (report) => {
        this.report.set(report);
        this.state.set("ready");
      },
      error: (error) => this.state.set(error?.status === 401 || error?.status === 403 ? "hidden" : "error")
    });
  }
  static {
    this.\u0275fac = function AvailabilityCardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AvailabilityCardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AvailabilityCardComponent, selectors: [["app-availability-card"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "h-full", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-4", "sm:p-5", "flex", "flex-col", "justify-between", "overflow-hidden", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-2.5"], [1, "min-w-0", "flex-1"], [1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-xs", "leading-relaxed", "text-stone-500", "dark:text-gray-400"], [1, "flex", "flex-wrap", "items-center", "gap-1.5", "shrink-0", "max-w-full"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-amber-500/25", "bg-amber-500/10", "px-2.5", "py-1", "text-[11px]", "font-semibold", "text-amber-700", "dark:text-amber-300", "whitespace-nowrap"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-stone-200", "bg-stone-50", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-stone-700", "dark:border-gray-800", "dark:bg-gray-800/70", "dark:text-gray-200", "whitespace-nowrap", "tabular-nums"], ["aria-hidden", "true", 1, "mt-5", "grid", "grid-cols-6", "gap-2", "items-end", "h-32", "animate-pulse"], [1, "mt-5", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3.5", "py-3", "text-xs", "text-stone-500", "dark:border-gray-800", "dark:bg-gray-800/40", "dark:text-gray-400"], [1, "mt-4", "pt-3", "border-t", "border-stone-100", "dark:border-gray-800", "text-[11px]", "leading-relaxed", "text-stone-500", "dark:text-gray-400"], ["target", "_blank", "rel", "noopener noreferrer", 1, "font-medium", "text-indigo-600", "hover:underline", "underline-offset-2", "dark:text-indigo-400", 3, "href"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-amber-500", "shrink-0"], [1, "h-20", "rounded-t-md", "bg-stone-200", "dark:bg-gray-800"], [1, "h-24", "rounded-t-md", "bg-stone-200", "dark:bg-gray-800"], [1, "h-28", "rounded-t-md", "bg-stone-200", "dark:bg-gray-800"], [1, "mt-5"], ["role", "list", 1, "relative", "h-32", "pt-5"], [1, "pointer-events-none", "absolute", "inset-x-0", "z-10", "border-t", "border-dashed", "border-amber-500/80"], [1, "flex", "h-full", "items-end", "gap-2", "sm:gap-3"], ["role", "listitem", 1, "flex", "h-full", "min-w-0", "flex-1", "flex-col", "items-center", "justify-end"], [1, "mt-2", "flex", "gap-2", "sm:gap-3"], [1, "min-w-0", "flex-1", "text-center", "text-[11px]", "font-medium", "text-stone-500", "dark:text-gray-400"], [1, "mt-4", "border-t", "border-stone-100", "pt-3", "dark:border-gray-800"], [1, "mb-1.5", "w-full", "text-center", "text-[10px]", "sm:text-[11px]", "font-semibold", "tabular-nums", "truncate", "text-stone-700", "dark:text-gray-200"], [1, "w-full", "flex-1", "flex", "items-end", "justify-center", "min-h-0"], ["tabindex", "0", 1, "w-full", "max-w-10", "rounded-t-md", "transition-[height]", "duration-500", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-indigo-500", 3, "matTooltip"], [1, "block", "truncate"], [1, "mt-0.5", "block", "text-[9.5px]", "font-medium", "leading-tight", "tracking-normal", "whitespace-normal", "text-amber-600", "dark:text-amber-400"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-gray-400"], [1, "mt-2", "space-y-1.5"], [1, "flex", "items-center", "justify-between", "gap-3", "text-xs", "text-stone-700", "dark:text-gray-200", "min-w-0"], [1, "min-w-0", "truncate"], [1, "shrink-0", "font-mono", "tabular-nums", "font-medium", "text-rose-600", "dark:text-rose-400"]], template: function AvailabilityCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, AvailabilityCardComponent_ng_container_0_Template, 2, 1, "ng-container", 0);
      }
    }, dependencies: [DecimalPipe, MatIconModule, MatTooltipModule, MatTooltip, TranslocoModule, TranslocoDirective], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AvailabilityCardComponent, [{
    type: Component,
    args: [{ selector: "app-availability-card", standalone: true, imports: [DecimalPipe, MatIconModule, MatTooltipModule, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    @if (state() !== 'hidden') {
        <section
            class="h-full rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 flex flex-col justify-between overflow-hidden dark:border-gray-800 dark:bg-gray-900"
            [attr.aria-busy]="state() === 'loading'"
        >
            <div>
                <div class="flex flex-wrap items-start justify-between gap-2.5">
                    <div class="min-w-0 flex-1">
                        <h3 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                            {{ t('network.availability.title') }}
                        </h3>
                        <p class="mt-1 text-xs leading-relaxed text-stone-500 dark:text-gray-400">
                            {{ t('network.availability.subtitle', { target: (target() * 100 | number: '1.0-1') }) }}
                        </p>
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5 shrink-0 max-w-full">
                        @if (state() === 'ready') {
                            <span
                                class="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300 whitespace-nowrap"
                            >
                                <span class="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" aria-hidden="true"></span>
                                {{ t('network.overview.sla_badge', { target: (target() * 100 | number: '1.0-1') }) }}
                            </span>
                        }
                        @if (state() === 'ready' && closedMonths().length) {
                            <span
                                class="inline-flex items-center rounded-full border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-medium text-stone-700 dark:border-gray-800 dark:bg-gray-800/70 dark:text-gray-200 whitespace-nowrap tabular-nums"
                            >
                                {{ t('network.availability.monthsMet', { met: monthsMet(), total: closedMonths().length }) }}
                            </span>
                        }
                    </div>
                </div>

                @switch (state()) {
                    @case ('loading') {
                        <div class="mt-5 grid grid-cols-6 gap-2 items-end h-32 animate-pulse" aria-hidden="true">
                            <div class="h-20 rounded-t-md bg-stone-200 dark:bg-gray-800"></div>
                            <div class="h-24 rounded-t-md bg-stone-200 dark:bg-gray-800"></div>
                            <div class="h-28 rounded-t-md bg-stone-200 dark:bg-gray-800"></div>
                            <div class="h-20 rounded-t-md bg-stone-200 dark:bg-gray-800"></div>
                            <div class="h-24 rounded-t-md bg-stone-200 dark:bg-gray-800"></div>
                            <div class="h-28 rounded-t-md bg-stone-200 dark:bg-gray-800"></div>
                        </div>
                    }
                    @case ('error') {
                        <p class="mt-5 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-3 text-xs text-stone-500 dark:border-gray-800 dark:bg-gray-800/40 dark:text-gray-400">
                            {{ t('network.availability.error') }}
                        </p>
                    }
                    @case ('ready') {
                        @if (!hasData()) {
                            <p class="mt-5 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-3 text-xs text-stone-500 dark:border-gray-800 dark:bg-gray-800/40 dark:text-gray-400">
                                {{ t('network.availability.empty') }}
                            </p>
                        } @else {
                            <div class="mt-5">
                                <div class="relative h-32 pt-5" role="list" [attr.aria-label]="t('network.availability.title')">
                                    <div
                                        class="pointer-events-none absolute inset-x-0 z-10 border-t border-dashed border-amber-500/80"
                                        [style.bottom.%]="targetOffset()"
                                        [attr.aria-label]="t('network.availability.targetLine', { target: (target() * 100 | number: '1.0-1') })"
                                    ></div>
                                    <div class="flex h-full items-end gap-2 sm:gap-3">
                                        @for (bar of bars(); track bar.month) {
                                            <div class="flex h-full min-w-0 flex-1 flex-col items-center justify-end" role="listitem">
                                                <span class="mb-1.5 w-full text-center text-[10px] sm:text-[11px] font-semibold tabular-nums truncate text-stone-700 dark:text-gray-200">
                                                    @if (bar.percent !== null) {
                                                        {{ bar.percent | number: '1.1-1' }}%
                                                    } @else {
                                                        \u2014
                                                    }
                                                </span>
                                                <div class="w-full flex-1 flex items-end justify-center min-h-0">
                                                    <div
                                                        class="w-full max-w-10 rounded-t-md transition-[height] duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
                                                        tabindex="0"
                                                        [class]="bar.tone"
                                                        [class.opacity-65]="bar.partial"
                                                        [style.height.%]="bar.height"
                                                        [matTooltip]="t('network.availability.barTooltip', { ok: bar.successes, failed: bar.serviceFailures, excluded: bar.clientErrors })"
                                                        [attr.aria-label]="bar.label + ': ' + (bar.percent !== null ? (bar.percent | number: '1.1-2') + '%' : '\u2014')"
                                                    ></div>
                                                </div>
                                            </div>
                                        }
                                    </div>
                                </div>
                                <div class="mt-2 flex gap-2 sm:gap-3">
                                    @for (bar of bars(); track bar.month) {
                                        <span class="min-w-0 flex-1 text-center text-[11px] font-medium text-stone-500 dark:text-gray-400">
                                            <span class="block truncate">{{ bar.label }}</span>
                                            @if (bar.partial) {
                                                <span class="mt-0.5 block text-[9.5px] font-medium leading-tight tracking-normal whitespace-normal text-amber-600 dark:text-amber-400">
                                                    {{ t('network.availability.partial') }}
                                                </span>
                                            }
                                        </span>
                                    }
                                </div>
                            </div>

                            @if (weakServices().length) {
                                <div class="mt-4 border-t border-stone-100 pt-3 dark:border-gray-800">
                                    <p class="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-gray-400">
                                        {{ t('network.availability.belowTarget') }}
                                    </p>
                                    <ul class="mt-2 space-y-1.5">
                                        @for (service of weakServices(); track service.code) {
                                            <li class="flex items-center justify-between gap-3 text-xs text-stone-700 dark:text-gray-200 min-w-0">
                                                <span class="min-w-0 truncate">{{ service.name || service.code }}</span>
                                                <span class="shrink-0 font-mono tabular-nums font-medium text-rose-600 dark:text-rose-400">
                                                    {{ (service.sli ?? 0) * 100 | number: '1.1-2' }}%
                                                </span>
                                            </li>
                                        }
                                    </ul>
                                </div>
                            }
                        }
                    }
                }
            </div>

            <p class="mt-4 pt-3 border-t border-stone-100 dark:border-gray-800 text-[11px] leading-relaxed text-stone-500 dark:text-gray-400">
                {{ t('network.availability.footnote') }}
                <a
                    class="font-medium text-indigo-600 hover:underline underline-offset-2 dark:text-indigo-400"
                    [href]="docsUrl()"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {{ t('network.availability.docs') }}
                </a>
            </p>
        </section>
    }
</ng-container>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AvailabilityCardComponent, { className: "AvailabilityCardComponent", filePath: "src/app/modules/status-check/availability-card/availability-card.component.ts", lineNumber: 34 });
})();

// src/app/modules/status-check/status-lane.util.ts
var DOWN_STATUSES = ["failed", "timedOut"];
var UP_STATUSES = ["ok", "noData"];
var DEGRADED_STATUSES = ["degraded"];
var UNMEASURED_STATUSES = ["configError", "billingBlocked", "authError", "inconclusive"];
var AWAITING = "awaiting";
var HISTORY_POINTS = 50;
var laneOf = (status) => {
  if (!status || status === AWAITING)
    return "awaiting";
  if (UP_STATUSES.includes(status))
    return "up";
  if (DEGRADED_STATUSES.includes(status))
    return "degraded";
  if (DOWN_STATUSES.includes(status))
    return "down";
  if (UNMEASURED_STATUSES.includes(status))
    return "unmeasured";
  return "unmeasured";
};
var isMeasured = (status) => {
  const lane = laneOf(status);
  return lane === "up" || lane === "degraded" || lane === "down";
};
var uptimePercentage = (points) => {
  const measured = (points || []).filter((point) => isMeasured(point?.status));
  if (measured.length === 0)
    return null;
  const downCount = measured.filter((point) => laneOf(point.status) === "down").length;
  return (measured.length - downCount) * 100 / measured.length;
};
var measuredCount = (points) => (points || []).filter((point) => isMeasured(point?.status)).length;
var cardStatus = (latestTick, fallbackStatus) => latestTick?.status || fallbackStatus || AWAITING;
var probeHistory = (records, limit) => (records || []).filter((record) => record?.bucketMinutes == null).slice(0, limit);
var HISTORY_FILLER = {
  group: "apiRequest",
  status: AWAITING,
  responseTime: 0,
  createdAt: null
};
var adminChartPoints = (records, limit = HISTORY_POINTS) => {
  const probes = probeHistory(records, limit);
  const padding = Array.from({ length: Math.max(0, limit - probes.length) }, () => __spreadValues({}, HISTORY_FILLER));
  return [...probes, ...padding].reverse();
};
var latestChartPoint = (points) => [...points || []].reverse().find((point) => point?.createdAt && point.status !== AWAITING) || null;

// src/app/modules/status-check/status-overview.util.ts
var resolveLane = (item) => {
  if (item.lane)
    return item.lane;
  return laneOf(item.latestStatus || item.lastStatus || "");
};
var summarizeStatusOverview = (items) => {
  const list = items || [];
  let operational = 0;
  let degraded = 0;
  let down = 0;
  let unmeasured = 0;
  let subscribed = 0;
  const latencies = [];
  for (const item of list) {
    const lane = resolveLane(item);
    if (lane === "up")
      operational += 1;
    else if (lane === "degraded")
      degraded += 1;
    else if (lane === "down")
      down += 1;
    else
      unmeasured += 1;
    if (item.subscribed)
      subscribed += 1;
    if (lane !== "awaiting" && typeof item.lastResponseTime === "number" && Number.isFinite(item.lastResponseTime) && item.lastResponseTime > 0) {
      latencies.push(item.lastResponseTime);
    }
  }
  const measuredCount2 = operational + degraded + down;
  const issues = degraded + down;
  const globalOperationalPct = measuredCount2 > 0 ? Math.round((operational + degraded) * 100 / measuredCount2 * 10) / 10 : null;
  let medianLatencyMs = null;
  if (latencies.length > 0) {
    const sorted = [...latencies].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const rawMedian = sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    medianLatencyMs = Math.round(rawMedian);
  }
  return {
    total: list.length,
    operational,
    degraded,
    down,
    issues,
    unmeasured,
    subscribed,
    measuredCount: measuredCount2,
    globalOperationalPct,
    medianLatencyMs
  };
};
var buildStatusLatencySparkline = (rawPoints, width = 260, height = 56) => {
  const padX = 4;
  const padY = 6;
  const usableW = Math.max(1, width - padX * 2);
  const usableH = Math.max(1, height - padY * 2);
  const valid = (rawPoints || []).filter((pt) => {
    const lane = laneOf(pt?.status || "");
    return lane !== "awaiting" && pt?.createdAt != null && typeof pt?.responseTime === "number" && Number.isFinite(pt.responseTime) && pt.responseTime > 0;
  });
  if (valid.length === 0) {
    return {
      hasData: false,
      width,
      height,
      linePath: "",
      areaPath: "",
      points: [],
      minMs: null,
      avgMs: null,
      maxMs: null,
      latestMs: null
    };
  }
  const values = valid.map((pt) => pt.responseTime);
  const minMs = Math.round(Math.min(...values));
  const maxMs = Math.round(Math.max(...values));
  const avgMs = Math.round(values.reduce((acc, v) => acc + v, 0) / values.length);
  const latestMs = Math.round(values[values.length - 1]);
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const span = rawMax - rawMin;
  const coords = valid.map((pt, index) => {
    const val = pt.responseTime;
    const x = valid.length === 1 ? Math.round(width / 2 * 100) / 100 : Math.round((padX + index / (valid.length - 1) * usableW) * 100) / 100;
    const yRatio = span === 0 ? 0.5 : (val - rawMin) / span;
    const y = Math.round((padY + usableH * (1 - yRatio)) * 100) / 100;
    return {
      x,
      y,
      value: Math.round(val),
      status: pt.status || "ok",
      createdAt: pt.createdAt ?? null
    };
  });
  const baselineY = Math.round((height - 2) * 100) / 100;
  let linePath = "";
  let areaPath = "";
  if (coords.length === 1) {
    const only = coords[0];
    linePath = `M ${padX},${only.y} L ${width - padX},${only.y}`;
    areaPath = `M ${padX},${only.y} L ${width - padX},${only.y} L ${width - padX},${baselineY} L ${padX},${baselineY} Z`;
  } else {
    linePath = coords.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x},${pt.y}`).join(" ");
    const first = coords[0];
    const last = coords[coords.length - 1];
    areaPath = `${linePath} L ${last.x},${baselineY} L ${first.x},${baselineY} Z`;
  }
  return {
    hasData: true,
    width,
    height,
    linePath,
    areaPath,
    points: coords,
    minMs,
    avgMs,
    maxMs,
    latestMs
  };
};

// src/app/modules/status-check/status-pagination.util.ts
var DEFAULT_STATUS_PAGE_SIZE = 18;
var STATUS_PAGE_SIZE_OPTIONS = [12, 18, 36];
var paginateStatusItems = (items, requestedPage, pageSize = DEFAULT_STATUS_PAGE_SIZE) => {
  const list = items || [];
  const safePageSize = Number.isFinite(pageSize) && pageSize > 0 ? Math.floor(pageSize) : DEFAULT_STATUS_PAGE_SIZE;
  const totalItems = list.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const safePage = Math.min(Math.max(1, Math.floor(requestedPage || 1)), totalPages);
  if (totalItems === 0) {
    return {
      page: 1,
      pageSize: safePageSize,
      totalItems: 0,
      totalPages: 1,
      startIndex: 0,
      endIndex: 0,
      displayStart: 0,
      displayEnd: 0,
      items: []
    };
  }
  const startIndex = (safePage - 1) * safePageSize;
  const endIndex = Math.min(startIndex + safePageSize, totalItems);
  return {
    page: safePage,
    pageSize: safePageSize,
    totalItems,
    totalPages,
    startIndex,
    endIndex,
    displayStart: startIndex + 1,
    displayEnd: endIndex,
    items: list.slice(startIndex, endIndex)
  };
};
var buildStatusPageWindow = (currentPage, totalPages) => {
  const safeTotal = Math.max(1, Math.floor(totalPages || 1));
  const current = Math.min(Math.max(1, Math.floor(currentPage || 1)), safeTotal);
  if (safeTotal <= 7) {
    return Array.from({ length: safeTotal }, (_, idx) => idx + 1);
  }
  const pages = [1];
  if (current > 3) {
    pages.push("ellipsis");
  }
  const windowStart = Math.max(2, current - 1);
  const windowEnd = Math.min(safeTotal - 1, current + 1);
  for (let page = windowStart; page <= windowEnd; page += 1) {
    pages.push(page);
  }
  if (current < safeTotal - 2) {
    pages.push("ellipsis");
  }
  pages.push(safeTotal);
  return pages;
};

// src/app/modules/status-check/status-check.component.ts
var _c02 = ["countryStrip"];
var _c12 = (a0) => ({ count: a0 });
var _c22 = (a0, a1, a2) => ({ "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300": a0, "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300": a1, "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300": a2 });
var _c3 = (a0, a1, a2) => ({ "bg-emerald-500": a0, "bg-amber-500": a1, "bg-rose-500": a2 });
var _c4 = (a0) => ({ pct: a0 });
var _c5 = (a0, a1) => ({ checked: a0, total: a1 });
var _c6 = (a0, a1, a2) => ({ "bg-stone-300 dark:bg-gray-600": a0, "bg-amber-500": a1, "bg-rose-500": a2 });
var _c7 = (a0, a1, a2) => ({ "text-stone-900 dark:text-white": a0, "text-amber-600 dark:text-amber-400": a1, "text-rose-600 dark:text-rose-400": a2 });
var _c8 = () => [1, 2, 3, 4, 5, 6];
var _c9 = (a0, a1, a2, a3) => ({ "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300": a0, "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300": a1, "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300": a2, "border-stone-200 bg-stone-100 text-stone-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300": a3 });
var _c10 = (a0, a1, a2, a3) => ({ "bg-emerald-500": a0, "bg-amber-500": a1, "bg-rose-500": a2, "bg-stone-400 dark:bg-gray-500": a3 });
var _c11 = (a0, a1, a2, a3, a4) => ({ "bg-emerald-500/85 hover:bg-emerald-500": a0, "bg-amber-500/90 hover:bg-amber-500": a1, "bg-rose-500/90 hover:bg-rose-500": a2, "bg-stone-300 dark:bg-gray-600": a3, "bg-stone-200/80 dark:bg-gray-800": a4 });
var _c122 = (a0, a1, a2, a3) => ({ name: a0, min: a1, avg: a2, max: a3 });
var _c13 = (a0, a1, a2) => ({ "text-emerald-600 dark:text-emerald-400": a0, "text-amber-600 dark:text-amber-400": a1, "text-rose-600 dark:text-rose-400": a2 });
var _c14 = (a0, a1, a2) => ({ start: a0, end: a1, total: a2 });
var _forTrack02 = ($index, $item) => $item.name;
var _forTrack12 = ($index, $item) => $item.subject.method.code;
function StatusCheckComponent_div_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "span", 55);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(3, _c22, ctx_r2.overviewSummary.issues === 0, ctx_r2.overviewSummary.issues > 0 && ctx_r2.overviewSummary.down === 0, ctx_r2.overviewSummary.down > 0));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(7, _c3, ctx_r2.overviewSummary.issues === 0, ctx_r2.overviewSummary.issues > 0 && ctx_r2.overviewSummary.down === 0, ctx_r2.overviewSummary.down > 0));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.overview.global_operational", \u0275\u0275pureFunction1(11, _c4, ctx_r2.overviewSummary.globalOperationalPct)), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_24_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_24_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.scanAllStatuses());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.pagination.scan_all"), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_24_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 60);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_24_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.stopScanAll());
    });
    \u0275\u0275element(1, "span", 61);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("network.pagination.stop_scan"), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "span", 56);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, StatusCheckComponent_div_0_Conditional_24_Conditional_3_Template, 2, 1, "button", 57)(4, StatusCheckComponent_div_0_Conditional_24_Conditional_4_Template, 3, 1, "button", 58);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("network.pagination.checked_progress", \u0275\u0275pureFunction2(2, _c5, ctx_r2.hydratedCount, ctx_r2.dataSource.length)), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.hydratedCount < ctx_r2.dataSource.length && !ctx_r2.scanningAll ? 3 : ctx_r2.scanningAll ? 4 : -1);
  }
}
function StatusCheckComponent_div_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "div", 62)(2, "div", 62)(3, "div", 62)(4, "div", 62);
    \u0275\u0275elementEnd();
  }
}
function StatusCheckComponent_div_0_Conditional_26_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64)(1, "div", 65);
    \u0275\u0275element(2, "span", 71);
    \u0275\u0275elementStart(3, "span", 67);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 68);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("title", t_r2("network.overview.subscribed"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.overview.subscribed"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.overviewSummary.subscribed, " ");
  }
}
function StatusCheckComponent_div_0_Conditional_26_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.overviewSummary.medianLatencyMs, " ms ");
  }
}
function StatusCheckComponent_div_0_Conditional_26_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2014 ");
  }
}
function StatusCheckComponent_div_0_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 63)(2, "div", 64)(3, "div", 65);
    \u0275\u0275element(4, "span", 66);
    \u0275\u0275elementStart(5, "span", 67);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 68);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 64)(10, "div", 65);
    \u0275\u0275element(11, "span", 55);
    \u0275\u0275elementStart(12, "span", 67);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 69);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, StatusCheckComponent_div_0_Conditional_26_Conditional_16_Template, 7, 3, "div", 64);
    \u0275\u0275elementStart(17, "div", 64)(18, "div", 65);
    \u0275\u0275element(19, "span", 70);
    \u0275\u0275elementStart(20, "span", 67);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 68);
    \u0275\u0275template(23, StatusCheckComponent_div_0_Conditional_26_Conditional_23_Template, 1, 1)(24, StatusCheckComponent_div_0_Conditional_26_Conditional_24_Template, 1, 0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("title", t_r2("network.overview.operational"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.overview.operational"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.overviewSummary.operational, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(12, _c6, ctx_r2.overviewSummary.issues === 0, ctx_r2.overviewSummary.issues > 0 && ctx_r2.overviewSummary.down === 0, ctx_r2.overviewSummary.down > 0));
    \u0275\u0275advance();
    \u0275\u0275property("title", t_r2("network.overview.issues"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.overview.issues"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(16, _c7, ctx_r2.overviewSummary.issues === 0, ctx_r2.overviewSummary.issues > 0 && ctx_r2.overviewSummary.down === 0, ctx_r2.overviewSummary.down > 0));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.overviewSummary.issues, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isSignedIn ? 16 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("title", t_r2("network.overview.median_latency"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.overview.median_latency"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.overviewSummary.medianLatencyMs !== null ? 23 : 24);
  }
}
function StatusCheckComponent_div_0_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 26);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.overviewSummary.down > 0 ? "bg-rose-500" : "bg-amber-500");
  }
}
function StatusCheckComponent_div_0_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_43_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setHealthFilter("subscribed"));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 25);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.healthFilter === "subscribed" ? "bg-white text-stone-900 shadow-sm dark:bg-gray-900 dark:text-white" : "text-stone-600 hover:text-stone-900 dark:text-gray-400 dark:hover:text-gray-100");
    \u0275\u0275attribute("aria-pressed", ctx_r2.healthFilter === "subscribed");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("network.filters.subscribed"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.overviewSummary.subscribed, " ");
  }
}
function StatusCheckComponent_div_0_For_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", cat_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.categoryLabel(cat_r7));
  }
}
function StatusCheckComponent_div_0_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 72);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_61_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.filterData(""));
    });
    \u0275\u0275elementStart(1, "mat-icon", 73);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function StatusCheckComponent_div_0_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 74);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_64_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.scrollCountries(-220));
    });
    \u0275\u0275elementStart(1, "mat-icon", 75);
    \u0275\u0275text(2, "chevron_left");
    \u0275\u0275elementEnd()();
  }
}
function StatusCheckComponent_div_0_For_71_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 77);
    \u0275\u0275text(1, "public");
    \u0275\u0275elementEnd();
  }
}
function StatusCheckComponent_div_0_For_71_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 78);
  }
  if (rf & 2) {
    const country_r11 = \u0275\u0275nextContext().$implicit;
    const ui_r12 = \u0275\u0275readContextLet(0);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ui_r12.src, \u0275\u0275sanitizeUrl)("alt", ctx_r2.countryDisplayLabel(country_r11.name));
  }
}
function StatusCheckComponent_div_0_For_71_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 79);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ui_r12 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ui_r12.text);
  }
}
function StatusCheckComponent_div_0_For_71_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "button", 76);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_For_71_Template_button_click_1_listener() {
      const country_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleCountry(country_r11.name));
    });
    \u0275\u0275template(2, StatusCheckComponent_div_0_For_71_Conditional_2_Template, 2, 0, "mat-icon", 77)(3, StatusCheckComponent_div_0_For_71_Conditional_3_Template, 1, 2, "img", 78)(4, StatusCheckComponent_div_0_For_71_Conditional_4_Template, 2, 1, "span", 79);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 80);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const country_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    const ui_r13 = \u0275\u0275storeLet(ctx_r2.countryFlagUi(country_r11.name));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.selectedCountry === country_r11.name ? "border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300" : "border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 dark:border-gray-800 dark:bg-gray-800/40 dark:text-gray-300");
    \u0275\u0275attribute("aria-pressed", ctx_r2.selectedCountry === country_r11.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(ui_r13.k === "globe" ? 2 : ui_r13.k === "img" ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.countryDisplayLabel(country_r11.name));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(country_r11.count);
  }
}
function StatusCheckComponent_div_0_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 81);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_72_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.scrollCountries(220));
    });
    \u0275\u0275elementStart(1, "mat-icon", 75);
    \u0275\u0275text(2, "chevron_right");
    \u0275\u0275elementEnd()();
  }
}
function StatusCheckComponent_div_0_Conditional_86_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82);
    \u0275\u0275element(1, "div", 83)(2, "div", 84)(3, "div", 85)(4, "div", 86);
    \u0275\u0275elementEnd();
  }
}
function StatusCheckComponent_div_0_Conditional_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275repeaterCreate(1, StatusCheckComponent_div_0_Conditional_86_For_2_Template, 5, 0, "div", 82, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c8));
  }
}
function StatusCheckComponent_div_0_Conditional_87_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", t_r2("network.pagination.scan_issues_hint", \u0275\u0275pureFunction2(1, _c5, ctx_r2.hydratedCount, ctx_r2.dataSource.length)), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_87_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r2("network.no_services_desc"), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_87_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 92);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_87_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.scanAllStatuses());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.pagination.scan_all"), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_87_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 93);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_87_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.filters.clear"), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_87_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 87)(2, "mat-icon", 7);
    \u0275\u0275text(3, "dns");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3", 88);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 10);
    \u0275\u0275template(7, StatusCheckComponent_div_0_Conditional_87_Conditional_7_Template, 1, 4)(8, StatusCheckComponent_div_0_Conditional_87_Conditional_8_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 89);
    \u0275\u0275template(10, StatusCheckComponent_div_0_Conditional_87_Conditional_10_Template, 2, 1, "button", 90)(11, StatusCheckComponent_div_0_Conditional_87_Conditional_11_Template, 2, 1, "button", 91);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("network.no_services"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.healthFilter === "issues" && ctx_r2.hydratedCount < ctx_r2.dataSource.length ? 7 : 8);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.healthFilter === "issues" && ctx_r2.hydratedCount < ctx_r2.dataSource.length && !ctx_r2.scanningAll ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.hasActiveFilters() ? 11 : -1);
  }
}
function StatusCheckComponent_div_0_Conditional_88_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 100);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_88_Conditional_0_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.scanAllStatuses());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.pagination.scan_all"), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 101);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_88_Conditional_0_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.stopScanAll());
    });
    \u0275\u0275element(1, "span", 102);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("network.pagination.stop_scan"), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 94)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, StatusCheckComponent_div_0_Conditional_88_Conditional_0_Conditional_3_Template, 2, 1, "button", 98)(4, StatusCheckComponent_div_0_Conditional_88_Conditional_0_Conditional_4_Template, 3, 1, "button", 99);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("network.pagination.scan_issues_hint", \u0275\u0275pureFunction2(2, _c5, ctx_r2.hydratedCount, ctx_r2.dataSource.length)), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.scanningAll ? 3 : 4);
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 106);
    \u0275\u0275text(1, "public");
    \u0275\u0275elementEnd();
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 107);
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    const ui_r21 = \u0275\u0275readContextLet(1);
    \u0275\u0275property("src", ui_r21.src, \u0275\u0275sanitizeUrl)("alt", item_r20.subject.method.country || "");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ui_r21 = \u0275\u0275readContextLet(1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ui_r21.text, " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275element(1, "span", 130);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("network.pagination.checking"), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 117);
    \u0275\u0275element(1, "span", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_20_0;
    const item_r20 = \u0275\u0275nextContext().$implicit;
    const lane_r22 = \u0275\u0275readContextLet(0);
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(3, _c9, lane_r22 === "up", lane_r22 === "degraded", lane_r22 === "down", lane_r22 === "unmeasured" || lane_r22 === "awaiting"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(8, _c10, lane_r22 === "up", lane_r22 === "degraded", lane_r22 === "down", lane_r22 === "unmeasured" || lane_r22 === "awaiting"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.laneLabel((tmp_20_0 = ctx_r2.latestPoint(item_r20)) == null ? null : tmp_20_0.status), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 118);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.categoryLabel(item_r20.subject.method.baseCategory), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 119);
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 120);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.publicMessageFor(item_r20), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 122)(1, "div", 131);
    \u0275\u0275element(2, "div", 132)(3, "div", 133);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "div", 134);
    \u0275\u0275elementEnd();
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_32_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "button", 139);
  }
  if (rf & 2) {
    const point_r23 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275property("matTooltip", ctx_r2.tickTooltip(point_r23))("ngClass", \u0275\u0275pureFunction5(3, _c11, ctx_r2.isUp(point_r23.status), ctx_r2.isDegraded(point_r23.status), ctx_r2.isDown(point_r23.status), ctx_r2.isUnmeasured(point_r23.status), ctx_r2.isAwaiting(point_r23.status)));
    \u0275\u0275attribute("aria-label", ctx_r2.tickTooltip(point_r23));
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 135)(1, "span", 136);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 137);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 138);
    \u0275\u0275repeaterCreate(6, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_32_For_7_Template, 1, 9, "button", 139, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("network.uptime_history"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", item_r20.subject.measuredPoints, " ", t_r2("network.measured_points"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r2("network.uptime_history"));
    \u0275\u0275advance();
    \u0275\u0275repeater(item_r20.data);
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_33_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 141);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const spark_r24 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", spark_r24.latestMs, " ms ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_33_Conditional_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(1, "circle", 149);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const spark_r24 = \u0275\u0275readContextLet(0);
    const strokeColor_r25 = \u0275\u0275readContextLet(1);
    const lastPt_r26 = spark_r24.points[spark_r24.points.length - 1];
    \u0275\u0275advance();
    \u0275\u0275attribute("cx", lastPt_r26.x)("cy", lastPt_r26.y)("fill", strokeColor_r25);
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_33_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 142);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 144)(2, "defs")(3, "linearGradient", 145);
    \u0275\u0275element(4, "stop", 146)(5, "stop", 147);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "path")(7, "path", 148);
    \u0275\u0275template(8, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_33_Conditional_6_Conditional_8_Template, 2, 3, ":svg:circle", 149);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(9, "div", 150)(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const spark_r24 = \u0275\u0275readContextLet(0);
    const strokeColor_r25 = \u0275\u0275readContextLet(1);
    const ctx_r26 = \u0275\u0275nextContext();
    const item_r20 = ctx_r26.$implicit;
    const \u0275$index_331_r28 = ctx_r26.$index;
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275attribute("viewBox", "0 0 " + spark_r24.width + " " + spark_r24.height)("aria-label", t_r2("network.sparkline.aria_label", \u0275\u0275pureFunction4(16, _c122, item_r20.subject.method.currentTranslation || item_r20.subject.method.name, spark_r24.minMs, spark_r24.avgMs, spark_r24.maxMs)));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("id", "sc-spark-" + \u0275$index_331_r28);
    \u0275\u0275advance();
    \u0275\u0275attribute("stop-color", strokeColor_r25);
    \u0275\u0275advance();
    \u0275\u0275attribute("stop-color", strokeColor_r25);
    \u0275\u0275advance();
    \u0275\u0275attribute("d", spark_r24.areaPath)("fill", "url(#sc-spark-" + \u0275$index_331_r28 + ")");
    \u0275\u0275advance();
    \u0275\u0275attribute("d", spark_r24.linePath)("stroke", strokeColor_r25);
    \u0275\u0275advance();
    \u0275\u0275conditional(spark_r24.points.length ? 8 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", t_r2("network.sparkline.min"), ": ", spark_r24.minMs, "ms");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", t_r2("network.sparkline.avg"), ": ", spark_r24.avgMs, "ms");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", t_r2("network.sparkline.max"), ": ", spark_r24.maxMs, "ms");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_33_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 143);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.no_data"), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0)(1);
    \u0275\u0275elementStart(2, "div", 140)(3, "span", 136);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_33_Conditional_5_Template, 2, 1, "span", 141);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_33_Conditional_6_Template, 16, 21, "div", 142)(7, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_33_Conditional_7_Template, 2, 1, "div", 143);
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    const spark_r29 = \u0275\u0275storeLet(item_r20.subject.sparkline);
    \u0275\u0275advance();
    \u0275\u0275storeLet(ctx_r2.laneColor(item_r20));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("network.response_time"));
    \u0275\u0275advance();
    \u0275\u0275conditional((spark_r29 == null ? null : spark_r29.hasData) ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((spark_r29 == null ? null : spark_r29.hasData) ? 6 : 7);
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 125);
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 151);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 152);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(6, _c13, item_r20.subject.percentage >= 99, item_r20.subject.percentage >= 95 && item_r20.subject.percentage < 99, item_r20.subject.percentage < 95));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 3, item_r20.subject.percentage, "1.1-2"), "% ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("network.uptime"), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 126);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.not_measured"), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 128);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r20.subject.lastResponseTime, "ms ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 129);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatDate(item_r20.subject.lastDate), " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1);
    \u0275\u0275elementStart(2, "article", 96)(3, "div")(4, "div", 103)(5, "div", 104)(6, "div", 105);
    \u0275\u0275template(7, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_7_Template, 2, 0, "mat-icon", 106)(8, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_8_Template, 1, 2, "img", 107)(9, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_9_Template, 2, 1, "span", 108);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 5)(11, "h3", 109);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 110);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 111)(16, "button", 112);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_88_For_3_Template_button_click_16_listener() {
      const item_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openDialog(item_r20));
    });
    \u0275\u0275elementStart(17, "mat-icon", 75);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 113)(20, "button", 114);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_88_For_3_Template_button_click_20_listener() {
      const item_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.toggleView(item_r20, "uptime"));
    });
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 114);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_88_For_3_Template_button_click_22_listener() {
      const item_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.toggleView(item_r20, "graph"));
    });
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(24, "div", 115);
    \u0275\u0275template(25, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_25_Template, 3, 1, "span", 116)(26, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_26_Template, 3, 13, "span", 117)(27, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_27_Template, 2, 1, "span", 118);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_28_Template, 1, 0, "div", 119)(29, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_29_Template, 2, 1, "p", 120);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 121);
    \u0275\u0275template(31, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_31_Template, 5, 0, "div", 122)(32, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_32_Template, 8, 4)(33, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_33_Template, 8, 5);
    \u0275\u0275elementStart(34, "div", 123)(35, "div", 124);
    \u0275\u0275template(36, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_36_Template, 1, 0, "span", 125)(37, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_37_Template, 5, 10)(38, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_38_Template, 2, 1, "span", 126);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 127);
    \u0275\u0275template(40, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_40_Template, 2, 1, "span", 128)(41, StatusCheckComponent_div_0_Conditional_88_For_3_Conditional_41_Template, 2, 1, "span", 129);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r20 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275storeLet(ctx_r2.currentLane(item_r20));
    \u0275\u0275advance();
    const ui_r30 = \u0275\u0275storeLet(ctx_r2.countryFlagUi(item_r20.subject.method.country || ""));
    \u0275\u0275advance(5);
    \u0275\u0275attribute("title", item_r20.subject.method.country || "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ui_r30.k === "globe" ? 7 : ui_r30.k === "img" ? 8 : 9);
    \u0275\u0275advance(4);
    \u0275\u0275property("title", item_r20.subject.method.currentTranslation || item_r20.subject.method.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r20.subject.method.currentTranslation || item_r20.subject.method.name, " ");
    \u0275\u0275advance();
    \u0275\u0275property("title", item_r20.subject.method.url || item_r20.subject.method.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r20.subject.method.url || item_r20.subject.method.code, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", item_r20.subject.isSubscribed ? t_r2("network.alerts.active") : t_r2("network.alerts.header_subscribe"))("ngClass", item_r20.subject.isSubscribed ? "border-indigo-500/40 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" : "border-stone-200 bg-stone-50 text-stone-500 hover:text-stone-900 dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-400 dark:hover:text-gray-200");
    \u0275\u0275attribute("aria-pressed", item_r20.subject.isSubscribed)("aria-label", item_r20.subject.isSubscribed ? t_r2("network.alerts.header_update") : t_r2("network.alerts.header_subscribe"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r20.subject.isSubscribed ? "notifications_active" : "notifications_none", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", !item_r20.subject.showGraph ? "bg-white text-stone-900 shadow-sm dark:bg-gray-900 dark:text-white" : "text-stone-500 hover:text-stone-900 dark:text-gray-400 dark:hover:text-gray-200");
    \u0275\u0275attribute("aria-pressed", !item_r20.subject.showGraph);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.status"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", item_r20.subject.showGraph ? "bg-white text-stone-900 shadow-sm dark:bg-gray-900 dark:text-white" : "text-stone-500 hover:text-stone-900 dark:text-gray-400 dark:hover:text-gray-200");
    \u0275\u0275attribute("aria-pressed", item_r20.subject.showGraph);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("network.latency"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r20.subject.statusLoading && !item_r20.subject.statusLoaded ? 25 : 26);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r20.subject.method.baseCategory ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r20.subject.statusLoading && !item_r20.subject.statusLoaded ? 28 : 29);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(item_r20.subject.statusLoading && !item_r20.subject.statusLoaded ? 31 : !item_r20.subject.showGraph ? 32 : 33);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(item_r20.subject.statusLoading && !item_r20.subject.statusLoaded ? 36 : item_r20.subject.percentage !== null ? 37 : 38);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(item_r20.subject.lastResponseTime && item_r20.subject.lastResponseTime > 0 ? 40 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r20.subject.lastDate ? 41 : -1);
  }
}
function StatusCheckComponent_div_0_Conditional_88_Conditional_4_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sizeOpt_r32 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275property("value", sizeOpt_r32);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("network.pagination.per_page", \u0275\u0275pureFunction1(2, _c12, sizeOpt_r32)));
  }
}
function StatusCheckComponent_div_0_Conditional_88_Conditional_4_Conditional_12_For_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 162);
    \u0275\u0275text(1, "\u2026");
    \u0275\u0275elementEnd();
  }
}
function StatusCheckComponent_div_0_Conditional_88_Conditional_4_Conditional_12_For_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 164);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_88_Conditional_4_Conditional_12_For_7_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r34);
      const pageEntry_r35 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.goToPage(pageEntry_r35));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pageEntry_r35 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275property("ngClass", pageEntry_r35 === ctx_r2.currentPage ? "border-indigo-600 bg-indigo-600 text-white" : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-200 dark:hover:bg-gray-800");
    \u0275\u0275attribute("aria-current", pageEntry_r35 === ctx_r2.currentPage ? "page" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", pageEntry_r35, " ");
  }
}
function StatusCheckComponent_div_0_Conditional_88_Conditional_4_Conditional_12_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StatusCheckComponent_div_0_Conditional_88_Conditional_4_Conditional_12_For_7_Conditional_0_Template, 2, 0, "span", 162)(1, StatusCheckComponent_div_0_Conditional_88_Conditional_4_Conditional_12_For_7_Conditional_1_Template, 2, 3, "button", 163);
  }
  if (rf & 2) {
    const pageEntry_r35 = ctx.$implicit;
    \u0275\u0275conditional(pageEntry_r35 === "ellipsis" ? 0 : 1);
  }
}
function StatusCheckComponent_div_0_Conditional_88_Conditional_4_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 159)(1, "button", 160);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_88_Conditional_4_Conditional_12_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.prevPage());
    });
    \u0275\u0275elementStart(2, "mat-icon", 161);
    \u0275\u0275text(3, "chevron_left");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(6, StatusCheckComponent_div_0_Conditional_88_Conditional_4_Conditional_12_For_7_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(8, "button", 160);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Conditional_88_Conditional_4_Conditional_12_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-icon", 161);
    \u0275\u0275text(12, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage <= 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("network.pagination.previous"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.pageNumbers);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.currentPage >= ctx_r2.totalPages);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("network.pagination.next"));
  }
}
function StatusCheckComponent_div_0_Conditional_88_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 97)(1, "div", 153)(2, "span", 154);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 155)(5, "label", 156);
    \u0275\u0275text(6, "Items per page");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "select", 157);
    \u0275\u0275listener("ngModelChange", function StatusCheckComponent_div_0_Conditional_88_Conditional_4_Template_select_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r31);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.setPageSize($event));
    });
    \u0275\u0275repeaterCreate(8, StatusCheckComponent_div_0_Conditional_88_Conditional_4_For_9_Template, 2, 4, "option", 33, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-icon", 158);
    \u0275\u0275text(11, " expand_more ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(12, StatusCheckComponent_div_0_Conditional_88_Conditional_4_Conditional_12_Template, 13, 4, "nav", 159);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("network.pagination.showing", \u0275\u0275pureFunction3(3, _c14, ctx_r2.displayStart, ctx_r2.displayEnd, ctx_r2.filteredData.length)), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r2.pageSize);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.pageSizeOptions);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.totalPages > 1 ? 12 : -1);
  }
}
function StatusCheckComponent_div_0_Conditional_88_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StatusCheckComponent_div_0_Conditional_88_Conditional_0_Template, 5, 5, "div", 94);
    \u0275\u0275elementStart(1, "div", 95);
    \u0275\u0275repeaterCreate(2, StatusCheckComponent_div_0_Conditional_88_For_3_Template, 42, 26, "article", 96, _forTrack12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, StatusCheckComponent_div_0_Conditional_88_Conditional_4_Template, 13, 7, "div", 97);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r2.healthFilter === "issues" && ctx_r2.hydratedCount < ctx_r2.dataSource.length ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.pagedData);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.filteredData.length > 0 ? 4 : -1);
  }
}
function StatusCheckComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "header", 4)(3, "div", 5)(4, "nav", 6)(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 7);
    \u0275\u0275text(8, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 8);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "h1", 9);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 10);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(15, StatusCheckComponent_div_0_Conditional_15_Template, 3, 13, "div", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "section", 12)(17, "div", 13)(18, "div", 14)(19, "div", 5)(20, "h2", 15);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p", 16);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(24, StatusCheckComponent_div_0_Conditional_24_Template, 5, 5, "div", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, StatusCheckComponent_div_0_Conditional_25_Template, 5, 0, "div", 18)(26, StatusCheckComponent_div_0_Conditional_26_Template, 25, 20, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 20);
    \u0275\u0275element(28, "app-availability-card");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "section", 21)(30, "div", 22)(31, "div", 23)(32, "button", 24);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setHealthFilter("all"));
    });
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 25);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "button", 24);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setHealthFilter("issues"));
    });
    \u0275\u0275template(38, StatusCheckComponent_div_0_Conditional_38_Template, 1, 1, "span", 26);
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 25);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(43, StatusCheckComponent_div_0_Conditional_43_Template, 5, 4, "button", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 28)(45, "div", 29)(46, "label", 30);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "select", 31);
    \u0275\u0275listener("ngModelChange", function StatusCheckComponent_div_0_Template_select_ngModelChange_48_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setCategory($event));
    });
    \u0275\u0275elementStart(49, "option", 32);
    \u0275\u0275text(50);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(51, StatusCheckComponent_div_0_For_52_Template, 2, 2, "option", 33, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "mat-icon", 34);
    \u0275\u0275text(54, " expand_more ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 35)(56, "label", 36);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "mat-icon", 37);
    \u0275\u0275text(59, " search ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "input", 38);
    \u0275\u0275listener("ngModelChange", function StatusCheckComponent_div_0_Template_input_ngModelChange_60_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filterData($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(61, StatusCheckComponent_div_0_Conditional_61_Template, 3, 0, "button", 39);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(62, "div", 40)(63, "div", 41);
    \u0275\u0275template(64, StatusCheckComponent_div_0_Conditional_64_Template, 3, 0, "button", 42);
    \u0275\u0275elementStart(65, "div", 43, 0)(67, "button", 44);
    \u0275\u0275listener("click", function StatusCheckComponent_div_0_Template_button_click_67_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleCountry(null));
    });
    \u0275\u0275elementStart(68, "span");
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(70, StatusCheckComponent_div_0_For_71_Template, 9, 6, "button", 45, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275template(72, StatusCheckComponent_div_0_Conditional_72_Template, 3, 0, "button", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "div", 47)(74, "span", 48);
    \u0275\u0275element(75, "span", 49);
    \u0275\u0275text(76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "span", 48);
    \u0275\u0275element(78, "span", 50);
    \u0275\u0275text(79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "span", 48);
    \u0275\u0275element(81, "span", 51);
    \u0275\u0275text(82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "span", 48);
    \u0275\u0275element(84, "span", 52);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(86, StatusCheckComponent_div_0_Conditional_86_Template, 3, 1, "div", 53)(87, StatusCheckComponent_div_0_Conditional_87_Template, 12, 4, "div", 54)(88, StatusCheckComponent_div_0_Conditional_88_Template, 5, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r2("network.overview.breadcrumb"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("network.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("network.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("network.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.loading && ctx_r2.overviewSummary.globalOperationalPct !== null ? 15 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r2("network.overview.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("network.overview.subtitle", \u0275\u0275pureFunction1(36, _c12, ctx_r2.overviewSummary.total)), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.loading && ctx_r2.dataSource.length > 0 ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.loading ? 25 : 26);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", ctx_r2.healthFilter === "all" ? "bg-white text-stone-900 shadow-sm dark:bg-gray-900 dark:text-white" : "text-stone-600 hover:text-stone-900 dark:text-gray-400 dark:hover:text-gray-100");
    \u0275\u0275attribute("aria-pressed", ctx_r2.healthFilter === "all");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("network.filters.all"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.overviewSummary.total, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.healthFilter === "issues" ? "bg-white text-stone-900 shadow-sm dark:bg-gray-900 dark:text-white" : "text-stone-600 hover:text-stone-900 dark:text-gray-400 dark:hover:text-gray-100");
    \u0275\u0275attribute("aria-pressed", ctx_r2.healthFilter === "issues");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.overviewSummary.issues > 0 ? 38 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("network.filters.issues"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.overviewSummary.issues, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isSignedIn ? 43 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2("categories.label"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.selectedCategory || "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("network.filters.all_categories"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.categories);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r2("network.search_placeholder"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r2.searchInput)("placeholder", t_r2("network.search_placeholder"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.searchInput ? 61 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.countries.length > 6 ? 64 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", !ctx_r2.selectedCountry ? "border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300" : "border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 dark:border-gray-800 dark:bg-gray-800/40 dark:text-gray-300");
    \u0275\u0275attribute("aria-pressed", !ctx_r2.selectedCountry);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("network.filters.all_markets"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.countries);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.countries.length > 6 ? 72 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2("network.lanes.up"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("network.lanes.degraded"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("network.lanes.down"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("network.lanes.unmeasured"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.loading ? 86 : ctx_r2.filteredData.length === 0 ? 87 : 88);
  }
}
var StatusCheckComponent = class _StatusCheckComponent {
  constructor() {
    this._statusCheckService = inject(StatusCheckService);
    this._cdr = inject(ChangeDetectorRef);
    this._translocoService = inject(TranslocoService);
    this._dialog = inject(MatDialog);
    this._sessionService = inject(SessionService, { optional: true });
    this._unsubscribeAll = new Subject();
    this._pageHydrateCancel$ = new Subject();
    this._scanAllCancel$ = new Subject();
    this.dataSource = [];
    this.filteredData = [];
    this.pagedData = [];
    this.loading = false;
    this.currentPage = 1;
    this.pageSize = DEFAULT_STATUS_PAGE_SIZE;
    this.pageSizeOptions = STATUS_PAGE_SIZE_OPTIONS;
    this.totalPages = 1;
    this.displayStart = 0;
    this.displayEnd = 0;
    this.pageNumbers = [];
    this.hydratedCount = 0;
    this.scanningAll = false;
    this._statusCache = /* @__PURE__ */ new Map();
    this._pageHydrateConcurrency = 6;
    this._scanAllConcurrency = 4;
    this.searchInput = "";
    this.selectedCountry = null;
    this.selectedCategory = null;
    this.showOnlySubscribed = false;
    this.healthFilter = "all";
    this.overviewSummary = summarizeStatusOverview([]);
    this.countries = [];
    this.categories = [];
    this.featureCodes = [];
    this.sameCodeData = [
      "colombia_api_vehicle_complete_by_vin",
      "colombia_api_vehicle_complete_by_plate"
    ];
    this._subscriptions = [];
  }
  get isSignedIn() {
    if (this._sessionService) {
      return this._sessionService.isTokenValid();
    }
    if (typeof this._statusCheckService.isSignedIn === "function") {
      return this._statusCheckService.isSignedIn();
    }
    return true;
  }
  ngOnInit() {
    this.loading = true;
    this.getFeatures();
    if (this.isSignedIn) {
      this.getSubscriptions();
    }
    this._translocoService.langChanges$.pipe(takeUntil(this._unsubscribeAll)).subscribe(() => {
      this.updateTranslations();
    });
  }
  ngOnDestroy() {
    this._pageHydrateCancel$.next();
    this._pageHydrateCancel$.complete();
    this._scanAllCancel$.next();
    this._scanAllCancel$.complete();
    this._unsubscribeAll.next(null);
    this._unsubscribeAll.complete();
  }
  getFeatures() {
    this._statusCheckService.getAppFeatures({
      in_group: ["apiRequest", "biometrics", "faceRecognition"],
      where_isAvailable: true,
      wherenot_legacy: true,
      sort: "code"
    }).pipe(takeUntil(this._unsubscribeAll)).subscribe({
      next: (result) => {
        const listUserFeatures = [];
        const data = result.data || result;
        if (Array.isArray(data)) {
          data.forEach((e) => {
            if (e.code !== "pdf_generator" && e.code !== "online_postman") {
              listUserFeatures.push({
                code: e.code,
                name: e.name,
                url: e.url,
                country: e.country,
                currentTranslation: "",
                // Will be set by updateTranslations
                baseCategory: e.baseCategory,
                group: e.group,
                price: e.price
              });
            }
          });
        }
        this.featureCodes = listUserFeatures;
        this.updateTranslations();
        this.calculateFilters();
        this.getUptimes();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this._cdr.markForCheck();
      }
    });
  }
  getSubscriptions() {
    this._statusCheckService.getIncidentsSubscriptions({ populates: ["appFeature"] }).pipe(takeUntil(this._unsubscribeAll)).subscribe({
      next: (result) => {
        this._subscriptions = result.data || result;
        this.updateSubscriptionInfo();
      }
    });
  }
  syncSubscriptionsToDataSource() {
    if (!this.dataSource.length || !this._subscriptions.length)
      return;
    this.dataSource.forEach((item) => {
      const found = this._subscriptions.find((sub) => sub.appFeature?.code === item.subject.method.code);
      item.subject.isSubscribed = !!found;
      item.subject.subscription = found || null;
    });
  }
  updateSubscriptionInfo() {
    if (!this.dataSource.length || !this._subscriptions.length)
      return;
    this.syncSubscriptionsToDataSource();
    this.applyFilters(this.healthFilter === "subscribed");
    this.refreshOverviewSummary();
    this._cdr.markForCheck();
  }
  updateTranslations() {
    if (!this.featureCodes.length)
      return;
    this.featureCodes.forEach((f) => {
      const key = `appFeatures.${f.code}.title`;
      const translated = this._translocoService.translate(key);
      f.currentTranslation = translated !== key ? translated : f.name;
    });
    if (this.dataSource.length) {
      this.dataSource.forEach((item) => {
        const f = item.subject.method;
        const key = `appFeatures.${f.code}.title`;
        const translated = this._translocoService.translate(key);
        f.currentTranslation = translated !== key ? translated : f.name;
      });
    }
    this._cdr.markForCheck();
  }
  calculateFilters() {
    const countryCounts = {};
    this.featureCodes.forEach((f) => {
      if (f.country) {
        countryCounts[f.country] = (countryCounts[f.country] || 0) + 1;
      }
    });
    this.countries = Object.entries(countryCounts).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
    const cats = /* @__PURE__ */ new Set();
    this.featureCodes.forEach((f) => {
      if (f.baseCategory) {
        cats.add(f.baseCategory.toLowerCase());
      }
      if (["biometrics", "facerecognition", "faceverification"].includes(f.group?.toLowerCase()) || f.baseCategory?.toLowerCase() === "biometrics" || f.baseCategory?.toLowerCase() === "faceverification") {
        cats.add("biometrics");
      }
    });
    this.categories = Array.from(cats).sort();
  }
  getUptimes() {
    this._pageHydrateCancel$.next();
    this._scanAllCancel$.next();
    this.scanningAll = false;
    this._statusCache.clear();
    if (this.featureCodes.length === 0) {
      this.dataSource = [];
      this.filteredData = [];
      this.pagedData = [];
      this.hydratedCount = 0;
      this.loading = false;
      this.refreshOverviewSummary();
      this._cdr.markForCheck();
      return;
    }
    this.dataSource = this.featureCodes.map((method) => this.createPendingRecord(method));
    this.syncSubscriptionsToDataSource();
    this.currentPage = 1;
    this.hydratedCount = 0;
    this.loading = false;
    this.refreshOverviewSummary();
    this.applyFilters(true);
    this._cdr.markForCheck();
  }
  cacheKeyFor(code) {
    return this.sameCodeData.includes(code) ? "__vehicle_complete__" : code;
  }
  createPendingRecord(method) {
    const points = adminChartPoints([], HISTORY_POINTS);
    return {
      data: points,
      subject: {
        method,
        showGraph: false,
        statusLoaded: false,
        statusLoading: false,
        percentage: null,
        measuredPoints: 0,
        firstDate: null,
        lastDate: null,
        lastResponseTime: null,
        currentStatus: cardStatus(null),
        sparkline: buildStatusLatencySparkline(points, 260, 56),
        publicMessage: null,
        isSubscribed: false,
        subscription: null
      }
    };
  }
  applyRecordsToItem(item, listStatusRecord) {
    const points = adminChartPoints(listStatusRecord, HISTORY_POINTS);
    const latest = latestChartPoint(points);
    item.data = points;
    item.subject.percentage = uptimePercentage(points);
    item.subject.measuredPoints = measuredCount(points);
    item.subject.firstDate = points.find((point) => point.createdAt)?.createdAt ?? null;
    item.subject.lastDate = latest?.createdAt ?? null;
    item.subject.lastResponseTime = latest?.responseTime ?? null;
    item.subject.currentStatus = cardStatus(latest);
    item.subject.sparkline = buildStatusLatencySparkline(points, 260, 56);
    item.subject.publicMessage = latest?.publicMessage || null;
    item.subject.statusLoaded = true;
    item.subject.statusLoading = false;
  }
  applyRecordsForCacheKey(cacheKey, rows) {
    this._statusCache.set(cacheKey, rows);
    for (const item of this.dataSource) {
      if (this.cacheKeyFor(item.subject.method.code) === cacheKey) {
        this.applyRecordsToItem(item, rows);
      }
    }
    this.refreshOverviewSummary();
    if (this.healthFilter === "issues") {
      this.applyFilters(false);
    }
  }
  clearLoadingForCacheKey(cacheKey) {
    for (const item of this.dataSource) {
      if (this.cacheKeyFor(item.subject.method.code) === cacheKey) {
        item.subject.statusLoading = false;
      }
    }
  }
  fetchStatusRecordForKey(cacheKey, code) {
    return this._statusCheckService.getStatusRecord({
      where_code: code,
      page: 1,
      perPage: HISTORY_POINTS,
      sort: "-createdAt"
    }).pipe(catchError(() => of({ data: [] })), tap((res) => {
      this.applyRecordsForCacheKey(cacheKey, res?.data || []);
    }), finalize(() => {
      this.clearLoadingForCacheKey(cacheKey);
      this._cdr.markForCheck();
    }));
  }
  hydrateVisiblePage() {
    this._pageHydrateCancel$.next();
    const requests = [];
    const queuedKeys = /* @__PURE__ */ new Set();
    for (const item of this.pagedData) {
      const code = item.subject.method.code;
      const cacheKey = this.cacheKeyFor(code);
      if (this._statusCache.has(cacheKey)) {
        if (!item.subject.statusLoaded) {
          this.applyRecordsToItem(item, this._statusCache.get(cacheKey) || []);
        }
        continue;
      }
      item.subject.statusLoading = true;
      if (!queuedKeys.has(cacheKey)) {
        queuedKeys.add(cacheKey);
        requests.push({ cacheKey, code });
      }
    }
    if (requests.length === 0) {
      this._cdr.markForCheck();
      return;
    }
    from(requests).pipe(mergeMap((req) => this.fetchStatusRecordForKey(req.cacheKey, req.code), this._pageHydrateConcurrency), takeUntil(this._pageHydrateCancel$), takeUntil(this._unsubscribeAll)).subscribe();
  }
  scanAllStatuses() {
    if (this.scanningAll)
      return;
    this._scanAllCancel$.next();
    const requests = [];
    const queuedKeys = /* @__PURE__ */ new Set();
    for (const item of this.dataSource) {
      const code = item.subject.method.code;
      const cacheKey = this.cacheKeyFor(code);
      if (this._statusCache.has(cacheKey)) {
        if (!item.subject.statusLoaded) {
          this.applyRecordsToItem(item, this._statusCache.get(cacheKey) || []);
        }
        continue;
      }
      if (!queuedKeys.has(cacheKey)) {
        queuedKeys.add(cacheKey);
        requests.push({ cacheKey, code });
      }
    }
    if (requests.length === 0) {
      this.scanningAll = false;
      this.refreshOverviewSummary();
      this._cdr.markForCheck();
      return;
    }
    this.scanningAll = true;
    this._cdr.markForCheck();
    from(requests).pipe(mergeMap((req) => {
      for (const item of this.dataSource) {
        if (this.cacheKeyFor(item.subject.method.code) === req.cacheKey) {
          item.subject.statusLoading = true;
        }
      }
      return this.fetchStatusRecordForKey(req.cacheKey, req.code);
    }, this._scanAllConcurrency), takeUntil(this._scanAllCancel$), takeUntil(this._unsubscribeAll), finalize(() => {
      this.scanningAll = false;
      this._cdr.markForCheck();
    })).subscribe();
  }
  stopScanAll() {
    this._scanAllCancel$.next();
    this.scanningAll = false;
    this._cdr.markForCheck();
  }
  // Status lanes, so the template can colour a bar by what it means
  isUp(status) {
    return laneOf(status) === "up";
  }
  isDegraded(status) {
    return laneOf(status) === "degraded";
  }
  isDown(status) {
    return laneOf(status) === "down";
  }
  /** We looked and learned nothing. Rendered distinctly from an interval nobody reported. */
  isUnmeasured(status) {
    return laneOf(status) === "unmeasured";
  }
  isAwaiting(status) {
    return laneOf(status) === "awaiting";
  }
  /**
   * Same as Admin details `tickTooltip`: time · status · ms · source · N req.
   */
  tickTooltip(point) {
    if (this.isAwaiting(point?.status)) {
      return this._translocoService.translate("network.no_data");
    }
    const parts = [
      this.formatDate(point.createdAt),
      point.status,
      point.responseTime ? `${point.responseTime}ms` : null,
      point.source || null,
      point.trafficSamples ? `${point.trafficSamples} req` : null
    ];
    return parts.filter(Boolean).join(" \xB7 ");
  }
  /**
   * Latest measured point on the card (ignores awaiting fillers).
   */
  latestPoint(item) {
    return latestChartPoint(item?.data);
  }
  currentLane(item) {
    return laneOf(this.latestPoint(item)?.status);
  }
  publicMessageFor(item) {
    const point = this.latestPoint(item);
    if (point?.publicMessage)
      return point.publicMessage;
    const lane = this.currentLane(item);
    if (lane === "down") {
      return this._translocoService.translate("network.lanes.outage_message");
    }
    if (lane === "unmeasured" || lane === "awaiting") {
      return this._translocoService.translate("network.lanes.limited_message");
    }
    if (lane === "degraded") {
      return this._translocoService.translate("network.lanes.degraded_message");
    }
    return this._translocoService.translate("network.lanes.operational_message");
  }
  laneLabel(status) {
    const lane = laneOf(status);
    return this._translocoService.translate(`network.lanes.${lane}`);
  }
  processStatusRecord(listStatusRecord, method) {
    const record = this.createPendingRecord(method);
    this.applyRecordsToItem(record, listStatusRecord);
    this.dataSource.push(record);
  }
  toggleView(item, mode) {
    if (mode === "graph" && !item.subject.sparkline) {
      item.subject.sparkline = buildStatusLatencySparkline(item.data, 260, 56);
    }
    item.subject.showGraph = mode === "graph";
  }
  // Unified Filter + Pagination Slice
  applyFilters(hydrate = true) {
    let data = [...this.dataSource];
    if (this.searchInput) {
      const lowerQuery = this.searchInput.toLowerCase();
      data = data.filter((item) => {
        const m = item.subject.method;
        return m.name && m.name.toLowerCase().includes(lowerQuery) || m.url && m.url.toLowerCase().includes(lowerQuery) || m.currentTranslation && m.currentTranslation.toLowerCase().includes(lowerQuery);
      });
    }
    if (this.selectedCountry) {
      data = data.filter((item) => item.subject.method.country === this.selectedCountry);
    }
    if (this.selectedCategory) {
      if (this.selectedCategory === "biometrics") {
        data = data.filter((item) => ["biometrics", "facerecognition", "faceverification"].includes(item.subject.method.group?.toLowerCase()) || item.subject.method.baseCategory?.toLowerCase() === "biometrics" || item.subject.method.baseCategory?.toLowerCase() === "faceverification");
      } else {
        data = data.filter((item) => item.subject.method.baseCategory?.toLowerCase() === this.selectedCategory.toLowerCase());
      }
    }
    if (this.healthFilter === "issues") {
      data = data.filter((item) => {
        if (!item.subject?.statusLoaded)
          return false;
        const lane = this.currentLane(item);
        return lane === "degraded" || lane === "down";
      });
    } else if (this.healthFilter === "subscribed" || this.showOnlySubscribed) {
      data = data.filter((item) => item.subject?.isSubscribed);
    }
    this.filteredData = data;
    const slice = paginateStatusItems(this.filteredData, this.currentPage, this.pageSize);
    this.currentPage = slice.page;
    this.totalPages = slice.totalPages;
    this.displayStart = slice.displayStart;
    this.displayEnd = slice.displayEnd;
    this.pagedData = slice.items;
    this.pageNumbers = buildStatusPageWindow(this.currentPage, this.totalPages);
    if (hydrate) {
      this.hydrateVisiblePage();
    }
  }
  goToPage(page) {
    if (typeof page !== "number")
      return;
    const clamped = Math.min(Math.max(1, page), this.totalPages);
    if (clamped === this.currentPage)
      return;
    this.currentPage = clamped;
    this.applyFilters(true);
  }
  prevPage() {
    if (this.currentPage > 1) {
      this.goToPage(this.currentPage - 1);
    }
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.goToPage(this.currentPage + 1);
    }
  }
  setPageSize(size) {
    const numeric = Number(size);
    if (!Number.isFinite(numeric) || numeric <= 0)
      return;
    this.pageSize = numeric;
    this.currentPage = 1;
    this.applyFilters(true);
  }
  scrollCountries(delta) {
    this._countryStrip?.nativeElement?.scrollBy({ left: delta, behavior: "smooth" });
  }
  countryDisplayLabel(country) {
    if (!country)
      return "";
    return country.toLowerCase() === "world" ? "World" : country;
  }
  setHealthFilter(mode) {
    this.healthFilter = mode;
    this.showOnlySubscribed = mode === "subscribed";
    this.currentPage = 1;
    this.applyFilters(true);
  }
  toggleSubscribedFilter() {
    this.setHealthFilter(this.healthFilter === "subscribed" ? "all" : "subscribed");
  }
  clearFilters() {
    this.searchInput = "";
    this.selectedCountry = null;
    this.selectedCategory = null;
    this.healthFilter = "all";
    this.showOnlySubscribed = false;
    this.currentPage = 1;
    this.applyFilters(true);
  }
  hasActiveFilters() {
    return !!(this.searchInput || this.selectedCountry || this.selectedCategory || this.healthFilter !== "all");
  }
  refreshOverviewSummary() {
    const hydrated = this.dataSource.filter((item) => item.subject?.statusLoaded);
    const summary = summarizeStatusOverview(hydrated.map((item) => ({
      lane: laneOf(this.latestPoint(item)?.status),
      lastResponseTime: item.subject?.lastResponseTime ?? null,
      subscribed: false
    })));
    this.hydratedCount = hydrated.length;
    this.overviewSummary = __spreadProps(__spreadValues({}, summary), {
      total: this.dataSource.length,
      subscribed: this.dataSource.filter((item) => item.subject?.isSubscribed).length
    });
  }
  openDialog(item) {
    if (!this.isSignedIn) {
      this._sessionService?.openAuthModal();
      return;
    }
    import("./chunk-MSXYT47S.js").then(({ SubscribeComponent }) => {
      const dialogRef = this._dialog.open(SubscribeComponent, {
        data: item,
        width: "100%",
        maxWidth: "480px",
        maxHeight: "90vh",
        panelClass: "subscribe-dialog-panel"
      });
      dialogRef.afterClosed().subscribe((result) => {
        if (result) {
          if (result.create || result.update) {
            item.subject.isSubscribed = true;
            item.subject.subscription = result.subscription;
          } else if (result.delete) {
            item.subject.isSubscribed = false;
            item.subject.subscription = null;
          }
          this.applyFilters();
          this.refreshOverviewSummary();
          this._cdr.markForCheck();
        }
      });
    });
  }
  filterData(query) {
    this.searchInput = query;
    this.currentPage = 1;
    this.applyFilters(true);
  }
  toggleCountry(country) {
    if (!country || this.selectedCountry === country) {
      this.selectedCountry = null;
    } else {
      this.selectedCountry = country;
    }
    this.currentPage = 1;
    this.applyFilters(true);
  }
  setCategory(category) {
    this.selectedCategory = category || null;
    this.currentPage = 1;
    this.applyFilters(true);
  }
  categoryLabel(category) {
    if (!category)
      return "";
    const key = `categories.${category}`;
    const translated = this._translocoService.translate(key);
    if (translated && translated !== key) {
      return translated;
    }
    return category.replace(/_/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase());
  }
  laneColor(item) {
    const lane = this.currentLane(item);
    if (lane === "up")
      return "#10b981";
    if (lane === "degraded")
      return "#f59e0b";
    if (lane === "down")
      return "#ef4444";
    return "#6366f1";
  }
  formatDate(dateStr) {
    if (!dateStr)
      return "";
    return DateTime.fromISO(dateStr).toLocaleString(DateTime.DATETIME_MED);
  }
  countryFlagUi(country) {
    return postmanCountryFlagUi(country);
  }
  // Card thumbnails stay SVG images. The filter chips use flag pictures, not emoji.
  getFlagUrl(countryCode) {
    if (!countryCode || countryCode === "All")
      return "";
    return `https://cdn.verifik.co/assets/flags/${countryCode}.svg`;
  }
  static {
    this.\u0275fac = function StatusCheckComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StatusCheckComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StatusCheckComponent, selectors: [["status-check"]], viewQuery: function StatusCheckComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._countryStrip = _t.first);
      }
    }, decls: 1, vars: 0, consts: [["countryStrip", ""], ["class", "min-h-screen w-full min-w-0 overflow-x-clip bg-stone-50 text-stone-900 dark:bg-gray-950 dark:text-gray-100", 4, "transloco"], [1, "min-h-screen", "w-full", "min-w-0", "overflow-x-clip", "bg-stone-50", "text-stone-900", "dark:bg-gray-950", "dark:text-gray-100"], [1, "mx-auto", "max-w-7xl", "px-4", "py-6", "sm:px-6", "lg:px-8", "space-y-6"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-4"], [1, "min-w-0", "flex-1"], ["aria-label", "Breadcrumb", 1, "mb-1.5", "flex", "items-center", "gap-1.5", "text-xs", "font-medium", "text-stone-500", "dark:text-gray-400"], ["aria-hidden", "true"], [1, "text-stone-900", "dark:text-gray-200"], [1, "text-2xl", "sm:text-3xl", "font-bold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-sm", "text-stone-500", "dark:text-gray-400"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "border", "px-3.5", "py-1.5", "text-xs", "font-semibold", "shrink-0", "whitespace-nowrap", "tabular-nums", 3, "ngClass"], ["aria-label", "Service health overview", 1, "sc-overview-grid"], [1, "rounded-2xl", "border", "border-stone-200", "bg-white", "p-4", "sm:p-5", "flex", "flex-col", "justify-between", "min-w-0", "overflow-hidden", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-2.5"], [1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-xs", "leading-relaxed", "text-stone-500", "dark:text-gray-400"], [1, "flex", "flex-wrap", "items-center", "gap-1.5", "shrink-0", "max-w-full"], ["aria-hidden", "true", 1, "mt-5", "grid", "grid-cols-2", "sm:grid-cols-4", "gap-3", "animate-pulse"], [1, "sc-kpi-wrap", "mt-5"], [1, "sc-sla-slot", "min-w-0"], ["aria-label", "Service filters", 1, "rounded-2xl", "border", "border-stone-200", "bg-white", "p-3.5", "sm:p-4", "space-y-3.5", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "flex-col", "lg:flex-row", "lg:items-center", "justify-between", "gap-3"], ["role", "group", "aria-label", "Health status filter", 1, "inline-flex", "items-center", "gap-1", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-1", "self-start", "max-w-full", "overflow-x-auto", "dark:border-gray-800", "dark:bg-gray-800/60"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-medium", "whitespace-nowrap", "transition-colors", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-indigo-500", 3, "click", "ngClass"], [1, "rounded-md", "bg-stone-100", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", "tabular-nums", "text-stone-600", "dark:bg-gray-800", "dark:text-gray-300"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "shrink-0", 3, "ngClass"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-medium", "whitespace-nowrap", "transition-colors", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-indigo-500", 3, "ngClass"], [1, "flex", "flex-col", "sm:flex-row", "items-stretch", "sm:items-center", "gap-2.5", "flex-1", "lg:max-w-xl"], [1, "relative", "sm:w-48", "shrink-0"], ["for", "status-category-select", 1, "sr-only"], ["id", "status-category-select", 1, "sc-select", "w-full", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "py-2", "pl-3", "pr-8", "text-xs", "font-medium", "text-stone-800", "transition-colors", "focus:border-indigo-500", "focus:bg-white", "focus:outline-none", "dark:border-gray-800", "dark:bg-gray-800/60", "dark:text-gray-100", "dark:focus:bg-gray-900", 2, "-webkit-appearance", "none", "-moz-appearance", "none", "appearance", "none", "background-image", "none", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "right-2.5", "top-1/2", "-translate-y-1/2", "!h-4", "!w-4", "text-[16px]", "text-stone-400", "dark:text-gray-500"], [1, "relative", "flex-1", "min-w-0"], ["for", "status-search-input", 1, "sr-only"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "left-3", "top-1/2", "-translate-y-1/2", "!h-4", "!w-4", "text-[16px]", "text-stone-400", "dark:text-gray-500"], ["id", "status-search-input", "type", "text", 1, "w-full", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "py-2", "pl-9", "pr-8", "text-xs", "text-stone-900", "placeholder:text-stone-400", "transition-colors", "focus:border-indigo-500", "focus:bg-white", "focus:outline-none", "dark:border-gray-800", "dark:bg-gray-800/60", "dark:text-white", "dark:placeholder:text-gray-500", "dark:focus:bg-gray-900", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", "aria-label", "Clear search", 1, "absolute", "right-2.5", "top-1/2", "-translate-y-1/2", "rounded-full", "p-0.5", "text-stone-400", "hover:bg-stone-200", "hover:text-stone-700", "dark:hover:bg-gray-700", "dark:hover:text-gray-200"], [1, "flex", "flex-col", "xl:flex-row", "xl:items-center", "justify-between", "gap-3", "pt-2.5", "border-t", "border-stone-100", "dark:border-gray-800/80"], [1, "flex", "items-center", "gap-1.5", "min-w-0", "flex-1"], ["type", "button", "aria-label", "Scroll markets left", 1, "hidden", "sm:inline-flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-full", "border", "border-stone-200", "bg-stone-50", "text-stone-500", "hover:bg-stone-100", "hover:text-stone-900", "dark:border-gray-800", "dark:bg-gray-800/60", "dark:text-gray-400", "dark:hover:text-white"], ["role", "group", "aria-label", "Country filter", 1, "sc-country-scroll", "flex", "items-center", "gap-1.5", "overflow-x-auto", "pb-1", "min-w-0", "flex-1"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-3", "py-1", "text-xs", "font-medium", "whitespace-nowrap", "shrink-0", "transition-colors", 3, "click", "ngClass"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-1", "text-xs", "font-medium", "whitespace-nowrap", "shrink-0", "transition-colors", 3, "ngClass"], ["type", "button", "aria-label", "Scroll markets right", 1, "hidden", "sm:inline-flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-full", "border", "border-stone-200", "bg-stone-50", "text-stone-500", "hover:bg-stone-100", "hover:text-stone-900", "dark:border-gray-800", "dark:bg-gray-800/60", "dark:text-gray-400", "dark:hover:text-white"], [1, "flex", "flex-wrap", "items-center", "gap-x-3", "gap-y-1", "text-[11px]", "text-stone-500", "dark:text-gray-400", "shrink-0"], [1, "inline-flex", "items-center", "gap-1.5", "whitespace-nowrap"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-sm", "bg-emerald-500", "shrink-0"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-sm", "bg-amber-500", "shrink-0"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-sm", "bg-rose-500", "shrink-0"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-sm", "bg-stone-400", "dark:bg-gray-500", "shrink-0"], ["aria-busy", "true", 1, "grid", "grid-cols-1", "md:grid-cols-2", "xl:grid-cols-3", "gap-4", "animate-pulse"], [1, "rounded-2xl", "border", "border-dashed", "border-stone-300", "bg-white", "p-10", "text-center", "dark:border-gray-800", "dark:bg-gray-900"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "shrink-0", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-stone-200", "bg-stone-50", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-stone-600", "dark:border-gray-800", "dark:bg-gray-800/70", "dark:text-gray-300", "whitespace-nowrap", "tabular-nums"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-indigo-500/30", "bg-indigo-500/10", "px-2.5", "py-1", "text-[11px]", "font-semibold", "text-indigo-700", "hover:bg-indigo-500/15", "dark:text-indigo-300", "whitespace-nowrap", "transition-colors", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-indigo-500"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-amber-500/30", "bg-amber-500/10", "px-2.5", "py-1", "text-[11px]", "font-semibold", "text-amber-700", "hover:bg-amber-500/15", "dark:text-amber-300", "whitespace-nowrap", "transition-colors", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-indigo-500"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-indigo-500/30", "bg-indigo-500/10", "px-2.5", "py-1", "text-[11px]", "font-semibold", "text-indigo-700", "hover:bg-indigo-500/15", "dark:text-indigo-300", "whitespace-nowrap", "transition-colors", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-indigo-500", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-amber-500/30", "bg-amber-500/10", "px-2.5", "py-1", "text-[11px]", "font-semibold", "text-amber-700", "hover:bg-amber-500/15", "dark:text-amber-300", "whitespace-nowrap", "transition-colors", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-indigo-500", 3, "click"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-amber-500", "animate-pulse", "shrink-0"], [1, "h-20", "rounded-xl", "bg-stone-100", "dark:bg-gray-800"], [1, "sc-kpi-grid"], [1, "min-w-0", "overflow-hidden", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-3", "sm:p-3.5", "dark:border-gray-800", "dark:bg-gray-800/40"], [1, "flex", "items-center", "gap-1.5", "min-w-0"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-emerald-500", "shrink-0"], [1, "block", "min-w-0", "truncate", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-gray-400", 3, "title"], [1, "sc-kpi-value", "mt-1.5", "truncate", "font-bold", "tabular-nums", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "sc-kpi-value", "mt-1.5", "truncate", "font-bold", "tabular-nums", "tracking-tight", 3, "ngClass"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-stone-400", "dark:bg-gray-500", "shrink-0"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-indigo-500", "shrink-0"], ["type", "button", "aria-label", "Clear search", 1, "absolute", "right-2.5", "top-1/2", "-translate-y-1/2", "rounded-full", "p-0.5", "text-stone-400", "hover:bg-stone-200", "hover:text-stone-700", "dark:hover:bg-gray-700", "dark:hover:text-gray-200", 3, "click"], [1, "!h-3.5", "!w-3.5", "text-[14px]"], ["type", "button", "aria-label", "Scroll markets left", 1, "hidden", "sm:inline-flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-full", "border", "border-stone-200", "bg-stone-50", "text-stone-500", "hover:bg-stone-100", "hover:text-stone-900", "dark:border-gray-800", "dark:bg-gray-800/60", "dark:text-gray-400", "dark:hover:text-white", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "text-[16px]"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-1", "text-xs", "font-medium", "whitespace-nowrap", "shrink-0", "transition-colors", 3, "click", "ngClass"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "text-[14px]", "text-indigo-500", "shrink-0"], ["width", "16", "height", "12", 1, "h-3", "w-4", "rounded-[2px]", "object-cover", "shrink-0", 3, "src", "alt"], [1, "text-[10px]", "font-bold", "uppercase", "text-stone-500", "dark:text-gray-400"], [1, "text-[10px]", "tabular-nums", "text-stone-400", "dark:text-gray-500"], ["type", "button", "aria-label", "Scroll markets right", 1, "hidden", "sm:inline-flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-full", "border", "border-stone-200", "bg-stone-50", "text-stone-500", "hover:bg-stone-100", "hover:text-stone-900", "dark:border-gray-800", "dark:bg-gray-800/60", "dark:text-gray-400", "dark:hover:text-white", 3, "click"], [1, "h-52", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-5", "dark:border-gray-800", "dark:bg-gray-900"], [1, "h-4", "w-2/3", "rounded", "bg-stone-200", "dark:bg-gray-800"], [1, "mt-2", "h-3", "w-1/2", "rounded", "bg-stone-100", "dark:bg-gray-800/70"], [1, "mt-8", "h-8", "w-full", "rounded", "bg-stone-100", "dark:bg-gray-800/60"], [1, "mt-6", "h-3", "w-1/3", "rounded", "bg-stone-100", "dark:bg-gray-800/70"], [1, "mx-auto", "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-full", "bg-stone-100", "text-stone-500", "dark:bg-gray-800", "dark:text-gray-400"], [1, "mt-3", "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-center", "gap-2"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-indigo-500/30", "bg-indigo-500/10", "px-3.5", "py-2", "text-xs", "font-semibold", "text-indigo-700", "hover:bg-indigo-500/15", "dark:text-indigo-300"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3.5", "py-2", "text-xs", "font-semibold", "text-stone-700", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-gray-200", "dark:hover:bg-gray-700"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-indigo-500/30", "bg-indigo-500/10", "px-3.5", "py-2", "text-xs", "font-semibold", "text-indigo-700", "hover:bg-indigo-500/15", "dark:text-indigo-300", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3.5", "py-2", "text-xs", "font-semibold", "text-stone-700", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-gray-200", "dark:hover:bg-gray-700", 3, "click"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "border-amber-500/25", "bg-amber-500/5", "px-4", "py-3", "text-xs", "text-stone-700", "dark:text-gray-200"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "xl:grid-cols-3", "gap-4"], [1, "rounded-2xl", "border", "border-stone-200", "bg-white", "p-4", "sm:p-5", "flex", "flex-col", "justify-between", "min-w-0", "overflow-hidden", "transition-colors", "hover:border-stone-300", "dark:border-gray-800", "dark:bg-gray-900", "dark:hover:border-gray-700"], [1, "rounded-2xl", "border", "border-stone-200", "bg-white", "px-4", "py-3", "flex", "flex-col", "sm:flex-row", "sm:items-center", "justify-between", "gap-3", "dark:border-gray-800", "dark:bg-gray-900"], ["type", "button", 1, "inline-flex", "items-center", "rounded-lg", "border", "border-indigo-500/30", "bg-indigo-500/10", "px-3", "py-1", "font-semibold", "text-indigo-700", "hover:bg-indigo-500/15", "dark:text-indigo-300", "whitespace-nowrap"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-amber-500/30", "bg-amber-500/10", "px-3", "py-1", "font-semibold", "text-amber-700", "dark:text-amber-300", "whitespace-nowrap"], ["type", "button", 1, "inline-flex", "items-center", "rounded-lg", "border", "border-indigo-500/30", "bg-indigo-500/10", "px-3", "py-1", "font-semibold", "text-indigo-700", "hover:bg-indigo-500/15", "dark:text-indigo-300", "whitespace-nowrap", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-amber-500/30", "bg-amber-500/10", "px-3", "py-1", "font-semibold", "text-amber-700", "dark:text-amber-300", "whitespace-nowrap", 3, "click"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-amber-500", "animate-pulse"], [1, "flex", "items-start", "justify-between", "gap-2.5", "min-w-0"], [1, "flex", "items-start", "gap-2.5", "min-w-0", "flex-1"], [1, "mt-0.5", "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "dark:border-gray-800", "dark:bg-gray-800/70"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "text-[16px]", "text-indigo-500"], ["width", "18", "height", "13", 1, "h-3.5", "w-[18px]", "rounded-[2px]", "object-cover", 3, "src", "alt"], [1, "text-[10px]", "font-bold", "uppercase", "text-stone-600", "dark:text-gray-300"], [1, "truncate", "text-sm", "font-semibold", "text-stone-900", "dark:text-white", 3, "title"], [1, "truncate", "font-mono", "text-[11px]", "text-stone-400", "dark:text-gray-500", 3, "title"], [1, "flex", "items-center", "gap-1.5", "shrink-0"], ["type", "button", 1, "inline-flex", "h-7", "w-7", "items-center", "justify-center", "rounded-lg", "border", "transition-colors", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-indigo-500", 3, "click", "matTooltip", "ngClass"], ["role", "group", "aria-label", "Chart mode", 1, "inline-flex", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "p-0.5", "dark:border-gray-800", "dark:bg-gray-800/60"], ["type", "button", 1, "rounded-md", "px-2", "py-0.5", "text-[11px]", "font-medium", "whitespace-nowrap", "transition-colors", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-indigo-500", 3, "click", "ngClass"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2", "min-w-0"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-stone-200", "bg-stone-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-stone-500", "whitespace-nowrap", "shrink-0", "dark:border-gray-800", "dark:bg-gray-800/70", "dark:text-gray-400"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2", "py-0.5", "text-[11px]", "font-semibold", "whitespace-nowrap", "shrink-0", 3, "ngClass"], [1, "inline-flex", "items-center", "rounded-md", "border", "border-stone-200", "bg-stone-50", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-stone-600", "truncate", "max-w-full", "dark:border-gray-800", "dark:bg-gray-800/50", "dark:text-gray-300"], ["aria-hidden", "true", 1, "mt-2.5", "h-3.5", "w-4/5", "animate-pulse", "rounded", "bg-stone-100", "dark:bg-gray-800"], [1, "mt-2", "line-clamp-2", "text-xs", "leading-relaxed", "text-stone-500", "dark:text-gray-400"], [1, "mt-4", "pt-3", "border-t", "border-stone-100", "dark:border-gray-800/80"], ["aria-hidden", "true", 1, "animate-pulse", "space-y-2"], [1, "mt-3", "pt-2.5", "border-t", "border-stone-100", "flex", "items-center", "justify-between", "gap-2", "min-w-0", "dark:border-gray-800/80"], [1, "flex", "items-baseline", "gap-1.5", "min-w-0"], ["aria-hidden", "true", 1, "h-3.5", "w-20", "animate-pulse", "rounded", "bg-stone-100", "dark:bg-gray-800"], [1, "truncate", "text-xs", "font-medium", "text-stone-400", "dark:text-gray-500"], [1, "flex", "items-center", "gap-2", "shrink-0", "text-[11px]", "text-stone-400", "dark:text-gray-500", "tabular-nums"], [1, "rounded", "bg-stone-100", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "font-medium", "text-stone-600", "dark:bg-gray-800", "dark:text-gray-300"], [1, "whitespace-nowrap"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-indigo-500", "animate-pulse", "shrink-0"], [1, "flex", "justify-between"], [1, "h-3", "w-20", "rounded", "bg-stone-100", "dark:bg-gray-800"], [1, "h-3", "w-16", "rounded", "bg-stone-100", "dark:bg-gray-800"], [1, "h-7", "w-full", "rounded", "bg-stone-100", "dark:bg-gray-800/80"], [1, "mb-1.5", "flex", "items-center", "justify-between", "gap-2", "text-[11px]", "text-stone-400", "dark:text-gray-500"], [1, "truncate", "font-medium"], [1, "shrink-0", "tabular-nums"], ["role", "group", 1, "flex", "items-end", "gap-[2px]", "h-7", "w-full"], ["type", "button", 1, "sc-tick", 3, "matTooltip", "ngClass"], [1, "mb-1", "flex", "items-center", "justify-between", "gap-2", "text-[11px]", "text-stone-400", "dark:text-gray-500"], [1, "shrink-0", "font-mono", "tabular-nums", "text-stone-600", "dark:text-gray-300"], [1, "w-full", "overflow-hidden"], [1, "flex", "h-16", "items-center", "justify-center", "rounded-xl", "border", "border-dashed", "border-stone-200", "text-xs", "text-stone-400", "dark:border-gray-800", "dark:text-gray-500"], ["preserveAspectRatio", "none", "role", "img", 1, "block", "h-14", "w-full"], ["x1", "0", "y1", "0", "x2", "0", "y2", "1"], ["offset", "0%", "stop-opacity", "0.28"], ["offset", "100%", "stop-opacity", "0.02"], ["fill", "none", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["r", "3"], [1, "mt-1", "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "text-[11px]", "font-mono", "tabular-nums", "text-stone-500", "dark:text-gray-400"], [1, "text-sm", "font-bold", "tabular-nums", "shrink-0", 3, "ngClass"], [1, "truncate", "text-[11px]", "text-stone-400", "dark:text-gray-500"], [1, "flex", "flex-wrap", "items-center", "gap-3", "text-xs", "text-stone-500", "dark:text-gray-400"], [1, "tabular-nums", "font-medium"], [1, "relative", "inline-flex", "items-center"], ["for", "status-page-size-select", 1, "sr-only"], ["id", "status-page-size-select", 1, "sc-select", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "py-1", "pl-2.5", "pr-7", "text-xs", "font-medium", "text-stone-700", "focus:border-indigo-500", "focus:outline-none", "dark:border-gray-800", "dark:bg-gray-800/60", "dark:text-gray-200", 2, "-webkit-appearance", "none", "-moz-appearance", "none", "appearance", "none", "background-image", "none", 3, "ngModelChange", "ngModel"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "right-1.5", "top-1/2", "-translate-y-1/2", "!h-3.5", "!w-3.5", "text-[14px]", "text-stone-400", "dark:text-gray-500"], ["aria-label", "Pagination", 1, "flex", "flex-wrap", "items-center", "gap-1"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "px-2.5", "py-1.5", "text-xs", "font-medium", "text-stone-700", "hover:bg-stone-100", "disabled:pointer-events-none", "disabled:opacity-45", "dark:border-gray-800", "dark:bg-gray-800/60", "dark:text-gray-200", "dark:hover:bg-gray-800", 3, "click", "disabled"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "text-[14px]"], ["aria-hidden", "true", 1, "px-1.5", "text-xs", "text-stone-400", "dark:text-gray-500"], ["type", "button", 1, "min-w-[2rem]", "rounded-lg", "border", "px-2", "py-1.5", "text-xs", "font-semibold", "tabular-nums", "transition-colors", 3, "ngClass"], ["type", "button", 1, "min-w-[2rem]", "rounded-lg", "border", "px-2", "py-1.5", "text-xs", "font-semibold", "tabular-nums", "transition-colors", 3, "click", "ngClass"]], template: function StatusCheckComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, StatusCheckComponent_div_0_Template, 89, 38, "div", 1);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      DecimalPipe,
      TranslocoModule,
      TranslocoDirective,
      MatButtonModule,
      MatIconModule,
      MatIcon,
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgModel,
      MatTooltipModule,
      MatTooltip,
      MatDialogModule,
      AvailabilityCardComponent
    ], styles: ["\n\n.sc-overview-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.sc-sla-slot[_ngcontent-%COMP%]:not(:has(> app-availability-card > section)) {\n  display: none;\n}\n@media (min-width: 1024px) {\n  .sc-overview-grid[_ngcontent-%COMP%]:has(> .sc-sla-slot > app-availability-card > section) {\n    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);\n  }\n}\n.sc-kpi-wrap[_ngcontent-%COMP%] {\n  container-type: inline-size;\n  container-name: sc-kpi;\n}\n.sc-kpi-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n@container sc-kpi (inline-size >= 700px) {\n  .sc-kpi-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n  }\n}\n.sc-kpi-value[_ngcontent-%COMP%] {\n  font-size: clamp(1.125rem, 3.6cqi, 1.5rem);\n  line-height: 1.15;\n}\n.sc-country-scroll[_ngcontent-%COMP%] {\n  scrollbar-width: thin;\n  scrollbar-color: rgba(120, 113, 108, 0.35) transparent;\n}\n.sc-country-scroll[_ngcontent-%COMP%]::-webkit-scrollbar {\n  height: 4px;\n}\n.sc-country-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.sc-country-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: rgba(120, 113, 108, 0.35);\n  border-radius: 9999px;\n}\n.sc-country-scroll[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  outline-offset: -2px;\n}\n.sc-tick[_ngcontent-%COMP%] {\n  flex: 1 1 0%;\n  min-width: 0;\n  height: 1.75rem;\n  border-radius: 2px;\n  border: 0;\n  padding: 0;\n  transition: transform 0.15s ease, opacity 0.15s ease;\n  cursor: pointer;\n}\n.sc-tick[_ngcontent-%COMP%]:hover, \n.sc-tick[_ngcontent-%COMP%]:focus-visible {\n  transform: scaleY(1.15);\n}\n.sc-tick[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #6366f1;\n  outline-offset: 1px;\n}\nselect.sc-select[_ngcontent-%COMP%] {\n  -webkit-appearance: none !important;\n  -moz-appearance: none !important;\n  appearance: none !important;\n  background-image: none !important;\n}\nselect.sc-select[_ngcontent-%COMP%]::picker-icon {\n  display: none !important;\n}\nselect.sc-select[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\n/*# sourceMappingURL=status-check.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StatusCheckComponent, [{
    type: Component,
    args: [{ selector: "status-check", standalone: true, imports: [
      CommonModule,
      TranslocoModule,
      MatButtonModule,
      MatIconModule,
      FormsModule,
      MatTooltipModule,
      MatDialogModule,
      AvailabilityCardComponent
    ], template: `<div class="min-h-screen w-full min-w-0 overflow-x-clip bg-stone-50 text-stone-900 dark:bg-gray-950 dark:text-gray-100" *transloco="let t">
    <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        <!-- Breadcrumb & Hero Header -->
        <header class="flex flex-wrap items-start justify-between gap-4">
            <div class="min-w-0 flex-1">
                <nav aria-label="Breadcrumb" class="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-gray-400">
                    <span>{{ t('network.overview.breadcrumb') }}</span>
                    <span aria-hidden="true">/</span>
                    <span class="text-stone-900 dark:text-gray-200">{{ t('network.title') }}</span>
                </nav>
                <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-white">
                    {{ t('network.title') }}
                </h1>
                <p class="mt-1 text-sm text-stone-500 dark:text-gray-400">
                    {{ t('network.subtitle') }}
                </p>
            </div>

            @if (!loading && overviewSummary.globalOperationalPct !== null) {
                <div
                    class="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold shrink-0 whitespace-nowrap tabular-nums"
                    [ngClass]="{
                        'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300': overviewSummary.issues === 0,
                        'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300': overviewSummary.issues > 0 && overviewSummary.down === 0,
                        'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300': overviewSummary.down > 0
                    }"
                >
                    <span
                        class="h-2 w-2 rounded-full shrink-0"
                        aria-hidden="true"
                        [ngClass]="{
                            'bg-emerald-500': overviewSummary.issues === 0,
                            'bg-amber-500': overviewSummary.issues > 0 && overviewSummary.down === 0,
                            'bg-rose-500': overviewSummary.down > 0
                        }"
                    ></span>
                    {{ t('network.overview.global_operational', { pct: overviewSummary.globalOperationalPct }) }}
                </div>
            }
        </header>

        <!-- Overview Band: Live Service Health KPI Summary + Signed-in 6-Month SLA -->
        <section class="sc-overview-grid" aria-label="Service health overview">
            <!-- Global Operational Health Summary -->
            <div class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 flex flex-col justify-between min-w-0 overflow-hidden dark:border-gray-800 dark:bg-gray-900">
                <div class="flex flex-wrap items-start justify-between gap-2.5">
                    <div class="min-w-0 flex-1">
                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                            {{ t('network.overview.title') }}
                        </h2>
                        <p class="mt-1 text-xs leading-relaxed text-stone-500 dark:text-gray-400">
                            {{ t('network.overview.subtitle', { count: overviewSummary.total }) }}
                        </p>
                    </div>
                    @if (!loading && dataSource.length > 0) {
                        <div class="flex flex-wrap items-center gap-1.5 shrink-0 max-w-full">
                            <span class="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-medium text-stone-600 dark:border-gray-800 dark:bg-gray-800/70 dark:text-gray-300 whitespace-nowrap tabular-nums">
                                {{ t('network.pagination.checked_progress', { checked: hydratedCount, total: dataSource.length }) }}
                            </span>
                            @if (hydratedCount < dataSource.length && !scanningAll) {
                                <button
                                    type="button"
                                    (click)="scanAllStatuses()"
                                    class="inline-flex items-center gap-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-500/15 dark:text-indigo-300 whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
                                >
                                    {{ t('network.pagination.scan_all') }}
                                </button>
                            } @else if (scanningAll) {
                                <button
                                    type="button"
                                    (click)="stopScanAll()"
                                    class="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 hover:bg-amber-500/15 dark:text-amber-300 whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
                                >
                                    <span class="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" aria-hidden="true"></span>
                                    {{ t('network.pagination.stop_scan') }}
                                </button>
                            }
                        </div>
                    }
                </div>

                @if (loading) {
                    <div class="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 animate-pulse" aria-hidden="true">
                        <div class="h-20 rounded-xl bg-stone-100 dark:bg-gray-800"></div>
                        <div class="h-20 rounded-xl bg-stone-100 dark:bg-gray-800"></div>
                        <div class="h-20 rounded-xl bg-stone-100 dark:bg-gray-800"></div>
                        <div class="h-20 rounded-xl bg-stone-100 dark:bg-gray-800"></div>
                    </div>
                } @else {
                    <div class="sc-kpi-wrap mt-5">
                        <div class="sc-kpi-grid">
                            <!-- Operational -->
                            <div class="min-w-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-50 p-3 sm:p-3.5 dark:border-gray-800 dark:bg-gray-800/40">
                                <div class="flex items-center gap-1.5 min-w-0">
                                    <span class="h-2 w-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true"></span>
                                    <span
                                        class="block min-w-0 truncate text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-gray-400"
                                        [title]="t('network.overview.operational')"
                                    >
                                        {{ t('network.overview.operational') }}
                                    </span>
                                </div>
                                <div class="sc-kpi-value mt-1.5 truncate font-bold tabular-nums tracking-tight text-stone-900 dark:text-white">
                                    {{ overviewSummary.operational }}
                                </div>
                            </div>

                            <!-- Degraded / Down -->
                            <div class="min-w-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-50 p-3 sm:p-3.5 dark:border-gray-800 dark:bg-gray-800/40">
                                <div class="flex items-center gap-1.5 min-w-0">
                                    <span
                                        class="h-2 w-2 rounded-full shrink-0"
                                        aria-hidden="true"
                                        [ngClass]="{
                                            'bg-stone-300 dark:bg-gray-600': overviewSummary.issues === 0,
                                            'bg-amber-500': overviewSummary.issues > 0 && overviewSummary.down === 0,
                                            'bg-rose-500': overviewSummary.down > 0
                                        }"
                                    ></span>
                                    <span
                                        class="block min-w-0 truncate text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-gray-400"
                                        [title]="t('network.overview.issues')"
                                    >
                                        {{ t('network.overview.issues') }}
                                    </span>
                                </div>
                                <div
                                    class="sc-kpi-value mt-1.5 truncate font-bold tabular-nums tracking-tight"
                                    [ngClass]="{
                                        'text-stone-900 dark:text-white': overviewSummary.issues === 0,
                                        'text-amber-600 dark:text-amber-400': overviewSummary.issues > 0 && overviewSummary.down === 0,
                                        'text-rose-600 dark:text-rose-400': overviewSummary.down > 0
                                    }"
                                >
                                    {{ overviewSummary.issues }}
                                </div>
                            </div>

                            <!-- Subscribed (signed-in users only) -->
                            @if (isSignedIn) {
                                <div class="min-w-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-50 p-3 sm:p-3.5 dark:border-gray-800 dark:bg-gray-800/40">
                                    <div class="flex items-center gap-1.5 min-w-0">
                                        <span class="h-2 w-2 rounded-full bg-indigo-500 shrink-0" aria-hidden="true"></span>
                                        <span
                                            class="block min-w-0 truncate text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-gray-400"
                                            [title]="t('network.overview.subscribed')"
                                        >
                                            {{ t('network.overview.subscribed') }}
                                        </span>
                                    </div>
                                    <div class="sc-kpi-value mt-1.5 truncate font-bold tabular-nums tracking-tight text-stone-900 dark:text-white">
                                        {{ overviewSummary.subscribed }}
                                    </div>
                                </div>
                            }

                            <!-- Median Latency -->
                            <div class="min-w-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-50 p-3 sm:p-3.5 dark:border-gray-800 dark:bg-gray-800/40">
                                <div class="flex items-center gap-1.5 min-w-0">
                                    <span class="h-2 w-2 rounded-full bg-stone-400 dark:bg-gray-500 shrink-0" aria-hidden="true"></span>
                                    <span
                                        class="block min-w-0 truncate text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-gray-400"
                                        [title]="t('network.overview.median_latency')"
                                    >
                                        {{ t('network.overview.median_latency') }}
                                    </span>
                                </div>
                                <div class="sc-kpi-value mt-1.5 truncate font-bold tabular-nums tracking-tight text-stone-900 dark:text-white">
                                    @if (overviewSummary.medianLatencyMs !== null) {
                                        {{ overviewSummary.medianLatencyMs }} ms
                                    } @else {
                                        \u2014
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                }
            </div>

            <!-- Monthly SLA Card (renders only when authenticated) -->
            <div class="sc-sla-slot min-w-0">
                <app-availability-card />
            </div>
        </section>

        <!-- Unified Filter & Legend Toolbar -->
        <section
            class="rounded-2xl border border-stone-200 bg-white p-3.5 sm:p-4 space-y-3.5 dark:border-gray-800 dark:bg-gray-900"
            aria-label="Service filters"
        >
            <!-- Row 1: Health Lane Segmented Control + Category Select + Search Input -->
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <!-- Health Lane Segmented Filter -->
                <div
                    class="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-stone-50 p-1 self-start max-w-full overflow-x-auto dark:border-gray-800 dark:bg-gray-800/60"
                    role="group"
                    aria-label="Health status filter"
                >
                    <button
                        type="button"
                        (click)="setHealthFilter('all')"
                        [attr.aria-pressed]="healthFilter === 'all'"
                        class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
                        [ngClass]="
                            healthFilter === 'all'
                                ? 'bg-white text-stone-900 shadow-sm dark:bg-gray-900 dark:text-white'
                                : 'text-stone-600 hover:text-stone-900 dark:text-gray-400 dark:hover:text-gray-100'
                        "
                    >
                        <span>{{ t('network.filters.all') }}</span>
                        <span class="rounded-md bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-stone-600 dark:bg-gray-800 dark:text-gray-300">
                            {{ overviewSummary.total }}
                        </span>
                    </button>

                    <button
                        type="button"
                        (click)="setHealthFilter('issues')"
                        [attr.aria-pressed]="healthFilter === 'issues'"
                        class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
                        [ngClass]="
                            healthFilter === 'issues'
                                ? 'bg-white text-stone-900 shadow-sm dark:bg-gray-900 dark:text-white'
                                : 'text-stone-600 hover:text-stone-900 dark:text-gray-400 dark:hover:text-gray-100'
                        "
                    >
                        @if (overviewSummary.issues > 0) {
                            <span
                                class="h-1.5 w-1.5 rounded-full shrink-0"
                                aria-hidden="true"
                                [ngClass]="overviewSummary.down > 0 ? 'bg-rose-500' : 'bg-amber-500'"
                            ></span>
                        }
                        <span>{{ t('network.filters.issues') }}</span>
                        <span class="rounded-md bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-stone-600 dark:bg-gray-800 dark:text-gray-300">
                            {{ overviewSummary.issues }}
                        </span>
                    </button>

                    @if (isSignedIn) {
                        <button
                            type="button"
                            (click)="setHealthFilter('subscribed')"
                            [attr.aria-pressed]="healthFilter === 'subscribed'"
                            class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
                            [ngClass]="
                                healthFilter === 'subscribed'
                                    ? 'bg-white text-stone-900 shadow-sm dark:bg-gray-900 dark:text-white'
                                    : 'text-stone-600 hover:text-stone-900 dark:text-gray-400 dark:hover:text-gray-100'
                            "
                        >
                            <span>{{ t('network.filters.subscribed') }}</span>
                            <span class="rounded-md bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-stone-600 dark:bg-gray-800 dark:text-gray-300">
                                {{ overviewSummary.subscribed }}
                            </span>
                        </button>
                    }
                </div>

                <!-- Category + Search Controls -->
                <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 lg:max-w-xl">
                    <!-- Native Accessible Category Select -->
                    <div class="relative sm:w-48 shrink-0">
                        <label for="status-category-select" class="sr-only">
                            {{ t('categories.label') }}
                        </label>
                        <select
                            id="status-category-select"
                            [ngModel]="selectedCategory || ''"
                            (ngModelChange)="setCategory($event)"
                            style="-webkit-appearance: none; -moz-appearance: none; appearance: none; background-image: none;"
                            class="sc-select w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-3 pr-8 text-xs font-medium text-stone-800 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-100 dark:focus:bg-gray-900"
                        >
                            <option value="">{{ t('network.filters.all_categories') }}</option>
                            @for (cat of categories; track cat) {
                                <option [value]="cat">{{ categoryLabel(cat) }}</option>
                            }
                        </select>
                        <mat-icon
                            class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 !h-4 !w-4 text-[16px] text-stone-400 dark:text-gray-500"
                            aria-hidden="true"
                        >
                            expand_more
                        </mat-icon>
                    </div>

                    <!-- Search Box -->
                    <div class="relative flex-1 min-w-0">
                        <label for="status-search-input" class="sr-only">
                            {{ t('network.search_placeholder') }}
                        </label>
                        <mat-icon
                            class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 !h-4 !w-4 text-[16px] text-stone-400 dark:text-gray-500"
                            aria-hidden="true"
                        >
                            search
                        </mat-icon>
                        <input
                            id="status-search-input"
                            type="text"
                            [ngModel]="searchInput"
                            (ngModelChange)="filterData($event)"
                            [placeholder]="t('network.search_placeholder')"
                            class="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-8 text-xs text-stone-900 placeholder:text-stone-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-gray-800 dark:bg-gray-800/60 dark:text-white dark:placeholder:text-gray-500 dark:focus:bg-gray-900"
                        />
                        @if (searchInput) {
                            <button
                                type="button"
                                (click)="filterData('')"
                                aria-label="Clear search"
                                class="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-stone-400 hover:bg-stone-200 hover:text-stone-700 dark:hover:bg-gray-700 dark:hover:text-gray-200"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 text-[14px]">close</mat-icon>
                            </button>
                        }
                    </div>
                </div>
            </div>

            <!-- Row 2: Country Filter Chips + Compact Legend -->
            <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pt-2.5 border-t border-stone-100 dark:border-gray-800/80">
                <!-- Country Pills with subtle scroll navigation -->
                <div class="flex items-center gap-1.5 min-w-0 flex-1">
                    @if (countries.length > 6) {
                        <button
                            type="button"
                            (click)="scrollCountries(-220)"
                            aria-label="Scroll markets left"
                            class="hidden sm:inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-stone-50 text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-400 dark:hover:text-white"
                        >
                            <mat-icon class="!h-4 !w-4 text-[16px]" aria-hidden="true">chevron_left</mat-icon>
                        </button>
                    }

                    <div
                        #countryStrip
                        class="sc-country-scroll flex items-center gap-1.5 overflow-x-auto pb-1 min-w-0 flex-1"
                        role="group"
                        aria-label="Country filter"
                    >
                        <button
                            type="button"
                            (click)="toggleCountry(null)"
                            [attr.aria-pressed]="!selectedCountry"
                            class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
                            [ngClass]="
                                !selectedCountry
                                    ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                                    : 'border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 dark:border-gray-800 dark:bg-gray-800/40 dark:text-gray-300'
                            "
                        >
                            <span>{{ t('network.filters.all_markets') }}</span>
                        </button>

                        @for (country of countries; track country.name) {
                            @let ui = countryFlagUi(country.name);
                            <button
                                type="button"
                                (click)="toggleCountry(country.name)"
                                [attr.aria-pressed]="selectedCountry === country.name"
                                class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
                                [ngClass]="
                                    selectedCountry === country.name
                                        ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                                        : 'border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 dark:border-gray-800 dark:bg-gray-800/40 dark:text-gray-300'
                                "
                            >
                                @if (ui.k === 'globe') {
                                    <mat-icon class="!h-3.5 !w-3.5 text-[14px] text-indigo-500 shrink-0" aria-hidden="true">public</mat-icon>
                                } @else if (ui.k === 'img') {
                                    <img
                                        [src]="ui.src"
                                        [alt]="countryDisplayLabel(country.name)"
                                        width="16"
                                        height="12"
                                        class="h-3 w-4 rounded-[2px] object-cover shrink-0"
                                    />
                                } @else {
                                    <span class="text-[10px] font-bold uppercase text-stone-500 dark:text-gray-400">{{ ui.text }}</span>
                                }
                                <span>{{ countryDisplayLabel(country.name) }}</span>
                                <span class="text-[10px] tabular-nums text-stone-400 dark:text-gray-500">{{ country.count }}</span>
                            </button>
                        }
                    </div>

                    @if (countries.length > 6) {
                        <button
                            type="button"
                            (click)="scrollCountries(220)"
                            aria-label="Scroll markets right"
                            class="hidden sm:inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-stone-50 text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-400 dark:hover:text-white"
                        >
                            <mat-icon class="!h-4 !w-4 text-[16px]" aria-hidden="true">chevron_right</mat-icon>
                        </button>
                    }
                </div>

                <!-- Inline Lane Legend -->
                <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-stone-500 dark:text-gray-400 shrink-0">
                    <span class="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <span class="h-2 w-2 rounded-sm bg-emerald-500 shrink-0" aria-hidden="true"></span>
                        {{ t('network.lanes.up') }}
                    </span>
                    <span class="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <span class="h-2 w-2 rounded-sm bg-amber-500 shrink-0" aria-hidden="true"></span>
                        {{ t('network.lanes.degraded') }}
                    </span>
                    <span class="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <span class="h-2 w-2 rounded-sm bg-rose-500 shrink-0" aria-hidden="true"></span>
                        {{ t('network.lanes.down') }}
                    </span>
                    <span class="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <span class="h-2 w-2 rounded-sm bg-stone-400 dark:bg-gray-500 shrink-0" aria-hidden="true"></span>
                        {{ t('network.lanes.unmeasured') }}
                    </span>
                </div>
            </div>
        </section>

        <!-- Service Cards Grid / Loading Skeletons / Empty State -->
        @if (loading) {
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 animate-pulse" aria-busy="true">
                @for (_ of [1, 2, 3, 4, 5, 6]; track _) {
                    <div class="h-52 rounded-2xl border border-stone-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
                        <div class="h-4 w-2/3 rounded bg-stone-200 dark:bg-gray-800"></div>
                        <div class="mt-2 h-3 w-1/2 rounded bg-stone-100 dark:bg-gray-800/70"></div>
                        <div class="mt-8 h-8 w-full rounded bg-stone-100 dark:bg-gray-800/60"></div>
                        <div class="mt-6 h-3 w-1/3 rounded bg-stone-100 dark:bg-gray-800/70"></div>
                    </div>
                }
            </div>
        } @else if (filteredData.length === 0) {
            <div class="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center dark:border-gray-800 dark:bg-gray-900">
                <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-gray-400">
                    <mat-icon aria-hidden="true">dns</mat-icon>
                </div>
                <h3 class="mt-3 text-base font-semibold text-stone-900 dark:text-white">
                    {{ t('network.no_services') }}
                </h3>
                <p class="mt-1 text-sm text-stone-500 dark:text-gray-400">
                    @if (healthFilter === 'issues' && hydratedCount < dataSource.length) {
                        {{ t('network.pagination.scan_issues_hint', { checked: hydratedCount, total: dataSource.length }) }}
                    } @else {
                        {{ t('network.no_services_desc') }}
                    }
                </p>
                <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
                    @if (healthFilter === 'issues' && hydratedCount < dataSource.length && !scanningAll) {
                        <button
                            type="button"
                            (click)="scanAllStatuses()"
                            class="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-500/15 dark:text-indigo-300"
                        >
                            {{ t('network.pagination.scan_all') }}
                        </button>
                    }
                    @if (hasActiveFilters()) {
                        <button
                            type="button"
                            (click)="clearFilters()"
                            class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                        >
                            {{ t('network.filters.clear') }}
                        </button>
                    }
                </div>
            </div>
        } @else {
            @if (healthFilter === 'issues' && hydratedCount < dataSource.length) {
                <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/5 px-4 py-3 text-xs text-stone-700 dark:text-gray-200">
                    <span>
                        {{ t('network.pagination.scan_issues_hint', { checked: hydratedCount, total: dataSource.length }) }}
                    </span>
                    @if (!scanningAll) {
                        <button
                            type="button"
                            (click)="scanAllStatuses()"
                            class="inline-flex items-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-semibold text-indigo-700 hover:bg-indigo-500/15 dark:text-indigo-300 whitespace-nowrap"
                        >
                            {{ t('network.pagination.scan_all') }}
                        </button>
                    } @else {
                        <button
                            type="button"
                            (click)="stopScanAll()"
                            class="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-semibold text-amber-700 dark:text-amber-300 whitespace-nowrap"
                        >
                            <span class="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" aria-hidden="true"></span>
                            {{ t('network.pagination.stop_scan') }}
                        </button>
                    }
                </div>
            }

            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                @for (item of pagedData; track item.subject.method.code; let idx = $index) {
                    @let lane = currentLane(item);
                    @let ui = countryFlagUi(item.subject.method.country || '');
                    <article
                        class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 flex flex-col justify-between min-w-0 overflow-hidden transition-colors hover:border-stone-300 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700"
                    >
                        <div>
                            <!-- Card Header -->
                            <div class="flex items-start justify-between gap-2.5 min-w-0">
                                <div class="flex items-start gap-2.5 min-w-0 flex-1">
                                    <!-- Flag Badge -->
                                    <div
                                        class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 dark:border-gray-800 dark:bg-gray-800/70"
                                        [attr.title]="item.subject.method.country || ''"
                                    >
                                        @if (ui.k === 'globe') {
                                            <mat-icon class="!h-4 !w-4 text-[16px] text-indigo-500" aria-hidden="true">public</mat-icon>
                                        } @else if (ui.k === 'img') {
                                            <img
                                                [src]="ui.src"
                                                [alt]="item.subject.method.country || ''"
                                                width="18"
                                                height="13"
                                                class="h-3.5 w-[18px] rounded-[2px] object-cover"
                                            />
                                        } @else {
                                            <span class="text-[10px] font-bold uppercase text-stone-600 dark:text-gray-300">
                                                {{ ui.text }}
                                            </span>
                                        }
                                    </div>

                                    <!-- Title & Endpoint URL -->
                                    <div class="min-w-0 flex-1">
                                        <h3
                                            class="truncate text-sm font-semibold text-stone-900 dark:text-white"
                                            [title]="item.subject.method.currentTranslation || item.subject.method.name"
                                        >
                                            {{ item.subject.method.currentTranslation || item.subject.method.name }}
                                        </h3>
                                        <p
                                            class="truncate font-mono text-[11px] text-stone-400 dark:text-gray-500"
                                            [title]="item.subject.method.url || item.subject.method.code"
                                        >
                                            {{ item.subject.method.url || item.subject.method.code }}
                                        </p>
                                    </div>
                                </div>

                                <!-- Card Actions: Alert Subscription & Status/Latency Switch -->
                                <div class="flex items-center gap-1.5 shrink-0">
                                    <button
                                        type="button"
                                        (click)="openDialog(item)"
                                        [attr.aria-pressed]="item.subject.isSubscribed"
                                        [attr.aria-label]="item.subject.isSubscribed ? t('network.alerts.header_update') : t('network.alerts.header_subscribe')"
                                        [matTooltip]="item.subject.isSubscribed ? t('network.alerts.active') : t('network.alerts.header_subscribe')"
                                        class="inline-flex h-7 w-7 items-center justify-center rounded-lg border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
                                        [ngClass]="
                                            item.subject.isSubscribed
                                                ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                                                : 'border-stone-200 bg-stone-50 text-stone-500 hover:text-stone-900 dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-400 dark:hover:text-gray-200'
                                        "
                                    >
                                        <mat-icon class="!h-4 !w-4 text-[16px]" aria-hidden="true">
                                            {{ item.subject.isSubscribed ? 'notifications_active' : 'notifications_none' }}
                                        </mat-icon>
                                    </button>

                                    <div
                                        class="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-0.5 dark:border-gray-800 dark:bg-gray-800/60"
                                        role="group"
                                        aria-label="Chart mode"
                                    >
                                        <button
                                            type="button"
                                            (click)="toggleView(item, 'uptime')"
                                            [attr.aria-pressed]="!item.subject.showGraph"
                                            class="rounded-md px-2 py-0.5 text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
                                            [ngClass]="
                                                !item.subject.showGraph
                                                    ? 'bg-white text-stone-900 shadow-sm dark:bg-gray-900 dark:text-white'
                                                    : 'text-stone-500 hover:text-stone-900 dark:text-gray-400 dark:hover:text-gray-200'
                                            "
                                        >
                                            {{ t('network.status') }}
                                        </button>
                                        <button
                                            type="button"
                                            (click)="toggleView(item, 'graph')"
                                            [attr.aria-pressed]="item.subject.showGraph"
                                            class="rounded-md px-2 py-0.5 text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
                                            [ngClass]="
                                                item.subject.showGraph
                                                    ? 'bg-white text-stone-900 shadow-sm dark:bg-gray-900 dark:text-white'
                                                    : 'text-stone-500 hover:text-stone-900 dark:text-gray-400 dark:hover:text-gray-200'
                                            "
                                        >
                                            {{ t('network.latency') }}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Status Pill + Category + Message -->
                            <div class="mt-3 flex flex-wrap items-center gap-2 min-w-0">
                                @if (item.subject.statusLoading && !item.subject.statusLoaded) {
                                    <span class="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 text-[11px] font-medium text-stone-500 whitespace-nowrap shrink-0 dark:border-gray-800 dark:bg-gray-800/70 dark:text-gray-400">
                                        <span class="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse shrink-0" aria-hidden="true"></span>
                                        {{ t('network.pagination.checking') }}
                                    </span>
                                } @else {
                                    <span
                                        class="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap shrink-0"
                                        [ngClass]="{
                                            'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300': lane === 'up',
                                            'border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300': lane === 'degraded',
                                            'border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300': lane === 'down',
                                            'border-stone-200 bg-stone-100 text-stone-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300': lane === 'unmeasured' || lane === 'awaiting'
                                        }"
                                    >
                                        <span
                                            class="h-1.5 w-1.5 rounded-full shrink-0"
                                            aria-hidden="true"
                                            [ngClass]="{
                                                'bg-emerald-500': lane === 'up',
                                                'bg-amber-500': lane === 'degraded',
                                                'bg-rose-500': lane === 'down',
                                                'bg-stone-400 dark:bg-gray-500': lane === 'unmeasured' || lane === 'awaiting'
                                            }"
                                        ></span>
                                        {{ laneLabel(latestPoint(item)?.status) }}
                                    </span>
                                }

                                @if (item.subject.method.baseCategory) {
                                    <span class="inline-flex items-center rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 text-[10px] font-medium text-stone-600 truncate max-w-full dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-300">
                                        {{ categoryLabel(item.subject.method.baseCategory) }}
                                    </span>
                                }
                            </div>

                            @if (item.subject.statusLoading && !item.subject.statusLoaded) {
                                <div class="mt-2.5 h-3.5 w-4/5 animate-pulse rounded bg-stone-100 dark:bg-gray-800" aria-hidden="true"></div>
                            } @else {
                                <p class="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-500 dark:text-gray-400">
                                    {{ publicMessageFor(item) }}
                                </p>
                            }
                        </div>

                        <!-- Chart Section: 50-Tick Bar History OR Pure SVG Sparkline -->
                        <div class="mt-4 pt-3 border-t border-stone-100 dark:border-gray-800/80">
                            @if (item.subject.statusLoading && !item.subject.statusLoaded) {
                                <div class="animate-pulse space-y-2" aria-hidden="true">
                                    <div class="flex justify-between">
                                        <div class="h-3 w-20 rounded bg-stone-100 dark:bg-gray-800"></div>
                                        <div class="h-3 w-16 rounded bg-stone-100 dark:bg-gray-800"></div>
                                    </div>
                                    <div class="h-7 w-full rounded bg-stone-100 dark:bg-gray-800/80"></div>
                                </div>
                            } @else if (!item.subject.showGraph) {
                                <div class="mb-1.5 flex items-center justify-between gap-2 text-[11px] text-stone-400 dark:text-gray-500">
                                    <span class="truncate font-medium">{{ t('network.uptime_history') }}</span>
                                    <span class="shrink-0 tabular-nums">
                                        {{ item.subject.measuredPoints }} {{ t('network.measured_points') }}
                                    </span>
                                </div>

                                <div class="flex items-end gap-[2px] h-7 w-full" role="group" [attr.aria-label]="t('network.uptime_history')">
                                    @for (point of item.data; track $index) {
                                        <button
                                            type="button"
                                            class="sc-tick"
                                            [matTooltip]="tickTooltip(point)"
                                            [attr.aria-label]="tickTooltip(point)"
                                            [ngClass]="{
                                                'bg-emerald-500/85 hover:bg-emerald-500': isUp(point.status),
                                                'bg-amber-500/90 hover:bg-amber-500': isDegraded(point.status),
                                                'bg-rose-500/90 hover:bg-rose-500': isDown(point.status),
                                                'bg-stone-300 dark:bg-gray-600': isUnmeasured(point.status),
                                                'bg-stone-200/80 dark:bg-gray-800': isAwaiting(point.status)
                                            }"
                                        ></button>
                                    }
                                </div>
                            } @else {
                                @let spark = item.subject.sparkline;
                                @let strokeColor = laneColor(item);
                                <div class="mb-1 flex items-center justify-between gap-2 text-[11px] text-stone-400 dark:text-gray-500">
                                    <span class="truncate font-medium">{{ t('network.response_time') }}</span>
                                    @if (spark?.hasData) {
                                        <span class="shrink-0 font-mono tabular-nums text-stone-600 dark:text-gray-300">
                                            {{ spark.latestMs }} ms
                                        </span>
                                    }
                                </div>

                                @if (spark?.hasData) {
                                    <div class="w-full overflow-hidden">
                                        <svg
                                            class="block h-14 w-full"
                                            [attr.viewBox]="'0 0 ' + spark.width + ' ' + spark.height"
                                            preserveAspectRatio="none"
                                            role="img"
                                            [attr.aria-label]="
                                                t('network.sparkline.aria_label', {
                                                    name: item.subject.method.currentTranslation || item.subject.method.name,
                                                    min: spark.minMs,
                                                    avg: spark.avgMs,
                                                    max: spark.maxMs
                                                })
                                            "
                                        >
                                            <defs>
                                                <linearGradient [attr.id]="'sc-spark-' + idx" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" [attr.stop-color]="strokeColor" stop-opacity="0.28" />
                                                    <stop offset="100%" [attr.stop-color]="strokeColor" stop-opacity="0.02" />
                                                </linearGradient>
                                            </defs>
                                            <path [attr.d]="spark.areaPath" [attr.fill]="'url(#sc-spark-' + idx + ')'" />
                                            <path
                                                [attr.d]="spark.linePath"
                                                fill="none"
                                                [attr.stroke]="strokeColor"
                                                stroke-width="2"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                            @if (spark.points.length) {
                                                @let lastPt = spark.points[spark.points.length - 1];
                                                <circle [attr.cx]="lastPt.x" [attr.cy]="lastPt.y" r="3" [attr.fill]="strokeColor" />
                                            }
                                        </svg>

                                        <div class="mt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-stone-500 dark:text-gray-400">
                                            <span>{{ t('network.sparkline.min') }}: {{ spark.minMs }}ms</span>
                                            <span>{{ t('network.sparkline.avg') }}: {{ spark.avgMs }}ms</span>
                                            <span>{{ t('network.sparkline.max') }}: {{ spark.maxMs }}ms</span>
                                        </div>
                                    </div>
                                } @else {
                                    <div class="flex h-16 items-center justify-center rounded-xl border border-dashed border-stone-200 text-xs text-stone-400 dark:border-gray-800 dark:text-gray-500">
                                        {{ t('network.no_data') }}
                                    </div>
                                }
                            }

                            <!-- Card Footer: Uptime % + Last Latency + Last Checked -->
                            <div class="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between gap-2 min-w-0 dark:border-gray-800/80">
                                <div class="flex items-baseline gap-1.5 min-w-0">
                                    @if (item.subject.statusLoading && !item.subject.statusLoaded) {
                                        <span class="h-3.5 w-20 animate-pulse rounded bg-stone-100 dark:bg-gray-800" aria-hidden="true"></span>
                                    } @else if (item.subject.percentage !== null) {
                                        <span
                                            class="text-sm font-bold tabular-nums shrink-0"
                                            [ngClass]="{
                                                'text-emerald-600 dark:text-emerald-400': item.subject.percentage >= 99,
                                                'text-amber-600 dark:text-amber-400': item.subject.percentage >= 95 && item.subject.percentage < 99,
                                                'text-rose-600 dark:text-rose-400': item.subject.percentage < 95
                                            }"
                                        >
                                            {{ item.subject.percentage | number: '1.1-2' }}%
                                        </span>
                                        <span class="truncate text-[11px] text-stone-400 dark:text-gray-500">
                                            {{ t('network.uptime') }}
                                        </span>
                                    } @else {
                                        <span class="truncate text-xs font-medium text-stone-400 dark:text-gray-500">
                                            {{ t('network.not_measured') }}
                                        </span>
                                    }
                                </div>

                                <div class="flex items-center gap-2 shrink-0 text-[11px] text-stone-400 dark:text-gray-500 tabular-nums">
                                    @if (item.subject.lastResponseTime && item.subject.lastResponseTime > 0) {
                                        <span class="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-stone-600 dark:bg-gray-800 dark:text-gray-300">
                                            {{ item.subject.lastResponseTime }}ms
                                        </span>
                                    }
                                    @if (item.subject.lastDate) {
                                        <span class="whitespace-nowrap">
                                            {{ formatDate(item.subject.lastDate) }}
                                        </span>
                                    }
                                </div>
                            </div>
                        </div>
                    </article>
                }
            </div>

            <!-- Pagination Footer -->
            @if (filteredData.length > 0) {
                <div class="rounded-2xl border border-stone-200 bg-white px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 dark:border-gray-800 dark:bg-gray-900">
                    <div class="flex flex-wrap items-center gap-3 text-xs text-stone-500 dark:text-gray-400">
                        <span class="tabular-nums font-medium">
                            {{ t('network.pagination.showing', { start: displayStart, end: displayEnd, total: filteredData.length }) }}
                        </span>
                        <div class="relative inline-flex items-center">
                            <label for="status-page-size-select" class="sr-only">Items per page</label>
                            <select
                                id="status-page-size-select"
                                [ngModel]="pageSize"
                                (ngModelChange)="setPageSize($event)"
                                style="-webkit-appearance: none; -moz-appearance: none; appearance: none; background-image: none;"
                                class="sc-select rounded-lg border border-stone-200 bg-stone-50 py-1 pl-2.5 pr-7 text-xs font-medium text-stone-700 focus:border-indigo-500 focus:outline-none dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-200"
                            >
                                @for (sizeOpt of pageSizeOptions; track sizeOpt) {
                                    <option [value]="sizeOpt">{{ t('network.pagination.per_page', { count: sizeOpt }) }}</option>
                                }
                            </select>
                            <mat-icon
                                class="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 !h-3.5 !w-3.5 text-[14px] text-stone-400 dark:text-gray-500"
                                aria-hidden="true"
                            >
                                expand_more
                            </mat-icon>
                        </div>
                    </div>

                    @if (totalPages > 1) {
                        <nav class="flex flex-wrap items-center gap-1" aria-label="Pagination">
                            <button
                                type="button"
                                (click)="prevPage()"
                                [disabled]="currentPage <= 1"
                                class="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 disabled:pointer-events-none disabled:opacity-45 dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-200 dark:hover:bg-gray-800"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 text-[14px]" aria-hidden="true">chevron_left</mat-icon>
                                <span>{{ t('network.pagination.previous') }}</span>
                            </button>

                            @for (pageEntry of pageNumbers; track $index) {
                                @if (pageEntry === 'ellipsis') {
                                    <span class="px-1.5 text-xs text-stone-400 dark:text-gray-500" aria-hidden="true">\u2026</span>
                                } @else {
                                    <button
                                        type="button"
                                        (click)="goToPage(pageEntry)"
                                        [attr.aria-current]="pageEntry === currentPage ? 'page' : null"
                                        class="min-w-[2rem] rounded-lg border px-2 py-1.5 text-xs font-semibold tabular-nums transition-colors"
                                        [ngClass]="
                                            pageEntry === currentPage
                                                ? 'border-indigo-600 bg-indigo-600 text-white'
                                                : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-200 dark:hover:bg-gray-800'
                                        "
                                    >
                                        {{ pageEntry }}
                                    </button>
                                }
                            }

                            <button
                                type="button"
                                (click)="nextPage()"
                                [disabled]="currentPage >= totalPages"
                                class="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 disabled:pointer-events-none disabled:opacity-45 dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-200 dark:hover:bg-gray-800"
                            >
                                <span>{{ t('network.pagination.next') }}</span>
                                <mat-icon class="!h-3.5 !w-3.5 text-[14px]" aria-hidden="true">chevron_right</mat-icon>
                            </button>
                        </nav>
                    }
                </div>
            }
        }
    </div>
</div>
`, styles: ["/* src/app/modules/status-check/status-check.component.scss */\n.sc-overview-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.sc-sla-slot:not(:has(> app-availability-card > section)) {\n  display: none;\n}\n@media (min-width: 1024px) {\n  .sc-overview-grid:has(> .sc-sla-slot > app-availability-card > section) {\n    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);\n  }\n}\n.sc-kpi-wrap {\n  container-type: inline-size;\n  container-name: sc-kpi;\n}\n.sc-kpi-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n@container sc-kpi (inline-size >= 700px) {\n  .sc-kpi-grid {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n  }\n}\n.sc-kpi-value {\n  font-size: clamp(1.125rem, 3.6cqi, 1.5rem);\n  line-height: 1.15;\n}\n.sc-country-scroll {\n  scrollbar-width: thin;\n  scrollbar-color: rgba(120, 113, 108, 0.35) transparent;\n}\n.sc-country-scroll::-webkit-scrollbar {\n  height: 4px;\n}\n.sc-country-scroll::-webkit-scrollbar-track {\n  background: transparent;\n}\n.sc-country-scroll::-webkit-scrollbar-thumb {\n  background: rgba(120, 113, 108, 0.35);\n  border-radius: 9999px;\n}\n.sc-country-scroll button {\n  outline-offset: -2px;\n}\n.sc-tick {\n  flex: 1 1 0%;\n  min-width: 0;\n  height: 1.75rem;\n  border-radius: 2px;\n  border: 0;\n  padding: 0;\n  transition: transform 0.15s ease, opacity 0.15s ease;\n  cursor: pointer;\n}\n.sc-tick:hover,\n.sc-tick:focus-visible {\n  transform: scaleY(1.15);\n}\n.sc-tick:focus-visible {\n  outline: 2px solid #6366f1;\n  outline-offset: 1px;\n}\nselect.sc-select {\n  -webkit-appearance: none !important;\n  -moz-appearance: none !important;\n  appearance: none !important;\n  background-image: none !important;\n}\nselect.sc-select::picker-icon {\n  display: none !important;\n}\nselect.sc-select::-ms-expand {\n  display: none;\n}\n/*# sourceMappingURL=status-check.component.css.map */\n"] }]
  }], () => [], { _countryStrip: [{
    type: ViewChild,
    args: ["countryStrip"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StatusCheckComponent, { className: "StatusCheckComponent", filePath: "src/app/modules/status-check/status-check.component.ts", lineNumber: 61 });
})();
export {
  StatusCheckComponent
};
//# sourceMappingURL=chunk-BTUMW6CN.js.map
