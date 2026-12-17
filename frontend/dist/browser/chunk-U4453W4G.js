import {
  DemoStepPillsComponent
} from "./chunk-XOPMJ6BR.js";
import {
  DemoSandboxResultBannerComponent
} from "./chunk-JTDVWZ7R.js";
import {
  DemoCapturePanelComponent
} from "./chunk-YZDGVKLN.js";
import "./chunk-KVCSMACB.js";
import {
  DemoRasterImageComponent
} from "./chunk-DCHTNWCP.js";
import {
  DemoResultActionsComponent
} from "./chunk-KKGG4ZRQ.js";
import {
  BiometricsDemoApiService,
  DEFAULT_COMPARE_WITH_LIVENESS_LIVENESS_FLOOR,
  DEFAULT_FACE_COMPARE_MIN_SCORE,
  DemoPageShellComponent,
  DemoStageHeroComponent,
  fileToBase64,
  parseCompareWithLivenessResult
} from "./chunk-2CHSH46L.js";
import "./chunk-M3P3CPHA.js";
import "./chunk-SMRM7GCJ.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  RangeValueAccessor
} from "./chunk-HJZ4SAGZ.js";
import "./chunk-HPXEVPSN.js";
import "./chunk-CIQS5UYJ.js";
import "./chunk-HBAA5N5A.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import "./chunk-26JZGUXI.js";
import "./chunk-P3KVGDMC.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  NgClass,
  inject,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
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
  __async,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/demos/pages/face-comparison-liveness/face-comparison-liveness-demo.component.ts
var _c0 = (a0) => ({ data: a0, key: "source", label: "smartEnrollDemos.faceComparisonLiveness.slotSource", stepNum: 1 });
var _c1 = (a0) => ({ data: a0, key: "target", label: "smartEnrollDemos.faceComparisonLiveness.slotTarget", stepNum: 2 });
var _c2 = (a0, a1) => [a0, a1];
var _c3 = (a0) => ({ score: a0 });
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.value;
function FaceComparisonLivenessDemoComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 0);
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.reset());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.faceComparisonLiveness.resetPair"), " ");
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "app-demo-raster-image", 37);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "button", 38);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275listener("click", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Conditional_3_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r5);
      const slotDef_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.clearSlot(slotDef_r6.key));
    });
    \u0275\u0275elementStart(4, "span", 39);
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const slotDef_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", slotDef_r6.data.preview)("alt", \u0275\u0275pipeBind1(1, 3, slotDef_r6.label));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 5, "smartEnrollDemos.faceComparisonLiveness.replacePhoto"));
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const slotDef_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selectSlot(slotDef_r6.key));
    });
    \u0275\u0275elementStart(1, "span", 41)(2, "span", 42);
    \u0275\u0275text(3, "person");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 43);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const isActiveSlot_r8 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", isActiveSlot_r8 ? "bg-blue-600/10 text-blue-600 dark:text-blue-400" : "bg-stone-200/80 text-stone-400 dark:bg-gray-700");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, isActiveSlot_r8 ? "smartEnrollDemos.faceComparisonLiveness.statusActive" : "smartEnrollDemos.faceComparisonLiveness.statusPending"), " ");
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.faceComparisonLiveness.statusCaptured"), " ");
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.faceComparisonLiveness.statusActive"), " ");
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 11)(2, "div", 31);
    \u0275\u0275template(3, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Conditional_3_Template, 6, 7)(4, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Conditional_4_Template, 7, 4, "button", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 33);
    \u0275\u0275listener("click", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Template_button_click_5_listener() {
      const slotDef_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selectSlot(slotDef_r6.key));
    });
    \u0275\u0275elementStart(6, "span", 34);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Conditional_9_Template, 3, 3, "span", 35)(10, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Conditional_10_Template, 3, 3, "span", 36);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const slotDef_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    const isActiveSlot_r9 = \u0275\u0275storeLet(ctx_r2.currentSlot === slotDef_r6.key);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.highlightSlot === slotDef_r6.key ? "border-emerald-500 ring-2 ring-emerald-500/25" : isActiveSlot_r9 ? "border-blue-600 ring-2 ring-blue-600/15 dark:border-blue-500" : "border-stone-200 dark:border-gray-800");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(slotDef_r6.data.preview ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", slotDef_r6.stepNum, ". ", \u0275\u0275pipeBind1(8, 6, slotDef_r6.label), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(slotDef_r6.data.preview ? 9 : isActiveSlot_r9 ? 10 : -1);
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 44);
    \u0275\u0275listener("click", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_25_Template_button_click_0_listener() {
      const preset_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.setThresholdPreset(preset_r11.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r2.compareMinScore === preset_r11.value ? "border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-300" : "border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 3, preset_r11.labelKey), " \xB7 ", preset_r11.value.toFixed(2), " ");
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Conditional_43_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.runComparison(ctx_r2.source.b64, ctx_r2.target.b64));
    });
    \u0275\u0275elementStart(1, "span", 46);
    \u0275\u0275text(2, "compare");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "smartEnrollDemos.faceComparisonLiveness.runCompare"), " ");
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "section", 5)(2, "header", 6)(3, "div")(4, "h3", 7);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 8);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Conditional_10_Template, 3, 3, "button", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 10);
    \u0275\u0275repeaterCreate(12, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_13_Template, 11, 8, "div", 11, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 12)(15, "div")(16, "div", 13)(17, "label", 14);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 15);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Template_input_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.compareMinScore, $event) || (ctx_r2.compareMinScore = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 17);
    \u0275\u0275repeaterCreate(24, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_For_25_Template, 3, 5, "button", 18, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 19)(27, "div", 13)(28, "label", 20);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 15);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Template_input_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.livenessMinScore, $event) || (ctx_r2.livenessMinScore = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "label", 22)(35, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Template_input_ngModelChange_35_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.cropFace, $event) || (ctx_r2.cropFace = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 24)(37, "span", 25);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "span", 26);
    \u0275\u0275text(41);
    \u0275\u0275pipe(42, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(43, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Conditional_43_Template, 5, 3, "button", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 28)(45, "app-demo-capture-panel", 29);
    \u0275\u0275pipe(46, "transloco");
    \u0275\u0275pipe(47, "transloco");
    \u0275\u0275pipe(48, "transloco");
    \u0275\u0275pipe(49, "transloco");
    \u0275\u0275twoWayListener("captureModeChange", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Template_app_demo_capture_panel_captureModeChange_45_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.captureMode, $event) || (ctx_r2.captureMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("filePicked", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Template_app_demo_capture_panel_filePicked_45_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onFilePicked($event));
    })("captured", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Template_app_demo_capture_panel_captured_45_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onCapture($event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 21, "smartEnrollDemos.faceComparisonLiveness.pairSectionTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 23, "smartEnrollDemos.faceComparisonLiveness.pairSectionSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.source.b64 || ctx_r2.target.b64 ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction2(45, _c2, \u0275\u0275pureFunction1(41, _c0, ctx_r2.source), \u0275\u0275pureFunction1(43, _c1, ctx_r2.target)));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 25, "smartEnrollDemos.faceComparisonLiveness.compareMinScoreLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.compareMinScore.toFixed(2), " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.compareMinScore);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.thresholdPresets);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(30, 27, "smartEnrollDemos.faceComparisonLiveness.livenessMinScoreLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.livenessMinScore.toFixed(2), " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.livenessMinScore);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.cropFace);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(39, 29, "smartEnrollDemos.faceComparisonLiveness.cropCheckboxTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(42, 31, "smartEnrollDemos.faceComparisonLiveness.cropCheckboxBody"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.source.b64 && ctx_r2.target.b64 ? 43 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("fileInputId", ctx_r2.currentSlot === "source" ? "cwl-source-file" : "cwl-target-file")("stepBadge", "0" + ctx_r2.step)("title", \u0275\u0275pipeBind1(46, 33, ctx_r2.step === 1 ? "smartEnrollDemos.faceComparisonLiveness.headlineSource" : "smartEnrollDemos.faceComparisonLiveness.headlineTarget"))("subtitle", \u0275\u0275pipeBind1(47, 35, "smartEnrollDemos.faceComparisonLiveness.chooseOneDescription"))("uploadTitle", \u0275\u0275pipeBind1(48, 37, "smartEnrollDemos.faceComparisonLiveness.uploadPrimary"))("cameraFooterText", \u0275\u0275pipeBind1(49, 39, ctx_r2.step === 1 ? "smartEnrollDemos.faceComparisonLiveness.cameraSubtitleSource" : "smartEnrollDemos.faceComparisonLiveness.cameraSubtitleTarget"))("remountKey", ctx_r2.step);
    \u0275\u0275twoWayProperty("captureMode", ctx_r2.captureMode);
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275element(1, "div", 49);
    \u0275\u0275elementStart(2, "p", 50);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "smartEnrollDemos.faceComparisonLiveness.analyzing"));
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "div", 63);
    \u0275\u0275element(2, "app-demo-raster-image", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 65)(4, "span", 46);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 63);
    \u0275\u0275element(7, "app-demo-raster-image", 64);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r2.source.preview);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.isVerified() ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.isVerified() ? "check" : "close");
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r2.target.preview);
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.faceComparisonLiveness.titleVerified"), " ");
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.faceComparisonLiveness.titleFaceMismatch"), " ");
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.faceComparisonLiveness.titleLivenessNotRun"), " ");
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.faceComparisonLiveness.titleLivenessBelow"), " ");
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "app-demo-sandbox-result-banner");
    \u0275\u0275elementStart(1, "div", 51);
    \u0275\u0275template(2, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Conditional_2_Template, 8, 4, "div", 52);
    \u0275\u0275elementStart(3, "div", 53)(4, "h2", 54);
    \u0275\u0275template(5, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Conditional_5_Template, 2, 3)(6, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Conditional_6_Template, 2, 3)(7, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Conditional_7_Template, 2, 3)(8, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Conditional_8_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 55);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 56)(12, "div", 57)(13, "p", 58);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 59);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 57)(19, "p", 60);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p", 59);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 61)(25, "app-demo-result-actions", 62);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275listener("secondary", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Template_app_demo_result_actions_secondary_25_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.reset());
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_8_0;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.isVerified() ? "border-emerald-200 bg-white dark:border-emerald-800/60 dark:bg-gray-900" : "border-red-200 bg-white dark:border-red-800/60 dark:bg-gray-900");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.source.preview && ctx_r2.target.preview ? 2 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.isVerified() ? 5 : !ctx_r2.result.match ? 6 : ctx_r2.result.livenessSkipped ? 7 : 8);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.resultMessage());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", (ctx_r2.result.score * 100).toFixed(1), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(17, 10, "smartEnrollDemos.faceComparisonLiveness.similarityMin", \u0275\u0275pureFunction1(20, _c3, ((tmp_8_0 = ctx_r2.result.threshold) !== null && tmp_8_0 !== void 0 ? tmp_8_0 : ctx_r2.compareMinScore).toFixed(2))), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.result.livenessScore != null ? (ctx_r2.result.livenessScore * 100).toFixed(1) + "%" : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(23, 13, "smartEnrollDemos.faceComparisonLiveness.livenessMin", \u0275\u0275pureFunction1(22, _c3, ctx_r2.livenessMinScore.toFixed(2))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("secondaryLabel", \u0275\u0275pipeBind1(26, 16, "smartEnrollDemos.faceComparisonLiveness.tryAgain"))("primaryLabel", \u0275\u0275pipeBind1(27, 18, "smartEnrollDemos.common.backToDemos"));
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 66)(2, "span", 67);
    \u0275\u0275text(3, "error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h2", 68);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 69);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 61)(10, "app-demo-result-actions", 62);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275listener("secondary", function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_3_Template_app_demo_result_actions_secondary_10_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.reset());
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "smartEnrollDemos.faceComparisonLiveness.errorResultTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.error);
    \u0275\u0275advance(2);
    \u0275\u0275property("secondaryLabel", \u0275\u0275pipeBind1(11, 6, "smartEnrollDemos.faceComparisonLiveness.tryAgain"))("primaryLabel", \u0275\u0275pipeBind1(12, 8, "smartEnrollDemos.common.backToDemos"));
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275template(1, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_1_Template, 5, 3, "div", 47)(2, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_2_Template, 28, 24)(3, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Conditional_3_Template, 13, 10, "div", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isLoading ? 1 : ctx_r2.result ? 2 : ctx_r2.error ? 3 : -1);
  }
}
function FaceComparisonLivenessDemoComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-demo-stage-hero", 1);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275element(4, "app-demo-step-pills", 2);
    \u0275\u0275template(5, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_5_Template, 50, 48, "div", 3)(6, FaceComparisonLivenessDemoComponent_Conditional_2_Conditional_6_Template, 4, 1, "div", 4);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("eyebrow", \u0275\u0275pipeBind1(1, 7, "smartEnrollDemos.demoStage.comparison"))("title", \u0275\u0275pipeBind1(2, 9, ctx_r2.step === 1 ? "smartEnrollDemos.faceComparisonLiveness.headlineSource" : ctx_r2.step === 2 ? "smartEnrollDemos.faceComparisonLiveness.headlineTarget" : "smartEnrollDemos.faceComparisonLiveness.headlineAnalysis"))("subtitle", \u0275\u0275pipeBind1(3, 11, ctx_r2.step === 1 ? "smartEnrollDemos.faceComparisonLiveness.sourcePara1" : ctx_r2.step === 2 ? "smartEnrollDemos.faceComparisonLiveness.targetPara1" : ctx_r2.isLoading ? "smartEnrollDemos.faceComparisonLiveness.subLoading" : ctx_r2.result ? "smartEnrollDemos.faceComparisonLiveness.subResult" : "smartEnrollDemos.faceComparisonLiveness.subProcessing"));
    \u0275\u0275advance(4);
    \u0275\u0275property("labels", ctx_r2.stepLabels)("currentStep", ctx_r2.step);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.step === 1 || ctx_r2.step === 2 ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.step === 3 ? 6 : -1);
  }
}
var emptySlot = () => ({ preview: null, b64: null });
var FaceComparisonLivenessDemoComponent = class _FaceComparisonLivenessDemoComponent {
  constructor() {
    this.stepLabels = [
      "smartEnrollDemos.faceComparisonLiveness.stepSource",
      "smartEnrollDemos.faceComparisonLiveness.stepTarget",
      "smartEnrollDemos.faceComparisonLiveness.stepAnalyze"
    ];
    this.thresholdPresets = [
      { labelKey: "smartEnrollDemos.faceComparison.presetRelaxed", value: 0.65 },
      { labelKey: "smartEnrollDemos.faceComparison.presetStandard", value: 0.7 },
      { labelKey: "smartEnrollDemos.faceComparison.presetBalanced", value: 0.75 },
      { labelKey: "smartEnrollDemos.faceComparison.presetStrict", value: 0.85 }
    ];
    this.authChecked = false;
    this.step = 1;
    this.captureMode = "upload";
    this.source = emptySlot();
    this.target = emptySlot();
    this.isLoading = false;
    this.result = null;
    this.error = null;
    this.livenessMinScore = DEFAULT_COMPARE_WITH_LIVENESS_LIVENESS_FLOOR;
    this.compareMinScore = DEFAULT_FACE_COMPARE_MIN_SCORE;
    this.cropFace = false;
    this.highlightSlot = null;
    this._api = inject(BiometricsDemoApiService);
    this._cdr = inject(ChangeDetectorRef);
    this._transloco = inject(TranslocoService);
    this._highlightTimeout = null;
  }
  ngOnInit() {
    if (!this._api.ensureAuthenticated()) {
      this.authChecked = true;
      return;
    }
    this.authChecked = true;
  }
  ngOnDestroy() {
    if (this._highlightTimeout)
      clearTimeout(this._highlightTimeout);
  }
  get currentSlot() {
    return this.step === 1 ? "source" : "target";
  }
  selectSlot(which) {
    this.step = which === "source" ? 1 : 2;
    this.error = null;
    this.result = null;
    this._cdr.markForCheck();
  }
  clearSlot(which) {
    if (which === "source") {
      this.source = emptySlot();
      this.step = 1;
    } else {
      this.target = emptySlot();
      this.step = 2;
    }
    this.result = null;
    this.error = null;
    this._cdr.markForCheck();
  }
  setThresholdPreset(value) {
    this.compareMinScore = value;
    this._cdr.markForCheck();
  }
  pulseSlot(slot) {
    if (this._highlightTimeout)
      clearTimeout(this._highlightTimeout);
    this.highlightSlot = slot;
    this._highlightTimeout = setTimeout(() => {
      this.highlightSlot = null;
      this._highlightTimeout = null;
      this._cdr.markForCheck();
    }, 2200);
    this._cdr.markForCheck();
  }
  applyCapturedSlot(which, slot) {
    this.pulseSlot(which);
    if (which === "source") {
      this.source = slot;
      this.step = 2;
      this._cdr.markForCheck();
      return;
    }
    this.target = slot;
    if (this.source.b64 && slot.b64) {
      this.runComparison(this.source.b64, slot.b64);
    }
  }
  onCapture(payload) {
    this.applyCapturedSlot(this.currentSlot, { preview: payload.dataUrl, b64: payload.base64 });
  }
  onFilePicked(file) {
    return __async(this, null, function* () {
      const b64 = yield fileToBase64(file);
      this.applyCapturedSlot(this.currentSlot, { preview: URL.createObjectURL(file), b64 });
    });
  }
  runComparison(galleryB64, probeB64) {
    if (!this._api.ensureAuthenticated())
      return;
    this.step = 3;
    this.isLoading = true;
    this.error = null;
    this.result = null;
    this._cdr.markForCheck();
    this._api.compareWithLiveness(__spreadValues({
      gallery: [galleryB64],
      probe: probeB64,
      liveness_min_score: this.livenessMinScore,
      compare_min_score: this.compareMinScore
    }, this.cropFace ? { cropFace: true } : {})).subscribe({
      next: (data) => {
        this.result = parseCompareWithLivenessResult(data);
        this.isLoading = false;
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.error = err.error ?? err.message ?? "Request failed";
        this.isLoading = false;
        this._cdr.markForCheck();
      }
    });
  }
  reset() {
    if (this._highlightTimeout) {
      clearTimeout(this._highlightTimeout);
      this._highlightTimeout = null;
    }
    this.step = 1;
    this.source = emptySlot();
    this.target = emptySlot();
    this.result = null;
    this.error = null;
    this.highlightSlot = null;
    this.livenessMinScore = DEFAULT_COMPARE_WITH_LIVENESS_LIVENESS_FLOOR;
    this.compareMinScore = DEFAULT_FACE_COMPARE_MIN_SCORE;
    this.cropFace = false;
    this._cdr.markForCheck();
  }
  isVerified() {
    return Boolean(this.result?.match && this.result?.livenessPassed);
  }
  resultMessage() {
    if (!this.result)
      return "";
    if (this.result.message)
      return this.result.message;
    const { match, livenessSkipped } = this.result;
    const key = this.isVerified() ? "msgVerified" : !match && livenessSkipped ? "msgBelowSkip" : !match ? "msgBelowMatch" : livenessSkipped ? "msgLivenessSkipped" : "msgLivenessLow";
    return this._transloco.translate(`smartEnrollDemos.faceComparisonLiveness.${key}`);
  }
  static {
    this.\u0275fac = function FaceComparisonLivenessDemoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FaceComparisonLivenessDemoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FaceComparisonLivenessDemoComponent, selectors: [["app-face-comparison-liveness-demo"]], decls: 3, vars: 1, consts: [[1, "h-60", "rounded-2xl", "bg-stone-200/70", "animate-pulse", "dark:bg-gray-800"], [3, "eyebrow", "title", "subtitle"], ["ariaLabel", "Progress", 3, "labels", "currentStep"], [1, "grid", "grid-cols-1", "items-start", "gap-6", "lg:grid-cols-12"], [1, "mx-auto", "w-full", "max-w-2xl"], [1, "flex", "flex-col", "gap-5", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-5", "sm:p-6", "lg:col-span-5", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "shrink-0", "rounded-lg", "px-2.5", "py-1", "text-xs", "font-medium", "text-stone-500", "transition-colors", "hover:bg-stone-100", "hover:text-stone-900", "dark:text-stone-400", "dark:hover:bg-gray-800", "dark:hover:text-white"], [1, "grid", "grid-cols-2", "gap-3"], [1, "flex", "flex-col", "overflow-hidden", "rounded-xl", "border", "transition-all", 3, "ngClass"], [1, "space-y-4", "border-t", "border-stone-100", "pt-5", "dark:border-gray-800"], [1, "mb-2", "flex", "items-center", "justify-between", "gap-2"], ["for", "compare-min-score", 1, "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-200"], [1, "rounded-md", "bg-blue-50", "px-2", "py-0.5", "font-mono", "text-xs", "font-bold", "tabular-nums", "text-blue-700", "dark:bg-blue-950/60", "dark:text-blue-300"], ["id", "compare-min-score", "type", "range", "min", "0.60", "max", "0.95", "step", "0.01", "name", "compareMinScore", 1, "demo-range-input", "w-full", 3, "ngModelChange", "ngModel"], [1, "mt-3", "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "rounded-lg", "border", "px-2.5", "py-1", "text-[11px]", "font-medium", "tabular-nums", "transition-colors", 3, "ngClass"], [1, "border-t", "border-stone-100", "pt-4", "dark:border-gray-800"], ["for", "liveness-min-score", 1, "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-200"], ["id", "liveness-min-score", "type", "range", "min", "0.52", "max", "1", "step", "0.01", "name", "livenessMinScore", 1, "demo-range-input", "w-full", 3, "ngModelChange", "ngModel"], ["for", "crop-gallery-face", 1, "flex", "cursor-pointer", "items-start", "gap-3", "rounded-xl", "border", "border-stone-200", "bg-stone-50/70", "p-3.5", "text-xs", "transition-colors", "hover:border-stone-300", "dark:border-gray-800", "dark:bg-gray-800/40"], ["id", "crop-gallery-face", "type", "checkbox", "name", "cropFace", 1, "mt-0.5", "accent-blue-600", 3, "ngModelChange", "ngModel"], [1, "space-y-1"], [1, "block", "font-semibold", "text-stone-900", "dark:text-white"], [1, "block", "leading-relaxed", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "demo-btn-primary", "w-full"], [1, "lg:col-span-7"], [3, "captureModeChange", "filePicked", "captured", "fileInputId", "stepBadge", "title", "subtitle", "uploadTitle", "cameraFooterText", "remountKey", "captureMode"], ["type", "button", 1, "shrink-0", "rounded-lg", "px-2.5", "py-1", "text-xs", "font-medium", "text-stone-500", "transition-colors", "hover:bg-stone-100", "hover:text-stone-900", "dark:text-stone-400", "dark:hover:bg-gray-800", "dark:hover:text-white", 3, "click"], [1, "relative", "aspect-square", "w-full", "overflow-hidden", "bg-stone-100", "dark:bg-gray-800"], ["type", "button", 1, "flex", "h-full", "w-full", "flex-col", "items-center", "justify-center", "gap-1.5", "p-3", "text-center", "transition-colors", "hover:bg-stone-200/50", "dark:hover:bg-gray-800/80"], ["type", "button", 1, "flex", "items-center", "justify-between", "gap-2", "border-t", "border-stone-100", "bg-white", "px-3", "py-2", "text-left", "transition-colors", "hover:bg-stone-50", "dark:border-gray-800", "dark:bg-gray-900", "dark:hover:bg-gray-800/60", 3, "click"], [1, "text-xs", "font-semibold", "text-stone-900", "dark:text-white"], [1, "rounded-full", "bg-emerald-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-emerald-700", "dark:bg-emerald-950/60", "dark:text-emerald-300"], [1, "rounded-full", "bg-blue-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-blue-700", "dark:bg-blue-950/60", "dark:text-blue-300"], ["className", "h-full w-full object-cover", 3, "src", "alt"], ["type", "button", 1, "absolute", "right-2", "top-2", "inline-flex", "h-7", "w-7", "items-center", "justify-center", "rounded-full", "bg-stone-900/75", "text-white", "backdrop-blur-xs", "transition-colors", "hover:bg-stone-900", 3, "click"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-sm", "leading-none"], ["type", "button", 1, "flex", "h-full", "w-full", "flex-col", "items-center", "justify-center", "gap-1.5", "p-3", "text-center", "transition-colors", "hover:bg-stone-200/50", "dark:hover:bg-gray-800/80", 3, "click"], [1, "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full", 3, "ngClass"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-xl"], [1, "text-[11px]", "font-medium", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "rounded-lg", "border", "px-2.5", "py-1", "text-[11px]", "font-medium", "tabular-nums", "transition-colors", 3, "click", "ngClass"], ["type", "button", 1, "demo-btn-primary", "w-full", 3, "click"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-lg"], [1, "rounded-2xl", "border", "border-stone-200", "bg-white", "p-12", "text-center", "dark:border-gray-800", "dark:bg-gray-900"], ["role", "alert", 1, "rounded-2xl", "border", "border-red-200", "bg-white", "p-8", "text-center", "dark:border-red-900/60", "dark:bg-gray-900"], [1, "mx-auto", "mb-4", "h-12", "w-12", "animate-spin", "rounded-full", "border-2", "border-blue-600/30", "border-t-blue-600"], [1, "text-sm", "font-medium", "text-stone-600", "dark:text-stone-300"], [1, "rounded-2xl", "border", "p-6", "sm:p-8", 3, "ngClass"], [1, "mb-6", "flex", "items-center", "justify-center", "gap-4"], [1, "text-center"], [1, "mb-2", "text-2xl", "sm:text-3xl", "font-black", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mb-6", "text-sm", "text-stone-600", "dark:text-stone-400"], [1, "mb-8", "grid", "grid-cols-2", "gap-4"], [1, "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-4", "text-center", "dark:border-gray-800", "dark:bg-gray-800/50"], [1, "font-mono", "text-2xl", "font-black", "tabular-nums", "text-blue-600", "dark:text-blue-400"], [1, "mt-1", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], [1, "font-mono", "text-2xl", "font-black", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "flex", "justify-center"], [3, "secondary", "secondaryLabel", "primaryLabel"], [1, "h-20", "w-20", "overflow-hidden", "rounded-xl", "border", "border-stone-200", "dark:border-gray-700"], ["alt", "", "className", "h-full w-full object-cover", 3, "src"], [1, "flex", "h-9", "w-9", "items-center", "justify-center", "rounded-full", 3, "ngClass"], [1, "mx-auto", "mb-5", "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-full", "border", "border-red-200", "bg-red-50", "text-red-600", "dark:border-red-800", "dark:bg-red-950/50", "dark:text-red-400"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-2xl"], [1, "mb-2", "text-2xl", "font-black", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mb-8", "text-sm", "text-stone-600", "dark:text-stone-400"]], template: function FaceComparisonLivenessDemoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-demo-page-shell");
        \u0275\u0275template(1, FaceComparisonLivenessDemoComponent_Conditional_1_Template, 1, 0, "div", 0)(2, FaceComparisonLivenessDemoComponent_Conditional_2_Template, 7, 13);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.authChecked ? 1 : 2);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      FormsModule,
      DefaultValueAccessor,
      RangeValueAccessor,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgModel,
      TranslocoModule,
      TranslocoPipe,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoStepPillsComponent,
      DemoCapturePanelComponent,
      DemoRasterImageComponent,
      DemoResultActionsComponent,
      DemoSandboxResultBannerComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n.smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .material-symbols-outlined[_ngcontent-%COMP%] {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scan-line[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: _ngcontent-%COMP%_demoScanAnim 3s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .blueprint-grid[_ngcontent-%COMP%] {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-cta[_ngcontent-%COMP%] {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-primary[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ring-frost[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ambient[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-frost[_ngcontent-%COMP%] {\n  border-color: var(--frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanning-ring[_ngcontent-%COMP%] {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-low[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-high[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-lowest[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-error-container\\/20[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface-variant[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-primary-container[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-primary[_ngcontent-%COMP%] {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-error[_ngcontent-%COMP%] {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/30[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/15[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/10[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .placeholder-on-surface-variant\\/50[_ngcontent-%COMP%]::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:bg-surface-container[_ngcontent-%COMP%]:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .focus\\:border-primary\\/60[_ngcontent-%COMP%]:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:border-primary\\/40[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .ring-primary-20[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-10[_ngcontent-%COMP%] {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-liveness[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle--on[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--decrypt[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-callout[_ngcontent-%COMP%] {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-tolerance[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%], \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%] {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.dark[_ngcontent-%COMP%]   .human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FaceComparisonLivenessDemoComponent, [{
    type: Component,
    args: [{ selector: "app-face-comparison-liveness-demo", standalone: true, imports: [
      CommonModule,
      FormsModule,
      TranslocoModule,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoStepPillsComponent,
      DemoCapturePanelComponent,
      DemoRasterImageComponent,
      DemoResultActionsComponent,
      DemoSandboxResultBannerComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<app-demo-page-shell>
    @if (!authChecked) {
        <div class="h-60 rounded-2xl bg-stone-200/70 animate-pulse dark:bg-gray-800"></div>
    } @else {
        <app-demo-stage-hero
            [eyebrow]="'smartEnrollDemos.demoStage.comparison' | transloco"
            [title]="
                (step === 1
                    ? 'smartEnrollDemos.faceComparisonLiveness.headlineSource'
                    : step === 2
                      ? 'smartEnrollDemos.faceComparisonLiveness.headlineTarget'
                      : 'smartEnrollDemos.faceComparisonLiveness.headlineAnalysis'
                ) | transloco
            "
            [subtitle]="
                (step === 1
                    ? 'smartEnrollDemos.faceComparisonLiveness.sourcePara1'
                    : step === 2
                      ? 'smartEnrollDemos.faceComparisonLiveness.targetPara1'
                      : isLoading
                        ? 'smartEnrollDemos.faceComparisonLiveness.subLoading'
                        : result
                          ? 'smartEnrollDemos.faceComparisonLiveness.subResult'
                          : 'smartEnrollDemos.faceComparisonLiveness.subProcessing'
                ) | transloco
            "
        />

        <app-demo-step-pills [labels]="stepLabels" [currentStep]="step" ariaLabel="Progress" />

        @if (step === 1 || step === 2) {
            <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                <!-- Left Column: Biometric Pair Slots + Threshold & Crop Configuration -->
                <section class="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 lg:col-span-5 dark:border-gray-800 dark:bg-gray-900">
                    <header class="flex items-start justify-between gap-3">
                        <div>
                            <h3 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                {{ 'smartEnrollDemos.faceComparisonLiveness.pairSectionTitle' | transloco }}
                            </h3>
                            <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                {{ 'smartEnrollDemos.faceComparisonLiveness.pairSectionSubtitle' | transloco }}
                            </p>
                        </div>
                        @if (source.b64 || target.b64) {
                            <button
                                type="button"
                                (click)="reset()"
                                class="shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-gray-800 dark:hover:text-white"
                            >
                                {{ 'smartEnrollDemos.faceComparisonLiveness.resetPair' | transloco }}
                            </button>
                        }
                    </header>

                    <!-- Source & Target Thumbnails -->
                    <div class="grid grid-cols-2 gap-3">
                        @for (
                            slotDef of [
                                { data: source, key: 'source', label: 'smartEnrollDemos.faceComparisonLiveness.slotSource', stepNum: 1 },
                                { data: target, key: 'target', label: 'smartEnrollDemos.faceComparisonLiveness.slotTarget', stepNum: 2 }
                            ];
                            track slotDef.key
                        ) {
                            @let isActiveSlot = currentSlot === slotDef.key;
                            <div
                                class="flex flex-col overflow-hidden rounded-xl border transition-all"
                                [ngClass]="
                                    highlightSlot === slotDef.key
                                        ? 'border-emerald-500 ring-2 ring-emerald-500/25'
                                        : isActiveSlot
                                          ? 'border-blue-600 ring-2 ring-blue-600/15 dark:border-blue-500'
                                          : 'border-stone-200 dark:border-gray-800'
                                "
                            >
                                <div class="relative aspect-square w-full overflow-hidden bg-stone-100 dark:bg-gray-800">
                                    @if (slotDef.data.preview) {
                                        <app-demo-raster-image
                                            [src]="slotDef.data.preview"
                                            [alt]="slotDef.label | transloco"
                                            className="h-full w-full object-cover"
                                        />
                                        <button
                                            type="button"
                                            (click)="clearSlot($any(slotDef.key))"
                                            [attr.aria-label]="'smartEnrollDemos.faceComparisonLiveness.replacePhoto' | transloco"
                                            class="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-stone-900/75 text-white backdrop-blur-xs transition-colors hover:bg-stone-900"
                                        >
                                            <span class="material-symbols-outlined text-sm leading-none" aria-hidden="true">close</span>
                                        </button>
                                    } @else {
                                        <button
                                            type="button"
                                            (click)="selectSlot($any(slotDef.key))"
                                            class="flex h-full w-full flex-col items-center justify-center gap-1.5 p-3 text-center transition-colors hover:bg-stone-200/50 dark:hover:bg-gray-800/80"
                                        >
                                            <span
                                                class="flex h-10 w-10 items-center justify-center rounded-full"
                                                [ngClass]="
                                                    isActiveSlot
                                                        ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400'
                                                        : 'bg-stone-200/80 text-stone-400 dark:bg-gray-700'
                                                "
                                            >
                                                <span class="material-symbols-outlined text-xl" aria-hidden="true">person</span>
                                            </span>
                                            <span class="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                                                {{ (isActiveSlot ? 'smartEnrollDemos.faceComparisonLiveness.statusActive' : 'smartEnrollDemos.faceComparisonLiveness.statusPending') | transloco }}
                                            </span>
                                        </button>
                                    }
                                </div>

                                <button
                                    type="button"
                                    (click)="selectSlot($any(slotDef.key))"
                                    class="flex items-center justify-between gap-2 border-t border-stone-100 bg-white px-3 py-2 text-left transition-colors hover:bg-stone-50 dark:border-gray-800 dark:bg-gray-900 dark:hover:bg-gray-800/60"
                                >
                                    <span class="text-xs font-semibold text-stone-900 dark:text-white">
                                        {{ slotDef.stepNum }}. {{ slotDef.label | transloco }}
                                    </span>
                                    @if (slotDef.data.preview) {
                                        <span class="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                                            {{ 'smartEnrollDemos.faceComparisonLiveness.statusCaptured' | transloco }}
                                        </span>
                                    } @else if (isActiveSlot) {
                                        <span class="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                                            {{ 'smartEnrollDemos.faceComparisonLiveness.statusActive' | transloco }}
                                        </span>
                                    }
                                </button>
                            </div>
                        }
                    </div>

                    <!-- Threshold Controls -->
                    <div class="space-y-4 border-t border-stone-100 pt-5 dark:border-gray-800">
                        <div>
                            <div class="mb-2 flex items-center justify-between gap-2">
                                <label class="text-xs font-semibold text-stone-800 dark:text-stone-200" for="compare-min-score">
                                    {{ 'smartEnrollDemos.faceComparisonLiveness.compareMinScoreLabel' | transloco }}
                                </label>
                                <span class="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                                    {{ compareMinScore.toFixed(2) }}
                                </span>
                            </div>
                            <input
                                id="compare-min-score"
                                type="range"
                                min="0.60"
                                max="0.95"
                                step="0.01"
                                [(ngModel)]="compareMinScore"
                                name="compareMinScore"
                                class="demo-range-input w-full"
                            />
                            <div class="mt-3 flex flex-wrap gap-1.5">
                                @for (preset of thresholdPresets; track preset.value) {
                                    <button
                                        type="button"
                                        (click)="setThresholdPreset(preset.value)"
                                        class="rounded-lg border px-2.5 py-1 text-[11px] font-medium tabular-nums transition-colors"
                                        [ngClass]="
                                            compareMinScore === preset.value
                                                ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-300'
                                                : 'border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300'
                                        "
                                    >
                                        {{ preset.labelKey | transloco }} \xB7 {{ preset.value.toFixed(2) }}
                                    </button>
                                }
                            </div>
                        </div>

                        <div class="border-t border-stone-100 pt-4 dark:border-gray-800">
                            <div class="mb-2 flex items-center justify-between gap-2">
                                <label class="text-xs font-semibold text-stone-800 dark:text-stone-200" for="liveness-min-score">
                                    {{ 'smartEnrollDemos.faceComparisonLiveness.livenessMinScoreLabel' | transloco }}
                                </label>
                                <span class="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                                    {{ livenessMinScore.toFixed(2) }}
                                </span>
                            </div>
                            <input
                                id="liveness-min-score"
                                type="range"
                                min="0.52"
                                max="1"
                                step="0.01"
                                [(ngModel)]="livenessMinScore"
                                name="livenessMinScore"
                                class="demo-range-input w-full"
                            />
                        </div>

                        <label
                            for="crop-gallery-face"
                            class="flex cursor-pointer items-start gap-3 rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 text-xs transition-colors hover:border-stone-300 dark:border-gray-800 dark:bg-gray-800/40"
                        >
                            <input id="crop-gallery-face" type="checkbox" class="mt-0.5 accent-blue-600" [(ngModel)]="cropFace" name="cropFace" />
                            <span class="space-y-1">
                                <span class="block font-semibold text-stone-900 dark:text-white">{{ 'smartEnrollDemos.faceComparisonLiveness.cropCheckboxTitle' | transloco }}</span>
                                <span class="block leading-relaxed text-stone-500 dark:text-stone-400">{{ 'smartEnrollDemos.faceComparisonLiveness.cropCheckboxBody' | transloco }}</span>
                            </span>
                        </label>
                    </div>

                    @if (source.b64 && target.b64) {
                        <button
                            type="button"
                            (click)="runComparison(source.b64, target.b64)"
                            class="demo-btn-primary w-full"
                        >
                            <span class="material-symbols-outlined text-lg" aria-hidden="true">compare</span>
                            {{ 'smartEnrollDemos.faceComparisonLiveness.runCompare' | transloco }}
                        </button>
                    }
                </section>

                <!-- Right Column: Compact Upload-First Capture Panel -->
                <div class="lg:col-span-7">
                    <app-demo-capture-panel
                        [fileInputId]="currentSlot === 'source' ? 'cwl-source-file' : 'cwl-target-file'"
                        [stepBadge]="'0' + step"
                        [title]="(step === 1 ? 'smartEnrollDemos.faceComparisonLiveness.headlineSource' : 'smartEnrollDemos.faceComparisonLiveness.headlineTarget') | transloco"
                        [subtitle]="'smartEnrollDemos.faceComparisonLiveness.chooseOneDescription' | transloco"
                        [uploadTitle]="'smartEnrollDemos.faceComparisonLiveness.uploadPrimary' | transloco"
                        [cameraFooterText]="(step === 1 ? 'smartEnrollDemos.faceComparisonLiveness.cameraSubtitleSource' : 'smartEnrollDemos.faceComparisonLiveness.cameraSubtitleTarget') | transloco"
                        [remountKey]="step"
                        [(captureMode)]="captureMode"
                        (filePicked)="onFilePicked($event)"
                        (captured)="onCapture($event)"
                    />
                </div>
            </div>
        }

        @if (step === 3) {
            <div class="mx-auto w-full max-w-2xl">
                @if (isLoading) {
                    <div class="rounded-2xl border border-stone-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-gray-900">
                        <div class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-2 border-blue-600/30 border-t-blue-600"></div>
                        <p class="text-sm font-medium text-stone-600 dark:text-stone-300">{{ 'smartEnrollDemos.faceComparisonLiveness.analyzing' | transloco }}</p>
                    </div>
                } @else if (result) {
                    <app-demo-sandbox-result-banner />
                    <div
                        class="rounded-2xl border p-6 sm:p-8"
                        [ngClass]="
                            isVerified()
                                ? 'border-emerald-200 bg-white dark:border-emerald-800/60 dark:bg-gray-900'
                                : 'border-red-200 bg-white dark:border-red-800/60 dark:bg-gray-900'
                        "
                    >
                        @if (source.preview && target.preview) {
                            <div class="mb-6 flex items-center justify-center gap-4">
                                <div class="h-20 w-20 overflow-hidden rounded-xl border border-stone-200 dark:border-gray-700">
                                    <app-demo-raster-image [src]="source.preview" alt="" className="h-full w-full object-cover" />
                                </div>
                                <div
                                    class="flex h-9 w-9 items-center justify-center rounded-full"
                                    [ngClass]="
                                        isVerified()
                                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                            : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                                    "
                                >
                                    <span class="material-symbols-outlined text-lg" aria-hidden="true">{{ isVerified() ? 'check' : 'close' }}</span>
                                </div>
                                <div class="h-20 w-20 overflow-hidden rounded-xl border border-stone-200 dark:border-gray-700">
                                    <app-demo-raster-image [src]="target.preview" alt="" className="h-full w-full object-cover" />
                                </div>
                            </div>
                        }

                        <div class="text-center">
                            <h2 class="mb-2 text-2xl sm:text-3xl font-black tracking-tight text-stone-900 dark:text-white">
                                @if (isVerified()) {
                                    {{ 'smartEnrollDemos.faceComparisonLiveness.titleVerified' | transloco }}
                                } @else if (!result.match) {
                                    {{ 'smartEnrollDemos.faceComparisonLiveness.titleFaceMismatch' | transloco }}
                                } @else if (result.livenessSkipped) {
                                    {{ 'smartEnrollDemos.faceComparisonLiveness.titleLivenessNotRun' | transloco }}
                                } @else {
                                    {{ 'smartEnrollDemos.faceComparisonLiveness.titleLivenessBelow' | transloco }}
                                }
                            </h2>
                            <p class="mb-6 text-sm text-stone-600 dark:text-stone-400">{{ resultMessage() }}</p>
                        </div>

                        <div class="mb-8 grid grid-cols-2 gap-4">
                            <div class="rounded-xl border border-stone-200 bg-stone-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
                                <p class="font-mono text-2xl font-black tabular-nums text-blue-600 dark:text-blue-400">{{ (result.score * 100).toFixed(1) }}%</p>
                                <p class="mt-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                    {{ 'smartEnrollDemos.faceComparisonLiveness.similarityMin' | transloco: { score: (result.threshold ?? compareMinScore).toFixed(2) } }}
                                </p>
                            </div>
                            <div class="rounded-xl border border-stone-200 bg-stone-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
                                <p class="font-mono text-2xl font-black tabular-nums text-stone-900 dark:text-white">{{ result.livenessScore != null ? (result.livenessScore * 100).toFixed(1) + '%' : '\u2014' }}</p>
                                <p class="mt-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                    {{ 'smartEnrollDemos.faceComparisonLiveness.livenessMin' | transloco: { score: livenessMinScore.toFixed(2) } }}
                                </p>
                            </div>
                        </div>

                        <div class="flex justify-center">
                            <app-demo-result-actions
                                [secondaryLabel]="'smartEnrollDemos.faceComparisonLiveness.tryAgain' | transloco"
                                [primaryLabel]="'smartEnrollDemos.common.backToDemos' | transloco"
                                (secondary)="reset()"
                            />
                        </div>
                    </div>
                } @else if (error) {
                    <div role="alert" class="rounded-2xl border border-red-200 bg-white p-8 text-center dark:border-red-900/60 dark:bg-gray-900">
                        <div class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600 dark:border-red-800 dark:bg-red-950/50 dark:text-red-400">
                            <span class="material-symbols-outlined text-2xl" aria-hidden="true">error</span>
                        </div>
                        <h2 class="mb-2 text-2xl font-black tracking-tight text-stone-900 dark:text-white">
                            {{ 'smartEnrollDemos.faceComparisonLiveness.errorResultTitle' | transloco }}
                        </h2>
                        <p class="mb-8 text-sm text-stone-600 dark:text-stone-400">{{ error }}</p>
                        <div class="flex justify-center">
                            <app-demo-result-actions
                                [secondaryLabel]="'smartEnrollDemos.faceComparisonLiveness.tryAgain' | transloco"
                                [primaryLabel]="'smartEnrollDemos.common.backToDemos' | transloco"
                                (secondary)="reset()"
                            />
                        </div>
                    </div>
                }
            </div>
        }
    }
</app-demo-page-shell>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-enroll/demos/styles/_demos-theme.scss */\n.smart-enroll-demos {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos .material-symbols-outlined {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos .glass-panel-dark {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos .scan-line {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: demoScanAnim 3s linear infinite;\n}\n@keyframes demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos .scanner-corner-tl,\n.smart-enroll-demos .scanner-corner-tr,\n.smart-enroll-demos .scanner-corner-bl,\n.smart-enroll-demos .scanner-corner-br {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos .scanner-corner-tl {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-tr {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-bl {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-br {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .blueprint-grid {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos .bg-primary-cta {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos .demo-btn-primary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos .demo-btn-primary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-primary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-primary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .demo-btn-secondary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos .demo-btn-secondary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-secondary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-secondary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .shadow-primary {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos .shadow-ring-frost {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos .shadow-ambient {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos .border-frost {\n  border-color: var(--frost);\n}\n.smart-enroll-demos .scanning-ring {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos .bg-surface {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos .bg-surface-container {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .bg-surface-container-low {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .bg-surface-container-high {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .bg-surface-container-lowest {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos .bg-error-container\\/20 {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos .text-on-surface {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos .text-on-surface-variant {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .text-on-primary-container {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos .text-primary {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .text-error {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos .border-outline-variant\\/20 {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos .border-outline-variant\\/30 {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos .border-outline-variant\\/15 {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos .border-outline-variant\\/10 {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos .border-error\\/20 {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos .border-error {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos .placeholder-on-surface-variant\\/50::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos .hover\\:bg-surface-container:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .focus\\:border-primary\\/60:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos .hover\\:border-primary\\/40:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos .ring-primary-20 {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos .bg-primary-10 {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos .selected-liveness {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .human-id-liveness-toggle:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos .human-id-liveness-toggle--on {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon--on {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--decrypt {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track--on {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-callout {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .selected-tolerance {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos .demo-range-input {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos .demo-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos .demo-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos .demo-range-input {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-input {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos .demo-input::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos .demo-input:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark .smart-enroll-demos {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .glass-panel-dark {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark .smart-enroll-demos .demo-btn-primary {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark .smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark .smart-enroll-demos .demo-btn-secondary {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark .smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark .smart-enroll-demos input[type=date] {\n  color-scheme: dark;\n}\n.dark .smart-enroll-demos input[type=date]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark .smart-enroll-demos .demo-range-input {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark .smart-enroll-demos .demo-input {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark .smart-enroll-demos .demo-input::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark .smart-enroll-demos .demo-input:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark .smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub .demo-card,\n.human-authn-demos-hub .demo-card {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub .demo-card:hover,\n.human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark .smart-enroll-demos-hub .demo-card:hover,\n.dark .human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FaceComparisonLivenessDemoComponent, { className: "FaceComparisonLivenessDemoComponent", filePath: "src/app/modules/smart-enroll/demos/pages/face-comparison-liveness/face-comparison-liveness-demo.component.ts", lineNumber: 53 });
})();
export {
  FaceComparisonLivenessDemoComponent
};
//# sourceMappingURL=chunk-U4453W4G.js.map
