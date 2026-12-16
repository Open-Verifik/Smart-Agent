import {
  CALIBRATION_THRESHOLDS,
  buildDefaultLivenessConfig,
  buildForensicPipelines,
  countEnabledPipelines,
  humanizeQualityWarning,
  normalizeLivenessPercent,
  resolveCalibration
} from "./chunk-SUJVP6DZ.js";
import {
  VerifikDocsLinkComponent
} from "./chunk-BNRQ2OY4.js";
import {
  formatCatalogPrice
} from "./chunk-E4MEGONP.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import {
  TranslocoModule,
  TranslocoPipe
} from "./chunk-QWSFT3VT.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  NgClass,
  NgTemplateOutlet,
  computed,
  input,
  output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction4,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-QFOMXKRG.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/smart-scan/document-liveness/document-liveness-forensics-panel.component.ts
var _c0 = () => [1, 2, 3, 4];
var _c1 = () => ({ isRerun: true });
var _c2 = () => ({ isRerun: false });
var _c3 = () => ({ key: "screenReplay", icon: "screenshot_monitor", label: "smartScan.liveness.pipeline.screenReplay" });
var _c4 = () => ({ key: "printedCopy", icon: "print", label: "smartScan.liveness.pipeline.printedCopy" });
var _c5 = () => ({ key: "portraitSubstitution", icon: "portrait", label: "smartScan.liveness.pipeline.portraitSubstitution" });
var _c6 = () => ({ key: "digitalManipulation", icon: "auto_fix_high", label: "smartScan.liveness.pipeline.digitalManipulation" });
var _c7 = (a0, a1, a2, a3) => [a0, a1, a2, a3];
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.value;
function DocumentLivenessForensicsPanelComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275element(1, "span", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartScan.liveness.status.running"), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_17_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartScan.liveness.recommendation.approve"), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_17_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartScan.liveness.recommendation.reject"), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_17_Conditional_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartScan.liveness.recommendation.manualReview"), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_17_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275element(1, "span", 18);
    \u0275\u0275template(2, DocumentLivenessForensicsPanelComponent_Conditional_17_Conditional_6_Conditional_2_Template, 2, 3)(3, DocumentLivenessForensicsPanelComponent_Conditional_17_Conditional_6_Conditional_3_Template, 2, 3)(4, DocumentLivenessForensicsPanelComponent_Conditional_17_Conditional_6_Conditional_4_Template, 2, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rec_r1 = ctx;
    \u0275\u0275property("ngClass", rec_r1 === "REJECT" ? "border-rose-200/90 bg-rose-50/60 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200" : "border-zinc-200/80 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", rec_r1 === "APPROVE" ? "bg-emerald-500" : rec_r1 === "REJECT" ? "bg-rose-500" : "bg-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275conditional(rec_r1 === "APPROVE" ? 2 : rec_r1 === "REJECT" ? 3 : 4);
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "span", 17);
    \u0275\u0275element(2, "span", 18);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, DocumentLivenessForensicsPanelComponent_Conditional_17_Conditional_6_Template, 5, 3, "span", 19);
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r1 = \u0275\u0275nextContext();
    const res_r3 = ctx_r1.liveness();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", res_r3.isLive ? "border-zinc-200/90 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" : "border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", res_r3.isLive ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", res_r3.isLive ? \u0275\u0275pipeBind1(4, 4, "smartScan.liveness.verdict.live") : \u0275\u0275pipeBind1(5, 6, "smartScan.liveness.verdict.spoof"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.recommendation()) ? 6 : -1, tmp_6_0);
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275element(1, "span", 20);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartScan.liveness.status.notRun"), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_19_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function DocumentLivenessForensicsPanelComponent_Conditional_19_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.requestRun());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartScan.liveness.retry"), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 21)(2, "mat-icon", 22);
    \u0275\u0275text(3, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, DocumentLivenessForensicsPanelComponent_Conditional_19_Conditional_6_Template, 3, 3, "button", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canRun() && ctx_r1.hasImage() && !ctx_r1.loading() ? 6 : -1);
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_20_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 30);
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 25);
    \u0275\u0275element(2, "div", 26);
    \u0275\u0275elementStart(3, "div", 6)(4, "p", 27);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 28);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 29);
    \u0275\u0275repeaterCreate(11, DocumentLivenessForensicsPanelComponent_Conditional_20_For_12_Template, 1, 0, "div", 30, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, "smartScan.liveness.loadingTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 4, "smartScan.liveness.loadingDesc"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(6, _c0));
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartScan.liveness.meta.relaxed"), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartScan.liveness.meta.strict"), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 60);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartScan.liveness.pipeline.skipped"), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 61);
    \u0275\u0275element(1, "span", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngClass", p_r5.passed ? "border-zinc-200/90 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200" : "border-rose-200/90 bg-rose-50 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", p_r5.passed ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r5.passed ? \u0275\u0275pipeBind1(3, 3, "smartScan.liveness.pipeline.pass") : \u0275\u0275pipeBind1(4, 5, "smartScan.liveness.pipeline.flagged"), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_13_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const err_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.humanizeWarning(err_r6), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_13_Conditional_10_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 72);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const warn_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.humanizeWarning(warn_r7), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_13_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70);
    \u0275\u0275repeaterCreate(1, DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_13_Conditional_10_For_2_Template, 2, 1, "span", 71, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275repeaterCreate(3, DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_13_Conditional_10_For_4_Template, 2, 1, "span", 72, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(p_r5.errors);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(p_r5.warnings);
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63)(1, "div", 64)(2, "span", 65);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 66);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 67);
    \u0275\u0275element(8, "div", 68)(9, "div", 69);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_13_Conditional_10_Template, 5, 0, "div", 70);
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", p_r5.passed ? "text-zinc-900 dark:text-zinc-100" : "text-rose-700 dark:text-rose-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r5.probabilityPercent, "% ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(6, 11, "smartScan.liveness.minThreshold"), " ", p_r5.thresholdPercent, "% ");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", p_r5.probabilityPercent, "%");
    \u0275\u0275property("ngClass", p_r5.passed ? "bg-zinc-900 dark:bg-zinc-100" : "bg-rose-600 dark:bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275styleProp("left", p_r5.thresholdPercent, "%");
    \u0275\u0275property("title", p_r5.calibration + " (" + p_r5.thresholdPercent + "%)");
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.warnings.length > 0 || p_r5.errors.length > 0 ? 10 : -1);
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "div", 56)(2, "div", 57)(3, "mat-icon", 58);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 59);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_8_Template, 3, 3, "span", 60)(9, DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_9_Template, 5, 7, "span", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 62);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Conditional_13_Template, 11, 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = ctx.$implicit;
    \u0275\u0275property("ngClass", !p_r5.enabled ? "border-zinc-200/60 bg-zinc-50/40 opacity-65 dark:border-zinc-800/70 dark:bg-zinc-950/30" : p_r5.passed ? "border-zinc-200/85 bg-white dark:border-zinc-800 dark:bg-zinc-950/40" : "border-rose-200/90 bg-rose-50/35 dark:border-rose-900/60 dark:bg-rose-950/20");
    \u0275\u0275attribute("data-testid", "liveness-pipeline-" + p_r5.key);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", p_r5.icon, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, p_r5.labelKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!p_r5.enabled ? 8 : 9);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 9, p_r5.descKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r5.enabled ? 13 : -1);
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.forensicSummary(), " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Conditional_5_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 76);
    \u0275\u0275element(1, "span", 77);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ind_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ind_r8, " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 74);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 75);
    \u0275\u0275repeaterCreate(5, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Conditional_5_For_6_Template, 3, 1, "span", 76, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartScan.liveness.visualIndicators"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.visualIndicators());
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Conditional_6_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79)(1, "div", 6)(2, "div", 80);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 81);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 82);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const reg_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", reg_r9.region, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", reg_r9.finding, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.severityClass(reg_r9.severity));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", reg_r9.severity, " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 74);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 78);
    \u0275\u0275repeaterCreate(5, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Conditional_6_For_6_Template, 8, 4, "div", 79, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartScan.liveness.suspiciousRegions"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.suspiciousRegions());
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "h3", 48);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Conditional_4_Template, 2, 1, "div", 73)(5, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Conditional_5_Template, 7, 3, "div")(6, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Conditional_6_Template, 7, 3, "div");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "smartScan.liveness.forensicsTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.forensicSummary() ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.visualIndicators().length > 0 ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.suspiciousRegions().length > 0 ? 6 : -1);
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_62_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 84)(1, "mat-icon", 85);
    \u0275\u0275text(2, "info_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const warn_r10 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", warn_r10, " ");
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 83);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 75);
    \u0275\u0275repeaterCreate(5, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_62_For_6_Template, 4, 1, "span", 84, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartScan.liveness.qualityFlags"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.qualityWarnings());
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_63_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 55)(1, "summary", 86)(2, "span", 87)(3, "mat-icon", 88);
    \u0275\u0275text(4, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 89);
    \u0275\u0275text(8, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 90);
    \u0275\u0275template(10, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_63_ng_container_10_Template, 1, 0, "ng-container", 91);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const configControls_r11 = \u0275\u0275reference(24);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 3, "smartScan.liveness.rerunToggle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngTemplateOutlet", configControls_r11)("ngTemplateOutletContext", \u0275\u0275pureFunction0(5, _c1));
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 15)(2, "div", 31)(3, "div", 32)(4, "div", 33);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(5, "svg", 34);
    \u0275\u0275element(6, "circle", 35)(7, "circle", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(8, "div", 37)(9, "span", 38);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 39);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 40)(15, "div", 41);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 42);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 43)(22, "div")(23, "div", 44);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 45);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div")(30, "div", 44);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 45);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div")(36, "div", 44);
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 46);
    \u0275\u0275template(40, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_40_Template, 2, 3)(41, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_41_Template, 2, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div")(43, "div", 44);
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 46);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(48, "div")(49, "div", 47)(50, "h3", 48);
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "div", 7)(54, "span", 49);
    \u0275\u0275text(55);
    \u0275\u0275pipe(56, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(57, "verifik-docs-link", 50);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 51);
    \u0275\u0275repeaterCreate(59, DocumentLivenessForensicsPanelComponent_Conditional_21_For_60_Template, 14, 11, "div", 52, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(61, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_61_Template, 7, 6, "div", 53)(62, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_62_Template, 7, 3, "div", 54)(63, DocumentLivenessForensicsPanelComponent_Conditional_21_Conditional_63_Template, 11, 6, "details", 55);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const res_r12 = ctx_r1.liveness();
    \u0275\u0275advance(6);
    \u0275\u0275attribute("r", ctx_r1.ringRadius);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", res_r12.isLive ? "stroke-zinc-900 dark:stroke-zinc-100" : "stroke-rose-600 dark:stroke-rose-500");
    \u0275\u0275attribute("r", ctx_r1.ringRadius)("stroke-dasharray", ctx_r1.ringCircumference)("stroke-dashoffset", ctx_r1.ringDashOffset());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", res_r12.isLive ? "text-zinc-900 dark:text-zinc-100" : "text-rose-700 dark:text-rose-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.aggregatedScorePercent(), "% ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 28, "smartScan.liveness.scoreLabel"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 30, "smartScan.liveness.howEvaluated"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3(" ", ctx_r1.passedResultCount(), "/", ctx_r1.enabledResultCount(), " ", \u0275\u0275pipeBind1(20, 32, "smartScan.liveness.checksPassed"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 34, "smartScan.liveness.meta.pipelines"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3(" ", ctx_r1.passedResultCount(), "/", ctx_r1.enabledResultCount(), " ", \u0275\u0275pipeBind1(28, 36, "smartScan.liveness.meta.passed"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(32, 38, "smartScan.liveness.meta.calibration"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ctx_r1.primaryCalibration(), " (\u2265", ctx_r1.primaryThreshold(), "%) ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(38, 40, "smartScan.liveness.meta.qualityGuards"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(res_r12.ignoreDocumentCroppedValidation || res_r12.ignoreColourLessValidation ? 40 : 41);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(45, 42, "smartScan.liveness.meta.evaluated"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatTimestamp(res_r12.createdAt) || "\u2014", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(52, 44, "smartScan.liveness.pipelinesTitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(56, 46, "smartScan.liveness.thresholdLegend"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.pipelines());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.hasForensicBreakdown() ? 61 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.qualityWarnings().length > 0 ? 62 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canRun() && ctx_r1.hasImage() && !ctx_r1.compact() ? 63 : -1);
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_22_Conditional_5_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_22_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 94);
    \u0275\u0275template(1, DocumentLivenessForensicsPanelComponent_Conditional_22_Conditional_5_ng_container_1_Template, 1, 0, "ng-container", 91);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const configControls_r11 = \u0275\u0275reference(24);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", configControls_r11)("ngTemplateOutletContext", \u0275\u0275pureFunction0(2, _c2));
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_22_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 95)(1, "mat-icon", 96);
    \u0275\u0275text(2, "hide_image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "smartScan.liveness.noImageNotice"));
  }
}
function DocumentLivenessForensicsPanelComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 92)(2, "p", 93);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, DocumentLivenessForensicsPanelComponent_Conditional_22_Conditional_5_Template, 2, 3, "div", 94)(6, DocumentLivenessForensicsPanelComponent_Conditional_22_Conditional_6_Template, 6, 3, "div", 95);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "smartScan.liveness.emptyDesc"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canRun() && ctx_r1.hasImage() ? 5 : !ctx_r1.hasImage() ? 6 : -1);
  }
}
function DocumentLivenessForensicsPanelComponent_ng_template_23_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 111);
    \u0275\u0275listener("click", function DocumentLivenessForensicsPanelComponent_ng_template_23_For_10_Template_button_click_0_listener() {
      const chip_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.togglePipeline(chip_r15.key));
    });
    \u0275\u0275elementStart(1, "span", 57)(2, "mat-icon", 112);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 113);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(7, "span", 114);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const chip_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.isPipelineEnabledInConfig(chip_r15.key) ? "border-zinc-900 bg-white text-zinc-900 shadow-sm dark:border-zinc-200 dark:bg-zinc-900 dark:text-zinc-100" : "border-zinc-200/80 bg-zinc-50/70 text-zinc-500 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(chip_r15.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, chip_r15.label));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.isPipelineEnabledInConfig(chip_r15.key) ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-700");
  }
}
function DocumentLivenessForensicsPanelComponent_ng_template_23_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 115);
    \u0275\u0275listener("click", function DocumentLivenessForensicsPanelComponent_ng_template_23_For_18_Template_button_click_0_listener() {
      const opt_r17 = \u0275\u0275restoreView(_r16).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setCalibration(opt_r17.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r17 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.config().calibration === opt_r17.value ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 3, opt_r17.labelKey), " \xB7 ", opt_r17.threshold, "% ");
  }
}
function DocumentLivenessForensicsPanelComponent_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 97)(1, "div")(2, "div", 98)(3, "span", 48);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 99);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 100);
    \u0275\u0275repeaterCreate(9, DocumentLivenessForensicsPanelComponent_ng_template_23_For_10_Template, 8, 6, "button", 101, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 102)(12, "div")(13, "div", 83);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 103);
    \u0275\u0275repeaterCreate(17, DocumentLivenessForensicsPanelComponent_ng_template_23_For_18_Template, 3, 5, "button", 104, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 105)(20, "label", 106)(21, "input", 107);
    \u0275\u0275listener("change", function DocumentLivenessForensicsPanelComponent_ng_template_23_Template_input_change_21_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleFlag("includeForensicReport"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span");
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "label", 106)(26, "input", 107);
    \u0275\u0275listener("change", function DocumentLivenessForensicsPanelComponent_ng_template_23_Template_input_change_26_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleFlag("ignoreDocumentCroppedValidation"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "label", 106)(31, "input", 107);
    \u0275\u0275listener("change", function DocumentLivenessForensicsPanelComponent_ng_template_23_Template_input_change_31_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleFlag("ignoreColourLessValidation"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(35, "div", 108)(36, "span", 49);
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "button", 109);
    \u0275\u0275listener("click", function DocumentLivenessForensicsPanelComponent_ng_template_23_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.requestRun());
    });
    \u0275\u0275elementStart(40, "mat-icon", 110);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span");
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "transloco");
    \u0275\u0275pipe(45, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const isRerun_r18 = ctx.isRerun;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 13, "smartScan.liveness.config.pipelines"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.enabledConfigCount(), "/4 ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction4(33, _c7, \u0275\u0275pureFunction0(29, _c3), \u0275\u0275pureFunction0(30, _c4), \u0275\u0275pureFunction0(31, _c5), \u0275\u0275pureFunction0(32, _c6)));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 15, "smartScan.liveness.config.sensitivity"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.calibrationOptions);
    \u0275\u0275advance(4);
    \u0275\u0275property("checked", ctx_r1.config().includeForensicReport);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 17, "smartScan.liveness.config.forensicReport"));
    \u0275\u0275advance(3);
    \u0275\u0275property("checked", ctx_r1.config().ignoreDocumentCroppedValidation);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 19, "smartScan.liveness.config.ignoreCropped"));
    \u0275\u0275advance(3);
    \u0275\u0275property("checked", ctx_r1.config().ignoreColourLessValidation);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(34, 21, "smartScan.liveness.config.ignoreGrayscale"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(38, 23, "smartScan.liveness.config.persistHint"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading() || ctx_r1.enabledConfigCount() === 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", isRerun_r18 ? "refresh" : "shield", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", isRerun_r18 ? \u0275\u0275pipeBind1(44, 25, "smartScan.liveness.rerunCta") : \u0275\u0275pipeBind1(45, 27, "smartScan.liveness.runCta"), " ");
  }
}
var RING_RADIUS = 34;
var RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
var DocumentLivenessForensicsPanelComponent = class _DocumentLivenessForensicsPanelComponent {
  constructor() {
    this.liveness = input(null);
    this.loading = input(false);
    this.error = input(null);
    this.canRun = input(true);
    this.hasImage = input(true);
    this.compact = input(false);
    this.config = input(buildDefaultLivenessConfig(true));
    this.configChange = output();
    this.runRequested = output();
    this.ringRadius = RING_RADIUS;
    this.ringCircumference = RING_CIRCUMFERENCE;
    this.calibrationOptions = [
      { value: "SOFT", threshold: CALIBRATION_THRESHOLDS.SOFT, labelKey: "smartScan.liveness.calibration.soft" },
      { value: "REGULAR", threshold: CALIBRATION_THRESHOLDS.REGULAR, labelKey: "smartScan.liveness.calibration.regular" },
      { value: "HARD", threshold: CALIBRATION_THRESHOLDS.HARD, labelKey: "smartScan.liveness.calibration.hard" }
    ];
    this.pipelines = computed(() => buildForensicPipelines(this.liveness()));
    this.enabledResultCount = computed(() => this.pipelines().filter((p) => p.enabled).length);
    this.passedResultCount = computed(() => this.pipelines().filter((p) => p.enabled && p.passed).length);
    this.enabledConfigCount = computed(() => countEnabledPipelines(this.config()));
    this.aggregatedScorePercent = computed(() => {
      const res = this.liveness();
      if (!res)
        return 0;
      return normalizeLivenessPercent(res.aggregatedScore);
    });
    this.ringDashOffset = computed(() => {
      const pct = this.aggregatedScorePercent();
      return RING_CIRCUMFERENCE * (1 - pct / 100);
    });
    this.primaryCalibration = computed(() => {
      const res = this.liveness();
      if (!res)
        return resolveCalibration(this.config().calibration);
      return resolveCalibration(res.screenReplayCalibration ?? res.sreenReplayCalibration ?? res.printedCopyCalibration ?? res.portraitSubstitutionCalibration ?? res.digitalManipulationCalibration);
    });
    this.primaryThreshold = computed(() => CALIBRATION_THRESHOLDS[this.primaryCalibration()]);
    this.qualityWarnings = computed(() => {
      const res = this.liveness();
      if (!res?.aggregateWarnings?.length)
        return [];
      return res.aggregateWarnings.map(humanizeQualityWarning).filter(Boolean);
    });
    this.forensicSummary = computed(() => String(this.liveness()?.forensicAnalysis?.summary || "").trim());
    this.visualIndicators = computed(() => {
      const items = this.liveness()?.forensicAnalysis?.visualIndicators;
      if (!Array.isArray(items))
        return [];
      return items.map((s) => String(s || "").trim()).filter(Boolean);
    });
    this.suspiciousRegions = computed(() => {
      const regions = this.liveness()?.forensicAnalysis?.suspiciousRegions;
      if (!Array.isArray(regions))
        return [];
      return regions.filter((r) => r && (r.region || r.finding));
    });
    this.recommendation = computed(() => {
      const raw = String(this.liveness()?.forensicAnalysis?.recommendation || "").toUpperCase();
      if (raw === "APPROVE" || raw === "MANUAL_REVIEW" || raw === "REJECT") {
        return raw;
      }
      return null;
    });
    this.hasForensicBreakdown = computed(() => Boolean(this.forensicSummary()) || this.visualIndicators().length > 0 || this.suspiciousRegions().length > 0);
  }
  togglePipeline(key) {
    const current = this.config();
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
    this.configChange.emit(next);
  }
  isPipelineEnabledInConfig(key) {
    const cfg = this.config();
    if (key === "screenReplay")
      return cfg.validateScreenReplay;
    if (key === "printedCopy")
      return cfg.validatePrintedCopy;
    if (key === "portraitSubstitution")
      return cfg.validatePortraitSubstitution;
    return cfg.validateDigitalManipulation;
  }
  setCalibration(value) {
    this.configChange.emit(__spreadProps(__spreadValues({}, this.config()), { calibration: value }));
  }
  toggleFlag(field) {
    const current = this.config();
    this.configChange.emit(__spreadProps(__spreadValues({}, current), { [field]: !current[field] }));
  }
  requestRun() {
    if (this.loading() || !this.canRun() || !this.hasImage())
      return;
    if (this.enabledConfigCount() === 0)
      return;
    this.runRequested.emit(__spreadProps(__spreadValues({}, this.config()), { enabled: true }));
  }
  severityClass(severity) {
    const upper = String(severity || "").toUpperCase();
    if (upper === "HIGH") {
      return "border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200";
    }
    if (upper === "MEDIUM") {
      return "border-zinc-300 bg-zinc-100 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200";
    }
    return "border-zinc-200/80 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400";
  }
  humanizeWarning(code) {
    return humanizeQualityWarning(code);
  }
  formatTimestamp(value) {
    if (!value)
      return "";
    const d = new Date(value);
    if (Number.isNaN(d.getTime()))
      return "";
    return d.toLocaleString(void 0, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  static {
    this.\u0275fac = function DocumentLivenessForensicsPanelComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocumentLivenessForensicsPanelComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DocumentLivenessForensicsPanelComponent, selectors: [["document-liveness-forensics-panel"]], inputs: { liveness: [1, "liveness"], loading: [1, "loading"], error: [1, "error"], canRun: [1, "canRun"], hasImage: [1, "hasImage"], compact: [1, "compact"], config: [1, "config"] }, outputs: { configChange: "configChange", runRequested: "runRequested" }, decls: 25, vars: 9, consts: [["configControls", ""], ["data-testid", "document-liveness-forensics-panel", 1, "liveness-card", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-b", "border-zinc-200/80", "px-5", "py-4", "dark:border-zinc-800"], [1, "flex", "items-center", "gap-3", "min-w-0"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "!h-5", "!w-5", "!text-[20px]"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "text-sm", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-zinc-100"], ["topic", "documentLiveness"], [1, "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200", "bg-zinc-50", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/85", "bg-zinc-50", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-600", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-400"], ["role", "alert", 1, "mx-5", "mt-4", "flex", "items-start", "justify-between", "gap-3", "rounded-lg", "border", "border-rose-200/90", "bg-rose-50/60", "px-3.5", "py-2.5", "text-xs", "text-rose-900", "dark:border-rose-900/70", "dark:bg-rose-950/30", "dark:text-rose-200"], [1, "p-5"], [1, "space-y-5", "p-5"], [1, "h-1.5", "w-1.5", "animate-pulse", "rounded-full", "bg-zinc-900", "dark:bg-zinc-100"], ["data-testid", "document-liveness-verdict-badge", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-1", "text-xs", "font-medium", 3, "ngClass"], [1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], ["data-testid", "document-liveness-recommendation-badge", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-1", "text-[11px]", "font-medium", 3, "ngClass"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-zinc-400"], [1, "flex", "items-start", "gap-2"], [1, "!h-4", "!w-4", "!text-[16px]", "shrink-0", "text-rose-600", "dark:text-rose-400", "mt-0.5"], ["type", "button", 1, "shrink-0", "rounded-md", "border", "border-rose-300", "bg-white", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-rose-800", "hover:bg-rose-50", "dark:border-rose-800", "dark:bg-zinc-900", "dark:text-rose-200"], ["type", "button", 1, "shrink-0", "rounded-md", "border", "border-rose-300", "bg-white", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-rose-800", "hover:bg-rose-50", "dark:border-rose-800", "dark:bg-zinc-900", "dark:text-rose-200", 3, "click"], [1, "flex", "items-center", "gap-4", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50/60", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/50"], [1, "flex", "h-12", "w-12", "shrink-0", "items-center", "justify-center", "rounded-full", "border-2", "border-zinc-200", "border-t-zinc-900", "animate-spin", "dark:border-zinc-800", "dark:border-t-zinc-100"], [1, "text-sm", "font-medium", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-4", "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [1, "h-24", "animate-pulse", "rounded-lg", "border", "border-zinc-200/70", "bg-zinc-50", "dark:border-zinc-800/80", "dark:bg-zinc-950/40"], [1, "flex", "flex-col", "gap-5", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50/60", "p-4", "sm:flex-row", "sm:items-center", "dark:border-zinc-800", "dark:bg-zinc-950/50"], [1, "flex", "items-center", "gap-4"], [1, "relative", "h-20", "w-20", "shrink-0"], ["viewBox", "0 0 80 80", "aria-hidden", "true", 1, "h-20", "w-20", "-rotate-90"], ["cx", "40", "cy", "40", "fill", "none", "stroke-width", "5.5", 1, "stroke-zinc-200", "dark:stroke-zinc-800"], ["cx", "40", "cy", "40", "fill", "none", "stroke-width", "5.5", "stroke-linecap", "round", 3, "ngClass"], [1, "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center"], [1, "text-lg", "font-semibold", "tabular-nums", "leading-none", 3, "ngClass"], [1, "mt-0.5", "text-[10px]", "font-medium", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "sm:hidden"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-0.5", "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "grid", "flex-1", "grid-cols-2", "gap-x-5", "gap-y-2.5", "sm:grid-cols-4"], [1, "text-[11px]", "font-medium", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-0.5", "text-xs", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-xs", "font-medium", "text-zinc-800", "dark:text-zinc-200"], [1, "mb-2.5", "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], ["topic", "documentLivenessScoring", "variant", "inline", "labelKey", "docsLink.scoringLabel"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [1, "rounded-lg", "border", "p-3.5", "transition-colors", 3, "ngClass"], ["data-testid", "document-liveness-forensic-report", 1, "space-y-3", "border-t", "border-zinc-200/80", "pt-4", "dark:border-zinc-800"], [1, "border-t", "border-zinc-200/80", "pt-3.5", "dark:border-zinc-800"], [1, "liveness-rerun-details", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50/50", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "flex", "items-start", "justify-between", "gap-2"], [1, "flex", "items-center", "gap-2", "min-w-0"], [1, "!h-4", "!w-4", "!text-[16px]", "shrink-0", "text-zinc-600", "dark:text-zinc-400"], [1, "truncate", "text-xs", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "shrink-0", "rounded-full", "border", "border-zinc-200/80", "bg-zinc-100/70", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-zinc-500", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-400"], [1, "inline-flex", "shrink-0", "items-center", "gap-1", "rounded-full", "border", "px-2", "py-0.5", "text-[10px]", "font-medium", 3, "ngClass"], [1, "mt-1", "text-[11px]", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3"], [1, "mb-1.5", "flex", "items-baseline", "justify-between", "text-[11px]"], [1, "font-semibold", "tabular-nums", 3, "ngClass"], [1, "tabular-nums", "text-zinc-400", "dark:text-zinc-500"], [1, "relative", "h-1.5", "w-full", "rounded-full", "bg-zinc-200/80", "dark:bg-zinc-800"], [1, "h-full", "rounded-full", "transition-all", "duration-300", 3, "ngClass"], [1, "absolute", "-top-0.5", "h-2.5", "w-0.5", "rounded-full", "bg-zinc-500", "dark:bg-zinc-400", 3, "title"], [1, "mt-2.5", "flex", "flex-wrap", "gap-1.5"], [1, "inline-flex", "items-center", "rounded", "border", "border-rose-200", "bg-rose-50/70", "px-1.5", "py-0.5", "text-[10px]", "font-medium", "text-rose-800", "dark:border-rose-900/70", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "inline-flex", "items-center", "rounded", "border", "border-zinc-200/80", "bg-zinc-100/80", "px-1.5", "py-0.5", "text-[10px]", "font-medium", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-300"], [1, "rounded-r-lg", "border", "border-zinc-200/80", "border-l-2", "border-l-zinc-900", "bg-zinc-50/70", "px-3.5", "py-2.5", "text-xs", "leading-relaxed", "text-zinc-700", "dark:border-zinc-800", "dark:border-l-zinc-100", "dark:bg-zinc-950/60", "dark:text-zinc-300"], [1, "mb-1.5", "text-[11px]", "font-medium", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-wrap", "gap-1.5"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-md", "border", "border-zinc-200/85", "bg-white", "px-2.5", "py-1", "text-[11px]", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "h-1", "w-1", "rounded-full", "bg-zinc-400"], [1, "divide-y", "divide-zinc-200/75", "overflow-hidden", "rounded-lg", "border", "border-zinc-200/85", "bg-white", "dark:divide-zinc-800", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "flex", "items-start", "justify-between", "gap-3", "px-3.5", "py-2.5"], [1, "text-xs", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-xs", "text-zinc-600", "dark:text-zinc-400"], [1, "shrink-0", "rounded-full", "border", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", 3, "ngClass"], [1, "mb-1.5", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-500"], [1, "flex", "cursor-pointer", "items-center", "justify-between", "px-3.5", "py-2.5", "text-xs", "font-medium", "text-zinc-700", "hover:text-zinc-900", "dark:text-zinc-300", "dark:hover:text-zinc-100"], [1, "inline-flex", "items-center", "gap-2"], [1, "!h-4", "!w-4", "!text-[16px]", "text-zinc-500"], [1, "rerun-chevron", "!h-4", "!w-4", "!text-[16px]", "text-zinc-400", "transition-transform"], [1, "border-t", "border-zinc-200/80", "p-4", "dark:border-zinc-800"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "mb-4", "flex", "flex-col", "gap-1"], [1, "text-xs", "leading-relaxed", "text-zinc-600", "dark:text-zinc-400"], [1, "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50/60", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "flex", "items-center", "gap-2.5", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50", "px-3.5", "py-3", "text-xs", "text-zinc-600", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-400"], [1, "!h-4", "!w-4", "!text-[16px]", "shrink-0", "text-zinc-400"], [1, "space-y-4"], [1, "mb-2", "flex", "items-center", "justify-between"], [1, "text-[11px]", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "grid", "grid-cols-1", "gap-2", "sm:grid-cols-2"], ["type", "button", 1, "flex", "items-center", "justify-between", "gap-2", "rounded-lg", "border", "px-3", "py-2", "text-left", "text-xs", "font-medium", "transition-colors", 3, "ngClass"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "inline-flex", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "p-0.5", "dark:border-zinc-800", "dark:bg-zinc-900"], ["type", "button", 1, "rounded-md", "px-2.5", "py-1", "text-xs", "font-medium", "transition-colors", 3, "ngClass"], [1, "flex", "flex-wrap", "items-center", "gap-3", "text-xs", "text-zinc-700", "dark:text-zinc-300"], [1, "inline-flex", "cursor-pointer", "items-center", "gap-1.5", "select-none"], ["type", "checkbox", 1, "h-3.5", "w-3.5", "rounded", "border-zinc-300", "accent-zinc-900", "dark:border-zinc-700", "dark:accent-zinc-100", 3, "change", "checked"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-t", "border-zinc-200/80", "pt-3.5", "dark:border-zinc-800"], ["type", "button", "data-testid", "run-document-liveness-btn", 1, "inline-flex", "items-center", "gap-2", "rounded-lg", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-zinc-200", 3, "click", "disabled"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], ["type", "button", 1, "flex", "items-center", "justify-between", "gap-2", "rounded-lg", "border", "px-3", "py-2", "text-left", "text-xs", "font-medium", "transition-colors", 3, "click", "ngClass"], [1, "!h-4", "!w-4", "!text-[16px]", "shrink-0"], [1, "truncate"], [1, "h-2", "w-2", "shrink-0", "rounded-full", 3, "ngClass"], ["type", "button", 1, "rounded-md", "px-2.5", "py-1", "text-xs", "font-medium", "transition-colors", 3, "click", "ngClass"]], template: function DocumentLivenessForensicsPanelComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 1)(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "mat-icon", 5);
        \u0275\u0275text(5, "verified_user");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 6)(7, "div", 7)(8, "h2", 8);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(11, "verifik-docs-link", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "p", 10);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(15, "div", 7);
        \u0275\u0275template(16, DocumentLivenessForensicsPanelComponent_Conditional_16_Template, 4, 3, "span", 11)(17, DocumentLivenessForensicsPanelComponent_Conditional_17_Template, 7, 8)(18, DocumentLivenessForensicsPanelComponent_Conditional_18_Template, 4, 3, "span", 12);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(19, DocumentLivenessForensicsPanelComponent_Conditional_19_Template, 7, 2, "div", 13)(20, DocumentLivenessForensicsPanelComponent_Conditional_20_Template, 13, 7, "div", 14)(21, DocumentLivenessForensicsPanelComponent_Conditional_21_Template, 64, 48, "div", 15)(22, DocumentLivenessForensicsPanelComponent_Conditional_22_Template, 7, 4, "div", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275template(23, DocumentLivenessForensicsPanelComponent_ng_template_23_Template, 46, 38, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_4_0;
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 5, "smartScan.liveness.title"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 7, "smartScan.liveness.subtitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 16 : ctx.liveness() ? 17 : 18);
        \u0275\u0275advance(3);
        \u0275\u0275conditional((tmp_4_0 = ctx.error()) ? 19 : -1, tmp_4_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 20 : ctx.liveness() ? 21 : 22);
      }
    }, dependencies: [CommonModule, NgClass, NgTemplateOutlet, MatIconModule, MatIcon, TranslocoModule, TranslocoPipe, VerifikDocsLinkComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.liveness-rerun-details[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  list-style: none;\n}\n.liveness-rerun-details[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]::-webkit-details-marker {\n  display: none;\n}\n.liveness-rerun-details[open][_ngcontent-%COMP%]   .rerun-chevron[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n/*# sourceMappingURL=document-liveness-forensics-panel.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocumentLivenessForensicsPanelComponent, [{
    type: Component,
    args: [{ selector: "document-liveness-forensics-panel", standalone: true, imports: [CommonModule, MatIconModule, TranslocoModule, VerifikDocsLinkComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section
    class="liveness-card rounded-xl border border-zinc-200/85 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    data-testid="document-liveness-forensics-panel"
>
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 px-5 py-4 dark:border-zinc-800">
        <div class="flex items-center gap-3 min-w-0">
            <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                <mat-icon class="!h-5 !w-5 !text-[20px]">verified_user</mat-icon>
            </div>
            <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                    <h2 class="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                        {{ 'smartScan.liveness.title' | transloco }}
                    </h2>
                    <verifik-docs-link topic="documentLiveness"></verifik-docs-link>
                </div>
                <p class="text-xs text-zinc-500 dark:text-zinc-400">
                    {{ 'smartScan.liveness.subtitle' | transloco }}
                </p>
            </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
            @if (loading()) {
                <span class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                    <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-900 dark:bg-zinc-100"></span>
                    {{ 'smartScan.liveness.status.running' | transloco }}
                </span>
            } @else if (liveness()) {
                @let res = liveness()!;
                <span
                    class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium"
                    [ngClass]="
                        res.isLive
                            ? 'border-zinc-200/90 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100'
                            : 'border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200'
                    "
                    data-testid="document-liveness-verdict-badge"
                >
                    <span
                        class="h-1.5 w-1.5 rounded-full"
                        [ngClass]="res.isLive ? 'bg-emerald-500' : 'bg-rose-500'"
                    ></span>
                    {{
                        res.isLive
                            ? ('smartScan.liveness.verdict.live' | transloco)
                            : ('smartScan.liveness.verdict.spoof' | transloco)
                    }}
                </span>

                @if (recommendation(); as rec) {
                    <span
                        class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium"
                        [ngClass]="
                            rec === 'REJECT'
                                ? 'border-rose-200/90 bg-rose-50/60 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200'
                                : 'border-zinc-200/80 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                        "
                        data-testid="document-liveness-recommendation-badge"
                    >
                        <span
                            class="h-1.5 w-1.5 rounded-full"
                            [ngClass]="
                                rec === 'APPROVE'
                                    ? 'bg-emerald-500'
                                    : rec === 'REJECT'
                                      ? 'bg-rose-500'
                                      : 'bg-zinc-400'
                            "
                        ></span>
                        @if (rec === 'APPROVE') {
                            {{ 'smartScan.liveness.recommendation.approve' | transloco }}
                        } @else if (rec === 'REJECT') {
                            {{ 'smartScan.liveness.recommendation.reject' | transloco }}
                        } @else {
                            {{ 'smartScan.liveness.recommendation.manualReview' | transloco }}
                        }
                    </span>
                }
            } @else {
                <span class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/85 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                    <span class="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
                    {{ 'smartScan.liveness.status.notRun' | transloco }}
                </span>
            }
        </div>
    </div>

    <!-- Error banner -->
    @if (error(); as errMsg) {
        <div
            class="mx-5 mt-4 flex items-start justify-between gap-3 rounded-lg border border-rose-200/90 bg-rose-50/60 px-3.5 py-2.5 text-xs text-rose-900 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200"
            role="alert"
        >
            <div class="flex items-start gap-2">
                <mat-icon class="!h-4 !w-4 !text-[16px] shrink-0 text-rose-600 dark:text-rose-400 mt-0.5">error_outline</mat-icon>
                <span>{{ errMsg }}</span>
            </div>
            @if (canRun() && hasImage() && !loading()) {
                <button
                    type="button"
                    (click)="requestRun()"
                    class="shrink-0 rounded-md border border-rose-300 bg-white px-2.5 py-1 text-[11px] font-medium text-rose-800 hover:bg-rose-50 dark:border-rose-800 dark:bg-zinc-900 dark:text-rose-200"
                >
                    {{ 'smartScan.liveness.retry' | transloco }}
                </button>
            }
        </div>
    }

    <!-- Loading Skeleton -->
    @if (loading()) {
        <div class="p-5">
            <div class="flex items-center gap-4 rounded-lg border border-zinc-200/80 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
                <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-zinc-200 border-t-zinc-900 animate-spin dark:border-zinc-800 dark:border-t-zinc-100"></div>
                <div class="min-w-0">
                    <p class="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {{ 'smartScan.liveness.loadingTitle' | transloco }}
                    </p>
                    <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {{ 'smartScan.liveness.loadingDesc' | transloco }}
                    </p>
                </div>
            </div>
            <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                @for (item of [1, 2, 3, 4]; track item) {
                    <div class="h-24 animate-pulse rounded-lg border border-zinc-200/70 bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-950/40"></div>
                }
            </div>
        </div>
    } @else if (liveness()) {
        @let res = liveness()!;
        <!-- Populated Result -->
        <div class="space-y-5 p-5">
            <!-- Score Ring + How It Was Evaluated -->
            <div class="flex flex-col gap-5 rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-950/50">
                <div class="flex items-center gap-4">
                    <div class="relative h-20 w-20 shrink-0">
                        <svg viewBox="0 0 80 80" class="h-20 w-20 -rotate-90" aria-hidden="true">
                            <circle
                                cx="40"
                                cy="40"
                                [attr.r]="ringRadius"
                                fill="none"
                                stroke-width="5.5"
                                class="stroke-zinc-200 dark:stroke-zinc-800"
                            />
                            <circle
                                cx="40"
                                cy="40"
                                [attr.r]="ringRadius"
                                fill="none"
                                stroke-width="5.5"
                                stroke-linecap="round"
                                [attr.stroke-dasharray]="ringCircumference"
                                [attr.stroke-dashoffset]="ringDashOffset()"
                                [ngClass]="
                                    res.isLive
                                        ? 'stroke-zinc-900 dark:stroke-zinc-100'
                                        : 'stroke-rose-600 dark:stroke-rose-500'
                                "
                            />
                        </svg>
                        <div class="absolute inset-0 flex flex-col items-center justify-center">
                            <span
                                class="text-lg font-semibold tabular-nums leading-none"
                                [ngClass]="
                                    res.isLive
                                        ? 'text-zinc-900 dark:text-zinc-100'
                                        : 'text-rose-700 dark:text-rose-400'
                                "
                            >
                                {{ aggregatedScorePercent() }}%
                            </span>
                            <span class="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                {{ 'smartScan.liveness.scoreLabel' | transloco }}
                            </span>
                        </div>
                    </div>

                    <div class="sm:hidden">
                        <div class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            {{ 'smartScan.liveness.howEvaluated' | transloco }}
                        </div>
                        <div class="mt-0.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {{ passedResultCount() }}/{{ enabledResultCount() }} {{ 'smartScan.liveness.checksPassed' | transloco }}
                        </div>
                    </div>
                </div>

                <!-- How it was evaluated metadata grid -->
                <div class="grid flex-1 grid-cols-2 gap-x-5 gap-y-2.5 sm:grid-cols-4">
                    <div>
                        <div class="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            {{ 'smartScan.liveness.meta.pipelines' | transloco }}
                        </div>
                        <div class="mt-0.5 text-xs font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                            {{ passedResultCount() }}/{{ enabledResultCount() }} {{ 'smartScan.liveness.meta.passed' | transloco }}
                        </div>
                    </div>

                    <div>
                        <div class="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            {{ 'smartScan.liveness.meta.calibration' | transloco }}
                        </div>
                        <div class="mt-0.5 text-xs font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                            {{ primaryCalibration() }} (\u2265{{ primaryThreshold() }}%)
                        </div>
                    </div>

                    <div>
                        <div class="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            {{ 'smartScan.liveness.meta.qualityGuards' | transloco }}
                        </div>
                        <div class="mt-0.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                            @if (res.ignoreDocumentCroppedValidation || res.ignoreColourLessValidation) {
                                {{ 'smartScan.liveness.meta.relaxed' | transloco }}
                            } @else {
                                {{ 'smartScan.liveness.meta.strict' | transloco }}
                            }
                        </div>
                    </div>

                    <div>
                        <div class="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            {{ 'smartScan.liveness.meta.evaluated' | transloco }}
                        </div>
                        <div class="mt-0.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                            {{ formatTimestamp(res.createdAt) || '\u2014' }}
                        </div>
                    </div>
                </div>
            </div>

            <!-- 4-Pipeline Forensics Grid -->
            <div>
                <div class="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {{ 'smartScan.liveness.pipelinesTitle' | transloco }}
                    </h3>
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-[11px] text-zinc-500 dark:text-zinc-400">
                            {{ 'smartScan.liveness.thresholdLegend' | transloco }}
                        </span>
                        <verifik-docs-link
                            topic="documentLivenessScoring"
                            variant="inline"
                            labelKey="docsLink.scoringLabel"
                        ></verifik-docs-link>
                    </div>
                </div>

                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    @for (p of pipelines(); track p.key) {
                        <div
                            class="rounded-lg border p-3.5 transition-colors"
                            [ngClass]="
                                !p.enabled
                                    ? 'border-zinc-200/60 bg-zinc-50/40 opacity-65 dark:border-zinc-800/70 dark:bg-zinc-950/30'
                                    : p.passed
                                      ? 'border-zinc-200/85 bg-white dark:border-zinc-800 dark:bg-zinc-950/40'
                                      : 'border-rose-200/90 bg-rose-50/35 dark:border-rose-900/60 dark:bg-rose-950/20'
                            "
                            [attr.data-testid]="'liveness-pipeline-' + p.key"
                        >
                            <div class="flex items-start justify-between gap-2">
                                <div class="flex items-center gap-2 min-w-0">
                                    <mat-icon class="!h-4 !w-4 !text-[16px] shrink-0 text-zinc-600 dark:text-zinc-400">
                                        {{ p.icon }}
                                    </mat-icon>
                                    <span class="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                        {{ p.labelKey | transloco }}
                                    </span>
                                </div>

                                @if (!p.enabled) {
                                    <span class="shrink-0 rounded-full border border-zinc-200/80 bg-zinc-100/70 px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                                        {{ 'smartScan.liveness.pipeline.skipped' | transloco }}
                                    </span>
                                } @else {
                                    <span
                                        class="inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium"
                                        [ngClass]="
                                            p.passed
                                                ? 'border-zinc-200/90 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
                                                : 'border-rose-200/90 bg-rose-50 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200'
                                        "
                                    >
                                        <span
                                            class="h-1.5 w-1.5 rounded-full"
                                            [ngClass]="p.passed ? 'bg-emerald-500' : 'bg-rose-500'"
                                        ></span>
                                        {{
                                            p.passed
                                                ? ('smartScan.liveness.pipeline.pass' | transloco)
                                                : ('smartScan.liveness.pipeline.flagged' | transloco)
                                        }}
                                    </span>
                                }
                            </div>

                            <p class="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                                {{ p.descKey | transloco }}
                            </p>

                            @if (p.enabled) {
                                <div class="mt-3">
                                    <div class="mb-1.5 flex items-baseline justify-between text-[11px]">
                                        <span
                                            class="font-semibold tabular-nums"
                                            [ngClass]="
                                                p.passed
                                                    ? 'text-zinc-900 dark:text-zinc-100'
                                                    : 'text-rose-700 dark:text-rose-400'
                                            "
                                        >
                                            {{ p.probabilityPercent }}%
                                        </span>
                                        <span class="tabular-nums text-zinc-400 dark:text-zinc-500">
                                            {{ 'smartScan.liveness.minThreshold' | transloco }} {{ p.thresholdPercent }}%
                                        </span>
                                    </div>

                                    <!-- Precision bar with vertical threshold tick -->
                                    <div class="relative h-1.5 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800">
                                        <div
                                            class="h-full rounded-full transition-all duration-300"
                                            [style.width.%]="p.probabilityPercent"
                                            [ngClass]="
                                                p.passed
                                                    ? 'bg-zinc-900 dark:bg-zinc-100'
                                                    : 'bg-rose-600 dark:bg-rose-500'
                                            "
                                        ></div>
                                        <div
                                            class="absolute -top-0.5 h-2.5 w-0.5 rounded-full bg-zinc-500 dark:bg-zinc-400"
                                            [style.left.%]="p.thresholdPercent"
                                            [title]="p.calibration + ' (' + p.thresholdPercent + '%)'"
                                        ></div>
                                    </div>
                                </div>

                                @if (p.warnings.length > 0 || p.errors.length > 0) {
                                    <div class="mt-2.5 flex flex-wrap gap-1.5">
                                        @for (err of p.errors; track err) {
                                            <span class="inline-flex items-center rounded border border-rose-200 bg-rose-50/70 px-1.5 py-0.5 text-[10px] font-medium text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200">
                                                {{ humanizeWarning(err) }}
                                            </span>
                                        }
                                        @for (warn of p.warnings; track warn) {
                                            <span class="inline-flex items-center rounded border border-zinc-200/80 bg-zinc-100/80 px-1.5 py-0.5 text-[10px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                                                {{ humanizeWarning(warn) }}
                                            </span>
                                        }
                                    </div>
                                }
                            }
                        </div>
                    }
                </div>
            </div>

            <!-- Structured Forensic Report -->
            @if (hasForensicBreakdown()) {
                <div class="space-y-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800" data-testid="document-liveness-forensic-report">
                    <h3 class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {{ 'smartScan.liveness.forensicsTitle' | transloco }}
                    </h3>

                    @if (forensicSummary()) {
                        <div class="rounded-r-lg border border-zinc-200/80 border-l-2 border-l-zinc-900 bg-zinc-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-700 dark:border-zinc-800 dark:border-l-zinc-100 dark:bg-zinc-950/60 dark:text-zinc-300">
                            {{ forensicSummary() }}
                        </div>
                    }

                    @if (visualIndicators().length > 0) {
                        <div>
                            <div class="mb-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                                {{ 'smartScan.liveness.visualIndicators' | transloco }}
                            </div>
                            <div class="flex flex-wrap gap-1.5">
                                @for (ind of visualIndicators(); track ind) {
                                    <span class="inline-flex items-center gap-1.5 rounded-md border border-zinc-200/85 bg-white px-2.5 py-1 text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                                        <span class="h-1 w-1 rounded-full bg-zinc-400"></span>
                                        {{ ind }}
                                    </span>
                                }
                            </div>
                        </div>
                    }

                    @if (suspiciousRegions().length > 0) {
                        <div>
                            <div class="mb-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                                {{ 'smartScan.liveness.suspiciousRegions' | transloco }}
                            </div>
                            <div class="divide-y divide-zinc-200/75 overflow-hidden rounded-lg border border-zinc-200/85 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/40">
                                @for (reg of suspiciousRegions(); track $index) {
                                    <div class="flex items-start justify-between gap-3 px-3.5 py-2.5">
                                        <div class="min-w-0">
                                            <div class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                                {{ reg.region }}
                                            </div>
                                            <p class="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                                                {{ reg.finding }}
                                            </p>
                                        </div>
                                        <span
                                            class="shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                                            [ngClass]="severityClass(reg.severity)"
                                        >
                                            {{ reg.severity }}
                                        </span>
                                    </div>
                                }
                            </div>
                        </div>
                    }
                </div>
            }

            <!-- Capture Quality Warnings -->
            @if (qualityWarnings().length > 0) {
                <div class="border-t border-zinc-200/80 pt-3.5 dark:border-zinc-800">
                    <div class="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {{ 'smartScan.liveness.qualityFlags' | transloco }}
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        @for (warn of qualityWarnings(); track warn) {
                            <span class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500">info_outline</mat-icon>
                                {{ warn }}
                            </span>
                        }
                    </div>
                </div>
            }

            <!-- Collapsible Re-Run Controls -->
            @if (canRun() && hasImage() && !compact()) {
                <details class="liveness-rerun-details rounded-lg border border-zinc-200/80 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/40">
                    <summary class="flex cursor-pointer items-center justify-between px-3.5 py-2.5 text-xs font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100">
                        <span class="inline-flex items-center gap-2">
                            <mat-icon class="!h-4 !w-4 !text-[16px] text-zinc-500">tune</mat-icon>
                            {{ 'smartScan.liveness.rerunToggle' | transloco }}
                        </span>
                        <mat-icon class="rerun-chevron !h-4 !w-4 !text-[16px] text-zinc-400 transition-transform">expand_more</mat-icon>
                    </summary>
                    <div class="border-t border-zinc-200/80 p-4 dark:border-zinc-800">
                        <ng-container *ngTemplateOutlet="configControls; context: { isRerun: true }"></ng-container>
                    </div>
                </details>
            }
        </div>
    } @else {
        <!-- Empty State (Not Run Yet) -->
        <div class="p-5">
            <div class="mb-4 flex flex-col gap-1">
                <p class="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {{ 'smartScan.liveness.emptyDesc' | transloco }}
                </p>
            </div>

            @if (canRun() && hasImage()) {
                <div class="rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
                    <ng-container *ngTemplateOutlet="configControls; context: { isRerun: false }"></ng-container>
                </div>
            } @else if (!hasImage()) {
                <div class="flex items-center gap-2.5 rounded-lg border border-zinc-200/80 bg-zinc-50 px-3.5 py-3 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                    <mat-icon class="!h-4 !w-4 !text-[16px] shrink-0 text-zinc-400">hide_image</mat-icon>
                    <span>{{ 'smartScan.liveness.noImageNotice' | transloco }}</span>
                </div>
            }
        </div>
    }
</section>

<!-- Reusable Interactive Config & Run Controls -->
<ng-template #configControls let-isRerun="isRerun">
    <div class="space-y-4">
        <!-- Pipeline chips -->
        <div>
            <div class="mb-2 flex items-center justify-between">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {{ 'smartScan.liveness.config.pipelines' | transloco }}
                </span>
                <span class="text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                    {{ enabledConfigCount() }}/4
                </span>
            </div>
            <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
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
                        class="flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors"
                        [ngClass]="
                            isPipelineEnabledInConfig($any(chip.key))
                                ? 'border-zinc-900 bg-white text-zinc-900 shadow-sm dark:border-zinc-200 dark:bg-zinc-900 dark:text-zinc-100'
                                : 'border-zinc-200/80 bg-zinc-50/70 text-zinc-500 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400'
                        "
                    >
                        <span class="flex items-center gap-2 min-w-0">
                            <mat-icon class="!h-4 !w-4 !text-[16px] shrink-0">{{ chip.icon }}</mat-icon>
                            <span class="truncate">{{ chip.label | transloco }}</span>
                        </span>
                        <span
                            class="h-2 w-2 shrink-0 rounded-full"
                            [ngClass]="
                                isPipelineEnabledInConfig($any(chip.key))
                                    ? 'bg-emerald-500'
                                    : 'bg-zinc-300 dark:bg-zinc-700'
                            "
                        ></span>
                    </button>
                }
            </div>
        </div>

        <!-- Sensitivity + Flags -->
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <div class="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {{ 'smartScan.liveness.config.sensitivity' | transloco }}
                </div>
                <div class="inline-flex rounded-lg border border-zinc-200/90 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                    @for (opt of calibrationOptions; track opt.value) {
                        <button
                            type="button"
                            (click)="setCalibration(opt.value)"
                            class="rounded-md px-2.5 py-1 text-xs font-medium transition-colors"
                            [ngClass]="
                                config().calibration === opt.value
                                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                            "
                        >
                            {{ opt.labelKey | transloco }} \xB7 {{ opt.threshold }}%
                        </button>
                    }
                </div>
            </div>

            <div class="flex flex-wrap items-center gap-3 text-xs text-zinc-700 dark:text-zinc-300">
                <label class="inline-flex cursor-pointer items-center gap-1.5 select-none">
                    <input
                        type="checkbox"
                        class="h-3.5 w-3.5 rounded border-zinc-300 accent-zinc-900 dark:border-zinc-700 dark:accent-zinc-100"
                        [checked]="config().includeForensicReport"
                        (change)="toggleFlag('includeForensicReport')"
                    />
                    <span>{{ 'smartScan.liveness.config.forensicReport' | transloco }}</span>
                </label>

                <label class="inline-flex cursor-pointer items-center gap-1.5 select-none">
                    <input
                        type="checkbox"
                        class="h-3.5 w-3.5 rounded border-zinc-300 accent-zinc-900 dark:border-zinc-700 dark:accent-zinc-100"
                        [checked]="config().ignoreDocumentCroppedValidation"
                        (change)="toggleFlag('ignoreDocumentCroppedValidation')"
                    />
                    <span>{{ 'smartScan.liveness.config.ignoreCropped' | transloco }}</span>
                </label>

                <label class="inline-flex cursor-pointer items-center gap-1.5 select-none">
                    <input
                        type="checkbox"
                        class="h-3.5 w-3.5 rounded border-zinc-300 accent-zinc-900 dark:border-zinc-700 dark:accent-zinc-100"
                        [checked]="config().ignoreColourLessValidation"
                        (change)="toggleFlag('ignoreColourLessValidation')"
                    />
                    <span>{{ 'smartScan.liveness.config.ignoreGrayscale' | transloco }}</span>
                </label>
            </div>
        </div>

        <!-- Run CTA -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-3.5 dark:border-zinc-800">
            <span class="text-[11px] text-zinc-500 dark:text-zinc-400">
                {{ 'smartScan.liveness.config.persistHint' | transloco }}
            </span>

            <button
                type="button"
                (click)="requestRun()"
                [disabled]="loading() || enabledConfigCount() === 0"
                class="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                data-testid="run-document-liveness-btn"
            >
                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">
                    {{ isRerun ? 'refresh' : 'shield' }}
                </mat-icon>
                <span>
                    {{
                        isRerun
                            ? ('smartScan.liveness.rerunCta' | transloco)
                            : ('smartScan.liveness.runCta' | transloco)
                    }}
                </span>
            </button>
        </div>
    </div>
</ng-template>
`, styles: ["/* src/app/modules/smart-enroll/smart-scan/document-liveness/document-liveness-forensics-panel.component.scss */\n:host {\n  display: block;\n}\n.liveness-rerun-details summary {\n  list-style: none;\n}\n.liveness-rerun-details summary::-webkit-details-marker {\n  display: none;\n}\n.liveness-rerun-details[open] .rerun-chevron {\n  transform: rotate(180deg);\n}\n/*# sourceMappingURL=document-liveness-forensics-panel.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DocumentLivenessForensicsPanelComponent, { className: "DocumentLivenessForensicsPanelComponent", filePath: "src/app/modules/smart-enroll/smart-scan/document-liveness/document-liveness-forensics-panel.component.ts", lineNumber: 46 });
})();

// src/app/modules/smart-enroll/smart-scan/scan-tool/scan-tool-smart-check-result.component.ts
var _c02 = (a0) => ({ cost: a0 });
var _forTrack02 = ($index, $item) => $item.id;
function ScanToolSmartCheckResultComponent_Conditional_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.formatCredits(ctx_r0.ocrCost()));
  }
}
function ScanToolSmartCheckResultComponent_Conditional_0_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 8)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.endpointMethod());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.endpointUrl());
  }
}
function ScanToolSmartCheckResultComponent_Conditional_0_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(check_r2.featureCode);
  }
}
function ScanToolSmartCheckResultComponent_Conditional_0_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.formatCredits(ctx_r0.smartCheckCost()));
  }
}
function ScanToolSmartCheckResultComponent_Conditional_0_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 9)(1, "mat-icon");
    \u0275\u0275text(2, "toll");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 6)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 7);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 2, "smartScan.costTotal"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(9, 4, "smartScan.wizard.endpointCost", \u0275\u0275pureFunction1(7, _c02, ctx_r0.formatCredits(ctx_r0.totalCost()))), " ");
  }
}
function ScanToolSmartCheckResultComponent_Conditional_0_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "smartScan.smartCheckMissing"), " ", check_r2.missing == null ? null : check_r2.missing.join(", "), " ");
  }
}
function ScanToolSmartCheckResultComponent_Conditional_0_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", check_r2.error == null ? null : check_r2.error.message, " ");
  }
}
function ScanToolSmartCheckResultComponent_Conditional_0_Conditional_39_For_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 30)(1, "div", 31)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 32)(8, "p");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 33);
    \u0275\u0275element(13, "span");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("data-tone", ctx_r0.rowTone(row_r3.percent));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, row_r3.labelKey));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", row_r3.percent, "%");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(row_r3.ocrValue || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r3.sourceValue || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", row_r3.percent, "%");
  }
}
function ScanToolSmartCheckResultComponent_Conditional_0_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 14)(3, "defs")(4, "linearGradient", 15);
    \u0275\u0275element(5, "stop", 16)(6, "stop", 17)(7, "stop", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "path", 19)(9, "path", 20);
    \u0275\u0275elementStart(10, "g", 21);
    \u0275\u0275element(11, "line", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "circle", 23);
    \u0275\u0275elementStart(13, "text", 24);
    \u0275\u0275text(14, "0%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "text", 25);
    \u0275\u0275text(16, "50%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "text", 26);
    \u0275\u0275text(18, "100%");
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(19, "div", 27)(20, "strong");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span");
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 28)(26, "div", 29)(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(33, ScanToolSmartCheckResultComponent_Conditional_0_Conditional_39_For_34_Template, 14, 9, "article", 30, _forTrack02);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-tone", ctx_r0.tone());
    \u0275\u0275advance(8);
    \u0275\u0275attribute("stroke-dasharray", ctx_r0.overallPercent() + " 100");
    \u0275\u0275advance();
    \u0275\u0275styleProp("transform", "rotate(" + ctx_r0.needleDegrees() + "deg)");
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1("", ctx_r0.overallPercent(), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 8, ctx_r0.verdictKey()));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 10, "smartScan.nameMatch.ocrColumn"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 12, "smartScan.nameMatch.sourceColumn"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.nameRows());
  }
}
function ScanToolSmartCheckResultComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
    \u0275\u0275text(4, "02");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "h4");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "span", 4);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "ol", 5)(16, "li")(17, "mat-icon");
    \u0275\u0275text(18, "document_scanner");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 6)(20, "strong");
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "small");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(25, ScanToolSmartCheckResultComponent_Conditional_0_Conditional_25_Template, 2, 1, "span", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "li")(27, "mat-icon");
    \u0275\u0275text(28, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 6)(30, "strong");
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(33, ScanToolSmartCheckResultComponent_Conditional_0_Conditional_33_Template, 5, 2, "small", 8)(34, ScanToolSmartCheckResultComponent_Conditional_0_Conditional_34_Template, 2, 1, "small");
    \u0275\u0275elementEnd();
    \u0275\u0275template(35, ScanToolSmartCheckResultComponent_Conditional_0_Conditional_35_Template, 2, 1, "span", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(36, ScanToolSmartCheckResultComponent_Conditional_0_Conditional_36_Template, 10, 9, "li", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(37, ScanToolSmartCheckResultComponent_Conditional_0_Conditional_37_Template, 3, 4, "p", 10)(38, ScanToolSmartCheckResultComponent_Conditional_0_Conditional_38_Template, 2, 1, "p", 11)(39, ScanToolSmartCheckResultComponent_Conditional_0_Conditional_39_Template, 35, 14, "div", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_8_0;
    const check_r2 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("data-status", check_r2.status);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 15, "smartScan.governmentCheckTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 17, "smartScan.wizard.smartCheckStep.explainHelp"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("data-status", check_r2.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 19, "smartScan.smartCheckStatus." + check_r2.status), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 21, "smartScan.costOcr"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(((tmp_8_0 = ctx_r0.documentType()) == null ? null : tmp_8_0.name) || ctx_r0.scanResult().documentType);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.ocrCost() !== null ? 25 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.endpointName() || \u0275\u0275pipeBind1(32, 23, "smartScan.smartCheckResult"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.endpointUrl() ? 33 : check_r2.featureCode ? 34 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.smartCheckCost() !== null ? 35 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.totalCost() !== null ? 36 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(check_r2.reason === "missing_dependencies" ? 37 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((check_r2.error == null ? null : check_r2.error.message) ? 38 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.nameRows().length ? 39 : -1);
  }
}
var FIRST_KEYS = ["firstName", "firstNames", "nombres", "givenName", "givenNames", "name"];
var LAST_KEYS = ["lastName", "lastNames", "apellidos", "surname", "surnames", "familyName"];
var FULL_KEYS = ["fullName", "completeName", "nombreCompleto"];
var stripDiacritics = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
var diceSimilarity = (leftRaw, rightRaw) => {
  const left = leftRaw.replace(/\s+/g, "");
  const right = rightRaw.replace(/\s+/g, "");
  if (!left && !right)
    return 1;
  if (!left || !right)
    return 0;
  if (left === right)
    return 1;
  if (left.length < 2 || right.length < 2)
    return 0;
  const counts = /* @__PURE__ */ new Map();
  for (let i = 0; i < left.length - 1; i++) {
    const pair = left.slice(i, i + 2);
    counts.set(pair, (counts.get(pair) || 0) + 1);
  }
  let intersection = 0;
  for (let i = 0; i < right.length - 1; i++) {
    const pair = right.slice(i, i + 2);
    const count = counts.get(pair) || 0;
    if (count > 0) {
      counts.set(pair, count - 1);
      intersection++;
    }
  }
  return 2 * intersection / (left.length + right.length - 2);
};
var scoreNamePair = (ocrRaw, sourceRaw) => {
  const ocr = stripDiacritics(ocrRaw);
  const source = stripDiacritics(sourceRaw);
  if (!ocr || !source)
    return 0;
  if (ocr === source)
    return 100;
  const direct = diceSimilarity(ocr, source);
  const sortedOcr = ocr.split(" ").sort().join(" ");
  const sortedSource = source.split(" ").sort().join(" ");
  const reordered = diceSimilarity(sortedOcr, sortedSource);
  return Math.round(Math.max(direct, reordered) * 100);
};
var pickString = (record, keys) => {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim())
      return value.trim();
  }
  return "";
};
var extractNames = (raw) => {
  if (!raw || typeof raw !== "object")
    return null;
  const record = raw;
  const nested = record["data"] && typeof record["data"] === "object" ? record["data"] : record;
  let firstName = pickString(nested, FIRST_KEYS);
  let lastName = pickString(nested, LAST_KEYS);
  let fullName = pickString(nested, FULL_KEYS);
  if (!fullName && Array.isArray(nested["arrayName"])) {
    fullName = nested["arrayName"].map((part) => String(part || "").trim()).filter(Boolean).join(" ");
  }
  if (!fullName && (firstName || lastName)) {
    fullName = [firstName, lastName].filter(Boolean).join(" ");
  }
  if ((!firstName || !lastName) && fullName) {
    const tokens = fullName.split(/\s+/).filter(Boolean);
    if (!firstName && tokens.length) {
      firstName = tokens.slice(0, Math.ceil(tokens.length / 2)).join(" ");
    }
    if (!lastName && tokens.length > 1) {
      lastName = tokens.slice(Math.ceil(tokens.length / 2)).join(" ");
    }
  }
  if (!firstName && !lastName && !fullName)
    return null;
  return { firstName, lastName, fullName };
};
var ScanToolSmartCheckResultComponent = class _ScanToolSmartCheckResultComponent {
  constructor() {
    this.scanResult = input.required();
    this.documentType = input(null);
    this.ticks = [0, 25, 50, 75, 100];
    this.smartCheck = computed(() => this.scanResult()?.smartCheck ?? null);
    this.endpointName = computed(() => {
      const check = this.smartCheck();
      const linked = this.documentType()?.appFeature;
      if (check?.featureName)
        return check.featureName;
      if (linked && typeof linked === "object" && linked.name)
        return linked.name;
      return check?.featureCode || "";
    });
    this.endpointUrl = computed(() => {
      const check = this.smartCheck();
      const linked = this.documentType()?.appFeature;
      if (check?.featureUrl)
        return check.featureUrl;
      if (linked && typeof linked === "object" && linked.url)
        return linked.url;
      return "";
    });
    this.endpointMethod = computed(() => this.smartCheck()?.method || "GET");
    this.ocrCost = computed(() => {
      const value = this.scanResult()?.cost?.ocr ?? this.scanResult()?.creditsCharged;
      return typeof value === "number" && Number.isFinite(value) ? value : null;
    });
    this.smartCheckCost = computed(() => {
      const value = this.scanResult()?.cost?.smartCheck ?? this.smartCheck()?.creditsCharged;
      return typeof value === "number" && Number.isFinite(value) ? value : null;
    });
    this.totalCost = computed(() => {
      const explicit = this.scanResult()?.cost?.total;
      if (typeof explicit === "number" && Number.isFinite(explicit))
        return explicit;
      const ocr = this.ocrCost();
      const check = this.smartCheckCost();
      if (ocr == null && check == null)
        return null;
      return (ocr || 0) + (check || 0);
    });
    this.nameRows = computed(() => {
      const ocr = extractNames(this.scanResult()?.OCRExtraction);
      const source = extractNames(this.smartCheck()?.data);
      if (!ocr || !source)
        return [];
      const rows = [
        {
          id: "firstName",
          labelKey: "smartScan.nameMatch.firstName",
          ocrValue: ocr.firstName,
          sourceValue: source.firstName,
          percent: scoreNamePair(ocr.firstName, source.firstName)
        },
        {
          id: "lastName",
          labelKey: "smartScan.nameMatch.lastName",
          ocrValue: ocr.lastName,
          sourceValue: source.lastName,
          percent: scoreNamePair(ocr.lastName, source.lastName)
        },
        {
          id: "fullName",
          labelKey: "smartScan.nameMatch.fullName",
          ocrValue: ocr.fullName,
          sourceValue: source.fullName,
          percent: scoreNamePair(ocr.fullName, source.fullName)
        }
      ];
      return rows.filter((row) => row.ocrValue || row.sourceValue);
    });
    this.overallPercent = computed(() => {
      const rows = this.nameRows();
      if (!rows.length)
        return 0;
      const full = rows.find((row) => row.id === "fullName");
      const parts = rows.filter((row) => row.id !== "fullName");
      const partsAvg = parts.length ? Math.round(parts.reduce((sum, row) => sum + row.percent, 0) / parts.length) : 0;
      if (!full)
        return partsAvg;
      return Math.max(full.percent, partsAvg);
    });
    this.needleDegrees = computed(() => this.overallPercent() / 100 * 180 - 90);
    this.verdictKey = computed(() => {
      const score = this.overallPercent();
      if (score >= 90)
        return "smartScan.nameMatch.verdictExact";
      if (score >= 70)
        return "smartScan.nameMatch.verdictClose";
      return "smartScan.nameMatch.verdictMismatch";
    });
    this.tone = computed(() => {
      const score = this.overallPercent();
      if (score >= 85)
        return "high";
      if (score >= 65)
        return "mid";
      return "low";
    });
  }
  formatCredits(value) {
    return formatCatalogPrice(value ?? 0);
  }
  rowTone(percent) {
    if (percent >= 85)
      return "high";
    if (percent >= 65)
      return "mid";
    return "low";
  }
  static {
    this.\u0275fac = function ScanToolSmartCheckResultComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScanToolSmartCheckResultComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScanToolSmartCheckResultComponent, selectors: [["scan-tool-smart-check-result"]], inputs: { scanResult: [1, "scanResult"], documentType: [1, "documentType"] }, decls: 1, vars: 1, consts: [[1, "sc-result"], [1, "sc-heading"], [1, "sc-heading__left"], [1, "sc-heading__index"], [1, "sc-status"], [1, "sc-flow"], [1, "sc-flow__copy"], [1, "sc-flow__cost"], [1, "sc-flow__route"], [1, "sc-flow__result"], [1, "sc-notice", "sc-notice--warn"], [1, "sc-notice", "sc-notice--error"], [1, "sc-compare"], [1, "sc-gauge"], ["viewBox", "0 0 220 132", "aria-hidden", "true", 1, "sc-gauge__svg"], ["id", "scGaugeArc", "x1", "0%", "y1", "0%", "x2", "100%", "y2", "0%"], ["offset", "0%", "stop-color", "#ef4444"], ["offset", "50%", "stop-color", "#f59e0b"], ["offset", "100%", "stop-color", "#10b981"], ["d", "M 24 110 A 86 86 0 0 1 196 110", "fill", "none", "stroke-width", "14", "stroke-linecap", "round", 1, "sc-gauge__track"], ["d", "M 24 110 A 86 86 0 0 1 196 110", "fill", "none", "stroke", "url(#scGaugeArc)", "stroke-width", "14", "stroke-linecap", "round", "pathLength", "100", 1, "sc-gauge__fill"], [1, "sc-gauge__needle"], ["x1", "110", "y1", "110", "x2", "110", "y2", "36", "stroke-width", "3", "stroke-linecap", "round"], ["cx", "110", "cy", "110", "r", "7", 1, "sc-gauge__hub"], ["x", "18", "y", "127", 1, "sc-gauge__scale"], ["x", "110", "y", "14", "text-anchor", "middle", 1, "sc-gauge__scale"], ["x", "202", "y", "127", "text-anchor", "end", 1, "sc-gauge__scale"], [1, "sc-gauge__readout"], [1, "sc-rows"], [1, "sc-rows__legend"], [1, "sc-row"], [1, "sc-row__top"], [1, "sc-row__values"], [1, "sc-row__bar"]], template: function ScanToolSmartCheckResultComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ScanToolSmartCheckResultComponent_Conditional_0_Template, 40, 25, "section", 0);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional((tmp_0_0 = ctx.smartCheck()) ? 0 : -1, tmp_0_0);
      }
    }, dependencies: [CommonModule, MatIconModule, MatIcon, TranslocoModule, TranslocoPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.sc-result[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.25rem;\n  color: #fafaf9;\n}\n.sc-heading[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.sc-heading__left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.8rem;\n}\n.sc-heading__left[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #fff;\n  font-size: 0.95rem;\n  font-weight: 680;\n}\n.sc-heading__left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #a8a29e;\n  font-size: 0.72rem;\n  line-height: 1.45;\n}\n.sc-heading__index[_ngcontent-%COMP%] {\n  display: grid;\n  flex: 0 0 1.8rem;\n  width: 1.8rem;\n  height: 1.8rem;\n  place-items: center;\n  border-radius: 999px;\n  background: #fff;\n  color: #1c1917;\n  font-size: 0.62rem;\n  font-weight: 750;\n}\n.sc-status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.2rem 0.6rem;\n  border: 1px solid rgba(52, 211, 153, 0.35);\n  border-radius: 999px;\n  background: rgba(16, 185, 129, 0.14);\n  color: #6ee7b7;\n  font-size: 0.65rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.sc-status[data-status=failed][_ngcontent-%COMP%] {\n  border-color: rgba(248, 113, 113, 0.35);\n  background: rgba(239, 68, 68, 0.14);\n  color: #fca5a5;\n}\n.sc-status[data-status=skipped][_ngcontent-%COMP%] {\n  border-color: rgba(251, 191, 36, 0.35);\n  background: rgba(245, 158, 11, 0.14);\n  color: #fcd34d;\n}\n.sc-flow[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.sc-flow[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.7rem;\n  padding: 0.7rem 0.85rem;\n  border: 1px solid #44403c;\n  border-radius: 0.85rem;\n  background: #292524;\n}\n.sc-flow[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  width: 1.15rem;\n  height: 1.15rem;\n  color: #e7e5e4;\n  font-size: 1.15rem;\n}\n.sc-flow__copy[_ngcontent-%COMP%] {\n  display: grid;\n  flex: 1 1 auto;\n  gap: 0.15rem;\n  min-width: 0;\n}\n.sc-flow__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f5f5f4;\n  font-size: 0.8rem;\n  font-weight: 650;\n}\n.sc-flow__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #a8a29e;\n  font-size: 0.7rem;\n}\n.sc-flow__route[_ngcontent-%COMP%] {\n  display: inline-flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.4rem;\n}\n.sc-flow__route[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  padding: 0.05rem 0.35rem;\n  border-radius: 0.3rem;\n  background: #1c1917;\n  color: #fafaf9;\n  font-size: 0.65rem;\n  font-weight: 700;\n}\n.sc-flow__route[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  color: #d6d3d1;\n  word-break: break-all;\n}\n.sc-flow__cost[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  color: #fafaf9;\n  font-size: 0.8rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n.sc-flow__result[_ngcontent-%COMP%] {\n  border-color: #e7e5e4 !important;\n  background: #fff !important;\n}\n.sc-flow__result[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.sc-flow__result[_ngcontent-%COMP%]   .sc-flow__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.sc-flow__result[_ngcontent-%COMP%]   .sc-flow__cost[_ngcontent-%COMP%] {\n  color: #1c1917 !important;\n}\n.sc-notice[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0.65rem 0.8rem;\n  border-radius: 0.8rem;\n  font-size: 0.78rem;\n}\n.sc-notice--warn[_ngcontent-%COMP%] {\n  border: 1px solid rgba(251, 191, 36, 0.35);\n  background: rgba(245, 158, 11, 0.14);\n  color: #fde68a;\n}\n.sc-notice--error[_ngcontent-%COMP%] {\n  border: 1px solid rgba(248, 113, 113, 0.35);\n  background: rgba(239, 68, 68, 0.14);\n  color: #fecaca;\n}\n.sc-compare[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  padding-top: 1.15rem;\n  border-top: 1px solid #44403c;\n}\n.sc-gauge[_ngcontent-%COMP%] {\n  display: grid;\n  justify-items: center;\n  padding: 1rem 1rem 1.1rem;\n  border: 1px solid #44403c;\n  border-radius: 1rem;\n  background: #292524;\n}\n.sc-gauge__svg[_ngcontent-%COMP%] {\n  width: min(100%, 14rem);\n  height: auto;\n  overflow: visible;\n}\n.sc-gauge__track[_ngcontent-%COMP%] {\n  stroke: #44403c;\n}\n.sc-gauge__needle[_ngcontent-%COMP%] {\n  transform-origin: 110px 110px;\n  transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n.sc-gauge__needle[_ngcontent-%COMP%]   line[_ngcontent-%COMP%] {\n  stroke: #fafaf9;\n}\n.sc-gauge__hub[_ngcontent-%COMP%] {\n  fill: #fafaf9;\n}\n.sc-gauge__scale[_ngcontent-%COMP%] {\n  fill: #a8a29e;\n  font-size: 9px;\n  font-weight: 600;\n}\n.sc-gauge__readout[_ngcontent-%COMP%] {\n  display: grid;\n  justify-items: center;\n  gap: 0.25rem;\n  margin-top: -0.25rem;\n}\n.sc-gauge__readout[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 1.75rem;\n  font-weight: 700;\n  letter-spacing: -0.03em;\n  line-height: 1;\n  font-variant-numeric: tabular-nums;\n}\n.sc-gauge__readout[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  padding: 0.18rem 0.6rem;\n  border: 1px solid rgba(52, 211, 153, 0.35);\n  border-radius: 999px;\n  background: rgba(16, 185, 129, 0.16);\n  color: #6ee7b7;\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n.sc-gauge[data-tone=mid][_ngcontent-%COMP%]   .sc-gauge__readout[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  border-color: rgba(251, 191, 36, 0.35);\n  background: rgba(245, 158, 11, 0.16);\n  color: #fcd34d;\n}\n.sc-gauge[data-tone=low][_ngcontent-%COMP%]   .sc-gauge__readout[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  border-color: rgba(248, 113, 113, 0.35);\n  background: rgba(239, 68, 68, 0.16);\n  color: #fca5a5;\n}\n.sc-rows[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.55rem;\n}\n.sc-rows__legend[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.75rem;\n  padding: 0 0.75rem;\n  color: #a8a29e;\n  font-size: 0.65rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.sc-row[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.45rem;\n  padding: 0.75rem 0.85rem;\n  border: 1px solid #44403c;\n  border-radius: 0.85rem;\n  background: #292524;\n}\n.sc-row__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.sc-row__top[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #a8a29e;\n  font-size: 0.68rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n}\n.sc-row__top[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-variant-numeric: tabular-nums;\n  color: #6ee7b7;\n}\n.sc-row[data-tone=mid][_ngcontent-%COMP%]   .sc-row__top[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #fcd34d;\n}\n.sc-row[data-tone=low][_ngcontent-%COMP%]   .sc-row__top[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.sc-row__values[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  gap: 0.75rem;\n}\n.sc-row__values[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.84rem;\n  font-weight: 600;\n  color: #fafaf9;\n  word-break: break-word;\n}\n.sc-row__bar[_ngcontent-%COMP%] {\n  height: 0.32rem;\n  overflow: hidden;\n  border-radius: 999px;\n  background: #1c1917;\n}\n.sc-row__bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  border-radius: 999px;\n  background: #10b981;\n  transition: width 400ms ease;\n}\n.sc-row[data-tone=mid][_ngcontent-%COMP%]   .sc-row__bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: #f59e0b;\n}\n.sc-row[data-tone=low][_ngcontent-%COMP%]   .sc-row__bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: #ef4444;\n}\n/*# sourceMappingURL=scan-tool-smart-check-result.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScanToolSmartCheckResultComponent, [{
    type: Component,
    args: [{ selector: "scan-tool-smart-check-result", standalone: true, imports: [CommonModule, MatIconModule, TranslocoModule], template: `@if (smartCheck(); as check) {
    <section class="sc-result" [attr.data-status]="check.status">
        <div class="sc-heading">
            <div class="sc-heading__left">
                <span class="sc-heading__index">02</span>
                <div>
                    <h4>{{ 'smartScan.governmentCheckTitle' | transloco }}</h4>
                    <p>{{ 'smartScan.wizard.smartCheckStep.explainHelp' | transloco }}</p>
                </div>
            </div>
            <span class="sc-status" [attr.data-status]="check.status">
                {{ 'smartScan.smartCheckStatus.' + check.status | transloco }}
            </span>
        </div>

        <ol class="sc-flow">
            <li>
                <mat-icon>document_scanner</mat-icon>
                <div class="sc-flow__copy">
                    <strong>{{ 'smartScan.costOcr' | transloco }}</strong>
                    <small>{{ documentType()?.name || scanResult().documentType }}</small>
                </div>
                @if (ocrCost() !== null) {
                    <span class="sc-flow__cost">{{ formatCredits(ocrCost()) }}</span>
                }
            </li>
            <li>
                <mat-icon>verified</mat-icon>
                <div class="sc-flow__copy">
                    <strong>{{ endpointName() || ('smartScan.smartCheckResult' | transloco) }}</strong>
                    @if (endpointUrl()) {
                        <small class="sc-flow__route">
                            <span>{{ endpointMethod() }}</span>
                            <code>{{ endpointUrl() }}</code>
                        </small>
                    } @else if (check.featureCode) {
                        <small>{{ check.featureCode }}</small>
                    }
                </div>
                @if (smartCheckCost() !== null) {
                    <span class="sc-flow__cost">{{ formatCredits(smartCheckCost()) }}</span>
                }
            </li>
            @if (totalCost() !== null) {
                <li class="sc-flow__result">
                    <mat-icon>toll</mat-icon>
                    <div class="sc-flow__copy">
                        <strong>{{ 'smartScan.costTotal' | transloco }}</strong>
                    </div>
                    <span class="sc-flow__cost">
                        {{ 'smartScan.wizard.endpointCost' | transloco: { cost: formatCredits(totalCost()) } }}
                    </span>
                </li>
            }
        </ol>

        @if (check.reason === 'missing_dependencies') {
            <p class="sc-notice sc-notice--warn">
                {{ 'smartScan.smartCheckMissing' | transloco }} {{ check.missing?.join(', ') }}
            </p>
        }

        @if (check.error?.message) {
            <p class="sc-notice sc-notice--error">
                {{ check.error?.message }}
            </p>
        }

        @if (nameRows().length) {
            <div class="sc-compare">
                <div class="sc-gauge" [attr.data-tone]="tone()">
                    <svg viewBox="0 0 220 132" class="sc-gauge__svg" aria-hidden="true">
                        <defs>
                            <linearGradient id="scGaugeArc" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stop-color="#ef4444" />
                                <stop offset="50%" stop-color="#f59e0b" />
                                <stop offset="100%" stop-color="#10b981" />
                            </linearGradient>
                        </defs>
                        <path
                            class="sc-gauge__track"
                            d="M 24 110 A 86 86 0 0 1 196 110"
                            fill="none"
                            stroke-width="14"
                            stroke-linecap="round"
                        />
                        <path
                            class="sc-gauge__fill"
                            d="M 24 110 A 86 86 0 0 1 196 110"
                            fill="none"
                            stroke="url(#scGaugeArc)"
                            stroke-width="14"
                            stroke-linecap="round"
                            pathLength="100"
                            [attr.stroke-dasharray]="overallPercent() + ' 100'"
                        />
                        <g
                            class="sc-gauge__needle"
                            [style.transform]="'rotate(' + needleDegrees() + 'deg)'"
                        >
                            <line x1="110" y1="110" x2="110" y2="36" stroke-width="3" stroke-linecap="round" />
                        </g>
                        <circle class="sc-gauge__hub" cx="110" cy="110" r="7" />
                        <text x="18" y="127" class="sc-gauge__scale">0%</text>
                        <text x="110" y="14" text-anchor="middle" class="sc-gauge__scale">50%</text>
                        <text x="202" y="127" text-anchor="end" class="sc-gauge__scale">100%</text>
                    </svg>
                    <div class="sc-gauge__readout">
                        <strong>{{ overallPercent() }}%</strong>
                        <span>{{ verdictKey() | transloco }}</span>
                    </div>
                </div>

                <div class="sc-rows">
                    <div class="sc-rows__legend">
                        <span>{{ 'smartScan.nameMatch.ocrColumn' | transloco }}</span>
                        <span>{{ 'smartScan.nameMatch.sourceColumn' | transloco }}</span>
                    </div>
                    @for (row of nameRows(); track row.id) {
                        <article class="sc-row" [attr.data-tone]="rowTone(row.percent)">
                            <div class="sc-row__top">
                                <span>{{ row.labelKey | transloco }}</span>
                                <strong>{{ row.percent }}%</strong>
                            </div>
                            <div class="sc-row__values">
                                <p>{{ row.ocrValue || '\u2014' }}</p>
                                <p>{{ row.sourceValue || '\u2014' }}</p>
                            </div>
                            <div class="sc-row__bar">
                                <span [style.width.%]="row.percent"></span>
                            </div>
                        </article>
                    }
                </div>
            </div>
        }
    </section>
}
`, styles: ["/* src/app/modules/smart-enroll/smart-scan/scan-tool/scan-tool-smart-check-result.component.scss */\n:host {\n  display: block;\n}\n.sc-result {\n  display: grid;\n  gap: 1.25rem;\n  color: #fafaf9;\n}\n.sc-heading {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.sc-heading__left {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.8rem;\n}\n.sc-heading__left h4 {\n  margin: 0;\n  color: #fff;\n  font-size: 0.95rem;\n  font-weight: 680;\n}\n.sc-heading__left p {\n  margin: 0.25rem 0 0;\n  color: #a8a29e;\n  font-size: 0.72rem;\n  line-height: 1.45;\n}\n.sc-heading__index {\n  display: grid;\n  flex: 0 0 1.8rem;\n  width: 1.8rem;\n  height: 1.8rem;\n  place-items: center;\n  border-radius: 999px;\n  background: #fff;\n  color: #1c1917;\n  font-size: 0.62rem;\n  font-weight: 750;\n}\n.sc-status {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.2rem 0.6rem;\n  border: 1px solid rgba(52, 211, 153, 0.35);\n  border-radius: 999px;\n  background: rgba(16, 185, 129, 0.14);\n  color: #6ee7b7;\n  font-size: 0.65rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.sc-status[data-status=failed] {\n  border-color: rgba(248, 113, 113, 0.35);\n  background: rgba(239, 68, 68, 0.14);\n  color: #fca5a5;\n}\n.sc-status[data-status=skipped] {\n  border-color: rgba(251, 191, 36, 0.35);\n  background: rgba(245, 158, 11, 0.14);\n  color: #fcd34d;\n}\n.sc-flow {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.sc-flow li {\n  display: flex;\n  align-items: center;\n  gap: 0.7rem;\n  padding: 0.7rem 0.85rem;\n  border: 1px solid #44403c;\n  border-radius: 0.85rem;\n  background: #292524;\n}\n.sc-flow li mat-icon {\n  flex: 0 0 auto;\n  width: 1.15rem;\n  height: 1.15rem;\n  color: #e7e5e4;\n  font-size: 1.15rem;\n}\n.sc-flow__copy {\n  display: grid;\n  flex: 1 1 auto;\n  gap: 0.15rem;\n  min-width: 0;\n}\n.sc-flow__copy strong {\n  color: #f5f5f4;\n  font-size: 0.8rem;\n  font-weight: 650;\n}\n.sc-flow__copy small {\n  color: #a8a29e;\n  font-size: 0.7rem;\n}\n.sc-flow__route {\n  display: inline-flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.4rem;\n}\n.sc-flow__route span {\n  padding: 0.05rem 0.35rem;\n  border-radius: 0.3rem;\n  background: #1c1917;\n  color: #fafaf9;\n  font-size: 0.65rem;\n  font-weight: 700;\n}\n.sc-flow__route code {\n  color: #d6d3d1;\n  word-break: break-all;\n}\n.sc-flow__cost {\n  flex: 0 0 auto;\n  color: #fafaf9;\n  font-size: 0.8rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n.sc-flow__result {\n  border-color: #e7e5e4 !important;\n  background: #fff !important;\n}\n.sc-flow__result mat-icon,\n.sc-flow__result .sc-flow__copy strong,\n.sc-flow__result .sc-flow__cost {\n  color: #1c1917 !important;\n}\n.sc-notice {\n  margin: 0;\n  padding: 0.65rem 0.8rem;\n  border-radius: 0.8rem;\n  font-size: 0.78rem;\n}\n.sc-notice--warn {\n  border: 1px solid rgba(251, 191, 36, 0.35);\n  background: rgba(245, 158, 11, 0.14);\n  color: #fde68a;\n}\n.sc-notice--error {\n  border: 1px solid rgba(248, 113, 113, 0.35);\n  background: rgba(239, 68, 68, 0.14);\n  color: #fecaca;\n}\n.sc-compare {\n  display: grid;\n  gap: 1rem;\n  padding-top: 1.15rem;\n  border-top: 1px solid #44403c;\n}\n.sc-gauge {\n  display: grid;\n  justify-items: center;\n  padding: 1rem 1rem 1.1rem;\n  border: 1px solid #44403c;\n  border-radius: 1rem;\n  background: #292524;\n}\n.sc-gauge__svg {\n  width: min(100%, 14rem);\n  height: auto;\n  overflow: visible;\n}\n.sc-gauge__track {\n  stroke: #44403c;\n}\n.sc-gauge__needle {\n  transform-origin: 110px 110px;\n  transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n.sc-gauge__needle line {\n  stroke: #fafaf9;\n}\n.sc-gauge__hub {\n  fill: #fafaf9;\n}\n.sc-gauge__scale {\n  fill: #a8a29e;\n  font-size: 9px;\n  font-weight: 600;\n}\n.sc-gauge__readout {\n  display: grid;\n  justify-items: center;\n  gap: 0.25rem;\n  margin-top: -0.25rem;\n}\n.sc-gauge__readout strong {\n  color: #fff;\n  font-size: 1.75rem;\n  font-weight: 700;\n  letter-spacing: -0.03em;\n  line-height: 1;\n  font-variant-numeric: tabular-nums;\n}\n.sc-gauge__readout span {\n  padding: 0.18rem 0.6rem;\n  border: 1px solid rgba(52, 211, 153, 0.35);\n  border-radius: 999px;\n  background: rgba(16, 185, 129, 0.16);\n  color: #6ee7b7;\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n.sc-gauge[data-tone=mid] .sc-gauge__readout span {\n  border-color: rgba(251, 191, 36, 0.35);\n  background: rgba(245, 158, 11, 0.16);\n  color: #fcd34d;\n}\n.sc-gauge[data-tone=low] .sc-gauge__readout span {\n  border-color: rgba(248, 113, 113, 0.35);\n  background: rgba(239, 68, 68, 0.16);\n  color: #fca5a5;\n}\n.sc-rows {\n  display: grid;\n  gap: 0.55rem;\n}\n.sc-rows__legend {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.75rem;\n  padding: 0 0.75rem;\n  color: #a8a29e;\n  font-size: 0.65rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.sc-row {\n  display: grid;\n  gap: 0.45rem;\n  padding: 0.75rem 0.85rem;\n  border: 1px solid #44403c;\n  border-radius: 0.85rem;\n  background: #292524;\n}\n.sc-row__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.sc-row__top span {\n  color: #a8a29e;\n  font-size: 0.68rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n}\n.sc-row__top strong {\n  font-size: 0.78rem;\n  font-variant-numeric: tabular-nums;\n  color: #6ee7b7;\n}\n.sc-row[data-tone=mid] .sc-row__top strong {\n  color: #fcd34d;\n}\n.sc-row[data-tone=low] .sc-row__top strong {\n  color: #fca5a5;\n}\n.sc-row__values {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  gap: 0.75rem;\n}\n.sc-row__values p {\n  margin: 0;\n  font-size: 0.84rem;\n  font-weight: 600;\n  color: #fafaf9;\n  word-break: break-word;\n}\n.sc-row__bar {\n  height: 0.32rem;\n  overflow: hidden;\n  border-radius: 999px;\n  background: #1c1917;\n}\n.sc-row__bar span {\n  display: block;\n  height: 100%;\n  border-radius: 999px;\n  background: #10b981;\n  transition: width 400ms ease;\n}\n.sc-row[data-tone=mid] .sc-row__bar span {\n  background: #f59e0b;\n}\n.sc-row[data-tone=low] .sc-row__bar span {\n  background: #ef4444;\n}\n/*# sourceMappingURL=scan-tool-smart-check-result.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScanToolSmartCheckResultComponent, { className: "ScanToolSmartCheckResultComponent", filePath: "src/app/modules/smart-enroll/smart-scan/scan-tool/scan-tool-smart-check-result.component.ts", lineNumber: 127 });
})();

export {
  DocumentLivenessForensicsPanelComponent,
  ScanToolSmartCheckResultComponent
};
//# sourceMappingURL=chunk-NYDAYVSX.js.map
