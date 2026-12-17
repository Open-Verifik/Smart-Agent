import {
  DemoScoreSliderComponent,
  DemoSearchModeToggleComponent
} from "./chunk-EPJE2SRO.js";
import {
  DemoCapturePanelComponent
} from "./chunk-YZDGVKLN.js";
import "./chunk-KVCSMACB.js";
import {
  CollectionMultiSelectComponent
} from "./chunk-I65HKS2S.js";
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
} from "./chunk-DCHTNWCP.js";
import {
  DemoStageCardComponent
} from "./chunk-5BC7CEPB.js";
import {
  DemoResultActionsComponent
} from "./chunk-KKGG4ZRQ.js";
import {
  BiometricsDemoApiService,
  DEFAULT_FACE_SEARCH_MIN_SCORE,
  DemoPageShellComponent,
  DemoStageHeroComponent,
  FACE_SEARCH_SCORE_PRESETS,
  filesToImagesAndPreviews,
  removeGalleryImageAt
} from "./chunk-MQY5IWDD.js";
import "./chunk-M3P3CPHA.js";
import {
  DemoRelatedDocsSectionComponent
} from "./chunk-YEKBFR3F.js";
import "./chunk-SMRM7GCJ.js";
import {
  FormsModule
} from "./chunk-HJZ4SAGZ.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import {
  Router
} from "./chunk-7WWERYGF.js";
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
} from "./chunk-H6CGBOPK.js";
import {
  __async
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/demos/shared/search-person-result.component.ts
var _c0 = (a0, a1) => ({ "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-sm border border-slate-200/20": a0, "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 bg-transparent": a1 });
var _c1 = (a0) => ({ n: a0 });
var _forTrack0 = ($index, $item) => $item.id;
function SearchPersonResultComponent_Conditional_8_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.searchPersonResult.noMatchesThreshold"), " ");
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-demo-raster-image", 13);
  }
  if (rf & 2) {
    const match_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", match_r3.thumbnails[0].src)("alt", match_r3.name)("width", 64)("height", 64);
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const match_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(match_r3.id);
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "dt", 21);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd", 22);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const match_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartEnrollDemos.searchPersonResult.gender"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatGender(match_r3.gender));
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_17_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "dt", 21);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd", 22);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const match_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartEnrollDemos.searchPersonResult.dateOfBirth"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatDobValue(match_r3.dateOfBirth));
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_17_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "dt", 21);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd", 22);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const match_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartEnrollDemos.searchPersonResult.nationality"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(match_r3.nationality);
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dl", 19);
    \u0275\u0275template(1, SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_17_Conditional_1_Template, 6, 4, "div", 20)(2, SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_17_Conditional_2_Template, 6, 4, "div", 20)(3, SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_17_Conditional_3_Template, 6, 4, "div", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const match_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(match_r3.gender ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(match_r3.dateOfBirth ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(match_r3.nationality ? 3 : -1);
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11)(2, "div", 12);
    \u0275\u0275template(3, SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_3_Template, 1, 4, "app-demo-raster-image", 13);
    \u0275\u0275elementStart(4, "div")(5, "p", 14);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 6);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_10_Template, 2, 1, "p", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 16)(12, "p", 17);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 18);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(17, SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Conditional_17_Template, 4, 3, "dl", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const match_r3 = ctx.$implicit;
    const \u0275$index_34_r4 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(match_r3.thumbnails[0] ? 3 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(7, 7, "smartEnrollDemos.searchPersonResult.matchNumber", \u0275\u0275pureFunction1(12, _c1, \u0275$index_34_r4 + 1)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(match_r3.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(match_r3.id ? 10 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 10, "smartEnrollDemos.searchPersonResult.similarity"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatScoreValue(match_r3.score));
    \u0275\u0275advance();
    \u0275\u0275conditional(match_r3.gender || match_r3.dateOfBirth || match_r3.nationality || match_r3.notes != null ? 17 : -1);
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275repeaterCreate(1, SearchPersonResultComponent_Conditional_8_Conditional_9_For_2_Template, 18, 14, "div", 10, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.matches);
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_10_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.signature.message);
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_10_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "smartEnrollDemos.searchPersonResult.timestampPrefix"), " ", ctx_r1.signature.dateTime, " ");
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_10_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "smartEnrollDemos.searchPersonResult.requestIdPrefix"), " ", ctx_r1.requestId, " ");
  }
}
function SearchPersonResultComponent_Conditional_8_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "p", 23);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SearchPersonResultComponent_Conditional_8_Conditional_10_Conditional_4_Template, 2, 1, "p", 24)(5, SearchPersonResultComponent_Conditional_8_Conditional_10_Conditional_5_Template, 3, 4, "p", 24)(6, SearchPersonResultComponent_Conditional_8_Conditional_10_Conditional_6_Template, 3, 4, "p", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, "smartEnrollDemos.searchPersonResult.responseSignature"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((ctx_r1.signature == null ? null : ctx_r1.signature.message) ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r1.signature == null ? null : ctx_r1.signature.dateTime) ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.requestId ? 6 : -1);
  }
}
function SearchPersonResultComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 5)(2, "p", 6);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 7);
    \u0275\u0275listener("click", function SearchPersonResultComponent_Conditional_8_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reset.emit());
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, SearchPersonResultComponent_Conditional_8_Conditional_8_Template, 3, 3, "div", 8)(9, SearchPersonResultComponent_Conditional_8_Conditional_9_Template, 3, 0, "div", 4)(10, SearchPersonResultComponent_Conditional_8_Conditional_10_Template, 7, 6, "div", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, "smartEnrollDemos.searchPersonResult.searchResults"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 6, "smartEnrollDemos.searchPersonResult.reset"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.matches.length === 0 ? 8 : 9);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.signature || ctx_r1.requestId ? 10 : -1);
  }
}
function SearchPersonResultComponent_Conditional_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.searchPersonResult.copied"), " ");
  }
}
function SearchPersonResultComponent_Conditional_9_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.searchPersonResult.copyFailed"), " ");
  }
}
function SearchPersonResultComponent_Conditional_9_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.searchPersonResult.copy"), " ");
  }
}
function SearchPersonResultComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "p", 6);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 7);
    \u0275\u0275listener("click", function SearchPersonResultComponent_Conditional_9_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyRaw());
    });
    \u0275\u0275template(6, SearchPersonResultComponent_Conditional_9_Conditional_6_Template, 2, 3)(7, SearchPersonResultComponent_Conditional_9_Conditional_7_Template, 2, 3)(8, SearchPersonResultComponent_Conditional_9_Conditional_8_Template, 2, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "pre", 25);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "json");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 3, "smartEnrollDemos.searchPersonResult.rawResponse"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.copyState === "copied" ? 6 : ctx_r1.copyState === "error" ? 7 : 8);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 5, ctx_r1.result));
  }
}
var SearchPersonResultComponent = class _SearchPersonResultComponent {
  constructor() {
    this.result = null;
    this.reset = new EventEmitter();
    this.activeTab = "matches";
    this.copyState = "idle";
    this.matches = [];
    this.signature = null;
    this.requestId = "";
    this._transloco = inject(TranslocoService);
    this._cdr = inject(ChangeDetectorRef);
  }
  ngOnChanges() {
    this.parseResult();
  }
  formatGender(gender) {
    if (gender === "M")
      return this._transloco.translate("smartEnrollDemos.common.male");
    if (gender === "F")
      return this._transloco.translate("smartEnrollDemos.common.female");
    return gender;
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
  parseResult() {
    const rawMatches = Array.isArray(this.result?.["data"]) ? this.result["data"] : [];
    this.matches = rawMatches.filter(isPlainObject).map((person) => ({
      id: typeof person["id"] === "string" ? person["id"] : "",
      name: typeof person["name"] === "string" ? person["name"] : this._transloco.translate("smartEnrollDemos.common.unknownPerson"),
      gender: typeof person["gender"] === "string" ? person["gender"] : "",
      dateOfBirth: typeof person["date_of_birth"] === "string" ? person["date_of_birth"] : "",
      nationality: typeof person["nationality"] === "string" ? person["nationality"] : "",
      notes: person["notes"],
      score: typeof person["score"] === "number" ? person["score"] : null,
      createDate: typeof person["create_date"] === "string" ? person["create_date"] : "",
      modifiedDate: typeof person["modified_date"] === "string" ? person["modified_date"] : "",
      thumbnails: parseThumbnails(Array.isArray(person["thumbnails"]) ? person["thumbnails"] : []),
      collections: parseCollectionEntries(Array.isArray(person["collections"]) ? person["collections"] : [])
    })).sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
    const sig = this.result?.["signature"];
    this.signature = isPlainObject(sig) ? {
      dateTime: typeof sig["dateTime"] === "string" ? sig["dateTime"] : "",
      message: typeof sig["message"] === "string" ? sig["message"] : ""
    } : null;
    this.requestId = typeof this.result?.["id"] === "string" ? this.result["id"] : "";
  }
  formatScoreValue(score) {
    return formatScore(score, this._transloco.translate("smartEnrollDemos.common.scoreNA"));
  }
  formatDateValue(value) {
    return formatDate(value);
  }
  formatDobValue(value) {
    return formatDob(value);
  }
  static {
    this.\u0275fac = function SearchPersonResultComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SearchPersonResultComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SearchPersonResultComponent, selectors: [["app-search-person-result"]], inputs: { result: "result" }, outputs: { reset: "reset" }, features: [\u0275\u0275NgOnChangesFeature], decls: 10, vars: 15, consts: [[1, "rounded-2xl", "bg-surface-container-low", "border", "border-primary/20", "p-6", "space-y-4"], [1, "inline-flex", "rounded-xl", "p-1", "bg-slate-100/80", "dark:bg-slate-900/80", "border", "border-slate-200/60", "dark:border-slate-800/60", "gap-1.5"], ["type", "button", 1, "px-3", "py-1.5", "text-xs", "font-semibold", "rounded-lg", "transition-all", "duration-150", 3, "click", "ngClass"], [1, "space-y-4"], [1, "space-y-3"], [1, "flex", "items-center", "justify-between"], [1, "font-bold", "text-on-surface"], ["type", "button", 1, "text-xs", "text-primary", "underline", 3, "click"], [1, "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-high/40", "p-4", "text-sm", "text-on-surface-variant"], [1, "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-high/30", "p-4", "text-sm", "space-y-1"], [1, "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-high/40", "p-4"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-start", "sm:justify-between", "gap-3"], [1, "flex", "items-start", "gap-3"], ["className", "w-16 h-16 rounded-lg object-cover border border-outline-variant/25", 3, "src", "alt", "width", "height"], [1, "text-sm", "text-on-surface-variant"], [1, "font-mono", "text-xs", "text-on-surface-variant", "break-all"], [1, "rounded-lg", "bg-primary/10", "border", "border-primary/25", "px-3", "py-2"], [1, "text-[0.65rem]", "uppercase", "tracking-wide", "text-primary/80"], [1, "font-bold", "text-primary"], [1, "mt-4", "space-y-2", "text-sm"], [1, "grid", "grid-cols-1", "sm:grid-cols-[minmax(0,10rem)_1fr]", "gap-x-3", "gap-y-1"], [1, "text-on-surface-variant", "font-medium"], [1, "text-on-surface"], [1, "font-semibold", "text-on-surface"], [1, "text-on-surface-variant"], [1, "text-[0.65rem]", "font-mono", "bg-surface-container-high/80", "rounded-lg", "p-3", "overflow-x-auto", "text-on-surface", "whitespace-pre-wrap"]], template: function SearchPersonResultComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
        \u0275\u0275listener("click", function SearchPersonResultComponent_Template_button_click_2_listener() {
          return ctx.setTab("matches");
        });
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "button", 2);
        \u0275\u0275listener("click", function SearchPersonResultComponent_Template_button_click_5_listener() {
          return ctx.setTab("raw");
        });
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, SearchPersonResultComponent_Conditional_8_Template, 11, 8, "div", 3)(9, SearchPersonResultComponent_Conditional_9_Template, 12, 7, "div", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(9, _c0, ctx.activeTab === "matches", ctx.activeTab !== "matches"));
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "smartEnrollDemos.searchPersonResult.tabMatches"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(12, _c0, ctx.activeTab === "raw", ctx.activeTab !== "raw"));
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "smartEnrollDemos.searchPersonResult.tabRaw"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.activeTab === "matches" ? 8 : 9);
      }
    }, dependencies: [CommonModule, NgClass, JsonPipe, TranslocoModule, TranslocoPipe, DemoRasterImageComponent], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchPersonResultComponent, [{
    type: Component,
    args: [{ selector: "app-search-person-result", standalone: true, imports: [CommonModule, TranslocoModule, DemoRasterImageComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="rounded-2xl bg-surface-container-low border border-primary/20 p-6 space-y-4">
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
            {{ 'smartEnrollDemos.searchPersonResult.tabMatches' | transloco }}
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
            {{ 'smartEnrollDemos.searchPersonResult.tabRaw' | transloco }}
        </button>
    </div>

    @if (activeTab === 'matches') {
        <div class="space-y-4">
            <div class="flex items-center justify-between">
                <p class="font-bold text-on-surface">{{ 'smartEnrollDemos.searchPersonResult.searchResults' | transloco }}</p>
                <button type="button" (click)="reset.emit()" class="text-xs text-primary underline">
                    {{ 'smartEnrollDemos.searchPersonResult.reset' | transloco }}
                </button>
            </div>

            @if (matches.length === 0) {
                <div class="rounded-xl border border-outline-variant/20 bg-surface-container-high/40 p-4 text-sm text-on-surface-variant">
                    {{ 'smartEnrollDemos.searchPersonResult.noMatchesThreshold' | transloco }}
                </div>
            } @else {
                <div class="space-y-3">
                    @for (match of matches; track match.id; let i = $index) {
                        <div class="rounded-xl border border-outline-variant/20 bg-surface-container-high/40 p-4">
                            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                                <div class="flex items-start gap-3">
                                    @if (match.thumbnails[0]) {
                                        <app-demo-raster-image
                                            [src]="match.thumbnails[0].src"
                                            [alt]="match.name"
                                            [width]="64"
                                            [height]="64"
                                            className="w-16 h-16 rounded-lg object-cover border border-outline-variant/25"
                                        />
                                    }
                                    <div>
                                        <p class="text-sm text-on-surface-variant">
                                            {{ 'smartEnrollDemos.searchPersonResult.matchNumber' | transloco: { n: i + 1 } }}
                                        </p>
                                        <p class="font-bold text-on-surface">{{ match.name }}</p>
                                        @if (match.id) {
                                            <p class="font-mono text-xs text-on-surface-variant break-all">{{ match.id }}</p>
                                        }
                                    </div>
                                </div>
                                <div class="rounded-lg bg-primary/10 border border-primary/25 px-3 py-2">
                                    <p class="text-[0.65rem] uppercase tracking-wide text-primary/80">
                                        {{ 'smartEnrollDemos.searchPersonResult.similarity' | transloco }}
                                    </p>
                                    <p class="font-bold text-primary">{{ formatScoreValue(match.score) }}</p>
                                </div>
                            </div>
                            @if (match.gender || match.dateOfBirth || match.nationality || match.notes != null) {
                                <dl class="mt-4 space-y-2 text-sm">
                                    @if (match.gender) {
                                        <div class="grid grid-cols-1 sm:grid-cols-[minmax(0,10rem)_1fr] gap-x-3 gap-y-1">
                                            <dt class="text-on-surface-variant font-medium">{{ 'smartEnrollDemos.searchPersonResult.gender' | transloco }}</dt>
                                            <dd class="text-on-surface">{{ formatGender(match.gender) }}</dd>
                                        </div>
                                    }
                                    @if (match.dateOfBirth) {
                                        <div class="grid grid-cols-1 sm:grid-cols-[minmax(0,10rem)_1fr] gap-x-3 gap-y-1">
                                            <dt class="text-on-surface-variant font-medium">{{ 'smartEnrollDemos.searchPersonResult.dateOfBirth' | transloco }}</dt>
                                            <dd class="text-on-surface">{{ formatDobValue(match.dateOfBirth) }}</dd>
                                        </div>
                                    }
                                    @if (match.nationality) {
                                        <div class="grid grid-cols-1 sm:grid-cols-[minmax(0,10rem)_1fr] gap-x-3 gap-y-1">
                                            <dt class="text-on-surface-variant font-medium">{{ 'smartEnrollDemos.searchPersonResult.nationality' | transloco }}</dt>
                                            <dd class="text-on-surface">{{ match.nationality }}</dd>
                                        </div>
                                    }
                                </dl>
                            }
                        </div>
                    }
                </div>
            }

            @if (signature || requestId) {
                <div class="rounded-xl border border-outline-variant/20 bg-surface-container-high/30 p-4 text-sm space-y-1">
                    <p class="font-semibold text-on-surface">{{ 'smartEnrollDemos.searchPersonResult.responseSignature' | transloco }}</p>
                    @if (signature?.message) {
                        <p class="text-on-surface-variant">{{ signature!.message }}</p>
                    }
                    @if (signature?.dateTime) {
                        <p class="text-on-surface-variant">
                            {{ 'smartEnrollDemos.searchPersonResult.timestampPrefix' | transloco }} {{ signature!.dateTime }}
                        </p>
                    }
                    @if (requestId) {
                        <p class="font-mono text-xs text-on-surface-variant break-all">
                            {{ 'smartEnrollDemos.searchPersonResult.requestIdPrefix' | transloco }} {{ requestId }}
                        </p>
                    }
                </div>
            }
        </div>
    } @else {
        <div class="space-y-3">
            <div class="flex items-center justify-between">
                <p class="font-bold text-on-surface">{{ 'smartEnrollDemos.searchPersonResult.rawResponse' | transloco }}</p>
                <button type="button" (click)="copyRaw()" class="text-xs text-primary underline">
                    @if (copyState === 'copied') {
                        {{ 'smartEnrollDemos.searchPersonResult.copied' | transloco }}
                    } @else if (copyState === 'error') {
                        {{ 'smartEnrollDemos.searchPersonResult.copyFailed' | transloco }}
                    } @else {
                        {{ 'smartEnrollDemos.searchPersonResult.copy' | transloco }}
                    }
                </button>
            </div>
            <pre class="text-[0.65rem] font-mono bg-surface-container-high/80 rounded-lg p-3 overflow-x-auto text-on-surface whitespace-pre-wrap">{{
                result | json
            }}</pre>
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SearchPersonResultComponent, { className: "SearchPersonResultComponent", filePath: "src/app/modules/smart-enroll/demos/shared/search-person-result.component.ts", lineNumber: 47 });
})();

// src/app/modules/smart-enroll/demos/pages/search-person/search-person-demo.component.ts
var _c02 = (a0) => ({ score: a0 });
var _c12 = (a0) => ({ count: a0 });
function SearchPersonDemoComponent_Conditional_1_Template(rf, ctx) {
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
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, ctx_r0.result ? "smartEnrollDemos.searchPerson.heroTitleComplete" : "smartEnrollDemos.searchPerson.heroTitleInitial"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, ctx_r0.result ? "smartEnrollDemos.searchPerson.heroSubtitleComplete" : "smartEnrollDemos.searchPerson.heroSubtitleInitial"), " ");
  }
}
function SearchPersonDemoComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-demo-stage-hero", 1);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275property("eyebrow", \u0275\u0275pipeBind1(1, 3, "smartEnrollDemos.demoStage.search"))("title", \u0275\u0275pipeBind1(2, 5, "smartEnrollDemos.searchPerson.heroTitleInitial"))("subtitle", \u0275\u0275pipeBind1(3, 7, "smartEnrollDemos.searchPerson.heroSubtitleInitial"));
  }
}
function SearchPersonDemoComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 2);
  }
}
function SearchPersonDemoComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-search-person-result", 8);
    \u0275\u0275listener("reset", function SearchPersonDemoComponent_Conditional_4_Template_app_search_person_result_reset_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.reset());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "app-demo-result-actions", 9);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275listener("secondary", function SearchPersonDemoComponent_Conditional_4_Template_app_demo_result_actions_secondary_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.reset());
    })("primary", function SearchPersonDemoComponent_Conditional_4_Template_app_demo_result_actions_primary_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.backToDemos());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("result", ctx_r0.result);
    \u0275\u0275advance();
    \u0275\u0275property("secondaryLabel", \u0275\u0275pipeBind1(3, 4, "smartEnrollDemos.searchPersonResult.reset"))("primaryLabel", \u0275\u0275pipeBind1(4, 6, "smartEnrollDemos.personResult.backToDemos"))("primaryRouterLink", null);
  }
}
function SearchPersonDemoComponent_Conditional_5_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "span", 23);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.collectionsError, " ");
  }
}
function SearchPersonDemoComponent_Conditional_5_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "span", 23);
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
function SearchPersonDemoComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 10)(2, "div", 11)(3, "app-demo-stage-card", 12);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "div", 3)(7, "app-demo-score-slider", 13);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275twoWayListener("valueChange", function SearchPersonDemoComponent_Conditional_5_Template_app_demo_score_slider_valueChange_7_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.minScore, $event) || (ctx_r0.minScore = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 14)(10, "app-demo-search-mode-toggle", 15);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275twoWayListener("modeChange", function SearchPersonDemoComponent_Conditional_5_Template_app_demo_search_mode_toggle_modeChange_10_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.searchMode, $event) || (ctx_r0.searchMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 14)(13, "label", 16);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, SearchPersonDemoComponent_Conditional_5_Conditional_16_Template, 4, 1, "div", 17);
    \u0275\u0275elementStart(17, "app-collection-multi-select", 18);
    \u0275\u0275listener("selectedIdsChange", function SearchPersonDemoComponent_Conditional_5_Template_app_collection_multi_select_selectedIdsChange_17_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.selectedCollectionIds = $event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "button", 19);
    \u0275\u0275listener("click", function SearchPersonDemoComponent_Conditional_5_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleSearch());
    });
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, SearchPersonDemoComponent_Conditional_5_Conditional_21_Template, 4, 1, "div", 20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 21)(23, "app-demo-capture-panel", 22);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275pipe(30, "transloco");
    \u0275\u0275twoWayListener("captureModeChange", function SearchPersonDemoComponent_Conditional_5_Template_app_demo_capture_panel_captureModeChange_23_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.captureMode, $event) || (ctx_r0.captureMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("filesPicked", function SearchPersonDemoComponent_Conditional_5_Template_app_demo_capture_panel_filesPicked_23_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFilesPicked($event));
    })("captured", function SearchPersonDemoComponent_Conditional_5_Template_app_demo_capture_panel_captured_23_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFaceCapture($event));
    })("captureError", function SearchPersonDemoComponent_Conditional_5_Template_app_demo_capture_panel_captureError_23_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.error = $event);
    })("multiPreviewRemoved", function SearchPersonDemoComponent_Conditional_5_Template_app_demo_capture_panel_multiPreviewRemoved_23_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onRemovePreview($event));
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("title", \u0275\u0275pipeBind1(4, 29, "smartEnrollDemos.demoStage.settingsTitle"))("help", \u0275\u0275pipeBind1(5, 31, "smartEnrollDemos.demoStage.settingsHelp"));
    \u0275\u0275advance(4);
    \u0275\u0275property("label", \u0275\u0275pipeBind2(8, 33, "smartEnrollDemos.searchPerson.minScoreLabel", \u0275\u0275pureFunction1(57, _c02, ctx_r0.minScore.toFixed(2))))("min", 0.5)("max", 0.75)("step", 0.01);
    \u0275\u0275twoWayProperty("value", ctx_r0.minScore);
    \u0275\u0275property("presets", ctx_r0.scorePresets);
    \u0275\u0275advance(3);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(11, 36, "smartEnrollDemos.searchPerson.searchModeLabel"));
    \u0275\u0275twoWayProperty("mode", ctx_r0.searchMode);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 38, "smartEnrollDemos.searchPerson.collectionIdLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.collectionsError ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("items", ctx_r0.collectionItems)("selectedIds", ctx_r0.selectedCollectionIds)("loading", ctx_r0.collectionsLoading)("emptySlot", ctx_r0.noCollectionsEmptySlot);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r0.images.length || ctx_r0.loading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 40, ctx_r0.loading ? "smartEnrollDemos.searchPerson.searching" : "smartEnrollDemos.searchPerson.search"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.error ? 21 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("title", \u0275\u0275pipeBind1(24, 42, "smartEnrollDemos.personForm.faceTitle"))("subtitle", \u0275\u0275pipeBind1(25, 44, "smartEnrollDemos.searchPerson.chooseOneDescription"))("multiple", true)("multiPreviews", ctx_r0.previews)("uploadTitle", \u0275\u0275pipeBind1(26, 46, "smartEnrollDemos.searchPerson.uploadTitle"))("uploadHint", \u0275\u0275pipeBind1(27, 48, "smartEnrollDemos.faceComparison.dropzoneHint"))("uploadButtonLabel", ctx_r0.images.length ? \u0275\u0275pipeBind2(28, 50, "smartEnrollDemos.common.imagesAddMore", \u0275\u0275pureFunction1(59, _c12, ctx_r0.images.length)) : \u0275\u0275pipeBind1(29, 53, "smartEnrollDemos.common.uploadFaceImages"))("cameraFooterText", \u0275\u0275pipeBind1(30, 55, "smartEnrollDemos.searchPerson.cameraSubtitle"))("disabled", ctx_r0.loading);
    \u0275\u0275twoWayProperty("captureMode", ctx_r0.captureMode);
  }
}
function SearchPersonDemoComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 4)(1, "summary", 24)(2, "span", 25)(3, "span", 26);
    \u0275\u0275text(4, "menu_book");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 27);
    \u0275\u0275text(8, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 28)(10, "p");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementStart(13, "a", 29);
    \u0275\u0275text(14, "docs.verifik.co/biometrics/search");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 30);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "smartEnrollDemos.searchPerson.apiRefSummary"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 6, "smartEnrollDemos.common.officialDocsLead"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 8, "smartEnrollDemos.searchPerson.apiRefLinkSuffix"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 10, "smartEnrollDemos.searchPerson.apiRefBody"));
  }
}
var DOCS_BASE = "https://docs.verifik.co";
var RELATED_DOC_HREFS = [
  `${DOCS_BASE}/resources/the-person-object`,
  `${DOCS_BASE}/resources/list-all-persons`,
  `${DOCS_BASE}/resources/retrieve-a-person`,
  `${DOCS_BASE}/resources/persons/update-a-person`,
  `${DOCS_BASE}/resources/persons/delete-a-person`,
  `${DOCS_BASE}/biometrics/search`
];
var RELATED_DOC_BADGE_MUTED = [true, false, false, false, false, false];
var SearchPersonDemoComponent = class _SearchPersonDemoComponent {
  constructor() {
    this.scorePresets = FACE_SEARCH_SCORE_PRESETS;
    this._api = inject(BiometricsDemoApiService);
    this._transloco = inject(TranslocoService);
    this._cdr = inject(ChangeDetectorRef);
    this._router = inject(Router);
    this.authChecked = false;
    this.captureMode = "upload";
    this.images = [];
    this.previews = [];
    this.minScore = DEFAULT_FACE_SEARCH_MIN_SCORE;
    this.searchMode = "FAST";
    this.collectionItems = [];
    this.collectionsLoading = false;
    this.collectionsError = null;
    this.selectedCollectionIds = [];
    this.noCollectionsEmptySlot = "";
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
    this.noCollectionsEmptySlot = this.buildNoCollectionsEmptySlot();
    this.loadCollections();
  }
  get showApiReference() {
    return this.result === null;
  }
  appendCapturedImage(preview, b64) {
    this.images = [...this.images, b64];
    this.previews = [...this.previews, preview];
    this._cdr.markForCheck();
  }
  onFaceCapture(event) {
    this.appendCapturedImage(event.dataUrl, event.base64);
  }
  onFilesPicked(files) {
    return __async(this, null, function* () {
      const added = yield filesToImagesAndPreviews(files);
      if (!added.images.length)
        return;
      this.images = [...this.images, ...added.images];
      this.previews = [...this.previews, ...added.previews];
      this._cdr.markForCheck();
    });
  }
  onRemovePreview(index) {
    const next = removeGalleryImageAt(this.images, this.previews, index);
    this.images = next.images;
    this.previews = next.previews;
    this._cdr.markForCheck();
  }
  handleSearch() {
    if (!this._api.ensureAuthenticated() || !this.images.length)
      return;
    this.loading = true;
    this.error = null;
    this.result = null;
    this._cdr.markForCheck();
    const selectedId = this.selectedCollectionIds[0];
    const selectedCollection = this.collectionItems.find((c) => c._id === selectedId);
    const collectionCode = selectedCollection ? selectedCollection.code : void 0;
    this._api.searchPersons({
      images: this.images,
      min_score: this.minScore,
      search_mode: this.searchMode,
      collection_id: collectionCode || void 0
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
    this.images = [];
    this.previews = [];
    this.selectedCollectionIds = [];
    this.result = null;
    this.error = null;
    this._cdr.markForCheck();
  }
  backToDemos() {
    void this._router.navigate(["/smart-enroll/demos"]);
  }
  loadCollections() {
    this.collectionsLoading = true;
    this.collectionsError = null;
    this._cdr.markForCheck();
    this._api.listCollections().subscribe({
      next: (items) => {
        this.collectionItems = items;
        this.collectionsLoading = false;
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.collectionsError = err.error ?? err.message ?? "Failed to load collections";
        this.collectionItems = [];
        this.collectionsLoading = false;
        this._cdr.markForCheck();
      }
    });
  }
  buildNoCollectionsEmptySlot() {
    const lead = this._transloco.translate("smartEnrollDemos.createPerson.noCollectionsLead");
    const cta = this._transloco.translate("smartEnrollDemos.createPerson.noCollectionsCta");
    const tail = this._transloco.translate("smartEnrollDemos.createPerson.noCollectionsTail");
    return `${lead} <a href="/smart-enroll/demos/create-collection" class="text-primary font-semibold underline underline-offset-2">${cta}</a> ${tail}`;
  }
  buildRelatedDocs() {
    return RELATED_DOC_HREFS.map((href, i) => ({
      href,
      title: this._transloco.translate(`smartEnrollDemos.searchPerson.relatedDocs.${i}.title`),
      description: this._transloco.translate(`smartEnrollDemos.searchPerson.relatedDocs.${i}.description`),
      badge: this._transloco.translate(`smartEnrollDemos.searchPerson.relatedDocs.${i}.badge`),
      badgeMuted: RELATED_DOC_BADGE_MUTED[i]
    }));
  }
  static {
    this.\u0275fac = function SearchPersonDemoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SearchPersonDemoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SearchPersonDemoComponent, selectors: [["app-search-person-demo"]], decls: 8, vars: 4, consts: [[1, "mb-8"], [3, "eyebrow", "title", "subtitle"], [1, "h-60", "rounded-2xl", "bg-stone-200/70", "animate-pulse", "dark:bg-gray-800"], [1, "space-y-5"], [1, "mt-10", "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-low/50", "text-left", "max-w-3xl", "mx-auto", "w-full", "px-4", "py-3", "group"], [3, "items"], [1, "mb-2", "text-3xl", "font-black", "tracking-tight", "text-on-surface"], [1, "text-on-surface-variant"], [3, "reset", "result"], ["secondaryIcon", "search", 3, "secondary", "primary", "secondaryLabel", "primaryLabel", "primaryRouterLink"], [1, "grid", "grid-cols-1", "items-start", "gap-6", "lg:grid-cols-12"], [1, "lg:col-span-5"], ["number", "01", 3, "title", "help"], ["inputId", "sp-min-score", "name", "minScore", 3, "valueChange", "label", "min", "max", "step", "value", "presets"], [1, "border-t", "border-stone-100", "pt-5", "dark:border-gray-800"], ["labelId", "sp-search-mode-label", 3, "modeChange", "label", "mode"], ["for", "s-col", 1, "mb-2", "block", "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-200"], [1, "mb-2", "flex", "items-center", "gap-1.5", "text-sm", "text-error"], ["labelId", "s-col", 3, "selectedIdsChange", "items", "selectedIds", "loading", "emptySlot"], ["type", "button", 1, "demo-btn-primary", 3, "click", "disabled"], ["role", "alert", 1, "flex", "items-center", "gap-2", "rounded-xl", "border", "border-red-200", "bg-red-50", "px-4", "py-3", "text-sm", "text-red-700", "dark:border-red-900/60", "dark:bg-red-950/40", "dark:text-red-300"], [1, "lg:col-span-7"], ["fileInputId", "search-person-upload-file", "stepBadge", "02", 3, "captureModeChange", "filesPicked", "captured", "captureError", "multiPreviewRemoved", "title", "subtitle", "multiple", "multiPreviews", "uploadTitle", "uploadHint", "uploadButtonLabel", "cameraFooterText", "disabled", "captureMode"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-sm"], [1, "cursor-pointer", "list-none", "font-bold", "text-sm", "text-primary", "flex", "items-center", "justify-between", "gap-2"], [1, "flex", "items-center", "gap-2"], [1, "material-symbols-outlined", "text-lg"], [1, "material-symbols-outlined", "text-on-surface-variant/70", "group-open:rotate-180", "transition-transform"], [1, "mt-4", "space-y-4", "text-sm", "text-on-surface-variant", "border-t", "border-outline-variant/15", "pt-4"], ["href", "https://docs.verifik.co/biometrics/search", "target", "_blank", "rel", "noopener noreferrer", 1, "text-primary", "underline", "underline-offset-2"], [1, "text-xs", "leading-relaxed"]], template: function SearchPersonDemoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-demo-page-shell");
        \u0275\u0275template(1, SearchPersonDemoComponent_Conditional_1_Template, 7, 6, "div", 0)(2, SearchPersonDemoComponent_Conditional_2_Template, 4, 9, "app-demo-stage-hero", 1)(3, SearchPersonDemoComponent_Conditional_3_Template, 1, 0, "div", 2)(4, SearchPersonDemoComponent_Conditional_4_Template, 5, 8, "div", 3)(5, SearchPersonDemoComponent_Conditional_5_Template, 31, 61, "div", 3)(6, SearchPersonDemoComponent_Conditional_6_Template, 20, 12, "details", 4);
        \u0275\u0275element(7, "app-demo-related-docs-section", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.result || !ctx.authChecked ? 1 : 2);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.authChecked ? 3 : ctx.result ? 4 : 5);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.showApiReference ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.relatedDocs);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      TranslocoModule,
      TranslocoPipe,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoStageCardComponent,
      DemoCapturePanelComponent,
      DemoScoreSliderComponent,
      DemoSearchModeToggleComponent,
      DemoRelatedDocsSectionComponent,
      SearchPersonResultComponent,
      CollectionMultiSelectComponent,
      DemoResultActionsComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n.smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .material-symbols-outlined[_ngcontent-%COMP%] {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scan-line[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: _ngcontent-%COMP%_demoScanAnim 3s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .blueprint-grid[_ngcontent-%COMP%] {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-cta[_ngcontent-%COMP%] {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-primary[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ring-frost[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ambient[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-frost[_ngcontent-%COMP%] {\n  border-color: var(--frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanning-ring[_ngcontent-%COMP%] {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-low[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-high[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-lowest[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-error-container\\/20[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface-variant[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-primary-container[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-primary[_ngcontent-%COMP%] {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-error[_ngcontent-%COMP%] {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/30[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/15[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/10[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .placeholder-on-surface-variant\\/50[_ngcontent-%COMP%]::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:bg-surface-container[_ngcontent-%COMP%]:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .focus\\:border-primary\\/60[_ngcontent-%COMP%]:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:border-primary\\/40[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .ring-primary-20[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-10[_ngcontent-%COMP%] {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-liveness[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle--on[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--decrypt[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-callout[_ngcontent-%COMP%] {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-tolerance[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%], \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%] {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.dark[_ngcontent-%COMP%]   .human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchPersonDemoComponent, [{
    type: Component,
    args: [{ selector: "app-search-person-demo", standalone: true, imports: [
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
      SearchPersonResultComponent,
      CollectionMultiSelectComponent,
      DemoResultActionsComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<app-demo-page-shell>
    @if (result || !authChecked) {
        <div class="mb-8">
            <h2 class="mb-2 text-3xl font-black tracking-tight text-on-surface">
                {{ (result ? 'smartEnrollDemos.searchPerson.heroTitleComplete' : 'smartEnrollDemos.searchPerson.heroTitleInitial') | transloco }}
            </h2>
            <p class="text-on-surface-variant">
                {{ (result ? 'smartEnrollDemos.searchPerson.heroSubtitleComplete' : 'smartEnrollDemos.searchPerson.heroSubtitleInitial') | transloco }}
            </p>
        </div>
    } @else {
        <app-demo-stage-hero
            [eyebrow]="'smartEnrollDemos.demoStage.search' | transloco"
            [title]="'smartEnrollDemos.searchPerson.heroTitleInitial' | transloco"
            [subtitle]="'smartEnrollDemos.searchPerson.heroSubtitleInitial' | transloco"
        />
    }

    @if (!authChecked) {
        <div class="h-60 rounded-2xl bg-stone-200/70 animate-pulse dark:bg-gray-800"></div>
    } @else if (result) {
        <div class="space-y-5">
            <app-search-person-result [result]="result" (reset)="reset()" />

            <app-demo-result-actions
                [secondaryLabel]="'smartEnrollDemos.searchPersonResult.reset' | transloco"
                secondaryIcon="search"
                [primaryLabel]="'smartEnrollDemos.personResult.backToDemos' | transloco"
                [primaryRouterLink]="null"
                (secondary)="reset()"
                (primary)="backToDemos()"
            />
        </div>
    } @else {
        <div class="space-y-5">
            <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                <div class="lg:col-span-5">
                    <app-demo-stage-card
                        number="01"
                        [title]="'smartEnrollDemos.demoStage.settingsTitle' | transloco"
                        [help]="'smartEnrollDemos.demoStage.settingsHelp' | transloco"
                    >
                        <div class="space-y-5">
                            <app-demo-score-slider
                                inputId="sp-min-score"
                                name="minScore"
                                [label]="'smartEnrollDemos.searchPerson.minScoreLabel' | transloco: { score: minScore.toFixed(2) }"
                                [min]="0.5"
                                [max]="0.75"
                                [step]="0.01"
                                [(value)]="minScore"
                                [presets]="scorePresets"
                            />

                            <div class="border-t border-stone-100 pt-5 dark:border-gray-800">
                                <app-demo-search-mode-toggle
                                    labelId="sp-search-mode-label"
                                    [label]="'smartEnrollDemos.searchPerson.searchModeLabel' | transloco"
                                    [(mode)]="searchMode"
                                />
                            </div>

                            <div class="border-t border-stone-100 pt-5 dark:border-gray-800">
                                <label class="mb-2 block text-xs font-semibold text-stone-800 dark:text-stone-200" for="s-col">
                                    {{ 'smartEnrollDemos.searchPerson.collectionIdLabel' | transloco }}
                                </label>
                                @if (collectionsError) {
                                    <div class="mb-2 flex items-center gap-1.5 text-sm text-error">
                                        <span class="material-symbols-outlined text-sm" aria-hidden="true">error_outline</span>
                                        {{ collectionsError }}
                                    </div>
                                }
                                <app-collection-multi-select
                                    labelId="s-col"
                                    [items]="collectionItems"
                                    [selectedIds]="selectedCollectionIds"
                                    (selectedIdsChange)="selectedCollectionIds = $event"
                                    [loading]="collectionsLoading"
                                    [emptySlot]="noCollectionsEmptySlot"
                                />
                            </div>

                            <button type="button" (click)="handleSearch()" [disabled]="!images.length || loading" class="demo-btn-primary">
                                {{ (loading ? 'smartEnrollDemos.searchPerson.searching' : 'smartEnrollDemos.searchPerson.search') | transloco }}
                            </button>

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
                        fileInputId="search-person-upload-file"
                        stepBadge="02"
                        [title]="'smartEnrollDemos.personForm.faceTitle' | transloco"
                        [subtitle]="'smartEnrollDemos.searchPerson.chooseOneDescription' | transloco"
                        [multiple]="true"
                        [multiPreviews]="previews"
                        [uploadTitle]="'smartEnrollDemos.searchPerson.uploadTitle' | transloco"
                        [uploadHint]="'smartEnrollDemos.faceComparison.dropzoneHint' | transloco"
                        [uploadButtonLabel]="
                            images.length
                                ? ('smartEnrollDemos.common.imagesAddMore' | transloco: { count: images.length })
                                : ('smartEnrollDemos.common.uploadFaceImages' | transloco)
                        "
                        [cameraFooterText]="'smartEnrollDemos.searchPerson.cameraSubtitle' | transloco"
                        [disabled]="loading"
                        [(captureMode)]="captureMode"
                        (filesPicked)="onFilesPicked($event)"
                        (captured)="onFaceCapture($event)"
                        (captureError)="error = $event"
                        (multiPreviewRemoved)="onRemovePreview($event)"
                    />
                </div>
            </div>
        </div>
    }

    @if (showApiReference) {
        <details class="mt-10 rounded-xl border border-outline-variant/20 bg-surface-container-low/50 text-left max-w-3xl mx-auto w-full px-4 py-3 group">
            <summary class="cursor-pointer list-none font-bold text-sm text-primary flex items-center justify-between gap-2">
                <span class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-lg">menu_book</span>
                    {{ 'smartEnrollDemos.searchPerson.apiRefSummary' | transloco }}
                </span>
                <span class="material-symbols-outlined text-on-surface-variant/70 group-open:rotate-180 transition-transform">expand_more</span>
            </summary>
            <div class="mt-4 space-y-4 text-sm text-on-surface-variant border-t border-outline-variant/15 pt-4">
                <p>
                    {{ 'smartEnrollDemos.common.officialDocsLead' | transloco }}
                    <a href="https://docs.verifik.co/biometrics/search" target="_blank" rel="noopener noreferrer" class="text-primary underline underline-offset-2">docs.verifik.co/biometrics/search</a>
                    {{ 'smartEnrollDemos.searchPerson.apiRefLinkSuffix' | transloco }}
                </p>
                <p class="text-xs leading-relaxed">{{ 'smartEnrollDemos.searchPerson.apiRefBody' | transloco }}</p>
            </div>
        </details>
    }

    <app-demo-related-docs-section [items]="relatedDocs" />
</app-demo-page-shell>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-enroll/demos/styles/_demos-theme.scss */\n.smart-enroll-demos {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos .material-symbols-outlined {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos .glass-panel-dark {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos .scan-line {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: demoScanAnim 3s linear infinite;\n}\n@keyframes demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos .scanner-corner-tl,\n.smart-enroll-demos .scanner-corner-tr,\n.smart-enroll-demos .scanner-corner-bl,\n.smart-enroll-demos .scanner-corner-br {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos .scanner-corner-tl {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-tr {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-bl {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-br {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .blueprint-grid {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos .bg-primary-cta {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos .demo-btn-primary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos .demo-btn-primary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-primary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-primary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .demo-btn-secondary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos .demo-btn-secondary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-secondary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-secondary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .shadow-primary {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos .shadow-ring-frost {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos .shadow-ambient {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos .border-frost {\n  border-color: var(--frost);\n}\n.smart-enroll-demos .scanning-ring {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos .bg-surface {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos .bg-surface-container {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .bg-surface-container-low {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .bg-surface-container-high {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .bg-surface-container-lowest {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos .bg-error-container\\/20 {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos .text-on-surface {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos .text-on-surface-variant {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .text-on-primary-container {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos .text-primary {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .text-error {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos .border-outline-variant\\/20 {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos .border-outline-variant\\/30 {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos .border-outline-variant\\/15 {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos .border-outline-variant\\/10 {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos .border-error\\/20 {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos .border-error {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos .placeholder-on-surface-variant\\/50::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos .hover\\:bg-surface-container:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .focus\\:border-primary\\/60:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos .hover\\:border-primary\\/40:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos .ring-primary-20 {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos .bg-primary-10 {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos .selected-liveness {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .human-id-liveness-toggle:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos .human-id-liveness-toggle--on {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon--on {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--decrypt {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track--on {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-callout {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .selected-tolerance {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos .demo-range-input {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos .demo-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos .demo-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos .demo-range-input {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-input {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos .demo-input::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos .demo-input:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark .smart-enroll-demos {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .glass-panel-dark {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark .smart-enroll-demos .demo-btn-primary {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark .smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark .smart-enroll-demos .demo-btn-secondary {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark .smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark .smart-enroll-demos input[type=date] {\n  color-scheme: dark;\n}\n.dark .smart-enroll-demos input[type=date]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark .smart-enroll-demos .demo-range-input {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark .smart-enroll-demos .demo-input {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark .smart-enroll-demos .demo-input::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark .smart-enroll-demos .demo-input:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark .smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub .demo-card,\n.human-authn-demos-hub .demo-card {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub .demo-card:hover,\n.human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark .smart-enroll-demos-hub .demo-card:hover,\n.dark .human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SearchPersonDemoComponent, { className: "SearchPersonDemoComponent", filePath: "src/app/modules/smart-enroll/demos/pages/search-person/search-person-demo.component.ts", lineNumber: 67 });
})();
export {
  SearchPersonDemoComponent
};
//# sourceMappingURL=chunk-BXN55IHX.js.map
