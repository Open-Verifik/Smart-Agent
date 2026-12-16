import {
  ImagePreviewDialogComponent
} from "./chunk-WBLBSVZI.js";
import {
  DocumentLivenessForensicsPanelComponent,
  ScanToolSmartCheckResultComponent
} from "./chunk-VFCPJ2QD.js";
import {
  BarcodeValidationPanelComponent
} from "./chunk-HML7FG5V.js";
import {
  CALIBRATION_THRESHOLDS,
  buildDefaultLivenessConfig,
  buildLivenessRequestPayload,
  countEnabledPipelines,
  resolveDocumentLivenessObject,
  sanitizeLivenessForRawJson
} from "./chunk-SUJVP6DZ.js";
import {
  SmartScanService
} from "./chunk-ZF4KIHBK.js";
import {
  VerifikDocsLinkComponent
} from "./chunk-CN2JL6SO.js";
import {
  MatChipsModule
} from "./chunk-RGGRRP5M.js";
import "./chunk-E4MEGONP.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-NFH7LBMG.js";
import "./chunk-SXAORLFX.js";
import "./chunk-2CBYOEVB.js";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-JEW63HMO.js";
import "./chunk-QNPQGPNL.js";
import "./chunk-RSNAJTRJ.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-V5O5XDRI.js";
import "./chunk-4XNUWOE4.js";
import {
  MatSelectModule
} from "./chunk-WF4LQYBZ.js";
import "./chunk-LIVZONM4.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatPrefix,
  MatSuffix
} from "./chunk-KIDCOZ6S.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-LW5VPDEG.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import {
  MatDialog,
  MatDialogModule
} from "./chunk-Q6MQA5OI.js";
import "./chunk-RIXASSWT.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-MRSOK62J.js";
import "./chunk-MKGZMPVI.js";
import "./chunk-M4TWH46J.js";
import "./chunk-VQSFOSSA.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-2WYJ6R7E.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService,
  takeUntilDestroyed
} from "./chunk-MTVFKSFA.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-6EMV4K5Y.js";
import "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectorRef,
  CommonModule,
  Component,
  DestroyRef,
  JsonPipe,
  Location,
  LowerCasePipe,
  NgClass,
  NgTemplateOutlet,
  ViewChild,
  computed,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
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
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵqueryRefresh,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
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
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/smart-scan/scan-tool/scan-tool-review-step.component.ts
var _c0 = () => ({ number: 1 });
var _c1 = (a0) => ({ name: a0 });
var _c2 = () => ({ key: "screenReplay", icon: "screenshot_monitor", label: "smartScan.liveness.pipeline.screenReplay" });
var _c3 = () => ({ key: "printedCopy", icon: "print", label: "smartScan.liveness.pipeline.printedCopy" });
var _c4 = () => ({ key: "portraitSubstitution", icon: "portrait", label: "smartScan.liveness.pipeline.portraitSubstitution" });
var _c5 = () => ({ key: "digitalManipulation", icon: "auto_fix_high", label: "smartScan.liveness.pipeline.digitalManipulation" });
var _c6 = (a0, a1, a2, a3) => [a0, a1, a2, a3];
var _c7 = (a0) => ({ $implicit: a0 });
var _c8 = () => ({ number: 2 });
var _c9 = (a0, a1) => ({ count: a0, calibration: a1 });
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.value;
var _forTrack2 = ($index, $item) => $item.mapKey + $index;
function ScanToolReviewStepComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275element(1, "span", 51);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartScan.liveness.connected"), " ");
  }
}
function ScanToolReviewStepComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275element(1, "span", 52);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartScan.liveness.optional"), " ");
  }
}
function ScanToolReviewStepComponent_Conditional_38_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const feature_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", feature_r2.url, " ");
  }
}
function ScanToolReviewStepComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ScanToolReviewStepComponent_Conditional_38_Conditional_3_Template, 2, 1, "code", 54);
  }
  if (rf & 2) {
    const feature_r2 = ctx;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 2, "smartScan.governmentCheckLinked", \u0275\u0275pureFunction1(5, _c1, feature_r2.name)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(feature_r2.url ? 3 : -1);
  }
}
function ScanToolReviewStepComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartScan.governmentCheckMissing"), " ");
  }
}
function ScanToolReviewStepComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "button", 55);
    \u0275\u0275listener("click", function ScanToolReviewStepComponent_Conditional_40_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.connectCheck.emit());
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementStart(4, "mat-icon", 56);
    \u0275\u0275text(5, "arrow_forward");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartScan.governmentCheckSetup"), " ");
  }
}
function ScanToolReviewStepComponent_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275element(1, "span", 51);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r3.enabledPipelineCount(), "/4 \xB7 ", ctx_r3.livenessConfig().calibration, " ");
  }
}
function ScanToolReviewStepComponent_Conditional_58_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 63);
    \u0275\u0275listener("click", function ScanToolReviewStepComponent_Conditional_58_For_3_Template_button_click_0_listener() {
      const chip_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.togglePipeline(chip_r7.key));
    });
    \u0275\u0275elementStart(1, "span", 64)(2, "mat-icon", 65);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 66);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(7, "span", 67);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const chip_r7 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r3.isPipelineEnabled(chip_r7.key) ? "border-zinc-900 bg-zinc-50 text-zinc-900 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100" : "border-zinc-200/80 bg-white text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(chip_r7.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, chip_r7.label));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r3.isPipelineEnabled(chip_r7.key) ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-700");
  }
}
function ScanToolReviewStepComponent_Conditional_58_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 68);
    \u0275\u0275listener("click", function ScanToolReviewStepComponent_Conditional_58_For_7_Template_button_click_0_listener() {
      const opt_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setCalibration(opt_r9.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r9 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r3.livenessConfig().calibration === opt_r9.value ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 3, opt_r9.labelKey), " ", opt_r9.threshold, "% ");
  }
}
function ScanToolReviewStepComponent_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "div", 57);
    \u0275\u0275repeaterCreate(2, ScanToolReviewStepComponent_Conditional_58_For_3_Template, 8, 6, "button", 58, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 19)(5, "div", 59);
    \u0275\u0275repeaterCreate(6, ScanToolReviewStepComponent_Conditional_58_For_7_Template, 3, 5, "button", 60, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 61)(9, "input", 62);
    \u0275\u0275listener("change", function ScanToolReviewStepComponent_Conditional_58_Template_input_change_9_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.toggleForensicReport());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction4(8, _c6, \u0275\u0275pureFunction0(4, _c2), \u0275\u0275pureFunction0(5, _c3), \u0275\u0275pureFunction0(6, _c4), \u0275\u0275pureFunction0(7, _c5)));
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r3.calibrationOptions);
    \u0275\u0275advance(3);
    \u0275\u0275property("checked", ctx_r3.livenessConfig().includeForensicReport);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 2, "smartScan.liveness.config.forensicReport"));
  }
}
function ScanToolReviewStepComponent_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "button", 69);
    \u0275\u0275listener("click", function ScanToolReviewStepComponent_Conditional_64_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openImagePreview(ctx_r3.documentType().frontImage, ctx_r3.documentType().name));
    });
    \u0275\u0275element(2, "img", 70);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r3.documentType().name);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r3.documentType().frontImage, \u0275\u0275sanitizeUrl)("alt", ctx_r3.documentType().name);
  }
}
function ScanToolReviewStepComponent_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "span", 48);
    \u0275\u0275text(2, "Front side preview not available");
    \u0275\u0275elementEnd()();
  }
}
function ScanToolReviewStepComponent_Conditional_66_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "button", 69);
    \u0275\u0275listener("click", function ScanToolReviewStepComponent_Conditional_66_Conditional_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.openImagePreview(ctx_r3.documentType().backImage, ctx_r3.documentType().name));
    });
    \u0275\u0275element(2, "img", 70);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r3.documentType().name);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r3.documentType().backImage, \u0275\u0275sanitizeUrl)("alt", ctx_r3.documentType().name + " (back)");
  }
}
function ScanToolReviewStepComponent_Conditional_66_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71)(1, "span", 48);
    \u0275\u0275text(2, "Back side preview not available");
    \u0275\u0275elementEnd()();
  }
}
function ScanToolReviewStepComponent_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ScanToolReviewStepComponent_Conditional_66_Conditional_0_Template, 3, 3, "div", 37)(1, ScanToolReviewStepComponent_Conditional_66_Conditional_1_Template, 3, 0, "div", 71);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r3.documentType().backImage ? 0 : 1);
  }
}
function ScanToolReviewStepComponent_Conditional_78_For_2_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function ScanToolReviewStepComponent_Conditional_78_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ScanToolReviewStepComponent_Conditional_78_For_2_ng_container_0_Template, 1, 0, "ng-container", 72);
  }
  if (rf & 2) {
    const field_r12 = ctx.$implicit;
    \u0275\u0275nextContext(2);
    const fieldChip_r13 = \u0275\u0275reference(98);
    \u0275\u0275property("ngTemplateOutlet", fieldChip_r13)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c7, field_r12));
  }
}
function ScanToolReviewStepComponent_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275repeaterCreate(1, ScanToolReviewStepComponent_Conditional_78_For_2_Template, 1, 4, "ng-container", null, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.frontFields());
  }
}
function ScanToolReviewStepComponent_Conditional_79_Conditional_10_For_2_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function ScanToolReviewStepComponent_Conditional_79_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ScanToolReviewStepComponent_Conditional_79_Conditional_10_For_2_ng_container_0_Template, 1, 0, "ng-container", 72);
  }
  if (rf & 2) {
    const field_r14 = ctx.$implicit;
    \u0275\u0275nextContext(3);
    const fieldChip_r13 = \u0275\u0275reference(98);
    \u0275\u0275property("ngTemplateOutlet", fieldChip_r13)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c7, field_r14));
  }
}
function ScanToolReviewStepComponent_Conditional_79_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275repeaterCreate(1, ScanToolReviewStepComponent_Conditional_79_Conditional_10_For_2_Template, 1, 4, "ng-container", null, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.backFields());
  }
}
function ScanToolReviewStepComponent_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "p", 40);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h4", 41);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 42);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ScanToolReviewStepComponent_Conditional_79_Conditional_10_Template, 3, 0, "div", 43);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 4, "smartScan.stageLabel", \u0275\u0275pureFunction0(11, _c8)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 7, "smartScan.backPhotoTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 9, "smartScan.backPhotoHelp"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.backFields().length > 0 ? 10 : -1);
  }
}
function ScanToolReviewStepComponent_Conditional_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "mat-icon", 73);
    \u0275\u0275text(2, "list_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 48);
    \u0275\u0275text(4, " Field definitions will be available after scanning. ");
    \u0275\u0275elementEnd()();
  }
}
function ScanToolReviewStepComponent_Conditional_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartScan.liveness.reviewActiveNote", \u0275\u0275pureFunction2(4, _c9, ctx_r3.enabledPipelineCount(), ctx_r3.livenessConfig().calibration)), " ");
  }
}
function ScanToolReviewStepComponent_Conditional_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartScan.liveness.reviewInactiveNote"), " ");
  }
}
function ScanToolReviewStepComponent_ng_template_97_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(field_r15.mapKey);
  }
}
function ScanToolReviewStepComponent_ng_template_97_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 74);
    \u0275\u0275element(1, "span", 75);
    \u0275\u0275elementStart(2, "span", 76)(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ScanToolReviewStepComponent_ng_template_97_Conditional_5_Template, 2, 1, "span", 77);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r15 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(field_r15.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r15.mapKey ? 5 : -1);
  }
}
var ScanToolReviewStepComponent = class _ScanToolReviewStepComponent {
  constructor() {
    this._dialog = inject(MatDialog);
    this.documentType = input.required();
    this.requiresBackSide = input(false);
    this.frontFields = input([]);
    this.backFields = input([]);
    this.flag = input("");
    this.countryLabel = input("");
    this.categoryLabel = input("");
    this.livenessConfig = input(buildDefaultLivenessConfig(false));
    this.changeDocument = output();
    this.proceed = output();
    this.changeFields = output();
    this.connectCheck = output();
    this.livenessConfigChange = output();
    this.calibrationOptions = [
      { value: "SOFT", threshold: CALIBRATION_THRESHOLDS.SOFT, labelKey: "smartScan.liveness.calibration.soft" },
      { value: "REGULAR", threshold: CALIBRATION_THRESHOLDS.REGULAR, labelKey: "smartScan.liveness.calibration.regular" },
      { value: "HARD", threshold: CALIBRATION_THRESHOLDS.HARD, labelKey: "smartScan.liveness.calibration.hard" }
    ];
    this.enabledPipelineCount = computed(() => countEnabledPipelines(this.livenessConfig()));
  }
  linkedFeature() {
    const feature = this.documentType().appFeature;
    if (!feature || typeof feature === "string" || !feature.name)
      return null;
    return { name: feature.name, url: feature.url || "" };
  }
  toggleLivenessEnabled(enabled) {
    this.livenessConfigChange.emit(__spreadProps(__spreadValues({}, this.livenessConfig()), { enabled }));
  }
  togglePipeline(key) {
    const current = this.livenessConfig();
    const next = __spreadValues({}, current);
    if (key === "screenReplay")
      next.validateScreenReplay = !current.validateScreenReplay;
    if (key === "printedCopy")
      next.validatePrintedCopy = !current.validatePrintedCopy;
    if (key === "portraitSubstitution")
      next.validatePortraitSubstitution = !current.validatePortraitSubstitution;
    if (key === "digitalManipulation")
      next.validateDigitalManipulation = !current.validateDigitalManipulation;
    if (countEnabledPipelines(next) === 0)
      return;
    this.livenessConfigChange.emit(next);
  }
  isPipelineEnabled(key) {
    const cfg = this.livenessConfig();
    if (key === "screenReplay")
      return cfg.validateScreenReplay;
    if (key === "printedCopy")
      return cfg.validatePrintedCopy;
    if (key === "portraitSubstitution")
      return cfg.validatePortraitSubstitution;
    return cfg.validateDigitalManipulation;
  }
  setCalibration(calibration) {
    this.livenessConfigChange.emit(__spreadProps(__spreadValues({}, this.livenessConfig()), { calibration }));
  }
  toggleForensicReport() {
    const current = this.livenessConfig();
    this.livenessConfigChange.emit(__spreadProps(__spreadValues({}, current), {
      includeForensicReport: !current.includeForensicReport
    }));
  }
  /**
   * Opens the sample photo full screen so it can be zoomed.
   */
  openImagePreview(imageSrc, title) {
    if (!imageSrc)
      return;
    this._dialog.open(ImagePreviewDialogComponent, {
      data: { imageSrc, title },
      panelClass: "image-preview-dialog-panel",
      width: "100%",
      maxWidth: "100vw",
      maxHeight: "100vh",
      height: "100%"
    });
  }
  static {
    this.\u0275fac = function ScanToolReviewStepComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScanToolReviewStepComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScanToolReviewStepComponent, selectors: [["scan-tool-review-step"]], inputs: { documentType: [1, "documentType"], requiresBackSide: [1, "requiresBackSide"], frontFields: [1, "frontFields"], backFields: [1, "backFields"], flag: [1, "flag"], countryLabel: [1, "countryLabel"], categoryLabel: [1, "categoryLabel"], livenessConfig: [1, "livenessConfig"] }, outputs: { changeDocument: "changeDocument", proceed: "proceed", changeFields: "changeFields", connectCheck: "connectCheck", livenessConfigChange: "livenessConfigChange" }, decls: 99, vars: 63, consts: [["fieldChip", ""], [1, "scan-review-panel", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "space-y-6", "p-6", "md:p-8"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "px-4", "py-3.5", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "text-lg", "leading-none"], [1, "min-w-0", "flex-1"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-500"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "uppercase", "tracking-wider", "text-[10px]", "font-semibold", "text-zinc-400", "dark:text-zinc-500"], ["type", "button", 1, "shrink-0", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "text-xs", "leading-relaxed", "text-zinc-600", "dark:text-zinc-400"], [1, "grid", "grid-cols-1", "gap-4", "lg:grid-cols-2"], ["data-testid", "review-smartcheck-card", 1, "flex", "flex-col", "justify-between", "gap-4", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/50", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "flex", "items-start", "gap-3"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-300"], [1, "!h-5", "!w-5", "!text-[20px]"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/90", "bg-white", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-zinc-800", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/80", "bg-white", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-zinc-500", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-400"], [1, "mt-1.5", "text-xs", "leading-relaxed", "text-zinc-600", "dark:text-zinc-400"], [1, "flex", "justify-end", "border-t", "border-zinc-200/75", "pt-3", "dark:border-zinc-800"], ["data-testid", "review-liveness-card", 1, "flex", "flex-col", "justify-between", "gap-3", "rounded-xl", "border", "p-4", "transition-colors", 3, "ngClass"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "flex", "items-start", "gap-3", "min-w-0"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "min-w-0"], ["topic", "documentLiveness"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-zinc-800", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-200"], [1, "mt-1", "text-xs", "leading-relaxed", "text-zinc-600", "dark:text-zinc-400"], ["color", "primary", "data-testid", "review-liveness-toggle", "aria-label", "Enable Document Liveness & Forensics", 3, "change", "checked"], ["data-testid", "review-liveness-options", 1, "space-y-3", "border-t", "border-zinc-200/80", "pt-3", "dark:border-zinc-800"], [1, "grid", "grid-cols-1", "gap-0", "divide-y", "divide-zinc-200/80", "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "lg:grid-cols-2", "lg:divide-x", "lg:divide-y-0", "dark:divide-zinc-800", "dark:border-zinc-800"], [1, "space-y-4", "p-5", "md:p-6"], [1, "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-2", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "flex", "h-40", "items-center", "justify-center", "rounded-xl", "border", "border-dashed", "border-zinc-300", "bg-zinc-50/60", "dark:border-zinc-700", "dark:bg-zinc-950/30"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/40", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-zinc-400", "dark:text-zinc-500"], [1, "mt-1", "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-1", "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "flex", "flex-wrap", "gap-1.5"], [1, "text-xs", "text-zinc-600", "dark:text-zinc-400"], ["type", "button", 1, "font-semibold", "text-zinc-900", "underline", "underline-offset-4", "dark:text-zinc-100", 3, "click"], [1, "flex", "flex-col", "items-center", "justify-center", "py-8", "text-center"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-t", "border-zinc-200/80", "pt-5", "dark:border-zinc-800"], [1, "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", "data-testid", "review-proceed-btn", 1, "inline-flex", "items-center", "gap-2", "rounded-lg", "bg-zinc-900", "px-5", "py-2.5", "text-sm", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-zinc-200", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-emerald-500"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-zinc-400"], [1, "mt-1.5", "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-1.5", "inline-block", "max-w-full", "truncate", "rounded", "border", "border-zinc-200/80", "bg-white", "px-2", "py-0.5", "font-mono", "text-[11px]", "text-zinc-600", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-800", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "grid", "grid-cols-2", "gap-1.5"], ["type", "button", 1, "flex", "items-center", "justify-between", "gap-1.5", "rounded-lg", "border", "px-2.5", "py-1.5", "text-left", "text-[11px]", "font-medium", "transition-colors", 3, "ngClass"], [1, "inline-flex", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "p-0.5", "dark:border-zinc-800", "dark:bg-zinc-950"], ["type", "button", 1, "rounded-md", "px-2", "py-0.5", "text-[11px]", "font-medium", "transition-colors", 3, "ngClass"], [1, "inline-flex", "cursor-pointer", "items-center", "gap-1.5", "text-[11px]", "font-medium", "text-zinc-700", "select-none", "dark:text-zinc-300"], ["type", "checkbox", 1, "h-3.5", "w-3.5", "rounded", "border-zinc-300", "accent-zinc-900", "dark:border-zinc-700", "dark:accent-zinc-100", 3, "change", "checked"], ["type", "button", 1, "flex", "items-center", "justify-between", "gap-1.5", "rounded-lg", "border", "px-2.5", "py-1.5", "text-left", "text-[11px]", "font-medium", "transition-colors", 3, "click", "ngClass"], [1, "flex", "items-center", "gap-1.5", "truncate"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "shrink-0"], [1, "truncate"], [1, "h-1.5", "w-1.5", "shrink-0", "rounded-full", 3, "ngClass"], ["type", "button", 1, "rounded-md", "px-2", "py-0.5", "text-[11px]", "font-medium", "transition-colors", 3, "click", "ngClass"], ["type", "button", 1, "block", "w-full", "cursor-zoom-in", "border-0", "bg-transparent", "p-0", 3, "click"], [1, "max-h-56", "w-full", "object-contain", 3, "src", "alt"], [1, "flex", "h-32", "items-center", "justify-center", "rounded-xl", "border", "border-dashed", "border-zinc-300", "bg-zinc-50/60", "dark:border-zinc-700", "dark:bg-zinc-950/30"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "!h-9", "!w-9", "!text-[36px]", "mb-2", "text-zinc-300", "dark:text-zinc-700"], [1, "inline-flex", "items-start", "gap-1.5", "rounded-lg", "border", "border-zinc-200/85", "bg-white", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-800", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-200"], [1, "mt-1.5", "h-1.5", "w-1.5", "shrink-0", "rounded-full", "bg-zinc-400", "dark:bg-zinc-500"], [1, "flex", "min-w-0", "flex-col", "items-start", "leading-tight"], [1, "mt-0.5", "font-mono", "text-[10px]", "font-normal", "text-zinc-500", "dark:text-zinc-400"]], template: function ScanToolReviewStepComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "span", 4);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 5)(6, "div", 6)(7, "p", 7);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span", 8)(10, "mat-icon", 9);
        \u0275\u0275text(11);
        \u0275\u0275elementEnd();
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "p", 10);
        \u0275\u0275text(15);
        \u0275\u0275elementStart(16, "span", 11);
        \u0275\u0275text(17);
        \u0275\u0275pipe(18, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(19, "button", 12);
        \u0275\u0275listener("click", function ScanToolReviewStepComponent_Template_button_click_19_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.changeDocument.emit());
        });
        \u0275\u0275text(20);
        \u0275\u0275pipe(21, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "p", 13);
        \u0275\u0275text(23);
        \u0275\u0275pipe(24, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "div", 14)(26, "section", 15)(27, "div", 16)(28, "div", 17)(29, "mat-icon", 18);
        \u0275\u0275text(30, "verified");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(31, "div", 5)(32, "div", 19)(33, "span", 20);
        \u0275\u0275text(34);
        \u0275\u0275pipe(35, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(36, ScanToolReviewStepComponent_Conditional_36_Template, 4, 3, "span", 21)(37, ScanToolReviewStepComponent_Conditional_37_Template, 4, 3, "span", 22);
        \u0275\u0275elementEnd();
        \u0275\u0275template(38, ScanToolReviewStepComponent_Conditional_38_Template, 4, 7)(39, ScanToolReviewStepComponent_Conditional_39_Template, 3, 3, "p", 23);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(40, ScanToolReviewStepComponent_Conditional_40_Template, 6, 3, "div", 24);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "section", 25)(42, "div", 26)(43, "div", 27)(44, "div", 28)(45, "mat-icon", 18);
        \u0275\u0275text(46, "verified_user");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(47, "div", 29)(48, "div", 6)(49, "span", 20);
        \u0275\u0275text(50);
        \u0275\u0275pipe(51, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(52, "verifik-docs-link", 30);
        \u0275\u0275template(53, ScanToolReviewStepComponent_Conditional_53_Template, 3, 2, "span", 31);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "p", 32);
        \u0275\u0275text(55);
        \u0275\u0275pipe(56, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(57, "mat-slide-toggle", 33);
        \u0275\u0275listener("change", function ScanToolReviewStepComponent_Template_mat_slide_toggle_change_57_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.toggleLivenessEnabled($event.checked));
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(58, ScanToolReviewStepComponent_Conditional_58_Template, 13, 13, "div", 34);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(59, "div", 35)(60, "div", 36)(61, "h4", 20);
        \u0275\u0275text(62);
        \u0275\u0275pipe(63, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(64, ScanToolReviewStepComponent_Conditional_64_Template, 3, 3, "div", 37)(65, ScanToolReviewStepComponent_Conditional_65_Template, 3, 0, "div", 38)(66, ScanToolReviewStepComponent_Conditional_66_Template, 2, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(67, "div", 36)(68, "div", 39)(69, "p", 40);
        \u0275\u0275text(70);
        \u0275\u0275pipe(71, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(72, "h4", 41);
        \u0275\u0275text(73);
        \u0275\u0275pipe(74, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(75, "p", 42);
        \u0275\u0275text(76);
        \u0275\u0275pipe(77, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(78, ScanToolReviewStepComponent_Conditional_78_Template, 3, 0, "div", 43);
        \u0275\u0275elementEnd();
        \u0275\u0275template(79, ScanToolReviewStepComponent_Conditional_79_Template, 11, 12, "div", 39);
        \u0275\u0275elementStart(80, "p", 44);
        \u0275\u0275text(81);
        \u0275\u0275pipe(82, "transloco");
        \u0275\u0275elementStart(83, "button", 45);
        \u0275\u0275listener("click", function ScanToolReviewStepComponent_Template_button_click_83_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.changeFields.emit());
        });
        \u0275\u0275text(84);
        \u0275\u0275pipe(85, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(86, ScanToolReviewStepComponent_Conditional_86_Template, 5, 0, "div", 46);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(87, "div", 47)(88, "span", 48);
        \u0275\u0275template(89, ScanToolReviewStepComponent_Conditional_89_Template, 2, 7)(90, ScanToolReviewStepComponent_Conditional_90_Template, 2, 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(91, "button", 49);
        \u0275\u0275listener("click", function ScanToolReviewStepComponent_Template_button_click_91_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.proceed.emit());
        });
        \u0275\u0275elementStart(92, "span");
        \u0275\u0275text(93);
        \u0275\u0275pipe(94, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(95, "mat-icon", 50);
        \u0275\u0275text(96, "arrow_forward");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(97, ScanToolReviewStepComponent_ng_template_97_Template, 6, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_11_0;
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.flag());
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate2(" ", ctx.documentType().code, " \u2014 ", ctx.documentType().name, " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.requiresBackSide() ? "flip" : "crop_portrait", " ");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 33, ctx.requiresBackSide() ? "smartScan.backRequired" : "smartScan.onePhoto"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2(" ", ctx.countryLabel(), " \xB7 ", ctx.categoryLabel(), " \xB7 ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 35, ctx.documentType().client ? "smartScan.yourFields" : "smartScan.verifikFields"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 37, "smartScan.changeDocument"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 39, ctx.requiresBackSide() ? "smartScan.backPhotoHelp" : "smartScan.onePhotoHelp"), " ");
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 41, "smartScan.governmentCheckTitle"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.linkedFeature() ? 36 : 37);
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_11_0 = ctx.linkedFeature()) ? 38 : 39, tmp_11_0);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.linkedFeature() ? 40 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.livenessConfig().enabled ? "border-zinc-900/85 bg-white shadow-sm dark:border-zinc-300/80 dark:bg-zinc-900" : "border-zinc-200/85 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/40");
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(51, 43, "smartScan.liveness.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.livenessConfig().enabled ? 53 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(56, 45, "smartScan.liveness.reviewDesc"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("checked", ctx.livenessConfig().enabled);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.livenessConfig().enabled ? 58 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(63, 47, "smartScan.previewTitle"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.documentType().frontImage ? 64 : 65);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.requiresBackSide() ? 66 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(71, 49, "smartScan.stageLabel", \u0275\u0275pureFunction0(62, _c0)), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(74, 52, "smartScan.frontPhotoTitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(77, 54, "smartScan.frontPhotoHelp"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.frontFields().length > 0 ? 78 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.requiresBackSide() ? 79 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(82, 56, "smartScan.changeFieldsPrompt"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(85, 58, "smartScan.changeFieldsAction"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.frontFields().length === 0 && ctx.backFields().length === 0 ? 86 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.livenessConfig().enabled ? 89 : 90);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(94, 60, "smartScan.proceedToScan"));
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgTemplateOutlet,
      MatButtonModule,
      MatIconModule,
      MatIcon,
      MatSlideToggleModule,
      MatSlideToggle,
      TranslocoModule,
      TranslocoPipe,
      VerifikDocsLinkComponent
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.scan-review-panel[_ngcontent-%COMP%] {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n[_nghost-%COMP%]     .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked {\n  --mdc-switch-selected-track-color: #18181b;\n  --mdc-switch-selected-hover-track-color: #27272a;\n  --mdc-switch-selected-focus-track-color: #18181b;\n  --mdc-switch-selected-pressed-track-color: #27272a;\n  --mdc-switch-selected-handle-color: #ffffff;\n  --mdc-switch-selected-hover-handle-color: #ffffff;\n  --mdc-switch-selected-focus-handle-color: #ffffff;\n  --mdc-switch-selected-pressed-handle-color: #ffffff;\n  --mdc-switch-selected-icon-color: #18181b;\n}\n.dark[_nghost-%COMP%]     .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked, .dark   [_nghost-%COMP%]     .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked {\n  --mdc-switch-selected-track-color: #f4f4f5;\n  --mdc-switch-selected-hover-track-color: #e4e4e7;\n  --mdc-switch-selected-focus-track-color: #f4f4f5;\n  --mdc-switch-selected-pressed-track-color: #e4e4e7;\n  --mdc-switch-selected-handle-color: #18181b;\n  --mdc-switch-selected-hover-handle-color: #18181b;\n  --mdc-switch-selected-focus-handle-color: #18181b;\n  --mdc-switch-selected-pressed-handle-color: #18181b;\n  --mdc-switch-selected-icon-color: #f4f4f5;\n}\n/*# sourceMappingURL=scan-tool-review-step.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScanToolReviewStepComponent, [{
    type: Component,
    args: [{ selector: "scan-tool-review-step", standalone: true, imports: [
      CommonModule,
      MatButtonModule,
      MatIconModule,
      MatSlideToggleModule,
      TranslocoModule,
      VerifikDocsLinkComponent
    ], template: `<div class="scan-review-panel rounded-2xl border border-zinc-200/85 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
    <div class="space-y-6 p-6 md:p-8">
        <!-- Document Summary Strip -->
        <div class="flex flex-wrap items-center gap-3 rounded-xl border border-zinc-200/85 bg-zinc-50/70 px-4 py-3.5 dark:border-zinc-800 dark:bg-zinc-950/60">
            <span class="text-lg leading-none">{{ flag() }}</span>
            <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-2">
                    <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {{ documentType().code }} \u2014 {{ documentType().name }}
                    </p>
                    <span class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500">
                            {{ requiresBackSide() ? 'flip' : 'crop_portrait' }}
                        </mat-icon>
                        {{ (requiresBackSide() ? 'smartScan.backRequired' : 'smartScan.onePhoto') | transloco }}
                    </span>
                </div>
                <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {{ countryLabel() }} \xB7 {{ categoryLabel() }} \xB7
                    <span class="uppercase tracking-wider text-[10px] font-semibold text-zinc-400 dark:text-zinc-500">
                        {{ (documentType().client ? 'smartScan.yourFields' : 'smartScan.verifikFields') | transloco }}
                    </span>
                </p>
            </div>
            <button
                type="button"
                (click)="changeDocument.emit()"
                class="shrink-0 rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
                {{ 'smartScan.changeDocument' | transloco }}
            </button>
        </div>

        <p class="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            {{ (requiresBackSide() ? 'smartScan.backPhotoHelp' : 'smartScan.onePhotoHelp') | transloco }}
        </p>

        <!-- Verification Add-Ons: Official Registry SmartCheck + Document Liveness & Forensics -->
        <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <!-- Left: Official Registry SmartCheck -->
            <section
                class="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200/85 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
                data-testid="review-smartcheck-card"
            >
                <div class="flex items-start gap-3">
                    <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                        <mat-icon class="!h-5 !w-5 !text-[20px]">verified</mat-icon>
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                {{ 'smartScan.governmentCheckTitle' | transloco }}
                            </span>
                            @if (linkedFeature()) {
                                <span class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white px-2 py-0.5 text-[10px] font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                                    <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                                    {{ 'smartScan.liveness.connected' | transloco }}
                                </span>
                            } @else {
                                <span class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                                    <span class="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
                                    {{ 'smartScan.liveness.optional' | transloco }}
                                </span>
                            }
                        </div>

                        @if (linkedFeature(); as feature) {
                            <p class="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                {{ 'smartScan.governmentCheckLinked' | transloco: { name: feature.name } }}
                            </p>
                            @if (feature.url) {
                                <code class="mt-1.5 inline-block max-w-full truncate rounded border border-zinc-200/80 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                                    {{ feature.url }}
                                </code>
                            }
                        } @else {
                            <p class="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                {{ 'smartScan.governmentCheckMissing' | transloco }}
                            </p>
                        }
                    </div>
                </div>

                @if (!linkedFeature()) {
                    <div class="flex justify-end border-t border-zinc-200/75 pt-3 dark:border-zinc-800">
                        <button
                            type="button"
                            (click)="connectCheck.emit()"
                            class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            {{ 'smartScan.governmentCheckSetup' | transloco }}
                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">arrow_forward</mat-icon>
                        </button>
                    </div>
                }
            </section>

            <!-- Right: Document Liveness & Anti-Spoofing Forensics -->
            <section
                class="flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors"
                [ngClass]="
                    livenessConfig().enabled
                        ? 'border-zinc-900/85 bg-white shadow-sm dark:border-zinc-300/80 dark:bg-zinc-900'
                        : 'border-zinc-200/85 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/40'
                "
                data-testid="review-liveness-card"
            >
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-start gap-3 min-w-0">
                        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                            <mat-icon class="!h-5 !w-5 !text-[20px]">verified_user</mat-icon>
                        </div>
                        <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartScan.liveness.title' | transloco }}
                                </span>
                                <verifik-docs-link topic="documentLiveness"></verifik-docs-link>
                                @if (livenessConfig().enabled) {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-[10px] font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">
                                        <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                                        {{ enabledPipelineCount() }}/4 \xB7 {{ livenessConfig().calibration }}
                                    </span>
                                }
                            </div>
                            <p class="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                {{ 'smartScan.liveness.reviewDesc' | transloco }}
                            </p>
                        </div>
                    </div>

                    <mat-slide-toggle
                        [checked]="livenessConfig().enabled"
                        (change)="toggleLivenessEnabled($event.checked)"
                        color="primary"
                        data-testid="review-liveness-toggle"
                        aria-label="Enable Document Liveness & Forensics"
                    ></mat-slide-toggle>
                </div>

                @if (livenessConfig().enabled) {
                    <div class="space-y-3 border-t border-zinc-200/80 pt-3 dark:border-zinc-800" data-testid="review-liveness-options">
                        <!-- 4 anti-spoofing chips -->
                        <div class="grid grid-cols-2 gap-1.5">
                            @for (
                                chip of [
                                    { key: 'screenReplay', icon: 'screenshot_monitor', label: 'smartScan.liveness.pipeline.screenReplay' },
                                    { key: 'printedCopy', icon: 'print', label: 'smartScan.liveness.pipeline.printedCopy' },
                                    { key: 'portraitSubstitution', icon: 'portrait', label: 'smartScan.liveness.pipeline.portraitSubstitution' },
                                    { key: 'digitalManipulation', icon: 'auto_fix_high', label: 'smartScan.liveness.pipeline.digitalManipulation' }
                                ];
                                track chip.key
                            ) {
                                <button
                                    type="button"
                                    (click)="togglePipeline($any(chip.key))"
                                    class="flex items-center justify-between gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium transition-colors"
                                    [ngClass]="
                                        isPipelineEnabled($any(chip.key))
                                            ? 'border-zinc-900 bg-zinc-50 text-zinc-900 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100'
                                            : 'border-zinc-200/80 bg-white text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500'
                                    "
                                >
                                    <span class="flex items-center gap-1.5 truncate">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] shrink-0">{{ chip.icon }}</mat-icon>
                                        <span class="truncate">{{ chip.label | transloco }}</span>
                                    </span>
                                    <span
                                        class="h-1.5 w-1.5 shrink-0 rounded-full"
                                        [ngClass]="
                                            isPipelineEnabled($any(chip.key))
                                                ? 'bg-emerald-500'
                                                : 'bg-zinc-300 dark:bg-zinc-700'
                                        "
                                    ></span>
                                </button>
                            }
                        </div>

                        <!-- Sensitivity + Forensic Report -->
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="inline-flex rounded-lg border border-zinc-200/90 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
                                @for (opt of calibrationOptions; track opt.value) {
                                    <button
                                        type="button"
                                        (click)="setCalibration(opt.value)"
                                        class="rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors"
                                        [ngClass]="
                                            livenessConfig().calibration === opt.value
                                                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                                        "
                                    >
                                        {{ opt.labelKey | transloco }} {{ opt.threshold }}%
                                    </button>
                                }
                            </div>

                            <label class="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-zinc-700 select-none dark:text-zinc-300">
                                <input
                                    type="checkbox"
                                    class="h-3.5 w-3.5 rounded border-zinc-300 accent-zinc-900 dark:border-zinc-700 dark:accent-zinc-100"
                                    [checked]="livenessConfig().includeForensicReport"
                                    (change)="toggleForensicReport()"
                                />
                                <span>{{ 'smartScan.liveness.config.forensicReport' | transloco }}</span>
                            </label>
                        </div>
                    </div>
                }
            </section>
        </div>

        <!-- Sample Preview + Extracted Fields -->
        <div
            class="grid grid-cols-1 gap-0 divide-y divide-zinc-200/80 overflow-hidden rounded-xl border border-zinc-200/85 lg:grid-cols-2 lg:divide-x lg:divide-y-0 dark:divide-zinc-800 dark:border-zinc-800"
        >
            <div class="space-y-4 p-5 md:p-6">
                <h4 class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {{ 'smartScan.previewTitle' | transloco }}
                </h4>
                @if (documentType().frontImage) {
                    <div class="overflow-hidden rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-2 dark:border-zinc-800 dark:bg-zinc-950/60">
                        <button
                            type="button"
                            class="block w-full cursor-zoom-in border-0 bg-transparent p-0"
                            [attr.aria-label]="documentType().name"
                            (click)="openImagePreview(documentType().frontImage, documentType().name)"
                        >
                            <img
                                [src]="documentType().frontImage"
                                [alt]="documentType().name"
                                class="max-h-56 w-full object-contain"
                            />
                        </button>
                    </div>
                } @else {
                    <div class="flex h-40 items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 dark:border-zinc-700 dark:bg-zinc-950/30">
                        <span class="text-xs text-zinc-500 dark:text-zinc-400">Front side preview not available</span>
                    </div>
                }
                @if (requiresBackSide()) {
                    @if (documentType().backImage) {
                        <div class="overflow-hidden rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-2 dark:border-zinc-800 dark:bg-zinc-950/60">
                            <button
                                type="button"
                                class="block w-full cursor-zoom-in border-0 bg-transparent p-0"
                                [attr.aria-label]="documentType().name"
                                (click)="openImagePreview(documentType().backImage, documentType().name)"
                            >
                                <img
                                    [src]="documentType().backImage"
                                    [alt]="documentType().name + ' (back)'"
                                    class="max-h-56 w-full object-contain"
                                />
                            </button>
                        </div>
                    } @else {
                        <div class="flex h-32 items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 dark:border-zinc-700 dark:bg-zinc-950/30">
                            <span class="text-xs text-zinc-500 dark:text-zinc-400">Back side preview not available</span>
                        </div>
                    }
                }
            </div>

            <div class="space-y-4 p-5 md:p-6">
                <div class="rounded-xl border border-zinc-200/85 bg-zinc-50/40 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
                    <p class="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">
                        {{ 'smartScan.stageLabel' | transloco: { number: 1 } }}
                    </p>
                    <h4 class="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {{ 'smartScan.frontPhotoTitle' | transloco }}
                    </h4>
                    <p class="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {{ 'smartScan.frontPhotoHelp' | transloco }}
                    </p>
                    @if (frontFields().length > 0) {
                        <div class="mt-3 flex flex-wrap gap-1.5">
                            @for (field of frontFields(); track field.mapKey + $index) {
                                <ng-container *ngTemplateOutlet="fieldChip; context: { $implicit: field }" />
                            }
                        </div>
                    }
                </div>
                @if (requiresBackSide()) {
                    <div class="rounded-xl border border-zinc-200/85 bg-zinc-50/40 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
                        <p class="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">
                            {{ 'smartScan.stageLabel' | transloco: { number: 2 } }}
                        </p>
                        <h4 class="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {{ 'smartScan.backPhotoTitle' | transloco }}
                        </h4>
                        <p class="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                            {{ 'smartScan.backPhotoHelp' | transloco }}
                        </p>
                        @if (backFields().length > 0) {
                            <div class="mt-3 flex flex-wrap gap-1.5">
                                @for (field of backFields(); track field.mapKey + $index) {
                                    <ng-container *ngTemplateOutlet="fieldChip; context: { $implicit: field }" />
                                }
                            </div>
                        }
                    </div>
                }
                <p class="text-xs text-zinc-600 dark:text-zinc-400">
                    {{ 'smartScan.changeFieldsPrompt' | transloco }}
                    <button
                        type="button"
                        class="font-semibold text-zinc-900 underline underline-offset-4 dark:text-zinc-100"
                        (click)="changeFields.emit()"
                    >
                        {{ 'smartScan.changeFieldsAction' | transloco }}
                    </button>
                </p>
                @if (frontFields().length === 0 && backFields().length === 0) {
                    <div class="flex flex-col items-center justify-center py-8 text-center">
                        <mat-icon class="!h-9 !w-9 !text-[36px] mb-2 text-zinc-300 dark:text-zinc-700">list_alt</mat-icon>
                        <p class="text-xs text-zinc-500 dark:text-zinc-400">
                            Field definitions will be available after scanning.
                        </p>
                    </div>
                }
            </div>
        </div>

        <!-- Primary Action -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-5 dark:border-zinc-800">
            <span class="text-xs text-zinc-500 dark:text-zinc-400">
                @if (livenessConfig().enabled) {
                    {{ 'smartScan.liveness.reviewActiveNote' | transloco: { count: enabledPipelineCount(), calibration: livenessConfig().calibration } }}
                } @else {
                    {{ 'smartScan.liveness.reviewInactiveNote' | transloco }}
                }
            </span>

            <button
                type="button"
                (click)="proceed.emit()"
                class="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                data-testid="review-proceed-btn"
            >
                <span>{{ 'smartScan.proceedToScan' | transloco }}</span>
                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">arrow_forward</mat-icon>
            </button>
        </div>
    </div>
</div>

<ng-template #fieldChip let-field>
    <span
        class="inline-flex items-start gap-1.5 rounded-lg border border-zinc-200/85 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
    >
        <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500"></span>
        <span class="flex min-w-0 flex-col items-start leading-tight">
            <span>{{ field.name }}</span>
            @if (field.mapKey) {
                <span class="mt-0.5 font-mono text-[10px] font-normal text-zinc-500 dark:text-zinc-400">{{ field.mapKey }}</span>
            }
        </span>
    </span>
</ng-template>
`, styles: ["/* src/app/modules/smart-enroll/smart-scan/scan-tool/scan-tool-review-step.component.scss */\n:host {\n  display: block;\n}\n.scan-review-panel {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n:host ::ng-deep .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked {\n  --mdc-switch-selected-track-color: #18181b;\n  --mdc-switch-selected-hover-track-color: #27272a;\n  --mdc-switch-selected-focus-track-color: #18181b;\n  --mdc-switch-selected-pressed-track-color: #27272a;\n  --mdc-switch-selected-handle-color: #ffffff;\n  --mdc-switch-selected-hover-handle-color: #ffffff;\n  --mdc-switch-selected-focus-handle-color: #ffffff;\n  --mdc-switch-selected-pressed-handle-color: #ffffff;\n  --mdc-switch-selected-icon-color: #18181b;\n}\n:host-context(.dark) ::ng-deep .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked {\n  --mdc-switch-selected-track-color: #f4f4f5;\n  --mdc-switch-selected-hover-track-color: #e4e4e7;\n  --mdc-switch-selected-focus-track-color: #f4f4f5;\n  --mdc-switch-selected-pressed-track-color: #e4e4e7;\n  --mdc-switch-selected-handle-color: #18181b;\n  --mdc-switch-selected-hover-handle-color: #18181b;\n  --mdc-switch-selected-focus-handle-color: #18181b;\n  --mdc-switch-selected-pressed-handle-color: #18181b;\n  --mdc-switch-selected-icon-color: #f4f4f5;\n}\n/*# sourceMappingURL=scan-tool-review-step.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScanToolReviewStepComponent, { className: "ScanToolReviewStepComponent", filePath: "src/app/modules/smart-enroll/smart-scan/scan-tool/scan-tool-review-step.component.ts", lineNumber: 37 });
})();

// src/app/modules/smart-enroll/smart-scan/scan-tool/scan-tool.component.ts
var _c02 = ["frontInput"];
var _c12 = ["backInput"];
var _c22 = ["editMenuTrigger"];
var _c32 = (a0, a1, a2) => ({ "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900": a0, "border-zinc-200/85 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200": a1, "border-zinc-200/75 bg-zinc-50/80 text-zinc-400 dark:border-zinc-800/80 dark:bg-zinc-950 dark:text-zinc-500": a2 });
var _c42 = (a0) => [a0];
var _c52 = (a0) => ({ country: a0 });
var _c62 = () => ({ key: "screenReplay", icon: "screenshot_monitor", label: "smartScan.liveness.pipeline.screenReplay" });
var _c72 = () => ({ key: "printedCopy", icon: "print", label: "smartScan.liveness.pipeline.printedCopy" });
var _c82 = () => ({ key: "portraitSubstitution", icon: "portrait", label: "smartScan.liveness.pipeline.portraitSubstitution" });
var _c92 = () => ({ key: "digitalManipulation", icon: "auto_fix_high", label: "smartScan.liveness.pipeline.digitalManipulation" });
var _c10 = (a0, a1, a2, a3) => [a0, a1, a2, a3];
var _c11 = (a0) => ({ "rotate-90": a0 });
var _c122 = (a0) => ({ "bg-stone-50/80 dark:bg-gray-800/40": a0 });
var _forTrack02 = ($index, $item) => $item.id;
var _forTrack12 = ($index, $item) => $item.documentType._id;
var _forTrack22 = ($index, $item) => $item._id;
var _forTrack3 = ($index, $item) => $item.key;
var _forTrack4 = ($index, $item) => $item.value;
function ScanToolComponent_For_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 20)(1, "button", 28);
    \u0275\u0275listener("click", function ScanToolComponent_For_33_Template_button_click_1_listener() {
      const s_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.goToFlowStep(s_r3.id));
    });
    \u0275\u0275elementStart(2, "span", 29);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 30);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r3 = ctx.$implicit;
    const \u0275$index_49_r5 = ctx.$index;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r3.canOpenFlowStep(s_r3.id))("ngClass", \u0275\u0275pureFunction3(8, _c32, ctx_r3.isFlowStepCurrent(s_r3.id), ctx_r3.isFlowStepDone(s_r3.id), !ctx_r3.isFlowStepCurrent(s_r3.id) && !ctx_r3.isFlowStepDone(s_r3.id)));
    \u0275\u0275attribute("aria-current", ctx_r3.isFlowStepCurrent(s_r3.id) ? "step" : null);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.isFlowStepCurrent(s_r3.id) ? "bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100" : ctx_r3.isFlowStepDone(s_r3.id) ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-200/80 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275$index_49_r5 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, s_r3.labelKey));
  }
}
function ScanToolComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.errorMessage, " ");
  }
}
function ScanToolComponent_Conditional_35_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275element(1, "mat-progress-spinner", 50);
    \u0275\u0275elementEnd();
  }
}
function ScanToolComponent_Conditional_35_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 37);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartScan.yourDocumentsEmpty"), " ");
  }
}
function ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 55);
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", row_r7.documentType.backImage, \u0275\u0275sanitizeUrl)("alt", row_r7.documentType.name + " (back)");
  }
}
function ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 55);
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", row_r7.documentType.frontImage, \u0275\u0275sanitizeUrl)("alt", row_r7.documentType.name);
  }
}
function ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275element(1, "mat-icon", 68);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_outline:identification");
  }
}
function ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 69);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_6_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.editDocumentType(row_r7.documentType, $event));
    });
    \u0275\u0275elementStart(2, "mat-icon", 70);
    \u0275\u0275text(3, "edit");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "smartScan.editDocumentType"));
  }
}
function ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 71);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_7_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.flipCard(row_r7.documentType._id, $event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 70);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.flippedCardId === row_r7.documentType._id ? "flip_to_front" : "flip");
  }
}
function ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.getCategoryLabel(row_r7.documentType.category));
  }
}
function ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 72);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_26_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.useMyFields(row_r7.documentType, $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartScan.useMyFields"), " ");
  }
}
function ScanToolComponent_Conditional_35_Conditional_16_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_16_For_2_Template_div_click_0_listener() {
      const row_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.selectDocumentType(row_r7.documentType));
    })("contextmenu", function ScanToolComponent_Conditional_35_Conditional_16_For_2_Template_div_contextmenu_0_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onOwnedCardContextMenu($event, row_r7.documentType));
    });
    \u0275\u0275elementStart(1, "div", 53)(2, "div", 54);
    \u0275\u0275template(3, ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_3_Template, 1, 2, "img", 55)(4, ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_4_Template, 1, 2, "img", 55)(5, ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_5_Template, 2, 1, "div", 56)(6, ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_6_Template, 4, 3, "button", 57)(7, ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_7_Template, 3, 1, "button", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 59)(9, "div", 60)(10, "span", 61);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 62);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 63);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 64)(18, "span", 65);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_22_Template, 4, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "p", 66);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, ScanToolComponent_Conditional_35_Conditional_16_For_2_Conditional_26_Template, 3, 3, "button", 67);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.flippedCardId === row_r7.documentType._id && row_r7.documentType.backImage ? 3 : row_r7.documentType.frontImage ? 4 : 5);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r7.documentType.client ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r7.documentType.backImage ? 7 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(row_r7.documentType.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 12, row_r7.owned ? "smartScan.yourFields" : "smartScan.verifikFields"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", row_r7.documentType.name, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.getFlag(row_r7.documentType.country || row_r7.country));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.getCountryLabel(row_r7.documentType.country || row_r7.country));
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r7.documentType.category ? 22 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(25, 14, "smartScan.lastUsed"), " ", ctx_r3.formatLastUsed(row_r7.lastUsedAt), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!row_r7.owned ? 26 : -1);
  }
}
function ScanToolComponent_Conditional_35_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275repeaterCreate(1, ScanToolComponent_Conditional_35_Conditional_16_For_2_Template, 27, 16, "div", 51, _forTrack12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.recentTypes);
  }
}
function ScanToolComponent_Conditional_35_Conditional_34_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 74);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_34_For_2_Template_button_click_0_listener() {
      const c_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.toggleCountry(c_r12));
    });
    \u0275\u0275elementStart(1, "span", 65);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r12 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("scan-tool-pill--active", ctx_r3.selectedCountry === c_r12);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.getFlag(c_r12));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.getCountryLabel(c_r12));
  }
}
function ScanToolComponent_Conditional_35_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275repeaterCreate(1, ScanToolComponent_Conditional_35_Conditional_34_For_2_Template, 5, 4, "button", 73, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.countries);
  }
}
function ScanToolComponent_Conditional_35_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 45)(1, "span", 75)(2, "span", 65);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 76);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_35_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.openCountryPicker());
    });
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.getFlag(ctx_r3.selectedCountry));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.getCountryLabel(ctx_r3.selectedCountry));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 3, "smartScan.changeCountry"), " ");
  }
}
function ScanToolComponent_Conditional_35_Conditional_36_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 86);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_36_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.searchQuery = "");
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function ScanToolComponent_Conditional_35_Conditional_36_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 84);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_36_For_20_Template_button_click_0_listener() {
      const cat_r17 = \u0275\u0275restoreView(_r16).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.toggleCategory(cat_r17));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r17 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("scan-tool-text-filter--active", ctx_r3.selectedCategory === cat_r17);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.getCategoryLabel(cat_r17), " ");
  }
}
function ScanToolComponent_Conditional_35_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "mat-form-field", 77)(2, "mat-icon", 78);
    \u0275\u0275text(3, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 79);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275twoWayListener("ngModelChange", function ScanToolComponent_Conditional_35_Conditional_36_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.searchQuery, $event) || (ctx_r3.searchQuery = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ScanToolComponent_Conditional_35_Conditional_36_Conditional_6_Template, 3, 0, "button", 80);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 22)(8, "div", 81)(9, "button", 82);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_36_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.toggleMine(false));
    });
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 82);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_36_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.toggleMine(true));
    });
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 83)(16, "button", 84);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_36_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.selectedCategory = "");
    });
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(19, ScanToolComponent_Conditional_35_Conditional_36_For_20_Template, 2, 3, "button", 85, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.searchQuery);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(5, 12, "smartScan.searchPlaceholder"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.searchQuery ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("scan-tool-segment__option--active", !ctx_r3.showMine);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 14, "smartScan.mineFilterAll"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("scan-tool-segment__option--active", ctx_r3.showMine);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 16, "smartScan.mineFilterMine"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("scan-tool-text-filter--active", !ctx_r3.selectedCategory);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 18, "smartScan.allCategories"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.categories);
  }
}
function ScanToolComponent_Conditional_35_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 47);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "lowercase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r3.filteredDocumentTypes.length, " ", \u0275\u0275pipeBind1(3, 4, \u0275\u0275pipeBind1(2, 2, "smartScan.results")), " ");
  }
}
function ScanToolComponent_Conditional_35_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275element(1, "mat-icon", 87);
    \u0275\u0275elementStart(2, "p", 88);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_outline:document-magnifying-glass");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "smartScan.selectCountryToSeeTypes"), " ");
  }
}
function ScanToolComponent_Conditional_35_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275element(1, "mat-progress-spinner", 89);
    \u0275\u0275elementEnd();
  }
}
function ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 55);
  }
  if (rf & 2) {
    const dt_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", dt_r19.backImage, \u0275\u0275sanitizeUrl)("alt", dt_r19.name + " (back)");
  }
}
function ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 55);
  }
  if (rf & 2) {
    const dt_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", dt_r19.frontImage, \u0275\u0275sanitizeUrl)("alt", dt_r19.name);
  }
}
function ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275element(1, "mat-icon", 68);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_outline:identification");
  }
}
function ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 69);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_6_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r20);
      const dt_r19 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.editDocumentType(dt_r19, $event));
    });
    \u0275\u0275elementStart(2, "mat-icon", 70);
    \u0275\u0275text(3, "edit");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "smartScan.editDocumentType"));
  }
}
function ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 94);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_7_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r21);
      const dt_r19 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.flipCard(dt_r19._id, $event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 70);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const dt_r19 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("title", ctx_r3.flippedCardId === dt_r19._id ? "Show front" : "Show back");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.flippedCardId === dt_r19._id ? "flip_to_front" : "flip");
  }
}
function ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartScan.yourFields"), " ");
  }
}
function ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartScan.verifikFields"), " ");
  }
}
function ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 72);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_25_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r22);
      const dt_r19 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.useMyFields(dt_r19, $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartScan.useMyFields"), " ");
  }
}
function ScanToolComponent_Conditional_35_Conditional_44_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_35_Conditional_44_For_2_Template_div_click_0_listener() {
      const dt_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.selectDocumentType(dt_r19));
    })("contextmenu", function ScanToolComponent_Conditional_35_Conditional_44_For_2_Template_div_contextmenu_0_listener($event) {
      const dt_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onOwnedCardContextMenu($event, dt_r19));
    });
    \u0275\u0275elementStart(1, "div", 53)(2, "div", 54);
    \u0275\u0275template(3, ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_3_Template, 1, 2, "img", 55)(4, ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_4_Template, 1, 2, "img", 55)(5, ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_5_Template, 2, 1, "div", 56)(6, ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_6_Template, 4, 3, "button", 57)(7, ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_7_Template, 3, 2, "button", 93);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 59)(9, "div", 60)(10, "span", 61);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_12_Template, 3, 3, "span", 62)(13, ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_13_Template, 3, 3, "span", 62);
    \u0275\u0275elementStart(14, "p", 63);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 64)(17, "span", 65);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(25, ScanToolComponent_Conditional_35_Conditional_44_For_2_Conditional_25_Template, 3, 3, "button", 67);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const dt_r19 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.flippedCardId === dt_r19._id && dt_r19.backImage ? 3 : dt_r19.frontImage ? 4 : 5);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(dt_r19.client ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(dt_r19.backImage ? 7 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(dt_r19.code);
    \u0275\u0275advance();
    \u0275\u0275conditional(dt_r19.client ? 12 : 13);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", dt_r19.name, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.getFlag(dt_r19.country));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.getCountryLabel(dt_r19.country));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r3.getCategoryLabel(dt_r19.category));
    \u0275\u0275advance();
    \u0275\u0275conditional(!dt_r19.client ? 25 : -1);
  }
}
function ScanToolComponent_Conditional_35_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275repeaterCreate(1, ScanToolComponent_Conditional_35_Conditional_44_For_2_Template, 26, 10, "div", 51, _forTrack22);
    \u0275\u0275elementStart(3, "a", 90)(4, "mat-icon", 91);
    \u0275\u0275text(5, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 92);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 66);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.filteredDocumentTypes);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(8, _c42, ctx_r3.basePath + "/document-type/new"))("queryParams", \u0275\u0275pureFunction1(10, _c52, ctx_r3.selectedCountry));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "smartScan.addDocumentType"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 6, "smartScan.addDocumentTypeHint"), " ");
  }
}
function ScanToolComponent_Conditional_35_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275element(1, "mat-icon", 87);
    \u0275\u0275elementStart(2, "p", 88);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 95);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_outline:document-magnifying-glass");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "smartScan.noDocTypes"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(9, _c42, ctx_r3.basePath + "/document-type/new"))("queryParams", \u0275\u0275pureFunction1(11, _c52, ctx_r3.selectedCountry));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "smartScan.addDocumentType"), " ");
  }
}
function ScanToolComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 24)(2, "div", 31)(3, "section")(4, "div", 32)(5, "span", 33);
    \u0275\u0275text(6, "01");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div")(8, "h3", 34);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 35);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(14, ScanToolComponent_Conditional_35_Conditional_14_Template, 2, 0, "div", 36)(15, ScanToolComponent_Conditional_35_Conditional_15_Template, 3, 3, "p", 37)(16, ScanToolComponent_Conditional_35_Conditional_16_Template, 3, 0, "div", 38);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 24)(18, "div", 39)(19, "section", 40)(20, "div", 41)(21, "span", 42);
    \u0275\u0275text(22, "02");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div")(24, "h3", 34);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "p", 35);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div")(31, "h3", 43);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(34, ScanToolComponent_Conditional_35_Conditional_34_Template, 3, 0, "div", 44)(35, ScanToolComponent_Conditional_35_Conditional_35_Template, 9, 5, "div", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275template(36, ScanToolComponent_Conditional_35_Conditional_36_Template, 21, 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 46)(38, "h4", 43);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(41, ScanToolComponent_Conditional_35_Conditional_41_Template, 4, 6, "p", 47)(42, ScanToolComponent_Conditional_35_Conditional_42_Template, 5, 4, "div", 48)(43, ScanToolComponent_Conditional_35_Conditional_43_Template, 2, 0, "div", 49)(44, ScanToolComponent_Conditional_35_Conditional_44_Template, 12, 12, "div", 38)(45, ScanToolComponent_Conditional_35_Conditional_45_Template, 8, 13, "div", 48);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 11, "smartScan.yourDocumentsTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 13, "smartScan.yourDocumentsHelp"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.recentLoading ? 14 : ctx_r3.recentTypes.length === 0 ? 15 : 16);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 15, "smartScan.allDocumentsTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(29, 17, "smartScan.allDocumentsHelp"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(33, 19, "smartScan.selectCountry"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r3.selectedCountry || ctx_r3.countryPickerOpen ? 34 : 35);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.selectedCountry ? 36 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(40, 21, "smartScan.selectDocumentType"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.selectedCountry && !ctx_r3.documentTypesLoading ? 41 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r3.selectedCountry ? 42 : ctx_r3.documentTypesLoading ? 43 : ctx_r3.filteredDocumentTypes.length > 0 ? 44 : 45);
  }
}
function ScanToolComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "scan-tool-review-step", 96);
    \u0275\u0275listener("livenessConfigChange", function ScanToolComponent_Conditional_36_Template_scan_tool_review_step_livenessConfigChange_0_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onLivenessConfigChange($event));
    })("changeDocument", function ScanToolComponent_Conditional_36_Template_scan_tool_review_step_changeDocument_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.backToSelect());
    })("proceed", function ScanToolComponent_Conditional_36_Template_scan_tool_review_step_proceed_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.proceedToUpload());
    })("changeFields", function ScanToolComponent_Conditional_36_Template_scan_tool_review_step_changeFields_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.changeSelectedFields());
    })("connectCheck", function ScanToolComponent_Conditional_36_Template_scan_tool_review_step_connectCheck_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.connectGovernmentCheck());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("documentType", ctx_r3.selectedDocType())("requiresBackSide", ctx_r3.requiresBackSide)("frontFields", ctx_r3.selectedTemplateFields)("backFields", ctx_r3.selectedTemplateBackFields)("flag", ctx_r3.getFlag(ctx_r3.selectedDocType().country))("countryLabel", ctx_r3.getCountryLabel(ctx_r3.selectedDocType().country))("categoryLabel", ctx_r3.getCategoryLabel(ctx_r3.selectedDocType().category))("livenessConfig", ctx_r3.livenessConfig());
  }
}
function ScanToolComponent_Conditional_37_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 107);
    \u0275\u0275element(1, "img", 135);
    \u0275\u0275elementStart(2, "div", 99)(3, "p", 136);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 137);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_37_Conditional_26_Template_button_click_5_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r3 = \u0275\u0275nextContext(2);
      ctx_r3.triggerFrontInput();
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r3.frontUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.frontFile == null ? null : ctx_r3.frontFile.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 3, "smartReduce.changeImage"), " ");
  }
}
function ScanToolComponent_Conditional_37_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 108)(1, "mat-icon", 138);
    \u0275\u0275text(2, "cloud_upload");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 139);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 140);
    \u0275\u0275text(7, " JPG, JPEG, PNG ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "smartScan.dropZone"), " ");
  }
}
function ScanToolComponent_Conditional_37_Conditional_28_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 107);
    \u0275\u0275element(1, "img", 142);
    \u0275\u0275elementStart(2, "div", 99)(3, "p", 136);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 137);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_37_Conditional_28_Conditional_10_Template_button_click_5_listener($event) {
      \u0275\u0275restoreView(_r27);
      const ctx_r3 = \u0275\u0275nextContext(3);
      ctx_r3.triggerBackInput();
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r3.backUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.backFile == null ? null : ctx_r3.backFile.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 3, "smartReduce.changeImage"), " ");
  }
}
function ScanToolComponent_Conditional_37_Conditional_28_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 141)(1, "mat-icon", 143);
    \u0275\u0275text(2, "image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 144);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "smartScan.dropZone"), " ");
  }
}
function ScanToolComponent_Conditional_37_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "h4", 103);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 104);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 105);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_37_Conditional_28_Template_div_click_7_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.triggerBackInput());
    })("drop", function ScanToolComponent_Conditional_37_Conditional_28_Template_div_drop_7_listener($event) {
      \u0275\u0275restoreView(_r26);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onDropBack($event));
    })("dragover", function ScanToolComponent_Conditional_37_Conditional_28_Template_div_dragover_7_listener($event) {
      \u0275\u0275restoreView(_r26);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onDragOver($event));
    });
    \u0275\u0275elementStart(8, "input", 106, 3);
    \u0275\u0275listener("change", function ScanToolComponent_Conditional_37_Conditional_28_Template_input_change_8_listener($event) {
      \u0275\u0275restoreView(_r26);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onBackSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ScanToolComponent_Conditional_37_Conditional_28_Conditional_10_Template, 8, 5, "div", 107)(11, ScanToolComponent_Conditional_37_Conditional_28_Conditional_11_Template, 6, 3, "div", 141);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "smartScan.backPhotoTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, "smartScan.backPhotoHelp"));
    \u0275\u0275advance(3);
    \u0275\u0275property("accept", ctx_r3.ACCEPTED);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.backUrl ? 10 : 11);
  }
}
function ScanToolComponent_Conditional_37_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 109)(1, "div", 99)(2, "p", 34);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 145);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-slide-toggle", 146);
    \u0275\u0275twoWayListener("ngModelChange", function ScanToolComponent_Conditional_37_Conditional_29_Template_mat_slide_toggle_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.colombianBarcodeValidation, $event) || (ctx_r3.colombianBarcodeValidation = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, "smartScan.colombianBarcode.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 5, "smartScan.colombianBarcode.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.colombianBarcodeValidation);
  }
}
function ScanToolComponent_Conditional_37_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 117);
    \u0275\u0275element(1, "span", 130);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r3.enabledLivenessPipelinesCount(), "/4 \xB7 ", ctx_r3.livenessConfig().calibration, " ");
  }
}
function ScanToolComponent_Conditional_37_Conditional_46_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 154);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_37_Conditional_46_For_3_Template_button_click_0_listener() {
      const chip_r31 = \u0275\u0275restoreView(_r30).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.toggleUploadLivenessPipeline(chip_r31.key));
    });
    \u0275\u0275elementStart(1, "span", 155);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "span", 156);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const chip_r31 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r3.isUploadLivenessPipelineEnabled(chip_r31.key) ? "border-zinc-900 bg-zinc-50 text-zinc-900 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100" : "border-zinc-200/80 bg-white text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, chip_r31.label));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r3.isUploadLivenessPipelineEnabled(chip_r31.key) ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-700");
  }
}
function ScanToolComponent_Conditional_37_Conditional_46_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 157);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_37_Conditional_46_For_7_Template_button_click_0_listener() {
      const opt_r33 = \u0275\u0275restoreView(_r32).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.setUploadLivenessCalibration(opt_r33.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r33 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r3.livenessConfig().calibration === opt_r33.value ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 3, opt_r33.labelKey), " \xB7 ", opt_r33.threshold, "% ");
  }
}
function ScanToolComponent_Conditional_37_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 120)(1, "div", 147);
    \u0275\u0275repeaterCreate(2, ScanToolComponent_Conditional_37_Conditional_46_For_3_Template, 5, 5, "button", 148, _forTrack3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 149)(5, "div", 150);
    \u0275\u0275repeaterCreate(6, ScanToolComponent_Conditional_37_Conditional_46_For_7_Template, 3, 5, "button", 151, _forTrack4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 152)(9, "input", 153);
    \u0275\u0275listener("change", function ScanToolComponent_Conditional_37_Conditional_46_Template_input_change_9_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.toggleUploadForensicReport());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction4(8, _c10, \u0275\u0275pureFunction0(4, _c62), \u0275\u0275pureFunction0(5, _c72), \u0275\u0275pureFunction0(6, _c82), \u0275\u0275pureFunction0(7, _c92)));
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r3.livenessCalibrationOptions);
    \u0275\u0275advance(3);
    \u0275\u0275property("checked", ctx_r3.livenessConfig().includeForensicReport);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 2, "smartScan.liveness.config.forensicReport"));
  }
}
function ScanToolComponent_Conditional_37_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 158);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "smartScan.scanning"));
  }
}
function ScanToolComponent_Conditional_37_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 159);
    \u0275\u0275text(1, "document_scanner");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "smartScan.scanDocument"));
  }
}
function ScanToolComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "div", 97)(2, "div", 98)(3, "span", 65);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 99)(6, "p", 34);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 100);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 101);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_37_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.backToPreview());
    });
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "p", 102);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div")(17, "h4", 103);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 104);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 105);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_37_Template_div_click_23_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.triggerFrontInput());
    })("drop", function ScanToolComponent_Conditional_37_Template_div_drop_23_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onDropFront($event));
    })("dragover", function ScanToolComponent_Conditional_37_Template_div_dragover_23_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onDragOver($event));
    });
    \u0275\u0275elementStart(24, "input", 106, 2);
    \u0275\u0275listener("change", function ScanToolComponent_Conditional_37_Template_input_change_24_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onFrontSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, ScanToolComponent_Conditional_37_Conditional_26_Template, 8, 5, "div", 107)(27, ScanToolComponent_Conditional_37_Conditional_27_Template, 8, 3, "div", 108);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(28, ScanToolComponent_Conditional_37_Conditional_28_Template, 12, 8, "div")(29, ScanToolComponent_Conditional_37_Conditional_29_Template, 9, 7, "div", 109);
    \u0275\u0275elementStart(30, "div", 110)(31, "div", 111)(32, "div", 112)(33, "div", 113)(34, "mat-icon", 114);
    \u0275\u0275text(35, "verified_user");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 60)(37, "div", 115)(38, "p", 116);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(41, ScanToolComponent_Conditional_37_Conditional_41_Template, 3, 2, "span", 117);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "p", 118);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "mat-slide-toggle", 119);
    \u0275\u0275listener("change", function ScanToolComponent_Conditional_37_Template_mat_slide_toggle_change_45_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.toggleUploadLiveness($event.checked));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(46, ScanToolComponent_Conditional_37_Conditional_46_Template, 13, 13, "div", 120);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div", 121)(48, "div", 122)(49, "span", 123);
    \u0275\u0275text(50, " OCR Engine ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "span", 124);
    \u0275\u0275text(52, " Default: Scan Agent \u2605 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 125)(54, "button", 126);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_37_Template_button_click_54_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.ocrEngine = "SCAN_AGENT");
    });
    \u0275\u0275elementStart(55, "div", 127)(56, "span", 128);
    \u0275\u0275text(57, " Scan Agent \u2605 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span", 129);
    \u0275\u0275element(59, "span", 130);
    \u0275\u0275text(60, " Recommended \xB7 from $0.025 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "p", 131);
    \u0275\u0275text(62, " Fast AI extraction for IDs, passports & custom documents ($0.070 PAYG). ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "button", 126);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_37_Template_button_click_63_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.ocrEngine = "SCAN_STUDIO");
    });
    \u0275\u0275elementStart(64, "div", 127)(65, "span", 128);
    \u0275\u0275text(66, " Scan Studio v3 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "span", 132);
    \u0275\u0275text(68, " Specialized MRZ/PDF417 \xB7 from $0.125 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(69, "p", 131);
    \u0275\u0275text(70, " Specialized MRZ & PDF417 barcode extraction engine ($0.200 PAYG). ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(71, "div", 133)(72, "button", 134);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_37_Template_button_click_72_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.scanDocument());
    });
    \u0275\u0275template(73, ScanToolComponent_Conditional_37_Conditional_73_Template, 4, 3)(74, ScanToolComponent_Conditional_37_Conditional_74_Template, 5, 3);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r3.getFlag((tmp_4_0 = (tmp_4_0 = ctx_r3.selectedDocType()) == null ? null : tmp_4_0.country) !== null && tmp_4_0 !== void 0 ? tmp_4_0 : ""));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", (tmp_5_0 = ctx_r3.selectedDocType()) == null ? null : tmp_5_0.code, " \u2014 ", (tmp_5_0 = ctx_r3.selectedDocType()) == null ? null : tmp_5_0.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r3.getCountryLabel((tmp_6_0 = (tmp_6_0 = ctx_r3.selectedDocType()) == null ? null : tmp_6_0.country) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : ""), " \xB7 ", ctx_r3.getCategoryLabel((tmp_6_0 = (tmp_6_0 = ctx_r3.selectedDocType()) == null ? null : tmp_6_0.category) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : ""), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 23, "smartScan.changeDocument"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 25, ctx_r3.requiresBackSide ? "smartScan.uploadTwoSides" : "smartScan.onePhotoHelp"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 27, "smartScan.frontPhotoTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 29, "smartScan.frontPhotoHelp"));
    \u0275\u0275advance(3);
    \u0275\u0275property("accept", ctx_r3.ACCEPTED);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.frontUrl ? 26 : 27);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.requiresBackSide ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.offersColombianBarcodeValidation() && (ctx_r3.backFile || ctx_r3.requiresBackSide) ? 29 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.livenessConfig().enabled ? "border-zinc-900/85 bg-white shadow-sm dark:border-zinc-200/80 dark:bg-zinc-900" : "border-zinc-200/85 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/40");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(40, 31, "smartScan.liveness.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.livenessConfig().enabled ? 41 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(44, 33, "smartScan.liveness.uploadSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r3.livenessConfig().enabled);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.livenessConfig().enabled ? 46 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275property("ngClass", ctx_r3.ocrEngine === "SCAN_AGENT" ? "border-zinc-900 bg-white ring-1 ring-zinc-900 dark:border-zinc-100 dark:bg-zinc-900 dark:ring-zinc-100" : "border-zinc-200/85 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700");
    \u0275\u0275advance(9);
    \u0275\u0275property("ngClass", ctx_r3.ocrEngine === "SCAN_STUDIO" ? "border-zinc-900 bg-white ring-1 ring-zinc-900 dark:border-zinc-100 dark:bg-zinc-900 dark:ring-zinc-100" : "border-zinc-200/85 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700");
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", !ctx_r3.frontFile || ctx_r3.scanLoading());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.scanLoading() ? 73 : 74);
  }
}
function ScanToolComponent_Conditional_38_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 175);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "smartScan.liveness.status.running"));
  }
}
function ScanToolComponent_Conditional_38_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275element(1, "span", 176);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const liv_r35 = \u0275\u0275nextContext(2).currentResultLiveness();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", liv_r35.isLive ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(liv_r35.isLive ? \u0275\u0275pipeBind1(4, 2, "smartScan.liveness.verdict.live") : \u0275\u0275pipeBind1(5, 4, "smartScan.liveness.verdict.spoof"));
  }
}
function ScanToolComponent_Conditional_38_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 177);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "smartScan.liveness.status.notRun"));
  }
}
function ScanToolComponent_Conditional_38_Conditional_32_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 186);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const classification_r36 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(classification_r36.detectedDocumentName);
  }
}
function ScanToolComponent_Conditional_38_Conditional_32_Conditional_30_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 194);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const classification_r36 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", classification_r36.reason, " ");
  }
}
function ScanToolComponent_Conditional_38_Conditional_32_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 192);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_38_Conditional_32_Conditional_30_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r37);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.showClassificationReason = !ctx_r3.showClassificationReason);
    });
    \u0275\u0275elementStart(1, "mat-icon", 193);
    \u0275\u0275text(2, " chevron_right ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 182);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, ScanToolComponent_Conditional_38_Conditional_32_Conditional_30_Conditional_7_Template, 2, 1, "div", 194);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(7, _c11, ctx_r3.showClassificationReason));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.showClassificationReason ? \u0275\u0275pipeBind1(5, 3, "smartScan.hideReason") : \u0275\u0275pipeBind1(6, 5, "smartScan.showReason"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.showClassificationReason ? 7 : -1);
  }
}
function ScanToolComponent_Conditional_38_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 166)(1, "div", 178);
    \u0275\u0275element(2, "span", 179);
    \u0275\u0275elementStart(3, "div", 99)(4, "p", 180);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 181)(9, "span", 182);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 183);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-icon", 184);
    \u0275\u0275text(15, "arrow_forward");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 182);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 185);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, ScanToolComponent_Conditional_38_Conditional_32_Conditional_21_Template, 2, 1, "span", 186);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 187)(23, "span", 188);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 189);
    \u0275\u0275element(27, "div", 190);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 191);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(30, ScanToolComponent_Conditional_38_Conditional_32_Conditional_30_Template, 8, 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const classification_r36 = ctx;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", classification_r36.isMatch ? "bg-white dark:bg-zinc-900" : "bg-rose-50/40 dark:bg-rose-950/20");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", classification_r36.isMatch ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", classification_r36.isMatch ? "text-zinc-900 dark:text-zinc-100" : "text-rose-900 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", classification_r36.isMatch ? \u0275\u0275pipeBind1(6, 17, "smartScan.classificationMatch") : \u0275\u0275pipeBind1(7, 19, "smartScan.classificationMismatch"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 21, "smartScan.requestedType"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", classification_r36.requestedDocumentType, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 23, "smartScan.detectedType"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", classification_r36.isMatch ? "border-zinc-300 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" : "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", classification_r36.detectedDocumentType, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(classification_r36.detectedDocumentName ? 21 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 25, "smartScan.confidence"));
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", ctx_r3.confidencePercent, "%");
    \u0275\u0275property("ngClass", ctx_r3.confidencePercent >= 50 ? "bg-zinc-900 dark:bg-zinc-100" : "bg-rose-600 dark:bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.confidencePercent >= 50 ? "text-zinc-900 dark:text-zinc-100" : "text-rose-700 dark:text-rose-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r3.confidencePercent, "%");
    \u0275\u0275advance();
    \u0275\u0275conditional(classification_r36.reason ? 30 : -1);
  }
}
function ScanToolComponent_Conditional_38_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 173)(1, "pre", 195);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "json");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, ctx_r3.sanitizedScanResultForJson()));
  }
}
function ScanToolComponent_Conditional_38_Conditional_53_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 199)(1, "button", 204);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_38_Conditional_53_Conditional_14_Template_button_click_1_listener() {
      let tmp_7_0;
      \u0275\u0275restoreView(_r38);
      \u0275\u0275nextContext();
      const result_r39 = \u0275\u0275readContextLet(0);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.openImagePreview(result_r39.url, (tmp_7_0 = ctx_r3.selectedDocType()) == null ? null : tmp_7_0.name));
    });
    \u0275\u0275element(2, "img", 205);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const result_r39 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", result_r39.url, \u0275\u0275sanitizeUrl);
  }
}
function ScanToolComponent_Conditional_38_Conditional_53_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r40 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 199)(1, "button", 204);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_38_Conditional_53_Conditional_15_Template_button_click_1_listener() {
      let tmp_7_0;
      \u0275\u0275restoreView(_r40);
      \u0275\u0275nextContext();
      const result_r39 = \u0275\u0275readContextLet(0);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.openImagePreview(result_r39.backUrl, (tmp_7_0 = ctx_r3.selectedDocType()) == null ? null : tmp_7_0.name));
    });
    \u0275\u0275element(2, "img", 206);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const result_r39 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", result_r39.backUrl, \u0275\u0275sanitizeUrl);
  }
}
function ScanToolComponent_Conditional_38_Conditional_53_For_19_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h5", 208);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r41 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, section_r41.labelKey), " ");
  }
}
function ScanToolComponent_Conditional_38_Conditional_53_For_19_Conditional_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 210)(1, "span", 208);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 211);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r42 = ctx.$implicit;
    const \u0275$index_854_r43 = ctx.$index;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(3, _c122, \u0275$index_854_r43 % 2 === 0));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r42.key);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r42.value);
  }
}
function ScanToolComponent_Conditional_38_Conditional_53_For_19_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 207);
    \u0275\u0275template(1, ScanToolComponent_Conditional_38_Conditional_53_For_19_Conditional_0_Conditional_1_Template, 3, 3, "h5", 208);
    \u0275\u0275elementStart(2, "div", 209);
    \u0275\u0275repeaterCreate(3, ScanToolComponent_Conditional_38_Conditional_53_For_19_Conditional_0_For_4_Template, 5, 5, "div", 210, _forTrack3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r41 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r41.labelKey ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(section_r41.fields);
  }
}
function ScanToolComponent_Conditional_38_Conditional_53_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ScanToolComponent_Conditional_38_Conditional_53_For_19_Conditional_0_Template, 5, 1, "div", 207);
  }
  if (rf & 2) {
    const section_r41 = ctx.$implicit;
    \u0275\u0275conditional(section_r41.fields.length ? 0 : -1);
  }
}
function ScanToolComponent_Conditional_38_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 174)(2, "section", 196)(3, "div", 197)(4, "span");
    \u0275\u0275text(5, "01");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h4");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 198);
    \u0275\u0275template(14, ScanToolComponent_Conditional_38_Conditional_53_Conditional_14_Template, 3, 1, "div", 199)(15, ScanToolComponent_Conditional_38_Conditional_53_Conditional_15_Template, 3, 1, "div", 199);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 200);
    \u0275\u0275element(17, "barcode-validation-panel", 201);
    \u0275\u0275repeaterCreate(18, ScanToolComponent_Conditional_38_Conditional_53_For_19_Template, 1, 1, null, null, _forTrack02);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "aside", 202);
    \u0275\u0275element(21, "scan-tool-smart-check-result", 203);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    const result_r44 = \u0275\u0275storeLet(ctx_r3.scanResult());
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 8, "smartScan.extractedFields"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 10, ctx_r3.requiresBackSide ? "smartScan.backPhotoHelp" : "smartScan.onePhotoHelp"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(result_r44.url ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(result_r44.backUrl ? 15 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("validation", ctx_r3.barcodeValidation());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.extractionSections());
    \u0275\u0275advance(3);
    \u0275\u0275property("scanResult", result_r44)("documentType", ctx_r3.selectedDocType());
  }
}
function ScanToolComponent_Conditional_38_Conditional_54_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 199)(1, "button", 204);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_38_Conditional_54_Conditional_3_Template_button_click_1_listener() {
      let tmp_6_0;
      \u0275\u0275restoreView(_r45);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.openImagePreview(ctx_r3.scanResult().url, (tmp_6_0 = ctx_r3.selectedDocType()) == null ? null : tmp_6_0.name));
    });
    \u0275\u0275element(2, "img", 215);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r3.scanResult().url, \u0275\u0275sanitizeUrl);
  }
}
function ScanToolComponent_Conditional_38_Conditional_54_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 199)(1, "button", 204);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_38_Conditional_54_Conditional_4_Template_button_click_1_listener() {
      let tmp_6_0;
      \u0275\u0275restoreView(_r46);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.openImagePreview(ctx_r3.scanResult().backUrl, (tmp_6_0 = ctx_r3.selectedDocType()) == null ? null : tmp_6_0.name));
    });
    \u0275\u0275element(2, "img", 216);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r3.scanResult().backUrl, \u0275\u0275sanitizeUrl);
  }
}
function ScanToolComponent_Conditional_38_Conditional_54_For_14_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h5", 208);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r47 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, section_r47.labelKey), " ");
  }
}
function ScanToolComponent_Conditional_38_Conditional_54_For_14_Conditional_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 210)(1, "span", 208);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 211);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r48 = ctx.$implicit;
    const \u0275$index_911_r49 = ctx.$index;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(3, _c122, \u0275$index_911_r49 % 2 === 0));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r48.key);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r48.value);
  }
}
function ScanToolComponent_Conditional_38_Conditional_54_For_14_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 207);
    \u0275\u0275template(1, ScanToolComponent_Conditional_38_Conditional_54_For_14_Conditional_0_Conditional_1_Template, 3, 3, "h5", 208);
    \u0275\u0275elementStart(2, "div", 209);
    \u0275\u0275repeaterCreate(3, ScanToolComponent_Conditional_38_Conditional_54_For_14_Conditional_0_For_4_Template, 5, 5, "div", 210, _forTrack3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r47 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r47.labelKey ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(section_r47.fields);
  }
}
function ScanToolComponent_Conditional_38_Conditional_54_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ScanToolComponent_Conditional_38_Conditional_54_For_14_Conditional_0_Template, 5, 1, "div", 207);
  }
  if (rf & 2) {
    const section_r47 = ctx.$implicit;
    \u0275\u0275conditional(section_r47.fields.length ? 0 : -1);
  }
}
function ScanToolComponent_Conditional_38_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97)(1, "div", 212)(2, "div", 198);
    \u0275\u0275template(3, ScanToolComponent_Conditional_38_Conditional_54_Conditional_3_Template, 3, 1, "div", 199)(4, ScanToolComponent_Conditional_38_Conditional_54_Conditional_4_Template, 3, 1, "div", 199);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 200);
    \u0275\u0275element(6, "barcode-validation-panel", 201);
    \u0275\u0275elementStart(7, "h4", 213);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 214);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(13, ScanToolComponent_Conditional_38_Conditional_54_For_14_Template, 1, 1, null, null, _forTrack02);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r3.scanResult()) == null ? null : tmp_4_0.url) ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_5_0 = ctx_r3.scanResult()) == null ? null : tmp_5_0.backUrl) ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("validation", ctx_r3.barcodeValidation());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 5, "smartScan.extractedFields"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 7, ctx_r3.requiresBackSide ? "smartScan.backPhotoHelp" : "smartScan.onePhotoHelp"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.extractionSections());
  }
}
function ScanToolComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 160)(2, "div")(3, "div", 16);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 161);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div")(9, "div", 16);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 162);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div")(15, "div", 16);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 163);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div")(23, "div", 16);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 164);
    \u0275\u0275template(27, ScanToolComponent_Conditional_38_Conditional_27_Template, 4, 3)(28, ScanToolComponent_Conditional_38_Conditional_28_Template, 6, 6)(29, ScanToolComponent_Conditional_38_Conditional_29_Template, 4, 3);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "document-liveness-forensics-panel", 165);
    \u0275\u0275listener("configChange", function ScanToolComponent_Conditional_38_Template_document_liveness_forensics_panel_configChange_30_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onLivenessConfigChange($event));
    })("runRequested", function ScanToolComponent_Conditional_38_Template_document_liveness_forensics_panel_runRequested_30_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.runDocumentLivenessOnResult($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 24);
    \u0275\u0275template(32, ScanToolComponent_Conditional_38_Conditional_32_Template, 31, 27, "div", 166);
    \u0275\u0275elementStart(33, "div", 167)(34, "h3", 168);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 44)(38, "button", 169);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_38_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.showRawJson = !ctx_r3.showRawJson);
    });
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "button", 170);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_38_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.scanSimilar());
    });
    \u0275\u0275elementStart(42, "mat-icon", 171);
    \u0275\u0275text(43, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "button", 169);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_38_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.reset());
    });
    \u0275\u0275text(47);
    \u0275\u0275pipe(48, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "button", 172);
    \u0275\u0275listener("click", function ScanToolComponent_Conditional_38_Template_button_click_49_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.goToList());
    });
    \u0275\u0275text(50);
    \u0275\u0275pipe(51, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(52, ScanToolComponent_Conditional_38_Conditional_52_Template, 4, 3, "div", 173)(53, ScanToolComponent_Conditional_38_Conditional_53_Template, 22, 12, "div", 174)(54, ScanToolComponent_Conditional_38_Conditional_54_Template, 15, 9, "div", 97);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_17_0;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 22, "smartScan.liveness.provenance.whatScanned"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ctx_r3.scanResult().documentType, "", ((tmp_4_0 = ctx_r3.selectedDocType()) == null ? null : tmp_4_0.name) ? " \u2014 " + ctx_r3.selectedDocType().name : "", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 24, "smartScan.liveness.provenance.howChecked"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.ocrEngine === "SCAN_STUDIO" ? "Scan Studio v3" : "Scan Agent \u2605", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 26, "smartScan.liveness.provenance.sidesCaptured"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.scanResult().backUrl ? \u0275\u0275pipeBind1(20, 28, "smartScan.liveness.provenance.frontAndBack") : \u0275\u0275pipeBind1(21, 30, "smartScan.liveness.provenance.frontOnly"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 32, "smartScan.liveness.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.livenessLoading() ? 27 : ctx_r3.currentResultLiveness() ? 28 : 29);
    \u0275\u0275advance(3);
    \u0275\u0275property("liveness", ctx_r3.currentResultLiveness())("loading", ctx_r3.livenessLoading())("error", ctx_r3.livenessError())("canRun", true)("hasImage", ctx_r3.hasLivenessImageSource())("config", ctx_r3.livenessConfig());
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_17_0 = ctx_r3.getClassification()) ? 32 : -1, tmp_17_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(36, 34, "smartScan.results"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(40, 36, "smartScan.rawJson"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(45, 38, "smartScan.scanSimilar"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(48, 40, "smartScan.scanAnother"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(51, 42, "smartScan.viewInHistory"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.showRawJson ? 52 : ctx_r3.smartCheck && ctx_r3.scanResult() ? 53 : 54);
  }
}
var COUNTRY_FLAGS = {
  argentina: "\u{1F1E6}\u{1F1F7}",
  bolivia: "\u{1F1E7}\u{1F1F4}",
  brazil: "\u{1F1E7}\u{1F1F7}",
  canada: "\u{1F1E8}\u{1F1E6}",
  chile: "\u{1F1E8}\u{1F1F1}",
  colombia: "\u{1F1E8}\u{1F1F4}",
  "costa rica": "\u{1F1E8}\u{1F1F7}",
  cuba: "\u{1F1E8}\u{1F1FA}",
  "dominican republic": "\u{1F1E9}\u{1F1F4}",
  ecuador: "\u{1F1EA}\u{1F1E8}",
  "el salvador": "\u{1F1F8}\u{1F1FB}",
  guatemala: "\u{1F1EC}\u{1F1F9}",
  honduras: "\u{1F1ED}\u{1F1F3}",
  mexico: "\u{1F1F2}\u{1F1FD}",
  nicaragua: "\u{1F1F3}\u{1F1EE}",
  panama: "\u{1F1F5}\u{1F1E6}",
  paraguay: "\u{1F1F5}\u{1F1FE}",
  peru: "\u{1F1F5}\u{1F1EA}",
  "puerto rico": "\u{1F1F5}\u{1F1F7}",
  spain: "\u{1F1EA}\u{1F1F8}",
  "united states": "\u{1F1FA}\u{1F1F8}",
  uruguay: "\u{1F1FA}\u{1F1FE}",
  venezuela: "\u{1F1FB}\u{1F1EA}",
  portugal: "\u{1F1F5}\u{1F1F9}",
  france: "\u{1F1EB}\u{1F1F7}",
  germany: "\u{1F1E9}\u{1F1EA}",
  italy: "\u{1F1EE}\u{1F1F9}",
  "united kingdom": "\u{1F1EC}\u{1F1E7}",
  japan: "\u{1F1EF}\u{1F1F5}",
  "south korea": "\u{1F1F0}\u{1F1F7}",
  china: "\u{1F1E8}\u{1F1F3}",
  india: "\u{1F1EE}\u{1F1F3}",
  australia: "\u{1F1E6}\u{1F1FA}",
  "new zealand": "\u{1F1F3}\u{1F1FF}",
  "south africa": "\u{1F1FF}\u{1F1E6}",
  nigeria: "\u{1F1F3}\u{1F1EC}",
  kenya: "\u{1F1F0}\u{1F1EA}",
  egypt: "\u{1F1EA}\u{1F1EC}",
  "saudi arabia": "\u{1F1F8}\u{1F1E6}",
  "united arab emirates": "\u{1F1E6}\u{1F1EA}",
  israel: "\u{1F1EE}\u{1F1F1}",
  turkey: "\u{1F1F9}\u{1F1F7}",
  russia: "\u{1F1F7}\u{1F1FA}",
  poland: "\u{1F1F5}\u{1F1F1}",
  netherlands: "\u{1F1F3}\u{1F1F1}",
  belgium: "\u{1F1E7}\u{1F1EA}",
  switzerland: "\u{1F1E8}\u{1F1ED}",
  austria: "\u{1F1E6}\u{1F1F9}",
  sweden: "\u{1F1F8}\u{1F1EA}",
  norway: "\u{1F1F3}\u{1F1F4}",
  denmark: "\u{1F1E9}\u{1F1F0}",
  finland: "\u{1F1EB}\u{1F1EE}",
  ireland: "\u{1F1EE}\u{1F1EA}",
  philippines: "\u{1F1F5}\u{1F1ED}",
  thailand: "\u{1F1F9}\u{1F1ED}",
  indonesia: "\u{1F1EE}\u{1F1E9}",
  malaysia: "\u{1F1F2}\u{1F1FE}",
  singapore: "\u{1F1F8}\u{1F1EC}",
  vietnam: "\u{1F1FB}\u{1F1F3}",
  taiwan: "\u{1F1F9}\u{1F1FC}",
  "hong kong": "\u{1F1ED}\u{1F1F0}",
  world: "\u{1F310}"
};
var ScanToolComponent = class _ScanToolComponent {
  constructor() {
    this._scanService = inject(SmartScanService);
    this._cdr = inject(ChangeDetectorRef);
    this._router = inject(Router);
    this._route = inject(ActivatedRoute);
    this._location = inject(Location);
    this._transloco = inject(TranslocoService);
    this._dialog = inject(MatDialog);
    this._destroyRef = inject(DestroyRef);
    this.step = "select";
    this.ocrEngine = "SCAN_AGENT";
    this.pendingStep = null;
    this.selectedCountry = "";
    this.countryPickerOpen = false;
    this.searchQuery = "";
    this.selectedCategory = "";
    this.countries = [];
    this.categories = [];
    this.documentTypesLoading = false;
    this.showMine = false;
    this.flippedCardId = null;
    this.recentTypes = [];
    this.recentLoading = false;
    this.requestedCode = "";
    this.requestedValidationId = "";
    this._countriesSub = null;
    this._documentTypesSub = null;
    this.lastCountry = "";
    this.lastCategory = "";
    this.lastSearchQuery = "";
    this.documentTypes = this._scanService.documentTypes;
    this.selectedDocType = this._scanService.selectedDocumentType;
    this.frontFile = null;
    this.frontUrl = null;
    this.backFile = null;
    this.backUrl = null;
    this.requiresBackSide = false;
    this.colombianBarcodeValidation = false;
    this.scanResult = this._scanService.scanResult;
    this.scanLoading = this._scanService.scanLoading;
    this.errorMessage = null;
    this.livenessConfig = signal(buildDefaultLivenessConfig(false));
    this.livenessLoading = signal(false);
    this.livenessError = signal(null);
    this.lastFrontImageBase64 = null;
    this.livenessCalibrationOptions = [
      { value: "SOFT", threshold: CALIBRATION_THRESHOLDS.SOFT, labelKey: "smartScan.liveness.calibration.soft" },
      { value: "REGULAR", threshold: CALIBRATION_THRESHOLDS.REGULAR, labelKey: "smartScan.liveness.calibration.regular" },
      { value: "HARD", threshold: CALIBRATION_THRESHOLDS.HARD, labelKey: "smartScan.liveness.calibration.hard" }
    ];
    this.showRawJson = false;
    this.showClassificationReason = false;
    this.ACCEPTED = ".jpg,.jpeg,.png,image/jpeg,image/png";
    this.flowStepDefs = [
      { id: "select", labelKey: "smartScan.flowStepSelect" },
      { id: "preview", labelKey: "smartScan.flowStepReview" },
      { id: "upload", labelKey: "smartScan.flowStepUpload" },
      { id: "results", labelKey: "smartScan.flowStepResults" }
    ];
    this._flowStepOrder = ["select", "preview", "upload", "results"];
    this.menuX = 0;
    this.menuY = 0;
    this.contextDocumentType = null;
  }
  get isBusinessMode() {
    return this._router.url.startsWith("/smart-business");
  }
  get scanTarget() {
    return this.isBusinessMode ? "business" : "personal";
  }
  get basePath() {
    return this.isBusinessMode ? "/smart-business/smart-scan" : "/smart-enroll/smart-scan";
  }
  ngOnInit() {
    this._scanService.resetScanState();
    this._scanService.documentTypes.set([]);
    this.requestedCode = (this._route.snapshot.queryParamMap.get("documentType") || "").trim();
    this.requestedValidationId = (this._route.snapshot.queryParamMap.get("documentValidation") || "").trim();
    const requestedCountry = this._route.snapshot.queryParamMap.get("country") || "";
    this.bindStepToUrl();
    if (this.requestedValidationId)
      this.loadRequestedValidation(this.requestedValidationId);
    this.loadRecentTypes();
    this._countriesSub = this._scanService.getDocumentTypeCountries(this.scanTarget).subscribe({
      next: (countries) => {
        this.countries = countries;
        const match = countries.find((country) => country.toLowerCase() === requestedCountry.toLowerCase());
        if (match) {
          this.toggleCountry(match);
        } else if (this.isBusinessMode && countries.length > 0) {
          const defaultKybCountry = countries.find((c) => c.toLowerCase() === "colombia") || countries[0];
          this.toggleCountry(defaultKybCountry);
          this.countryPickerOpen = true;
        }
        this._cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = "Failed to load document types";
        this._cdr.markForCheck();
      }
    });
  }
  ngOnDestroy() {
    this._countriesSub?.unsubscribe();
    this._documentTypesSub?.unsubscribe();
  }
  get stepTitleKey() {
    const titles = {
      select: "smartScan.stepSelectTitle",
      preview: "smartScan.stepReviewTitle",
      upload: "smartScan.stepUploadTitle",
      results: "smartScan.stepResultsTitle"
    };
    return titles[this.step];
  }
  get stepHelpKey() {
    const help = {
      select: "smartScan.stepSelectHelp",
      preview: "smartScan.stepReviewHelp",
      upload: "smartScan.stepUploadHelp",
      results: "smartScan.stepResultsHelp"
    };
    return help[this.step];
  }
  get choiceLabel() {
    const selected = this.selectedDocType();
    if (!selected)
      return this._transloco.translate("smartScan.choiceNone");
    return `${selected.code} \u2014 ${selected.name}`;
  }
  get choiceDetail() {
    if (this.step === "upload" || this.step === "preview" || this.step === "results") {
      return this._transloco.translate(this.requiresBackSide ? "smartScan.backRequired" : "smartScan.onePhoto");
    }
    if (this.recentTypes.length) {
      return this._transloco.translate("smartScan.recentCount", { count: this.recentTypes.length });
    }
    return this._transloco.translate("smartScan.choiceCatalog");
  }
  formatLastUsed(value) {
    if (!value)
      return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime()))
      return "";
    return new Intl.DateTimeFormat(void 0, { month: "short", day: "numeric", year: "numeric" }).format(date);
  }
  /**
   * Opens the document photo full screen so it can be zoomed.
   */
  openImagePreview(imageSrc, title) {
    if (!imageSrc)
      return;
    this._dialog.open(ImagePreviewDialogComponent, {
      data: { imageSrc, title },
      panelClass: "image-preview-dialog-panel",
      width: "100%",
      maxWidth: "100vw",
      maxHeight: "100vh",
      height: "100%"
    });
  }
  useMyFields(documentType, event) {
    event?.stopPropagation();
    this._router.navigate([`${this.basePath}/document-type/new`], {
      queryParams: { fork: documentType._id }
    });
  }
  loadRecentTypes() {
    this.recentLoading = true;
    this._scanService.getRecentDocumentTypes(this.scanTarget).subscribe({
      next: (rows) => {
        this.recentTypes = rows;
        this.recentLoading = false;
        if (this.requestedCode)
          this.openRequestedType(this.requestedCode);
        this._cdr.markForCheck();
      },
      error: () => {
        this.recentLoading = false;
        if (this.requestedCode)
          this.openRequestedType(this.requestedCode);
        this._cdr.markForCheck();
      }
    });
  }
  openRequestedType(code) {
    const recent = this.recentTypes.find((row) => row.documentType?.code === code);
    if (recent?.documentType) {
      this.requestedCode = "";
      this.openRequestedDocument(recent.documentType);
      return;
    }
    this._scanService.getDocumentTypesByCode(code).subscribe({
      next: (types) => {
        const owned = types.find((type) => type.client);
        const chosen = owned || types[0];
        this.requestedCode = "";
        if (chosen)
          this.openRequestedDocument(chosen);
        else {
          this.pendingStep = null;
          this.writeStep(this.fallbackStep(), true);
        }
        this._cdr.markForCheck();
      },
      error: () => {
        this.requestedCode = "";
        this.pendingStep = null;
        this.writeStep(this.fallbackStep(), true);
      }
    });
  }
  getFlag(country) {
    const key = country?.toLowerCase().replace(/_/g, " ");
    return COUNTRY_FLAGS[key ?? ""] ?? "\u{1F3F3}\uFE0F";
  }
  getCountryLabel(country) {
    if (!country)
      return "";
    const normalized = country.trim().toLowerCase().replace(/[\s-]+/g, "_");
    const key = `smartScan.countries.${normalized}`;
    const translated = this._transloco.translate(key);
    if (translated === key) {
      return country.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    }
    return translated;
  }
  getCategoryLabel(category) {
    if (!category)
      return "";
    const key = `smartScan.categories.${category}`;
    const translated = this._transloco.translate(key);
    if (translated === key) {
      return category.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    }
    return translated;
  }
  toggleCountry(country) {
    if (this.selectedCountry === country) {
      this.clearCountrySelection();
      return;
    }
    this.selectedCountry = country;
    this.countryPickerOpen = false;
    this.selectedCategory = "";
    this.searchQuery = "";
    this.flippedCardId = null;
    this.loadDocumentTypes(country);
  }
  /**
   * Shows every country again without clearing the current choice.
   */
  openCountryPicker() {
    this.countryPickerOpen = true;
  }
  toggleCategory(category) {
    this.selectedCategory = this.selectedCategory === category ? "" : category;
  }
  toggleMine(mine) {
    if (this.showMine === mine || !this.selectedCountry)
      return;
    this.showMine = mine;
    this.selectedCategory = "";
    this.loadDocumentTypes(this.selectedCountry);
  }
  loadDocumentTypes(country) {
    if (!country)
      return;
    this._documentTypesSub?.unsubscribe();
    this.documentTypesLoading = true;
    this.categories = [];
    this._scanService.documentTypes.set([]);
    this._cdr.markForCheck();
    this._documentTypesSub = this._scanService.getDocumentTypes(country, this.showMine, this.scanTarget).subscribe({
      next: () => {
        const types = this._scanService.documentTypes();
        this.categories = [...new Set(types.map((t) => t.category).filter(Boolean))].sort();
        this.documentTypesLoading = false;
        this._cdr.markForCheck();
      },
      error: () => {
        this.documentTypesLoading = false;
        this.errorMessage = "Failed to load document types";
        this._cdr.markForCheck();
      }
    });
  }
  clearCountrySelection() {
    this._documentTypesSub?.unsubscribe();
    this._documentTypesSub = null;
    this.selectedCountry = "";
    this.selectedCategory = "";
    this.searchQuery = "";
    this.categories = [];
    this.documentTypesLoading = false;
    this.flippedCardId = null;
    this._scanService.documentTypes.set([]);
    this._cdr.markForCheck();
  }
  restoreSelectStep() {
    this.writeStep("select");
  }
  get filteredDocumentTypes() {
    if (!this.selectedCountry)
      return [];
    let types = this.documentTypes();
    if (this.selectedCategory) {
      types = types.filter((t) => t.category === this.selectedCategory);
    }
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      types = types.filter((t) => t.name?.toLowerCase().includes(q) || t.code?.toLowerCase().includes(q) || t.category?.toLowerCase().includes(q));
    }
    return types;
  }
  flipCard(id, event) {
    event.stopPropagation();
    this.flippedCardId = this.flippedCardId === id ? null : id;
  }
  onOwnedCardContextMenu(event, documentType) {
    if (!documentType.client)
      return;
    event.preventDefault();
    event.stopPropagation();
    this.contextDocumentType = documentType;
    this.menuX = event.clientX;
    this.menuY = event.clientY;
    this._cdr.detectChanges();
    this.editMenuTrigger?.openMenu();
  }
  editDocumentType(documentType, event) {
    event?.stopPropagation();
    this._router.navigate([`${this.basePath}/document-type`, documentType._id]);
  }
  editContextDocumentType() {
    if (!this.contextDocumentType)
      return;
    this.editDocumentType(this.contextDocumentType);
  }
  selectDocumentType(dt) {
    this.pendingStep = null;
    this.openDocument(dt, "preview");
  }
  /**
   * Opens a document requested from the URL, keeping upload when that step was requested.
   */
  openRequestedDocument(dt) {
    if (this.pendingStep === "results" || this.requestedValidationId) {
      this.loadDocumentContext(dt);
      return;
    }
    const next = this.pendingStep === "upload" ? "upload" : "preview";
    this.pendingStep = null;
    this.openDocument(dt, next);
  }
  /**
   * Loads the document type and its templates without changing the active step.
   */
  loadDocumentContext(dt) {
    this._scanService.selectedDocumentType.set(dt);
    this._scanService.getPromptTemplates(dt._id).subscribe({
      next: () => {
        const tpl = this._scanService.promptTemplates()[0];
        this.requiresBackSide = tpl?.requiresBackSide ?? false;
        this._scanService.selectedPromptTemplate.set(tpl ?? null);
        this._cdr.markForCheck();
      },
      error: () => {
        this.requiresBackSide = false;
        this._cdr.markForCheck();
      }
    });
  }
  /**
   * Restores the scan result when reloading `?step=results&documentValidation=:id`.
   */
  loadRequestedValidation(id) {
    this._scanService.getScan(id).subscribe({
      next: (res) => {
        const scan = res?.data;
        this.requestedValidationId = "";
        if (!scan) {
          this.pendingStep = null;
          this.writeStep(this.fallbackStep(), true);
          return;
        }
        const score = scan.scoreValidation;
        const savedSmartCheck = scan.smartCheck ?? (score?.status ? score : null);
        const ocrCost = scan.cost?.ocr ?? scan.creditsCharged ?? score?.ocrCreditsCharged;
        const smartCheckCost = scan.cost?.smartCheck ?? score?.creditsCharged;
        this._scanService.scanResult.set({
          _id: scan._id,
          documentType: scan.documentType,
          documentNumber: scan.documentNumber,
          OCRExtraction: scan.OCRExtraction,
          status: scan.status,
          url: scan.url,
          backUrl: scan.backUrl,
          cost: scan.cost ?? (ocrCost != null || smartCheckCost != null ? {
            ocr: ocrCost || 0,
            smartCheck: smartCheckCost || 0,
            total: Number(((ocrCost || 0) + (smartCheckCost || 0)).toFixed(6))
          } : null),
          creditsCharged: ocrCost,
          smartCheck: savedSmartCheck,
          fieldMapping: scan.fieldMapping,
          documentLiveness: scan.documentLiveness ?? null
        });
        const cls = this.getClassification();
        this.showClassificationReason = cls ? !cls.isMatch : false;
        if (!this.selectedDocType() && scan.documentType && !this.requestedCode) {
          this.openRequestedType(scan.documentType);
        }
        if (this.pendingStep === "results") {
          this.pendingStep = null;
          this.writeStep("results", true);
        }
        this._cdr.markForCheck();
      },
      error: () => {
        this.requestedValidationId = "";
        this.pendingStep = null;
        this.writeStep(this.fallbackStep(), true);
      }
    });
  }
  openDocument(dt, next) {
    this._scanService.selectedDocumentType.set(dt);
    this.lastCountry = this.selectedCountry;
    this.lastCategory = this.selectedCategory;
    this.lastSearchQuery = this.searchQuery;
    this._scanService.getPromptTemplates(dt._id).subscribe({
      next: () => {
        const templates = this._scanService.promptTemplates();
        const tpl = templates[0];
        this.requiresBackSide = tpl?.requiresBackSide ?? false;
        this._scanService.selectedPromptTemplate.set(tpl ?? null);
        this.writeStep(next);
        this._cdr.markForCheck();
      },
      error: () => {
        this.requiresBackSide = false;
        this.writeStep(next);
        this._cdr.markForCheck();
      }
    });
  }
  get selectedTemplateFields() {
    const tpl = this._scanService.selectedPromptTemplate();
    if (!tpl?.fields)
      return [];
    return tpl.fields.filter((f) => f.page === 0);
  }
  get selectedTemplateBackFields() {
    const tpl = this._scanService.selectedPromptTemplate();
    if (!tpl?.fields)
      return [];
    return tpl.fields.filter((f) => f.page === 1);
  }
  /**
   * Opens the field editor for an owned type, or starts a copy of a Verifik type.
   */
  changeSelectedFields() {
    const documentType = this.selectedDocType();
    if (!documentType)
      return;
    if (documentType.client) {
      this.editDocumentType(documentType);
      return;
    }
    this.useMyFields(documentType);
  }
  /**
   * Opens the SmartCheck step for an owned type, or starts a copy when the type is shared.
   */
  connectGovernmentCheck() {
    const documentType = this.selectedDocType();
    if (!documentType)
      return;
    if (documentType.client) {
      this._router.navigate([`${this.basePath}/document-type`, documentType._id], {
        queryParams: { step: "smartCheck" }
      });
      return;
    }
    this.useMyFields(documentType);
  }
  proceedToUpload() {
    this.writeStep("upload");
  }
  backToSelect() {
    this.restoreSelectStep();
  }
  backToPreview() {
    this.writeStep("preview");
  }
  scanSimilar() {
    if (this.frontUrl)
      URL.revokeObjectURL(this.frontUrl);
    if (this.backUrl)
      URL.revokeObjectURL(this.backUrl);
    this.frontFile = null;
    this.frontUrl = null;
    this.backFile = null;
    this.backUrl = null;
    this.lastFrontImageBase64 = null;
    this.livenessLoading.set(false);
    this.livenessError.set(null);
    this._scanService.scanResult.set(null);
    this._scanService.selectedDocumentType.set(null);
    this._scanService.selectedPromptTemplate.set(null);
    this.showRawJson = false;
    this.restoreSelectStep();
  }
  triggerFrontInput() {
    this.frontInput?.nativeElement?.click();
  }
  triggerBackInput() {
    this.backInput?.nativeElement?.click();
  }
  onFrontSelected(event) {
    const input2 = event.target;
    const file = input2.files?.[0];
    if (file)
      this.loadFrontFile(file);
    input2.value = "";
  }
  onBackSelected(event) {
    const input2 = event.target;
    const file = input2.files?.[0];
    if (file)
      this.loadBackFile(file);
    input2.value = "";
  }
  onDropFront(event) {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer?.files?.[0];
    if (file)
      this.loadFrontFile(file);
  }
  onDropBack(event) {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer?.files?.[0];
    if (file)
      this.loadBackFile(file);
  }
  onDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
  }
  loadFrontFile(file) {
    if (!file.type.startsWith("image/"))
      return;
    if (this.frontUrl)
      URL.revokeObjectURL(this.frontUrl);
    this.frontFile = file;
    this.frontUrl = URL.createObjectURL(file);
    this._cdr.markForCheck();
  }
  loadBackFile(file) {
    if (!file.type.startsWith("image/"))
      return;
    if (this.backUrl)
      URL.revokeObjectURL(this.backUrl);
    this.backFile = file;
    this.backUrl = URL.createObjectURL(file);
    this._cdr.markForCheck();
  }
  fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
  scanDocument() {
    return __async(this, null, function* () {
      const docType = this.selectedDocType();
      if (!docType || !this.frontFile)
        return;
      this.errorMessage = null;
      this.livenessError.set(null);
      const image = yield this.fileToBase64(this.frontFile);
      this.lastFrontImageBase64 = image;
      const backImage = this.backFile ? yield this.fileToBase64(this.backFile) : void 0;
      const templateId = this._scanService.selectedPromptTemplate()?._id;
      const barcodeCheck = this.colombianBarcodeValidation && this.offersColombianBarcodeValidation();
      this._scanService.scanDocument(docType.code, image, backImage, templateId, barcodeCheck, this.ocrEngine).subscribe({
        next: () => {
          this.writeStep("results", true);
          const cls = this.getClassification();
          this.showClassificationReason = cls ? !cls.isMatch : false;
          if (this.livenessConfig().enabled) {
            this.runDocumentLivenessOnResult(this.livenessConfig());
          }
          this._cdr.markForCheck();
        },
        error: (err) => {
          this.errorMessage = err?.error?.message || err?.message || "Scan failed";
          this._cdr.markForCheck();
        }
      });
    });
  }
  onLivenessConfigChange(next) {
    this.livenessConfig.set(next);
  }
  toggleUploadLiveness(enabled) {
    this.livenessConfig.update((cfg) => __spreadProps(__spreadValues({}, cfg), { enabled }));
  }
  toggleUploadLivenessPipeline(key) {
    const current = this.livenessConfig();
    const next = __spreadValues({}, current);
    if (key === "screenReplay")
      next.validateScreenReplay = !current.validateScreenReplay;
    if (key === "printedCopy")
      next.validatePrintedCopy = !current.validatePrintedCopy;
    if (key === "portraitSubstitution")
      next.validatePortraitSubstitution = !current.validatePortraitSubstitution;
    if (key === "digitalManipulation")
      next.validateDigitalManipulation = !current.validateDigitalManipulation;
    if (countEnabledPipelines(next) === 0)
      return;
    this.livenessConfig.set(next);
  }
  isUploadLivenessPipelineEnabled(key) {
    const cfg = this.livenessConfig();
    if (key === "screenReplay")
      return cfg.validateScreenReplay;
    if (key === "printedCopy")
      return cfg.validatePrintedCopy;
    if (key === "portraitSubstitution")
      return cfg.validatePortraitSubstitution;
    return cfg.validateDigitalManipulation;
  }
  setUploadLivenessCalibration(calibration) {
    this.livenessConfig.update((cfg) => __spreadProps(__spreadValues({}, cfg), { calibration }));
  }
  toggleUploadForensicReport() {
    this.livenessConfig.update((cfg) => __spreadProps(__spreadValues({}, cfg), {
      includeForensicReport: !cfg.includeForensicReport
    }));
  }
  enabledLivenessPipelinesCount() {
    return countEnabledPipelines(this.livenessConfig());
  }
  currentResultLiveness() {
    return resolveDocumentLivenessObject(this.scanResult()?.documentLiveness);
  }
  hasLivenessImageSource() {
    return Boolean(this.scanResult()?.url || this.lastFrontImageBase64);
  }
  runDocumentLivenessOnResult(cfg) {
    const currentResult = this.scanResult();
    const imageSource = currentResult?.url || this.lastFrontImageBase64;
    if (!currentResult || !imageSource || this.livenessLoading())
      return;
    this.livenessConfig.set(__spreadProps(__spreadValues({}, cfg), { enabled: true }));
    this.livenessLoading.set(true);
    this.livenessError.set(null);
    const payload = buildLivenessRequestPayload(imageSource, cfg, currentResult._id);
    this._scanService.runDocumentLiveness(payload).subscribe({
      next: (res) => {
        const livenessData = res?.data ?? null;
        this._scanService.scanResult.update((prev) => prev ? __spreadProps(__spreadValues({}, prev), { documentLiveness: livenessData }) : prev);
        this.livenessLoading.set(false);
        this._cdr.markForCheck();
      },
      error: (err) => {
        const rawMsg = err?.error?.message || err?.message || "Document liveness verification failed";
        this.livenessError.set(String(rawMsg).replace(/^\d{3}:\s*/, ""));
        this.livenessLoading.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  sanitizedScanResultForJson() {
    const result = this.scanResult();
    if (!result)
      return null;
    const copy = __spreadValues({}, result);
    const liv = resolveDocumentLivenessObject(result.documentLiveness);
    if (liv) {
      copy["documentLiveness"] = sanitizeLivenessForRawJson(liv);
    }
    return copy;
  }
  reset() {
    if (this.frontUrl)
      URL.revokeObjectURL(this.frontUrl);
    if (this.backUrl)
      URL.revokeObjectURL(this.backUrl);
    this._scanService.resetScanState();
    this.frontFile = null;
    this.frontUrl = null;
    this.backFile = null;
    this.backUrl = null;
    this.lastFrontImageBase64 = null;
    this.colombianBarcodeValidation = false;
    this.livenessLoading.set(false);
    this.livenessError.set(null);
    this.clearCountrySelection();
    this.lastCountry = "";
    this.lastCategory = "";
    this.lastSearchQuery = "";
    this.showRawJson = false;
    this.writeStep("select");
    this._cdr.markForCheck();
  }
  goBack() {
    const navigationId = window.history.state?.navigationId;
    if (typeof navigationId === "number" && navigationId > 1) {
      this._location.back();
      return;
    }
    this._router.navigate([`${this.basePath}/list`]);
  }
  goToList() {
    this._router.navigate([`${this.basePath}/list`]);
  }
  getExtractionFields() {
    const extraction = this.scanResult()?.OCRExtraction;
    if (!extraction || typeof extraction !== "object")
      return [];
    return Object.entries(extraction).filter(([k]) => k !== "documentClassification" && k !== "barcodeValidation" && k !== "smartCheck" && !k.startsWith("_")).map(([key, value]) => ({ key, value }));
  }
  barcodeValidation() {
    const extraction = this.scanResult()?.OCRExtraction;
    return extraction?.barcodeValidation ?? null;
  }
  offersColombianBarcodeValidation() {
    const doc = this.selectedDocType();
    if (!doc)
      return false;
    const country = (doc.country || "").trim().toLowerCase();
    if (country !== "colombia")
      return false;
    const code = (doc.code || "").trim().toUpperCase();
    return code === "CC" || code.includes("CEDULA") || code.includes("C\xC9DULA");
  }
  extractionSections() {
    const rows = this.getExtractionFields();
    const { front, back } = this.sideKeys();
    if (!front.size && !back.size)
      return [{ id: "all", labelKey: "", fields: rows }];
    return [
      { id: "front", labelKey: "smartScan.frontPhotoTitle", fields: rows.filter((row) => front.has(row.key)) },
      {
        id: "back",
        labelKey: "smartScan.backPhotoTitle",
        fields: this.requiresBackSide ? rows.filter((row) => back.has(row.key)) : []
      },
      {
        id: "other",
        labelKey: "smartScan.otherFields",
        fields: rows.filter((row) => !front.has(row.key) && !back.has(row.key))
      }
    ];
  }
  sideKeys() {
    const mapping = this.scanResult()?.fieldMapping;
    if (mapping?.front || mapping?.back) {
      return {
        front: new Set(Object.keys(mapping.front || {})),
        back: new Set(Object.keys(mapping.back || {}))
      };
    }
    return {
      front: new Set(this.selectedTemplateFields.map((field) => field.mapKey).filter(Boolean)),
      back: new Set(this.selectedTemplateBackFields.map((field) => field.mapKey).filter(Boolean))
    };
  }
  get smartCheck() {
    return this.scanResult()?.smartCheck ?? null;
  }
  getClassification() {
    const extraction = this.scanResult()?.OCRExtraction;
    return extraction?.documentClassification ?? null;
  }
  get confidencePercent() {
    const cls = this.getClassification();
    return Math.round((cls?.confidence ?? 0) * 100);
  }
  canOpenFlowStep(stepId) {
    if (stepId === "select")
      return true;
    if (stepId === "preview" || stepId === "upload")
      return Boolean(this.selectedDocType());
    return Boolean(this.scanResult());
  }
  /**
   * Moves to a step the scan has already reached.
   */
  goToFlowStep(stepId) {
    if (stepId === this.step || !this.canOpenFlowStep(stepId))
      return;
    if (stepId === "select") {
      this.restoreSelectStep();
      return;
    }
    this.writeStep(stepId);
  }
  isFlowStepCurrent(stepId) {
    return this.step === stepId;
  }
  isFlowStepDone(stepId) {
    const currentIdx = this._flowStepOrder.indexOf(this.step);
    const stepIdx = this._flowStepOrder.indexOf(stepId);
    return stepIdx >= 0 && stepIdx < currentIdx;
  }
  /**
   * Keeps ?step= aligned with the visible scan step. Reading it never starts a scan.
   */
  bindStepToUrl() {
    this._route.queryParamMap.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
      this.syncStepFromParam(params.get("step"));
    });
  }
  syncStepFromParam(raw) {
    const requested = raw ? this.stepFromQuery(raw) : null;
    if (!requested) {
      this.writeStep("select", true);
      return;
    }
    if (!this.canOpenFlowStep(requested)) {
      if (this.requestedValidationId && requested === "results") {
        this.pendingStep = "results";
        return;
      }
      if (this.requestedCode && (requested === "preview" || requested === "upload")) {
        this.pendingStep = requested;
        return;
      }
      this.writeStep(this.fallbackStep(), true);
      return;
    }
    this.pendingStep = null;
    if (raw !== this.queryForStep(requested)) {
      this.writeStep(requested, true);
      return;
    }
    this.applyStep(requested);
  }
  stepFromQuery(value) {
    if (value === "select")
      return "select";
    if (value === "review" || value === "preview")
      return "preview";
    if (value === "upload")
      return "upload";
    if (value === "results")
      return "results";
    return null;
  }
  queryForStep(step) {
    return step === "preview" ? "review" : step;
  }
  fallbackStep() {
    if (this.scanResult())
      return "results";
    if (this.selectedDocType())
      return "preview";
    return "select";
  }
  writeStep(step, replaceUrl = false) {
    if (!this.canOpenFlowStep(step) && step !== "select")
      return;
    const queryStep = this.queryForStep(step);
    const validationId = step === "results" ? this.scanResult()?._id || null : null;
    this.applyStep(step);
    const currentParams = this._route.snapshot.queryParamMap;
    if (currentParams.get("step") === queryStep && (currentParams.get("documentValidation") || null) === validationId) {
      return;
    }
    this._router.navigate([], {
      relativeTo: this._route,
      queryParams: {
        step: queryStep,
        documentValidation: validationId
      },
      queryParamsHandling: "merge",
      replaceUrl
    });
  }
  applyStep(step) {
    if (step === "select" && this.step !== "select") {
      this.selectedCountry = this.lastCountry;
      this.selectedCategory = this.lastCategory;
      this.searchQuery = this.lastSearchQuery;
      if (this.selectedCountry && this.documentTypes().length === 0) {
        this.loadDocumentTypes(this.selectedCountry);
      }
    }
    if (this.step === step)
      return;
    this.step = step;
    this._cdr.markForCheck();
  }
  static {
    this.\u0275fac = function ScanToolComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScanToolComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScanToolComponent, selectors: [["scan-tool"]], viewQuery: function ScanToolComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5);
        \u0275\u0275viewQuery(_c12, 5);
        \u0275\u0275viewQuery(_c22, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.frontInput = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.backInput = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.editMenuTrigger = _t.first);
      }
    }, decls: 49, vars: 36, consts: [["editMenuTrigger", "matMenuTrigger"], ["ownedTypeMenu", "matMenu"], ["frontInput", ""], ["backInput", ""], [1, "scan-tool-root", "flex", "flex-col", "flex-auto", "min-w-0", "min-h-screen", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "flex", "flex-col", "w-full", "max-w-5xl", "mx-auto", "px-5", "py-8", "md:px-8", "md:py-10"], [1, "mb-7", "md:mb-8"], ["type", "button", 1, "mb-4", "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "flex", "flex-col", "gap-5", "lg:flex-row", "lg:items-end", "lg:justify-between"], [1, "min-w-0", "flex-1", "space-y-1.5"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-zinc-500", "dark:text-zinc-400"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-zinc-100", "md:text-3xl"], [1, "max-w-2xl", "text-sm", "leading-relaxed", "text-zinc-600", "dark:text-zinc-400"], [1, "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-500"], [1, "flex", "w-full", "max-w-xs", "flex-col", "items-start", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "px-4", "py-3", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900", "lg:items-end"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-400", "dark:text-zinc-500"], [1, "mt-0.5", "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-xs", "not-italic", "text-zinc-500", "dark:text-zinc-400"], [1, "mb-7", "flex", "flex-col", "gap-2", "sm:flex-row", "sm:flex-wrap"], [1, "flex", "min-w-0", "flex-1"], [1, "mb-6", "rounded-2xl", "border", "border-red-200/90", "bg-red-50/90", "p-4", "text-sm", "text-red-800", "dark:border-red-900/50", "dark:bg-red-950/40", "dark:text-red-300"], [1, "flex", "flex-col", "gap-6"], [3, "documentType", "requiresBackSide", "frontFields", "backFields", "flag", "countryLabel", "categoryLabel", "livenessConfig"], [1, "scan-tool-panel", "overflow-hidden"], [1, "space-y-5"], [1, "fixed", "z-50", "h-0", "w-0", 3, "matMenuTriggerFor"], ["mat-menu-item", "", "type", "button", 3, "click"], ["type", "button", 1, "flex", "min-w-0", "flex-1", "items-center", "gap-2.5", "rounded-xl", "border", "px-3", "py-2", "text-left", "transition-colors", "enabled:cursor-pointer", "disabled:cursor-default", 3, "click", "disabled", "ngClass"], [1, "grid", "h-6", "w-6", "shrink-0", "place-items-center", "rounded-full", "text-[11px]", "font-semibold", "tabular-nums", 3, "ngClass"], [1, "truncate", "text-xs", "font-medium"], [1, "p-6", "md:p-8"], [1, "mb-4", "flex", "items-start", "gap-3"], [1, "grid", "h-7", "w-7", "shrink-0", "place-items-center", "rounded-full", "bg-stone-900", "text-[11px]", "font-bold", "text-white", "dark:bg-stone-100", "dark:text-stone-900"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-xs", "leading-relaxed", "text-stone-500"], [1, "flex", "justify-center", "py-8"], [1, "rounded-2xl", "border", "border-dashed", "border-stone-200", "px-4", "py-6", "text-sm", "text-stone-500", "dark:border-gray-700"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2", "lg:grid-cols-3"], [1, "space-y-8", "p-6", "md:p-8"], [1, "flex", "flex-col", "gap-10"], [1, "flex", "items-start", "gap-3"], [1, "grid", "h-7", "w-7", "shrink-0", "place-items-center", "rounded-full", "bg-stone-200", "text-[11px]", "font-bold", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-200"], [1, "mb-4", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-wrap", "gap-2"], [1, "flex", "flex-wrap", "items-center", "gap-3"], [1, "border-t", "border-stone-100", "px-6", "py-6", "md:px-8", "md:py-8", "dark:border-gray-800"], [1, "mb-6", "text-sm", "text-stone-600", "dark:text-stone-400"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-2xl", "border", "border-dashed", "border-stone-200", "bg-stone-50/50", "py-16", "text-center", "dark:border-gray-700", "dark:bg-gray-950/30"], [1, "flex", "items-center", "justify-center", "py-16"], ["mode", "indeterminate", "diameter", "32"], [1, "doc-type-card", "cursor-pointer"], [1, "doc-type-card", "cursor-pointer", 3, "click", "contextmenu"], [1, "scan-tool-doc-card"], [1, "scan-tool-doc-card__media"], ["loading", "lazy", 1, "h-full", "w-full", "object-contain", 3, "src", "alt"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center", "bg-gradient-to-br", "from-stone-100", "to-stone-200/80", "dark:from-gray-900", "dark:to-gray-950"], ["type", "button", "mat-icon-button", "", 1, "absolute", "left-1", "top-1", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "bg-black/40", "text-white", "hover:bg-black/60"], ["type", "button", "mat-icon-button", "", 1, "absolute", "right-1", "top-1", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "bg-black/40", "text-white", "hover:bg-black/60"], [1, "p-4"], [1, "min-w-0"], [1, "scan-tool-doc-card__code"], [1, "ml-2", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-400"], [1, "mt-2", "truncate", "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-2", "flex", "flex-wrap", "items-center", "gap-1.5", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "text-base", "leading-none"], [1, "mt-1", "text-xs", "text-stone-500"], ["type", "button", 1, "mt-3", "text-xs", "font-semibold", "text-stone-900", "underline", "dark:text-stone-100"], [1, "icon-size-16", "text-stone-300", "dark:text-stone-600", 3, "svgIcon"], ["type", "button", "mat-icon-button", "", 1, "absolute", "left-1", "top-1", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "bg-black/40", "text-white", "hover:bg-black/60", 3, "click"], [1, "icon-size-4"], ["type", "button", "mat-icon-button", "", 1, "absolute", "right-1", "top-1", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "bg-black/40", "text-white", "hover:bg-black/60", 3, "click"], ["type", "button", 1, "mt-3", "text-xs", "font-semibold", "text-stone-900", "underline", "dark:text-stone-100", 3, "click"], ["type", "button", 1, "scan-tool-pill", 3, "scan-tool-pill--active"], ["type", "button", 1, "scan-tool-pill", 3, "click"], [1, "scan-tool-pill", "scan-tool-pill--active"], ["type", "button", 1, "text-sm", "font-semibold", "text-stone-900", "underline", "underline-offset-4", "dark:text-stone-100", 3, "click"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "scan-tool-search", "w-full"], ["matPrefix", "", 1, "mr-2", "text-stone-400"], ["matInput", "", 3, "ngModelChange", "ngModel", "placeholder"], ["matSuffix", "", "mat-icon-button", "", "type", "button"], ["role", "group", 1, "scan-tool-segment"], ["type", "button", 1, "scan-tool-segment__option", 3, "click"], [1, "flex", "flex-wrap", "items-center", "gap-x-5", "gap-y-2"], ["type", "button", 1, "scan-tool-text-filter", 3, "click"], ["type", "button", 1, "scan-tool-text-filter", 3, "scan-tool-text-filter--active"], ["matSuffix", "", "mat-icon-button", "", "type", "button", 3, "click"], [1, "icon-size-16", "mb-4", "text-stone-300", "dark:text-stone-600", 3, "svgIcon"], [1, "text-base", "font-medium", "text-stone-600", "dark:text-stone-400"], ["mode", "indeterminate", "diameter", "36"], [1, "doc-type-card", "flex", "min-h-64", "cursor-pointer", "flex-col", "items-center", "justify-center", "rounded-3xl", "border", "border-dashed", "border-stone-300", "bg-stone-50/70", "p-6", "text-center", "transition", "hover:border-stone-400", "dark:border-gray-600", "dark:bg-gray-950/40", 3, "routerLink", "queryParams"], [1, "icon-size-10", "mb-3", "text-stone-400"], [1, "text-sm", "font-semibold", "text-stone-800", "dark:text-stone-100"], ["type", "button", "mat-icon-button", "", 1, "absolute", "right-1", "top-1", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "bg-black/40", "text-white", "hover:bg-black/60", 3, "title"], ["type", "button", "mat-icon-button", "", 1, "absolute", "right-1", "top-1", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "bg-black/40", "text-white", "hover:bg-black/60", 3, "click", "title"], [1, "mt-4", "text-sm", "font-semibold", "text-stone-900", "underline", "dark:text-stone-100", 3, "routerLink", "queryParams"], [3, "livenessConfigChange", "changeDocument", "proceed", "changeFields", "connectCheck", "documentType", "requiresBackSide", "frontFields", "backFields", "flag", "countryLabel", "categoryLabel", "livenessConfig"], [1, "space-y-6", "p-6", "md:p-8"], [1, "scan-tool-strip"], [1, "min-w-0", "flex-1"], [1, "text-xs", "text-stone-600", "dark:text-stone-400"], ["mat-stroked-button", "", 1, "scan-tool-mat-btn-pill", "shrink-0", "!text-xs", 3, "click"], [1, "text-sm", "text-stone-600", "dark:text-stone-300"], [1, "mb-1", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-stone-600", "dark:text-stone-400"], [1, "mb-2", "text-xs", "text-stone-500"], [1, "scan-tool-dropzone", 3, "click", "drop", "dragover"], ["type", "file", 1, "hidden", 3, "change", "accept"], [1, "flex", "items-center", "gap-4", "p-4"], [1, "flex", "flex-col", "items-center", "justify-center", "px-6", "py-14"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "border-stone-200/90", "bg-stone-50/80", "px-4", "py-3", "dark:border-gray-700", "dark:bg-gray-800/40"], ["data-testid", "upload-liveness-card", 1, "rounded-xl", "border", "p-4", "transition-colors", 3, "ngClass"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "flex", "items-start", "gap-3", "min-w-0", "flex-1"], [1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "!h-4", "!w-4", "!text-[18px]"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-zinc-800", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-200"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["color", "primary", "data-testid", "upload-liveness-toggle", 3, "change", "checked"], [1, "mt-3.5", "space-y-3", "border-t", "border-zinc-200/80", "pt-3.5", "dark:border-zinc-800"], ["data-testid", "smart-scan-ocr-engine-selector", 1, "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "mb-3", "flex", "items-center", "justify-between", "gap-2"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], ["type", "button", 1, "flex", "flex-col", "items-start", "gap-1.5", "rounded-xl", "border", "p-3.5", "text-left", "transition-colors", 3, "click", "ngClass"], [1, "flex", "w-full", "items-center", "justify-between", "gap-2"], [1, "text-sm", "font-semibold", "text-zinc-950", "dark:text-zinc-100"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-zinc-800", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-200"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-emerald-500"], [1, "text-xs", "leading-4", "text-zinc-600", "dark:text-zinc-400"], [1, "rounded-full", "border", "border-zinc-200/85", "bg-zinc-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "flex", "flex-wrap", "justify-end", "gap-3", "border-t", "border-zinc-200/80", "pt-4", "dark:border-zinc-800"], ["type", "button", "data-testid", "upload-scan-submit-btn", 1, "inline-flex", "items-center", "gap-2", "rounded-lg", "bg-zinc-900", "px-5", "py-2.5", "text-sm", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-zinc-200", 3, "click", "disabled"], ["alt", "Front", 1, "h-20", "w-28", "rounded-xl", "border", "border-stone-200", "object-cover", "dark:border-gray-700", 3, "src"], [1, "text-sm", "font-medium", "text-stone-900", "dark:text-white"], ["mat-stroked-button", "", 1, "scan-tool-mat-btn-pill", "mt-2", "!text-xs", 3, "click"], [1, "icon-size-12", "mb-3", "text-stone-400", "dark:text-stone-500"], [1, "text-base", "font-medium", "text-stone-800", "dark:text-stone-200"], [1, "mt-1", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-col", "items-center", "justify-center", "px-6", "py-10"], ["alt", "Back", 1, "h-20", "w-28", "rounded-xl", "border", "border-stone-200", "object-cover", "dark:border-gray-700", 3, "src"], [1, "icon-size-10", "mb-2", "text-stone-400", "dark:text-stone-500"], [1, "text-sm", "font-medium", "text-stone-700", "dark:text-stone-300"], [1, "mt-0.5", "text-xs", "text-stone-600", "dark:text-stone-300"], ["color", "primary", 3, "ngModelChange", "ngModel"], [1, "grid", "grid-cols-2", "gap-2", "sm:grid-cols-4"], ["type", "button", 1, "flex", "items-center", "justify-between", "gap-1.5", "rounded-lg", "border", "px-2.5", "py-1.5", "text-left", "text-[11px]", "font-medium", "transition-colors", 3, "ngClass"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "inline-flex", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "p-0.5", "dark:border-zinc-800", "dark:bg-zinc-950"], ["type", "button", 1, "rounded-md", "px-2.5", "py-1", "text-[11px]", "font-medium", "transition-colors", 3, "ngClass"], [1, "inline-flex", "cursor-pointer", "items-center", "gap-1.5", "text-xs", "text-zinc-700", "select-none", "dark:text-zinc-300"], ["type", "checkbox", 1, "h-3.5", "w-3.5", "rounded", "border-zinc-300", "accent-zinc-900", "dark:border-zinc-700", "dark:accent-zinc-100", 3, "change", "checked"], ["type", "button", 1, "flex", "items-center", "justify-between", "gap-1.5", "rounded-lg", "border", "px-2.5", "py-1.5", "text-left", "text-[11px]", "font-medium", "transition-colors", 3, "click", "ngClass"], [1, "truncate"], [1, "h-1.5", "w-1.5", "shrink-0", "rounded-full", 3, "ngClass"], ["type", "button", 1, "rounded-md", "px-2.5", "py-1", "text-[11px]", "font-medium", "transition-colors", 3, "click", "ngClass"], ["diameter", "18", 1, "inline-block"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "grid", "grid-cols-2", "gap-3", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "px-5", "py-3.5", "shadow-sm", "sm:grid-cols-4", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "mt-0.5", "truncate", "text-xs", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-xs", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-xs", "font-medium", "text-zinc-800", "dark:text-zinc-200"], [1, "mt-0.5", "flex", "items-center", "gap-1.5", "text-xs", "font-medium", "text-zinc-800", "dark:text-zinc-200"], [3, "configChange", "runRequested", "liveness", "loading", "error", "canRun", "hasImage", "config"], [1, "border-b", "border-zinc-200/80", "dark:border-zinc-800", 3, "ngClass"], [1, "scan-tool-panel__header", "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "px-5", "py-4", "md:px-6"], [1, "text-base", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], ["type", "button", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["type", "button", 1, "rounded-lg", "bg-zinc-900", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-zinc-200", 3, "click"], [1, "p-5", "md:p-6"], [1, "scan-results-decision"], [1, "h-1.5", "w-1.5", "animate-pulse", "rounded-full", "bg-zinc-900", "dark:bg-zinc-100"], [1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-zinc-400"], [1, "flex", "items-start", "gap-3", "p-5", "md:p-6"], [1, "mt-1.5", "h-2.5", "w-2.5", "shrink-0", "rounded-full", 3, "ngClass"], [1, "text-sm", "font-semibold", 3, "ngClass"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2"], [1, "text-[11px]", "font-medium", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "px-2.5", "py-0.5", "font-mono", "text-xs", "font-semibold", "text-zinc-800", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-200"], [1, "!h-4", "!w-4", "!text-[16px]", "text-zinc-400"], [1, "inline-flex", "items-center", "rounded-lg", "border", "px-2.5", "py-0.5", "font-mono", "text-xs", "font-semibold", 3, "ngClass"], [1, "text-xs", "text-zinc-600", "dark:text-zinc-400"], [1, "mt-3.5", "flex", "items-center", "gap-3"], [1, "whitespace-nowrap", "text-[11px]", "font-medium", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "h-1.5", "flex-1", "overflow-hidden", "rounded-full", "bg-zinc-200/80", "dark:bg-zinc-800"], [1, "h-full", "rounded-full", "transition-all", "duration-500", 3, "ngClass"], [1, "min-w-[3rem]", "text-right", "text-xs", "font-semibold", "tabular-nums", 3, "ngClass"], [1, "flex", "cursor-pointer", "select-none", "items-center", "gap-2", "border-t", "border-zinc-200/75", "px-5", "py-2.5", "hover:bg-zinc-50/80", "dark:border-zinc-800", "dark:hover:bg-zinc-950/40", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "text-zinc-500", "transition-transform", "dark:text-zinc-400", 3, "ngClass"], [1, "px-5", "pb-4", "text-xs", "leading-relaxed", "text-zinc-700", "dark:text-zinc-300"], [1, "max-h-96", "overflow-auto", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50", "p-4", "font-mono", "text-xs", "text-zinc-800", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-200"], [1, "scan-results-record", "space-y-6"], [1, "results-section-heading"], [1, "space-y-4"], [1, "overflow-hidden", "rounded-3xl", "border", "border-stone-200/90", "bg-white", "dark:border-gray-700", "dark:bg-gray-900/50"], [1, "space-y-3"], [3, "validation"], [1, "scan-results-explainer"], [3, "scanResult", "documentType"], ["type", "button", 1, "block", "w-full", "cursor-zoom-in", "border-0", "bg-transparent", "p-0", 3, "click"], ["alt", "Document front", 1, "max-h-72", "w-full", "object-contain", 3, "src"], ["alt", "Document back", 1, "max-h-56", "w-full", "object-contain", 3, "src"], [1, "space-y-2"], [1, "text-sm", "font-medium", "text-stone-500", "dark:text-stone-400"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "dark:border-gray-700"], [1, "flex", "justify-between", "gap-4", "px-4", "py-3", 3, "ngClass"], [1, "break-all", "text-right", "text-sm", "font-medium", "text-stone-900", "dark:text-white"], [1, "grid", "grid-cols-1", "gap-6", "lg:grid-cols-2"], [1, "font-semibold", "text-stone-900", "dark:text-white"], [1, "text-xs", "text-stone-500"], ["alt", "Document front", 1, "max-h-80", "w-full", "object-contain", 3, "src"], ["alt", "Document back", 1, "max-h-60", "w-full", "object-contain", 3, "src"]], template: function ScanToolComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "header", 6)(3, "button", 7);
        \u0275\u0275listener("click", function ScanToolComponent_Template_button_click_3_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.goBack());
        });
        \u0275\u0275elementStart(4, "mat-icon", 8);
        \u0275\u0275text(5, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 9)(9, "div", 10)(10, "p", 11);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "h1", 12);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "p", 13);
        \u0275\u0275text(17);
        \u0275\u0275pipe(18, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "p", 14);
        \u0275\u0275text(20);
        \u0275\u0275pipe(21, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "div", 15)(23, "span", 16);
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "strong", 17);
        \u0275\u0275text(27);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "em", 18);
        \u0275\u0275text(29);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(30, "ol", 19);
        \u0275\u0275pipe(31, "transloco");
        \u0275\u0275repeaterCreate(32, ScanToolComponent_For_33_Template, 7, 12, "li", 20, _forTrack02);
        \u0275\u0275elementEnd();
        \u0275\u0275template(34, ScanToolComponent_Conditional_34_Template, 2, 1, "div", 21)(35, ScanToolComponent_Conditional_35_Template, 46, 23, "div", 22)(36, ScanToolComponent_Conditional_36_Template, 1, 8, "scan-tool-review-step", 23)(37, ScanToolComponent_Conditional_37_Template, 75, 35, "div", 24)(38, ScanToolComponent_Conditional_38_Template, 55, 44, "div", 25);
        \u0275\u0275elementEnd();
        \u0275\u0275element(39, "div", 26, 0);
        \u0275\u0275elementStart(41, "mat-menu", null, 1)(43, "button", 27);
        \u0275\u0275listener("click", function ScanToolComponent_Template_button_click_43_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.editContextDocumentType());
        });
        \u0275\u0275elementStart(44, "mat-icon");
        \u0275\u0275text(45, "edit");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "span");
        \u0275\u0275text(47);
        \u0275\u0275pipe(48, "transloco");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        const ownedTypeMenu_r50 = \u0275\u0275reference(42);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 20, "smartScan.back"), " ");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 22, "smartScan.journeyEyebrow"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 24, ctx.stepTitleKey), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 26, ctx.stepHelpKey), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 28, "smartScan.privacyNote"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 30, "smartScan.currentChoice"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.choiceLabel);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.choiceDetail);
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(31, 32, "smartScan.toolTitle"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.flowStepDefs);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.errorMessage ? 34 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step === "select" ? 35 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step === "preview" && ctx.selectedDocType() ? 36 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step === "upload" ? 37 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step === "results" && ctx.scanResult() ? 38 : -1);
        \u0275\u0275advance();
        \u0275\u0275styleProp("left", ctx.menuX, "px")("top", ctx.menuY, "px");
        \u0275\u0275property("matMenuTriggerFor", ownedTypeMenu_r50);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(48, 34, "smartScan.editDocumentType"));
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      LowerCasePipe,
      JsonPipe,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatDialogModule,
      MatIconModule,
      MatIcon,
      MatFormFieldModule,
      MatFormField,
      MatPrefix,
      MatSuffix,
      MatInputModule,
      MatInput,
      MatSelectModule,
      MatChipsModule,
      MatMenuModule,
      MatMenu,
      MatMenuItem,
      MatMenuTrigger,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSlideToggleModule,
      MatSlideToggle,
      TranslocoModule,
      TranslocoPipe,
      ScanToolReviewStepComponent,
      ScanToolSmartCheckResultComponent,
      BarcodeValidationPanelComponent,
      DocumentLivenessForensicsPanelComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.scan-tool-root[_ngcontent-%COMP%] {\n  --st-radius: 1.25rem;\n  --st-radius-sm: 0.875rem;\n}\n.scan-tool-steps__item--current[_ngcontent-%COMP%] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(28 25 23 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(255 255 255 / var(--tw-text-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.scan-tool-steps__item--current[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(28 25 23 / var(--tw-text-opacity, 1));\n}\n.scan-tool-steps__item--done[_ngcontent-%COMP%] {\n  background-color: rgb(231 229 228 / 0.8);\n  --tw-text-opacity: 1;\n  color: rgb(68 64 60 / var(--tw-text-opacity, 1));\n}\n.scan-tool-steps__item--done[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(51 65 85 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(231 229 228 / var(--tw-text-opacity, 1));\n}\n.scan-tool-steps__item--todo[_ngcontent-%COMP%] {\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  background-color: rgb(255 255 255 / 0.8);\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.scan-tool-steps__item--todo[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(100 116 139 / var(--tw-text-opacity, 1));\n}\n.scan-tool-doc-card[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  border-radius: 1.5rem;\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 200ms;\n}\n.scan-tool-doc-card[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.6);\n}\n.scan-tool-doc-card[_ngcontent-%COMP%] {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n.scan-tool-doc-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 12px 32px -12px rgba(15, 23, 42, 0.12);\n  --tw-border-opacity: 1;\n  border-color: rgb(214 211 209 / var(--tw-border-opacity, 1));\n}\n.scan-tool-doc-card[_ngcontent-%COMP%]:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(71 85 105 / var(--tw-border-opacity, 1));\n}\n.scan-tool-doc-card__media[_ngcontent-%COMP%] {\n  position: relative;\n  height: 9rem;\n  overflow: hidden;\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n}\n.scan-tool-doc-card__media[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  background-color: rgb(2 6 23 / 0.8);\n}\n.scan-tool-doc-card__code[_ngcontent-%COMP%] {\n  display: inline-block;\n  border-radius: 0.375rem;\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  padding-left: 0.5rem;\n  padding-right: 0.5rem;\n  padding-top: 0.125rem;\n  padding-bottom: 0.125rem;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.025em;\n  --tw-text-opacity: 1;\n  color: rgb(87 83 78 / var(--tw-text-opacity, 1));\n}\n.scan-tool-doc-card__code[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.scan-tool-panel[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.scan-tool-panel[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(24 24 27 / var(--tw-bg-opacity, 1));\n}\n.scan-tool-panel[_ngcontent-%COMP%] {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n.scan-tool-panel__header[_ngcontent-%COMP%] {\n  border-bottom-width: 1px;\n  border-color: rgb(228 228 231 / 0.8);\n}\n.scan-tool-panel__header[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n}\n.scan-tool-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.375rem;\n  border-radius: 9999px;\n  border-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(231 229 228 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding-left: 1rem;\n  padding-right: 1rem;\n  padding-top: 0.5rem;\n  padding-bottom: 0.5rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  --tw-text-opacity: 1;\n  color: rgb(68 64 60 / var(--tw-text-opacity, 1));\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 200ms;\n}\n.scan-tool-pill[_ngcontent-%COMP%]:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(214 211 209 / var(--tw-border-opacity, 1));\n}\n.scan-tool-pill[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(231 229 228 / var(--tw-text-opacity, 1));\n}\n.scan-tool-pill[_ngcontent-%COMP%]:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(71 85 105 / var(--tw-border-opacity, 1));\n}\n.scan-tool-pill--active[_ngcontent-%COMP%] {\n  --tw-border-opacity: 1;\n  border-color: rgb(28 25 23 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(28 25 23 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(255 255 255 / var(--tw-text-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.scan-tool-pill--active[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(245 245 244 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(28 25 23 / var(--tw-text-opacity, 1));\n}\n.scan-tool-chip[_ngcontent-%COMP%] {\n  border-radius: 9999px;\n  border-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(231 229 228 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding-left: 0.875rem;\n  padding-right: 0.875rem;\n  padding-top: 0.375rem;\n  padding-bottom: 0.375rem;\n  font-size: 0.625rem;\n  font-weight: 600;\n  --tw-text-opacity: 1;\n  color: rgb(87 83 78 / var(--tw-text-opacity, 1));\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 200ms;\n}\n.scan-tool-chip[_ngcontent-%COMP%]:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(214 211 209 / var(--tw-border-opacity, 1));\n}\n.scan-tool-chip[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(214 211 209 / var(--tw-text-opacity, 1));\n}\n.scan-tool-chip[_ngcontent-%COMP%]:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(71 85 105 / var(--tw-border-opacity, 1));\n}\n.scan-tool-chip--active[_ngcontent-%COMP%] {\n  --tw-border-opacity: 1;\n  border-color: rgb(28 25 23 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(28 25 23 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(255 255 255 / var(--tw-text-opacity, 1));\n}\n.scan-tool-chip--active[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(245 245 244 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(28 25 23 / var(--tw-text-opacity, 1));\n}\n.scan-tool-segment[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  gap: 0.25rem;\n  border-radius: 9999px;\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  padding: 0.25rem;\n}\n.scan-tool-segment[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));\n}\n.scan-tool-segment__option[_ngcontent-%COMP%] {\n  border-radius: 9999px;\n  padding-left: 1rem;\n  padding-right: 1rem;\n  padding-top: 0.375rem;\n  padding-bottom: 0.375rem;\n  font-size: 0.625rem;\n  font-weight: 600;\n  --tw-text-opacity: 1;\n  color: rgb(120 113 108 / var(--tw-text-opacity, 1));\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.scan-tool-segment__option[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.scan-tool-segment__option--active[_ngcontent-%COMP%] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(28 25 23 / var(--tw-text-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.scan-tool-segment__option--active[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(2 6 23 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(245 245 244 / var(--tw-text-opacity, 1));\n}\n.scan-tool-text-filter[_ngcontent-%COMP%] {\n  border-bottom-width: 2px;\n  border-color: transparent;\n  padding-bottom: 0.25rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  --tw-text-opacity: 1;\n  color: rgb(120 113 108 / var(--tw-text-opacity, 1));\n  transition-property:\n    color,\n    background-color,\n    border-color,\n    text-decoration-color,\n    fill,\n    stroke;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.scan-tool-text-filter[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.scan-tool-text-filter--active[_ngcontent-%COMP%] {\n  --tw-border-opacity: 1;\n  border-color: rgb(28 25 23 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(28 25 23 / var(--tw-text-opacity, 1));\n}\n.scan-tool-text-filter--active[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(245 245 244 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(245 245 244 / var(--tw-text-opacity, 1));\n}\n.scan-tool-dropzone[_ngcontent-%COMP%] {\n  cursor: pointer;\n  overflow: hidden;\n  border-radius: 1rem;\n  border-width: 2px;\n  border-style: dashed;\n  --tw-border-opacity: 1;\n  border-color: rgb(228 228 231 / var(--tw-border-opacity, 1));\n  background-color: rgb(250 250 250 / 0.6);\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 200ms;\n}\n.scan-tool-dropzone[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(9 9 11 / 0.4);\n}\n.scan-tool-dropzone[_ngcontent-%COMP%]:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(161 161 170 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(250 250 250 / var(--tw-bg-opacity, 1));\n}\n.scan-tool-dropzone[_ngcontent-%COMP%]:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(82 82 91 / var(--tw-border-opacity, 1));\n  background-color: rgb(24 24 27 / 0.6);\n}\n.scan-tool-strip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 0.75rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  background-color: rgb(250 250 250 / 0.7);\n  padding: 1rem;\n}\n.scan-tool-strip[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(9 9 11 / 0.6);\n}\n[_nghost-%COMP%]     .scan-tool-search .mat-mdc-text-field-wrapper {\n  background-color: transparent;\n}\n[_nghost-%COMP%]     .scan-tool-search .mdc-notched-outline .mdc-notched-outline__leading, \n[_nghost-%COMP%]     .scan-tool-search .mdc-notched-outline .mdc-notched-outline__notch, \n[_nghost-%COMP%]     .scan-tool-search .mdc-notched-outline .mdc-notched-outline__trailing {\n  border-color: rgb(231, 229, 228) !important;\n}\n[_nghost-%COMP%]     .scan-tool-search .mat-mdc-form-field-focus-overlay {\n  opacity: 0;\n}\n[_nghost-%COMP%]     .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__leading, \n[_nghost-%COMP%]     .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__notch, \n[_nghost-%COMP%]     .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__trailing {\n  border-color: rgb(120, 113, 108) !important;\n}\n[_nghost-%COMP%]     .dark .scan-tool-search .mdc-notched-outline .mdc-notched-outline__leading, \n[_nghost-%COMP%]     .dark .scan-tool-search .mdc-notched-outline .mdc-notched-outline__notch, \n[_nghost-%COMP%]     .dark .scan-tool-search .mdc-notched-outline .mdc-notched-outline__trailing {\n  border-color: rgb(63, 63, 70) !important;\n}\n[_nghost-%COMP%]     .dark .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__leading, \n[_nghost-%COMP%]     .dark .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__notch, \n[_nghost-%COMP%]     .dark .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__trailing {\n  border-color: rgb(161, 161, 170) !important;\n}\n[_nghost-%COMP%]     .scan-tool-mat-btn-pill.mat-mdc-unelevated-button, \n[_nghost-%COMP%]     .scan-tool-mat-btn-pill.mat-mdc-outlined-button {\n  border-radius: 9999px;\n}\n[_nghost-%COMP%]     .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked {\n  --mdc-switch-selected-track-color: #18181b;\n  --mdc-switch-selected-hover-track-color: #27272a;\n  --mdc-switch-selected-focus-track-color: #18181b;\n  --mdc-switch-selected-pressed-track-color: #27272a;\n  --mdc-switch-selected-handle-color: #ffffff;\n  --mdc-switch-selected-hover-handle-color: #ffffff;\n  --mdc-switch-selected-focus-handle-color: #ffffff;\n  --mdc-switch-selected-pressed-handle-color: #ffffff;\n  --mdc-switch-selected-icon-color: #18181b;\n}\n.dark[_nghost-%COMP%]     .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked, .dark   [_nghost-%COMP%]     .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked {\n  --mdc-switch-selected-track-color: #f4f4f5;\n  --mdc-switch-selected-hover-track-color: #e4e4e7;\n  --mdc-switch-selected-focus-track-color: #f4f4f5;\n  --mdc-switch-selected-pressed-track-color: #e4e4e7;\n  --mdc-switch-selected-handle-color: #18181b;\n  --mdc-switch-selected-hover-handle-color: #18181b;\n  --mdc-switch-selected-focus-handle-color: #18181b;\n  --mdc-switch-selected-pressed-handle-color: #18181b;\n  --mdc-switch-selected-icon-color: #f4f4f5;\n}\n.doc-type-card[_ngcontent-%COMP%] {\n}\n.scan-results-decision[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1.15fr) minmax(22rem, 0.85fr);\n}\n@media (max-width: 1024px) {\n  .scan-results-decision[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.scan-results-record[_ngcontent-%COMP%], \n.scan-results-explainer[_ngcontent-%COMP%] {\n  padding: 1.75rem;\n}\n.scan-results-explainer[_ngcontent-%COMP%] {\n  background: #1c1917;\n  color: #fafaf9;\n}\n.results-section-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.8rem;\n}\n.results-section-heading[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: grid;\n  flex: 0 0 1.8rem;\n  width: 1.8rem;\n  height: 1.8rem;\n  place-items: center;\n  border-radius: 999px;\n  background: #292524;\n  color: #fff;\n  font-size: 0.62rem;\n  font-weight: 750;\n}\n.results-section-heading[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #292524;\n  font-size: 0.95rem;\n  font-weight: 680;\n}\n.results-section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.45;\n}\n.dark[_nghost-%COMP%]   .scan-results-explainer[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .scan-results-explainer[_ngcontent-%COMP%] {\n  background: #020617;\n}\n.dark[_nghost-%COMP%]   .results-section-heading[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .results-section-heading[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  background: #334155;\n}\n.dark[_nghost-%COMP%]   .results-section-heading[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .results-section-heading[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .results-section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .results-section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n/*# sourceMappingURL=scan-tool.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScanToolComponent, [{
    type: Component,
    args: [{ selector: "scan-tool", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterModule,
      MatButtonModule,
      MatDialogModule,
      MatIconModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatChipsModule,
      MatMenuModule,
      MatProgressSpinnerModule,
      MatSlideToggleModule,
      TranslocoModule,
      ScanToolReviewStepComponent,
      ScanToolSmartCheckResultComponent,
      BarcodeValidationPanelComponent,
      DocumentLivenessForensicsPanelComponent
    ], template: `<div
    class="scan-tool-root flex flex-col flex-auto min-w-0 min-h-screen bg-[#FAFAFA] dark:bg-zinc-950"
>
    <div class="flex flex-col w-full max-w-5xl mx-auto px-5 py-8 md:px-8 md:py-10">
        <!-- Header -->
        <header class="mb-7 md:mb-8">
            <button
                type="button"
                class="mb-4 inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                (click)="goBack()"
            >
                <mat-icon class="!h-4 !w-4 !text-[16px]">arrow_back</mat-icon>
                {{ 'smartScan.back' | transloco }}
            </button>
            <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div class="min-w-0 flex-1 space-y-1.5">
                    <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                        {{ 'smartScan.journeyEyebrow' | transloco }}
                    </p>
                    <h1 class="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-3xl">
                        {{ stepTitleKey | transloco }}
                    </h1>
                    <p class="max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {{ stepHelpKey | transloco }}
                    </p>
                    <p class="text-xs leading-relaxed text-zinc-500 dark:text-zinc-500">
                        {{ 'smartScan.privacyNote' | transloco }}
                    </p>
                </div>
                <div
                    class="flex w-full max-w-xs flex-col items-start rounded-xl border border-zinc-200/85 bg-white px-4 py-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 lg:items-end"
                >
                    <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        {{ 'smartScan.currentChoice' | transloco }}
                    </span>
                    <strong class="mt-0.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{{ choiceLabel }}</strong>
                    <em class="mt-0.5 text-xs not-italic text-zinc-500 dark:text-zinc-400">{{ choiceDetail }}</em>
                </div>
            </div>
        </header>

        <ol class="mb-7 flex flex-col gap-2 sm:flex-row sm:flex-wrap" [attr.aria-label]="'smartScan.toolTitle' | transloco">
            @for (s of flowStepDefs; track s.id; let i = $index) {
                <li class="flex min-w-0 flex-1">
                    <button
                        type="button"
                        class="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors enabled:cursor-pointer disabled:cursor-default"
                        [disabled]="!canOpenFlowStep(s.id)"
                        [attr.aria-current]="isFlowStepCurrent(s.id) ? 'step' : null"
                        (click)="goToFlowStep(s.id)"
                        [ngClass]="{
                            'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900':
                                isFlowStepCurrent(s.id),
                            'border-zinc-200/85 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200':
                                isFlowStepDone(s.id),
                            'border-zinc-200/75 bg-zinc-50/80 text-zinc-400 dark:border-zinc-800/80 dark:bg-zinc-950 dark:text-zinc-500':
                                !isFlowStepCurrent(s.id) && !isFlowStepDone(s.id),
                        }"
                    >
                        <span
                            class="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold tabular-nums"
                            [ngClass]="
                                isFlowStepCurrent(s.id)
                                    ? 'bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100'
                                    : isFlowStepDone(s.id)
                                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                      : 'bg-zinc-200/80 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                            "
                        >{{ i + 1 }}</span>
                        <span class="truncate text-xs font-medium">{{ s.labelKey | transloco }}</span>
                    </button>
                </li>
            }
        </ol>

        @if (errorMessage) {
            <div
                class="mb-6 rounded-2xl border border-red-200/90 bg-red-50/90 p-4 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
            >
                {{ errorMessage }}
            </div>
        }

        <!-- ============================================ -->
        <!-- STEP 1: Select Country + Document Type       -->
        <!-- ============================================ -->
        @if (step === 'select') {
            <div class="flex flex-col gap-6">
            <div class="scan-tool-panel overflow-hidden">
                <div class="p-6 md:p-8">
                    <section>
                        <div class="mb-4 flex items-start gap-3">
                            <span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-stone-900 text-[11px] font-bold text-white dark:bg-stone-100 dark:text-stone-900">01</span>
                            <div>
                                <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                                    {{ 'smartScan.yourDocumentsTitle' | transloco }}
                                </h3>
                                <p class="mt-1 text-xs leading-relaxed text-stone-500">
                                    {{ 'smartScan.yourDocumentsHelp' | transloco }}
                                </p>
                            </div>
                        </div>
                        @if (recentLoading) {
                            <div class="flex justify-center py-8">
                                <mat-progress-spinner mode="indeterminate" diameter="32"></mat-progress-spinner>
                            </div>
                        } @else if (recentTypes.length === 0) {
                            <p class="rounded-2xl border border-dashed border-stone-200 px-4 py-6 text-sm text-stone-500 dark:border-gray-700">
                                {{ 'smartScan.yourDocumentsEmpty' | transloco }}
                            </p>
                        } @else {
                            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                @for (row of recentTypes; track row.documentType._id) {
                                    <div
                                        class="doc-type-card cursor-pointer"
                                        (click)="selectDocumentType(row.documentType)"
                                        (contextmenu)="onOwnedCardContextMenu($event, row.documentType)"
                                    >
                                        <div class="scan-tool-doc-card">
                                            <div class="scan-tool-doc-card__media">
                                                @if (flippedCardId === row.documentType._id && row.documentType.backImage) {
                                                    <img
                                                        [src]="row.documentType.backImage"
                                                        [alt]="row.documentType.name + ' (back)'"
                                                        class="h-full w-full object-contain"
                                                        loading="lazy"
                                                    />
                                                } @else if (row.documentType.frontImage) {
                                                    <img
                                                        [src]="row.documentType.frontImage"
                                                        [alt]="row.documentType.name"
                                                        class="h-full w-full object-contain"
                                                        loading="lazy"
                                                    />
                                                } @else {
                                                    <div
                                                        class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200/80 dark:from-gray-900 dark:to-gray-950"
                                                    >
                                                        <mat-icon
                                                            class="icon-size-16 text-stone-300 dark:text-stone-600"
                                                            [svgIcon]="'heroicons_outline:identification'"
                                                        ></mat-icon>
                                                    </div>
                                                }
                                                @if (row.documentType.client) {
                                                    <button
                                                        type="button"
                                                        mat-icon-button
                                                        class="absolute left-1 top-1 flex h-8 w-8 items-center justify-center rounded-lg bg-black/40 text-white hover:bg-black/60"
                                                        (click)="editDocumentType(row.documentType, $event)"
                                                        [attr.aria-label]="'smartScan.editDocumentType' | transloco"
                                                    >
                                                        <mat-icon class="icon-size-4">edit</mat-icon>
                                                    </button>
                                                }
                                                @if (row.documentType.backImage) {
                                                    <button
                                                        type="button"
                                                        mat-icon-button
                                                        class="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-lg bg-black/40 text-white hover:bg-black/60"
                                                        (click)="flipCard(row.documentType._id, $event)"
                                                    >
                                                        <mat-icon class="icon-size-4">{{
                                                            flippedCardId === row.documentType._id
                                                                ? 'flip_to_front'
                                                                : 'flip'
                                                        }}</mat-icon>
                                                    </button>
                                                }
                                            </div>
                                            <div class="p-4">
                                                <div class="min-w-0">
                                                    <span class="scan-tool-doc-card__code">{{ row.documentType.code }}</span>
                                                    <span class="ml-2 text-[10px] font-semibold uppercase tracking-wide text-stone-400">
                                                        {{ (row.owned ? 'smartScan.yourFields' : 'smartScan.verifikFields') | transloco }}
                                                    </span>
                                                    <p class="mt-2 truncate text-sm font-semibold text-stone-900 dark:text-white">
                                                        {{ row.documentType.name }}
                                                    </p>
                                                </div>
                                                <div class="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                                                    <span class="text-base leading-none">{{ getFlag(row.documentType.country || row.country) }}</span>
                                                    <span>{{ getCountryLabel(row.documentType.country || row.country) }}</span>
                                                    @if (row.documentType.category) {
                                                        <span>\xB7</span>
                                                        <span>{{ getCategoryLabel(row.documentType.category) }}</span>
                                                    }
                                                </div>
                                                <p class="mt-1 text-xs text-stone-500">
                                                    {{ 'smartScan.lastUsed' | transloco }} {{ formatLastUsed(row.lastUsedAt) }}
                                                </p>
                                                @if (!row.owned) {
                                                    <button
                                                        type="button"
                                                        class="mt-3 text-xs font-semibold text-stone-900 underline dark:text-stone-100"
                                                        (click)="useMyFields(row.documentType, $event)"
                                                    >
                                                        {{ 'smartScan.useMyFields' | transloco }}
                                                    </button>
                                                }
                                            </div>
                                        </div>
                                    </div>
                                }
                            </div>
                        }
                    </section>
                </div>
            </div>

            <div class="scan-tool-panel overflow-hidden">
                <div class="space-y-8 p-6 md:p-8">
                    <section class="flex flex-col gap-10">
                        <div class="flex items-start gap-3">
                            <span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-stone-200 text-[11px] font-bold text-stone-700 dark:bg-gray-800 dark:text-stone-200">02</span>
                            <div>
                                <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                                    {{ 'smartScan.allDocumentsTitle' | transloco }}
                                </h3>
                                <p class="mt-1 text-xs leading-relaxed text-stone-500">
                                    {{ 'smartScan.allDocumentsHelp' | transloco }}
                                </p>
                            </div>
                        </div>
                    <div>
                        <h3
                            class="mb-4 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
                        >
                            {{ 'smartScan.selectCountry' | transloco }}
                        </h3>
                        @if (!selectedCountry || countryPickerOpen) {
                            <div class="flex flex-wrap gap-2">
                                @for (c of countries; track c) {
                                    <button
                                        type="button"
                                        (click)="toggleCountry(c)"
                                        class="scan-tool-pill"
                                        [class.scan-tool-pill--active]="selectedCountry === c"
                                    >
                                        <span class="text-base leading-none">{{ getFlag(c) }}</span>
                                        <span>{{ getCountryLabel(c) }}</span>
                                    </button>
                                }
                            </div>
                        } @else {
                            <div class="flex flex-wrap items-center gap-3">
                                <span class="scan-tool-pill scan-tool-pill--active">
                                    <span class="text-base leading-none">{{ getFlag(selectedCountry) }}</span>
                                    <span>{{ getCountryLabel(selectedCountry) }}</span>
                                </span>
                                <button
                                    type="button"
                                    class="text-sm font-semibold text-stone-900 underline underline-offset-4 dark:text-stone-100"
                                    (click)="openCountryPicker()"
                                >
                                    {{ 'smartScan.changeCountry' | transloco }}
                                </button>
                            </div>
                        }
                    </div>

                    @if (selectedCountry) {
                        <div>
                            <mat-form-field
                                appearance="outline"
                                class="scan-tool-search w-full"
                                subscriptSizing="dynamic"
                            >
                                <mat-icon matPrefix class="mr-2 text-stone-400">search</mat-icon>
                                <input
                                    matInput
                                    [(ngModel)]="searchQuery"
                                    [placeholder]="'smartScan.searchPlaceholder' | transloco"
                                />
                                @if (searchQuery) {
                                    <button
                                        matSuffix
                                        mat-icon-button
                                        (click)="searchQuery = ''"
                                        type="button"
                                    >
                                        <mat-icon>close</mat-icon>
                                    </button>
                                }
                            </mat-form-field>
                        </div>

                        <div class="flex flex-col gap-6">
                            <div class="scan-tool-segment" role="group">
                                <button
                                    type="button"
                                    (click)="toggleMine(false)"
                                    class="scan-tool-segment__option"
                                    [class.scan-tool-segment__option--active]="!showMine"
                                >
                                    {{ 'smartScan.mineFilterAll' | transloco }}
                                </button>
                                <button
                                    type="button"
                                    (click)="toggleMine(true)"
                                    class="scan-tool-segment__option"
                                    [class.scan-tool-segment__option--active]="showMine"
                                >
                                    {{ 'smartScan.mineFilterMine' | transloco }}
                                </button>
                            </div>
                            <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
                                <button
                                    type="button"
                                    (click)="selectedCategory = ''"
                                    class="scan-tool-text-filter"
                                    [class.scan-tool-text-filter--active]="!selectedCategory"
                                >
                                    {{ 'smartScan.allCategories' | transloco }}
                                </button>
                                @for (cat of categories; track cat) {
                                    <button
                                        type="button"
                                        (click)="toggleCategory(cat)"
                                        class="scan-tool-text-filter"
                                        [class.scan-tool-text-filter--active]="selectedCategory === cat"
                                    >
                                        {{ getCategoryLabel(cat) }}
                                    </button>
                                }
                            </div>
                        </div>
                    }
                    </section>
                </div>

                <div
                    class="border-t border-stone-100 px-6 py-6 md:px-8 md:py-8 dark:border-gray-800"
                >
                    <h4
                        class="mb-4 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
                    >
                        {{ 'smartScan.selectDocumentType' | transloco }}
                    </h4>
                    @if (selectedCountry && !documentTypesLoading) {
                        <p class="mb-6 text-sm text-stone-600 dark:text-stone-400">
                            {{ filteredDocumentTypes.length }}
                            {{ 'smartScan.results' | transloco | lowercase }}
                        </p>
                    }

                    @if (!selectedCountry) {
                        <div
                            class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-200 bg-stone-50/50 py-16 text-center dark:border-gray-700 dark:bg-gray-950/30"
                        >
                            <mat-icon
                                class="icon-size-16 mb-4 text-stone-300 dark:text-stone-600"
                                [svgIcon]="'heroicons_outline:document-magnifying-glass'"
                            ></mat-icon>
                            <p class="text-base font-medium text-stone-600 dark:text-stone-400">
                                {{ 'smartScan.selectCountryToSeeTypes' | transloco }}
                            </p>
                        </div>
                    } @else if (documentTypesLoading) {
                        <div class="flex items-center justify-center py-16">
                            <mat-progress-spinner
                                mode="indeterminate"
                                diameter="36"
                            ></mat-progress-spinner>
                        </div>
                    } @else if (filteredDocumentTypes.length > 0) {
                        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            @for (dt of filteredDocumentTypes; track dt._id) {
                                <div
                                    class="doc-type-card cursor-pointer"
                                    (click)="selectDocumentType(dt)"
                                    (contextmenu)="onOwnedCardContextMenu($event, dt)"
                                >
                                    <div class="scan-tool-doc-card">
                                        <div class="scan-tool-doc-card__media">
                                            @if (flippedCardId === dt._id && dt.backImage) {
                                                <img
                                                    [src]="dt.backImage"
                                                    [alt]="dt.name + ' (back)'"
                                                    class="h-full w-full object-contain"
                                                    loading="lazy"
                                                />
                                            } @else if (dt.frontImage) {
                                                <img
                                                    [src]="dt.frontImage"
                                                    [alt]="dt.name"
                                                    class="h-full w-full object-contain"
                                                    loading="lazy"
                                                />
                                            } @else {
                                                <div
                                                    class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200/80 dark:from-gray-900 dark:to-gray-950"
                                                >
                                                    <mat-icon
                                                        class="icon-size-16 text-stone-300 dark:text-stone-600"
                                                        [svgIcon]="
                                                            'heroicons_outline:identification'
                                                        "
                                                    ></mat-icon>
                                                </div>
                                            }
                                            @if (dt.client) {
                                                <button
                                                    type="button"
                                                    mat-icon-button
                                                    class="absolute left-1 top-1 flex h-8 w-8 items-center justify-center rounded-lg bg-black/40 text-white hover:bg-black/60"
                                                    (click)="editDocumentType(dt, $event)"
                                                    [attr.aria-label]="'smartScan.editDocumentType' | transloco"
                                                >
                                                    <mat-icon class="icon-size-4">edit</mat-icon>
                                                </button>
                                            }
                                            @if (dt.backImage) {
                                                <button
                                                    type="button"
                                                    mat-icon-button
                                                    class="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-lg bg-black/40 text-white hover:bg-black/60"
                                                    (click)="flipCard(dt._id, $event)"
                                                    [title]="
                                                        flippedCardId === dt._id
                                                            ? 'Show front'
                                                            : 'Show back'
                                                    "
                                                >
                                                    <mat-icon class="icon-size-4">{{
                                                        flippedCardId === dt._id
                                                            ? 'flip_to_front'
                                                            : 'flip'
                                                    }}</mat-icon>
                                                </button>
                                            }
                                        </div>
                                        <div class="p-4">
                                            <div class="min-w-0">
                                                <span class="scan-tool-doc-card__code">{{
                                                    dt.code
                                                }}</span>
                                                @if (dt.client) {
                                                    <span class="ml-2 text-[10px] font-semibold uppercase tracking-wide text-stone-400">
                                                        {{ 'smartScan.yourFields' | transloco }}
                                                    </span>
                                                } @else {
                                                    <span class="ml-2 text-[10px] font-semibold uppercase tracking-wide text-stone-400">
                                                        {{ 'smartScan.verifikFields' | transloco }}
                                                    </span>
                                                }
                                                <p
                                                    class="mt-2 truncate text-sm font-semibold text-stone-900 dark:text-white"
                                                >
                                                    {{ dt.name }}
                                                </p>
                                            </div>
                                            <div
                                                class="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400"
                                            >
                                                <span class="text-base leading-none">{{
                                                    getFlag(dt.country)
                                                }}</span>
                                                <span>{{ getCountryLabel(dt.country) }}</span>
                                                <span>\xB7</span>
                                                <span>{{ getCategoryLabel(dt.category) }}</span>
                                            </div>
                                            @if (!dt.client) {
                                                <button
                                                    type="button"
                                                    class="mt-3 text-xs font-semibold text-stone-900 underline dark:text-stone-100"
                                                    (click)="useMyFields(dt, $event)"
                                                >
                                                    {{ 'smartScan.useMyFields' | transloco }}
                                                </button>
                                            }
                                        </div>
                                    </div>
                                </div>
                            }
                            <a
                                class="doc-type-card flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-stone-50/70 p-6 text-center transition hover:border-stone-400 dark:border-gray-600 dark:bg-gray-950/40"
                                [routerLink]="[basePath + '/document-type/new']"
                                [queryParams]="{ country: selectedCountry }"
                            >
                                <mat-icon class="icon-size-10 mb-3 text-stone-400">add</mat-icon>
                                <p class="text-sm font-semibold text-stone-800 dark:text-stone-100">
                                    {{ 'smartScan.addDocumentType' | transloco }}
                                </p>
                                <p class="mt-1 text-xs text-stone-500">
                                    {{ 'smartScan.addDocumentTypeHint' | transloco }}
                                </p>
                            </a>
                        </div>
                    } @else {
                        <div
                            class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-200 bg-stone-50/50 py-16 text-center dark:border-gray-700 dark:bg-gray-950/30"
                        >
                            <mat-icon
                                class="icon-size-16 mb-4 text-stone-300 dark:text-stone-600"
                                [svgIcon]="'heroicons_outline:document-magnifying-glass'"
                            ></mat-icon>
                            <p class="text-base font-medium text-stone-600 dark:text-stone-400">
                                {{ 'smartScan.noDocTypes' | transloco }}
                            </p>
                            <a
                                class="mt-4 text-sm font-semibold text-stone-900 underline dark:text-stone-100"
                                [routerLink]="[basePath + '/document-type/new']"
                                [queryParams]="{ country: selectedCountry }"
                            >
                                {{ 'smartScan.addDocumentType' | transloco }}
                            </a>
                        </div>
                    }
                </div>
            </div>
            </div>
        }

        <!-- ============================================ -->
        <!-- STEP 2: Preview selected document            -->
        <!-- ============================================ -->
        @if (step === 'preview' && selectedDocType()) {
            <scan-tool-review-step
                [documentType]="selectedDocType()!"
                [requiresBackSide]="requiresBackSide"
                [frontFields]="selectedTemplateFields"
                [backFields]="selectedTemplateBackFields"
                [flag]="getFlag(selectedDocType()!.country)"
                [countryLabel]="getCountryLabel(selectedDocType()!.country)"
                [categoryLabel]="getCategoryLabel(selectedDocType()!.category)"
                [livenessConfig]="livenessConfig()"
                (livenessConfigChange)="onLivenessConfigChange($event)"
                (changeDocument)="backToSelect()"
                (proceed)="proceedToUpload()"
                (changeFields)="changeSelectedFields()"
                (connectCheck)="connectGovernmentCheck()"
            />
        }

        <!-- ============================================ -->
        <!-- STEP 3: Upload Document                      -->
        <!-- ============================================ -->
        @if (step === 'upload') {
            <div class="scan-tool-panel overflow-hidden">
                <div class="space-y-6 p-6 md:p-8">
                    <div class="scan-tool-strip">
                        <span class="text-base leading-none">{{
                            getFlag(selectedDocType()?.country ?? '')
                        }}</span>
                        <div class="min-w-0 flex-1">
                            <p class="text-sm font-semibold text-stone-900 dark:text-white">
                                {{ selectedDocType()?.code }} \u2014 {{ selectedDocType()?.name }}
                            </p>
                            <p class="text-xs text-stone-600 dark:text-stone-400">
                                {{ getCountryLabel(selectedDocType()?.country ?? '') }} \xB7
                                {{ getCategoryLabel(selectedDocType()?.category ?? '') }}
                            </p>
                        </div>
                        <button
                            mat-stroked-button
                            (click)="backToPreview()"
                            class="scan-tool-mat-btn-pill shrink-0 !text-xs"
                        >
                            {{ 'smartScan.changeDocument' | transloco }}
                        </button>
                    </div>

                    <p class="text-sm text-stone-600 dark:text-stone-300">
                        {{ (requiresBackSide ? 'smartScan.uploadTwoSides' : 'smartScan.onePhotoHelp') | transloco }}
                    </p>
                    <div>
                        <h4
                            class="mb-1 text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400"
                        >
                            {{ 'smartScan.frontPhotoTitle' | transloco }}
                        </h4>
                        <p class="mb-2 text-xs text-stone-500">{{ 'smartScan.frontPhotoHelp' | transloco }}</p>
                        <div
                            class="scan-tool-dropzone"
                            (click)="triggerFrontInput()"
                            (drop)="onDropFront($event)"
                            (dragover)="onDragOver($event)"
                        >
                            <input
                                #frontInput
                                type="file"
                                [accept]="ACCEPTED"
                                (change)="onFrontSelected($event)"
                                class="hidden"
                            />
                            @if (frontUrl) {
                                <div class="flex items-center gap-4 p-4">
                                    <img
                                        [src]="frontUrl"
                                        alt="Front"
                                        class="h-20 w-28 rounded-xl border border-stone-200 object-cover dark:border-gray-700"
                                    />
                                    <div class="min-w-0 flex-1">
                                        <p
                                            class="text-sm font-medium text-stone-900 dark:text-white"
                                        >
                                            {{ frontFile?.name }}
                                        </p>
                                        <button
                                            mat-stroked-button
                                            (click)="triggerFrontInput(); $event.stopPropagation()"
                                            class="scan-tool-mat-btn-pill mt-2 !text-xs"
                                        >
                                            {{ 'smartReduce.changeImage' | transloco }}
                                        </button>
                                    </div>
                                </div>
                            } @else {
                                <div class="flex flex-col items-center justify-center px-6 py-14">
                                    <mat-icon
                                        class="icon-size-12 mb-3 text-stone-400 dark:text-stone-500"
                                        >cloud_upload</mat-icon
                                    >
                                    <p
                                        class="text-base font-medium text-stone-800 dark:text-stone-200"
                                    >
                                        {{ 'smartScan.dropZone' | transloco }}
                                    </p>
                                    <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                        JPG, JPEG, PNG
                                    </p>
                                </div>
                            }
                        </div>
                    </div>

                    @if (requiresBackSide) {
                        <div>
                            <h4
                                class="mb-1 text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400"
                            >
                                {{ 'smartScan.backPhotoTitle' | transloco }}
                            </h4>
                            <p class="mb-2 text-xs text-stone-500">{{ 'smartScan.backPhotoHelp' | transloco }}</p>
                            <div
                                class="scan-tool-dropzone"
                                (click)="triggerBackInput()"
                                (drop)="onDropBack($event)"
                                (dragover)="onDragOver($event)"
                            >
                                <input
                                    #backInput
                                    type="file"
                                    [accept]="ACCEPTED"
                                    (change)="onBackSelected($event)"
                                    class="hidden"
                                />
                                @if (backUrl) {
                                    <div class="flex items-center gap-4 p-4">
                                        <img
                                            [src]="backUrl"
                                            alt="Back"
                                            class="h-20 w-28 rounded-xl border border-stone-200 object-cover dark:border-gray-700"
                                        />
                                        <div class="min-w-0 flex-1">
                                            <p
                                                class="text-sm font-medium text-stone-900 dark:text-white"
                                            >
                                                {{ backFile?.name }}
                                            </p>
                                            <button
                                                mat-stroked-button
                                                (click)="
                                                    triggerBackInput(); $event.stopPropagation()
                                                "
                                                class="scan-tool-mat-btn-pill mt-2 !text-xs"
                                            >
                                                {{ 'smartReduce.changeImage' | transloco }}
                                            </button>
                                        </div>
                                    </div>
                                } @else {
                                    <div
                                        class="flex flex-col items-center justify-center px-6 py-10"
                                    >
                                        <mat-icon
                                            class="icon-size-10 mb-2 text-stone-400 dark:text-stone-500"
                                            >image</mat-icon
                                        >
                                        <p
                                            class="text-sm font-medium text-stone-700 dark:text-stone-300"
                                        >
                                            {{ 'smartScan.dropZone' | transloco }}
                                        </p>
                                    </div>
                                }
                            </div>
                        </div>
                    }

                    @if (offersColombianBarcodeValidation() && (backFile || requiresBackSide)) {
                        <div
                            class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200/90 bg-stone-50/80 px-4 py-3 dark:border-gray-700 dark:bg-gray-800/40"
                        >
                            <div class="min-w-0 flex-1">
                                <p class="text-sm font-semibold text-stone-900 dark:text-white">
                                    {{ 'smartScan.colombianBarcode.title' | transloco }}
                                </p>
                                <p class="mt-0.5 text-xs text-stone-600 dark:text-stone-300">
                                    {{ 'smartScan.colombianBarcode.subtitle' | transloco }}
                                </p>
                            </div>
                            <mat-slide-toggle
                                [(ngModel)]="colombianBarcodeValidation"
                                color="primary"
                            ></mat-slide-toggle>
                        </div>
                    }

                    <!-- Document Liveness & Anti-Spoofing Forensics (synced with Review step) -->
                    <div
                        class="rounded-xl border p-4 transition-colors"
                        [ngClass]="
                            livenessConfig().enabled
                                ? 'border-zinc-900/85 bg-white shadow-sm dark:border-zinc-200/80 dark:bg-zinc-900'
                                : 'border-zinc-200/85 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/40'
                        "
                        data-testid="upload-liveness-card"
                    >
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <div class="flex items-start gap-3 min-w-0 flex-1">
                                <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                                    <mat-icon class="!h-4 !w-4 !text-[18px]">verified_user</mat-icon>
                                </div>
                                <div class="min-w-0">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                            {{ 'smartScan.liveness.title' | transloco }}
                                        </p>
                                        @if (livenessConfig().enabled) {
                                            <span class="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-[10px] font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">
                                                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                                                {{ enabledLivenessPipelinesCount() }}/4 \xB7 {{ livenessConfig().calibration }}
                                            </span>
                                        }
                                    </div>
                                    <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                        {{ 'smartScan.liveness.uploadSubtitle' | transloco }}
                                    </p>
                                </div>
                            </div>
                            <mat-slide-toggle
                                [checked]="livenessConfig().enabled"
                                (change)="toggleUploadLiveness($event.checked)"
                                color="primary"
                                data-testid="upload-liveness-toggle"
                            ></mat-slide-toggle>
                        </div>

                        @if (livenessConfig().enabled) {
                            <div class="mt-3.5 space-y-3 border-t border-zinc-200/80 pt-3.5 dark:border-zinc-800">
                                <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                    @for (
                                        chip of [
                                            { key: 'screenReplay', icon: 'screenshot_monitor', label: 'smartScan.liveness.pipeline.screenReplay' },
                                            { key: 'printedCopy', icon: 'print', label: 'smartScan.liveness.pipeline.printedCopy' },
                                            { key: 'portraitSubstitution', icon: 'portrait', label: 'smartScan.liveness.pipeline.portraitSubstitution' },
                                            { key: 'digitalManipulation', icon: 'auto_fix_high', label: 'smartScan.liveness.pipeline.digitalManipulation' }
                                        ];
                                        track chip.key
                                    ) {
                                        <button
                                            type="button"
                                            (click)="toggleUploadLivenessPipeline($any(chip.key))"
                                            class="flex items-center justify-between gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium transition-colors"
                                            [ngClass]="
                                                isUploadLivenessPipelineEnabled($any(chip.key))
                                                    ? 'border-zinc-900 bg-zinc-50 text-zinc-900 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100'
                                                    : 'border-zinc-200/80 bg-white text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500'
                                            "
                                        >
                                            <span class="truncate">{{ chip.label | transloco }}</span>
                                            <span
                                                class="h-1.5 w-1.5 shrink-0 rounded-full"
                                                [ngClass]="
                                                    isUploadLivenessPipelineEnabled($any(chip.key))
                                                        ? 'bg-emerald-500'
                                                        : 'bg-zinc-300 dark:bg-zinc-700'
                                                "
                                            ></span>
                                        </button>
                                    }
                                </div>

                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <div class="inline-flex rounded-lg border border-zinc-200/90 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
                                        @for (opt of livenessCalibrationOptions; track opt.value) {
                                            <button
                                                type="button"
                                                (click)="setUploadLivenessCalibration(opt.value)"
                                                class="rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors"
                                                [ngClass]="
                                                    livenessConfig().calibration === opt.value
                                                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                                                "
                                            >
                                                {{ opt.labelKey | transloco }} \xB7 {{ opt.threshold }}%
                                            </button>
                                        }
                                    </div>

                                    <label class="inline-flex cursor-pointer items-center gap-1.5 text-xs text-zinc-700 select-none dark:text-zinc-300">
                                        <input
                                            type="checkbox"
                                            class="h-3.5 w-3.5 rounded border-zinc-300 accent-zinc-900 dark:border-zinc-700 dark:accent-zinc-100"
                                            [checked]="livenessConfig().includeForensicReport"
                                            (change)="toggleUploadForensicReport()"
                                        />
                                        <span>{{ 'smartScan.liveness.config.forensicReport' | transloco }}</span>
                                    </label>
                                </div>
                            </div>
                        }
                    </div>

                    <!-- UX-4: OCR Engine Selector (defaults to Scan Agent \u2605) -->
                    <div
                        class="rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
                        data-testid="smart-scan-ocr-engine-selector"
                    >
                        <div class="mb-3 flex items-center justify-between gap-2">
                            <span class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                OCR Engine
                            </span>
                            <span class="text-xs text-zinc-500 dark:text-zinc-400">
                                Default: Scan Agent \u2605
                            </span>
                        </div>
                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <button
                                type="button"
                                (click)="ocrEngine = 'SCAN_AGENT'"
                                class="flex flex-col items-start gap-1.5 rounded-xl border p-3.5 text-left transition-colors"
                                [ngClass]="
                                    ocrEngine === 'SCAN_AGENT'
                                        ? 'border-zinc-900 bg-white ring-1 ring-zinc-900 dark:border-zinc-100 dark:bg-zinc-900 dark:ring-zinc-100'
                                        : 'border-zinc-200/85 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700'
                                "
                            >
                                <div class="flex w-full items-center justify-between gap-2">
                                    <span class="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                                        Scan Agent \u2605
                                    </span>
                                    <span
                                        class="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-[10px] font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                                    >
                                        <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                                        Recommended \xB7 from $0.025
                                    </span>
                                </div>
                                <p class="text-xs leading-4 text-zinc-600 dark:text-zinc-400">
                                    Fast AI extraction for IDs, passports &amp; custom documents ($0.070 PAYG).
                                </p>
                            </button>

                            <button
                                type="button"
                                (click)="ocrEngine = 'SCAN_STUDIO'"
                                class="flex flex-col items-start gap-1.5 rounded-xl border p-3.5 text-left transition-colors"
                                [ngClass]="
                                    ocrEngine === 'SCAN_STUDIO'
                                        ? 'border-zinc-900 bg-white ring-1 ring-zinc-900 dark:border-zinc-100 dark:bg-zinc-900 dark:ring-zinc-100'
                                        : 'border-zinc-200/85 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700'
                                "
                            >
                                <div class="flex w-full items-center justify-between gap-2">
                                    <span class="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                                        Scan Studio v3
                                    </span>
                                    <span
                                        class="rounded-full border border-zinc-200/85 bg-zinc-50 px-2 py-0.5 text-[10px] font-semibold text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                                    >
                                        Specialized MRZ/PDF417 \xB7 from $0.125
                                    </span>
                                </div>
                                <p class="text-xs leading-4 text-zinc-600 dark:text-zinc-400">
                                    Specialized MRZ &amp; PDF417 barcode extraction engine ($0.200 PAYG).
                                </p>
                            </button>
                        </div>
                    </div>

                    <div class="flex flex-wrap justify-end gap-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                        <button
                            type="button"
                            (click)="scanDocument()"
                            [disabled]="!frontFile || scanLoading()"
                            class="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                            data-testid="upload-scan-submit-btn"
                        >
                            @if (scanLoading()) {
                                <mat-spinner diameter="18" class="inline-block"></mat-spinner>
                                <span>{{ 'smartScan.scanning' | transloco }}</span>
                            } @else {
                                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">document_scanner</mat-icon>
                                <span>{{ 'smartScan.scanDocument' | transloco }}</span>
                            }
                        </button>
                    </div>
                </div>
            </div>
        }

        <!-- ============================================ -->
        <!-- STEP 4: Results                              -->
        <!-- ============================================ -->
        @if (step === 'results' && scanResult()) {
            <div class="space-y-5">
            <!-- What Was Scanned & How Provenance Strip -->
            <div class="grid grid-cols-2 gap-3 rounded-xl border border-zinc-200/85 bg-white px-5 py-3.5 shadow-sm sm:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-900">
                <div>
                    <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        {{ 'smartScan.liveness.provenance.whatScanned' | transloco }}
                    </div>
                    <div class="mt-0.5 truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {{ scanResult()!.documentType }}{{ selectedDocType()?.name ? ' \u2014 ' + selectedDocType()!.name : '' }}
                    </div>
                </div>
                <div>
                    <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        {{ 'smartScan.liveness.provenance.howChecked' | transloco }}
                    </div>
                    <div class="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {{ ocrEngine === 'SCAN_STUDIO' ? 'Scan Studio v3' : 'Scan Agent \u2605' }}
                    </div>
                </div>
                <div>
                    <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        {{ 'smartScan.liveness.provenance.sidesCaptured' | transloco }}
                    </div>
                    <div class="mt-0.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                        {{ scanResult()!.backUrl ? ('smartScan.liveness.provenance.frontAndBack' | transloco) : ('smartScan.liveness.provenance.frontOnly' | transloco) }}
                    </div>
                </div>
                <div>
                    <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        {{ 'smartScan.liveness.title' | transloco }}
                    </div>
                    <div class="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                        @if (livenessLoading()) {
                            <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-900 dark:bg-zinc-100"></span>
                            <span>{{ 'smartScan.liveness.status.running' | transloco }}</span>
                        } @else if (currentResultLiveness()) {
                            @let liv = currentResultLiveness()!;
                            <span class="h-1.5 w-1.5 rounded-full" [ngClass]="liv.isLive ? 'bg-emerald-500' : 'bg-rose-500'"></span>
                            <span>{{ liv.isLive ? ('smartScan.liveness.verdict.live' | transloco) : ('smartScan.liveness.verdict.spoof' | transloco) }}</span>
                        } @else {
                            <span class="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
                            <span>{{ 'smartScan.liveness.status.notRun' | transloco }}</span>
                        }
                    </div>
                </div>
            </div>

            <!-- Document Liveness & Forensics Panel -->
            <document-liveness-forensics-panel
                [liveness]="currentResultLiveness()"
                [loading]="livenessLoading()"
                [error]="livenessError()"
                [canRun]="true"
                [hasImage]="hasLivenessImageSource()"
                [config]="livenessConfig()"
                (configChange)="onLivenessConfigChange($event)"
                (runRequested)="runDocumentLivenessOnResult($event)"
            />

            <div class="scan-tool-panel overflow-hidden">
                @if (getClassification(); as classification) {
                    <div
                        class="border-b border-zinc-200/80 dark:border-zinc-800"
                        [ngClass]="
                            classification.isMatch
                                ? 'bg-white dark:bg-zinc-900'
                                : 'bg-rose-50/40 dark:bg-rose-950/20'
                        "
                    >
                        <div class="flex items-start gap-3 p-5 md:p-6">
                            <span
                                class="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                                [ngClass]="classification.isMatch ? 'bg-emerald-500' : 'bg-rose-500'"
                            ></span>
                            <div class="min-w-0 flex-1">
                                <p
                                    class="text-sm font-semibold"
                                    [ngClass]="
                                        classification.isMatch
                                            ? 'text-zinc-900 dark:text-zinc-100'
                                            : 'text-rose-900 dark:text-rose-200'
                                    "
                                >
                                    {{
                                        classification.isMatch
                                            ? ('smartScan.classificationMatch' | transloco)
                                            : ('smartScan.classificationMismatch' | transloco)
                                    }}
                                </p>

                                <div class="mt-3 flex flex-wrap items-center gap-2">
                                    <span
                                        class="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                        >{{ 'smartScan.requestedType' | transloco }}</span
                                    >
                                    <span
                                        class="inline-flex items-center rounded-lg border border-zinc-200/90 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                                    >
                                        {{ classification.requestedDocumentType }}
                                    </span>
                                    <mat-icon class="!h-4 !w-4 !text-[16px] text-zinc-400"
                                        >arrow_forward</mat-icon
                                    >
                                    <span
                                        class="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                        >{{ 'smartScan.detectedType' | transloco }}</span
                                    >
                                    <span
                                        class="inline-flex items-center rounded-lg border px-2.5 py-0.5 font-mono text-xs font-semibold"
                                        [ngClass]="
                                            classification.isMatch
                                                ? 'border-zinc-300 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100'
                                                : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200'
                                        "
                                    >
                                        {{ classification.detectedDocumentType }}
                                    </span>
                                    @if (classification.detectedDocumentName) {
                                        <span class="text-xs text-zinc-600 dark:text-zinc-400">{{
                                            classification.detectedDocumentName
                                        }}</span>
                                    }
                                </div>

                                <div class="mt-3.5 flex items-center gap-3">
                                    <span
                                        class="whitespace-nowrap text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                        >{{ 'smartScan.confidence' | transloco }}</span
                                    >
                                    <div
                                        class="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-200/80 dark:bg-zinc-800"
                                    >
                                        <div
                                            class="h-full rounded-full transition-all duration-500"
                                            [ngClass]="
                                                confidencePercent >= 50
                                                    ? 'bg-zinc-900 dark:bg-zinc-100'
                                                    : 'bg-rose-600 dark:bg-rose-500'
                                            "
                                            [style.width.%]="confidencePercent"
                                        ></div>
                                    </div>
                                    <span
                                        class="min-w-[3rem] text-right text-xs font-semibold tabular-nums"
                                        [ngClass]="
                                            confidencePercent >= 50
                                                ? 'text-zinc-900 dark:text-zinc-100'
                                                : 'text-rose-700 dark:text-rose-400'
                                        "
                                        >{{ confidencePercent }}%</span
                                    >
                                </div>
                            </div>
                        </div>

                        @if (classification.reason) {
                            <div
                                class="flex cursor-pointer select-none items-center gap-2 border-t border-zinc-200/75 px-5 py-2.5 hover:bg-zinc-50/80 dark:border-zinc-800 dark:hover:bg-zinc-950/40"
                                (click)="showClassificationReason = !showClassificationReason"
                            >
                                <mat-icon
                                    class="!h-4 !w-4 !text-[16px] text-zinc-500 transition-transform dark:text-zinc-400"
                                    [ngClass]="{ 'rotate-90': showClassificationReason }"
                                >
                                    chevron_right
                                </mat-icon>
                                <span
                                    class="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                >
                                    {{
                                        showClassificationReason
                                            ? ('smartScan.hideReason' | transloco)
                                            : ('smartScan.showReason' | transloco)
                                    }}
                                </span>
                            </div>
                            @if (showClassificationReason) {
                                <div class="px-5 pb-4 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                                    {{ classification.reason }}
                                </div>
                            }
                        }
                    </div>
                }

                <div
                    class="scan-tool-panel__header flex flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-6"
                >
                    <h3 class="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        {{ 'smartScan.results' | transloco }}
                    </h3>
                    <div class="flex flex-wrap gap-2">
                        <button
                            type="button"
                            (click)="showRawJson = !showRawJson"
                            class="rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            {{ 'smartScan.rawJson' | transloco }}
                        </button>
                        <button
                            type="button"
                            (click)="scanSimilar()"
                            class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">content_copy</mat-icon>
                            {{ 'smartScan.scanSimilar' | transloco }}
                        </button>
                        <button
                            type="button"
                            (click)="reset()"
                            class="rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            {{ 'smartScan.scanAnother' | transloco }}
                        </button>
                        <button
                            type="button"
                            (click)="goToList()"
                            class="rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                        >
                            {{ 'smartScan.viewInHistory' | transloco }}
                        </button>
                    </div>
                </div>

                @if (showRawJson) {
                    <div class="p-5 md:p-6">
                        <pre
                            class="max-h-96 overflow-auto rounded-xl border border-zinc-200/85 bg-zinc-50 p-4 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                            >{{ sanitizedScanResultForJson() | json }}</pre
                        >
                    </div>
                } @else if (smartCheck && scanResult()) {
                    @let result = scanResult()!;
                    <div class="scan-results-decision">
                        <section class="scan-results-record space-y-6">
                            <div class="results-section-heading">
                                <span>01</span>
                                <div>
                                    <h4>{{ 'smartScan.extractedFields' | transloco }}</h4>
                                    <p>{{ (requiresBackSide ? 'smartScan.backPhotoHelp' : 'smartScan.onePhotoHelp') | transloco }}</p>
                                </div>
                            </div>

                            <div class="space-y-4">
                                @if (result.url) {
                                    <div
                                        class="overflow-hidden rounded-3xl border border-stone-200/90 bg-white dark:border-gray-700 dark:bg-gray-900/50"
                                    >
                                        <button
                                            type="button"
                                            class="block w-full cursor-zoom-in border-0 bg-transparent p-0"
                                            (click)="openImagePreview(result.url, selectedDocType()?.name)"
                                        >
                                            <img
                                                [src]="result.url"
                                                alt="Document front"
                                                class="max-h-72 w-full object-contain"
                                            />
                                        </button>
                                    </div>
                                }
                                @if (result.backUrl) {
                                    <div
                                        class="overflow-hidden rounded-3xl border border-stone-200/90 bg-white dark:border-gray-700 dark:bg-gray-900/50"
                                    >
                                        <button
                                            type="button"
                                            class="block w-full cursor-zoom-in border-0 bg-transparent p-0"
                                            (click)="openImagePreview(result.backUrl, selectedDocType()?.name)"
                                        >
                                            <img
                                                [src]="result.backUrl"
                                                alt="Document back"
                                                class="max-h-56 w-full object-contain"
                                            />
                                        </button>
                                    </div>
                                }
                            </div>

                            <div class="space-y-3">
                                <barcode-validation-panel [validation]="barcodeValidation()" />
                                @for (section of extractionSections(); track section.id) {
                                    @if (section.fields.length) {
                                        <div class="space-y-2">
                                            @if (section.labelKey) {
                                                <h5 class="text-sm font-medium text-stone-500 dark:text-stone-400">
                                                    {{ section.labelKey | transloco }}
                                                </h5>
                                            }
                                            <div
                                                class="overflow-hidden rounded-2xl border border-stone-200/90 dark:border-gray-700"
                                            >
                                                @for (f of section.fields; track f.key; let i = $index) {
                                                    <div
                                                        class="flex justify-between gap-4 px-4 py-3"
                                                        [ngClass]="{
                                                            'bg-stone-50/80 dark:bg-gray-800/40': i % 2 === 0,
                                                        }"
                                                    >
                                                        <span
                                                            class="text-sm font-medium text-stone-500 dark:text-stone-400"
                                                            >{{ f.key }}</span
                                                        >
                                                        <span
                                                            class="break-all text-right text-sm font-medium text-stone-900 dark:text-white"
                                                            >{{ f.value }}</span
                                                        >
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    }
                                }
                            </div>
                        </section>

                        <aside class="scan-results-explainer">
                            <scan-tool-smart-check-result
                                [scanResult]="result"
                                [documentType]="selectedDocType()"
                            />
                        </aside>
                    </div>
                } @else {
                    <div class="space-y-6 p-6 md:p-8">
                        <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
                            <div class="space-y-4">
                                @if (scanResult()?.url) {
                                    <div
                                        class="overflow-hidden rounded-3xl border border-stone-200/90 bg-white dark:border-gray-700 dark:bg-gray-900/50"
                                    >
                                        <button
                                            type="button"
                                            class="block w-full cursor-zoom-in border-0 bg-transparent p-0"
                                            (click)="openImagePreview(scanResult()!.url, selectedDocType()?.name)"
                                        >
                                            <img
                                                [src]="scanResult()!.url"
                                                alt="Document front"
                                                class="max-h-80 w-full object-contain"
                                            />
                                        </button>
                                    </div>
                                }
                                @if (scanResult()?.backUrl) {
                                    <div
                                        class="overflow-hidden rounded-3xl border border-stone-200/90 bg-white dark:border-gray-700 dark:bg-gray-900/50"
                                    >
                                        <button
                                            type="button"
                                            class="block w-full cursor-zoom-in border-0 bg-transparent p-0"
                                            (click)="openImagePreview(scanResult()!.backUrl, selectedDocType()?.name)"
                                        >
                                            <img
                                                [src]="scanResult()!.backUrl"
                                                alt="Document back"
                                                class="max-h-60 w-full object-contain"
                                            />
                                        </button>
                                    </div>
                                }
                            </div>

                            <div class="space-y-3">
                                <barcode-validation-panel [validation]="barcodeValidation()" />
                                <h4 class="font-semibold text-stone-900 dark:text-white">
                                    {{ 'smartScan.extractedFields' | transloco }}
                                </h4>
                                <p class="text-xs text-stone-500">
                                    {{ (requiresBackSide ? 'smartScan.backPhotoHelp' : 'smartScan.onePhotoHelp') | transloco }}
                                </p>
                                @for (section of extractionSections(); track section.id) {
                                    @if (section.fields.length) {
                                        <div class="space-y-2">
                                            @if (section.labelKey) {
                                                <h5 class="text-sm font-medium text-stone-500 dark:text-stone-400">
                                                    {{ section.labelKey | transloco }}
                                                </h5>
                                            }
                                            <div
                                                class="overflow-hidden rounded-2xl border border-stone-200/90 dark:border-gray-700"
                                            >
                                                @for (f of section.fields; track f.key; let i = $index) {
                                                    <div
                                                        class="flex justify-between gap-4 px-4 py-3"
                                                        [ngClass]="{
                                                            'bg-stone-50/80 dark:bg-gray-800/40': i % 2 === 0,
                                                        }"
                                                    >
                                                        <span
                                                            class="text-sm font-medium text-stone-500 dark:text-stone-400"
                                                            >{{ f.key }}</span
                                                        >
                                                        <span
                                                            class="break-all text-right text-sm font-medium text-stone-900 dark:text-white"
                                                            >{{ f.value }}</span
                                                        >
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    }
                                }
                            </div>
                        </div>
                    </div>
                }
            </div>
            </div>
        }
    </div>
    <div
        class="fixed z-50 h-0 w-0"
        [style.left.px]="menuX"
        [style.top.px]="menuY"
        [matMenuTriggerFor]="ownedTypeMenu"
        #editMenuTrigger="matMenuTrigger"
    ></div>
    <mat-menu #ownedTypeMenu="matMenu">
        <button mat-menu-item type="button" (click)="editContextDocumentType()">
            <mat-icon>edit</mat-icon>
            <span>{{ 'smartScan.editDocumentType' | transloco }}</span>
        </button>
    </mat-menu>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-enroll/smart-scan/scan-tool/scan-tool.component.scss */\n:host {\n  display: block;\n}\n.scan-tool-root {\n  --st-radius: 1.25rem;\n  --st-radius-sm: 0.875rem;\n}\n.scan-tool-steps__item--current {\n  --tw-bg-opacity: 1;\n  background-color: rgb(28 25 23 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(255 255 255 / var(--tw-text-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.scan-tool-steps__item--current:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(28 25 23 / var(--tw-text-opacity, 1));\n}\n.scan-tool-steps__item--done {\n  background-color: rgb(231 229 228 / 0.8);\n  --tw-text-opacity: 1;\n  color: rgb(68 64 60 / var(--tw-text-opacity, 1));\n}\n.scan-tool-steps__item--done:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(51 65 85 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(231 229 228 / var(--tw-text-opacity, 1));\n}\n.scan-tool-steps__item--todo {\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  background-color: rgb(255 255 255 / 0.8);\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.scan-tool-steps__item--todo:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(100 116 139 / var(--tw-text-opacity, 1));\n}\n.scan-tool-doc-card {\n  position: relative;\n  overflow: hidden;\n  border-radius: 1.5rem;\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 200ms;\n}\n.scan-tool-doc-card:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.6);\n}\n.scan-tool-doc-card {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n.scan-tool-doc-card:hover {\n  box-shadow: 0 12px 32px -12px rgba(15, 23, 42, 0.12);\n  --tw-border-opacity: 1;\n  border-color: rgb(214 211 209 / var(--tw-border-opacity, 1));\n}\n.scan-tool-doc-card:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(71 85 105 / var(--tw-border-opacity, 1));\n}\n.scan-tool-doc-card__media {\n  position: relative;\n  height: 9rem;\n  overflow: hidden;\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n}\n.scan-tool-doc-card__media:where(.dark, .dark *) {\n  background-color: rgb(2 6 23 / 0.8);\n}\n.scan-tool-doc-card__code {\n  display: inline-block;\n  border-radius: 0.375rem;\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  padding-left: 0.5rem;\n  padding-right: 0.5rem;\n  padding-top: 0.125rem;\n  padding-bottom: 0.125rem;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.025em;\n  --tw-text-opacity: 1;\n  color: rgb(87 83 78 / var(--tw-text-opacity, 1));\n}\n.scan-tool-doc-card__code:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.scan-tool-panel {\n  overflow: hidden;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.scan-tool-panel:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(24 24 27 / var(--tw-bg-opacity, 1));\n}\n.scan-tool-panel {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n.scan-tool-panel__header {\n  border-bottom-width: 1px;\n  border-color: rgb(228 228 231 / 0.8);\n}\n.scan-tool-panel__header:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n}\n.scan-tool-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.375rem;\n  border-radius: 9999px;\n  border-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(231 229 228 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding-left: 1rem;\n  padding-right: 1rem;\n  padding-top: 0.5rem;\n  padding-bottom: 0.5rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  --tw-text-opacity: 1;\n  color: rgb(68 64 60 / var(--tw-text-opacity, 1));\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 200ms;\n}\n.scan-tool-pill:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(214 211 209 / var(--tw-border-opacity, 1));\n}\n.scan-tool-pill:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(231 229 228 / var(--tw-text-opacity, 1));\n}\n.scan-tool-pill:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(71 85 105 / var(--tw-border-opacity, 1));\n}\n.scan-tool-pill--active {\n  --tw-border-opacity: 1;\n  border-color: rgb(28 25 23 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(28 25 23 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(255 255 255 / var(--tw-text-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.scan-tool-pill--active:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(245 245 244 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(28 25 23 / var(--tw-text-opacity, 1));\n}\n.scan-tool-chip {\n  border-radius: 9999px;\n  border-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(231 229 228 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding-left: 0.875rem;\n  padding-right: 0.875rem;\n  padding-top: 0.375rem;\n  padding-bottom: 0.375rem;\n  font-size: 0.625rem;\n  font-weight: 600;\n  --tw-text-opacity: 1;\n  color: rgb(87 83 78 / var(--tw-text-opacity, 1));\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 200ms;\n}\n.scan-tool-chip:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(214 211 209 / var(--tw-border-opacity, 1));\n}\n.scan-tool-chip:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(214 211 209 / var(--tw-text-opacity, 1));\n}\n.scan-tool-chip:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(71 85 105 / var(--tw-border-opacity, 1));\n}\n.scan-tool-chip--active {\n  --tw-border-opacity: 1;\n  border-color: rgb(28 25 23 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(28 25 23 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(255 255 255 / var(--tw-text-opacity, 1));\n}\n.scan-tool-chip--active:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(245 245 244 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(28 25 23 / var(--tw-text-opacity, 1));\n}\n.scan-tool-segment {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  gap: 0.25rem;\n  border-radius: 9999px;\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  padding: 0.25rem;\n}\n.scan-tool-segment:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));\n}\n.scan-tool-segment__option {\n  border-radius: 9999px;\n  padding-left: 1rem;\n  padding-right: 1rem;\n  padding-top: 0.375rem;\n  padding-bottom: 0.375rem;\n  font-size: 0.625rem;\n  font-weight: 600;\n  --tw-text-opacity: 1;\n  color: rgb(120 113 108 / var(--tw-text-opacity, 1));\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.scan-tool-segment__option:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.scan-tool-segment__option--active {\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(28 25 23 / var(--tw-text-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.scan-tool-segment__option--active:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(2 6 23 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(245 245 244 / var(--tw-text-opacity, 1));\n}\n.scan-tool-text-filter {\n  border-bottom-width: 2px;\n  border-color: transparent;\n  padding-bottom: 0.25rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  --tw-text-opacity: 1;\n  color: rgb(120 113 108 / var(--tw-text-opacity, 1));\n  transition-property:\n    color,\n    background-color,\n    border-color,\n    text-decoration-color,\n    fill,\n    stroke;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.scan-tool-text-filter:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.scan-tool-text-filter--active {\n  --tw-border-opacity: 1;\n  border-color: rgb(28 25 23 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(28 25 23 / var(--tw-text-opacity, 1));\n}\n.scan-tool-text-filter--active:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(245 245 244 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(245 245 244 / var(--tw-text-opacity, 1));\n}\n.scan-tool-dropzone {\n  cursor: pointer;\n  overflow: hidden;\n  border-radius: 1rem;\n  border-width: 2px;\n  border-style: dashed;\n  --tw-border-opacity: 1;\n  border-color: rgb(228 228 231 / var(--tw-border-opacity, 1));\n  background-color: rgb(250 250 250 / 0.6);\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 200ms;\n}\n.scan-tool-dropzone:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(9 9 11 / 0.4);\n}\n.scan-tool-dropzone:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(161 161 170 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(250 250 250 / var(--tw-bg-opacity, 1));\n}\n.scan-tool-dropzone:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(82 82 91 / var(--tw-border-opacity, 1));\n  background-color: rgb(24 24 27 / 0.6);\n}\n.scan-tool-strip {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 0.75rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  background-color: rgb(250 250 250 / 0.7);\n  padding: 1rem;\n}\n.scan-tool-strip:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(9 9 11 / 0.6);\n}\n:host ::ng-deep .scan-tool-search .mat-mdc-text-field-wrapper {\n  background-color: transparent;\n}\n:host ::ng-deep .scan-tool-search .mdc-notched-outline .mdc-notched-outline__leading,\n:host ::ng-deep .scan-tool-search .mdc-notched-outline .mdc-notched-outline__notch,\n:host ::ng-deep .scan-tool-search .mdc-notched-outline .mdc-notched-outline__trailing {\n  border-color: rgb(231, 229, 228) !important;\n}\n:host ::ng-deep .scan-tool-search .mat-mdc-form-field-focus-overlay {\n  opacity: 0;\n}\n:host ::ng-deep .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__leading,\n:host ::ng-deep .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__notch,\n:host ::ng-deep .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__trailing {\n  border-color: rgb(120, 113, 108) !important;\n}\n:host ::ng-deep .dark .scan-tool-search .mdc-notched-outline .mdc-notched-outline__leading,\n:host ::ng-deep .dark .scan-tool-search .mdc-notched-outline .mdc-notched-outline__notch,\n:host ::ng-deep .dark .scan-tool-search .mdc-notched-outline .mdc-notched-outline__trailing {\n  border-color: rgb(63, 63, 70) !important;\n}\n:host ::ng-deep .dark .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__leading,\n:host ::ng-deep .dark .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__notch,\n:host ::ng-deep .dark .scan-tool-search.mat-focused .mdc-notched-outline .mdc-notched-outline__trailing {\n  border-color: rgb(161, 161, 170) !important;\n}\n:host ::ng-deep .scan-tool-mat-btn-pill.mat-mdc-unelevated-button,\n:host ::ng-deep .scan-tool-mat-btn-pill.mat-mdc-outlined-button {\n  border-radius: 9999px;\n}\n:host ::ng-deep .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked {\n  --mdc-switch-selected-track-color: #18181b;\n  --mdc-switch-selected-hover-track-color: #27272a;\n  --mdc-switch-selected-focus-track-color: #18181b;\n  --mdc-switch-selected-pressed-track-color: #27272a;\n  --mdc-switch-selected-handle-color: #ffffff;\n  --mdc-switch-selected-hover-handle-color: #ffffff;\n  --mdc-switch-selected-focus-handle-color: #ffffff;\n  --mdc-switch-selected-pressed-handle-color: #ffffff;\n  --mdc-switch-selected-icon-color: #18181b;\n}\n:host-context(.dark) ::ng-deep .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked {\n  --mdc-switch-selected-track-color: #f4f4f5;\n  --mdc-switch-selected-hover-track-color: #e4e4e7;\n  --mdc-switch-selected-focus-track-color: #f4f4f5;\n  --mdc-switch-selected-pressed-track-color: #e4e4e7;\n  --mdc-switch-selected-handle-color: #18181b;\n  --mdc-switch-selected-hover-handle-color: #18181b;\n  --mdc-switch-selected-focus-handle-color: #18181b;\n  --mdc-switch-selected-pressed-handle-color: #18181b;\n  --mdc-switch-selected-icon-color: #f4f4f5;\n}\n.doc-type-card {\n}\n.scan-results-decision {\n  display: grid;\n  grid-template-columns: minmax(0, 1.15fr) minmax(22rem, 0.85fr);\n}\n@media (max-width: 1024px) {\n  .scan-results-decision {\n    grid-template-columns: 1fr;\n  }\n}\n.scan-results-record,\n.scan-results-explainer {\n  padding: 1.75rem;\n}\n.scan-results-explainer {\n  background: #1c1917;\n  color: #fafaf9;\n}\n.results-section-heading {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.8rem;\n}\n.results-section-heading > span {\n  display: grid;\n  flex: 0 0 1.8rem;\n  width: 1.8rem;\n  height: 1.8rem;\n  place-items: center;\n  border-radius: 999px;\n  background: #292524;\n  color: #fff;\n  font-size: 0.62rem;\n  font-weight: 750;\n}\n.results-section-heading h4 {\n  margin: 0;\n  color: #292524;\n  font-size: 0.95rem;\n  font-weight: 680;\n}\n.results-section-heading p {\n  margin: 0.25rem 0 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.45;\n}\n:host-context(.dark) .scan-results-explainer {\n  background: #020617;\n}\n:host-context(.dark) .results-section-heading > span {\n  background: #334155;\n}\n:host-context(.dark) .results-section-heading h4 {\n  color: #f8fafc;\n}\n:host-context(.dark) .results-section-heading p {\n  color: #94a3b8;\n}\n/*# sourceMappingURL=scan-tool.component.css.map */\n'] }]
  }], null, { frontInput: [{
    type: ViewChild,
    args: ["frontInput"]
  }], backInput: [{
    type: ViewChild,
    args: ["backInput"]
  }], editMenuTrigger: [{
    type: ViewChild,
    args: ["editMenuTrigger"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScanToolComponent, { className: "ScanToolComponent", filePath: "src/app/modules/smart-enroll/smart-scan/scan-tool/scan-tool.component.ts", lineNumber: 105 });
})();
export {
  ScanToolComponent
};
//# sourceMappingURL=chunk-FWTLD3UY.js.map
