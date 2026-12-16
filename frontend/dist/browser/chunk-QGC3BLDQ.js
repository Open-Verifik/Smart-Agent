import {
  DemoScannerShellComponent,
  FaceGuidedCameraComponent
} from "./chunk-A67ANJUH.js";
import {
  DemoRasterImageComponent
} from "./chunk-X6WYFOS7.js";
import {
  DemoResultActionsComponent
} from "./chunk-O5WV4RAY.js";
import {
  BiometricsDemoApiService,
  DEFAULT_FACE_COMPARE_MIN_SCORE,
  DemoPageShellComponent,
  DemoStageHeroComponent,
  fileToBase64,
  parseFaceCompareResult
} from "./chunk-2ISPVPJG.js";
import "./chunk-P3OAUBJ5.js";
import "./chunk-SMRM7GCJ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  RangeValueAccessor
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
  CommonModule,
  Component,
  NgClass,
  ViewChild,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵqueryRefresh,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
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
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-ZLFIHVQ6.js";
import {
  __async
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/demos/pages/face-comparison/face-comparison-demo.component.ts
var _c0 = ["sourceFileInput"];
var _c1 = ["targetFileInput"];
var _c2 = (a0) => ({ data: a0, key: "source", label: "smartEnrollDemos.faceComparison.slotSource", stepNum: 1 });
var _c3 = (a0) => ({ data: a0, key: "target", label: "smartEnrollDemos.faceComparison.slotTarget", stepNum: 2 });
var _c4 = (a0, a1) => [a0, a1];
var _c5 = (a0) => [a0];
var _c6 = (a0) => ({ score: a0 });
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.value;
function _forTrack2($index, $item) {
  return this.step;
}
function FaceComparisonDemoComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 2);
  }
}
function FaceComparisonDemoComponent_Conditional_2_For_6_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
function FaceComparisonDemoComponent_Conditional_2_For_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const stepNum_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate1(" ", stepNum_r1, " ");
  }
}
function FaceComparisonDemoComponent_Conditional_2_For_6_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 11);
  }
}
function FaceComparisonDemoComponent_Conditional_2_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0)(1)(2);
    \u0275\u0275elementStart(3, "div", 5)(4, "div", 8)(5, "span", 9);
    \u0275\u0275template(6, FaceComparisonDemoComponent_Conditional_2_For_6_Conditional_6_Template, 2, 0, "span", 10)(7, FaceComparisonDemoComponent_Conditional_2_For_6_Conditional_7_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, FaceComparisonDemoComponent_Conditional_2_For_6_Conditional_11_Template, 1, 0, "span", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const label_r2 = ctx.$implicit;
    const \u0275$index_14_r3 = ctx.$index;
    const ctx_r3 = \u0275\u0275nextContext(2);
    const stepNum_r5 = \u0275\u0275storeLet(\u0275$index_14_r3 + 1);
    const isDone_r6 = ctx_r3.step > stepNum_r5;
    const isCurrent_r7 = ctx_r3.step === stepNum_r5;
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", isCurrent_r7 ? "border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900" : isDone_r6 ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300" : "border-stone-200 bg-white text-stone-500 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-400");
    \u0275\u0275attribute("aria-current", isCurrent_r7 ? "step" : null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(isDone_r6 ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 6, label_r2));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275$index_14_r3 < 2 ? 11 : -1);
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.reset());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.faceComparison.resetPair"), " ");
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "app-demo-raster-image", 46);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "button", 47);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275listener("click", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Conditional_3_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r11);
      const slotDef_r12 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.clearSlot(slotDef_r12.key));
    });
    \u0275\u0275elementStart(4, "span", 10);
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const slotDef_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", slotDef_r12.data.preview)("alt", \u0275\u0275pipeBind1(1, 3, slotDef_r12.label));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 5, "smartEnrollDemos.faceComparison.replacePhoto"));
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const slotDef_r12 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.selectSlot(slotDef_r12.key));
    });
    \u0275\u0275elementStart(1, "span", 49)(2, "span", 50);
    \u0275\u0275text(3, "person");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 51);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const isActiveSlot_r14 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", isActiveSlot_r14 ? "bg-blue-600/10 text-blue-600 dark:text-blue-400" : "bg-stone-200/80 text-stone-400 dark:bg-gray-700");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, isActiveSlot_r14 ? "smartEnrollDemos.faceComparison.statusActive" : "smartEnrollDemos.faceComparison.statusPending"), " ");
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.faceComparison.statusCaptured"), " ");
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.faceComparison.statusActive"), " ");
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 18)(2, "div", 40);
    \u0275\u0275template(3, FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Conditional_3_Template, 6, 7)(4, FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Conditional_4_Template, 7, 4, "button", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 42);
    \u0275\u0275listener("click", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Template_button_click_5_listener() {
      const slotDef_r12 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.selectSlot(slotDef_r12.key));
    });
    \u0275\u0275elementStart(6, "span", 43);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Conditional_9_Template, 3, 3, "span", 44)(10, FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Conditional_10_Template, 3, 3, "span", 45);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const slotDef_r12 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    const isActiveSlot_r15 = \u0275\u0275storeLet(ctx_r3.currentSlot === slotDef_r12.key);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.highlightSlot === slotDef_r12.key ? "border-emerald-500 ring-2 ring-emerald-500/25" : isActiveSlot_r15 ? "border-blue-600 ring-2 ring-blue-600/15 dark:border-blue-500" : "border-stone-200 dark:border-gray-800");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(slotDef_r12.data.preview ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", slotDef_r12.stepNum, ". ", \u0275\u0275pipeBind1(8, 6, slotDef_r12.label), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(slotDef_r12.data.preview ? 9 : isActiveSlot_r15 ? 10 : -1);
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_24_Template_button_click_0_listener() {
      const preset_r17 = \u0275\u0275restoreView(_r16).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.setThresholdPreset(preset_r17.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r17 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r3.compareMinScore === preset_r17.value ? "border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-300" : "border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 3, preset_r17.labelKey), " \xB7 ", preset_r17.value.toFixed(2), " ");
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275listener("click", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.runComparison(ctx_r3.source.b64, ctx_r3.target.b64));
    });
    \u0275\u0275elementStart(1, "span", 54);
    \u0275\u0275text(2, "compare");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "smartEnrollDemos.faceComparison.runCompare"), " ");
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 55);
    \u0275\u0275listener("dragover", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_52_Template_label_dragover_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onDragOver($event));
    })("dragleave", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_52_Template_label_dragleave_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onDragLeave($event));
    })("drop", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_52_Template_label_drop_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onFileDrop($event));
    });
    \u0275\u0275elementStart(1, "div", 56)(2, "span", 57);
    \u0275\u0275text(3, "add_photo_alternate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 58);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 59);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 60)(11, "span", 61);
    \u0275\u0275text(12, "folder_open");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 62)(16, "span", 63);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 64);
    \u0275\u0275listener("click", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_52_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.setCaptureMode("camera"));
    });
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("for", ctx_r3.currentSlot === "source" ? "face-cmp-source-file" : "face-cmp-target-file")("ngClass", ctx_r3.isDragging ? "border-blue-600 bg-blue-50/70 dark:bg-blue-950/30" : "border-stone-300 bg-stone-50/70 hover:border-blue-500 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-800/40 dark:hover:border-blue-500");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 7, "smartEnrollDemos.faceComparison.uploadPrimary"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 9, "smartEnrollDemos.faceComparison.dropzoneHint"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 11, "smartEnrollDemos.common.jpegPngGallery"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 13, "smartEnrollDemos.faceComparison.cameraSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 15, "smartEnrollDemos.faceComparison.tabCamera"), " \u2192 ");
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_53_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-face-guided-camera", 67);
    \u0275\u0275listener("captured", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_53_For_3_Template_app_face_guided_camera_captured_0_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.onCapture($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("fillFrame", true)("hideIdleExplainer", false)("captureSuccessFeedbackMs", 750);
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-demo-scanner-shell")(1, "div", 65);
    \u0275\u0275repeaterCreate(2, FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_53_For_3_Template, 1, 3, "app-face-guided-camera", 66, _forTrack2, true);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction1(0, _c5, ctx_r3.step));
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "section", 12)(2, "header", 13)(3, "div")(4, "h3", 14);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 15);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_10_Template, 3, 3, "button", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 17);
    \u0275\u0275repeaterCreate(12, FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_13_Template, 11, 8, "div", 18, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 19)(15, "div", 20)(16, "label", 21);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 22);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.compareMinScore, $event) || (ctx_r3.compareMinScore = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 24);
    \u0275\u0275repeaterCreate(23, FaceComparisonDemoComponent_Conditional_2_Conditional_7_For_24_Template, 3, 5, "button", 25, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(25, FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_25_Template, 5, 3, "button", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "section", 27)(27, "header", 28)(28, "div", 29)(29, "span", 30);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div")(32, "h3", 31);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "p", 32);
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 33);
    \u0275\u0275pipe(39, "transloco");
    \u0275\u0275elementStart(40, "button", 34);
    \u0275\u0275listener("click", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setCaptureMode("upload"));
    });
    \u0275\u0275elementStart(41, "span", 35);
    \u0275\u0275text(42, "upload_file");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span");
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "button", 36);
    \u0275\u0275listener("click", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setCaptureMode("camera"));
    });
    \u0275\u0275elementStart(47, "span", 35);
    \u0275\u0275text(48, "photo_camera");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "span");
    \u0275\u0275text(50);
    \u0275\u0275pipe(51, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(52, FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_52_Template, 22, 17)(53, FaceComparisonDemoComponent_Conditional_2_Conditional_7_Conditional_53_Template, 4, 2, "app-demo-scanner-shell");
    \u0275\u0275elementStart(54, "input", 37, 0);
    \u0275\u0275listener("change", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Template_input_change_54_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onFileSelected($event, "source"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "input", 38, 1);
    \u0275\u0275listener("change", function FaceComparisonDemoComponent_Conditional_2_Conditional_7_Template_input_change_56_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onFileSelected($event, "target"));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 18, "smartEnrollDemos.faceComparison.pairSectionTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 20, "smartEnrollDemos.faceComparison.pairSectionSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.source.b64 || ctx_r3.target.b64 ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction2(38, _c4, \u0275\u0275pureFunction1(34, _c2, ctx_r3.source), \u0275\u0275pureFunction1(36, _c3, ctx_r3.target)));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 22, "smartEnrollDemos.faceComparison.compareMinScoreLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.compareMinScore.toFixed(2), " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.compareMinScore);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.thresholdPresets);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.source.b64 && ctx_r3.target.b64 ? 25 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" 0", ctx_r3.step, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 24, ctx_r3.step === 1 ? "smartEnrollDemos.faceComparison.headlineSource" : "smartEnrollDemos.faceComparison.headlineTarget"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 26, "smartEnrollDemos.faceComparison.chooseOneDescription"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(39, 28, "smartEnrollDemos.faceComparison.captureMethodAria"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r3.captureMode === "upload" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white" : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r3.captureMode === "upload");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(45, 30, "smartEnrollDemos.faceComparison.tabUpload"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r3.captureMode === "camera" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white" : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r3.captureMode === "camera");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(51, 32, "smartEnrollDemos.faceComparison.tabCamera"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.captureMode === "upload" ? 52 : 53);
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275element(1, "div", 71);
    \u0275\u0275elementStart(2, "p", 72);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "smartEnrollDemos.faceComparison.analyzing"));
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_8_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73)(1, "div", 84);
    \u0275\u0275element(2, "app-demo-raster-image", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 86)(4, "span", 54);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 84);
    \u0275\u0275element(7, "app-demo-raster-image", 85);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r3.source.preview);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.result.match ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.result.match ? "check" : "close");
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r3.target.preview);
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275template(1, FaceComparisonDemoComponent_Conditional_2_Conditional_8_Conditional_2_Conditional_1_Template, 8, 4, "div", 73);
    \u0275\u0275elementStart(2, "div", 74)(3, "h2", 75);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 76);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 77)(9, "div", 78)(10, "p", 79);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 80);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 78)(16, "p", 81);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 80);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 82)(23, "app-demo-result-actions", 83);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275listener("secondary", function FaceComparisonDemoComponent_Conditional_2_Conditional_8_Conditional_2_Template_app_demo_result_actions_secondary_23_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.reset());
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_8_0;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r3.result.match ? "border-emerald-200 bg-white dark:border-emerald-800/60 dark:bg-gray-900" : "border-red-200 bg-white dark:border-red-800/60 dark:bg-gray-900");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.source.preview && ctx_r3.target.preview ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 10, ctx_r3.result.match ? "smartEnrollDemos.faceComparison.matchConfirmed" : "smartEnrollDemos.faceComparison.noMatch"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.resultMessage());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", (ctx_r3.result.score * 100).toFixed(1), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(14, 12, "smartEnrollDemos.faceComparison.similarityMin", \u0275\u0275pureFunction1(23, _c6, ((tmp_8_0 = ctx_r3.result.threshold) !== null && tmp_8_0 !== void 0 ? tmp_8_0 : ctx_r3.compareMinScore).toFixed(2))), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 15, ctx_r3.result.match ? "smartEnrollDemos.faceComparison.verdictMatch" : "smartEnrollDemos.faceComparison.verdictDiff"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 17, "smartEnrollDemos.faceComparison.verdict"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("secondaryLabel", \u0275\u0275pipeBind1(24, 19, "smartEnrollDemos.faceComparison.tryAgain"))("primaryLabel", \u0275\u0275pipeBind1(25, 21, "smartEnrollDemos.common.backToDemos"));
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 70)(1, "div", 87)(2, "span", 57);
    \u0275\u0275text(3, "error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h2", 88);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 89);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 82)(10, "app-demo-result-actions", 83);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275listener("secondary", function FaceComparisonDemoComponent_Conditional_2_Conditional_8_Conditional_3_Template_app_demo_result_actions_secondary_10_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.reset());
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "smartEnrollDemos.faceComparison.errorResultTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.error);
    \u0275\u0275advance(2);
    \u0275\u0275property("secondaryLabel", \u0275\u0275pipeBind1(11, 6, "smartEnrollDemos.faceComparison.tryAgain"))("primaryLabel", \u0275\u0275pipeBind1(12, 8, "smartEnrollDemos.common.backToDemos"));
  }
}
function FaceComparisonDemoComponent_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275template(1, FaceComparisonDemoComponent_Conditional_2_Conditional_8_Conditional_1_Template, 5, 3, "div", 68)(2, FaceComparisonDemoComponent_Conditional_2_Conditional_8_Conditional_2_Template, 26, 25, "div", 69)(3, FaceComparisonDemoComponent_Conditional_2_Conditional_8_Conditional_3_Template, 13, 10, "div", 70);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.isLoading ? 1 : ctx_r3.result ? 2 : ctx_r3.error ? 3 : -1);
  }
}
function FaceComparisonDemoComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-demo-stage-hero", 3);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementStart(4, "nav", 4);
    \u0275\u0275repeaterCreate(5, FaceComparisonDemoComponent_Conditional_2_For_6_Template, 12, 8, "div", 5, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, FaceComparisonDemoComponent_Conditional_2_Conditional_7_Template, 58, 41, "div", 6)(8, FaceComparisonDemoComponent_Conditional_2_Conditional_8_Template, 4, 1, "div", 7);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("eyebrow", \u0275\u0275pipeBind1(1, 5, "smartEnrollDemos.demoStage.comparison"))("title", \u0275\u0275pipeBind1(2, 7, ctx_r3.step === 1 ? "smartEnrollDemos.faceComparison.headlineSource" : ctx_r3.step === 2 ? "smartEnrollDemos.faceComparison.headlineTarget" : "smartEnrollDemos.faceComparison.headlineAnalysis"))("subtitle", \u0275\u0275pipeBind1(3, 9, ctx_r3.step === 1 ? "smartEnrollDemos.faceComparison.subIdleSource" : ctx_r3.step === 2 ? "smartEnrollDemos.faceComparison.subIdleTarget" : ctx_r3.isLoading ? "smartEnrollDemos.faceComparison.subLoading" : ctx_r3.result ? "smartEnrollDemos.faceComparison.subResult" : "smartEnrollDemos.faceComparison.subProcessing"));
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r3.stepLabels);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.step === 1 || ctx_r3.step === 2 ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.step === 3 ? 8 : -1);
  }
}
var emptySlot = () => ({ preview: null, b64: null });
var FaceComparisonDemoComponent = class _FaceComparisonDemoComponent {
  constructor() {
    this.defaultMinScore = DEFAULT_FACE_COMPARE_MIN_SCORE;
    this.thresholdPresets = [
      { labelKey: "smartEnrollDemos.faceComparison.presetRelaxed", value: 0.65 },
      { labelKey: "smartEnrollDemos.faceComparison.presetStandard", value: 0.7 },
      { labelKey: "smartEnrollDemos.faceComparison.presetBalanced", value: 0.75 },
      { labelKey: "smartEnrollDemos.faceComparison.presetStrict", value: 0.85 }
    ];
    this.stepLabels = [
      "smartEnrollDemos.faceComparison.stepSource",
      "smartEnrollDemos.faceComparison.stepTarget",
      "smartEnrollDemos.faceComparison.stepAnalyze"
    ];
    this.authChecked = false;
    this.step = 1;
    this.captureMode = "upload";
    this.isDragging = false;
    this.source = emptySlot();
    this.target = emptySlot();
    this.isLoading = false;
    this.result = null;
    this.error = null;
    this.compareMinScore = DEFAULT_FACE_COMPARE_MIN_SCORE;
    this.highlightSlot = null;
    this._api = inject(BiometricsDemoApiService);
    this._cdr = inject(ChangeDetectorRef);
    this._router = inject(Router);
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
  setCaptureMode(mode) {
    this.captureMode = mode;
    this._cdr.markForCheck();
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
  onFileSelected(event, which) {
    return __async(this, null, function* () {
      const input = event.target;
      const file = input.files?.[0];
      if (!file)
        return;
      yield this._applyImageFile(which, file);
      input.value = "";
    });
  }
  onDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!this.isDragging) {
      this.isDragging = true;
      this._cdr.markForCheck();
    }
  }
  onDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    if (this.isDragging) {
      this.isDragging = false;
      this._cdr.markForCheck();
    }
  }
  onFileDrop(event) {
    return __async(this, null, function* () {
      event.preventDefault();
      event.stopPropagation();
      this.isDragging = false;
      const file = event.dataTransfer?.files?.[0];
      if (file && file.type.startsWith("image/")) {
        yield this._applyImageFile(this.currentSlot, file);
      }
      this._cdr.markForCheck();
    });
  }
  _applyImageFile(which, file) {
    return __async(this, null, function* () {
      const b64 = yield fileToBase64(file);
      this.applyCapturedSlot(which, { preview: URL.createObjectURL(file), b64 });
    });
  }
  runComparison(srcB64, tgtB64) {
    if (!this._api.ensureAuthenticated())
      return;
    this.step = 3;
    this.isLoading = true;
    this.error = null;
    this.result = null;
    this._cdr.markForCheck();
    this._api.compareFaces({
      gallery: [srcB64],
      probe: [tgtB64],
      compare_min_score: this.compareMinScore
    }).subscribe({
      next: (data) => {
        this.result = parseFaceCompareResult(data);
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
    this.compareMinScore = DEFAULT_FACE_COMPARE_MIN_SCORE;
    this._cdr.markForCheck();
  }
  backToDemos() {
    void this._router.navigate(["/smart-enroll/demos"]);
  }
  triggerUpload(which) {
    if (which === "source")
      this.sourceFileInput?.nativeElement.click();
    else
      this.targetFileInput?.nativeElement.click();
  }
  resultMessage() {
    if (!this.result)
      return "";
    if (this.result.message)
      return this.result.message;
    return this._transloco.translate(this.result.match ? "smartEnrollDemos.faceComparison.fallbackMatch" : "smartEnrollDemos.faceComparison.fallbackNoMatch");
  }
  static {
    this.\u0275fac = function FaceComparisonDemoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FaceComparisonDemoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FaceComparisonDemoComponent, selectors: [["app-face-comparison-demo"]], viewQuery: function FaceComparisonDemoComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
        \u0275\u0275viewQuery(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.sourceFileInput = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.targetFileInput = _t.first);
      }
    }, decls: 3, vars: 1, consts: [["sourceFileInput", ""], ["targetFileInput", ""], [1, "h-60", "rounded-2xl", "bg-stone-200/70", "animate-pulse", "dark:bg-gray-800"], [3, "eyebrow", "title", "subtitle"], ["aria-label", "Progreso", 1, "mb-2", "flex", "items-center", "justify-center", "gap-2", "sm:gap-4"], [1, "flex", "items-center", "gap-2", "sm:gap-3"], [1, "grid", "grid-cols-1", "items-start", "gap-6", "lg:grid-cols-12"], [1, "mx-auto", "w-full", "max-w-2xl"], [1, "flex", "items-center", "gap-2", "rounded-full", "border", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-colors", 3, "ngClass"], [1, "inline-flex", "h-4", "w-4", "items-center", "justify-center", "rounded-full", "text-[11px]", "font-bold"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-sm", "leading-none"], ["aria-hidden", "true", 1, "hidden", "h-px", "w-6", "bg-stone-300", "dark:bg-gray-700", "sm:block"], [1, "flex", "flex-col", "gap-5", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-5", "sm:p-6", "lg:col-span-5", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "shrink-0", "rounded-lg", "px-2.5", "py-1", "text-xs", "font-medium", "text-stone-500", "transition-colors", "hover:bg-stone-100", "hover:text-stone-900", "dark:text-stone-400", "dark:hover:bg-gray-800", "dark:hover:text-white"], [1, "grid", "grid-cols-2", "gap-3"], [1, "flex", "flex-col", "overflow-hidden", "rounded-xl", "border", "transition-all", 3, "ngClass"], [1, "border-t", "border-stone-100", "pt-5", "dark:border-gray-800"], [1, "mb-2", "flex", "items-center", "justify-between", "gap-2"], ["for", "compare-min-score", 1, "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-200"], [1, "rounded-md", "bg-blue-50", "px-2", "py-0.5", "font-mono", "text-xs", "font-bold", "tabular-nums", "text-blue-700", "dark:bg-blue-950/60", "dark:text-blue-300"], ["id", "compare-min-score", "type", "range", "min", "0.60", "max", "0.95", "step", "0.01", "name", "compareMinScore", 1, "demo-range-input", "w-full", 3, "ngModelChange", "ngModel"], [1, "mt-3", "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "rounded-lg", "border", "px-2.5", "py-1", "text-[11px]", "font-medium", "tabular-nums", "transition-colors", 3, "ngClass"], ["type", "button", 1, "demo-btn-primary", "w-full"], [1, "flex", "flex-col", "gap-5", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-5", "sm:p-6", "lg:col-span-7", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-center", "sm:justify-between"], [1, "flex", "items-center", "gap-3"], [1, "inline-flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-stone-900", "text-xs", "font-bold", "text-white", "dark:bg-white", "dark:text-stone-900"], [1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], ["role", "group", 1, "inline-flex", "shrink-0", "rounded-xl", "border", "border-stone-200", "bg-stone-100", "p-1", "dark:border-gray-700", "dark:bg-gray-800"], ["type", "button", "id", "tab-face-upload", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-all", 3, "click", "ngClass"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-base", "leading-none"], ["type", "button", "id", "tab-face-camera", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-all", 3, "click", "ngClass"], ["id", "face-cmp-source-file", "type", "file", "accept", "image/*", 1, "sr-only", 3, "change"], ["id", "face-cmp-target-file", "type", "file", "accept", "image/*", 1, "sr-only", 3, "change"], ["type", "button", 1, "shrink-0", "rounded-lg", "px-2.5", "py-1", "text-xs", "font-medium", "text-stone-500", "transition-colors", "hover:bg-stone-100", "hover:text-stone-900", "dark:text-stone-400", "dark:hover:bg-gray-800", "dark:hover:text-white", 3, "click"], [1, "relative", "aspect-square", "w-full", "overflow-hidden", "bg-stone-100", "dark:bg-gray-800"], ["type", "button", 1, "flex", "h-full", "w-full", "flex-col", "items-center", "justify-center", "gap-1.5", "p-3", "text-center", "transition-colors", "hover:bg-stone-200/50", "dark:hover:bg-gray-800/80"], ["type", "button", 1, "flex", "items-center", "justify-between", "gap-2", "border-t", "border-stone-100", "bg-white", "px-3", "py-2", "text-left", "transition-colors", "hover:bg-stone-50", "dark:border-gray-800", "dark:bg-gray-900", "dark:hover:bg-gray-800/60", 3, "click"], [1, "text-xs", "font-semibold", "text-stone-900", "dark:text-white"], [1, "rounded-full", "bg-emerald-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-emerald-700", "dark:bg-emerald-950/60", "dark:text-emerald-300"], [1, "rounded-full", "bg-blue-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-blue-700", "dark:bg-blue-950/60", "dark:text-blue-300"], ["className", "h-full w-full object-cover", 3, "src", "alt"], ["type", "button", 1, "absolute", "right-2", "top-2", "inline-flex", "h-7", "w-7", "items-center", "justify-center", "rounded-full", "bg-stone-900/75", "text-white", "backdrop-blur-xs", "transition-colors", "hover:bg-stone-900", 3, "click"], ["type", "button", 1, "flex", "h-full", "w-full", "flex-col", "items-center", "justify-center", "gap-1.5", "p-3", "text-center", "transition-colors", "hover:bg-stone-200/50", "dark:hover:bg-gray-800/80", 3, "click"], [1, "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full", 3, "ngClass"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-xl"], [1, "text-[11px]", "font-medium", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "rounded-lg", "border", "px-2.5", "py-1", "text-[11px]", "font-medium", "tabular-nums", "transition-colors", 3, "click", "ngClass"], ["type", "button", 1, "demo-btn-primary", "w-full", 3, "click"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-lg"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-xl", "border-2", "border-dashed", "px-6", "py-10", "text-center", "transition-colors", "cursor-pointer", 3, "dragover", "dragleave", "drop", "for", "ngClass"], [1, "mb-3", "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-xl", "bg-blue-600/10", "text-blue-600", "dark:text-blue-400"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-2xl"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1", "max-w-xs", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mt-4", "inline-flex", "min-h-[40px]", "items-center", "gap-2", "rounded-xl", "border", "border-stone-300", "bg-white", "px-4", "py-2", "text-xs", "font-semibold", "text-stone-800", "shadow-2xs", "transition-colors", "dark:border-gray-600", "dark:bg-gray-800", "dark:text-white"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-base"], [1, "flex", "items-center", "justify-between", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50", "px-4", "py-3", "text-xs", "dark:border-gray-800", "dark:bg-gray-800/50"], [1, "text-stone-600", "dark:text-stone-300"], ["type", "button", 1, "shrink-0", "font-semibold", "text-blue-600", "hover:underline", "dark:text-blue-400", 3, "click"], [1, "flex", "min-h-0", "flex-1", "flex-col"], [3, "fillFrame", "hideIdleExplainer", "captureSuccessFeedbackMs"], [3, "captured", "fillFrame", "hideIdleExplainer", "captureSuccessFeedbackMs"], [1, "rounded-2xl", "border", "border-stone-200", "bg-white", "p-12", "text-center", "dark:border-gray-800", "dark:bg-gray-900"], [1, "rounded-2xl", "border", "p-6", "sm:p-8", 3, "ngClass"], [1, "rounded-2xl", "border", "border-red-200", "bg-white", "p-8", "text-center", "dark:border-red-900/60", "dark:bg-gray-900"], [1, "mx-auto", "mb-4", "h-12", "w-12", "animate-spin", "rounded-full", "border-2", "border-blue-600/30", "border-t-blue-600"], [1, "text-sm", "font-medium", "text-stone-600", "dark:text-stone-300"], [1, "mb-6", "flex", "items-center", "justify-center", "gap-4"], [1, "text-center"], [1, "mb-2", "text-2xl", "sm:text-3xl", "font-black", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mb-6", "text-sm", "text-stone-600", "dark:text-stone-400"], [1, "mb-8", "grid", "grid-cols-2", "gap-4"], [1, "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-4", "text-center", "dark:border-gray-800", "dark:bg-gray-800/50"], [1, "font-mono", "text-2xl", "font-black", "tabular-nums", "text-blue-600", "dark:text-blue-400"], [1, "mt-1", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], [1, "text-2xl", "font-black", "text-stone-900", "dark:text-white"], [1, "flex", "justify-center"], [3, "secondary", "secondaryLabel", "primaryLabel"], [1, "h-20", "w-20", "overflow-hidden", "rounded-xl", "border", "border-stone-200", "dark:border-gray-700"], ["alt", "", "className", "h-full w-full object-cover", 3, "src"], [1, "flex", "h-9", "w-9", "items-center", "justify-center", "rounded-full", 3, "ngClass"], [1, "mx-auto", "mb-5", "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-full", "border", "border-red-200", "bg-red-50", "text-red-600", "dark:border-red-800", "dark:bg-red-950/50", "dark:text-red-400"], [1, "mb-2", "text-2xl", "font-black", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mb-8", "text-sm", "text-stone-600", "dark:text-stone-400"]], template: function FaceComparisonDemoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-demo-page-shell");
        \u0275\u0275template(1, FaceComparisonDemoComponent_Conditional_1_Template, 1, 0, "div", 2)(2, FaceComparisonDemoComponent_Conditional_2_Template, 9, 11);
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
      NgControlStatus,
      NgModel,
      TranslocoModule,
      TranslocoPipe,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoRasterImageComponent,
      DemoScannerShellComponent,
      FaceGuidedCameraComponent,
      DemoResultActionsComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n.smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .material-symbols-outlined[_ngcontent-%COMP%] {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scan-line[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: _ngcontent-%COMP%_demoScanAnim 3s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .blueprint-grid[_ngcontent-%COMP%] {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-cta[_ngcontent-%COMP%] {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-primary[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ring-frost[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ambient[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-frost[_ngcontent-%COMP%] {\n  border-color: var(--frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanning-ring[_ngcontent-%COMP%] {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-low[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-high[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-lowest[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-error-container\\/20[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface-variant[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-primary-container[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-primary[_ngcontent-%COMP%] {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-error[_ngcontent-%COMP%] {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/30[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/15[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/10[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .placeholder-on-surface-variant\\/50[_ngcontent-%COMP%]::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:bg-surface-container[_ngcontent-%COMP%]:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .focus\\:border-primary\\/60[_ngcontent-%COMP%]:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:border-primary\\/40[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .ring-primary-20[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-10[_ngcontent-%COMP%] {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-liveness[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle--on[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--decrypt[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-callout[_ngcontent-%COMP%] {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-tolerance[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%], \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%] {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.dark[_ngcontent-%COMP%]   .human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FaceComparisonDemoComponent, [{
    type: Component,
    args: [{ selector: "app-face-comparison-demo", standalone: true, imports: [
      CommonModule,
      FormsModule,
      TranslocoModule,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoRasterImageComponent,
      DemoScannerShellComponent,
      FaceGuidedCameraComponent,
      DemoResultActionsComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<app-demo-page-shell>
    @if (!authChecked) {
        <div class="h-60 rounded-2xl bg-stone-200/70 animate-pulse dark:bg-gray-800"></div>
    } @else {
        <app-demo-stage-hero
            [eyebrow]="'smartEnrollDemos.demoStage.comparison' | transloco"
            [title]="
                (step === 1
                    ? 'smartEnrollDemos.faceComparison.headlineSource'
                    : step === 2
                      ? 'smartEnrollDemos.faceComparison.headlineTarget'
                      : 'smartEnrollDemos.faceComparison.headlineAnalysis'
                ) | transloco
            "
            [subtitle]="
                (step === 1
                    ? 'smartEnrollDemos.faceComparison.subIdleSource'
                    : step === 2
                      ? 'smartEnrollDemos.faceComparison.subIdleTarget'
                      : isLoading
                        ? 'smartEnrollDemos.faceComparison.subLoading'
                        : result
                          ? 'smartEnrollDemos.faceComparison.subResult'
                          : 'smartEnrollDemos.faceComparison.subProcessing'
                ) | transloco
            "
        />

        <!-- Compact 3-Step Indicator -->
        <nav aria-label="Progreso" class="mb-2 flex items-center justify-center gap-2 sm:gap-4">
            @for (label of stepLabels; track label; let i = $index) {
                @let stepNum = i + 1;
                @let isDone = step > stepNum;
                @let isCurrent = step === stepNum;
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
                    @if (i < 2) {
                        <span class="hidden h-px w-6 bg-stone-300 dark:bg-gray-700 sm:block" aria-hidden="true"></span>
                    }
                </div>
            }
        </nav>

        @if (step === 1 || step === 2) {
            <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                <!-- Left Column: Comparison Pair Slots + Threshold Settings (always pinned in Steps 1 & 2) -->
                <section class="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 lg:col-span-5 dark:border-gray-800 dark:bg-gray-900">
                    <header class="flex items-start justify-between gap-3">
                        <div>
                            <h3 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                {{ 'smartEnrollDemos.faceComparison.pairSectionTitle' | transloco }}
                            </h3>
                            <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                {{ 'smartEnrollDemos.faceComparison.pairSectionSubtitle' | transloco }}
                            </p>
                        </div>
                        @if (source.b64 || target.b64) {
                            <button
                                type="button"
                                (click)="reset()"
                                class="shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-gray-800 dark:hover:text-white"
                            >
                                {{ 'smartEnrollDemos.faceComparison.resetPair' | transloco }}
                            </button>
                        }
                    </header>

                    <!-- Source & Target Side-by-Side Thumbnails -->
                    <div class="grid grid-cols-2 gap-3">
                        @for (
                            slotDef of [
                                { data: source, key: 'source', label: 'smartEnrollDemos.faceComparison.slotSource', stepNum: 1 },
                                { data: target, key: 'target', label: 'smartEnrollDemos.faceComparison.slotTarget', stepNum: 2 }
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
                                            [attr.aria-label]="'smartEnrollDemos.faceComparison.replacePhoto' | transloco"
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
                                                {{ (isActiveSlot ? 'smartEnrollDemos.faceComparison.statusActive' : 'smartEnrollDemos.faceComparison.statusPending') | transloco }}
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
                                            {{ 'smartEnrollDemos.faceComparison.statusCaptured' | transloco }}
                                        </span>
                                    } @else if (isActiveSlot) {
                                        <span class="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                                            {{ 'smartEnrollDemos.faceComparison.statusActive' | transloco }}
                                        </span>
                                    }
                                </button>
                            </div>
                        }
                    </div>

                    <!-- Similarity Threshold Configuration -->
                    <div class="border-t border-stone-100 pt-5 dark:border-gray-800">
                        <div class="mb-2 flex items-center justify-between gap-2">
                            <label class="text-xs font-semibold text-stone-800 dark:text-stone-200" for="compare-min-score">
                                {{ 'smartEnrollDemos.faceComparison.compareMinScoreLabel' | transloco }}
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

                    @if (source.b64 && target.b64) {
                        <button
                            type="button"
                            (click)="runComparison(source.b64, target.b64)"
                            class="demo-btn-primary w-full"
                        >
                            <span class="material-symbols-outlined text-lg" aria-hidden="true">compare</span>
                            {{ 'smartEnrollDemos.faceComparison.runCompare' | transloco }}
                        </button>
                    }
                </section>

                <!-- Right Column: Focused Capture Card (Upload default, Camera optional in tab) -->
                <section class="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 lg:col-span-7 dark:border-gray-800 dark:bg-gray-900">
                    <header class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div class="flex items-center gap-3">
                            <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white dark:bg-white dark:text-stone-900">
                                0{{ step }}
                            </span>
                            <div>
                                <h3 class="text-base font-semibold text-stone-900 dark:text-white">
                                    {{ (step === 1 ? 'smartEnrollDemos.faceComparison.headlineSource' : 'smartEnrollDemos.faceComparison.headlineTarget') | transloco }}
                                </h3>
                                <p class="text-xs text-stone-500 dark:text-stone-400">
                                    {{ 'smartEnrollDemos.faceComparison.chooseOneDescription' | transloco }}
                                </p>
                            </div>
                        </div>

                        <!-- Compact Capture Method Switcher -->
                        <div
                            role="group"
                            [attr.aria-label]="'smartEnrollDemos.faceComparison.captureMethodAria' | transloco"
                            class="inline-flex shrink-0 rounded-xl border border-stone-200 bg-stone-100 p-1 dark:border-gray-700 dark:bg-gray-800"
                        >
                            <button
                                type="button"
                                id="tab-face-upload"
                                [attr.aria-pressed]="captureMode === 'upload'"
                                (click)="setCaptureMode('upload')"
                                class="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
                                [ngClass]="
                                    captureMode === 'upload'
                                        ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white'
                                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                "
                            >
                                <span class="material-symbols-outlined text-base leading-none" aria-hidden="true">upload_file</span>
                                <span>{{ 'smartEnrollDemos.faceComparison.tabUpload' | transloco }}</span>
                            </button>
                            <button
                                type="button"
                                id="tab-face-camera"
                                [attr.aria-pressed]="captureMode === 'camera'"
                                (click)="setCaptureMode('camera')"
                                class="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
                                [ngClass]="
                                    captureMode === 'camera'
                                        ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white'
                                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                "
                            >
                                <span class="material-symbols-outlined text-base leading-none" aria-hidden="true">photo_camera</span>
                                <span>{{ 'smartEnrollDemos.faceComparison.tabCamera' | transloco }}</span>
                            </button>
                        </div>
                    </header>

                    @if (captureMode === 'upload') {
                        <label
                            [for]="currentSlot === 'source' ? 'face-cmp-source-file' : 'face-cmp-target-file'"
                            class="flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors cursor-pointer"
                            [ngClass]="
                                isDragging
                                    ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30'
                                    : 'border-stone-300 bg-stone-50/70 hover:border-blue-500 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-800/40 dark:hover:border-blue-500'
                            "
                            (dragover)="onDragOver($event)"
                            (dragleave)="onDragLeave($event)"
                            (drop)="onFileDrop($event)"
                        >
                            <div class="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400">
                                <span class="material-symbols-outlined text-2xl" aria-hidden="true">add_photo_alternate</span>
                            </div>
                            <span class="text-sm font-semibold text-stone-900 dark:text-white">
                                {{ 'smartEnrollDemos.faceComparison.uploadPrimary' | transloco }}
                            </span>
                            <span class="mt-1 max-w-xs text-xs text-stone-500 dark:text-stone-400">
                                {{ 'smartEnrollDemos.faceComparison.dropzoneHint' | transloco }}
                            </span>
                            <span
                                class="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 shadow-2xs transition-colors dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                            >
                                <span class="material-symbols-outlined text-base" aria-hidden="true">folder_open</span>
                                {{ 'smartEnrollDemos.common.jpegPngGallery' | transloco }}
                            </span>
                        </label>

                        <div class="flex items-center justify-between rounded-xl border border-stone-200/80 bg-stone-50 px-4 py-3 text-xs dark:border-gray-800 dark:bg-gray-800/50">
                            <span class="text-stone-600 dark:text-stone-300">
                                {{ 'smartEnrollDemos.faceComparison.cameraSubtitle' | transloco }}
                            </span>
                            <button
                                type="button"
                                (click)="setCaptureMode('camera')"
                                class="shrink-0 font-semibold text-blue-600 hover:underline dark:text-blue-400"
                            >
                                {{ 'smartEnrollDemos.faceComparison.tabCamera' | transloco }} \u2192
                            </button>
                        </div>
                    } @else {
                        <app-demo-scanner-shell>
                            <div class="flex min-h-0 flex-1 flex-col">
                                @for (_ of [step]; track step) {
                                    <app-face-guided-camera
                                        [fillFrame]="true"
                                        [hideIdleExplainer]="false"
                                        [captureSuccessFeedbackMs]="750"
                                        (captured)="onCapture($event)"
                                    />
                                }
                            </div>
                        </app-demo-scanner-shell>
                    }

                    <input id="face-cmp-source-file" #sourceFileInput type="file" accept="image/*" class="sr-only" (change)="onFileSelected($event, 'source')" />
                    <input id="face-cmp-target-file" #targetFileInput type="file" accept="image/*" class="sr-only" (change)="onFileSelected($event, 'target')" />
                </section>
            </div>
        }

        @if (step === 3) {
            <div class="mx-auto w-full max-w-2xl">
                @if (isLoading) {
                    <div class="rounded-2xl border border-stone-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-gray-900">
                        <div class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-2 border-blue-600/30 border-t-blue-600"></div>
                        <p class="text-sm font-medium text-stone-600 dark:text-stone-300">{{ 'smartEnrollDemos.faceComparison.analyzing' | transloco }}</p>
                    </div>
                } @else if (result) {
                    <div
                        class="rounded-2xl border p-6 sm:p-8"
                        [ngClass]="
                            result.match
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
                                        result.match
                                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                            : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                                    "
                                >
                                    <span class="material-symbols-outlined text-lg" aria-hidden="true">{{ result.match ? 'check' : 'close' }}</span>
                                </div>
                                <div class="h-20 w-20 overflow-hidden rounded-xl border border-stone-200 dark:border-gray-700">
                                    <app-demo-raster-image [src]="target.preview" alt="" className="h-full w-full object-cover" />
                                </div>
                            </div>
                        }

                        <div class="text-center">
                            <h2 class="mb-2 text-2xl sm:text-3xl font-black tracking-tight text-stone-900 dark:text-white">
                                {{ (result.match ? 'smartEnrollDemos.faceComparison.matchConfirmed' : 'smartEnrollDemos.faceComparison.noMatch') | transloco }}
                            </h2>
                            <p class="mb-6 text-sm text-stone-600 dark:text-stone-400">{{ resultMessage() }}</p>
                        </div>

                        <div class="mb-8 grid grid-cols-2 gap-4">
                            <div class="rounded-xl border border-stone-200 bg-stone-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
                                <p class="font-mono text-2xl font-black tabular-nums text-blue-600 dark:text-blue-400">{{ (result.score * 100).toFixed(1) }}%</p>
                                <p class="mt-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                    {{ 'smartEnrollDemos.faceComparison.similarityMin' | transloco: { score: (result.threshold ?? compareMinScore).toFixed(2) } }}
                                </p>
                            </div>
                            <div class="rounded-xl border border-stone-200 bg-stone-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
                                <p class="text-2xl font-black text-stone-900 dark:text-white">
                                    {{ (result.match ? 'smartEnrollDemos.faceComparison.verdictMatch' : 'smartEnrollDemos.faceComparison.verdictDiff') | transloco }}
                                </p>
                                <p class="mt-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                    {{ 'smartEnrollDemos.faceComparison.verdict' | transloco }}
                                </p>
                            </div>
                        </div>

                        <div class="flex justify-center">
                            <app-demo-result-actions
                                [secondaryLabel]="'smartEnrollDemos.faceComparison.tryAgain' | transloco"
                                [primaryLabel]="'smartEnrollDemos.common.backToDemos' | transloco"
                                (secondary)="reset()"
                            />
                        </div>
                    </div>
                } @else if (error) {
                    <div class="rounded-2xl border border-red-200 bg-white p-8 text-center dark:border-red-900/60 dark:bg-gray-900">
                        <div class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600 dark:border-red-800 dark:bg-red-950/50 dark:text-red-400">
                            <span class="material-symbols-outlined text-2xl" aria-hidden="true">error</span>
                        </div>
                        <h2 class="mb-2 text-2xl font-black tracking-tight text-stone-900 dark:text-white">
                            {{ 'smartEnrollDemos.faceComparison.errorResultTitle' | transloco }}
                        </h2>
                        <p class="mb-8 text-sm text-stone-600 dark:text-stone-400">{{ error }}</p>
                        <div class="flex justify-center">
                            <app-demo-result-actions
                                [secondaryLabel]="'smartEnrollDemos.faceComparison.tryAgain' | transloco"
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
  }], null, { sourceFileInput: [{
    type: ViewChild,
    args: ["sourceFileInput"]
  }], targetFileInput: [{
    type: ViewChild,
    args: ["targetFileInput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FaceComparisonDemoComponent, { className: "FaceComparisonDemoComponent", filePath: "src/app/modules/smart-enroll/demos/pages/face-comparison/face-comparison-demo.component.ts", lineNumber: 51 });
})();
export {
  FaceComparisonDemoComponent
};
//# sourceMappingURL=chunk-QGC3BLDQ.js.map
