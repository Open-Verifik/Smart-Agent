import {
  DemoSandboxResultBannerComponent
} from "./chunk-XL23AD6U.js";
import {
  DemoScoreSliderComponent,
  DemoSearchModeToggleComponent
} from "./chunk-FR2OUNNB.js";
import {
  DemoCapturePanelComponent
} from "./chunk-3IH7B724.js";
import "./chunk-BDLTTHZZ.js";
import {
  formatDate,
  formatDob,
  formatScore,
  isPlainObject,
  parseCollectionEntries,
  parseThumbnails
} from "./chunk-KIP3W7OE.js";
import {
  DemoRasterImageComponent
} from "./chunk-VTLVS6Y6.js";
import {
  DemoStageCardComponent
} from "./chunk-6OH5BGSS.js";
import {
  BiometricsDemoApiService,
  DEFAULT_FACE_SEARCH_MIN_SCORE,
  DEFAULT_LIVENESS_MIN_SCORE,
  DemoPageShellComponent,
  DemoStageHeroComponent,
  FACE_SEARCH_SCORE_PRESETS,
  LIVENESS_SCORE_PRESETS,
  fileToBase64,
  getDemoOs
} from "./chunk-GBIOEKKN.js";
import "./chunk-AN346HR4.js";
import {
  DemoRelatedDocsSectionComponent
} from "./chunk-NZGDJBZR.js";
import "./chunk-SMRM7GCJ.js";
import "./chunk-ORYHISME.js";
import "./chunk-A5BJDLHN.js";
import "./chunk-HO2MG2BD.js";
import "./chunk-SDA2GAT2.js";
import "./chunk-ZR4PLY7J.js";
import "./chunk-D2LQ7SSP.js";
import "./chunk-VSMCVSAC.js";
import "./chunk-M3252ONK.js";
import "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XSG62WKF.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-QWSFT3VT.js";
import "./chunk-3IWEH3PB.js";
import "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  EventEmitter,
  Input,
  JsonPipe,
  NgClass,
  Output,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵclassProp,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-QFOMXKRG.js";
import {
  __async
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/demos/shared/search-live-person-result.component.ts
var _c0 = (a0, a1) => ({ "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-sm border border-slate-200/20": a0, "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 bg-transparent": a1 });
var _c1 = (a0) => ({ n: a0 });
function SearchLivePersonResultComponent_Conditional_8_Conditional_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "dt", 14);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 6, "smartEnrollDemos.searchLivePersonResult.status"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("text-emerald-400", (tmp_4_0 = ctx_r1.livenessResult()) == null ? null : tmp_4_0["passed"])("text-error", !((tmp_5_0 = ctx_r1.livenessResult()) == null ? null : tmp_5_0["passed"]));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 8, ((tmp_6_0 = ctx_r1.livenessResult()) == null ? null : tmp_6_0["passed"]) ? "smartEnrollDemos.searchLivePersonResult.passed" : "smartEnrollDemos.searchLivePersonResult.failed"), " ");
  }
}
function SearchLivePersonResultComponent_Conditional_8_Conditional_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "dt", 14);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartEnrollDemos.searchLivePersonResult.livenessScore"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.livenessScoreDisplay());
  }
}
function SearchLivePersonResultComponent_Conditional_8_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "p", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dl", 12);
    \u0275\u0275template(5, SearchLivePersonResultComponent_Conditional_8_Conditional_8_Conditional_5_Template, 7, 10, "div", 13)(6, SearchLivePersonResultComponent_Conditional_8_Conditional_8_Conditional_6_Template, 6, 4, "div", 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartEnrollDemos.searchLivePersonResult.livenessCheck"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_3_0 = ctx_r1.livenessResult()) == null ? null : tmp_3_0["passed"]) !== null && ((tmp_3_0 = ctx_r1.livenessResult()) == null ? null : tmp_3_0["passed"]) !== void 0 ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(typeof ((tmp_4_0 = ctx_r1.livenessResult()) == null ? null : tmp_4_0["liveness_score"]) === "number" ? 6 : -1);
  }
}
function SearchLivePersonResultComponent_Conditional_8_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.searchLivePersonResult.noMatchesThreshold"), " ");
  }
}
function SearchLivePersonResultComponent_Conditional_8_Conditional_10_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-demo-raster-image", 18);
  }
  if (rf & 2) {
    const match_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r1.parseThumbnails(match_r3["thumbnails"])[0].src)("alt", match_r3["name"] + "")("width", 64)("height", 64);
  }
}
function SearchLivePersonResultComponent_Conditional_8_Conditional_10_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const match_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(match_r3["id"]);
  }
}
function SearchLivePersonResultComponent_Conditional_8_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 16)(2, "div", 17);
    \u0275\u0275template(3, SearchLivePersonResultComponent_Conditional_8_Conditional_10_For_2_Conditional_3_Template, 1, 4, "app-demo-raster-image", 18);
    \u0275\u0275elementStart(4, "div")(5, "p", 19);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 6);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, SearchLivePersonResultComponent_Conditional_8_Conditional_10_For_2_Conditional_11_Template, 2, 1, "p", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 21)(13, "p", 22);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 23);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const match_r3 = ctx.$implicit;
    const \u0275$index_64_r4 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.parseThumbnails(match_r3["thumbnails"])[0] ? 3 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 6, "smartEnrollDemos.searchLivePersonResult.matchNumber", \u0275\u0275pureFunction1(13, _c1, \u0275$index_64_r4 + 1)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(match_r3["name"] || \u0275\u0275pipeBind1(10, 9, "smartEnrollDemos.common.unknownPerson"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(match_r3["id"] ? 11 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 11, "smartEnrollDemos.searchLivePersonResult.similarity"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatScoreValue(typeof match_r3["score"] === "number" ? match_r3["score"] : null));
  }
}
function SearchLivePersonResultComponent_Conditional_8_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275repeaterCreate(1, SearchLivePersonResultComponent_Conditional_8_Conditional_10_For_2_Template, 18, 15, "div", 8, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.matches);
  }
}
function SearchLivePersonResultComponent_Conditional_8_Conditional_11_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.signature.message);
  }
}
function SearchLivePersonResultComponent_Conditional_8_Conditional_11_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(2, 2, "smartEnrollDemos.searchLivePersonResult.requestIdPrefix"), " ", ctx_r1.requestId, "");
  }
}
function SearchLivePersonResultComponent_Conditional_8_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "p", 24);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SearchLivePersonResultComponent_Conditional_8_Conditional_11_Conditional_4_Template, 2, 1, "p", 25)(5, SearchLivePersonResultComponent_Conditional_8_Conditional_11_Conditional_5_Template, 3, 4, "p", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartEnrollDemos.searchLivePersonResult.responseSignature"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((ctx_r1.signature == null ? null : ctx_r1.signature.message) ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.requestId ? 5 : -1);
  }
}
function SearchLivePersonResultComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 5)(2, "p", 6);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 7);
    \u0275\u0275listener("click", function SearchLivePersonResultComponent_Conditional_8_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reset.emit());
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, SearchLivePersonResultComponent_Conditional_8_Conditional_8_Template, 7, 5, "div", 8)(9, SearchLivePersonResultComponent_Conditional_8_Conditional_9_Template, 3, 3, "div", 9)(10, SearchLivePersonResultComponent_Conditional_8_Conditional_10_Template, 3, 0, "div", 4)(11, SearchLivePersonResultComponent_Conditional_8_Conditional_11_Template, 6, 5, "div", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 5, "smartEnrollDemos.searchLivePersonResult.liveSearchResults"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 7, "smartEnrollDemos.searchLivePersonResult.reset"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.liveness ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.matches.length === 0 ? 9 : 10);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.signature || ctx_r1.requestId ? 11 : -1);
  }
}
function SearchLivePersonResultComponent_Conditional_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.searchLivePersonResult.copied"), " ");
  }
}
function SearchLivePersonResultComponent_Conditional_9_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.searchLivePersonResult.copyFailed"), " ");
  }
}
function SearchLivePersonResultComponent_Conditional_9_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.searchLivePersonResult.copy"), " ");
  }
}
function SearchLivePersonResultComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "p", 6);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 7);
    \u0275\u0275listener("click", function SearchLivePersonResultComponent_Conditional_9_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyRaw());
    });
    \u0275\u0275template(6, SearchLivePersonResultComponent_Conditional_9_Conditional_6_Template, 2, 3)(7, SearchLivePersonResultComponent_Conditional_9_Conditional_7_Template, 2, 3)(8, SearchLivePersonResultComponent_Conditional_9_Conditional_8_Template, 2, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "pre", 26);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "json");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 3, "smartEnrollDemos.searchLivePersonResult.rawResponse"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.copyState === "copied" ? 6 : ctx_r1.copyState === "error" ? 7 : 8);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 5, ctx_r1.result));
  }
}
var SearchLivePersonResultComponent = class _SearchLivePersonResultComponent {
  constructor() {
    this.result = null;
    this.reset = new EventEmitter();
    this.activeTab = "matches";
    this.copyState = "idle";
    this.matches = [];
    this.liveness = null;
    this.signature = null;
    this.requestId = "";
    this._transloco = inject(TranslocoService);
    this._cdr = inject(ChangeDetectorRef);
  }
  ngOnChanges() {
    this.parseResult();
  }
  setTab(tab) {
    this.activeTab = tab;
    this._cdr.markForCheck();
  }
  copyRaw() {
    return __async(this, null, function* () {
      if (!this.result)
        return;
      try {
        yield navigator.clipboard.writeText(JSON.stringify(this.result, null, 2));
        this.copyState = "copied";
      } catch {
        this.copyState = "error";
      }
      this._cdr.markForCheck();
      window.setTimeout(() => {
        this.copyState = "idle";
        this._cdr.markForCheck();
      }, 1800);
    });
  }
  formatGender(gender) {
    if (gender === "M")
      return this._transloco.translate("smartEnrollDemos.common.male");
    if (gender === "F")
      return this._transloco.translate("smartEnrollDemos.common.female");
    return gender;
  }
  formatScoreValue(score) {
    return formatScore(score, this._transloco.translate("smartEnrollDemos.common.scoreNA"));
  }
  livenessScoreDisplay() {
    const score = this.livenessResult()?.["liveness_score"];
    return this.formatScoreValue(typeof score === "number" ? score : null);
  }
  formatDateValue(value) {
    return formatDate(value);
  }
  formatDobValue(value) {
    return formatDob(value);
  }
  parseThumbnails(raw) {
    return parseThumbnails(Array.isArray(raw) ? raw : []);
  }
  parseCollections(raw) {
    return parseCollectionEntries(Array.isArray(raw) ? raw : []);
  }
  livenessResult() {
    if (!this.liveness)
      return null;
    const r = this.liveness["result"];
    return isPlainObject(r) ? r : null;
  }
  parseResult() {
    const data = isPlainObject(this.result?.["data"]) ? this.result["data"] : null;
    const rawMatches = Array.isArray(data?.["search"]) ? data["search"] : [];
    this.matches = rawMatches.filter(isPlainObject);
    this.liveness = isPlainObject(data?.["liveness"]) ? data["liveness"] : null;
    const sig = this.result?.["signature"];
    this.signature = isPlainObject(sig) ? {
      dateTime: typeof sig["dateTime"] === "string" ? sig["dateTime"] : "",
      message: typeof sig["message"] === "string" ? sig["message"] : ""
    } : null;
    this.requestId = typeof this.result?.["id"] === "string" ? this.result["id"] : "";
  }
  static {
    this.\u0275fac = function SearchLivePersonResultComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SearchLivePersonResultComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SearchLivePersonResultComponent, selectors: [["app-search-live-person-result"]], inputs: { result: "result" }, outputs: { reset: "reset" }, features: [\u0275\u0275NgOnChangesFeature], decls: 10, vars: 15, consts: [[1, "rounded-2xl", "bg-surface-container-low", "border", "border-primary/20", "p-6", "space-y-4"], [1, "inline-flex", "rounded-xl", "p-1", "bg-slate-100/80", "dark:bg-slate-900/80", "border", "border-slate-200/60", "dark:border-slate-800/60", "gap-1.5"], ["type", "button", 1, "px-3", "py-1.5", "text-xs", "font-semibold", "rounded-lg", "transition-all", "duration-150", 3, "click", "ngClass"], [1, "space-y-4"], [1, "space-y-3"], [1, "flex", "items-center", "justify-between"], [1, "font-bold", "text-on-surface"], ["type", "button", 1, "text-xs", "text-primary", "underline", 3, "click"], [1, "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-high/40", "p-4"], [1, "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-high/40", "p-4", "text-sm", "text-on-surface-variant"], [1, "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-high/30", "p-4", "text-sm", "space-y-1"], [1, "font-semibold", "text-on-surface", "mb-2"], [1, "space-y-1.5", "text-sm"], [1, "grid", "grid-cols-1", "sm:grid-cols-[minmax(0,10rem)_1fr]", "gap-x-3", "gap-y-1"], [1, "text-on-surface-variant", "font-medium"], [1, "text-on-surface"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-start", "sm:justify-between", "gap-3"], [1, "flex", "items-start", "gap-3"], ["imageClass", "w-16 h-16 rounded-lg object-cover border border-outline-variant/25", 3, "src", "alt", "width", "height"], [1, "text-sm", "text-on-surface-variant"], [1, "font-mono", "text-xs", "text-on-surface-variant", "break-all"], [1, "rounded-lg", "bg-primary/10", "border", "border-primary/25", "px-3", "py-2"], [1, "text-[0.65rem]", "uppercase", "tracking-wide", "text-primary/80"], [1, "font-bold", "text-primary"], [1, "font-semibold", "text-on-surface"], [1, "text-on-surface-variant"], [1, "text-[0.65rem]", "font-mono", "bg-surface-container-high/80", "rounded-lg", "p-3", "overflow-x-auto", "text-on-surface", "whitespace-pre-wrap"]], template: function SearchLivePersonResultComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
        \u0275\u0275listener("click", function SearchLivePersonResultComponent_Template_button_click_2_listener() {
          return ctx.setTab("matches");
        });
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "button", 2);
        \u0275\u0275listener("click", function SearchLivePersonResultComponent_Template_button_click_5_listener() {
          return ctx.setTab("raw");
        });
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, SearchLivePersonResultComponent_Conditional_8_Template, 12, 9, "div", 3)(9, SearchLivePersonResultComponent_Conditional_9_Template, 12, 7, "div", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(9, _c0, ctx.activeTab === "matches", ctx.activeTab !== "matches"));
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "smartEnrollDemos.searchLivePersonResult.tabMatches"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(12, _c0, ctx.activeTab === "raw", ctx.activeTab !== "raw"));
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "smartEnrollDemos.searchLivePersonResult.tabRaw"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.activeTab === "matches" ? 8 : 9);
      }
    }, dependencies: [CommonModule, NgClass, JsonPipe, TranslocoModule, TranslocoPipe, DemoRasterImageComponent], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchLivePersonResultComponent, [{
    type: Component,
    args: [{ selector: "app-search-live-person-result", standalone: true, imports: [CommonModule, TranslocoModule, DemoRasterImageComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="rounded-2xl bg-surface-container-low border border-primary/20 p-6 space-y-4">
    <div class="inline-flex rounded-xl p-1 bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800/60 gap-1.5">
        <button
            type="button"
            (click)="setTab('matches')"
            class="px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150"
            [ngClass]="{
                'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-sm border border-slate-200/20': activeTab === 'matches',
                'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 bg-transparent': activeTab !== 'matches'
            }"
        >
            {{ 'smartEnrollDemos.searchLivePersonResult.tabMatches' | transloco }}
        </button>
        <button
            type="button"
            (click)="setTab('raw')"
            class="px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150"
            [ngClass]="{
                'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-sm border border-slate-200/20': activeTab === 'raw',
                'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 bg-transparent': activeTab !== 'raw'
            }"
        >
            {{ 'smartEnrollDemos.searchLivePersonResult.tabRaw' | transloco }}
        </button>
    </div>

    @if (activeTab === 'matches') {
        <div class="space-y-4">
            <div class="flex items-center justify-between">
                <p class="font-bold text-on-surface">{{ 'smartEnrollDemos.searchLivePersonResult.liveSearchResults' | transloco }}</p>
                <button type="button" (click)="reset.emit()" class="text-xs text-primary underline">{{ 'smartEnrollDemos.searchLivePersonResult.reset' | transloco }}</button>
            </div>

            @if (liveness) {
                <div class="rounded-xl border border-outline-variant/20 bg-surface-container-high/40 p-4">
                    <p class="font-semibold text-on-surface mb-2">{{ 'smartEnrollDemos.searchLivePersonResult.livenessCheck' | transloco }}</p>
                    <dl class="space-y-1.5 text-sm">
                        @if (livenessResult()?.['passed'] !== null && livenessResult()?.['passed'] !== undefined) {
                            <div class="grid grid-cols-1 sm:grid-cols-[minmax(0,10rem)_1fr] gap-x-3 gap-y-1">
                                <dt class="text-on-surface-variant font-medium">{{ 'smartEnrollDemos.searchLivePersonResult.status' | transloco }}</dt>
                                <dd [class.text-emerald-400]="livenessResult()?.['passed']" [class.text-error]="!livenessResult()?.['passed']">
                                    {{ (livenessResult()?.['passed'] ? 'smartEnrollDemos.searchLivePersonResult.passed' : 'smartEnrollDemos.searchLivePersonResult.failed') | transloco }}
                                </dd>
                            </div>
                        }
                        @if (typeof livenessResult()?.['liveness_score'] === 'number') {
                            <div class="grid grid-cols-1 sm:grid-cols-[minmax(0,10rem)_1fr] gap-x-3 gap-y-1">
                                <dt class="text-on-surface-variant font-medium">{{ 'smartEnrollDemos.searchLivePersonResult.livenessScore' | transloco }}</dt>
                                <dd class="text-on-surface">{{ livenessScoreDisplay() }}</dd>
                            </div>
                        }
                    </dl>
                </div>
            }

            @if (matches.length === 0) {
                <div class="rounded-xl border border-outline-variant/20 bg-surface-container-high/40 p-4 text-sm text-on-surface-variant">
                    {{ 'smartEnrollDemos.searchLivePersonResult.noMatchesThreshold' | transloco }}
                </div>
            } @else {
                <div class="space-y-3">
                    @for (match of matches; track $index; let i = $index) {
                        <div class="rounded-xl border border-outline-variant/20 bg-surface-container-high/40 p-4">
                            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                                <div class="flex items-start gap-3">
                                    @if (parseThumbnails(match['thumbnails'])[0]) {
                                        <app-demo-raster-image [src]="parseThumbnails(match['thumbnails'])[0].src" [alt]="match['name'] + ''" [width]="64" [height]="64" imageClass="w-16 h-16 rounded-lg object-cover border border-outline-variant/25" />
                                    }
                                    <div>
                                        <p class="text-sm text-on-surface-variant">{{ 'smartEnrollDemos.searchLivePersonResult.matchNumber' | transloco: { n: i + 1 } }}</p>
                                        <p class="font-bold text-on-surface">{{ match['name'] || ('smartEnrollDemos.common.unknownPerson' | transloco) }}</p>
                                        @if (match['id']) { <p class="font-mono text-xs text-on-surface-variant break-all">{{ match['id'] }}</p> }
                                    </div>
                                </div>
                                <div class="rounded-lg bg-primary/10 border border-primary/25 px-3 py-2">
                                    <p class="text-[0.65rem] uppercase tracking-wide text-primary/80">{{ 'smartEnrollDemos.searchLivePersonResult.similarity' | transloco }}</p>
                                    <p class="font-bold text-primary">{{ formatScoreValue(typeof match['score'] === 'number' ? match['score'] : null) }}</p>
                                </div>
                            </div>
                        </div>
                    }
                </div>
            }

            @if (signature || requestId) {
                <div class="rounded-xl border border-outline-variant/20 bg-surface-container-high/30 p-4 text-sm space-y-1">
                    <p class="font-semibold text-on-surface">{{ 'smartEnrollDemos.searchLivePersonResult.responseSignature' | transloco }}</p>
                    @if (signature?.message) { <p class="text-on-surface-variant">{{ signature!.message }}</p> }
                    @if (requestId) { <p class="font-mono text-xs text-on-surface-variant break-all">{{ 'smartEnrollDemos.searchLivePersonResult.requestIdPrefix' | transloco }} {{ requestId }}</p> }
                </div>
            }
        </div>
    } @else {
        <div class="space-y-3">
            <div class="flex items-center justify-between">
                <p class="font-bold text-on-surface">{{ 'smartEnrollDemos.searchLivePersonResult.rawResponse' | transloco }}</p>
                <button type="button" (click)="copyRaw()" class="text-xs text-primary underline">
                    @if (copyState === 'copied') { {{ 'smartEnrollDemos.searchLivePersonResult.copied' | transloco }} }
                    @else if (copyState === 'error') { {{ 'smartEnrollDemos.searchLivePersonResult.copyFailed' | transloco }} }
                    @else { {{ 'smartEnrollDemos.searchLivePersonResult.copy' | transloco }} }
                </button>
            </div>
            <pre class="text-[0.65rem] font-mono bg-surface-container-high/80 rounded-lg p-3 overflow-x-auto text-on-surface whitespace-pre-wrap">{{ result | json }}</pre>
        </div>
    }
</div>
` }]
  }], null, { result: [{
    type: Input,
    args: [{ required: true }]
  }], reset: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SearchLivePersonResultComponent, { className: "SearchLivePersonResultComponent", filePath: "src/app/modules/smart-enroll/demos/shared/search-live-person-result.component.ts", lineNumber: 32 });
})();

// src/app/modules/smart-enroll/demos/pages/search-live-person/search-live-person-demo.component.ts
var _c02 = (a0) => ({ score: a0 });
function SearchLivePersonDemoComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "h2", 6);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 7);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "smartEnrollDemos.searchLivePerson.heroTitleInitial"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "smartEnrollDemos.searchLivePerson.heroSubtitleInitial"), " ");
  }
}
function SearchLivePersonDemoComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-demo-stage-hero", 1);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("eyebrow", \u0275\u0275pipeBind1(1, 3, "smartEnrollDemos.demoStage.search"))("title", \u0275\u0275pipeBind1(2, 5, ctx_r0.result ? "smartEnrollDemos.searchLivePerson.heroTitleComplete" : "smartEnrollDemos.searchLivePerson.heroTitleInitial"))("subtitle", \u0275\u0275pipeBind1(3, 7, ctx_r0.result ? "smartEnrollDemos.searchLivePerson.heroSubtitleComplete" : "smartEnrollDemos.searchLivePerson.heroSubtitleInitial"));
  }
}
function SearchLivePersonDemoComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 2);
  }
}
function SearchLivePersonDemoComponent_Conditional_4_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function SearchLivePersonDemoComponent_Conditional_4_Conditional_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.handleSearch());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r0.loading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, ctx_r0.loading ? "smartEnrollDemos.searchLivePerson.searching" : "smartEnrollDemos.searchLivePerson.searchLive"), " ");
  }
}
function SearchLivePersonDemoComponent_Conditional_4_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "span", 23);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.error, " ");
  }
}
function SearchLivePersonDemoComponent_Conditional_4_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "app-demo-sandbox-result-banner");
    \u0275\u0275elementStart(1, "app-search-live-person-result", 24);
    \u0275\u0275listener("reset", function SearchLivePersonDemoComponent_Conditional_4_Conditional_32_Template_app_search_live_person_result_reset_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.reset());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("result", ctx_r0.result);
  }
}
function SearchLivePersonDemoComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 8)(2, "div", 9)(3, "app-demo-stage-card", 10);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "div", 11)(7, "app-demo-score-slider", 12);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275twoWayListener("valueChange", function SearchLivePersonDemoComponent_Conditional_4_Template_app_demo_score_slider_valueChange_7_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.livenessMinScore, $event) || (ctx_r0.livenessMinScore = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 13)(10, "app-demo-score-slider", 14);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275twoWayListener("valueChange", function SearchLivePersonDemoComponent_Conditional_4_Template_app_demo_score_slider_valueChange_10_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.minScore, $event) || (ctx_r0.minScore = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 13)(13, "app-demo-search-mode-toggle", 15);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275twoWayListener("modeChange", function SearchLivePersonDemoComponent_Conditional_4_Template_app_demo_search_mode_toggle_modeChange_13_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.searchMode, $event) || (ctx_r0.searchMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 13)(16, "label", 16);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 17);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275twoWayListener("ngModelChange", function SearchLivePersonDemoComponent_Conditional_4_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.collectionId, $event) || (ctx_r0.collectionId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(21, SearchLivePersonDemoComponent_Conditional_4_Conditional_21_Template, 3, 4, "button", 18)(22, SearchLivePersonDemoComponent_Conditional_4_Conditional_22_Template, 4, 1, "div", 19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 20)(24, "app-demo-capture-panel", 21);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275pipe(30, "transloco");
    \u0275\u0275pipe(31, "transloco");
    \u0275\u0275twoWayListener("captureModeChange", function SearchLivePersonDemoComponent_Conditional_4_Template_app_demo_capture_panel_captureModeChange_24_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.captureMode, $event) || (ctx_r0.captureMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("filePicked", function SearchLivePersonDemoComponent_Conditional_4_Template_app_demo_capture_panel_filePicked_24_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFilePicked($event));
    })("captured", function SearchLivePersonDemoComponent_Conditional_4_Template_app_demo_capture_panel_captured_24_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onCapture($event));
    })("captureError", function SearchLivePersonDemoComponent_Conditional_4_Template_app_demo_capture_panel_captureError_24_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.error = $event);
    })("cleared", function SearchLivePersonDemoComponent_Conditional_4_Template_app_demo_capture_panel_cleared_24_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearPhoto());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(32, SearchLivePersonDemoComponent_Conditional_4_Conditional_32_Template, 2, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("title", \u0275\u0275pipeBind1(4, 33, "smartEnrollDemos.demoStage.settingsTitle"))("help", \u0275\u0275pipeBind1(5, 35, "smartEnrollDemos.demoStage.settingsHelp"));
    \u0275\u0275advance(4);
    \u0275\u0275property("label", \u0275\u0275pipeBind2(8, 37, "smartEnrollDemos.searchLivePerson.livenessMinLabel", \u0275\u0275pureFunction1(63, _c02, ctx_r0.livenessMinScore.toFixed(2))))("min", 0.52)("max", 1)("step", 0.01);
    \u0275\u0275twoWayProperty("value", ctx_r0.livenessMinScore);
    \u0275\u0275property("presets", ctx_r0.livenessPresets);
    \u0275\u0275advance(3);
    \u0275\u0275property("label", \u0275\u0275pipeBind2(11, 40, "smartEnrollDemos.searchLivePerson.minScoreLabel", \u0275\u0275pureFunction1(65, _c02, ctx_r0.minScore.toFixed(2))))("min", 0.5)("max", 0.75)("step", 0.01);
    \u0275\u0275twoWayProperty("value", ctx_r0.minScore);
    \u0275\u0275property("presets", ctx_r0.searchPresets);
    \u0275\u0275advance(3);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(14, 43, "smartEnrollDemos.searchLivePerson.searchModeLabel"));
    \u0275\u0275twoWayProperty("mode", ctx_r0.searchMode);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 45, "smartEnrollDemos.searchLivePerson.collectionIdLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.collectionId);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(20, 47, "smartEnrollDemos.searchLivePerson.optionalPlaceholder"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.image ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.error ? 22 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("title", \u0275\u0275pipeBind1(25, 49, "smartEnrollDemos.personForm.faceTitle"))("subtitle", \u0275\u0275pipeBind1(26, 51, "smartEnrollDemos.searchLivePerson.chooseOneDescription"))("uploadTitle", \u0275\u0275pipeBind1(27, 53, "smartEnrollDemos.searchLivePerson.uploadPrimary"))("uploadHint", \u0275\u0275pipeBind1(28, 55, "smartEnrollDemos.faceComparison.dropzoneHint"))("uploadButtonLabel", \u0275\u0275pipeBind1(29, 57, "smartEnrollDemos.searchLivePerson.uploadSecondary"))("cameraFooterText", \u0275\u0275pipeBind1(30, 59, "smartEnrollDemos.searchLivePerson.cameraSubtitle"))("previewUrl", ctx_r0.preview)("previewAlt", \u0275\u0275pipeBind1(31, 61, "smartEnrollDemos.searchLivePerson.previewAlt"))("highlighted", ctx_r0.previewHighlighted)("disabled", ctx_r0.loading);
    \u0275\u0275twoWayProperty("captureMode", ctx_r0.captureMode);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r0.result ? 32 : -1);
  }
}
function SearchLivePersonDemoComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 4)(1, "summary", 25)(2, "span", 26)(3, "span", 27);
    \u0275\u0275text(4, "menu_book");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 28);
    \u0275\u0275text(8, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 29)(10, "p");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementStart(13, "a", 30);
    \u0275\u0275text(14, "docs.verifik.co/biometrics/search-live-face");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 31);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "smartEnrollDemos.searchLivePerson.apiRefSummary"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 6, "smartEnrollDemos.common.officialDocsLead"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 8, "smartEnrollDemos.searchLivePerson.apiRefLinkSuffix"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 10, "smartEnrollDemos.searchLivePerson.apiRefBody"));
  }
}
var DOCS_BASE = "https://docs.verifik.co";
var RELATED_DOC_HREFS = [
  `${DOCS_BASE}/resources/the-person-object`,
  `${DOCS_BASE}/resources/list-all-persons`,
  `${DOCS_BASE}/resources/retrieve-a-person`,
  `${DOCS_BASE}/resources/persons/update-a-person`,
  `${DOCS_BASE}/resources/persons/delete-a-person`,
  `${DOCS_BASE}/biometrics/search-live-face`
];
var RELATED_DOC_BADGE_MUTED = [true, false, false, false, false, false];
var SearchLivePersonDemoComponent = class _SearchLivePersonDemoComponent {
  constructor() {
    this.livenessPresets = LIVENESS_SCORE_PRESETS;
    this.searchPresets = FACE_SEARCH_SCORE_PRESETS;
    this._api = inject(BiometricsDemoApiService);
    this._transloco = inject(TranslocoService);
    this._cdr = inject(ChangeDetectorRef);
    this._previewHighlightTimeout = null;
    this.authChecked = false;
    this.captureMode = "upload";
    this.image = null;
    this.preview = null;
    this.previewHighlighted = false;
    this.livenessMinScore = DEFAULT_LIVENESS_MIN_SCORE;
    this.minScore = DEFAULT_FACE_SEARCH_MIN_SCORE;
    this.searchMode = "FAST";
    this.collectionId = "";
    this.loading = false;
    this.result = null;
    this.error = null;
    this.relatedDocs = [];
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
    if (this._previewHighlightTimeout)
      clearTimeout(this._previewHighlightTimeout);
  }
  get showApiReference() {
    return this.result === null;
  }
  pulsePreview() {
    if (this._previewHighlightTimeout)
      clearTimeout(this._previewHighlightTimeout);
    this.previewHighlighted = true;
    this._previewHighlightTimeout = setTimeout(() => {
      this.previewHighlighted = false;
      this._previewHighlightTimeout = null;
      this._cdr.markForCheck();
    }, 2200);
    this._cdr.markForCheck();
  }
  onCapture(event) {
    this.preview = event.dataUrl;
    this.image = event.base64;
    this.pulsePreview();
  }
  onFilePicked(file) {
    return __async(this, null, function* () {
      if (this.preview?.startsWith("blob:"))
        URL.revokeObjectURL(this.preview);
      this.image = yield fileToBase64(file);
      this.preview = URL.createObjectURL(file);
      this.pulsePreview();
      this._cdr.markForCheck();
    });
  }
  clearPhoto() {
    if (this.preview?.startsWith("blob:"))
      URL.revokeObjectURL(this.preview);
    this.image = null;
    this.preview = null;
    this.previewHighlighted = false;
    this._cdr.markForCheck();
  }
  handleSearch() {
    if (!this._api.ensureAuthenticated() || !this.image)
      return;
    this.loading = true;
    this.error = null;
    this.result = null;
    this._cdr.markForCheck();
    this._api.searchLivePerson({
      image: this.image,
      os: getDemoOs(),
      liveness_min_score: this.livenessMinScore,
      min_score: this.minScore,
      search_mode: this.searchMode,
      collection_id: this.collectionId || void 0
    }).subscribe({
      next: (data) => {
        this.result = data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.error = err.error ?? err.message ?? "Request failed";
        this.loading = false;
        this._cdr.markForCheck();
      }
    });
  }
  reset() {
    if (this._previewHighlightTimeout) {
      clearTimeout(this._previewHighlightTimeout);
      this._previewHighlightTimeout = null;
    }
    this.image = null;
    this.preview = null;
    this.result = null;
    this.error = null;
    this.previewHighlighted = false;
    this._cdr.markForCheck();
  }
  buildRelatedDocs() {
    return RELATED_DOC_HREFS.map((href, i) => ({
      href,
      title: this._transloco.translate(`smartEnrollDemos.searchLivePerson.relatedDocs.${i}.title`),
      description: this._transloco.translate(`smartEnrollDemos.searchLivePerson.relatedDocs.${i}.description`),
      badge: this._transloco.translate(`smartEnrollDemos.searchLivePerson.relatedDocs.${i}.badge`),
      badgeMuted: RELATED_DOC_BADGE_MUTED[i]
    }));
  }
  static {
    this.\u0275fac = function SearchLivePersonDemoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SearchLivePersonDemoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SearchLivePersonDemoComponent, selectors: [["app-search-live-person-demo"]], decls: 7, vars: 4, consts: [[1, "mb-8"], [3, "eyebrow", "title", "subtitle"], [1, "h-60", "rounded-2xl", "bg-stone-200/70", "animate-pulse", "dark:bg-gray-800"], [1, "space-y-6"], [1, "mt-10", "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-low/50", "text-left", "max-w-3xl", "mx-auto", "w-full", "px-4", "py-3", "group"], [3, "items"], [1, "mb-2", "text-3xl", "font-black", "tracking-tight", "text-on-surface"], [1, "text-on-surface-variant"], [1, "grid", "grid-cols-1", "items-start", "gap-6", "lg:grid-cols-12"], [1, "lg:col-span-5"], ["number", "01", 3, "title", "help"], [1, "space-y-5"], ["inputId", "slp-liveness-min", "name", "livenessMinScore", 3, "valueChange", "label", "min", "max", "step", "value", "presets"], [1, "border-t", "border-stone-100", "pt-5", "dark:border-gray-800"], ["inputId", "slp-min-score", "name", "minScore", 3, "valueChange", "label", "min", "max", "step", "value", "presets"], ["labelId", "slp-search-mode-label", 3, "modeChange", "label", "mode"], ["for", "slp-collection-id", 1, "mb-2", "block", "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-200"], ["id", "slp-collection-id", "type", "text", "name", "collectionId", 1, "demo-input", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", 1, "demo-btn-primary", 3, "disabled"], ["role", "alert", 1, "flex", "items-center", "gap-2", "rounded-xl", "border", "border-red-200", "bg-red-50", "px-4", "py-3", "text-sm", "text-red-700", "dark:border-red-900/60", "dark:bg-red-950/40", "dark:text-red-300"], [1, "lg:col-span-7"], ["fileInputId", "search-live-person-upload-file", "stepBadge", "02", 3, "captureModeChange", "filePicked", "captured", "captureError", "cleared", "title", "subtitle", "uploadTitle", "uploadHint", "uploadButtonLabel", "cameraFooterText", "previewUrl", "previewAlt", "highlighted", "disabled", "captureMode"], ["type", "button", 1, "demo-btn-primary", 3, "click", "disabled"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-sm"], [3, "reset", "result"], [1, "cursor-pointer", "list-none", "font-bold", "text-sm", "text-primary", "flex", "items-center", "justify-between", "gap-2"], [1, "flex", "items-center", "gap-2"], [1, "material-symbols-outlined", "text-lg"], [1, "material-symbols-outlined", "text-on-surface-variant/70", "group-open:rotate-180", "transition-transform"], [1, "mt-4", "space-y-4", "text-sm", "text-on-surface-variant", "border-t", "border-outline-variant/15", "pt-4"], ["href", "https://docs.verifik.co/biometrics/search-live-face", "target", "_blank", "rel", "noopener noreferrer", 1, "text-primary", "underline", "underline-offset-2"], [1, "text-xs", "leading-relaxed"]], template: function SearchLivePersonDemoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-demo-page-shell");
        \u0275\u0275template(1, SearchLivePersonDemoComponent_Conditional_1_Template, 7, 6, "div", 0)(2, SearchLivePersonDemoComponent_Conditional_2_Template, 4, 9, "app-demo-stage-hero", 1)(3, SearchLivePersonDemoComponent_Conditional_3_Template, 1, 0, "div", 2)(4, SearchLivePersonDemoComponent_Conditional_4_Template, 33, 67, "div", 3)(5, SearchLivePersonDemoComponent_Conditional_5_Template, 20, 12, "details", 4);
        \u0275\u0275element(6, "app-demo-related-docs-section", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.authChecked ? 1 : 2);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.authChecked ? 3 : 4);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.showApiReference ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.relatedDocs);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      TranslocoModule,
      TranslocoPipe,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoStageCardComponent,
      DemoCapturePanelComponent,
      DemoScoreSliderComponent,
      DemoSearchModeToggleComponent,
      DemoRelatedDocsSectionComponent,
      SearchLivePersonResultComponent,
      DemoSandboxResultBannerComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n.smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .material-symbols-outlined[_ngcontent-%COMP%] {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scan-line[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: _ngcontent-%COMP%_demoScanAnim 3s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .blueprint-grid[_ngcontent-%COMP%] {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-cta[_ngcontent-%COMP%] {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-primary[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ring-frost[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ambient[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-frost[_ngcontent-%COMP%] {\n  border-color: var(--frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanning-ring[_ngcontent-%COMP%] {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-low[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-high[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-lowest[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-error-container\\/20[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface-variant[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-primary-container[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-primary[_ngcontent-%COMP%] {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-error[_ngcontent-%COMP%] {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/30[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/15[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/10[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .placeholder-on-surface-variant\\/50[_ngcontent-%COMP%]::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:bg-surface-container[_ngcontent-%COMP%]:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .focus\\:border-primary\\/60[_ngcontent-%COMP%]:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:border-primary\\/40[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .ring-primary-20[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-10[_ngcontent-%COMP%] {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-liveness[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle--on[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--decrypt[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-callout[_ngcontent-%COMP%] {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-tolerance[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%], \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%] {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.dark[_ngcontent-%COMP%]   .human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchLivePersonDemoComponent, [{
    type: Component,
    args: [{ selector: "app-search-live-person-demo", standalone: true, imports: [
      CommonModule,
      FormsModule,
      TranslocoModule,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoStageCardComponent,
      DemoCapturePanelComponent,
      DemoScoreSliderComponent,
      DemoSearchModeToggleComponent,
      DemoRelatedDocsSectionComponent,
      SearchLivePersonResultComponent,
      DemoSandboxResultBannerComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<app-demo-page-shell>
    @if (!authChecked) {
        <div class="mb-8">
            <h2 class="mb-2 text-3xl font-black tracking-tight text-on-surface">
                {{ 'smartEnrollDemos.searchLivePerson.heroTitleInitial' | transloco }}
            </h2>
            <p class="text-on-surface-variant">
                {{ 'smartEnrollDemos.searchLivePerson.heroSubtitleInitial' | transloco }}
            </p>
        </div>
    } @else {
        <app-demo-stage-hero
            [eyebrow]="'smartEnrollDemos.demoStage.search' | transloco"
            [title]="(result ? 'smartEnrollDemos.searchLivePerson.heroTitleComplete' : 'smartEnrollDemos.searchLivePerson.heroTitleInitial') | transloco"
            [subtitle]="(result ? 'smartEnrollDemos.searchLivePerson.heroSubtitleComplete' : 'smartEnrollDemos.searchLivePerson.heroSubtitleInitial') | transloco"
        />
    }

    @if (!authChecked) {
        <div class="h-60 rounded-2xl bg-stone-200/70 animate-pulse dark:bg-gray-800"></div>
    } @else {
        <div class="space-y-6">
            <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                <div class="lg:col-span-5">
                    <app-demo-stage-card
                        number="01"
                        [title]="'smartEnrollDemos.demoStage.settingsTitle' | transloco"
                        [help]="'smartEnrollDemos.demoStage.settingsHelp' | transloco"
                    >
                        <div class="space-y-5">
                            <app-demo-score-slider
                                inputId="slp-liveness-min"
                                name="livenessMinScore"
                                [label]="'smartEnrollDemos.searchLivePerson.livenessMinLabel' | transloco: { score: livenessMinScore.toFixed(2) }"
                                [min]="0.52"
                                [max]="1"
                                [step]="0.01"
                                [(value)]="livenessMinScore"
                                [presets]="livenessPresets"
                            />

                            <div class="border-t border-stone-100 pt-5 dark:border-gray-800">
                                <app-demo-score-slider
                                    inputId="slp-min-score"
                                    name="minScore"
                                    [label]="'smartEnrollDemos.searchLivePerson.minScoreLabel' | transloco: { score: minScore.toFixed(2) }"
                                    [min]="0.5"
                                    [max]="0.75"
                                    [step]="0.01"
                                    [(value)]="minScore"
                                    [presets]="searchPresets"
                                />
                            </div>

                            <div class="border-t border-stone-100 pt-5 dark:border-gray-800">
                                <app-demo-search-mode-toggle
                                    labelId="slp-search-mode-label"
                                    [label]="'smartEnrollDemos.searchLivePerson.searchModeLabel' | transloco"
                                    [(mode)]="searchMode"
                                />
                            </div>

                            <div class="border-t border-stone-100 pt-5 dark:border-gray-800">
                                <label class="mb-2 block text-xs font-semibold text-stone-800 dark:text-stone-200" for="slp-collection-id">
                                    {{ 'smartEnrollDemos.searchLivePerson.collectionIdLabel' | transloco }}
                                </label>
                                <input
                                    id="slp-collection-id"
                                    type="text"
                                    [(ngModel)]="collectionId"
                                    name="collectionId"
                                    [placeholder]="'smartEnrollDemos.searchLivePerson.optionalPlaceholder' | transloco"
                                    class="demo-input"
                                />
                            </div>

                            @if (image) {
                                <button type="button" (click)="handleSearch()" [disabled]="loading" class="demo-btn-primary">
                                    {{ (loading ? 'smartEnrollDemos.searchLivePerson.searching' : 'smartEnrollDemos.searchLivePerson.searchLive') | transloco }}
                                </button>
                            }

                            @if (error) {
                                <div role="alert" class="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                                    <span class="material-symbols-outlined text-sm" aria-hidden="true">error_outline</span>
                                    {{ error }}
                                </div>
                            }
                        </div>
                    </app-demo-stage-card>
                </div>

                <div class="lg:col-span-7">
                    <app-demo-capture-panel
                        fileInputId="search-live-person-upload-file"
                        stepBadge="02"
                        [title]="'smartEnrollDemos.personForm.faceTitle' | transloco"
                        [subtitle]="'smartEnrollDemos.searchLivePerson.chooseOneDescription' | transloco"
                        [uploadTitle]="'smartEnrollDemos.searchLivePerson.uploadPrimary' | transloco"
                        [uploadHint]="'smartEnrollDemos.faceComparison.dropzoneHint' | transloco"
                        [uploadButtonLabel]="'smartEnrollDemos.searchLivePerson.uploadSecondary' | transloco"
                        [cameraFooterText]="'smartEnrollDemos.searchLivePerson.cameraSubtitle' | transloco"
                        [previewUrl]="preview"
                        [previewAlt]="'smartEnrollDemos.searchLivePerson.previewAlt' | transloco"
                        [highlighted]="previewHighlighted"
                        [disabled]="loading"
                        [(captureMode)]="captureMode"
                        (filePicked)="onFilePicked($event)"
                        (captured)="onCapture($event)"
                        (captureError)="error = $event"
                        (cleared)="clearPhoto()"
                    />
                </div>
            </div>

            @if (result) {
                <app-demo-sandbox-result-banner />
                <app-search-live-person-result [result]="result" (reset)="reset()" />
            }
        </div>
    }

    @if (showApiReference) {
        <details class="mt-10 rounded-xl border border-outline-variant/20 bg-surface-container-low/50 text-left max-w-3xl mx-auto w-full px-4 py-3 group">
            <summary class="cursor-pointer list-none font-bold text-sm text-primary flex items-center justify-between gap-2">
                <span class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-lg">menu_book</span>
                    {{ 'smartEnrollDemos.searchLivePerson.apiRefSummary' | transloco }}
                </span>
                <span class="material-symbols-outlined text-on-surface-variant/70 group-open:rotate-180 transition-transform">expand_more</span>
            </summary>
            <div class="mt-4 space-y-4 text-sm text-on-surface-variant border-t border-outline-variant/15 pt-4">
                <p>
                    {{ 'smartEnrollDemos.common.officialDocsLead' | transloco }}
                    <a href="https://docs.verifik.co/biometrics/search-live-face" target="_blank" rel="noopener noreferrer" class="text-primary underline underline-offset-2">docs.verifik.co/biometrics/search-live-face</a>
                    {{ 'smartEnrollDemos.searchLivePerson.apiRefLinkSuffix' | transloco }}
                </p>
                <p class="text-xs leading-relaxed">{{ 'smartEnrollDemos.searchLivePerson.apiRefBody' | transloco }}</p>
            </div>
        </details>
    }

    <app-demo-related-docs-section [items]="relatedDocs" />
</app-demo-page-shell>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-enroll/demos/styles/_demos-theme.scss */\n.smart-enroll-demos {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos .material-symbols-outlined {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos .glass-panel-dark {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos .scan-line {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: demoScanAnim 3s linear infinite;\n}\n@keyframes demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos .scanner-corner-tl,\n.smart-enroll-demos .scanner-corner-tr,\n.smart-enroll-demos .scanner-corner-bl,\n.smart-enroll-demos .scanner-corner-br {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos .scanner-corner-tl {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-tr {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-bl {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-br {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .blueprint-grid {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos .bg-primary-cta {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos .demo-btn-primary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos .demo-btn-primary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-primary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-primary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .demo-btn-secondary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos .demo-btn-secondary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-secondary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-secondary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .shadow-primary {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos .shadow-ring-frost {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos .shadow-ambient {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos .border-frost {\n  border-color: var(--frost);\n}\n.smart-enroll-demos .scanning-ring {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos .bg-surface {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos .bg-surface-container {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .bg-surface-container-low {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .bg-surface-container-high {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .bg-surface-container-lowest {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos .bg-error-container\\/20 {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos .text-on-surface {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos .text-on-surface-variant {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .text-on-primary-container {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos .text-primary {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .text-error {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos .border-outline-variant\\/20 {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos .border-outline-variant\\/30 {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos .border-outline-variant\\/15 {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos .border-outline-variant\\/10 {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos .border-error\\/20 {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos .border-error {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos .placeholder-on-surface-variant\\/50::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos .hover\\:bg-surface-container:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .focus\\:border-primary\\/60:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos .hover\\:border-primary\\/40:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos .ring-primary-20 {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos .bg-primary-10 {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos .selected-liveness {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .human-id-liveness-toggle:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos .human-id-liveness-toggle--on {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon--on {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--decrypt {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track--on {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-callout {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .selected-tolerance {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos .demo-range-input {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos .demo-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos .demo-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos .demo-range-input {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-input {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos .demo-input::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos .demo-input:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark .smart-enroll-demos {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .glass-panel-dark {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark .smart-enroll-demos .demo-btn-primary {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark .smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark .smart-enroll-demos .demo-btn-secondary {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark .smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark .smart-enroll-demos input[type=date] {\n  color-scheme: dark;\n}\n.dark .smart-enroll-demos input[type=date]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark .smart-enroll-demos .demo-range-input {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark .smart-enroll-demos .demo-input {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark .smart-enroll-demos .demo-input::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark .smart-enroll-demos .demo-input:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark .smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub .demo-card,\n.human-authn-demos-hub .demo-card {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub .demo-card:hover,\n.human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark .smart-enroll-demos-hub .demo-card:hover,\n.dark .human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SearchLivePersonDemoComponent, { className: "SearchLivePersonDemoComponent", filePath: "src/app/modules/smart-enroll/demos/pages/search-live-person/search-live-person-demo.component.ts", lineNumber: 66 });
})();
export {
  SearchLivePersonDemoComponent
};
//# sourceMappingURL=chunk-L3BHSPNR.js.map
