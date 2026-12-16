import {
  KYB_COUNTRY_CHECKS,
  KYB_INTERNATIONAL_CHECKS
} from "./chunk-IUEAWMG2.js";
import {
  BUSINESS_VERIFY_STYLES
} from "./chunk-3Y7D2DZW.js";
import {
  SmartBusinessService
} from "./chunk-PG4NTAUL.js";
import "./chunk-C4CSWF75.js";
import {
  DEFAULT_ARCFACE_COMPARE_MIN_SCORE,
  calibrateArcFaceCompareThreshold
} from "./chunk-X2HAE4SE.js";
import {
  isIncompleteSmartAccessWizard,
  resumeStepIndex
} from "./chunk-H3FBMRRA.js";
import "./chunk-3ACM4HNT.js";
import {
  DataRetentionService
} from "./chunk-SDMRBYSZ.js";
import {
  RetentionPolicyFormComponent
} from "./chunk-SQPMQOLO.js";
import {
  buildProjectRetentionOverride,
  defaultRetentionPolicy,
  faceImagesHeldUntilHold,
  getRetentionModeLabel,
  policyFromStored
} from "./chunk-5GYMX3MR.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-O2IC7JLD.js";
import "./chunk-RFTILOXP.js";
import "./chunk-LWMA7QLG.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-FPQIH32V.js";
import {
  DateTime
} from "./chunk-KEGR3TMU.js";
import "./chunk-ISZHKXZG.js";
import "./chunk-FQKE4M5F.js";
import {
  MatTooltipModule
} from "./chunk-OF3FUPUM.js";
import {
  MatInputModule
} from "./chunk-J2FMUI47.js";
import "./chunk-K65S2TGO.js";
import "./chunk-7F66QTAM.js";
import "./chunk-BTYSPUED.js";
import {
  MatFormFieldModule
} from "./chunk-IA6ACO6P.js";
import "./chunk-LQZIFUC2.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UEDUUJ4L.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-HO2MG2BD.js";
import "./chunk-XEDYYBMH.js";
import "./chunk-SDA2GAT2.js";
import "./chunk-ZR4PLY7J.js";
import "./chunk-D2LQ7SSP.js";
import "./chunk-VSMCVSAC.js";
import "./chunk-M3252ONK.js";
import "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
import {
  FormsModule
} from "./chunk-XSG62WKF.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-QWSFT3VT.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-3IWEH3PB.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  CommonModule,
  Component,
  NgClass,
  NgIf,
  computed,
  inject,
  map,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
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
  ɵɵtextInterpolate4
} from "./chunk-QFOMXKRG.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-business/projects/project-detail/business-project-detail.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = (a0, a1) => ({ min: a0, max: a1 });
var _c2 = (a0) => ({ threshold: a0 });
var _c3 = (a0) => ({ score: a0 });
var _c4 = (a0, a1) => ({ "border-sky-200 bg-sky-50/50 dark:border-sky-900/40 dark:bg-sky-950/20": a0, "border-stone-200/80 bg-stone-50/80 dark:border-gray-800 dark:bg-gray-800/40": a1 });
var _c5 = (a0, a1) => ({ "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border border-sky-300/60": a0, "bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300": a1 });
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.code;
var _forTrack2 = ($index, $item) => $item.category;
function BusinessProjectDetailComponent_ng_container_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.project()._id);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "button", 22);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_25_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openRecords());
    });
    \u0275\u0275elementStart(2, "mat-icon", 23);
    \u0275\u0275text(3, "folder_open");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 24);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_25_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.incompleteWizard() ? ctx_r1.continueSetup() : ctx_r1.openSetup(0));
    });
    \u0275\u0275elementStart(6, "mat-icon", 23);
    \u0275\u0275text(7, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.common.viewRecords"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4(ctx_r1.incompleteWizard() ? "smartBusiness.common.continueSetup" : "smartBusiness.common.editWizard"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275element(1, "mat-progress-spinner", 25);
    \u0275\u0275elementEnd();
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r1.errorKey()), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_0_Conditional_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "span", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 33)(4, "code", 34);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 35);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_0_Conditional_15_Conditional_0_Template_button_click_6_listener($event) {
      \u0275\u0275restoreView(_r6);
      const f_r7 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.copyValue(f_r7._id, $event));
    });
    \u0275\u0275elementStart(7, "mat-icon", 36);
    \u0275\u0275text(8, "content_copy");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const f_r7 = \u0275\u0275nextContext();
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.projectFlowId"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(f_r7._id);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartBusiness.detail.copy"));
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_0_Conditional_15_Conditional_0_Template, 9, 3, "div", 31);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx._id ? 0 : -1);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "h2", 28);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 30)(6, "div", 31)(7, "span", 32);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 33)(10, "code", 34);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 35);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_0_Template_button_click_12_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue(ctx_r1.project()._id, $event));
    });
    \u0275\u0275elementStart(13, "mat-icon", 36);
    \u0275\u0275text(14, "content_copy");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(15, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_0_Conditional_15_Template, 1, 1);
    \u0275\u0275elementStart(16, "div", 31)(17, "span", 32);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 33)(20, "code", 34);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 35);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_0_Template_button_click_22_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyLiveUrl($event));
    });
    \u0275\u0275elementStart(23, "mat-icon", 36);
    \u0275\u0275text(24, "content_copy");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(25, "p", 37);
    \u0275\u0275text(26);
    \u0275\u0275elementStart(27, "a", 38);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 39)(30, "button", 40);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_0_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearSection());
    });
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 41);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_0_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRecords());
    });
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.sectionApi"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.apiIntro"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.projectId"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.project()._id);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartBusiness.detail.copy"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_9_0 = ctx_r1.flow()) ? 15 : -1, tmp_9_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.liveVerificationUrl"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.liveVerificationUrl());
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartBusiness.detail.copy"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.documentation"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.viewDocs"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.backToOverview"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.common.viewRecords"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "p", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 43)(4, "button", 40);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_1_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearSection());
    });
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 41);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_1_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRecords());
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.detail.sectionHint"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.backToOverview"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.common.viewRecords"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 48);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r10 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("src", brand_r10.logo, \u0275\u0275sanitizeUrl);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 103);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r10 = \u0275\u0275readContextLet(0);
    \u0275\u0275styleProp("color", brand_r10.titleColor);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate2(" \xB7 ", t_r4("smartBusiness.common.updated"), " ", ctx_r1.formatDate(ctx_r1.project().updatedAt), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 104);
  }
  if (rf & 2) {
    const sw_r11 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275styleProp("background-color", sw_r11.value);
    \u0275\u0275attribute("title", t_r4(sw_r11.labelKey) + " \xB7 " + sw_r11.value);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const basic_r12 = \u0275\u0275readContextLet(1);
    \u0275\u0275property("href", basic_r12.privacyUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", basic_r12.privacyUrl, " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartBusiness.detail.noValue"));
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const basic_r12 = \u0275\u0275readContextLet(1);
    \u0275\u0275property("href", basic_r12.termsAndConditionsUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", basic_r12.termsAndConditionsUrl, " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartBusiness.detail.noValue"));
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_104_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 80);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", type_r13, " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_137_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 82);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const chk_r15 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", chk_r15.titleKey ? t_r4(chk_r15.titleKey) : chk_r15.code, " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_ForEmpty_138_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.docs.colombiaTaxTitle"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_ForEmpty_138_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.docs.colombiaMercantileTitle"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_ForEmpty_138_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.docs.mexicoTaxTitle"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_ForEmpty_138_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.docs.sanctionsTitle"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_ForEmpty_138_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_ForEmpty_138_Conditional_0_Template, 2, 1, "span", 105)(1, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_ForEmpty_138_Conditional_1_Template, 2, 1, "span", 105)(2, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_ForEmpty_138_Conditional_2_Template, 2, 1, "span", 105)(3, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_ForEmpty_138_Conditional_3_Template, 2, 1, "span", 105);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const docs_r14 = \u0275\u0275readContextLet(3);
    \u0275\u0275conditional(docs_r14.officialRegistryChecks.dian ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(docs_r14.officialRegistryChecks.rues ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(docs_r14.officialRegistryChecks.sat ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(docs_r14.officialRegistryChecks.sanctionsList ? 3 : -1);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_149_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartBusiness.common.required"));
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_149_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.docs.smartOcrActive"));
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_149_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 85);
    \u0275\u0275element(1, "mat-icon", 106);
    \u0275\u0275elementStart(2, "span", 107);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_149_Conditional_4_Template, 2, 1, "span", 108)(5, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_149_Conditional_5_Template, 2, 1, "span", 109);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const doc_r16 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(doc_r16.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(doc_r16.required ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(doc_r16.ocrValidation ? 5 : -1);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_228_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 110);
  }
  if (rf & 2) {
    const sw_r17 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275styleProp("background-color", sw_r17.value);
    \u0275\u0275attribute("title", t_r4(sw_r17.labelKey) + " \xB7 " + sw_r17.value);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_249_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 92)(1, "span", 93);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 94);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 66);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_249_Conditional_0_Template_button_click_5_listener($event) {
      \u0275\u0275restoreView(_r18);
      const f_r19 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.copyValue(f_r19._id, $event));
    });
    \u0275\u0275elementStart(6, "mat-icon", 67);
    \u0275\u0275text(7, "content_copy");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const f_r19 = \u0275\u0275nextContext();
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", t_r4("smartBusiness.detail.projectFlowId"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r19._id);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_249_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_249_Conditional_0_Template, 8, 2, "div", 92);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx._id ? 0 : -1);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_263_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 72);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_263_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.startEditingRetention());
    });
    \u0275\u0275elementStart(1, "mat-icon", 111);
    \u0275\u0275text(2, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.editSection"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_12_0;
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", t_r4("smartEnrollProjects.detail.retention.globalModeTitle"), ": ", ctx_r1.getRetentionModeLabel((tmp_12_0 = ctx_r1.project()) == null ? null : tmp_12_0.dataRetention == null ? null : tmp_12_0.dataRetention.mode), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 147);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.granularCustomized"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 148);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.granularSynced"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 136);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("settings.dataRetention.faceNoneWarning"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 102)(1, "div", 112)(2, "div", 13)(3, "span", 113);
    \u0275\u0275element(4, "mat-icon", 114);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 115);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_Conditional_8_Template, 2, 2, "span", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 117)(10, "div", 118)(11, "div")(12, "div", 119);
    \u0275\u0275element(13, "mat-icon", 120);
    \u0275\u0275elementStart(14, "h3", 121);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_span_16_Template, 2, 1, "span", 122)(17, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_span_17_Template, 2, 1, "span", 123);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p", 124);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 125)(21, "div", 126);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_Template_div_click_21_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.startEditingRetention());
    });
    \u0275\u0275elementStart(22, "div", 127)(23, "div", 128);
    \u0275\u0275element(24, "mat-icon", 129);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 12)(26, "p", 130);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 131);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 132)(31, "div", 133)(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275element(34, "mat-icon", 134);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 126);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_Template_div_click_35_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.startEditingRetention());
    });
    \u0275\u0275elementStart(36, "div", 127)(37, "div", 128);
    \u0275\u0275element(38, "mat-icon", 135);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 12)(40, "p", 130);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "p", 131);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275template(44, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_Conditional_44_Template, 2, 1, "p", 136);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 132)(46, "div", 133)(47, "span");
    \u0275\u0275text(48);
    \u0275\u0275elementEnd();
    \u0275\u0275element(49, "mat-icon", 134);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(50, "div", 126);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_Template_div_click_50_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.startEditingRetention());
    });
    \u0275\u0275elementStart(51, "div", 127)(52, "div", 128);
    \u0275\u0275element(53, "mat-icon", 137);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div", 12)(55, "p", 130);
    \u0275\u0275text(56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "p", 131);
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "div", 132)(60, "div", 133)(61, "span");
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275element(63, "mat-icon", 134);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(64, "div", 126);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_Template_div_click_64_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.startEditingRetention());
    });
    \u0275\u0275elementStart(65, "div", 127)(66, "div", 128);
    \u0275\u0275element(67, "mat-icon", 98);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "div", 12)(69, "p", 130);
    \u0275\u0275text(70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "p", 131);
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(73, "div", 132)(74, "div", 133)(75, "span");
    \u0275\u0275text(76);
    \u0275\u0275elementEnd();
    \u0275\u0275element(77, "mat-icon", 134);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(78, "div", 138)(79, "div", 139)(80, "div", 127)(81, "div", 128);
    \u0275\u0275element(82, "mat-icon", 140);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "div", 12)(84, "p", 141);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "p", 131);
    \u0275\u0275text(87);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(88, "div", 142)(89, "div", 143)(90, "span");
    \u0275\u0275text(91);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(92, "div", 144)(93, "div", 12)(94, "p", 141);
    \u0275\u0275text(95);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "p", 145);
    \u0275\u0275text(97);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(98, "span", 146);
    \u0275\u0275text(99);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(29, _c4, ctx_r1.effectiveRetentionIsOverride(), !ctx_r1.effectiveRetentionIsOverride()));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(32, _c5, ctx_r1.effectiveRetentionIsOverride(), !ctx_r1.effectiveRetentionIsOverride()));
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", ctx_r1.effectiveRetentionIsOverride() ? "heroicons_outline:shield-check" : "heroicons_outline:server-stack");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.effectiveRetentionIsOverride() ? t_r4("smartEnrollProjects.detail.retention.projectOverride") : t_r4("smartEnrollProjects.detail.retention.accountDefault"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.effectiveRetentionIsOverride() ? t_r4("smartEnrollProjects.detail.retention.projectOverrideDesc") : t_r4("smartEnrollProjects.detail.retention.accountDefaultDesc"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.effectiveRetentionIsOverride() && ((tmp_16_0 = ctx_r1.project()) == null ? null : tmp_16_0.dataRetention == null ? null : tmp_16_0.dataRetention.mode) ? 8 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.granularRulesTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.effectiveIsCustomized());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.effectiveIsCustomized());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.granularRulesDesc"), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.docImages"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.docImagesDesc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getRetentionModeLabel(ctx_r1.effectiveDocMode()));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.faceImages"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.faceImagesDesc"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.effectiveFaceHeldUntilHold() ? 44 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getRetentionModeLabel(ctx_r1.effectiveFaceMode()));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.ocrExtraction"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.ocrExtractionDesc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getRetentionModeLabel(ctx_r1.effectiveOcrMode()));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r4("settings.dataRetention.typeDocumentLiveness"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("settings.dataRetention.typeDocumentLivenessDesc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getRetentionModeLabel(ctx_r1.effectiveLivenessMode()));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.webhookHoldTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.webhookHoldDesc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.effectiveWebhookHoldHours(), " h");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("settings.dataRetention.allowManualDeleteTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("settings.dataRetention.allowManualDeleteDesc"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.effectiveAllowManualDelete() ? t_r4("smartEnrollProjects.detail.retention.allowed") : t_r4("smartEnrollProjects.detail.retention.notAllowed"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 153);
    \u0275\u0275element(1, "mat-icon", 159);
    \u0275\u0275elementStart(2, "span", 160);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.inheritingNotice"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-retention-policy-form", 161);
    \u0275\u0275listener("policyChange", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_Conditional_10_Template_app_retention_policy_form_policyChange_0_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.onRetentionPolicyChange($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("policy", ctx_r1.retentionPolicy());
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_mat_spinner_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 162);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 102)(1, "div", 149)(2, "div", 150)(3, "div")(4, "p", 59);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 151);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-slide-toggle", 152);
    \u0275\u0275listener("change", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_Template_mat_slide_toggle_change_8_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.retentionOverrideEnabled.set($event.checked));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_Conditional_9_Template, 4, 1, "div", 153);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_Conditional_10_Template, 1, 1, "app-retention-policy-form", 154);
    \u0275\u0275elementStart(11, "div", 155)(12, "button", 156);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.cancelEditingRetention());
    });
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 157);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.saveRetention());
    });
    \u0275\u0275template(15, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_mat_spinner_15_Template, 1, 0, "mat-spinner", 158);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.overrideToggle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.overrideToggleDesc"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.retentionOverrideEnabled());
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.retentionOverrideEnabled() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.retentionOverrideEnabled() ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.savingRetention());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.cancel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.savingRetention());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.savingRetention());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.save"), " ");
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1)(2)(3)(4)(5);
    \u0275\u0275elementStart(6, "div", 27)(7, "section", 44)(8, "div", 45)(9, "div", 46)(10, "div", 47);
    \u0275\u0275template(11, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_11_Template, 1, 1, "img", 48)(12, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_12_Template, 1, 2, "mat-icon", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 12)(14, "p", 50);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 51);
    \u0275\u0275text(17);
    \u0275\u0275template(18, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_18_Template, 1, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 52)(20, "span", 53);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 54);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(5));
    });
    \u0275\u0275elementStart(23, "mat-icon", 55);
    \u0275\u0275text(24, "palette");
    \u0275\u0275elementEnd();
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(26, "div", 56);
    \u0275\u0275repeaterCreate(27, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_28_Template, 1, 3, "span", 57, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "section", 58)(30, "h3", 59);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "p", 60);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 61)(35, "span", 62);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 63)(38, "button", 64);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyLiveUrl());
    });
    \u0275\u0275elementStart(39, "mat-icon", 65);
    \u0275\u0275text(40, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "button", 66);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openLiveVerification());
    });
    \u0275\u0275elementStart(43, "mat-icon", 67);
    \u0275\u0275text(44, "open_in_new");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(45, "section", 68)(46, "header", 69)(47, "div")(48, "h2", 70);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "p", 71);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "button", 72);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template_button_click_52_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(0));
    });
    \u0275\u0275elementStart(53, "mat-icon", 23);
    \u0275\u0275text(54, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 73)(57, "div", 74)(58, "span", 75);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "span", 76);
    \u0275\u0275text(61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div", 74)(63, "span", 75);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "span", 76);
    \u0275\u0275text(66);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "div", 74)(68, "span", 75);
    \u0275\u0275text(69);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "span", 76);
    \u0275\u0275text(71);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(72, "div", 74)(73, "span", 75);
    \u0275\u0275text(74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "span", 76);
    \u0275\u0275text(76);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(77, "div", 74)(78, "span", 75);
    \u0275\u0275text(79);
    \u0275\u0275elementEnd();
    \u0275\u0275template(80, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_80_Template, 2, 2, "a", 77)(81, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_81_Template, 2, 1, "span", 78);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "div", 74)(83, "span", 75);
    \u0275\u0275text(84);
    \u0275\u0275elementEnd();
    \u0275\u0275template(85, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_85_Template, 2, 2, "a", 77)(86, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_86_Template, 2, 1, "span", 78);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(87, "section", 68)(88, "header", 69)(89, "div")(90, "h2", 70);
    \u0275\u0275text(91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "p", 71);
    \u0275\u0275text(93);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(94, "button", 72);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template_button_click_94_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(1));
    });
    \u0275\u0275elementStart(95, "mat-icon", 23);
    \u0275\u0275text(96, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(97);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(98, "div", 73)(99, "div", 74)(100, "span", 75);
    \u0275\u0275text(101);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "div", 79);
    \u0275\u0275repeaterCreate(103, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_104_Template, 2, 1, "span", 80, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(105, "div", 74)(106, "span", 75);
    \u0275\u0275text(107);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "span", 76);
    \u0275\u0275text(109);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(110, "div", 74)(111, "span", 75);
    \u0275\u0275text(112);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(113, "span", 76);
    \u0275\u0275text(114);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(115, "div", 74)(116, "span", 75);
    \u0275\u0275text(117);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(118, "span", 76);
    \u0275\u0275text(119);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(120, "section", 68)(121, "header", 69)(122, "div")(123, "h2", 70);
    \u0275\u0275text(124);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(125, "p", 71);
    \u0275\u0275text(126);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(127, "button", 72);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template_button_click_127_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(2));
    });
    \u0275\u0275elementStart(128, "mat-icon", 23);
    \u0275\u0275text(129, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(130);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(131, "div", 73)(132, "div", 74)(133, "span", 75);
    \u0275\u0275text(134);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(135, "div", 81);
    \u0275\u0275repeaterCreate(136, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_137_Template, 2, 1, "span", 82, _forTrack1, false, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_ForEmpty_138_Template, 4, 4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(139, "div", 74)(140, "span", 75);
    \u0275\u0275text(141);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(142, "span", 76);
    \u0275\u0275text(143);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(144, "div", 83)(145, "span", 75);
    \u0275\u0275text(146);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(147, "div", 84);
    \u0275\u0275repeaterCreate(148, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_149_Template, 6, 3, "div", 85, _forTrack2);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(150, "section", 68)(151, "header", 69)(152, "div")(153, "h2", 70);
    \u0275\u0275text(154);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(155, "p", 71);
    \u0275\u0275text(156);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(157, "button", 72);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template_button_click_157_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(3));
    });
    \u0275\u0275elementStart(158, "mat-icon", 23);
    \u0275\u0275text(159, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(160);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(161, "div", 86)(162, "div", 74)(163, "span", 75);
    \u0275\u0275text(164);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(165, "span", 76);
    \u0275\u0275text(166);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(167, "div", 74)(168, "span", 75);
    \u0275\u0275text(169);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(170, "span", 76);
    \u0275\u0275text(171);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(172, "div", 74)(173, "span", 75);
    \u0275\u0275text(174);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(175, "span", 76);
    \u0275\u0275text(176);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(177, "div", 74)(178, "span", 75);
    \u0275\u0275text(179);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(180, "span", 76);
    \u0275\u0275text(181);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(182, "div", 74)(183, "span", 75);
    \u0275\u0275text(184);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(185, "span", 76);
    \u0275\u0275text(186);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(187, "section", 68)(188, "header", 69)(189, "div")(190, "h2", 70);
    \u0275\u0275text(191);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(192, "p", 71);
    \u0275\u0275text(193);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(194, "button", 72);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template_button_click_194_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(4));
    });
    \u0275\u0275elementStart(195, "mat-icon", 23);
    \u0275\u0275text(196, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(197);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(198, "div", 73)(199, "div", 74)(200, "span", 75);
    \u0275\u0275text(201);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(202, "span", 87);
    \u0275\u0275text(203);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(204, "div", 74)(205, "span", 75);
    \u0275\u0275text(206);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(207, "span", 87);
    \u0275\u0275text(208);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(209, "section", 68)(210, "header", 69)(211, "div")(212, "h2", 70);
    \u0275\u0275text(213);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(214, "p", 71);
    \u0275\u0275text(215);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(216, "button", 72);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template_button_click_216_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(5));
    });
    \u0275\u0275elementStart(217, "mat-icon", 23);
    \u0275\u0275text(218, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(219);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(220, "div", 88)(221, "div")(222, "h3", 89);
    \u0275\u0275text(223);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(224, "p", 60);
    \u0275\u0275text(225);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(226, "div", 90);
    \u0275\u0275repeaterCreate(227, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_For_228_Template, 1, 3, "span", 91, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(229, "section", 68)(230, "header", 69)(231, "div")(232, "h2", 70);
    \u0275\u0275text(233);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(234, "p", 71);
    \u0275\u0275text(235);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(236, "button", 72);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template_button_click_236_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSection("api"));
    });
    \u0275\u0275elementStart(237, "mat-icon", 23);
    \u0275\u0275text(238, "code");
    \u0275\u0275elementEnd();
    \u0275\u0275text(239);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(240, "div", 73)(241, "div", 92)(242, "span", 93);
    \u0275\u0275text(243);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(244, "code", 94);
    \u0275\u0275text(245);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(246, "button", 66);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template_button_click_246_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue(ctx_r1.project()._id, $event));
    });
    \u0275\u0275elementStart(247, "mat-icon", 67);
    \u0275\u0275text(248, "content_copy");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(249, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_249_Template, 1, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(250, "section", 68)(251, "header", 95)(252, "div", 96)(253, "div", 97);
    \u0275\u0275element(254, "mat-icon", 98);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(255, "div")(256, "div", 99)(257, "h2", 70);
    \u0275\u0275text(258);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(259, "span", 100);
    \u0275\u0275text(260);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(261, "p", 60);
    \u0275\u0275text(262);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(263, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_263_Template, 4, 1, "button", 101);
    \u0275\u0275elementEnd();
    \u0275\u0275template(264, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_264_Template, 100, 35, "div", 102)(265, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Conditional_265_Template, 17, 10, "div", 102);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_95_0;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const brand_r24 = \u0275\u0275storeLet(ctx_r1.brandPreview());
    \u0275\u0275advance();
    const basic_r25 = \u0275\u0275storeLet(ctx_r1.basicPreview());
    const intake_r26 = ctx_r1.intakePreview();
    \u0275\u0275advance(2);
    const docs_r27 = \u0275\u0275storeLet(ctx_r1.docsPreview());
    const reps_r28 = ctx_r1.repsPreview();
    const integ_r29 = ctx_r1.integrationsPreview();
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("background-color", brand_r24.backgroundColor);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background-color", brand_r24.imageBackgroundColor);
    \u0275\u0275advance();
    \u0275\u0275conditional(brand_r24.logo ? 11 : 12);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", brand_r24.titleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.project().name || t_r4("smartBusiness.detail.untitledProject"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", brand_r24.textColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.list.badge"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.project().updatedAt ? 18 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.project().status === "active" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300" : "bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.project().status === "active" ? t_r4("smartBusiness.common.active") : t_r4("smartBusiness.common.draft"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", brand_r24.buttonColor)("color", brand_r24.buttonTextColor);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.editBrand"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.swatchEntries());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.onboardingLinkTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.onboardingLinkSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.liveVerificationUrl(), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.copyLink"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartBusiness.list.openLiveVerification"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.basic_setup"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.basic_setup_desc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.editSection"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.dossier.legalName"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", basic_r25.name || t_r4("smartBusiness.detail.noValue"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.basic.contactEmail"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", basic_r25.contactEmail || t_r4("smartBusiness.detail.noValue"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.common.language"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", basic_r25.defaultLanguage, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.basic.allowedCountries"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", basic_r25.allowedCountries.length ? basic_r25.allowedCountries.join(", ") : t_r4("smartBusiness.detail.noValue"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.basic.privacyUrl"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(basic_r25.privacyUrl ? 80 : 81);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.basic.termsUrl"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(basic_r25.termsAndConditionsUrl ? 85 : 86);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.company_intake"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.company_intake_desc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.editSection"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.intake.entityTypesTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(intake_r26.allowedEntityTypes);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.intake.commercialNameTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", intake_r26.collectCommercialName ? t_r4("smartBusiness.common.required") : t_r4("smartBusiness.common.optional"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.intake.phoneTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", t_r4("smartBusiness.detail.gateway"), ": ", intake_r26.phoneGateway.toUpperCase(), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.intake.emailTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", t_r4("smartBusiness.detail.gateway"), ": ", intake_r26.emailGateway.toUpperCase(), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.corporate_docs"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.corporate_docs_desc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.editSection"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.docs.officialChecksTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(docs_r27.checkTitleKeys);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.docs.attemptLimitLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.attempts", \u0275\u0275pureFunction1(103, _c0, docs_r27.attemptLimit)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.docs.requiredDocsTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(docs_r27.requiredDocuments);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.representatives_policy"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.representatives_policy_desc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.editSection"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.reps.limitsTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.representativesSummary", \u0275\u0275pureFunction2(105, _c1, reps_r28.minRepresentatives, reps_r28.maxRepresentatives)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.reps.uboThresholdLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.uboOwnership", \u0275\u0275pureFunction1(108, _c2, reps_r28.uboOwnershipThreshold)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.reps.notificationChannelTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", reps_r28.notificationChannel.toUpperCase(), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.reps.livenessTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", reps_r28.requireLiveness ? t_r4("smartBusiness.common.required") : t_r4("smartBusiness.common.optional"), " (", t_r4("smartBusiness.detail.minScore", \u0275\u0275pureFunction1(110, _c3, reps_r28.livenessMinScore)), ") ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.reps.docScanTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", reps_r28.requireDocumentScan ? t_r4("smartBusiness.common.required") : t_r4("smartBusiness.common.optional"), " (", t_r4("smartBusiness.detail.matchScore", \u0275\u0275pureFunction1(112, _c3, reps_r28.compareMinScore)), ") ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.integrations"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.integrations_desc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.editSection"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.integrations.redirectUrlLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", integ_r29.redirectUrl || t_r4("smartBusiness.detail.noValue"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.integrations.webhookLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", integ_r29.webhook || t_r4("smartBusiness.detail.noValue"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.user_interface"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.steps.user_interface_desc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.editSection"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.styleLabel());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate4(" ", t_r4("smartBusiness.detail.typography"), ": ", ctx_r1.styleOption().fontFamily, " \xB7 ", t_r4("smartBusiness.detail.radius"), ": ", ctx_r1.styleOption().buttonRadius, " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.swatchEntries());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.sectionApi"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.apiIntro"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.detail.viewDocs"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", t_r4("smartBusiness.detail.projectId"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.project()._id);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((tmp_95_0 = ctx_r1.flow()) ? 249 : -1, tmp_95_0);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.applyToAllBadge"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.detail.retention.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.editingRetention() ? 263 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.editingRetention() ? 264 : 265);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_0_Template, 34, 13, "div", 26)(1, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_1_Template, 8, 3, "div", 26)(2, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Conditional_2_Template, 266, 114, "div", 27);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.section() === "api" ? 0 : ctx_r1.section() ? 1 : 2);
  }
}
function BusinessProjectDetailComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "header", 2)(3, "div", 3)(4, "div", 4)(5, "a", 5);
    \u0275\u0275text(6, " Verifik ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "mat-icon", 6);
    \u0275\u0275elementStart(8, "a", 7);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "mat-icon", 6);
    \u0275\u0275elementStart(11, "span", 8);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 9)(14, "div", 10)(15, "button", 11);
    \u0275\u0275listener("click", function BusinessProjectDetailComponent_ng_container_0_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.section() ? ctx_r1.clearSection() : ctx_r1.returnToList());
    });
    \u0275\u0275elementStart(16, "mat-icon");
    \u0275\u0275text(17, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 12)(19, "div", 13)(20, "h1", 14);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 15);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(24, BusinessProjectDetailComponent_ng_container_0_Conditional_24_Template, 2, 1, "p", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(25, BusinessProjectDetailComponent_ng_container_0_Conditional_25_Template, 9, 2, "div", 17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "main", 18)(27, "div", 19);
    \u0275\u0275template(28, BusinessProjectDetailComponent_ng_container_0_Conditional_28_Template, 2, 0, "div", 20)(29, BusinessProjectDetailComponent_ng_container_0_Conditional_29_Template, 3, 3, "div", 21)(30, BusinessProjectDetailComponent_ng_container_0_Conditional_30_Template, 3, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_7_0;
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.list.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4(ctx_r1.sectionTitleKey()));
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", ctx_r1.section() ? t_r4("smartBusiness.detail.backToOverview") : t_r4("smartBusiness.detail.backToList"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ((tmp_5_0 = ctx_r1.project()) == null ? null : tmp_5_0.name) || ctx_r1.projectId, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" KYB \xB7 ", ctx_r1.styleLabel(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.project()) == null ? null : tmp_7_0._id) ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.project() && !ctx_r1.loading() && !ctx_r1.section() ? 25 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.loading() ? 28 : ctx_r1.errorKey() ? 29 : ctx_r1.project() ? 30 : -1);
  }
}
var BusinessProjectDetailComponent = class _BusinessProjectDetailComponent {
  constructor(route, router, businessService, clipboard, snackBar, transloco, retention) {
    this._transloco = null;
    this._retention = null;
    this.projectId = "";
    this.project = signal(null);
    this.loading = signal(true);
    this.errorKey = signal(null);
    this.section = signal(null);
    this.editingRetention = signal(false);
    this.savingRetention = signal(false);
    this.retentionOverrideEnabled = signal(false);
    this.retentionPolicy = signal(defaultRetentionPolicy());
    this.effectivePolicy = computed(() => policyFromStored(this.project()?.dataRetention) ?? defaultRetentionPolicy());
    this.effectiveRetentionIsOverride = computed(() => policyFromStored(this.project()?.dataRetention) != null);
    this.effectiveDocMode = computed(() => this.effectivePolicy().types.documentImages.mode);
    this.effectiveFaceMode = computed(() => this.effectivePolicy().types.faceImages.mode);
    this.effectiveOcrMode = computed(() => this.effectivePolicy().types.ocrExtraction.mode);
    this.effectiveLivenessMode = computed(() => this.effectivePolicy().types.documentLiveness.mode);
    this.effectiveWebhookHoldHours = computed(() => this.effectivePolicy().webhookHoldHours);
    this.effectiveAllowManualDelete = computed(() => this.effectivePolicy().allowManualDelete);
    this.effectiveFaceHeldUntilHold = computed(() => faceImagesHeldUntilHold(this.effectivePolicy()));
    this.effectiveIsCustomized = computed(() => {
      const policy = this.effectivePolicy();
      return this.effectiveDocMode() !== policy.mode || this.effectiveFaceMode() !== policy.mode || this.effectiveOcrMode() !== policy.mode || this.effectiveLivenessMode() !== policy.mode;
    });
    this.flow = computed(() => {
      const flows = this.project()?.projectFlows;
      if (!flows?.length)
        return null;
      return flows.find((f) => f.status === "active") ?? flows[0];
    });
    this.styleId = computed(() => {
      const os = this.flow()?.onboardingSettings;
      const raw = os?.verifyStyle || (typeof os?.style === "string" ? os.style.replace(/^style_/i, "") : "") || "a";
      return String(raw).toLowerCase();
    });
    this.styleOption = computed(() => {
      const id = this.styleId();
      return BUSINESS_VERIFY_STYLES.find((s) => s.id === id) ?? BUSINESS_VERIFY_STYLES[0];
    });
    this.styleLabel = computed(() => {
      const id = this.styleId();
      const translated = this._transloco?.translate(`smartBusiness.styles.${id}_name`);
      if (translated && translated !== `smartBusiness.styles.${id}_name`) {
        return `${id.toUpperCase()} \u2014 ${translated}`;
      }
      const opt = this.styleOption();
      const lang = (this._transloco?.getActiveLang() || "en").toLowerCase();
      const name = lang.startsWith("es") ? opt.nameEs : opt.nameEn;
      return `${id.toUpperCase()} \u2014 ${name}`;
    });
    this.incompleteWizard = computed(() => isIncompleteSmartAccessWizard(this.project(), 6));
    this.sectionTitleKey = computed(() => {
      const s = this.section();
      const mapKeys = {
        api: "smartBusiness.detail.sectionApi",
        intake: "smartBusiness.setup.steps.company_intake",
        docs: "smartBusiness.setup.steps.corporate_docs",
        reps: "smartBusiness.setup.steps.representatives_policy"
      };
      return s ? mapKeys[s] ?? "smartBusiness.detail.overview" : "smartBusiness.detail.overview";
    });
    this.liveVerificationUrl = computed(() => {
      const p = this.project();
      if (!p?._id)
        return "";
      const base = (environment.kycBaseUrl || "https://access.verifik.co").replace(/\/+$/, "");
      return `${base}/verify-business/${p._id}`;
    });
    this.brandPreview = computed(() => {
      const p = this.project();
      const b = p?.branding;
      const opt = this.styleOption();
      return {
        logo: b?.logo || null,
        titleColor: b?.titleColor || opt.ink || "#0e0f0c",
        textColor: b?.textColor || "#475569",
        buttonColor: b?.buttonColor || opt.buttonBg || "#9fe870",
        buttonTextColor: b?.buttonTextColor || opt.buttonText || "#163300",
        backgroundColor: b?.backgroundColor || opt.cardBg || "#ffffff",
        imageBackgroundColor: b?.imageBackgroundColor || "#f1f5f9"
      };
    });
    this.swatchEntries = computed(() => {
      const b = this.brandPreview();
      return [
        {
          key: "titleColor",
          labelKey: "smartBusiness.detail.swatches.titleColor",
          value: b.titleColor
        },
        {
          key: "textColor",
          labelKey: "smartBusiness.detail.swatches.textColor",
          value: b.textColor
        },
        {
          key: "buttonColor",
          labelKey: "smartBusiness.detail.swatches.buttonColor",
          value: b.buttonColor
        },
        {
          key: "buttonTextColor",
          labelKey: "smartBusiness.detail.swatches.buttonTextColor",
          value: b.buttonTextColor
        },
        {
          key: "backgroundColor",
          labelKey: "smartBusiness.detail.swatches.backgroundColor",
          value: b.backgroundColor
        },
        {
          key: "imageBackgroundColor",
          labelKey: "smartBusiness.detail.swatches.imageBackgroundColor",
          value: b.imageBackgroundColor
        }
      ];
    });
    this.basicPreview = computed(() => {
      const p = this.project();
      return {
        name: p?.name || "",
        contactEmail: p?.contactEmail || "",
        defaultLanguage: (p?.defaultLanguage || "en").toUpperCase(),
        allowedCountries: p?.allowedCountries || [],
        privacyUrl: p?.privacyUrl || "",
        termsAndConditionsUrl: p?.termsAndConditionsUrl || "",
        dpo: p?.dataProtection || null
      };
    });
    this.intakePreview = computed(() => {
      const f = this.flow();
      const intake = f?.companyIntake;
      return {
        countryCode: intake?.countryCode || "",
        collectCommercialName: intake?.collectCommercialName !== false,
        collectAddress: intake?.collectAddress !== false,
        collectPhone: intake?.collectPhone !== false,
        phoneGateway: intake?.phoneGateway || "whatsapp",
        collectEmail: intake?.collectEmail !== false,
        emailGateway: intake?.emailGateway || "mailgun",
        allowedEntityTypes: intake?.allowedEntityTypes || ["SAS", "SA", "LTDA", "LLC"]
      };
    });
    this.docsPreview = computed(() => {
      const f = this.flow();
      const docs = f?.corporateDocs;
      return {
        attemptLimit: docs?.attemptLimit ?? 3,
        screening: docs?.screening !== false,
        officialRegistryChecks: docs?.officialRegistryChecks || {
          dian: true,
          rues: true,
          sat: false,
          sanctionsList: true
        },
        requiredDocuments: docs?.requiredDocuments || [],
        checkTitleKeys: this._selectedCheckTitleKeys(f?.business?.criminalHistoryVerificationEndpoints)
      };
    });
    this.repsPreview = computed(() => {
      const f = this.flow();
      const reps = f?.representativesPolicy;
      return {
        minRepresentatives: reps?.minRepresentatives ?? 1,
        maxRepresentatives: reps?.maxRepresentatives ?? 5,
        uboOwnershipThreshold: reps?.uboOwnershipThreshold ?? 25,
        requireLiveness: reps?.requireLiveness !== false,
        requireDocumentScan: reps?.requireDocumentScan !== false,
        notificationChannel: reps?.notificationChannel || "both",
        livenessMinScore: reps?.livenessMinScore ? Math.round(reps.livenessMinScore * 100) : 65,
        compareMinScore: Math.round(calibrateArcFaceCompareThreshold(reps?.compareMinScore, DEFAULT_ARCFACE_COMPARE_MIN_SCORE) * 100)
      };
    });
    this.integrationsPreview = computed(() => {
      const f = this.flow();
      const integ = f?.integrations;
      return {
        redirectUrl: integ?.redirectUrl || "",
        webhook: integ?.webhook || "",
        source: integ?.source || "NONE",
        strategy: integ?.strategy || "none"
      };
    });
    this._route = route || inject(ActivatedRoute, { optional: true });
    this._router = router || inject(Router, { optional: true });
    this._businessService = businessService || inject(SmartBusinessService, { optional: true });
    this._clipboard = clipboard || inject(Clipboard, { optional: true });
    this._snackBar = snackBar || inject(MatSnackBar, { optional: true });
    try {
      this._transloco = transloco ?? inject(TranslocoService, { optional: true });
    } catch {
      this._transloco = null;
    }
    try {
      this._retention = retention ?? inject(DataRetentionService, { optional: true });
    } catch {
      this._retention = null;
    }
  }
  _selectedCheckTitleKeys(endpoints) {
    const catalog = [...Object.values(KYB_COUNTRY_CHECKS).flat(), ...KYB_INTERNATIONAL_CHECKS];
    return (endpoints || []).map((code) => ({
      code,
      titleKey: catalog.find((c) => c.value === code)?.titleKey || ""
    }));
  }
  ngOnInit() {
    this.projectId = this._route.snapshot.paramMap.get("projectId") || "";
    if (!this.projectId) {
      this.returnToList();
      return;
    }
    this._sectionSub = this._route.queryParamMap.pipe(map((q) => q.get("section"))).subscribe((s) => this.section.set(s));
    this._loadProject();
  }
  ngOnDestroy() {
    this._sectionSub?.unsubscribe();
  }
  _loadProject() {
    this.loading.set(true);
    this.errorKey.set(null);
    this._businessService.getProject(this.projectId).subscribe({
      next: (p) => {
        this.project.set(p);
        this.loading.set(false);
        if (!p)
          this.errorKey.set("smartBusiness.detail.projectNotFound");
      },
      error: () => {
        this.loading.set(false);
        this.errorKey.set("smartBusiness.detail.loadError");
      }
    });
  }
  openSetup(step = 0) {
    void this._router.navigate(["/smart-business/projects", this.projectId, "setup", step]);
  }
  continueSetup() {
    const step = resumeStepIndex(this.project(), 6);
    void this._router.navigate(["/smart-business/projects", this.projectId, "setup", step]);
  }
  openRecords() {
    void this._router.navigate(["/smart-business/projects", this.projectId, "records"]);
  }
  returnToList() {
    void this._router.navigate(["/smart-business/projects"]);
  }
  openSection(section) {
    void this._router.navigate([], {
      relativeTo: this._route,
      queryParams: { section },
      queryParamsHandling: "merge"
    });
  }
  clearSection() {
    void this._router.navigate([], {
      relativeTo: this._route,
      queryParams: { section: null },
      queryParamsHandling: "merge"
    });
  }
  copyValue(value, event) {
    event?.stopPropagation();
    if (value) {
      this._clipboard.copy(value);
      const msg = this._transloco?.translate("smartBusiness.detail.linkCopied") || "Copied";
      this._snackBar.open(msg, void 0, { duration: 2500 });
    }
  }
  copyLiveUrl(event) {
    event?.stopPropagation();
    const url = this.liveVerificationUrl();
    if (url) {
      this._clipboard.copy(url);
      const msg = this._transloco?.translate("smartBusiness.detail.linkCopied") || "Copied";
      this._snackBar.open(msg, void 0, { duration: 2500 });
    }
  }
  openLiveVerification(event) {
    event?.stopPropagation();
    const url = this.liveVerificationUrl();
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }
  formatDate(date) {
    if (!date)
      return "";
    try {
      const dt = DateTime.fromISO(date);
      if (!dt.isValid)
        return "";
      const lang = (this._transloco?.getActiveLang() || "en").toLowerCase();
      return dt.setLocale(lang).toFormat("DDD");
    } catch {
      return date;
    }
  }
  /** Opens the override editor from the saved project policy. */
  startEditingRetention() {
    const saved = policyFromStored(this.project()?.dataRetention);
    this.retentionOverrideEnabled.set(saved != null);
    this.retentionPolicy.set(saved ?? defaultRetentionPolicy());
    this.editingRetention.set(true);
  }
  /** Closes the editor without writing. */
  cancelEditingRetention() {
    this.editingRetention.set(false);
  }
  /** Stores the shared form's latest policy. */
  onRetentionPolicyChange(policy) {
    this.retentionPolicy.set(policy);
  }
  /** Label for a retention mode. Empty means the account default. */
  getRetentionModeLabel(mode) {
    const translateFn = this._transloco ? this._transloco.translate.bind(this._transloco) : (key) => key;
    return getRetentionModeLabel(translateFn, mode);
  }
  /**
   * Saves the project override, or clears it.
   * The body includes only enforced types and a 24–72 hour webhook hold.
   */
  saveRetention() {
    const id = this.project()?._id;
    if (!id || this.savingRetention())
      return;
    this.savingRetention.set(true);
    const payload = this.retentionOverrideEnabled() ? buildProjectRetentionOverride(this.retentionPolicy()) : null;
    this._businessService.updateProject(id, { dataRetention: payload }).subscribe({
      next: (res) => {
        this.savingRetention.set(false);
        this.editingRetention.set(false);
        this._retention?.forgetProjectRetention(id);
        this._applySavedProject(id, res?.data);
        const msg = this._transloco?.translate("smartEnrollProjects.detail.retention.savedSuccess") || "Data retention policy saved";
        this._snackBar?.open(msg, void 0, { duration: 3e3 });
      },
      error: () => {
        this.savingRetention.set(false);
        const msg = this._transloco?.translate("smartEnrollProjects.detail.retention.saveError") || "Failed to save data retention policy";
        this._snackBar?.open(msg, void 0, { duration: 4e3 });
      }
    });
  }
  /** Keeps project flows if the update response omits them, then reloads. */
  _applySavedProject(id, data) {
    if (data) {
      const currentFlows = this.project()?.projectFlows;
      this.project.set(__spreadProps(__spreadValues({}, data), {
        projectFlows: data.projectFlows?.length ? data.projectFlows : currentFlows
      }));
    }
    this._businessService.getProject(id).subscribe({
      next: (project) => {
        if (project)
          this.project.set(project);
      },
      error: () => {
      }
    });
  }
  static {
    this.\u0275fac = function BusinessProjectDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BusinessProjectDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(SmartBusinessService), \u0275\u0275directiveInject(Clipboard), \u0275\u0275directiveInject(MatSnackBar), \u0275\u0275directiveInject(TranslocoService), \u0275\u0275directiveInject(DataRetentionService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BusinessProjectDetailComponent, selectors: [["business-project-detail"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-stone-50", "dark:bg-gray-950"], [1, "border-b", "border-stone-200/90", "bg-white/90", "px-5", "py-6", "backdrop-blur-sm", "dark:border-gray-800", "dark:bg-gray-950/90", "md:px-8", "md:py-8"], [1, "mx-auto", "max-w-5xl"], [1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], ["svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-2", "text-stone-400"], ["routerLink", "/smart-business/projects", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], [1, "cursor-default", "text-stone-600", "dark:text-stone-300"], [1, "mt-5", "flex", "flex-wrap", "items-start", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-start", "gap-3"], ["mat-icon-button", "", "type", "button", 1, "shrink-0", "!text-stone-600", "dark:!text-stone-300", 3, "click"], [1, "min-w-0"], [1, "flex", "items-center", "gap-3"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-3xl"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-emerald-500/30", "bg-emerald-50", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-emerald-700", "dark:border-emerald-500/40", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "mt-1", "font-mono", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-wrap", "gap-2"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-8", "md:px-8", "md:py-10"], [1, "mx-auto", "w-full", "max-w-5xl"], [1, "flex", "justify-center", "py-20"], [1, "rounded-2xl", "border", "border-red-200/90", "bg-red-50/90", "p-4", "text-sm", "text-red-800", "dark:border-red-900/50", "dark:bg-red-950/40", "dark:text-red-300"], ["mat-stroked-button", "", "type", "button", 1, "shrink-0", "rounded-xl", 3, "click"], [1, "!h-4", "!w-4", "mr-1"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "shrink-0", "rounded-xl", 3, "click"], ["diameter", "40", "mode", "indeterminate"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "dark:border-gray-700", "dark:bg-gray-900/40", "md:p-8"], [1, "flex", "flex-col", "gap-6"], [1, "text-lg", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-sm", "text-stone-600", "dark:text-stone-400"], [1, "mt-6", "space-y-4"], [1, "flex", "flex-col", "gap-2", "sm:flex-row", "sm:items-center", "sm:justify-between"], [1, "text-sm", "font-medium", "text-stone-700", "dark:text-stone-300"], [1, "flex", "min-w-0", "items-center", "gap-2", "rounded-xl", "bg-stone-100", "px-3", "py-2", "dark:bg-gray-800"], [1, "min-w-0", "flex-1", "break-all", "text-xs", "text-stone-800", "dark:text-stone-200"], ["mat-icon-button", "", "type", "button", 3, "click"], [1, "icon-size-5"], [1, "mt-6", "text-sm", "text-stone-600", "dark:text-stone-400"], ["href", "https://docs.verifik.co", "target", "_blank", "rel", "noopener noreferrer", 1, "font-semibold", "text-emerald-600", "hover:underline", "dark:text-emerald-400"], [1, "mt-8", "flex", "flex-wrap", "gap-2"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "rounded-xl", 3, "click"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", 3, "click"], [1, "text-sm", "text-stone-600", "dark:text-stone-400"], [1, "mt-6", "flex", "flex-wrap", "gap-2"], [1, "overflow-hidden", "rounded-3xl", "border", "border-stone-200/90", "dark:border-gray-700", "dark:!bg-gradient-to-b", "dark:!from-[#11122a]", "dark:!to-[#161828]"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-6", "p-6", "md:p-8"], [1, "flex", "items-start", "gap-4"], [1, "flex", "h-16", "w-16", "items-center", "justify-center", "overflow-hidden", "rounded-2xl", "border", "border-black/5", "dark:border-white/10", "dark:!bg-white/5"], ["alt", "", 1, "h-full", "w-full", "object-contain", 3, "src"], ["svgIcon", "heroicons_outline:building-office-2", 1, "!h-7", "!w-7", "dark:!text-stone-300", 3, "color"], [1, "text-2xl", "font-semibold", "leading-tight", "dark:!text-white"], [1, "mt-1", "text-sm", "dark:!text-stone-400"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2"], [1, "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", 3, "ngClass"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", "shadow-sm", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "flex", "items-center", "gap-1"], [1, "h-6", "w-6", "rounded-full", "border", "border-black/10", "dark:border-white/20", 3, "background-color"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900/40"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mt-4", "flex", "items-center", "justify-between", "gap-3", "rounded-xl", "bg-stone-50", "p-3", "dark:bg-gray-800/50"], [1, "truncate", "font-mono", "text-xs", "text-stone-800", "select-all", "dark:text-stone-200"], [1, "flex", "shrink-0", "items-center", "gap-1"], ["mat-button", "", 1, "!text-xs", "!text-emerald-600", "dark:!text-emerald-400", "font-semibold", 3, "click"], [1, "icon-size-4", "mr-1"], ["mat-icon-button", "", 3, "click"], [1, "icon-size-4"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "mb-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-xs", "text-stone-500", "dark:text-stone-400"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full", 3, "click"], [1, "grid", "grid-cols-1", "gap-3", "md:grid-cols-2"], [1, "flex", "flex-col", "gap-1", "rounded-xl", "bg-stone-50", "px-3", "py-2", "dark:border", "dark:border-gray-800", "dark:bg-gray-800/50"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "text-sm", "font-medium", "text-stone-800", "dark:text-stone-100"], ["target", "_blank", "rel", "noopener noreferrer", 1, "truncate", "text-sm", "text-emerald-600", "hover:underline", "dark:text-emerald-400", 3, "href"], [1, "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "mt-1", "flex", "flex-wrap", "gap-1"], [1, "rounded", "bg-stone-200", "px-2", "py-0.5", "text-xs", "font-semibold", "text-stone-800", "dark:bg-gray-700", "dark:text-stone-200"], [1, "mt-1", "flex", "flex-wrap", "gap-1", "text-xs"], [1, "rounded", "bg-blue-100", "px-2", "py-0.5", "text-blue-800", "dark:bg-blue-950/50", "dark:text-blue-300"], [1, "mt-3", "flex", "flex-col", "gap-1", "rounded-xl", "bg-stone-50", "px-3", "py-2", "dark:border", "dark:border-gray-800", "dark:bg-gray-800/50"], [1, "mt-2", "flex", "flex-wrap", "gap-2"], [1, "flex", "items-center", "gap-2", "rounded-lg", "border", "border-stone-200", "bg-white", "px-3", "py-1.5", "dark:border-gray-700", "dark:bg-gray-900"], [1, "grid", "grid-cols-1", "gap-3", "md:grid-cols-2", "lg:grid-cols-3"], [1, "truncate", "text-sm", "font-medium", "text-stone-800", "dark:text-stone-100"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "rounded-xl", "bg-stone-50", "p-4", "dark:border", "dark:border-gray-800", "dark:bg-gray-800/50"], [1, "text-sm", "font-bold", "text-stone-900", "dark:text-white"], [1, "flex", "items-center", "gap-1.5"], [1, "h-7", "w-7", "rounded-full", "border", "border-black/10", "dark:border-white/20", 3, "background-color"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "bg-stone-100", "px-3", "py-2", "dark:bg-gray-800"], [1, "text-xs", "font-semibold", "text-stone-500", "dark:text-stone-400"], [1, "truncate", "text-xs", "text-stone-800", "dark:text-stone-200"], [1, "mb-5", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "flex", "items-start", "gap-3"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-sky-100", "text-sky-700", "dark:bg-sky-950/60", "dark:text-sky-300"], ["svgIcon", "heroicons_outline:shield-check", 1, "icon-size-5"], [1, "flex", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-sky-50", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-sky-700", "dark:bg-sky-950/60", "dark:text-sky-300", "border", "border-sky-200/60", "dark:border-sky-800/60"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full"], [1, "space-y-6"], ["svgIcon", "heroicons_outline:building-office-2", 1, "!h-7", "!w-7", "dark:!text-stone-300"], [1, "h-6", "w-6", "rounded-full", "border", "border-black/10", "dark:border-white/20"], [1, "rounded", "bg-emerald-100", "px-2", "py-0.5", "text-emerald-800", "dark:bg-emerald-950/50", "dark:text-emerald-300"], ["svgIcon", "heroicons_outline:document-check", 1, "icon-size-4", "text-emerald-600", "dark:text-emerald-400"], [1, "text-xs", "font-medium", "text-stone-800", "dark:text-stone-200"], [1, "rounded", "bg-emerald-100", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", "text-emerald-800", "dark:bg-emerald-950/60", "dark:text-emerald-300"], [1, "rounded", "bg-blue-100", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", "text-blue-800", "dark:bg-blue-950/60", "dark:text-blue-300"], [1, "h-7", "w-7", "rounded-full", "border", "border-black/10", "dark:border-white/20"], [1, "!h-4", "!w-4"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "p-4", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", 3, "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", 3, "svgIcon"], [1, "text-xs", "text-stone-600", "dark:text-stone-300", "font-medium"], [1, "text-xs", "font-semibold", "px-2.5", "py-1", "rounded-lg", "bg-white", "dark:bg-gray-800", "border", "border-stone-200", "dark:border-gray-700", "text-stone-700", "dark:text-stone-300"], [1, "rounded-2xl", "border", "border-gray-200", "bg-white", "p-6", "dark:border-gray-800", "dark:bg-gray-800/60", "shadow-sm"], [1, "mb-5", "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "flex", "items-center", "gap-2.5"], ["svgIcon", "heroicons_outline:adjustments-horizontal", 1, "text-primary-500"], [1, "text-base", "font-semibold", "text-gray-900", "dark:text-white"], ["class", "inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/60", 4, "ngIf"], ["class", "inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60", 4, "ngIf"], [1, "text-xs", "text-gray-500", "dark:text-gray-400", "mt-1"], [1, "divide-y", "divide-gray-100", "dark:divide-gray-700"], [1, "cursor-pointer", "py-4", "flex", "items-center", "justify-between", "gap-4", "group", 3, "click"], [1, "flex", "items-start", "gap-3", "min-w-0"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-gray-100", "text-gray-600", "dark:bg-gray-700/60", "dark:text-gray-300", "mt-0.5"], ["svgIcon", "heroicons_outline:identification", 1, "icon-size-5"], [1, "text-sm", "font-medium", "text-gray-900", "dark:text-white", "group-hover:text-primary-600", "dark:group-hover:text-primary-400", "transition-colors"], [1, "text-xs", "text-gray-500", "dark:text-gray-400", "mt-0.5"], [1, "flex", "items-center", "gap-3", "shrink-0"], [1, "flex", "h-10", "w-52", "items-center", "justify-between", "rounded-lg", "border", "border-gray-200", "bg-white", "px-3.5", "text-sm", "font-medium", "text-gray-800", "shadow-sm", "transition-all", "group-hover:border-primary-400", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-gray-200"], ["svgIcon", "heroicons_outline:chevron-down", 1, "icon-size-4", "text-gray-400", "group-hover:text-primary-500", "transition-colors"], ["svgIcon", "heroicons_outline:user-circle", 1, "icon-size-5"], [1, "mt-1", "text-xs", "text-sky-800", "dark:text-sky-200"], ["svgIcon", "heroicons_outline:document-text", 1, "icon-size-5"], [1, "rounded-2xl", "border", "border-gray-200", "bg-white", "p-6", "dark:border-gray-800", "dark:bg-gray-800/60", "shadow-sm", "space-y-6"], [1, "flex", "items-start", "justify-between", "gap-4"], ["svgIcon", "heroicons_outline:clock", 1, "icon-size-5"], [1, "text-sm", "font-medium", "text-gray-900", "dark:text-white"], [1, "flex", "items-center", "gap-2", "shrink-0"], [1, "flex", "h-10", "w-28", "items-center", "justify-center", "rounded-lg", "border", "border-gray-200", "bg-white", "px-3", "text-sm", "font-semibold", "text-gray-800", "shadow-sm", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-gray-200"], [1, "flex", "items-start", "justify-between", "gap-4", "border-t", "border-gray-100", "pt-4", "dark:border-gray-700"], [1, "mt-0.5", "text-xs", "text-gray-500", "dark:text-gray-400"], [1, "shrink-0", "text-sm", "font-medium", "text-gray-800", "dark:text-gray-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-amber-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-amber-700", "dark:bg-amber-950/60", "dark:text-amber-300", "border", "border-amber-200/60", "dark:border-amber-800/60"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-emerald-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-emerald-700", "dark:bg-emerald-950/60", "dark:text-emerald-300", "border", "border-emerald-200/60", "dark:border-emerald-800/60"], [1, "rounded-2xl", "border", "border-stone-200", "bg-stone-50/50", "p-5", "dark:border-gray-800", "dark:bg-gray-800/40"], [1, "flex", "items-center", "justify-between", "gap-4"], [1, "text-xs", "text-stone-500", "dark:text-stone-400", "mt-1"], ["color", "primary", 3, "change", "checked"], [1, "mt-4", "rounded-xl", "border", "border-blue-200/60", "bg-blue-50/70", "p-3.5", "text-xs", "text-blue-900", "dark:border-blue-900/50", "dark:bg-blue-950/30", "dark:text-blue-200", "flex", "items-start", "gap-2.5"], [3, "policy"], [1, "flex", "items-center", "justify-end", "gap-3", "pt-2"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "px-5", 3, "click", "disabled"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "rounded-xl", "px-7", 3, "click", "disabled"], ["diameter", "18", "class", "mr-2", 4, "ngIf"], ["svgIcon", "heroicons_outline:information-circle", 1, "icon-size-4", "text-blue-600", "dark:text-blue-400", "mt-0.5", "shrink-0"], [1, "leading-relaxed"], [3, "policyChange", "policy"], ["diameter", "18", 1, "mr-2"]], template: function BusinessProjectDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, BusinessProjectDetailComponent_ng_container_0_Template, 31, 8, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgIf,
      FormsModule,
      RouterModule,
      RouterLink,
      ClipboardModule,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatFormFieldModule,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSlideToggleModule,
      MatSlideToggle,
      MatSnackBarModule,
      MatTooltipModule,
      TranslocoModule,
      TranslocoDirective,
      TranslocoPipe,
      RetentionPolicyFormComponent
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n/*# sourceMappingURL=business-project-detail.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessProjectDetailComponent, [{
    type: Component,
    args: [{ selector: "business-project-detail", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterModule,
      ClipboardModule,
      MatButtonModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatSlideToggleModule,
      MatSnackBarModule,
      MatTooltipModule,
      TranslocoModule,
      RetentionPolicyFormComponent
    ], template: `<ng-container *transloco="let t">
    <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-stone-50 dark:bg-gray-950">
        <!-- Header -->
        <header
            class="border-b border-stone-200/90 bg-white/90 px-5 py-6 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/90 md:px-8 md:py-8"
        >
            <div class="mx-auto max-w-5xl">
                <!-- Breadcrumbs -->
                <div class="flex flex-wrap items-center text-xs font-medium leading-none text-stone-500 dark:text-stone-400">
                    <a routerLink="/chat" class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300">
                        Verifik
                    </a>
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <a
                        routerLink="/smart-business/projects"
                        class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"
                    >
                        {{ t('smartBusiness.list.title') }}
                    </a>
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <span class="cursor-default text-stone-600 dark:text-stone-300">{{ t(sectionTitleKey()) }}</span>
                </div>

                <!-- Title row -->
                <div class="mt-5 flex flex-wrap items-start justify-between gap-4">
                    <div class="flex min-w-0 items-start gap-3">
                        <button
                            mat-icon-button
                            type="button"
                            (click)="section() ? clearSection() : returnToList()"
                            class="shrink-0 !text-stone-600 dark:!text-stone-300"
                            [attr.aria-label]="section() ? t('smartBusiness.detail.backToOverview') : t('smartBusiness.detail.backToList')"
                        >
                            <mat-icon>arrow_back</mat-icon>
                        </button>
                        <div class="min-w-0">
                            <div class="flex items-center gap-3">
                                <h1 class="text-2xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-3xl">
                                    {{ project()?.name || projectId }}
                                </h1>
                                <span class="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300">
                                    KYB \xB7 {{ styleLabel() }}
                                </span>
                            </div>
                            @if (project()?._id) {
                                <p class="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400">{{ project()!._id }}</p>
                            }
                        </div>
                    </div>

                    @if (project() && !loading() && !section()) {
                        <div class="flex flex-wrap gap-2">
                            <button mat-stroked-button type="button" class="shrink-0 rounded-xl" (click)="openRecords()">
                                <mat-icon class="!h-4 !w-4 mr-1">folder_open</mat-icon>
                                {{ t('smartBusiness.common.viewRecords') }}
                            </button>
                            <button
                                mat-flat-button
                                color="primary"
                                type="button"
                                class="shrink-0 rounded-xl"
                                (click)="incompleteWizard() ? continueSetup() : openSetup(0)"
                            >
                                <mat-icon class="!h-4 !w-4 mr-1">tune</mat-icon>
                                {{ t(incompleteWizard() ? 'smartBusiness.common.continueSetup' : 'smartBusiness.common.editWizard') }}
                            </button>
                        </div>
                    }
                </div>
            </div>
        </header>

        <!-- Main content -->
        <main class="flex flex-auto flex-col px-5 py-8 md:px-8 md:py-10">
            <div class="mx-auto w-full max-w-5xl">
                @if (loading()) {
                    <div class="flex justify-center py-20">
                        <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
                    </div>
                } @else if (errorKey()) {
                    <div
                        class="rounded-2xl border border-red-200/90 bg-red-50/90 p-4 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
                    >
                        {{ errorKey()! | transloco }}
                    </div>
                } @else if (project()) {
                    @if (section() === 'api') {
                        <!-- Dedicated API Integration view -->
                        <div class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40 md:p-8">
                            <h2 class="text-lg font-semibold text-stone-900 dark:text-white">
                                {{ t('smartBusiness.detail.sectionApi') }}
                            </h2>
                            <p class="mt-1 text-sm text-stone-600 dark:text-stone-400">
                                {{ t('smartBusiness.detail.apiIntro') }}
                            </p>

                            <div class="mt-6 space-y-4">
                                <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                    <span class="text-sm font-medium text-stone-700 dark:text-stone-300">
                                        {{ t('smartBusiness.detail.projectId') }}
                                    </span>
                                    <div class="flex min-w-0 items-center gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                        <code class="min-w-0 flex-1 break-all text-xs text-stone-800 dark:text-stone-200">{{ project()!._id }}</code>
                                        <button
                                            mat-icon-button
                                            type="button"
                                            (click)="copyValue(project()!._id, $event)"
                                            [attr.aria-label]="t('smartBusiness.detail.copy')"
                                        >
                                            <mat-icon class="icon-size-5">content_copy</mat-icon>
                                        </button>
                                    </div>
                                </div>

                                @if (flow(); as f) {
                                    @if (f._id) {
                                        <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                            <span class="text-sm font-medium text-stone-700 dark:text-stone-300">
                                                {{ t('smartBusiness.detail.projectFlowId') }}
                                            </span>
                                            <div class="flex min-w-0 items-center gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                                <code class="min-w-0 flex-1 break-all text-xs text-stone-800 dark:text-stone-200">{{ f._id }}</code>
                                                <button
                                                    mat-icon-button
                                                    type="button"
                                                    (click)="copyValue(f._id, $event)"
                                                    [attr.aria-label]="t('smartBusiness.detail.copy')"
                                                >
                                                    <mat-icon class="icon-size-5">content_copy</mat-icon>
                                                </button>
                                            </div>
                                        </div>
                                    }
                                }

                                <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                    <span class="text-sm font-medium text-stone-700 dark:text-stone-300">
                                        {{ t('smartBusiness.detail.liveVerificationUrl') }}
                                    </span>
                                    <div class="flex min-w-0 items-center gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                        <code class="min-w-0 flex-1 break-all text-xs text-stone-800 dark:text-stone-200">{{ liveVerificationUrl() }}</code>
                                        <button
                                            mat-icon-button
                                            type="button"
                                            (click)="copyLiveUrl($event)"
                                            [attr.aria-label]="t('smartBusiness.detail.copy')"
                                        >
                                            <mat-icon class="icon-size-5">content_copy</mat-icon>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <p class="mt-6 text-sm text-stone-600 dark:text-stone-400">
                                {{ t('smartBusiness.detail.documentation') }}
                                <a
                                    href="https://docs.verifik.co"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                                >
                                    {{ t('smartBusiness.detail.viewDocs') }}
                                </a>
                            </p>

                            <div class="mt-8 flex flex-wrap gap-2">
                                <button mat-flat-button color="primary" type="button" class="rounded-xl" (click)="clearSection()">
                                    {{ t('smartBusiness.detail.backToOverview') }}
                                </button>
                                <button mat-stroked-button type="button" class="rounded-xl" (click)="openRecords()">
                                    {{ t('smartBusiness.common.viewRecords') }}
                                </button>
                            </div>
                        </div>
                    } @else if (section()) {
                        <div class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40 md:p-8">
                            <p class="text-sm text-stone-600 dark:text-stone-400">{{ t('smartBusiness.detail.sectionHint') }}</p>
                            <div class="mt-6 flex flex-wrap gap-2">
                                <button mat-flat-button color="primary" type="button" class="rounded-xl" (click)="clearSection()">
                                    {{ t('smartBusiness.detail.backToOverview') }}
                                </button>
                                <button mat-stroked-button type="button" class="rounded-xl" (click)="openRecords()">
                                    {{ t('smartBusiness.common.viewRecords') }}
                                </button>
                            </div>
                        </div>
                    } @else {
                        @let brand = brandPreview();
                        @let basic = basicPreview();
                        @let intake = intakePreview();
                        @let docs = docsPreview();
                        @let reps = repsPreview();
                        @let integ = integrationsPreview();

                        <div class="flex flex-col gap-6">
                            <!-- 1. Brand-themed hero card -->
                            <section
                                class="overflow-hidden rounded-3xl border border-stone-200/90 dark:border-gray-700 dark:!bg-gradient-to-b dark:!from-[#11122a] dark:!to-[#161828]"
                                [style.background-color]="brand.backgroundColor"
                            >
                                <div class="flex flex-wrap items-start justify-between gap-6 p-6 md:p-8">
                                    <div class="flex items-start gap-4">
                                        <div
                                            class="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-black/5 dark:border-white/10 dark:!bg-white/5"
                                            [style.background-color]="brand.imageBackgroundColor"
                                        >
                                            @if (brand.logo) {
                                                <img [src]="brand.logo" alt="" class="h-full w-full object-contain" />
                                            } @else {
                                                <mat-icon class="!h-7 !w-7 dark:!text-stone-300" [style.color]="brand.titleColor" svgIcon="heroicons_outline:building-office-2"></mat-icon>
                                            }
                                        </div>
                                        <div class="min-w-0">
                                            <p class="text-2xl font-semibold leading-tight dark:!text-white" [style.color]="brand.titleColor">
                                                {{ project()!.name || t('smartBusiness.detail.untitledProject') }}
                                            </p>
                                            <p class="mt-1 text-sm dark:!text-stone-400" [style.color]="brand.textColor">
                                                {{ t('smartBusiness.list.badge') }}
                                                @if (project()!.updatedAt) {
                                                    \xB7 {{ t('smartBusiness.common.updated') }} {{ formatDate(project()!.updatedAt) }}
                                                }
                                            </p>
                                            <div class="mt-3 flex flex-wrap items-center gap-2">
                                                <span
                                                    class="rounded-full px-3 py-1 text-xs font-semibold"
                                                    [ngClass]="
                                                        project()!.status === 'active'
                                                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                                            : 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                                                    "
                                                >
                                                    {{ project()!.status === 'active' ? t('smartBusiness.common.active') : t('smartBusiness.common.draft') }}
                                                </span>
                                                <button
                                                    type="button"
                                                    class="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold shadow-sm"
                                                    [style.background-color]="brand.buttonColor"
                                                    [style.color]="brand.buttonTextColor"
                                                    (click)="openSetup(5)"
                                                >
                                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">palette</mat-icon>
                                                    {{ t('smartBusiness.detail.editBrand') }}
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="flex items-center gap-1">
                                        @for (sw of swatchEntries(); track sw.key) {
                                            <span
                                                class="h-6 w-6 rounded-full border border-black/10 dark:border-white/20"
                                                [style.background-color]="sw.value"
                                                [attr.title]="t(sw.labelKey) + ' \xB7 ' + sw.value"
                                            ></span>
                                        }
                                    </div>
                                </div>
                            </section>

                            <!-- 2. Public Live Verification Link Card -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs dark:border-gray-800 dark:bg-gray-900/40">
                                <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                                    {{ t('smartBusiness.detail.onboardingLinkTitle') }}
                                </h3>
                                <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                    {{ t('smartBusiness.detail.onboardingLinkSubtitle') }}
                                </p>

                                <div class="mt-4 flex items-center justify-between gap-3 rounded-xl bg-stone-50 p-3 dark:bg-gray-800/50">
                                    <span class="truncate font-mono text-xs text-stone-800 select-all dark:text-stone-200">
                                        {{ liveVerificationUrl() }}
                                    </span>
                                    <div class="flex shrink-0 items-center gap-1">
                                        <button
                                            mat-button
                                            (click)="copyLiveUrl()"
                                            class="!text-xs !text-emerald-600 dark:!text-emerald-400 font-semibold"
                                        >
                                            <mat-icon class="icon-size-4 mr-1">content_copy</mat-icon>
                                            {{ t('smartBusiness.detail.copyLink') }}
                                        </button>
                                        <button
                                            mat-icon-button
                                            (click)="openLiveVerification()"
                                            [attr.aria-label]="t('smartBusiness.list.openLiveVerification')"
                                        >
                                            <mat-icon class="icon-size-4">open_in_new</mat-icon>
                                        </button>
                                    </div>
                                </div>
                            </section>

                            <!-- 3. Step 0: Basic Setup Preview Card -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartBusiness.setup.steps.basic_setup') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.steps.basic_setup_desc') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(0)">
                                        <mat-icon class="!h-4 !w-4 mr-1">edit</mat-icon>
                                        {{ t('smartBusiness.detail.editSection') }}
                                    </button>
                                </header>

                                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.dossier.legalName') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ basic.name || t('smartBusiness.detail.noValue') }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.basic.contactEmail') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ basic.contactEmail || t('smartBusiness.detail.noValue') }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.common.language') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ basic.defaultLanguage }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.basic.allowedCountries') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ basic.allowedCountries.length ? basic.allowedCountries.join(', ') : t('smartBusiness.detail.noValue') }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.basic.privacyUrl') }}
                                        </span>
                                        @if (basic.privacyUrl) {
                                            <a [href]="basic.privacyUrl" target="_blank" rel="noopener noreferrer" class="truncate text-sm text-emerald-600 hover:underline dark:text-emerald-400">
                                                {{ basic.privacyUrl }}
                                            </a>
                                        } @else {
                                            <span class="text-sm text-stone-500 dark:text-stone-400">{{ t('smartBusiness.detail.noValue') }}</span>
                                        }
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.basic.termsUrl') }}
                                        </span>
                                        @if (basic.termsAndConditionsUrl) {
                                            <a [href]="basic.termsAndConditionsUrl" target="_blank" rel="noopener noreferrer" class="truncate text-sm text-emerald-600 hover:underline dark:text-emerald-400">
                                                {{ basic.termsAndConditionsUrl }}
                                            </a>
                                        } @else {
                                            <span class="text-sm text-stone-500 dark:text-stone-400">{{ t('smartBusiness.detail.noValue') }}</span>
                                        }
                                    </div>
                                </div>
                            </section>

                            <!-- 4. Step 1: Company Intake Preview Card -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartBusiness.setup.steps.company_intake') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.steps.company_intake_desc') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(1)">
                                        <mat-icon class="!h-4 !w-4 mr-1">edit</mat-icon>
                                        {{ t('smartBusiness.detail.editSection') }}
                                    </button>
                                </header>

                                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.intake.entityTypesTitle') }}
                                        </span>
                                        <div class="mt-1 flex flex-wrap gap-1">
                                            @for (type of intake.allowedEntityTypes; track type) {
                                                <span class="rounded bg-stone-200 px-2 py-0.5 text-xs font-semibold text-stone-800 dark:bg-gray-700 dark:text-stone-200">
                                                    {{ type }}
                                                </span>
                                            }
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.intake.commercialNameTitle') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ intake.collectCommercialName ? t('smartBusiness.common.required') : t('smartBusiness.common.optional') }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.intake.phoneTitle') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ t('smartBusiness.detail.gateway') }}: {{ intake.phoneGateway.toUpperCase() }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.intake.emailTitle') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ t('smartBusiness.detail.gateway') }}: {{ intake.emailGateway.toUpperCase() }}
                                        </span>
                                    </div>
                                </div>
                            </section>

                            <!-- 5. Step 2: Corporate Documents & Registries Preview Card -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartBusiness.setup.steps.corporate_docs') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.steps.corporate_docs_desc') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(2)">
                                        <mat-icon class="!h-4 !w-4 mr-1">edit</mat-icon>
                                        {{ t('smartBusiness.detail.editSection') }}
                                    </button>
                                </header>

                                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.docs.officialChecksTitle') }}
                                        </span>
                                        <div class="mt-1 flex flex-wrap gap-1 text-xs">
                                            @for (chk of docs.checkTitleKeys; track chk.code) {
                                                <span class="rounded bg-blue-100 px-2 py-0.5 text-blue-800 dark:bg-blue-950/50 dark:text-blue-300">
                                                    {{ chk.titleKey ? t(chk.titleKey) : chk.code }}
                                                </span>
                                            } @empty {
                                            @if (docs.officialRegistryChecks.dian) {
                                                <span class="rounded bg-emerald-100 px-2 py-0.5 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                                                    {{ t('smartBusiness.setup.docs.colombiaTaxTitle') }}
                                                </span>
                                            }
                                            @if (docs.officialRegistryChecks.rues) {
                                                <span class="rounded bg-emerald-100 px-2 py-0.5 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                                                    {{ t('smartBusiness.setup.docs.colombiaMercantileTitle') }}
                                                </span>
                                            }
                                            @if (docs.officialRegistryChecks.sat) {
                                                <span class="rounded bg-emerald-100 px-2 py-0.5 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                                                    {{ t('smartBusiness.setup.docs.mexicoTaxTitle') }}
                                                </span>
                                            }
                                            @if (docs.officialRegistryChecks.sanctionsList) {
                                                <span class="rounded bg-emerald-100 px-2 py-0.5 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                                                    {{ t('smartBusiness.setup.docs.sanctionsTitle') }}
                                                </span>
                                            }
                                            }
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.docs.attemptLimitLabel') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ t('smartBusiness.detail.attempts', { count: docs.attemptLimit }) }}
                                        </span>
                                    </div>
                                </div>

                                <div class="mt-3 flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                    <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                        {{ t('smartBusiness.setup.docs.requiredDocsTitle') }}
                                    </span>
                                    <div class="mt-2 flex flex-wrap gap-2">
                                        @for (doc of docs.requiredDocuments; track doc.category) {
                                            <div class="flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-1.5 dark:border-gray-700 dark:bg-gray-900">
                                                <mat-icon class="icon-size-4 text-emerald-600 dark:text-emerald-400" svgIcon="heroicons_outline:document-check"></mat-icon>
                                                <span class="text-xs font-medium text-stone-800 dark:text-stone-200">{{ doc.label }}</span>
                                                @if (doc.required) {
                                                    <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">{{ t('smartBusiness.common.required') }}</span>
                                                }
                                                @if (doc.ocrValidation) {
                                                    <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">{{ t('smartBusiness.setup.docs.smartOcrActive') }}</span>
                                                }
                                            </div>
                                        }
                                    </div>
                                </div>
                            </section>

                            <!-- 6. Step 3: Legal Representatives & UBO Policy Preview Card -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartBusiness.setup.steps.representatives_policy') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.steps.representatives_policy_desc') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(3)">
                                        <mat-icon class="!h-4 !w-4 mr-1">edit</mat-icon>
                                        {{ t('smartBusiness.detail.editSection') }}
                                    </button>
                                </header>

                                <div class="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.reps.limitsTitle') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ t('smartBusiness.detail.representativesSummary', { min: reps.minRepresentatives, max: reps.maxRepresentatives }) }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.reps.uboThresholdLabel') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ t('smartBusiness.detail.uboOwnership', { threshold: reps.uboOwnershipThreshold }) }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.reps.notificationChannelTitle') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ reps.notificationChannel.toUpperCase() }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.reps.livenessTitle') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ reps.requireLiveness ? t('smartBusiness.common.required') : t('smartBusiness.common.optional') }} ({{ t('smartBusiness.detail.minScore', { score: reps.livenessMinScore }) }})
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.reps.docScanTitle') }}
                                        </span>
                                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ reps.requireDocumentScan ? t('smartBusiness.common.required') : t('smartBusiness.common.optional') }} ({{ t('smartBusiness.detail.matchScore', { score: reps.compareMinScore }) }})
                                        </span>
                                    </div>
                                </div>
                            </section>

                            <!-- 7. Step 4: Integrations Preview Card -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartBusiness.setup.steps.integrations') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.steps.integrations_desc') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(4)">
                                        <mat-icon class="!h-4 !w-4 mr-1">edit</mat-icon>
                                        {{ t('smartBusiness.detail.editSection') }}
                                    </button>
                                </header>

                                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.integrations.redirectUrlLabel') }}
                                        </span>
                                        <span class="truncate text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ integ.redirectUrl || t('smartBusiness.detail.noValue') }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.integrations.webhookLabel') }}
                                        </span>
                                        <span class="truncate text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ integ.webhook || t('smartBusiness.detail.noValue') }}
                                        </span>
                                    </div>
                                </div>
                            </section>

                            <!-- 8. Step 5: Visual Style & UI Theme Card -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartBusiness.setup.steps.user_interface') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.setup.steps.user_interface_desc') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(5)">
                                        <mat-icon class="!h-4 !w-4 mr-1">edit</mat-icon>
                                        {{ t('smartBusiness.detail.editSection') }}
                                    </button>
                                </header>

                                <div class="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-stone-50 p-4 dark:border dark:border-gray-800 dark:bg-gray-800/50">
                                    <div>
                                        <h3 class="text-sm font-bold text-stone-900 dark:text-white">{{ styleLabel() }}</h3>
                                        <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.detail.typography') }}: {{ styleOption().fontFamily }} \xB7 {{ t('smartBusiness.detail.radius') }}: {{ styleOption().buttonRadius }}
                                        </p>
                                    </div>

                                    <div class="flex items-center gap-1.5">
                                        @for (sw of swatchEntries(); track sw.key) {
                                            <span
                                                class="h-7 w-7 rounded-full border border-black/10 dark:border-white/20"
                                                [style.background-color]="sw.value"
                                                [attr.title]="t(sw.labelKey) + ' \xB7 ' + sw.value"
                                            ></span>
                                        }
                                    </div>
                                </div>
                            </section>

                            <!-- 9. API Integration Card (Quick Link) -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartBusiness.detail.sectionApi') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartBusiness.detail.apiIntro') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSection('api')">
                                        <mat-icon class="!h-4 !w-4 mr-1">code</mat-icon>
                                        {{ t('smartBusiness.detail.viewDocs') }}
                                    </button>
                                </header>

                                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                                    <div class="flex items-center justify-between gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                        <span class="text-xs font-semibold text-stone-500 dark:text-stone-400">{{ t('smartBusiness.detail.projectId') }}:</span>
                                        <code class="truncate text-xs text-stone-800 dark:text-stone-200">{{ project()!._id }}</code>
                                        <button mat-icon-button (click)="copyValue(project()!._id, $event)">
                                            <mat-icon class="icon-size-4">content_copy</mat-icon>
                                        </button>
                                    </div>
                                    @if (flow(); as f) {
                                        @if (f._id) {
                                            <div class="flex items-center justify-between gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                                <span class="text-xs font-semibold text-stone-500 dark:text-stone-400">{{ t('smartBusiness.detail.projectFlowId') }}:</span>
                                                <code class="truncate text-xs text-stone-800 dark:text-stone-200">{{ f._id }}</code>
                                                <button mat-icon-button (click)="copyValue(f._id, $event)">
                                                    <mat-icon class="icon-size-4">content_copy</mat-icon>
                                                </button>
                                            </div>
                                        }
                                    }
                                </div>
                            </section>

                            <!-- 10. Data retention & privacy -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <header class="mb-5 flex flex-wrap items-start justify-between gap-3">
                                    <div class="flex items-start gap-3">
                                        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                                            <mat-icon class="icon-size-5" svgIcon="heroicons_outline:shield-check"></mat-icon>
                                        </div>
                                        <div>
                                            <div class="flex items-center gap-2">
                                                <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                                    {{ t('smartEnrollProjects.detail.retention.title') }}
                                                </h2>
                                                <span class="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/60">
                                                    {{ t('smartEnrollProjects.detail.retention.applyToAllBadge') }}
                                                </span>
                                            </div>
                                            <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                                {{ t('smartEnrollProjects.detail.retention.subtitle') }}
                                            </p>
                                        </div>
                                    </div>
                                    @if (!editingRetention()) {
                                        <button mat-stroked-button type="button" class="rounded-full" (click)="startEditingRetention()">
                                            <mat-icon class="!h-4 !w-4">tune</mat-icon>
                                            {{ t('smartEnrollProjects.detail.retention.editSection') }}
                                        </button>
                                    }
                                </header>

                                <!-- Read-only Summary -->
                                @if (!editingRetention()) {
                                    <div class="space-y-6">
                                        <!-- Mode status banner -->
                                        <div
                                            class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
                                            [ngClass]="{
                                                'border-sky-200 bg-sky-50/50 dark:border-sky-900/40 dark:bg-sky-950/20': effectiveRetentionIsOverride(),
                                                'border-stone-200/80 bg-stone-50/80 dark:border-gray-800 dark:bg-gray-800/40': !effectiveRetentionIsOverride()
                                            }"
                                        >
                                            <div class="flex items-center gap-3">
                                                <span
                                                    class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                                                    [ngClass]="{
                                                        'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border border-sky-300/60': effectiveRetentionIsOverride(),
                                                        'bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300': !effectiveRetentionIsOverride()
                                                    }"
                                                >
                                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" [svgIcon]="effectiveRetentionIsOverride() ? 'heroicons_outline:shield-check' : 'heroicons_outline:server-stack'"></mat-icon>
                                                    {{
                                                        effectiveRetentionIsOverride()
                                                            ? t('smartEnrollProjects.detail.retention.projectOverride')
                                                            : t('smartEnrollProjects.detail.retention.accountDefault')
                                                    }}
                                                </span>
                                                <span class="text-xs text-stone-600 dark:text-stone-300 font-medium">
                                                    {{
                                                        effectiveRetentionIsOverride()
                                                            ? t('smartEnrollProjects.detail.retention.projectOverrideDesc')
                                                            : t('smartEnrollProjects.detail.retention.accountDefaultDesc')
                                                    }}
                                                </span>
                                            </div>
                                            @if (effectiveRetentionIsOverride() && project()?.dataRetention?.mode) {
                                                <span class="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-gray-800 border border-stone-200 dark:border-gray-700 text-stone-700 dark:text-stone-300">
                                                    {{ t('smartEnrollProjects.detail.retention.globalModeTitle') }}: {{ getRetentionModeLabel(project()?.dataRetention?.mode) }}
                                                </span>
                                            }
                                        </div>

                                        <!-- Project Data-Type Granular Rules -->
                                        <div class="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-800/60 shadow-sm">
                                            <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
                                                <div>
                                                    <div class="flex items-center gap-2.5">
                                                        <mat-icon class="text-primary-500" svgIcon="heroicons_outline:adjustments-horizontal"></mat-icon>
                                                        <h3 class="text-base font-semibold text-gray-900 dark:text-white">
                                                            {{ t('smartEnrollProjects.detail.retention.granularRulesTitle') }}
                                                        </h3>
                                                        <span
                                                            *ngIf="effectiveIsCustomized()"
                                                            class="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/60"
                                                        >
                                                            {{ t('smartEnrollProjects.detail.retention.granularCustomized') }}
                                                        </span>
                                                        <span
                                                            *ngIf="!effectiveIsCustomized()"
                                                            class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60"
                                                        >
                                                            {{ t('smartEnrollProjects.detail.retention.granularSynced') }}
                                                        </span>
                                                    </div>
                                                    <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                        {{ t('smartEnrollProjects.detail.retention.granularRulesDesc') }}
                                                    </p>
                                                </div>
                                            </div>

                                            <div class="divide-y divide-gray-100 dark:divide-gray-700">
                                                <!-- Document Images -->
                                                <div (click)="startEditingRetention()" class="cursor-pointer py-4 flex items-center justify-between gap-4 group">
                                                    <div class="flex items-start gap-3 min-w-0">
                                                        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-700/60 dark:text-gray-300 mt-0.5">
                                                            <mat-icon class="icon-size-5" svgIcon="heroicons_outline:identification"></mat-icon>
                                                        </div>
                                                        <div class="min-w-0">
                                                            <p class="text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                                                {{ t('smartEnrollProjects.detail.retention.docImages') }}
                                                            </p>
                                                            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                                                {{ t('smartEnrollProjects.detail.retention.docImagesDesc') }}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div class="flex items-center gap-3 shrink-0">
                                                        <div class="flex h-10 w-52 items-center justify-between rounded-lg border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-800 shadow-sm transition-all group-hover:border-primary-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
                                                            <span>{{ getRetentionModeLabel(effectiveDocMode()) }}</span>
                                                            <mat-icon class="icon-size-4 text-gray-400 group-hover:text-primary-500 transition-colors" svgIcon="heroicons_outline:chevron-down"></mat-icon>
                                                        </div>
                                                    </div>
                                                </div>

                                                <!-- KYC Selfies & Face Images -->
                                                <div (click)="startEditingRetention()" class="cursor-pointer py-4 flex items-center justify-between gap-4 group">
                                                    <div class="flex items-start gap-3 min-w-0">
                                                        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-700/60 dark:text-gray-300 mt-0.5">
                                                            <mat-icon class="icon-size-5" svgIcon="heroicons_outline:user-circle"></mat-icon>
                                                        </div>
                                                        <div class="min-w-0">
                                                            <p class="text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                                                {{ t('smartEnrollProjects.detail.retention.faceImages') }}
                                                            </p>
                                                            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                                                {{ t('smartEnrollProjects.detail.retention.faceImagesDesc') }}
                                                            </p>
                                                            @if (effectiveFaceHeldUntilHold()) {
                                                                <p class="mt-1 text-xs text-sky-800 dark:text-sky-200">
                                                                    {{ t('settings.dataRetention.faceNoneWarning') }}
                                                                </p>
                                                            }
                                                        </div>
                                                    </div>
                                                    <div class="flex items-center gap-3 shrink-0">
                                                        <div class="flex h-10 w-52 items-center justify-between rounded-lg border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-800 shadow-sm transition-all group-hover:border-primary-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
                                                            <span>{{ getRetentionModeLabel(effectiveFaceMode()) }}</span>
                                                            <mat-icon class="icon-size-4 text-gray-400 group-hover:text-primary-500 transition-colors" svgIcon="heroicons_outline:chevron-down"></mat-icon>
                                                        </div>
                                                    </div>
                                                </div>

                                                <!-- OCR Extractions -->
                                                <div (click)="startEditingRetention()" class="cursor-pointer py-4 flex items-center justify-between gap-4 group">
                                                    <div class="flex items-start gap-3 min-w-0">
                                                        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-700/60 dark:text-gray-300 mt-0.5">
                                                            <mat-icon class="icon-size-5" svgIcon="heroicons_outline:document-text"></mat-icon>
                                                        </div>
                                                        <div class="min-w-0">
                                                            <p class="text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                                                {{ t('smartEnrollProjects.detail.retention.ocrExtraction') }}
                                                            </p>
                                                            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                                                {{ t('smartEnrollProjects.detail.retention.ocrExtractionDesc') }}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div class="flex items-center gap-3 shrink-0">
                                                        <div class="flex h-10 w-52 items-center justify-between rounded-lg border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-800 shadow-sm transition-all group-hover:border-primary-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
                                                            <span>{{ getRetentionModeLabel(effectiveOcrMode()) }}</span>
                                                            <mat-icon class="icon-size-4 text-gray-400 group-hover:text-primary-500 transition-colors" svgIcon="heroicons_outline:chevron-down"></mat-icon>
                                                        </div>
                                                    </div>
                                                </div>

                                                <!-- Document Liveness -->
                                                <div (click)="startEditingRetention()" class="cursor-pointer py-4 flex items-center justify-between gap-4 group">
                                                    <div class="flex items-start gap-3 min-w-0">
                                                        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-700/60 dark:text-gray-300 mt-0.5">
                                                            <mat-icon class="icon-size-5" svgIcon="heroicons_outline:shield-check"></mat-icon>
                                                        </div>
                                                        <div class="min-w-0">
                                                            <p class="text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                                                {{ t('settings.dataRetention.typeDocumentLiveness') }}
                                                            </p>
                                                            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                                                {{ t('settings.dataRetention.typeDocumentLivenessDesc') }}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div class="flex items-center gap-3 shrink-0">
                                                        <div class="flex h-10 w-52 items-center justify-between rounded-lg border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-800 shadow-sm transition-all group-hover:border-primary-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
                                                            <span>{{ getRetentionModeLabel(effectiveLivenessMode()) }}</span>
                                                            <mat-icon class="icon-size-4 text-gray-400 group-hover:text-primary-500 transition-colors" svgIcon="heroicons_outline:chevron-down"></mat-icon>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Safeguards & Controls (Read-Only Preview) -->
                                        <div class="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-800/60 shadow-sm space-y-6">
                                            <!-- Webhook Hold Hours -->
                                            <div class="flex items-start justify-between gap-4">
                                                <div class="flex items-start gap-3 min-w-0">
                                                    <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-700/60 dark:text-gray-300 mt-0.5">
                                                        <mat-icon class="icon-size-5" svgIcon="heroicons_outline:clock"></mat-icon>
                                                    </div>
                                                    <div class="min-w-0">
                                                        <p class="text-sm font-medium text-gray-900 dark:text-white">
                                                            {{ t('smartEnrollProjects.detail.retention.webhookHoldTitle') }}
                                                        </p>
                                                        <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                                            {{ t('smartEnrollProjects.detail.retention.webhookHoldDesc') }}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div class="flex items-center gap-2 shrink-0">
                                                    <div class="flex h-10 w-28 items-center justify-center rounded-lg border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-800 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
                                                        <span>{{ effectiveWebhookHoldHours() }} h</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="flex items-start justify-between gap-4 border-t border-gray-100 pt-4 dark:border-gray-700">
                                                <div class="min-w-0">
                                                    <p class="text-sm font-medium text-gray-900 dark:text-white">
                                                        {{ t('settings.dataRetention.allowManualDeleteTitle') }}
                                                    </p>
                                                    <p class="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                                                        {{ t('settings.dataRetention.allowManualDeleteDesc') }}
                                                    </p>
                                                </div>
                                                <span class="shrink-0 text-sm font-medium text-gray-800 dark:text-gray-200">
                                                    {{ effectiveAllowManualDelete() ? t('smartEnrollProjects.detail.retention.allowed') : t('smartEnrollProjects.detail.retention.notAllowed') }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                } @else {
                                    <!-- Interactive Edit Form -->
                                    <div class="space-y-6">
                                        <!-- 1. Override account policy toggle card -->
                                        <div class="rounded-2xl border border-stone-200 bg-stone-50/50 p-5 dark:border-gray-800 dark:bg-gray-800/40">
                                            <div class="flex items-center justify-between gap-4">
                                                <div>
                                                    <p class="text-sm font-semibold text-stone-900 dark:text-white">
                                                        {{ t('smartEnrollProjects.detail.retention.overrideToggle') }}
                                                    </p>
                                                    <p class="text-xs text-stone-500 dark:text-stone-400 mt-1">
                                                        {{ t('smartEnrollProjects.detail.retention.overrideToggleDesc') }}
                                                    </p>
                                                </div>
                                                <mat-slide-toggle
                                                    [checked]="retentionOverrideEnabled()"
                                                    (change)="retentionOverrideEnabled.set($event.checked)"
                                                    color="primary"
                                                ></mat-slide-toggle>
                                            </div>

                                            @if (!retentionOverrideEnabled()) {
                                                <div class="mt-4 rounded-xl border border-blue-200/60 bg-blue-50/70 p-3.5 text-xs text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-blue-200 flex items-start gap-2.5">
                                                    <mat-icon class="icon-size-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" svgIcon="heroicons_outline:information-circle"></mat-icon>
                                                    <span class="leading-relaxed">
                                                        {{ t('smartEnrollProjects.detail.retention.inheritingNotice') }}
                                                    </span>
                                                </div>
                                            }
                                        </div>

                                        @if (retentionOverrideEnabled()) {
                                            <app-retention-policy-form
                                                [policy]="retentionPolicy()"
                                                (policyChange)="onRetentionPolicyChange($event)"
                                            ></app-retention-policy-form>
                                        }

                                        <!-- Bottom Action Buttons -->
                                        <div class="flex items-center justify-end gap-3 pt-2">
                                            <button
                                                mat-stroked-button
                                                type="button"
                                                class="rounded-xl px-5"
                                                (click)="cancelEditingRetention()"
                                                [disabled]="savingRetention()"
                                            >
                                                {{ t('smartEnrollProjects.detail.retention.cancel') }}
                                            </button>
                                            <button
                                                mat-flat-button
                                                color="primary"
                                                type="button"
                                                class="rounded-xl px-7"
                                                (click)="saveRetention()"
                                                [disabled]="savingRetention()"
                                            >
                                                <mat-spinner *ngIf="savingRetention()" diameter="18" class="mr-2"></mat-spinner>
                                                {{ t('smartEnrollProjects.detail.retention.save') }}
                                            </button>
                                        </div>
                                    </div>
                                }
                            </section>
                        </div>
                    }
                }
            </div>
        </main>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-business/projects/project-detail/business-project-detail.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n/*# sourceMappingURL=business-project-detail.component.css.map */\n"] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: SmartBusinessService }, { type: Clipboard }, { type: MatSnackBar }, { type: TranslocoService }, { type: DataRetentionService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BusinessProjectDetailComponent, { className: "BusinessProjectDetailComponent", filePath: "src/app/modules/smart-business/projects/project-detail/business-project-detail.component.ts", lineNumber: 73 });
})();
export {
  BusinessProjectDetailComponent
};
//# sourceMappingURL=chunk-75IOILYQ.js.map
