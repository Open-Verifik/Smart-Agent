import {
  SmartEnrollProjectsService,
  isActiveUserHumanId,
  pickPrimaryEnrollFlow,
  resolveEnrollModeBadge
} from "./chunk-NEYNF4OT.js";
import {
  VERIFY_STYLE_LABELS,
  enrollmentSegment,
  readEnrollmentClient,
  readVerifyStyle
} from "./chunk-56U3HFSP.js";
import {
  resolveStatusTone,
  summarizeFunnelMetrics
} from "./chunk-PJRWUVSE.js";
import {
  ProjectFlowOtpEmailEditorComponent
} from "./chunk-NR74W3TO.js";
import {
  calibrateArcFaceCompareThreshold,
  documentFailureReasonKey,
  livenessFailureReasonKey,
  thresholdScoreBarClass
} from "./chunk-X2HAE4SE.js";
import {
  flowStatusTranslationKey,
  isIncompleteSmartAccessWizard,
  isNumericStepValue,
  resumeStepIndex
} from "./chunk-H3FBMRRA.js";
import {
  DataRetentionService
} from "./chunk-YXIV6HQ7.js";
import {
  RetentionPolicyFormComponent
} from "./chunk-XOX4YHY6.js";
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
} from "./chunk-MBSBNVYK.js";
import "./chunk-RFTILOXP.js";
import "./chunk-VQ5EJGKF.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-NFH7LBMG.js";
import {
  DateTime
} from "./chunk-6QCC24DR.js";
import "./chunk-2CBYOEVB.js";
import "./chunk-UZJNZTZO.js";
import "./chunk-QNPQGPNL.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-RSNAJTRJ.js";
import {
  MatInputModule
} from "./chunk-V5O5XDRI.js";
import "./chunk-4XNUWOE4.js";
import {
  MatSelectModule
} from "./chunk-WF4LQYBZ.js";
import "./chunk-LIVZONM4.js";
import {
  MatFormFieldModule
} from "./chunk-KIDCOZ6S.js";
import "./chunk-LQZIFUC2.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-LW5VPDEG.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-IEDGIT2X.js";
import "./chunk-YVHMLHMU.js";
import "./chunk-DWI6MM5S.js";
import "./chunk-4RMNSJRL.js";
import "./chunk-Y3TYLV2M.js";
import "./chunk-3TKOBACE.js";
import "./chunk-M3252ONK.js";
import "./chunk-Q6MQA5OI.js";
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
  FormsModule
} from "./chunk-2WYJ6R7E.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-MTVFKSFA.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-6EMV4K5Y.js";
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
  ɵɵpureFunction3,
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
  ɵɵtextInterpolate2
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/projects/project-detail/project-detail.component.ts
var _c0 = (a0, a1, a2) => ({ "border-stone-200 bg-stone-50 text-stone-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200": a0, "border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-300": a1, "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300": a2 });
var _c1 = (a0) => ({ count: a0 });
var _c2 = (a0) => ({ total: a0 });
var _c3 = (a0) => ({ number: a0 });
var _c4 = (a0, a1) => ({ min: a0, max: a1 });
var _c5 = (a0, a1) => ({ "border-blue-200 bg-blue-50/50 dark:border-blue-900/40 dark:bg-blue-950/20": a0, "border-stone-200/80 bg-stone-50/80 dark:border-gray-800 dark:bg-gray-800/40": a1 });
var _c6 = (a0, a1) => ({ "border border-blue-200 bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300": a0, "bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300": a1 });
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.label;
var _forTrack2 = ($index, $item) => $item.country;
var _forTrack3 = ($index, $item) => $item.documentCategory;
function ProjectDetailComponent_ng_container_0_Conditional_22_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.list.modeBadge.active_user"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "span", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ProjectDetailComponent_ng_container_0_Conditional_22_Conditional_3_Template, 2, 1, "span", 25);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const badge_r4 = ctx_r1.modeBadge();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(3, _c0, badge_r4 === "full_kyc", badge_r4 === "kyc_human_id" || badge_r4 === "biometric_only", badge_r4 === "legacy_human_id"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.list.modeBadge." + badge_r4), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isActiveUser() ? 3 : -1);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_23_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" \xB7 ", ctx, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1, " V2");
    \u0275\u0275template(2, ProjectDetailComponent_ng_container_0_Conditional_23_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_3_0 = ctx_r1.verifyStyleLabel()) ? 2 : -1, tmp_3_0);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1, " V1 ");
    \u0275\u0275elementEnd();
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "button", 26);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_25_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyProjectId());
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-icon", 27);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("title", t_r3("smartEnrollProjects.detail.copy"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.project()._id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copiedProjectId() ? "check" : "content_copy");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "button", 28);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_26_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToStaff());
    });
    \u0275\u0275elementStart(2, "mat-icon", 29);
    \u0275\u0275text(3, "group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 28);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_26_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToRecords());
    });
    \u0275\u0275elementStart(7, "mat-icon", 29);
    \u0275\u0275text(8, "fact_check");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 30);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_26_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.incompleteWizard() ? ctx_r1.continueSetup() : ctx_r1.openSetup(0));
    });
    \u0275\u0275elementStart(12, "mat-icon", 31);
    \u0275\u0275text(13, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.list.menuStaff"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.viewRecords"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3(ctx_r1.incompleteWizard() ? "smartEnrollProjects.setup.continue_setup" : "smartEnrollProjects.setup.openSetup"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275element(1, "mat-spinner", 32);
    \u0275\u0275elementEnd();
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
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
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "span", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 39)(4, "code", 40);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 41);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_0_Conditional_12_Template_button_click_6_listener($event) {
      const f_r9 = \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.copyValue(f_r9._id, $event));
    });
    \u0275\u0275element(7, "mat-icon", 42);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.projectFlowId"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx._id);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartEnrollProjects.detail.copy"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "span", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 39)(4, "code", 40);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 41);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_0_Conditional_13_Template_button_click_6_listener($event) {
      const cid_r11 = \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.copyValue(cid_r11, $event));
    });
    \u0275\u0275element(7, "mat-icon", 42);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.clientId"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartEnrollProjects.detail.copy"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "p", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 36)(4, "div", 37)(5, "span", 38);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 39)(8, "code", 40);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 41);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_0_Template_button_click_10_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue(ctx_r1.project()._id, $event));
    });
    \u0275\u0275element(11, "mat-icon", 42);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(12, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_0_Conditional_12_Template, 8, 3, "div", 37)(13, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_0_Conditional_13_Template, 8, 3, "div", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 43);
    \u0275\u0275text(15);
    \u0275\u0275elementStart(16, "a", 44);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 45)(19, "button", 46);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_0_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearSection());
    });
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 47);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_0_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goToRecords());
    });
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_9_0;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.apiIntro"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.projectId"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.project()._id);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartEnrollProjects.detail.copy"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_8_0 = ctx_r1.flow()) ? 12 : -1, tmp_8_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_9_0 = ctx_r1.clientId(ctx_r1.project())) ? 13 : -1, tmp_9_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.documentation"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.docsUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.viewDocs"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.backToOverview"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.list.seeLogs"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "p", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 48)(4, "button", 46);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_1_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearSection());
    });
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 47);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_1_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goToStaff());
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.sectionHint"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.backToOverview"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.list.menuStaff"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 54);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r14 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("src", brand_r14.logo, \u0275\u0275sanitizeUrl);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 55);
    \u0275\u0275text(1, "verified_user");
    \u0275\u0275elementEnd();
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate2(" \xB7 ", t_r3("smartEnrollProjects.updated"), " ", ctx_r1.formatDate(ctx_r1.project().updatedAt), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3(ctx), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    let tmp_12_0;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" ", (tmp_12_0 = ctx_r1.flow()) == null ? null : tmp_12_0.status, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_For_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 122);
  }
  if (rf & 2) {
    const sw_r15 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275styleProp("background-color", sw_r15.value);
    \u0275\u0275property("matTooltip", t_r3(sw_r15.labelKey) + " \xB7 " + sw_r15.value);
    \u0275\u0275attribute("title", t_r3(sw_r15.labelKey) + " \xB7 " + sw_r15.value);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "footer", 65)(1, "div", 123)(2, "mat-icon", 124);
    \u0275\u0275text(3, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 125);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 126)(7, "button", 127);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_33_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.copyLiveEnrollmentUrl());
    });
    \u0275\u0275elementStart(8, "mat-icon", 89);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 128);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_33_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openLiveEnrollment());
    });
    \u0275\u0275elementStart(13, "mat-icon", 129);
    \u0275\u0275text(14, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.copiedLiveUrl() ? "check" : "content_copy");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copiedLiveUrl() ? t_r3("smartEnrollProjects.records.copied") : t_r3("smartEnrollProjects.records.copyLink"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.records.openLive"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_50_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(6).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3(ctx), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_50_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const bucket_r19 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.step.stepNumber", \u0275\u0275pureFunction1(1, _c3, bucket_r19.label)), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_50_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const bucket_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", bucket_r19.label, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 150);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_50_Template_button_click_0_listener() {
      const bucket_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.goToRecords(bucket_r19.label));
    });
    \u0275\u0275elementStart(1, "span", 151)(2, "span", 152);
    \u0275\u0275template(3, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_50_Conditional_3_Template, 1, 1)(4, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_50_Conditional_4_Template, 1, 3)(5, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_50_Conditional_5_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 153);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 154);
    \u0275\u0275element(9, "span", 155);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_24_0;
    const bucket_r19 = ctx.$implicit;
    const fn_r20 = \u0275\u0275nextContext(2);
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_24_0 = ctx_r1.stepLabelKey(bucket_r19.label)) ? 3 : ctx_r1.isNumericStep(bucket_r19.label) ? 4 : 5, tmp_24_0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", bucket_r19.count, " \xB7 ", ctx_r1.funnelShare(bucket_r19.count), "% ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.funnelBarWidth(bucket_r19.count, fn_r20.byCurrentStep), "%");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "button", 150);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_56_Template_button_click_1_listener() {
      const bucket_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.goToRecordsByStatus(bucket_r22.label));
    });
    \u0275\u0275elementStart(2, "span", 156)(3, "span", 157);
    \u0275\u0275element(4, "span", 158);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 153);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 154);
    \u0275\u0275element(10, "span", 159);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const bucket_r22 = ctx.$implicit;
    const fn_r20 = \u0275\u0275nextContext(2);
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const tone_r23 = ctx_r1.statusTone(bucket_r22.label);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", tone_r23.dotClass);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.status." + bucket_r22.label));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", bucket_r22.count, " \xB7 ", ctx_r1.funnelShare(bucket_r22.count), "% ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.funnelBarWidth(bucket_r22.count, fn_r20.byStatus), "%");
    \u0275\u0275property("ngClass", tone_r23.barClass);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Conditional_57_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 161)(1, "span", 162);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 163);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const bucket_r24 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(6).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(ctx_r1.documentFailureLabelKey(bucket_r24.label)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", bucket_r24.count, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h3", 160);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 148);
    \u0275\u0275repeaterCreate(4, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Conditional_57_For_5_Template, 5, 2, "li", 161, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const fn_r20 = \u0275\u0275nextContext(2);
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.funnel.documentFailures"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(fn_r20.documentFailures);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Conditional_58_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 161)(1, "span", 162);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 163);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const bucket_r25 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(6).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(ctx_r1.livenessFailureLabelKey(bucket_r25.label)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", bucket_r25.count, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h3", 160);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 148);
    \u0275\u0275repeaterCreate(4, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Conditional_58_For_5_Template, 5, 2, "li", 161, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const fn_r20 = \u0275\u0275nextContext(2);
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.funnel.livenessFailures"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(fn_r20.livenessFailures);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 130)(1, "header", 115)(2, "div")(3, "h2", 68);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 120);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 131);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.goToRecords());
    });
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-icon", 89);
    \u0275\u0275text(11, "arrow_forward");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 132)(13, "button", 133);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.goToRecordsByStatus("all"));
    });
    \u0275\u0275elementStart(14, "div", 100);
    \u0275\u0275element(15, "span", 134);
    \u0275\u0275elementStart(16, "span", 135);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "span", 136);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "button", 137);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.goToRecordsByStatus("COMPLETED"));
    });
    \u0275\u0275elementStart(21, "div", 100);
    \u0275\u0275element(22, "span", 138);
    \u0275\u0275elementStart(23, "span", 135);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 139)(26, "span", 140);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 141);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "button", 142);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.goToRecordsByStatus("NEEDS_MANUAL_VERIFICATION"));
    });
    \u0275\u0275elementStart(31, "div", 100);
    \u0275\u0275element(32, "span", 143);
    \u0275\u0275elementStart(33, "span", 135);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "span", 136);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "button", 144);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.goToRecordsByStatus("FAILED"));
    });
    \u0275\u0275elementStart(38, "div", 100);
    \u0275\u0275element(39, "span", 145);
    \u0275\u0275elementStart(40, "span", 135);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "span", 136);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(44, "div", 146)(45, "div")(46, "h3", 147);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 148);
    \u0275\u0275repeaterCreate(49, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_50_Template, 10, 5, "button", 149, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div")(52, "h3", 147);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div", 148);
    \u0275\u0275repeaterCreate(55, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_For_56_Template, 11, 7, "button", 149, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(57, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Conditional_57_Template, 6, 1, "div")(58, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Conditional_58_Template, 6, 1, "div");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const fn_r20 = \u0275\u0275nextContext();
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.funnel.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.funnel.subtitle", \u0275\u0275pureFunction1(16, _c2, fn_r20.total)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.viewRecords"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.records.kpiTotal"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.funnelMetrics().total, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.records.kpiVerified"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.funnelMetrics().completed, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.funnelMetrics().completionRatePercent, "% ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.records.kpiReview"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.funnelMetrics().needsReview, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.records.kpiFailed"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.funnelMetrics().failed, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.funnel.byStep"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(fn_r20.byCurrentStep);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.funnel.byStatus"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(fn_r20.byStatus);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(fn_r20.documentFailures.length ? 57 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(fn_r20.livenessFailures.length ? 58 : -1);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Conditional_0_Template, 59, 18, "section", 130);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.total ? 0 : -1);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 76);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const basic_r26 = \u0275\u0275readContextLet(1);
    \u0275\u0275property("href", basic_r26.privacyUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", basic_r26.privacyUrl, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.noValue"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 76);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const basic_r26 = \u0275\u0275readContextLet(1);
    \u0275\u0275property("href", basic_r26.termsAndConditionsUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", basic_r26.termsAndConditionsUrl, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.noValue"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_75_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 164);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r27 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", c_r27, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275repeaterCreate(1, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_75_For_2_Template, 2, 1, "span", 164, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const basic_r26 = \u0275\u0275readContextLet(1);
    \u0275\u0275advance();
    \u0275\u0275repeater(basic_r26.allowedCountries);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 80);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.basic.noCountries"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const basic_r26 = \u0275\u0275readContextLet(1);
    \u0275\u0275textInterpolate1(" ", basic_r26.dpo.email, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const basic_r26 = \u0275\u0275readContextLet(1);
    \u0275\u0275textInterpolate1(" ", basic_r26.dpo.city, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " , ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const basic_r26 = \u0275\u0275readContextLet(1);
    \u0275\u0275textInterpolate1(" ", basic_r26.dpo.country, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 81)(1, "p", 74);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 165);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 166);
    \u0275\u0275template(6, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Conditional_6_Template, 1, 1)(7, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Conditional_7_Template, 1, 0)(8, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Conditional_8_Template, 1, 1)(9, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Conditional_9_Template, 1, 0)(10, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Conditional_10_Template, 1, 1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const basic_r26 = \u0275\u0275readContextLet(1);
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.basic.dpo"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", basic_r26.dpo.name || t_r3("smartEnrollProjects.detail.noValue"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(basic_r26.dpo.email ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(basic_r26.dpo.email && (basic_r26.dpo.city || basic_r26.dpo.country) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(basic_r26.dpo.city ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(basic_r26.dpo.city && basic_r26.dpo.country ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(basic_r26.dpo.country ? 10 : -1);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_86_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 70);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_86_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toggleOtpEmailEditor());
    });
    \u0275\u0275elementStart(1, "mat-icon", 71);
    \u0275\u0275text(2, "email");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.emailTemplate.title"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_94_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 85)(1, "mat-icon", 89);
    \u0275\u0275text(2, "badge");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const signUp_r29 = \u0275\u0275readContextLet(2);
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.signup.fullName." + (signUp_r29.fullNameStyle || "separate")), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 85)(1, "mat-icon", 89);
    \u0275\u0275text(2, "domain");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const signUp_r29 = \u0275\u0275readContextLet(2);
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.signup.business." + (signUp_r29.businessBasicInfoStyle || "name_number")), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_96_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 86)(1, "mat-icon", 89);
    \u0275\u0275text(2, "mail");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const signUp_r29 = \u0275\u0275readContextLet(2);
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.signup.email." + signUp_r29.emailGateway), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_97_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const signUp_r29 = \u0275\u0275readContextLet(2);
    \u0275\u0275textInterpolate1(" \xB7 ", signUp_r29.countryCode, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_97_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 86)(1, "mat-icon", 89);
    \u0275\u0275text(2, "phone");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275template(4, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_97_Conditional_4_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const signUp_r29 = \u0275\u0275readContextLet(2);
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.signup.phone." + signUp_r29.phoneGateway), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(signUp_r29.countryCode ? 4 : -1);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_98_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 87)(1, "mat-icon", 89);
    \u0275\u0275text(2, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.signup.address"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_99_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 87)(1, "mat-icon", 89);
    \u0275\u0275text(2, "description");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.signup.terms"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_100_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 87)(1, "mat-icon", 89);
    \u0275\u0275text(2, "shield");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.signup.privacy"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_101_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 164);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r30 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.signupForm.additionalFields." + f_r30), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_101_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78)(1, "p", 74);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 79);
    \u0275\u0275repeaterCreate(4, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_101_For_5_Template, 2, 1, "span", 164, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const signUp_r29 = \u0275\u0275readContextLet(2);
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.signup.additionalFields"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(signUp_r29.additionalFields);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_102_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "project-flow-otp-email-editor", 167);
    \u0275\u0275listener("closed", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_102_Template_project_flow_otp_email_editor_closed_0_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.closeOtpEmailEditor());
    })("saved", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_102_Template_project_flow_otp_email_editor_saved_0_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onOtpEmailSaved());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_13_0;
    let tmp_15_0;
    let tmp_16_0;
    let tmp_17_0;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("flowId", ctx_r1.flow()._id)("projectName", ((tmp_13_0 = ctx_r1.project()) == null ? null : tmp_13_0.name) || "Verifik")("branding", ctx_r1.otpEmailBranding())("emailTemplates", (tmp_15_0 = ctx_r1.flow()) == null ? null : tmp_15_0.emailTemplates)("emailTemplateDesign", ((tmp_16_0 = ctx_r1.flow()) == null ? null : tmp_16_0.emailTemplateDesign) || "standard")("isTccOtpEmailClient", ((tmp_17_0 = ctx_r1.flow()) == null ? null : tmp_17_0.isTccOtpEmailClient) === true);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_For_120_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 86)(1, "mat-icon", 89);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r32 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r32 === "scan" ? "photo_camera" : "file_upload");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.method." + m_r32), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_121_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 85)(1, "mat-icon", 89);
    \u0275\u0275text(2, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.documents.screeningOn"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_122_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 164);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.informationVerification"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_122_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 164);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.criminalHistory"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_122_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 168);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r33 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.criminalEndpointLabel(e_r33), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_122_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 90);
    \u0275\u0275template(1, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_122_Conditional_1_Template, 2, 1, "span", 164)(2, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_122_Conditional_2_Template, 2, 1, "span", 164);
    \u0275\u0275repeaterCreate(3, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_122_For_4_Template, 2, 1, "span", 168, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const docs_r34 = \u0275\u0275readContextLet(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(docs_r34.informationVerification ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(docs_r34.criminalHistoryVerification ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(docs_r34.criminalEndpoints);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_124_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.documents.noCountries"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_For_1_Conditional_6_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const cat_r35 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 ", cat_r35.templates, " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_For_1_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 175);
    \u0275\u0275text(1);
    \u0275\u0275template(2, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_For_1_Conditional_6_For_2_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r35 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(6).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.category." + cat_r35.documentCategory), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(cat_r35.templates ? 2 : -1);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_For_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 173);
    \u0275\u0275repeaterCreate(1, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_For_1_Conditional_6_For_2_Template, 3, 2, "span", 175, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r36 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(country_r36.activeCategories);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_For_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 174);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.types.activateHint"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 169)(1, "div", 170)(2, "p", 171);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 172);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_For_1_Conditional_6_Template, 3, 0, "div", 173)(7, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_For_1_Conditional_7_Template, 2, 1, "p", 174);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r36 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", country_r36.country || t_r3("smartEnrollProjects.detail.noValue"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.documents.activeCount", \u0275\u0275pureFunction1(3, _c1, country_r36.activeCategories.length)), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(country_r36.activeCategories.length ? 6 : 7);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_For_1_Template, 8, 5, "div", 169, _forTrack2);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const docs_r34 = \u0275\u0275readContextLet(3);
    \u0275\u0275repeater(docs_r34.countries);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_159_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 66)(1, "header", 67)(2, "div", 116)(3, "span", 176)(4, "mat-icon", 177);
    \u0275\u0275text(5, "fingerprint");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "h2", 68);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 69);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "button", 70);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_159_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r37);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openSetup(3));
    });
    \u0275\u0275elementStart(12, "mat-icon", 71);
    \u0275\u0275text(13, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 14)(16, "span", 178)(17, "mat-icon", 89);
    \u0275\u0275text(18, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 178)(21, "mat-icon", 89);
    \u0275\u0275text(22, "security");
    \u0275\u0275elementEnd();
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 178)(25, "mat-icon", 89);
    \u0275\u0275text(26, "qr_code");
    \u0275\u0275elementEnd();
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 179)(29, "mat-icon", 180);
    \u0275\u0275text(30, "hub");
    \u0275\u0275elementEnd();
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ha_r38 = ctx;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.liveness.humanId.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("humanAuthnProjects.detail.humanAuthn.subtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.editSection"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", t_r3("humanAuthnProjects.detail.humanAuthn.modeLabel"), ": ", ha_r38.mode === "active_user" ? t_r3("humanAuthnProjects.detail.humanAuthn.modeActive") : t_r3("humanAuthnProjects.detail.humanAuthn.modeStandard"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", t_r3("humanAuthnProjects.setup.humanAuthn.toleranceTitle"), ": ", t_r3("humanAuthnProjects.setup.humanAuthn.tolerance." + ha_r38.tolerance), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ha_r38.outputFormat === "qrCode" ? t_r3("humanAuthnProjects.setup.humanAuthn.outputQr") : t_r3("humanAuthnProjects.setup.humanAuthn.outputString"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("humanAuthnProjects.setup.storage." + ha_r38.storageProvider + "Title"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_160_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 66)(1, "header", 67)(2, "div")(3, "h2", 68);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 69);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 70);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_160_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r39);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openSetup(3));
    });
    \u0275\u0275elementStart(8, "mat-icon", 71);
    \u0275\u0275text(9, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 82)(12, "span", 87)(13, "mat-icon", 89);
    \u0275\u0275text(14, "groups");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 87)(17, "mat-icon", 89);
    \u0275\u0275text(18, "notifications");
    \u0275\u0275elementEnd();
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const reps_r40 = \u0275\u0275readContextLet(5);
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.steps.representatives"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.representatives.subtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.editSection"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.summary.representatives", \u0275\u0275pureFunction2(5, _c4, reps_r40.minRepresentatives, reps_r40.maxRepresentatives)), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.representatives.notification." + reps_r40.notificationType), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_176_Template(rf, ctx) {
  if (rf & 1) {
    const _r41 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 100)(1, "code", 181);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 41);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_176_Template_button_click_3_listener($event) {
      \u0275\u0275restoreView(_r41);
      \u0275\u0275nextContext();
      const integ_r42 = \u0275\u0275readContextLet(6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue(integ_r42.redirectUrl, $event));
    });
    \u0275\u0275elementStart(4, "mat-icon", 71);
    \u0275\u0275text(5, "content_copy");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const integ_r42 = \u0275\u0275readContextLet(6);
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(integ_r42.redirectUrl);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartEnrollProjects.detail.copy"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_177_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.noValue"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_181_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 101);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const integ_r42 = \u0275\u0275readContextLet(6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(integ_r42.webhook);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_182_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.integrations.webhook.none"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_188_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 87)(1, "mat-icon", 89);
    \u0275\u0275text(2, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 182);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const integ_r42 = \u0275\u0275readContextLet(6);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(integ_r42.apiUrl);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_205_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 105);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r14 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("src", brand_r14.logo, \u0275\u0275sanitizeUrl);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_206_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 106);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.noValue"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_211_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 105);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r14 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("src", brand_r14.image, \u0275\u0275sanitizeUrl);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_212_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 106);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.noValue"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_For_215_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 108);
    \u0275\u0275element(1, "span", 183);
    \u0275\u0275elementStart(2, "p", 184);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 185);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sw_r43 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", sw_r43.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(sw_r43.labelKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sw_r43.value);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_230_Template(rf, ctx) {
  if (rf & 1) {
    const _r44 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 111)(1, "div", 13)(2, "p", 112);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "code", 113);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 41);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_230_Template_button_click_6_listener($event) {
      const f_r45 = \u0275\u0275restoreView(_r44);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.copyValue(f_r45._id, $event));
    });
    \u0275\u0275element(7, "mat-icon", 42);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.projectFlowId"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx._id);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartEnrollProjects.detail.copy"));
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_248_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 70);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_248_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r46);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.startEditingRetention());
    });
    \u0275\u0275elementStart(1, "mat-icon", 71);
    \u0275\u0275text(2, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.editSection"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 191);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_13_0;
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", t_r3("smartEnrollProjects.detail.retention.globalModeTitle"), ": ", ctx_r1.getRetentionModeLabel((tmp_13_0 = ctx_r1.project()) == null ? null : tmp_13_0.dataRetention == null ? null : tmp_13_0.dataRetention.mode), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 223);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.granularCustomized"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 224);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.granularSynced"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 211);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("settings.dataRetention.faceNoneWarning"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_Template(rf, ctx) {
  if (rf & 1) {
    const _r47 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 121)(1, "div", 186)(2, "div", 187)(3, "span", 188);
    \u0275\u0275element(4, "mat-icon", 189);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 190);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_Conditional_8_Template, 2, 2, "span", 191);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 192)(10, "div", 193)(11, "div")(12, "div", 194);
    \u0275\u0275element(13, "mat-icon", 195);
    \u0275\u0275elementStart(14, "h3", 196);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_span_16_Template, 2, 1, "span", 197)(17, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_span_17_Template, 2, 1, "span", 198);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p", 199);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 200)(21, "div", 201);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_Template_div_click_21_listener() {
      \u0275\u0275restoreView(_r47);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.startEditingRetention());
    });
    \u0275\u0275elementStart(22, "div", 202)(23, "div", 203);
    \u0275\u0275element(24, "mat-icon", 204);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 13)(26, "p", 205);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 206);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 207)(31, "div", 208)(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275element(34, "mat-icon", 209);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 201);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_Template_div_click_35_listener() {
      \u0275\u0275restoreView(_r47);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.startEditingRetention());
    });
    \u0275\u0275elementStart(36, "div", 202)(37, "div", 203);
    \u0275\u0275element(38, "mat-icon", 210);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 13)(40, "p", 205);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "p", 206);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275template(44, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_Conditional_44_Template, 2, 1, "p", 211);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 207)(46, "div", 208)(47, "span");
    \u0275\u0275text(48);
    \u0275\u0275elementEnd();
    \u0275\u0275element(49, "mat-icon", 209);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(50, "div", 201);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_Template_div_click_50_listener() {
      \u0275\u0275restoreView(_r47);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.startEditingRetention());
    });
    \u0275\u0275elementStart(51, "div", 202)(52, "div", 203);
    \u0275\u0275element(53, "mat-icon", 212);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div", 13)(55, "p", 205);
    \u0275\u0275text(56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "p", 206);
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "div", 207)(60, "div", 208)(61, "span");
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275element(63, "mat-icon", 209);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(64, "div", 201);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_Template_div_click_64_listener() {
      \u0275\u0275restoreView(_r47);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.startEditingRetention());
    });
    \u0275\u0275elementStart(65, "div", 202)(66, "div", 203);
    \u0275\u0275element(67, "mat-icon", 213);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "div", 13)(69, "p", 205);
    \u0275\u0275text(70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "p", 206);
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(73, "div", 207)(74, "div", 208)(75, "span");
    \u0275\u0275text(76);
    \u0275\u0275elementEnd();
    \u0275\u0275element(77, "mat-icon", 209);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(78, "div", 214)(79, "div", 215)(80, "div", 202)(81, "div", 203);
    \u0275\u0275element(82, "mat-icon", 216);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "div", 13)(84, "p", 217);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "p", 206);
    \u0275\u0275text(87);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(88, "div", 218)(89, "div", 219)(90, "span");
    \u0275\u0275text(91);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(92, "div", 220)(93, "div", 13)(94, "p", 217);
    \u0275\u0275text(95);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "p", 221);
    \u0275\u0275text(97);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(98, "span", 222);
    \u0275\u0275text(99);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_17_0;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(29, _c5, ctx_r1.effectiveRetentionIsOverride(), !ctx_r1.effectiveRetentionIsOverride()));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(32, _c6, ctx_r1.effectiveRetentionIsOverride(), !ctx_r1.effectiveRetentionIsOverride()));
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", ctx_r1.effectiveRetentionIsOverride() ? "heroicons_outline:shield-check" : "heroicons_outline:server-stack");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.effectiveRetentionIsOverride() ? t_r3("smartEnrollProjects.detail.retention.projectOverride") : t_r3("smartEnrollProjects.detail.retention.accountDefault"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.effectiveRetentionIsOverride() ? t_r3("smartEnrollProjects.detail.retention.projectOverrideDesc") : t_r3("smartEnrollProjects.detail.retention.accountDefaultDesc"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.effectiveRetentionIsOverride() && ((tmp_17_0 = ctx_r1.project()) == null ? null : tmp_17_0.dataRetention == null ? null : tmp_17_0.dataRetention.mode) ? 8 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.granularRulesTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.effectiveIsCustomized());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.effectiveIsCustomized());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.granularRulesDesc"), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.docImages"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.docImagesDesc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getRetentionModeLabel(ctx_r1.effectiveDocMode()));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.faceImages"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.faceImagesDesc"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.effectiveFaceHeldUntilHold() ? 44 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getRetentionModeLabel(ctx_r1.effectiveFaceMode()));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.ocrExtraction"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.ocrExtractionDesc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getRetentionModeLabel(ctx_r1.effectiveOcrMode()));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("settings.dataRetention.typeDocumentLiveness"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("settings.dataRetention.typeDocumentLivenessDesc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getRetentionModeLabel(ctx_r1.effectiveLivenessMode()));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.webhookHoldTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.webhookHoldDesc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.effectiveWebhookHoldHours(), " h");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("settings.dataRetention.allowManualDeleteTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("settings.dataRetention.allowManualDeleteDesc"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.effectiveAllowManualDelete() ? t_r3("smartEnrollProjects.detail.retention.allowed") : t_r3("smartEnrollProjects.detail.retention.notAllowed"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 230);
    \u0275\u0275element(1, "mat-icon", 236);
    \u0275\u0275elementStart(2, "span", 237);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.inheritingNotice"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r49 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-retention-policy-form", 238);
    \u0275\u0275listener("policyChange", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_Conditional_10_Template_app_retention_policy_form_policyChange_0_listener($event) {
      \u0275\u0275restoreView(_r49);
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
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_mat_spinner_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 239);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 121)(1, "div", 225)(2, "div", 226)(3, "div")(4, "p", 227);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 228);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-slide-toggle", 229);
    \u0275\u0275listener("change", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_Template_mat_slide_toggle_change_8_listener($event) {
      \u0275\u0275restoreView(_r48);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.retentionOverrideEnabled.set($event.checked));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_Conditional_9_Template, 4, 1, "div", 230);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_Conditional_10_Template, 1, 1, "app-retention-policy-form", 231);
    \u0275\u0275elementStart(11, "div", 232)(12, "button", 233);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r48);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.cancelEditingRetention());
    });
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 234);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r48);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.saveRetention());
    });
    \u0275\u0275template(15, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_mat_spinner_15_Template, 1, 0, "mat-spinner", 235);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.overrideToggle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.overrideToggleDesc"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.retentionOverrideEnabled());
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.retentionOverrideEnabled() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.retentionOverrideEnabled() ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.savingRetention());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.cancel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.savingRetention());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.savingRetention());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.save"), " ");
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1)(2)(3)(4)(5)(6);
    \u0275\u0275elementStart(7, "div", 34)(8, "article", 49);
    \u0275\u0275element(9, "div", 50);
    \u0275\u0275elementStart(10, "div", 51)(11, "div", 52)(12, "div", 53);
    \u0275\u0275template(13, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_13_Template, 1, 1, "img", 54)(14, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_14_Template, 2, 0, "mat-icon", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 13)(16, "h2", 56);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p", 57);
    \u0275\u0275text(19);
    \u0275\u0275template(20, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_20_Template, 1, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 58)(22, "span", 59);
    \u0275\u0275element(23, "span", 60);
    \u0275\u0275template(24, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_24_Template, 1, 1)(25, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_25_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 61);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(5));
    });
    \u0275\u0275element(27, "span", 62);
    \u0275\u0275elementStart(28, "span");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(30, "div", 63);
    \u0275\u0275repeaterCreate(31, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_For_32_Template, 1, 4, "span", 64, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(33, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_33_Template, 17, 4, "footer", 65);
    \u0275\u0275elementEnd();
    \u0275\u0275template(34, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_34_Template, 1, 1);
    \u0275\u0275elementStart(35, "section", 66)(36, "header", 67)(37, "div")(38, "h2", 68);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "p", 69);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "button", 70);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(0));
    });
    \u0275\u0275elementStart(43, "mat-icon", 71);
    \u0275\u0275text(44, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 72)(47, "div", 73)(48, "span", 74);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span", 75);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 73)(53, "span", 74);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span", 75);
    \u0275\u0275text(56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "div", 73)(58, "span", 74);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "span", 75);
    \u0275\u0275text(61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div", 73)(63, "span", 74);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd();
    \u0275\u0275template(65, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_65_Template, 2, 2, "a", 76)(66, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_66_Template, 2, 1, "span", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "div", 73)(68, "span", 74);
    \u0275\u0275text(69);
    \u0275\u0275elementEnd();
    \u0275\u0275template(70, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_70_Template, 2, 2, "a", 76)(71, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_71_Template, 2, 1, "span", 77);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(72, "div", 78)(73, "p", 74);
    \u0275\u0275text(74);
    \u0275\u0275elementEnd();
    \u0275\u0275template(75, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_75_Template, 3, 0, "div", 79)(76, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_76_Template, 2, 1, "p", 80);
    \u0275\u0275elementEnd();
    \u0275\u0275template(77, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_77_Template, 11, 7, "div", 81);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "section", 66)(79, "header", 67)(80, "div")(81, "h2", 68);
    \u0275\u0275text(82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "p", 69);
    \u0275\u0275text(84);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(85, "div", 82);
    \u0275\u0275template(86, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_86_Template, 4, 1, "button", 83);
    \u0275\u0275elementStart(87, "button", 70);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Template_button_click_87_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(1));
    });
    \u0275\u0275elementStart(88, "mat-icon", 71);
    \u0275\u0275text(89, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(90);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(91, "div", 82)(92, "span", 84);
    \u0275\u0275text(93);
    \u0275\u0275elementEnd();
    \u0275\u0275template(94, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_94_Template, 4, 1, "span", 85)(95, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_95_Template, 4, 1, "span", 85)(96, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_96_Template, 4, 1, "span", 86)(97, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_97_Template, 5, 2, "span", 86)(98, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_98_Template, 4, 1, "span", 87)(99, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_99_Template, 4, 1, "span", 87)(100, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_100_Template, 4, 1, "span", 87);
    \u0275\u0275elementEnd();
    \u0275\u0275template(101, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_101_Template, 6, 1, "div", 78)(102, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_102_Template, 1, 6, "project-flow-otp-email-editor", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(103, "section", 66)(104, "header", 67)(105, "div")(106, "h2", 68);
    \u0275\u0275text(107);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "p", 69);
    \u0275\u0275text(109);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(110, "button", 70);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Template_button_click_110_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(2));
    });
    \u0275\u0275elementStart(111, "mat-icon", 71);
    \u0275\u0275text(112, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(113);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(114, "div", 82)(115, "span", 87)(116, "mat-icon", 89);
    \u0275\u0275text(117, "replay");
    \u0275\u0275elementEnd();
    \u0275\u0275text(118);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(119, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_For_120_Template, 4, 2, "span", 86, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(121, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_121_Template, 4, 1, "span", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275template(122, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_122_Template, 5, 2, "div", 90);
    \u0275\u0275elementStart(123, "div", 91);
    \u0275\u0275template(124, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_124_Template, 2, 1, "p", 77)(125, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_125_Template, 2, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(126, "section", 66)(127, "header", 67)(128, "div")(129, "h2", 68);
    \u0275\u0275text(130);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(131, "p", 69);
    \u0275\u0275text(132);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(133, "button", 70);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Template_button_click_133_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(3));
    });
    \u0275\u0275elementStart(134, "mat-icon", 71);
    \u0275\u0275text(135, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(136);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(137, "div", 92)(138, "span", 87)(139, "mat-icon", 89);
    \u0275\u0275text(140, "replay");
    \u0275\u0275elementEnd();
    \u0275\u0275text(141);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(142, "div", 93)(143, "div", 94)(144, "div", 95)(145, "span", 96);
    \u0275\u0275text(146);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(147, "span", 97);
    \u0275\u0275text(148);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(149, "div", 98);
    \u0275\u0275element(150, "div", 99);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(151, "div", 94)(152, "div", 95)(153, "span", 96);
    \u0275\u0275text(154);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(155, "span", 97);
    \u0275\u0275text(156);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(157, "div", 98);
    \u0275\u0275element(158, "div", 99);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(159, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_159_Template, 32, 9, "section", 66)(160, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_160_Template, 20, 8, "section", 66);
    \u0275\u0275elementStart(161, "section", 66)(162, "header", 67)(163, "div")(164, "h2", 68);
    \u0275\u0275text(165);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(166, "p", 69);
    \u0275\u0275text(167);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(168, "button", 70);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Template_button_click_168_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(4));
    });
    \u0275\u0275elementStart(169, "mat-icon", 71);
    \u0275\u0275text(170, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(171);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(172, "div", 72)(173, "div", 73)(174, "span", 74);
    \u0275\u0275text(175);
    \u0275\u0275elementEnd();
    \u0275\u0275template(176, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_176_Template, 6, 2, "div", 100)(177, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_177_Template, 2, 1, "span", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(178, "div", 73)(179, "span", 74);
    \u0275\u0275text(180);
    \u0275\u0275elementEnd();
    \u0275\u0275template(181, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_181_Template, 2, 1, "code", 101)(182, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_182_Template, 2, 1, "span", 77);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(183, "div", 102)(184, "span", 87)(185, "mat-icon", 89);
    \u0275\u0275text(186, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275text(187);
    \u0275\u0275elementEnd();
    \u0275\u0275template(188, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_188_Template, 5, 1, "span", 87);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(189, "section", 66)(190, "header", 67)(191, "div")(192, "h2", 68);
    \u0275\u0275text(193);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(194, "p", 69);
    \u0275\u0275text(195);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(196, "button", 70);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Template_button_click_196_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(5));
    });
    \u0275\u0275elementStart(197, "mat-icon", 71);
    \u0275\u0275text(198, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(199);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(200, "div", 72)(201, "div", 103)(202, "p", 74);
    \u0275\u0275text(203);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(204, "div", 104);
    \u0275\u0275template(205, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_205_Template, 1, 1, "img", 105)(206, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_206_Template, 2, 1, "span", 106);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(207, "div", 103)(208, "p", 74);
    \u0275\u0275text(209);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(210, "div", 104);
    \u0275\u0275template(211, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_211_Template, 1, 1, "img", 105)(212, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_212_Template, 2, 1, "span", 106);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(213, "div", 107);
    \u0275\u0275repeaterCreate(214, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_For_215_Template, 6, 4, "div", 108, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(216, "section", 66)(217, "h2", 109);
    \u0275\u0275text(218);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(219, "p", 69);
    \u0275\u0275text(220);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(221, "div", 110)(222, "div", 111)(223, "div", 13)(224, "p", 112);
    \u0275\u0275text(225);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(226, "code", 113);
    \u0275\u0275text(227);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(228, "button", 41);
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Template_button_click_228_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue(ctx_r1.project()._id, $event));
    });
    \u0275\u0275element(229, "mat-icon", 42);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(230, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_230_Template, 8, 3, "div", 111);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(231, "p", 114);
    \u0275\u0275text(232);
    \u0275\u0275elementStart(233, "a", 44);
    \u0275\u0275text(234);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(235, "section", 66)(236, "header", 115)(237, "div", 116)(238, "div", 117);
    \u0275\u0275element(239, "mat-icon", 118);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(240, "div")(241, "div", 100)(242, "h2", 68);
    \u0275\u0275text(243);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(244, "span", 119);
    \u0275\u0275text(245);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(246, "p", 120);
    \u0275\u0275text(247);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(248, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_248_Template, 4, 1, "button", 83);
    \u0275\u0275elementEnd();
    \u0275\u0275template(249, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_249_Template, 100, 35, "div", 121)(250, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Conditional_250_Template, 17, 10, "div", 121);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_17_0;
    let tmp_18_0;
    let tmp_19_0;
    let tmp_23_0;
    let tmp_24_0;
    let tmp_54_0;
    let tmp_75_0;
    let tmp_101_0;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const brand_r50 = \u0275\u0275storeLet(ctx_r1.brandingPreview());
    \u0275\u0275advance();
    const basic_r51 = \u0275\u0275storeLet(ctx_r1.basicPreview());
    \u0275\u0275advance();
    const signUp_r52 = \u0275\u0275storeLet(ctx_r1.signUpPreview());
    \u0275\u0275advance();
    const docs_r53 = \u0275\u0275storeLet(ctx_r1.documentsPreview());
    const liveness_r54 = ctx_r1.livenessPreview();
    \u0275\u0275advance(2);
    const reps_r55 = \u0275\u0275storeLet(ctx_r1.representativesPreview());
    \u0275\u0275advance();
    const integ_r56 = \u0275\u0275storeLet(ctx_r1.integrationsPreview());
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background", "linear-gradient(90deg, " + brand_r50.buttonColor + ", " + brand_r50.backgroundColor + ")");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background-color", brand_r50.logo ? brand_r50.imageBackgroundColor : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(brand_r50.logo ? 13 : 14);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.project().name || t_r3("smartEnrollProjects.detail.untitledProject"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.summary.target." + ctx_r1.target()), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.project().updatedAt ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ((tmp_17_0 = ctx_r1.flow()) == null ? null : tmp_17_0.status) === "active" ? "bg-emerald-50 text-emerald-700 ring-emerald-200/90 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/70" : "bg-indigo-50 text-indigo-700 ring-indigo-200/90 dark:bg-indigo-950/60 dark:text-indigo-300 dark:ring-indigo-800/70");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ((tmp_18_0 = ctx_r1.flow()) == null ? null : tmp_18_0.status) === "active" ? "bg-emerald-500" : "bg-indigo-500");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_19_0 = ctx_r1.flowStatusKey()) ? 24 : 25, tmp_19_0);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background-color", brand_r50.buttonColor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.brand.editBrand"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.swatchEntries());
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_23_0 = ctx_r1.liveEnrollmentUrl()) ? 33 : -1, tmp_23_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_24_0 = ctx_r1.funnel()) ? 34 : -1, tmp_24_0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.steps.basic_setup"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.basic.subtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.editSection"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.basic.name"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", basic_r51.name || t_r3("smartEnrollProjects.detail.noValue"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.basic.contactEmail"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", basic_r51.contactEmail || t_r3("smartEnrollProjects.detail.noValue"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.basic.defaultLanguage"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", basic_r51.defaultLanguage || "en", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.basic.privacyUrl"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(basic_r51.privacyUrl ? 65 : 66);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.basic.termsUrl"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(basic_r51.termsAndConditionsUrl ? 70 : 71);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.basic.allowedCountries"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(basic_r51.allowedCountries.length ? 75 : 76);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(basic_r51.dpo ? 77 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.steps.signup_form"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.signup.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(signUp_r52.email && signUp_r52.emailGateway === "mailgun" ? 86 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.editSection"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.summary.target." + signUp_r52.target), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(signUp_r52.target === "personal" && signUp_r52.fullName ? 94 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(signUp_r52.target === "business" && signUp_r52.businessBasicInfo ? 95 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(signUp_r52.email ? 96 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(signUp_r52.phone ? 97 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(signUp_r52.address ? 98 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(signUp_r52.showTermsAndConditions ? 99 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(signUp_r52.showPrivacyNotice ? 100 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(signUp_r52.target === "personal" && signUp_r52.additionalFields.length ? 101 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.showOtpEmailEditor() && ((tmp_54_0 = ctx_r1.flow()) == null ? null : tmp_54_0._id) ? 102 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", docs_r53.target === "business" ? t_r3("smartEnrollProjects.setup.steps.business") : t_r3("smartEnrollProjects.setup.steps.documents"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.documents.subtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.editSection"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.documents.attempts", \u0275\u0275pureFunction1(109, _c1, docs_r53.attemptLimit)), " ");
    \u0275\u0275advance();
    \u0275\u0275repeater(docs_r53.verificationMethods);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(docs_r53.screening ? 121 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(docs_r53.screening ? 122 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(docs_r53.countries.length === 0 ? 124 : 125);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.steps.liveness"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.liveness.subtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.editSection"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.documents.attempts", \u0275\u0275pureFunction1(111, _c1, liveness_r54.attemptLimit)), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.liveness.thresholds.minScore"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", liveness_r54.minScore, "% ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", liveness_r54.minScore, "%");
    \u0275\u0275property("ngClass", ctx_r1.scoreBarClass(liveness_r54.minScore));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.liveness.thresholds.compareMinScore"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", liveness_r54.compareMinScore, "% ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", liveness_r54.compareMinScore, "%");
    \u0275\u0275property("ngClass", ctx_r1.scoreBarClass(liveness_r54.compareMinScore));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_75_0 = ctx_r1.humanAuthnPreview()) ? 159 : -1, tmp_75_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(reps_r55 ? 160 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.steps.integrations"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.integrations.subtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.editSection"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.integrations.redirect.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(integ_r56.redirectUrl ? 176 : 177);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.integrations.webhook.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(integ_r56.webhook ? 181 : 182);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", integ_r56.source === "API" ? t_r3("smartEnrollProjects.setup.integrations.source.api") : t_r3("smartEnrollProjects.setup.integrations.source.none"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(integ_r56.source === "API" && integ_r56.apiUrl ? 188 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.brand.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.brand.subtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.editSection"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.brand.logo"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", brand_r50.imageBackgroundColor);
    \u0275\u0275advance();
    \u0275\u0275conditional(brand_r50.logo ? 205 : 206);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.brand.image"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", brand_r50.imageBackgroundColor);
    \u0275\u0275advance();
    \u0275\u0275conditional(brand_r50.image ? 211 : 212);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.swatchEntries());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.sectionApi"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.apiIntro"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.projectId"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.project()._id);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartEnrollProjects.detail.copy"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_101_0 = ctx_r1.flow()) ? 230 : -1, tmp_101_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.documentation"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.docsUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.detail.viewDocs"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.applyToAllBadge"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.retention.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.editingRetention() ? 248 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.editingRetention() ? 249 : 250);
  }
}
function ProjectDetailComponent_ng_container_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_0_Template, 23, 11, "div", 33)(1, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_1_Template, 8, 3, "div", 33)(2, ProjectDetailComponent_ng_container_0_Conditional_31_Conditional_2_Template, 251, 113, "div", 34);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.section() === "api" ? 0 : ctx_r1.section() ? 1 : 2);
  }
}
function ProjectDetailComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "header", 2)(3, "div", 3)(4, "nav", 4)(5, "a", 5);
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
    \u0275\u0275listener("click", function ProjectDetailComponent_ng_container_0_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.section() ? ctx_r1.clearSection() : ctx_r1.goToList());
    });
    \u0275\u0275elementStart(16, "mat-icon", 12);
    \u0275\u0275text(17, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 13)(19, "div", 14)(20, "h1", 15);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, ProjectDetailComponent_ng_container_0_Conditional_22_Template, 4, 7)(23, ProjectDetailComponent_ng_container_0_Conditional_23_Template, 3, 1, "span", 16)(24, ProjectDetailComponent_ng_container_0_Conditional_24_Template, 2, 0, "span", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, ProjectDetailComponent_ng_container_0_Conditional_25_Template, 6, 3, "div", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(26, ProjectDetailComponent_ng_container_0_Conditional_26_Template, 16, 3, "div", 19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "main", 20)(28, "div", 21);
    \u0275\u0275template(29, ProjectDetailComponent_ng_container_0_Conditional_29_Template, 2, 0, "div", 22)(30, ProjectDetailComponent_ng_container_0_Conditional_30_Template, 3, 3, "div", 23)(31, ProjectDetailComponent_ng_container_0_Conditional_31_Template, 3, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_8_0;
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3(ctx_r1.sectionTitleKey()));
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", ctx_r1.section() ? t_r3("smartEnrollProjects.detail.backToOverview") : t_r3("smartEnrollProjects.backToList"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ((tmp_5_0 = ctx_r1.project()) == null ? null : tmp_5_0.name) || ((tmp_5_0 = ctx_r1.project()) == null ? null : tmp_5_0._id), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.project() ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isV2() ? 23 : ctx_r1.project() ? 24 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.project()) == null ? null : tmp_8_0._id) ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.project() && !ctx_r1.loading() && !ctx_r1.section() ? 26 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.loading() ? 29 : ctx_r1.errorKey() ? 30 : ctx_r1.project() ? 31 : -1);
  }
}
var FUNNEL_STEP_LABELS = /* @__PURE__ */ new Set([
  "1",
  "not_started",
  "instructions",
  "signUpForm",
  "basicInformation",
  "document",
  "liveness",
  "form",
  "end",
  "skipKYC"
]);
var ProjectDetailComponent = class _ProjectDetailComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._projectsService = inject(SmartEnrollProjectsService);
    this._retention = inject(DataRetentionService);
    this._clipboard = inject(Clipboard);
    this._transloco = inject(TranslocoService);
    this._snackBar = inject(MatSnackBar);
    this.project = signal(null);
    this.incompleteWizard = computed(() => isIncompleteSmartAccessWizard(this.project(), 6));
    this.loading = signal(true);
    this.errorKey = signal(null);
    this.section = signal(null);
    this.showOtpEmailEditor = signal(false);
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
    this.funnel = signal(null);
    this.funnelMetrics = computed(() => summarizeFunnelMetrics(this.funnel()));
    this.copiedLiveUrl = signal(false);
    this.copiedProjectId = signal(false);
    this.flow = computed(() => {
      const p = this.project();
      return p ? pickPrimaryEnrollFlow(p) : null;
    });
    this.modeBadge = computed(() => {
      const p = this.project();
      return p ? resolveEnrollModeBadge(p) : "full_kyc";
    });
    this.isActiveUser = computed(() => {
      const p = this.project();
      return p ? isActiveUserHumanId(p) : false;
    });
    this.humanAuthnPreview = computed(() => {
      const f = this.flow();
      if (!f)
        return null;
      const isLegacy = f.type === "humanAuthn";
      const isEnabled = isLegacy || Boolean(f.humanAuthn?.enabled);
      if (!isEnabled)
        return null;
      const ha = f.humanAuthn ?? {};
      const score = Math.round(calibrateArcFaceCompareThreshold(ha.compareMinScore, 0.75) * 100);
      return {
        isLegacy,
        mode: ha.mode || "standard",
        tolerance: ha.tolerance || "REGULAR",
        compareMinScore: score,
        livenessAtCreation: ha.livenessAtCreation !== false,
        outputFormat: ha.outputFormat || "string",
        publicDataKeys: Array.isArray(ha.publicDataKeys) ? ha.publicDataKeys : ["fullName", "email", "phone", "documentNumber"],
        storageProvider: f.storage?.provider || "ipfs"
      };
    });
    this.isV2 = computed(() => this.flow()?.type === "humanAuthn" || Boolean(this.flow()?.humanAuthn?.enabled) || readEnrollmentClient(this.flow()) === "v2");
    this.verifyStyleLabel = computed(() => {
      const style = readVerifyStyle(this.flow());
      if (!style)
        return null;
      const labels = VERIFY_STYLE_LABELS[style];
      if (!labels)
        return style.toUpperCase();
      const lang = (this._transloco?.getActiveLang() || "es").toLowerCase();
      return lang.startsWith("es") ? labels.es : labels.en;
    });
    this.liveEnrollmentUrl = computed(() => {
      const p = this.project();
      if (!p?._id)
        return "";
      const base = (environment.kycBaseUrl ?? "").replace(/\/+$/, "");
      const f = this.flow();
      const isHumanIdFlow = f?.type === "humanAuthn" || Boolean(f?.humanAuthn?.enabled);
      const segment = isHumanIdFlow ? "verify" : enrollmentSegment(readEnrollmentClient(f));
      return `${base}/${segment}/${p._id}`;
    });
    this.target = computed(() => {
      const t = this.flow()?.target ?? this.project()?.target;
      return t === "business" ? "business" : "personal";
    });
    this.basicPreview = computed(() => {
      const p = this.project();
      return {
        name: p?.name ?? "",
        contactEmail: p?.contactEmail ?? "",
        defaultLanguage: p?.defaultLanguage ?? "en",
        allowedCountries: p?.allowedCountries ?? [],
        privacyUrl: p?.privacyUrl ?? "",
        termsAndConditionsUrl: p?.termsAndConditionsUrl ?? "",
        dpo: p?.dataProtection ?? null
      };
    });
    this.signUpPreview = computed(() => {
      const f = this.flow();
      const sf = f?.signUpForm ?? f?.onboardingSettings?.signUpForm ?? {};
      let fullNameStyle = sf["fullNameStyle"];
      if (!fullNameStyle) {
        if (sf["firstName"] && sf["lastName"]) {
          fullNameStyle = "separate";
        } else if (sf["fullName"]) {
          fullNameStyle = "together";
        }
      }
      const businessBasicInfoStyle = sf["businessBasicInfoStyle"];
      return {
        target: this.target(),
        fullName: !!(sf["fullName"] || sf["firstName"] || sf["lastName"]),
        fullNameStyle,
        businessBasicInfo: !!sf["businessBasicInfo"],
        businessBasicInfoStyle,
        email: !!sf["email"],
        emailGateway: sf["emailGateway"] ?? "none",
        phone: !!sf["phone"],
        phoneGateway: sf["phoneGateway"] ?? "none",
        countryCode: sf["countryCode"] ?? "",
        additionalFields: sf["additionalFields"] ?? sf["extraFields"] ?? [],
        address: !!sf["address"],
        showTermsAndConditions: !!sf["showTermsAndConditions"],
        showPrivacyNotice: !!sf["showPrivacyNotice"]
      };
    });
    this.documentsPreview = computed(() => {
      const f = this.flow();
      const target = this.target();
      const docsV3 = target === "business" ? f?.business : f?.documents;
      const isV3 = !!docsV3 && Object.keys(docsV3).length > 0;
      let attemptLimit = 3;
      let verificationMethods = [];
      let screening = false;
      let informationVerification = false;
      let criminalHistoryVerification = false;
      let criminalEndpoints = [];
      let countries = [];
      if (isV3) {
        const docs = docsV3 ?? {};
        attemptLimit = docs["attemptLimit"] ?? 3;
        verificationMethods = docs["verificationMethods"] ?? [];
        screening = !!docs["screening"];
        informationVerification = !!docs["informationVerification"];
        criminalHistoryVerification = !!docs["criminalHistoryVerification"];
        criminalEndpoints = docs["criminalHistoryVerificationEndpoints"] ?? [];
        const documentTypes = docs["documentTypes"] ?? [];
        countries = documentTypes.map((dt) => {
          const configurations = dt["configurations"] ?? [];
          return {
            country: dt["country"] ?? "",
            activeCategories: configurations.filter((c) => !!c["active"]).map((c) => {
              const templates = c["documentTemplates"] ?? [];
              return {
                documentCategory: c["documentCategory"] ?? "",
                templates: templates.filter((tpl) => !!tpl["promptTemplate"]).length
              };
            })
          };
        });
      } else {
        const docV2 = f?.onboardingSettings?.["document"] ?? {};
        attemptLimit = docV2["maxAttempts"] ?? 3;
        const uploadAllowed = docV2["uploadDocumentAllowed"] !== false;
        const scanAllowed = docV2["scanDocumentAllowed"] !== false;
        if (uploadAllowed)
          verificationMethods.push("upload");
        if (scanAllowed)
          verificationMethods.push("scan");
        informationVerification = !!docV2["verifyNames"];
        criminalHistoryVerification = !!docV2["verifyCriminalHistory"];
        screening = informationVerification || criminalHistoryVerification;
        criminalEndpoints = docV2["criminalEndpoints"] ?? [];
        const activeCategories = [];
        if (!!docV2["useGovernmentID"]) {
          activeCategories.push({ documentCategory: "government_id", templates: 0 });
        }
        if (!!docV2["usePassport"]) {
          activeCategories.push({ documentCategory: "passport", templates: 0 });
        }
        if (!!docV2["useLicense"]) {
          activeCategories.push({ documentCategory: "license", templates: 0 });
        }
        const countriesList = this.project()?.allowedCountries ?? [];
        if (countriesList.length > 0) {
          countries = countriesList.map((c) => ({
            country: c,
            activeCategories
          }));
        } else {
          countries = [
            {
              country: "Global",
              activeCategories
            }
          ];
        }
      }
      return {
        target,
        attemptLimit,
        verificationMethods,
        screening,
        informationVerification,
        criminalHistoryVerification,
        criminalEndpoints,
        countries
      };
    });
    this.livenessPreview = computed(() => {
      const f = this.flow();
      const isV3 = !!f?.liveness || f?.type === "humanAuthn";
      const pct = (v) => {
        if (typeof v === "number") {
          return v > 1 ? Math.round(v) : Math.round(v * 100);
        }
        return 0;
      };
      if (isV3) {
        const liveness = f?.liveness ?? {};
        const rawCompareMin = liveness["compareMinScore"] ?? f?.humanAuthn?.compareMinScore;
        return {
          kycType: liveness["kycType"] ?? "traditional",
          attemptLimit: liveness["attemptLimit"] ?? 3,
          minScore: pct(liveness["minScore"] ?? 0.65),
          compareMinScore: rawCompareMin != null ? pct(calibrateArcFaceCompareThreshold(rawCompareMin)) : 0,
          searchMinScore: pct(liveness["searchMinScore"]),
          searchMode: liveness["searchMode"] ?? "FAST"
        };
      } else {
        const livenessV2 = f?.onboardingSettings?.["liveness"] ?? {};
        const docV2 = f?.onboardingSettings?.["document"] ?? {};
        const rawCompareMin = docV2["compareMinScore"];
        return {
          kycType: "traditional",
          attemptLimit: livenessV2["maxAttempts"] ?? 3,
          minScore: pct(livenessV2["livenessMinScore"]),
          compareMinScore: rawCompareMin != null ? pct(calibrateArcFaceCompareThreshold(rawCompareMin)) : 0,
          searchMinScore: pct(livenessV2["searchMinScore"]),
          searchMode: livenessV2["searchMode"] ?? "FAST"
        };
      }
    });
    this.representativesPreview = computed(() => {
      if (this.target() !== "business")
        return null;
      const r = this.flow()?.representatives ?? {};
      return {
        minRepresentatives: r["minRepresentatives"] ?? 1,
        maxRepresentatives: r["maxRepresentatives"] ?? 1,
        notificationType: r["notificationType"] ?? "email"
      };
    });
    this.integrationsPreview = computed(() => {
      const i = this.flow()?.integrations ?? {};
      return {
        redirectUrl: i["redirectUrl"] ?? "",
        webhook: i["webhook"] ?? "",
        source: i["source"] ?? "NONE",
        apiUrl: i["apiUrl"] ?? ""
      };
    });
    this.brandingPreview = computed(() => {
      const b = this.project()?.branding ?? {};
      return {
        logo: b.logo,
        image: b.image,
        titleColor: b.titleColor || "#0f172a",
        textColor: b.textColor || b.txtColor || "#475569",
        buttonColor: b.buttonColor || "#2563eb",
        buttonTextColor: b.buttonTextColor || b.buttonTxtColor || "#ffffff",
        backgroundColor: b.backgroundColor || b.bgColor || "#ffffff",
        imageBackgroundColor: b.imageBackgroundColor || "#ffffff"
      };
    });
    this.swatchEntries = computed(() => {
      const b = this.brandingPreview();
      return [
        { key: "titleColor", labelKey: "smartEnrollProjects.setup.ui.colors.title", value: b.titleColor },
        { key: "textColor", labelKey: "smartEnrollProjects.setup.ui.colors.text", value: b.textColor },
        { key: "buttonColor", labelKey: "smartEnrollProjects.setup.ui.colors.button", value: b.buttonColor },
        { key: "buttonTextColor", labelKey: "smartEnrollProjects.setup.ui.colors.buttonText", value: b.buttonTextColor },
        { key: "backgroundColor", labelKey: "smartEnrollProjects.setup.ui.colors.background", value: b.backgroundColor },
        { key: "imageBackgroundColor", labelKey: "smartEnrollProjects.setup.ui.colors.imageBackground", value: b.imageBackgroundColor }
      ];
    });
    this.otpEmailBranding = computed(() => {
      const b = this.brandingPreview();
      return {
        logo: b.logo,
        name: this.project()?.name,
        buttonColor: b.buttonColor,
        buttonTextColor: b.buttonTextColor
      };
    });
  }
  ngOnInit() {
    const id = this._route.snapshot.paramMap.get("projectId");
    if (!id) {
      this.goToList();
      return;
    }
    this._sectionSub = this._route.queryParamMap.pipe(map((q) => q.get("section"))).subscribe((s) => this.section.set(s));
    this._loadProject(id);
  }
  _loadProject(id) {
    this.loading.set(true);
    this.errorKey.set(null);
    this._projectsService.getProjectFunnel(id).subscribe((funnel) => this.funnel.set(funnel));
    this._projectsService.getProject(id).subscribe({
      next: (p) => {
        this.project.set(p);
        this.loading.set(false);
        if (!p)
          this.errorKey.set("smartEnrollProjects.projectNotFound");
      },
      error: () => {
        this.errorKey.set("smartEnrollProjects.loadError");
        this.loading.set(false);
      }
    });
  }
  ngOnDestroy() {
    this._sectionSub?.unsubscribe();
  }
  goToList() {
    this._router.navigate(["/smart-enroll/projects"]);
  }
  goToRecords(step) {
    const id = this.project()?._id;
    if (!id)
      return;
    const filter = step === "not_started" ? "1" : step;
    this._router.navigate(["/smart-enroll/projects", id, "records"], {
      queryParams: filter ? { step: filter } : {}
    });
  }
  goToRecordsByStatus(status) {
    const id = this.project()?._id;
    if (!id)
      return;
    this._router.navigate(["/smart-enroll/projects", id, "records"], {
      queryParams: status && status !== "all" ? { status } : {}
    });
  }
  statusTone(status) {
    return resolveStatusTone(status);
  }
  copyLiveEnrollmentUrl() {
    const url = this.liveEnrollmentUrl();
    if (!url)
      return;
    this._clipboard.copy(url);
    this.copiedLiveUrl.set(true);
    setTimeout(() => this.copiedLiveUrl.set(false), 1800);
  }
  copyProjectId() {
    const id = this.project()?._id;
    if (!id)
      return;
    this._clipboard.copy(id);
    this.copiedProjectId.set(true);
    setTimeout(() => this.copiedProjectId.set(false), 1800);
  }
  openLiveEnrollment() {
    const url = this.liveEnrollmentUrl();
    if (!url || typeof window === "undefined")
      return;
    window.open(url, "_blank", "noopener,noreferrer");
  }
  /** Translation key for a step value, falling back to the raw value when it is unknown. */
  stepLabelKey(step) {
    return FUNNEL_STEP_LABELS.has(step) ? `smartEnrollProjects.step.${step}` : "";
  }
  /**
   * Share of the project's registrations sitting in a bucket, as a bar width.
   * Relative to the largest bucket rather than the total, so small buckets stay visible.
   */
  funnelBarWidth(count, buckets) {
    const largest = Math.max(...buckets.map((bucket) => bucket.count), 0);
    return largest > 0 ? Math.max(Math.round(count / largest * 100), 2) : 0;
  }
  /**
   * Translated label for a failure reason bucket.
   *
   * The raw `failedReason` can be an upstream message carrying internal paths, so the funnel
   * shows the same vetted labels as the record detail rather than the stored string.
   */
  documentFailureLabelKey(reason) {
    return `smartEnrollProjects.recordDetail.documentFailedReason.${documentFailureReasonKey(reason)}`;
  }
  /** Translated label for a liveness failure reason bucket. */
  livenessFailureLabelKey(reason) {
    return `smartEnrollProjects.recordDetail.biometricReason.${livenessFailureReasonKey(reason)}`;
  }
  flowStatusKey() {
    return flowStatusTranslationKey(this.flow()?.status, "smartEnrollProjects.list");
  }
  isNumericStep(step) {
    return isNumericStepValue(step);
  }
  /** Percentage of all registrations, for the label beside the count. */
  funnelShare(count) {
    const total = this.funnel()?.total ?? 0;
    return total > 0 ? Math.round(count / total * 100) : 0;
  }
  goToStaff() {
    const id = this.project()?._id;
    if (!id)
      return;
    this._router.navigate(["/smart-enroll/projects", id, "staff"]);
  }
  openSetup(step = 0) {
    const id = this.project()?._id;
    if (!id)
      return;
    this._router.navigate(["/smart-enroll/projects", id, "setup", step]);
  }
  continueSetup() {
    this.openSetup(resumeStepIndex(this.project(), 6));
  }
  clearSection() {
    const id = this.project()?._id;
    if (!id)
      return;
    this._router.navigate(["/smart-enroll/projects", id], { queryParams: {} });
  }
  sectionTitleKey() {
    const s = this.section();
    const mapKeys = {
      signup: "smartEnrollProjects.detail.sectionSignup",
      documents: "smartEnrollProjects.detail.sectionDocuments",
      liveness: "smartEnrollProjects.detail.sectionLiveness",
      api: "smartEnrollProjects.detail.sectionApi"
    };
    return s ? mapKeys[s] ?? "smartEnrollProjects.detailTitle" : "smartEnrollProjects.detailTitle";
  }
  clientId(project) {
    if (!project?.client)
      return null;
    return typeof project.client === "string" ? project.client : project.client._id;
  }
  docsUrl() {
    const lang = this._transloco.getActiveLang();
    const useEn = lang === "fr" || lang !== "es";
    return useEn ? "https://docs.verifik.co/smartenroll" : "https://docs.verifik.co/verifik-es/smartenroll";
  }
  copyValue(value, event) {
    event?.stopPropagation();
    if (value)
      this._clipboard.copy(value);
  }
  formatDate(date) {
    if (!date)
      return "\u2014";
    return DateTime.fromISO(date).toFormat("MMM dd, yyyy HH:mm");
  }
  /** Tailwind class for the colored bar in the liveness card. */
  scoreBarClass(percent) {
    return thresholdScoreBarClass(percent);
  }
  /**
   * Friendly label for a criminal-history endpoint identifier.
   * `local_api` is translated; `world_api_*` codes map to the agency's
   * proper-case name; anything else falls back to the raw code.
   */
  criminalEndpointLabel(value) {
    if (value === "local_api") {
      return this._transloco.translate("smartEnrollProjects.setup.documents.screening.localApi");
    }
    const map2 = {
      world_api_interpol: "Interpol",
      world_api_fbi: "FBI",
      world_api_dea: "DEA",
      world_api_europol: "Europol",
      world_api_ofac: "OFAC",
      world_api_onu: "ONU",
      world_api_csl: "CSL",
      world_api_dss_most_wanted: "DSS Most Wanted",
      world_api_us_terrorists: "US Terrorist Exclusion",
      world_api_secret_service: "Secret Service",
      world_api_sec: "SEC Sanctions",
      world_api_health_exclusions: "HHS Health Exclusions",
      world_api_cia_world_leaders: "World Leaders (PEP)",
      world_api_eu_terrorists: "EU Terrorists",
      world_api_eu_fsf: "EU Financial Sanctions (FSF)",
      world_api_ofsi: "UK OFSI Sanctions",
      world_api_world_bank: "World Bank Debarred",
      world_api_iadb: "IADB Sanctions",
      world_api_offshore_leaks: "Offshore Leaks",
      colombia_api_inpec: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.colombia.inpec.title"),
      colombia_api_identity_lookup_procuraduria: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.colombia.procuraduria.title"),
      colombia_api_police_rnmc: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.colombia.rnmc.title"),
      colombia_special_api_police_identity_lookup: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.colombia.police.title"),
      colombia_api_jcc_sanctions: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.colombia.jccSanctions.title"),
      colombia_api_paco_sanctions: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.colombia.pacoSanctions.title"),
      colombia_api_rama_jepms: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.colombia.ramaJepms.title"),
      colombia_api_adverse_media: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.colombia.adverseMedia.title"),
      colombia_api_sicaac_cases: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.colombia.sicaacCases.title"),
      colombia_api_sicaac_insolvency: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.colombia.sicaacInsolvency.title"),
      peru_api_pep: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.peru.pep.title"),
      brazil_api_pep: this._transloco.translate("smartEnrollProjects.setup.documents.screening.checks.brazil.pep.title")
    };
    return map2[value] ?? value;
  }
  toggleOtpEmailEditor() {
    this.showOtpEmailEditor.update((v) => !v);
  }
  closeOtpEmailEditor() {
    this.showOtpEmailEditor.set(false);
  }
  onOtpEmailSaved() {
    const id = this.project()?._id;
    if (!id)
      return;
    this._projectsService.getProject(id).subscribe({
      next: (p) => this.project.set(p)
    });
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
    return getRetentionModeLabel(this._transloco.translate.bind(this._transloco), mode);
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
    this._projectsService.updateProject(id, { dataRetention: payload }).subscribe({
      next: (res) => {
        this.savingRetention.set(false);
        this.editingRetention.set(false);
        this._retention.forgetProjectRetention(id);
        this._applySavedProject(id, res?.data);
        this._snackBar.open(this._transloco.translate("smartEnrollProjects.detail.retention.savedSuccess"), void 0, {
          duration: 3e3
        });
      },
      error: () => {
        this.savingRetention.set(false);
        this._snackBar.open(this._transloco.translate("smartEnrollProjects.detail.retention.saveError"), void 0, {
          duration: 4e3
        });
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
    this._projectsService.getProject(id).subscribe((project) => {
      if (project)
        this.project.set(project);
    });
  }
  static {
    this.\u0275fac = function ProjectDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProjectDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProjectDetailComponent, selectors: [["project-detail"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#F6F7FB]", "dark:bg-gray-950"], [1, "border-b", "border-stone-200/80", "bg-white/95", "px-5", "py-5", "backdrop-blur-sm", "dark:border-gray-800", "dark:bg-gray-950/95", "md:px-8", "md:py-6"], [1, "mx-auto", "max-w-6xl"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-stone-600", "underline-offset-4", "transition-colors", "hover:text-stone-900", "hover:underline", "dark:text-stone-400", "dark:hover:text-white"], ["svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-1.5", "text-stone-400"], ["routerLink", "/smart-enroll/projects", 1, "cursor-pointer", "text-stone-600", "underline-offset-4", "transition-colors", "hover:text-stone-900", "hover:underline", "dark:text-stone-400", "dark:hover:text-white"], [1, "cursor-default", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "lg:flex-nowrap"], [1, "flex", "min-w-0", "flex-1", "items-center", "gap-3"], ["type", "button", 1, "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-stone-200/90", "bg-white", "text-stone-600", "shadow-xs", "transition-colors", "hover:border-stone-300", "hover:bg-stone-50", "hover:text-stone-900", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-300", "dark:hover:bg-gray-800", "dark:hover:text-white", 3, "click"], [1, "!h-4.5", "!w-4.5", "!text-[18px]"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "truncate", "text-xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-2xl"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-emerald-500/30", "bg-emerald-50", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-emerald-700", "dark:border-emerald-500/40", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-stone-300", "bg-stone-100", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-stone-600", "dark:border-stone-700", "dark:bg-stone-800", "dark:text-stone-300"], [1, "mt-1", "flex", "items-center", "gap-2"], [1, "flex", "shrink-0", "flex-wrap", "items-center", "gap-2"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-8", "md:px-8", "md:py-10"], [1, "mx-auto", "w-full", "max-w-6xl"], [1, "flex", "justify-center", "py-20"], [1, "rounded-2xl", "border", "border-red-200/90", "bg-red-50/90", "p-4", "text-sm", "text-red-800", "dark:border-red-900/50", "dark:bg-red-950/40", "dark:text-red-300"], [1, "inline-flex", "items-center", "rounded-full", "border", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/40", "dark:text-emerald-300"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-md", "bg-stone-100/90", "px-2", "py-0.5", "font-mono", "text-[11px]", "text-stone-500", "transition-colors", "hover:bg-stone-200/80", "hover:text-stone-800", "dark:bg-gray-800/90", "dark:text-stone-400", "dark:hover:bg-gray-700", "dark:hover:text-stone-200", 3, "click"], [1, "!h-3", "!w-3", "!text-[12px]"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200/90", "bg-white", "px-3.5", "py-2", "text-xs", "font-semibold", "text-stone-700", "shadow-xs", "transition-colors", "hover:bg-stone-50", "hover:text-stone-900", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-stone-900", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-indigo-600", "dark:bg-indigo-600", "dark:hover:bg-indigo-500", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white"], ["diameter", "40"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "dark:border-gray-700", "dark:bg-gray-900/40", "md:p-8"], [1, "flex", "flex-col", "gap-6"], [1, "text-sm", "text-stone-600", "dark:text-stone-400"], [1, "mt-6", "space-y-4"], [1, "flex", "flex-col", "gap-2", "sm:flex-row", "sm:items-center", "sm:justify-between"], [1, "text-sm", "font-medium", "text-stone-700", "dark:text-stone-300"], [1, "flex", "min-w-0", "items-center", "gap-2", "rounded-xl", "bg-stone-100", "px-3", "py-2", "dark:bg-gray-800"], [1, "min-w-0", "flex-1", "break-all", "text-xs", "text-stone-800", "dark:text-stone-200"], ["mat-icon-button", "", "type", "button", 3, "click"], ["svgIcon", "mat_outline:content_copy", 1, "icon-size-5"], [1, "mt-6", "text-sm", "text-stone-600", "dark:text-stone-400"], ["target", "_blank", "rel", "noopener noreferrer", 1, "font-semibold", "text-primary-600", "hover:underline", 3, "href"], [1, "mt-8", "flex", "flex-wrap", "gap-2"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "rounded-xl", 3, "click"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", 3, "click"], [1, "mt-6", "flex", "flex-wrap", "gap-2"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/85", "bg-white", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900/90"], ["aria-hidden", "true", 1, "h-1", "w-full"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-5", "p-6"], [1, "flex", "min-w-0", "items-center", "gap-4"], [1, "flex", "h-14", "w-14", "shrink-0", "items-center", "justify-center", "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-stone-50", "shadow-xs", "dark:border-gray-700", "dark:bg-gray-800"], ["alt", "", 1, "h-full", "w-full", "object-contain", "p-1.5", 3, "src"], [1, "!h-6", "!w-6", "text-indigo-600", "dark:text-indigo-400"], [1, "truncate", "text-lg", "font-semibold", "leading-snug", "text-stone-900", "dark:text-white", "md:text-xl"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400", "sm:text-sm"], [1, "mt-2.5", "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-2.5", "py-0.5", "text-xs", "font-semibold", "ring-1", "ring-inset", 3, "ngClass"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-stone-200/90", "bg-white", "px-3", "py-0.5", "text-xs", "font-semibold", "text-stone-700", "shadow-xs", "transition-colors", "hover:border-indigo-300", "hover:bg-indigo-50/50", "hover:text-indigo-700", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:border-indigo-700", "dark:hover:text-indigo-300", 3, "click"], ["aria-hidden", "true", 1, "h-2.5", "w-2.5", "rounded-full", "ring-1", "ring-black/15", "dark:ring-white/25"], [1, "flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/80", "px-3", "py-2", "dark:border-gray-800", "dark:bg-gray-950/70"], [1, "h-5", "w-5", "rounded-full", "ring-1", "ring-black/20", "dark:ring-white/25", 3, "background-color", "matTooltip"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-t", "border-stone-100", "bg-stone-50/60", "px-6", "py-3", "dark:border-gray-800/80", "dark:bg-gray-950/40"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "mb-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-xs", "text-stone-500", "dark:text-stone-400"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full", 3, "click"], [1, "!h-4", "!w-4"], [1, "grid", "grid-cols-1", "gap-3", "md:grid-cols-2"], [1, "flex", "flex-col", "gap-1", "rounded-xl", "bg-stone-50", "px-3", "py-2", "dark:bg-gray-900/40"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "text-sm", "text-stone-800", "dark:text-stone-100"], ["target", "_blank", "rel", "noopener noreferrer", 1, "truncate", "text-sm", "text-primary-600", "hover:underline", 3, "href"], [1, "text-sm", "text-stone-500"], [1, "mt-4"], [1, "mt-2", "flex", "flex-wrap", "gap-1.5"], [1, "mt-1", "text-sm", "text-stone-500"], [1, "mt-4", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/60", "px-3", "py-3", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "flex", "flex-wrap", "gap-2"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-stone-900", "px-3", "py-1", "text-xs", "font-semibold", "text-white", "dark:bg-stone-200", "dark:text-stone-900"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-3", "py-1", "text-xs", "font-medium", "text-emerald-700", "dark:border-emerald-900", "dark:bg-emerald-950/40", "dark:text-emerald-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-blue-200", "bg-blue-50", "px-3", "py-1", "text-xs", "font-medium", "text-blue-700", "dark:border-blue-900", "dark:bg-blue-950/40", "dark:text-blue-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-stone-200", "bg-stone-50", "px-3", "py-1", "text-xs", "font-medium", "text-stone-700", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200"], [3, "flowId", "projectName", "branding", "emailTemplates", "emailTemplateDesign", "isTccOtpEmailClient"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "mt-3", "flex", "flex-wrap", "gap-1.5"], [1, "mt-4", "flex", "flex-col", "gap-2"], [1, "mb-4", "flex", "flex-wrap", "items-center", "gap-2"], [1, "flex", "flex-col", "gap-3"], [1, "flex", "flex-col", "gap-1"], [1, "flex", "items-baseline", "justify-between", "gap-2"], [1, "text-xs", "font-medium", "text-stone-600", "dark:text-stone-300"], [1, "font-mono", "text-sm", "font-semibold", "text-stone-900", "dark:text-stone-100"], [1, "h-2", "w-full", "overflow-hidden", "rounded-full", "bg-stone-100", "dark:bg-gray-800"], [1, "h-full", 3, "ngClass"], [1, "flex", "items-center", "gap-2"], [1, "truncate", "text-xs", "text-stone-800", "dark:text-stone-200"], [1, "mt-3", "flex", "flex-wrap", "gap-2"], [1, "flex", "flex-col", "gap-2", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50", "p-3", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "flex", "h-32", "items-center", "justify-center", "overflow-hidden", "rounded-lg"], ["alt", "", 1, "max-h-full", "max-w-full", "object-contain", 3, "src"], [1, "text-xs", "text-stone-500"], [1, "mt-4", "grid", "grid-cols-2", "gap-3", "sm:grid-cols-3", "md:grid-cols-6"], [1, "flex", "flex-col", "items-center", "gap-1", "rounded-xl", "border", "border-stone-200/80", "px-2", "py-3", "dark:border-gray-700"], [1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-4", "grid", "grid-cols-1", "gap-3", "md:grid-cols-2"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "bg-stone-100", "px-3", "py-2", "dark:bg-gray-800"], [1, "text-[11px]", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "block", "truncate", "text-xs", "text-stone-800", "dark:text-stone-200"], [1, "mt-4", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mb-5", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "flex", "items-start", "gap-3"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-blue-100", "bg-blue-50", "text-blue-600", "dark:border-blue-900/60", "dark:bg-blue-950/60", "dark:text-blue-300"], ["svgIcon", "heroicons_outline:shield-check", 1, "icon-size-5", "!text-current"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-blue-100", "bg-blue-50", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-blue-600", "dark:border-blue-800/60", "dark:bg-blue-950/60", "dark:text-blue-300"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "space-y-6"], [1, "h-5", "w-5", "rounded-full", "ring-1", "ring-black/20", "dark:ring-white/25", 3, "matTooltip"], [1, "flex", "min-w-0", "items-center", "gap-2", "text-xs"], [1, "!h-4", "!w-4", "shrink-0", "!text-[16px]", "text-indigo-600", "dark:text-indigo-400"], [1, "truncate", "font-mono", "text-stone-600", "dark:text-stone-300"], [1, "flex", "shrink-0", "items-center", "gap-1.5"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-semibold", "text-stone-700", "transition-colors", "hover:bg-stone-50", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "bg-stone-900", "px-2.5", "py-1", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-indigo-600", "dark:bg-indigo-600", "dark:hover:bg-indigo-500", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-white"], [1, "rounded-2xl", "border", "border-stone-200/85", "bg-white", "p-6", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900/90"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200/90", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-stone-700", "shadow-xs", "transition-colors", "hover:bg-stone-50", "hover:text-indigo-700", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "click"], [1, "mb-6", "grid", "grid-cols-2", "gap-2.5", "sm:grid-cols-4"], ["type", "button", 1, "flex", "flex-col", "rounded-xl", "border", "border-stone-100", "bg-stone-50/75", "p-3", "text-left", "transition-colors", "hover:border-stone-200", "hover:bg-stone-50", "dark:border-gray-800", "dark:bg-gray-950/60", "dark:hover:bg-gray-800/80", 3, "click"], [1, "h-3.5", "w-1", "rounded-full", "bg-blue-500"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], [1, "mt-1", "pl-3", "text-xl", "font-bold", "tabular-nums", "text-stone-900", "dark:text-white"], ["type", "button", 1, "flex", "flex-col", "rounded-xl", "border", "border-stone-100", "bg-stone-50/75", "p-3", "text-left", "transition-colors", "hover:border-emerald-200", "hover:bg-emerald-50/40", "dark:border-gray-800", "dark:bg-gray-950/60", "dark:hover:bg-emerald-950/25", 3, "click"], [1, "h-3.5", "w-1", "rounded-full", "bg-emerald-500"], [1, "mt-1", "flex", "items-baseline", "gap-1.5", "pl-3"], [1, "text-xl", "font-bold", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "text-xs", "font-semibold", "tabular-nums", "text-emerald-600", "dark:text-emerald-400"], ["type", "button", 1, "flex", "flex-col", "rounded-xl", "border", "border-stone-100", "bg-stone-50/75", "p-3", "text-left", "transition-colors", "hover:border-indigo-200", "hover:bg-indigo-50/40", "dark:border-gray-800", "dark:bg-gray-950/60", "dark:hover:bg-indigo-950/25", 3, "click"], [1, "h-3.5", "w-1", "rounded-full", "bg-indigo-500"], ["type", "button", 1, "flex", "flex-col", "rounded-xl", "border", "border-stone-100", "bg-stone-50/75", "p-3", "text-left", "transition-colors", "hover:border-rose-200", "hover:bg-rose-50/40", "dark:border-gray-800", "dark:bg-gray-950/60", "dark:hover:bg-rose-950/25", 3, "click"], [1, "h-3.5", "w-1", "rounded-full", "bg-rose-500"], [1, "grid", "grid-cols-1", "gap-6", "md:grid-cols-2"], [1, "mb-2.5", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-col", "gap-1.5"], ["type", "button", 1, "group", "flex", "flex-col", "gap-1.5", "rounded-xl", "px-3", "py-2", "text-left", "transition-colors", "hover:bg-stone-50", "dark:hover:bg-gray-800/60"], ["type", "button", 1, "group", "flex", "flex-col", "gap-1.5", "rounded-xl", "px-3", "py-2", "text-left", "transition-colors", "hover:bg-stone-50", "dark:hover:bg-gray-800/60", 3, "click"], [1, "flex", "items-baseline", "justify-between", "gap-3", "text-xs", "sm:text-sm"], [1, "font-medium", "text-stone-800", "group-hover:text-indigo-600", "dark:text-stone-100", "dark:group-hover:text-indigo-400"], [1, "shrink-0", "font-medium", "tabular-nums", "text-stone-500", "dark:text-stone-400"], [1, "h-1.5", "overflow-hidden", "rounded-full", "bg-stone-100", "dark:bg-gray-800"], [1, "block", "h-full", "rounded-full", "bg-gradient-to-r", "from-indigo-500", "to-blue-500"], [1, "flex", "items-center", "justify-between", "gap-3", "text-xs", "sm:text-sm"], [1, "inline-flex", "items-center", "gap-2", "font-medium", "text-stone-800", "group-hover:text-indigo-600", "dark:text-stone-100", "dark:group-hover:text-indigo-400"], ["aria-hidden", "true", 1, "h-2", "w-2", "shrink-0", "rounded-full", 3, "ngClass"], [1, "block", "h-full", "rounded-full", 3, "ngClass"], [1, "mb-3", "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "flex", "items-baseline", "justify-between", "gap-3", "px-3", "text-sm"], [1, "min-w-0", "break-words", "text-stone-700", "dark:text-stone-300"], [1, "shrink-0", "tabular-nums", "text-stone-500", "dark:text-stone-400"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-stone-200", "bg-white", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "text-stone-700", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200"], [1, "mt-1", "text-sm", "font-medium", "text-stone-800", "dark:text-stone-100"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [3, "closed", "saved", "flowId", "projectName", "branding", "emailTemplates", "emailTemplateDesign", "isTccOtpEmailClient"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-blue-200", "bg-blue-50", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "text-blue-700", "dark:border-blue-900", "dark:bg-blue-950/40", "dark:text-blue-200"], [1, "flex", "flex-col", "gap-2", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/60", "px-3", "py-2", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "flex", "items-center", "justify-between", "gap-3"], [1, "m-0", "text-sm", "font-semibold", "text-stone-800", "dark:text-stone-100"], [1, "text-[11px]", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-wrap", "gap-1.5"], [1, "text-[11px]", "text-amber-700", "dark:text-amber-400"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-stone-200", "bg-white", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "text-stone-700", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-blue-100", "bg-blue-50", "text-blue-600", "dark:border-blue-900/60", "dark:bg-blue-950/40", "dark:text-blue-400"], [1, "!h-5", "!w-5", "!text-[20px]", "!text-current"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-stone-200", "bg-stone-50", "px-3", "py-1", "text-xs", "font-semibold", "text-stone-700", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-blue-100", "bg-blue-50", "px-3", "py-1", "text-xs", "font-semibold", "text-blue-600", "dark:border-blue-900/60", "dark:bg-blue-950/40", "dark:text-blue-300"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-current"], [1, "min-w-0", "flex-1", "truncate", "text-xs", "text-stone-800", "dark:text-stone-200"], [1, "font-mono", "text-[11px]"], [1, "h-8", "w-8", "rounded-full", "border", "border-black/10", "shadow-sm"], [1, "m-0", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "m-0", "font-mono", "text-[10px]", "text-stone-700", "dark:text-stone-300"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "p-4", 3, "ngClass"], [1, "flex", "items-center", "gap-3"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", 3, "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", 3, "svgIcon"], [1, "text-xs", "text-stone-600", "dark:text-stone-300", "font-medium"], [1, "text-xs", "font-semibold", "px-2.5", "py-1", "rounded-lg", "bg-white", "dark:bg-gray-800", "border", "border-stone-200", "dark:border-gray-700", "text-stone-700", "dark:text-stone-300"], [1, "rounded-2xl", "border", "border-gray-200", "bg-white", "p-6", "dark:border-gray-800", "dark:bg-gray-800/60", "shadow-sm"], [1, "mb-5", "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "flex", "items-center", "gap-2.5"], ["svgIcon", "heroicons_outline:adjustments-horizontal", 1, "text-primary-500"], [1, "text-base", "font-semibold", "text-gray-900", "dark:text-white"], ["class", "inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/60", 4, "ngIf"], ["class", "inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60", 4, "ngIf"], [1, "text-xs", "text-gray-500", "dark:text-gray-400", "mt-1"], [1, "divide-y", "divide-gray-100", "dark:divide-gray-700"], [1, "cursor-pointer", "py-4", "flex", "items-center", "justify-between", "gap-4", "group", 3, "click"], [1, "flex", "items-start", "gap-3", "min-w-0"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-gray-100", "text-gray-600", "dark:bg-gray-700/60", "dark:text-gray-300", "mt-0.5"], ["svgIcon", "heroicons_outline:identification", 1, "icon-size-5"], [1, "text-sm", "font-medium", "text-gray-900", "dark:text-white", "group-hover:text-primary-600", "dark:group-hover:text-primary-400", "transition-colors"], [1, "text-xs", "text-gray-500", "dark:text-gray-400", "mt-0.5"], [1, "flex", "items-center", "gap-3", "shrink-0"], [1, "flex", "h-10", "w-52", "items-center", "justify-between", "rounded-lg", "border", "border-gray-200", "bg-white", "px-3.5", "text-sm", "font-medium", "text-gray-800", "shadow-sm", "transition-all", "group-hover:border-primary-400", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-gray-200"], ["svgIcon", "heroicons_outline:chevron-down", 1, "icon-size-4", "text-gray-400", "group-hover:text-primary-500", "transition-colors"], ["svgIcon", "heroicons_outline:user-circle", 1, "icon-size-5"], [1, "mt-1", "text-xs", "text-blue-700", "dark:text-blue-300"], ["svgIcon", "heroicons_outline:document-text", 1, "icon-size-5"], ["svgIcon", "heroicons_outline:shield-check", 1, "icon-size-5"], [1, "rounded-2xl", "border", "border-gray-200", "bg-white", "p-6", "dark:border-gray-800", "dark:bg-gray-800/60", "shadow-sm", "space-y-6"], [1, "flex", "items-start", "justify-between", "gap-4"], ["svgIcon", "heroicons_outline:clock", 1, "icon-size-5"], [1, "text-sm", "font-medium", "text-gray-900", "dark:text-white"], [1, "flex", "items-center", "gap-2", "shrink-0"], [1, "flex", "h-10", "w-28", "items-center", "justify-center", "rounded-lg", "border", "border-gray-200", "bg-white", "px-3", "text-sm", "font-semibold", "text-gray-800", "shadow-sm", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-gray-200"], [1, "flex", "items-start", "justify-between", "gap-4", "border-t", "border-gray-100", "pt-4", "dark:border-gray-700"], [1, "mt-0.5", "text-xs", "text-gray-500", "dark:text-gray-400"], [1, "shrink-0", "text-sm", "font-medium", "text-gray-800", "dark:text-gray-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-indigo-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-indigo-700", "dark:bg-indigo-950/60", "dark:text-indigo-300", "border", "border-indigo-200/80", "dark:border-indigo-800/60"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-emerald-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-emerald-700", "dark:bg-emerald-950/60", "dark:text-emerald-300", "border", "border-emerald-200/60", "dark:border-emerald-800/60"], [1, "rounded-2xl", "border", "border-stone-200", "bg-stone-50/50", "p-5", "dark:border-gray-800", "dark:bg-gray-800/40"], [1, "flex", "items-center", "justify-between", "gap-4"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "text-xs", "text-stone-500", "dark:text-stone-400", "mt-1"], ["color", "primary", 3, "change", "checked"], [1, "mt-4", "rounded-xl", "border", "border-blue-200/60", "bg-blue-50/70", "p-3.5", "text-xs", "text-blue-900", "dark:border-blue-900/50", "dark:bg-blue-950/30", "dark:text-blue-200", "flex", "items-start", "gap-2.5"], [3, "policy"], [1, "flex", "items-center", "justify-end", "gap-3", "pt-2"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "px-5", 3, "click", "disabled"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "rounded-xl", "px-7", 3, "click", "disabled"], ["diameter", "18", "class", "mr-2", 4, "ngIf"], ["svgIcon", "heroicons_outline:information-circle", 1, "icon-size-4", "text-blue-600", "dark:text-blue-400", "mt-0.5", "shrink-0"], [1, "leading-relaxed"], [3, "policyChange", "policy"], ["diameter", "18", 1, "mr-2"]], template: function ProjectDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ProjectDetailComponent_ng_container_0_Template, 32, 9, "ng-container", 0);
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
      MatSelectModule,
      MatSlideToggleModule,
      MatSlideToggle,
      MatSnackBarModule,
      MatTooltipModule,
      MatTooltip,
      TranslocoModule,
      TranslocoDirective,
      TranslocoPipe,
      ProjectFlowOtpEmailEditorComponent,
      RetentionPolicyFormComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProjectDetailComponent, [{
    type: Component,
    args: [{ selector: "project-detail", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterModule,
      ClipboardModule,
      MatButtonModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatSlideToggleModule,
      MatSnackBarModule,
      MatTooltipModule,
      TranslocoModule,
      ProjectFlowOtpEmailEditorComponent,
      RetentionPolicyFormComponent
    ], template: `<ng-container *transloco="let t">
    <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#F6F7FB] dark:bg-gray-950">
        <header
            class="border-b border-stone-200/80 bg-white/95 px-5 py-5 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/95 md:px-8 md:py-6"
        >
            <div class="mx-auto max-w-6xl">
                <nav
                    aria-label="Breadcrumb"
                    class="flex flex-wrap items-center text-xs font-medium leading-none text-stone-500 dark:text-stone-400"
                >
                    <a
                        routerLink="/chat"
                        class="cursor-pointer text-stone-600 underline-offset-4 transition-colors hover:text-stone-900 hover:underline dark:text-stone-400 dark:hover:text-white"
                    >
                        Verifik
                    </a>
                    <mat-icon class="icon-size-4 mx-1.5 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <a
                        routerLink="/smart-enroll/projects"
                        class="cursor-pointer text-stone-600 underline-offset-4 transition-colors hover:text-stone-900 hover:underline dark:text-stone-400 dark:hover:text-white"
                    >
                        {{ t('smartEnrollProjects.title') }}
                    </a>
                    <mat-icon class="icon-size-4 mx-1.5 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <span class="cursor-default font-semibold text-stone-900 dark:text-white">{{ t(sectionTitleKey()) }}</span>
                </nav>
                <div class="mt-4 flex flex-wrap items-center justify-between gap-4 lg:flex-nowrap">
                    <div class="flex min-w-0 flex-1 items-center gap-3">
                        <button
                            type="button"
                            (click)="section() ? clearSection() : goToList()"
                            class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stone-200/90 bg-white text-stone-600 shadow-xs transition-colors hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-300 dark:hover:bg-gray-800 dark:hover:text-white"
                            [attr.aria-label]="
                                section() ? t('smartEnrollProjects.detail.backToOverview') : t('smartEnrollProjects.backToList')
                            "
                        >
                            <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">arrow_back</mat-icon>
                        </button>
                        <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                                <h1 class="truncate text-xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-2xl">
                                    {{ project()?.name || project()?._id }}
                                </h1>
                                @if (project()) {
                                    @let badge = modeBadge();
                                    <span
                                        class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                                        [ngClass]="{
                                            'border-stone-200 bg-stone-50 text-stone-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200': badge === 'full_kyc',
                                            'border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-300': badge === 'kyc_human_id' || badge === 'biometric_only',
                                            'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300': badge === 'legacy_human_id'
                                        }"
                                    >
                                        {{ t('smartEnrollProjects.list.modeBadge.' + badge) }}
                                    </span>
                                    @if (isActiveUser()) {
                                        <span class="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                                            {{ t('smartEnrollProjects.list.modeBadge.active_user') }}
                                        </span>
                                    }
                                }
                                @if (isV2()) {
                                    <span class="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300">
                                        V2@if (verifyStyleLabel(); as style) { \xB7 {{ style }} }
                                    </span>
                                } @else if (project()) {
                                    <span class="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-2 py-0.5 text-[11px] font-semibold text-stone-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300">
                                        V1
                                    </span>
                                }
                            </div>
                            @if (project()?._id) {
                                <div class="mt-1 flex items-center gap-2">
                                    <button
                                        type="button"
                                        (click)="copyProjectId()"
                                        [attr.title]="t('smartEnrollProjects.detail.copy')"
                                        class="inline-flex items-center gap-1 rounded-md bg-stone-100/90 px-2 py-0.5 font-mono text-[11px] text-stone-500 transition-colors hover:bg-stone-200/80 hover:text-stone-800 dark:bg-gray-800/90 dark:text-stone-400 dark:hover:bg-gray-700 dark:hover:text-stone-200"
                                    >
                                        <span>{{ project()!._id }}</span>
                                        <mat-icon class="!h-3 !w-3 !text-[12px]">{{ copiedProjectId() ? 'check' : 'content_copy' }}</mat-icon>
                                    </button>
                                </div>
                            }
                        </div>
                    </div>
                    @if (project() && !loading() && !section()) {
                        <div class="flex shrink-0 flex-wrap items-center gap-2">
                            <button
                                type="button"
                                (click)="goToStaff()"
                                class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 shadow-xs transition-colors hover:bg-stone-50 hover:text-stone-900 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">group</mat-icon>
                                <span>{{ t('smartEnrollProjects.list.menuStaff') }}</span>
                            </button>
                            <button
                                type="button"
                                (click)="goToRecords()"
                                class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 shadow-xs transition-colors hover:bg-stone-50 hover:text-stone-900 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">fact_check</mat-icon>
                                <span>{{ t('smartEnrollProjects.viewRecords') }}</span>
                            </button>
                            <button
                                type="button"
                                (click)="incompleteWizard() ? continueSetup() : openSetup(0)"
                                class="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white">tune</mat-icon>
                                <span>{{ t(incompleteWizard() ? 'smartEnrollProjects.setup.continue_setup' : 'smartEnrollProjects.setup.openSetup') }}</span>
                            </button>
                        </div>
                    }
                </div>
            </div>
        </header>

        <main class="flex flex-auto flex-col px-5 py-8 md:px-8 md:py-10">
            <div class="mx-auto w-full max-w-6xl">
                @if (loading()) {
                    <div class="flex justify-center py-20">
                        <mat-spinner diameter="40"></mat-spinner>
                    </div>
                } @else if (errorKey()) {
                    <div
                        class="rounded-2xl border border-red-200/90 bg-red-50/90 p-4 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
                    >
                        {{ errorKey()! | transloco }}
                    </div>
                } @else if (project()) {
                    @if (section() === 'api') {
                        <div class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40 md:p-8">
                            <p class="text-sm text-stone-600 dark:text-stone-400">{{ t('smartEnrollProjects.detail.apiIntro') }}</p>
                            <div class="mt-6 space-y-4">
                                <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                    <span class="text-sm font-medium text-stone-700 dark:text-stone-300">{{
                                        t('smartEnrollProjects.detail.projectId')
                                    }}</span>
                                    <div class="flex min-w-0 items-center gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                        <code class="min-w-0 flex-1 break-all text-xs text-stone-800 dark:text-stone-200">{{ project()!._id }}</code>
                                        <button
                                            mat-icon-button
                                            type="button"
                                            (click)="copyValue(project()!._id, $event)"
                                            [attr.aria-label]="t('smartEnrollProjects.detail.copy')"
                                        >
                                            <mat-icon class="icon-size-5" svgIcon="mat_outline:content_copy"></mat-icon>
                                        </button>
                                    </div>
                                </div>
                                @if (flow(); as f) {
                                    <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                        <span class="text-sm font-medium text-stone-700 dark:text-stone-300">{{
                                            t('smartEnrollProjects.detail.projectFlowId')
                                        }}</span>
                                        <div class="flex min-w-0 items-center gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                            <code class="min-w-0 flex-1 break-all text-xs text-stone-800 dark:text-stone-200">{{ f._id }}</code>
                                            <button
                                                mat-icon-button
                                                type="button"
                                                (click)="copyValue(f._id, $event)"
                                                [attr.aria-label]="t('smartEnrollProjects.detail.copy')"
                                            >
                                                <mat-icon class="icon-size-5" svgIcon="mat_outline:content_copy"></mat-icon>
                                            </button>
                                        </div>
                                    </div>
                                }
                                @if (clientId(project()); as cid) {
                                    <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                        <span class="text-sm font-medium text-stone-700 dark:text-stone-300">{{
                                            t('smartEnrollProjects.detail.clientId')
                                        }}</span>
                                        <div class="flex min-w-0 items-center gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                            <code class="min-w-0 flex-1 break-all text-xs text-stone-800 dark:text-stone-200">{{ cid }}</code>
                                            <button
                                                mat-icon-button
                                                type="button"
                                                (click)="copyValue(cid, $event)"
                                                [attr.aria-label]="t('smartEnrollProjects.detail.copy')"
                                            >
                                                <mat-icon class="icon-size-5" svgIcon="mat_outline:content_copy"></mat-icon>
                                            </button>
                                        </div>
                                    </div>
                                }
                            </div>
                            <p class="mt-6 text-sm text-stone-600 dark:text-stone-400">
                                {{ t('smartEnrollProjects.detail.documentation') }}
                                <a
                                    [href]="docsUrl()"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="font-semibold text-primary-600 hover:underline"
                                    >{{ t('smartEnrollProjects.detail.viewDocs') }}</a
                                >
                            </p>
                            <div class="mt-8 flex flex-wrap gap-2">
                                <button mat-flat-button color="primary" type="button" class="rounded-xl" (click)="clearSection()">
                                    {{ t('smartEnrollProjects.detail.backToOverview') }}
                                </button>
                                <button mat-stroked-button type="button" class="rounded-xl" (click)="goToRecords()">
                                    {{ t('smartEnrollProjects.list.seeLogs') }}
                                </button>
                            </div>
                        </div>
                    } @else if (section()) {
                        <div class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40 md:p-8">
                            <p class="text-sm text-stone-600 dark:text-stone-400">{{ t('smartEnrollProjects.detail.sectionHint') }}</p>
                            <div class="mt-6 flex flex-wrap gap-2">
                                <button mat-flat-button color="primary" type="button" class="rounded-xl" (click)="clearSection()">
                                    {{ t('smartEnrollProjects.detail.backToOverview') }}
                                </button>
                                <button mat-stroked-button type="button" class="rounded-xl" (click)="goToStaff()">
                                    {{ t('smartEnrollProjects.list.menuStaff') }}
                                </button>
                            </div>
                        </div>
                    } @else {
                        @let brand = brandingPreview();
                        @let basic = basicPreview();
                        @let signUp = signUpPreview();
                        @let docs = documentsPreview();
                        @let liveness = livenessPreview();
                        @let reps = representativesPreview();
                        @let integ = integrationsPreview();

                        <div class="flex flex-col gap-6">
                            <!-- 1. Clean High-Contrast Project Overview Card (with subtle brand accent & framed swatches) -->
                            <article
                                class="overflow-hidden rounded-2xl border border-stone-200/85 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900/90"
                            >
                                <!-- 3px Brand Accent Bar (visual nod to customer branding without compromising readability) -->
                                <div
                                    class="h-1 w-full"
                                    [style.background]="'linear-gradient(90deg, ' + brand.buttonColor + ', ' + brand.backgroundColor + ')'"
                                    aria-hidden="true"
                                ></div>

                                <div class="flex flex-wrap items-center justify-between gap-5 p-6">
                                    <div class="flex min-w-0 items-center gap-4">
                                        <div
                                            class="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-stone-200/90 bg-stone-50 shadow-xs dark:border-gray-700 dark:bg-gray-800"
                                            [style.background-color]="brand.logo ? brand.imageBackgroundColor : null"
                                        >
                                            @if (brand.logo) {
                                                <img [src]="brand.logo" alt="" class="h-full w-full object-contain p-1.5" />
                                            } @else {
                                                <mat-icon class="!h-6 !w-6 text-indigo-600 dark:text-indigo-400">verified_user</mat-icon>
                                            }
                                        </div>
                                        <div class="min-w-0">
                                            <h2 class="truncate text-lg font-semibold leading-snug text-stone-900 dark:text-white md:text-xl">
                                                {{ project()!.name || t('smartEnrollProjects.detail.untitledProject') }}
                                            </h2>
                                            <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400 sm:text-sm">
                                                {{ t('smartEnrollProjects.detail.summary.target.' + target()) }}
                                                @if (project()!.updatedAt) {
                                                    \xB7 {{ t('smartEnrollProjects.updated') }} {{ formatDate(project()!.updatedAt) }}
                                                }
                                            </p>
                                            <div class="mt-2.5 flex flex-wrap items-center gap-2">
                                                <span
                                                    class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset"
                                                    [ngClass]="
                                                        flow()?.status === 'active'
                                                            ? 'bg-emerald-50 text-emerald-700 ring-emerald-200/90 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/70'
                                                            : 'bg-indigo-50 text-indigo-700 ring-indigo-200/90 dark:bg-indigo-950/60 dark:text-indigo-300 dark:ring-indigo-800/70'
                                                    "
                                                >
                                                    <span
                                                        class="h-1.5 w-1.5 rounded-full"
                                                        [ngClass]="flow()?.status === 'active' ? 'bg-emerald-500' : 'bg-indigo-500'"
                                                        aria-hidden="true"
                                                    ></span>
                                                    @if (flowStatusKey(); as statusKey) {
                                                        {{ t(statusKey) }}
                                                    } @else {
                                                        {{ flow()?.status }}
                                                    }
                                                </span>
                                                <button
                                                    type="button"
                                                    class="inline-flex items-center gap-1.5 rounded-full border border-stone-200/90 bg-white px-3 py-0.5 text-xs font-semibold text-stone-700 shadow-xs transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:border-indigo-700 dark:hover:text-indigo-300"
                                                    (click)="openSetup(5)"
                                                >
                                                    <span
                                                        class="h-2.5 w-2.5 rounded-full ring-1 ring-black/15 dark:ring-white/25"
                                                        [style.background-color]="brand.buttonColor"
                                                        aria-hidden="true"
                                                    ></span>
                                                    <span>{{ t('smartEnrollProjects.detail.brand.editBrand') }}</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Framed Brand Swatches (WCAG 1.4.11 non-text contrast safe on every swatch color) -->
                                    <div
                                        class="flex items-center gap-1.5 rounded-xl border border-stone-200/80 bg-stone-50/80 px-3 py-2 dark:border-gray-800 dark:bg-gray-950/70"
                                    >
                                        @for (sw of swatchEntries(); track sw.key) {
                                            <span
                                                class="h-5 w-5 rounded-full ring-1 ring-black/20 dark:ring-white/25"
                                                [style.background-color]="sw.value"
                                                [attr.title]="t(sw.labelKey) + ' \xB7 ' + sw.value"
                                                [matTooltip]="t(sw.labelKey) + ' \xB7 ' + sw.value"
                                            ></span>
                                        }
                                    </div>
                                </div>

                                <!-- Live Enrollment Link Quick Footer -->
                                @if (liveEnrollmentUrl(); as liveUrl) {
                                    <footer
                                        class="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 bg-stone-50/60 px-6 py-3 dark:border-gray-800/80 dark:bg-gray-950/40"
                                    >
                                        <div class="flex min-w-0 items-center gap-2 text-xs">
                                            <mat-icon class="!h-4 !w-4 shrink-0 !text-[16px] text-indigo-600 dark:text-indigo-400">link</mat-icon>
                                            <span class="truncate font-mono text-stone-600 dark:text-stone-300">{{ liveUrl }}</span>
                                        </div>
                                        <div class="flex shrink-0 items-center gap-1.5">
                                            <button
                                                type="button"
                                                (click)="copyLiveEnrollmentUrl()"
                                                class="inline-flex items-center gap-1 rounded-lg border border-stone-200/90 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                                            >
                                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">{{ copiedLiveUrl() ? 'check' : 'content_copy' }}</mat-icon>
                                                <span>{{ copiedLiveUrl() ? t('smartEnrollProjects.records.copied') : t('smartEnrollProjects.records.copyLink') }}</span>
                                            </button>
                                            <button
                                                type="button"
                                                (click)="openLiveEnrollment()"
                                                class="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                                            >
                                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-white">open_in_new</mat-icon>
                                                <span>{{ t('smartEnrollProjects.records.openLive') }}</span>
                                            </button>
                                        </div>
                                    </footer>
                                }
                            </article>

                            <!-- 1b. Funnel: where enrollees stop -->
                            @if (funnel(); as fn) {
                                @if (fn.total) {
                                    <section
                                        class="rounded-2xl border border-stone-200/85 bg-white p-6 shadow-xs dark:border-gray-800 dark:bg-gray-900/90"
                                    >
                                        <header class="mb-5 flex flex-wrap items-start justify-between gap-3">
                                            <div>
                                                <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                                    {{ t('smartEnrollProjects.detail.funnel.title') }}
                                                </h2>
                                                <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                                    {{ t('smartEnrollProjects.detail.funnel.subtitle', { total: fn.total }) }}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                (click)="goToRecords()"
                                                class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 shadow-xs transition-colors hover:bg-stone-50 hover:text-indigo-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                                            >
                                                <span>{{ t('smartEnrollProjects.viewRecords') }}</span>
                                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">arrow_forward</mat-icon>
                                            </button>
                                        </header>

                                        <!-- Clickable 4-KPI Summary Strip (matches Records Insights Rail) -->
                                        <div class="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                                            <button
                                                type="button"
                                                (click)="goToRecordsByStatus('all')"
                                                class="flex flex-col rounded-xl border border-stone-100 bg-stone-50/75 p-3 text-left transition-colors hover:border-stone-200 hover:bg-stone-50 dark:border-gray-800 dark:bg-gray-950/60 dark:hover:bg-gray-800/80"
                                            >
                                                <div class="flex items-center gap-2">
                                                    <span class="h-3.5 w-1 rounded-full bg-blue-500"></span>
                                                    <span class="text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                                        {{ t('smartEnrollProjects.records.kpiTotal') }}
                                                    </span>
                                                </div>
                                                <span class="mt-1 pl-3 text-xl font-bold tabular-nums text-stone-900 dark:text-white">
                                                    {{ funnelMetrics().total }}
                                                </span>
                                            </button>

                                            <button
                                                type="button"
                                                (click)="goToRecordsByStatus('COMPLETED')"
                                                class="flex flex-col rounded-xl border border-stone-100 bg-stone-50/75 p-3 text-left transition-colors hover:border-emerald-200 hover:bg-emerald-50/40 dark:border-gray-800 dark:bg-gray-950/60 dark:hover:bg-emerald-950/25"
                                            >
                                                <div class="flex items-center gap-2">
                                                    <span class="h-3.5 w-1 rounded-full bg-emerald-500"></span>
                                                    <span class="text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                                        {{ t('smartEnrollProjects.records.kpiVerified') }}
                                                    </span>
                                                </div>
                                                <div class="mt-1 flex items-baseline gap-1.5 pl-3">
                                                    <span class="text-xl font-bold tabular-nums text-stone-900 dark:text-white">
                                                        {{ funnelMetrics().completed }}
                                                    </span>
                                                    <span class="text-xs font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                                                        {{ funnelMetrics().completionRatePercent }}%
                                                    </span>
                                                </div>
                                            </button>

                                            <button
                                                type="button"
                                                (click)="goToRecordsByStatus('NEEDS_MANUAL_VERIFICATION')"
                                                class="flex flex-col rounded-xl border border-stone-100 bg-stone-50/75 p-3 text-left transition-colors hover:border-indigo-200 hover:bg-indigo-50/40 dark:border-gray-800 dark:bg-gray-950/60 dark:hover:bg-indigo-950/25"
                                            >
                                                <div class="flex items-center gap-2">
                                                    <span class="h-3.5 w-1 rounded-full bg-indigo-500"></span>
                                                    <span class="text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                                        {{ t('smartEnrollProjects.records.kpiReview') }}
                                                    </span>
                                                </div>
                                                <span class="mt-1 pl-3 text-xl font-bold tabular-nums text-stone-900 dark:text-white">
                                                    {{ funnelMetrics().needsReview }}
                                                </span>
                                            </button>

                                            <button
                                                type="button"
                                                (click)="goToRecordsByStatus('FAILED')"
                                                class="flex flex-col rounded-xl border border-stone-100 bg-stone-50/75 p-3 text-left transition-colors hover:border-rose-200 hover:bg-rose-50/40 dark:border-gray-800 dark:bg-gray-950/60 dark:hover:bg-rose-950/25"
                                            >
                                                <div class="flex items-center gap-2">
                                                    <span class="h-3.5 w-1 rounded-full bg-rose-500"></span>
                                                    <span class="text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                                        {{ t('smartEnrollProjects.records.kpiFailed') }}
                                                    </span>
                                                </div>
                                                <span class="mt-1 pl-3 text-xl font-bold tabular-nums text-stone-900 dark:text-white">
                                                    {{ funnelMetrics().failed }}
                                                </span>
                                            </button>
                                        </div>

                                        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                                            <div>
                                                <h3
                                                    class="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
                                                >
                                                    {{ t('smartEnrollProjects.detail.funnel.byStep') }}
                                                </h3>
                                                <div class="flex flex-col gap-1.5">
                                                    @for (bucket of fn.byCurrentStep; track bucket.label) {
                                                        <button
                                                            type="button"
                                                            class="group flex flex-col gap-1.5 rounded-xl px-3 py-2 text-left transition-colors hover:bg-stone-50 dark:hover:bg-gray-800/60"
                                                            (click)="goToRecords(bucket.label)"
                                                        >
                                                            <span class="flex items-baseline justify-between gap-3 text-xs sm:text-sm">
                                                                <span class="font-medium text-stone-800 group-hover:text-indigo-600 dark:text-stone-100 dark:group-hover:text-indigo-400">
                                                                    @if (stepLabelKey(bucket.label); as key) {
                                                                        {{ t(key) }}
                                                                    } @else if (isNumericStep(bucket.label)) {
                                                                        {{ t('smartEnrollProjects.step.stepNumber', { number: bucket.label }) }}
                                                                    } @else {
                                                                        {{ bucket.label }}
                                                                    }
                                                                </span>
                                                                <span class="shrink-0 font-medium tabular-nums text-stone-500 dark:text-stone-400">
                                                                    {{ bucket.count }} \xB7 {{ funnelShare(bucket.count) }}%
                                                                </span>
                                                            </span>
                                                            <span class="h-1.5 overflow-hidden rounded-full bg-stone-100 dark:bg-gray-800">
                                                                <span
                                                                    class="block h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500"
                                                                    [style.width.%]="funnelBarWidth(bucket.count, fn.byCurrentStep)"
                                                                ></span>
                                                            </span>
                                                        </button>
                                                    }
                                                </div>
                                            </div>

                                            <div>
                                                <h3
                                                    class="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
                                                >
                                                    {{ t('smartEnrollProjects.detail.funnel.byStatus') }}
                                                </h3>
                                                <div class="flex flex-col gap-1.5">
                                                    @for (bucket of fn.byStatus; track bucket.label) {
                                                        @let tone = statusTone(bucket.label);
                                                        <button
                                                            type="button"
                                                            class="group flex flex-col gap-1.5 rounded-xl px-3 py-2 text-left transition-colors hover:bg-stone-50 dark:hover:bg-gray-800/60"
                                                            (click)="goToRecordsByStatus(bucket.label)"
                                                        >
                                                            <span class="flex items-center justify-between gap-3 text-xs sm:text-sm">
                                                                <span class="inline-flex items-center gap-2 font-medium text-stone-800 group-hover:text-indigo-600 dark:text-stone-100 dark:group-hover:text-indigo-400">
                                                                    <span class="h-2 w-2 shrink-0 rounded-full" [ngClass]="tone.dotClass" aria-hidden="true"></span>
                                                                    <span>{{ t('smartEnrollProjects.status.' + bucket.label) }}</span>
                                                                </span>
                                                                <span class="shrink-0 font-medium tabular-nums text-stone-500 dark:text-stone-400">
                                                                    {{ bucket.count }} \xB7 {{ funnelShare(bucket.count) }}%
                                                                </span>
                                                            </span>
                                                            <span class="h-1.5 overflow-hidden rounded-full bg-stone-100 dark:bg-gray-800">
                                                                <span
                                                                    class="block h-full rounded-full"
                                                                    [ngClass]="tone.barClass"
                                                                    [style.width.%]="funnelBarWidth(bucket.count, fn.byStatus)"
                                                                ></span>
                                                            </span>
                                                        </button>
                                                    }
                                                </div>
                                            </div>

                                            @if (fn.documentFailures.length) {
                                                <div>
                                                    <h3
                                                        class="mb-3 text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400"
                                                    >
                                                        {{ t('smartEnrollProjects.detail.funnel.documentFailures') }}
                                                    </h3>
                                                    <ul class="flex flex-col gap-1.5">
                                                        @for (bucket of fn.documentFailures; track bucket.label) {
                                                            <li class="flex items-baseline justify-between gap-3 px-3 text-sm">
                                                                <span class="min-w-0 break-words text-stone-700 dark:text-stone-300">
                                                                    {{ t(documentFailureLabelKey(bucket.label)) }}
                                                                </span>
                                                                <span class="shrink-0 tabular-nums text-stone-500 dark:text-stone-400">
                                                                    {{ bucket.count }}
                                                                </span>
                                                            </li>
                                                        }
                                                    </ul>
                                                </div>
                                            }

                                            @if (fn.livenessFailures.length) {
                                                <div>
                                                    <h3
                                                        class="mb-3 text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400"
                                                    >
                                                        {{ t('smartEnrollProjects.detail.funnel.livenessFailures') }}
                                                    </h3>
                                                    <ul class="flex flex-col gap-1.5">
                                                        @for (bucket of fn.livenessFailures; track bucket.label) {
                                                            <li class="flex items-baseline justify-between gap-3 px-3 text-sm">
                                                                <span class="min-w-0 break-words text-stone-700 dark:text-stone-300">
                                                                    {{ t(livenessFailureLabelKey(bucket.label)) }}
                                                                </span>
                                                                <span class="shrink-0 tabular-nums text-stone-500 dark:text-stone-400">
                                                                    {{ bucket.count }}
                                                                </span>
                                                            </li>
                                                        }
                                                    </ul>
                                                </div>
                                            }
                                        </div>
                                    </section>
                                }
                            }

                            <!-- 2. Basic info -->
                            <section
                                class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40"
                            >
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartEnrollProjects.setup.steps.basic_setup') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.basic.subtitle') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(0)">
                                        <mat-icon class="!h-4 !w-4">edit</mat-icon>
                                        {{ t('smartEnrollProjects.detail.editSection') }}
                                    </button>
                                </header>

                                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:bg-gray-900/40">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.basic.name') }}
                                        </span>
                                        <span class="text-sm text-stone-800 dark:text-stone-100">
                                            {{ basic.name || t('smartEnrollProjects.detail.noValue') }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:bg-gray-900/40">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.basic.contactEmail') }}
                                        </span>
                                        <span class="text-sm text-stone-800 dark:text-stone-100">
                                            {{ basic.contactEmail || t('smartEnrollProjects.detail.noValue') }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:bg-gray-900/40">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.basic.defaultLanguage') }}
                                        </span>
                                        <span class="text-sm text-stone-800 dark:text-stone-100">
                                            {{ basic.defaultLanguage || 'en' }}
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:bg-gray-900/40">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.basic.privacyUrl') }}
                                        </span>
                                        @if (basic.privacyUrl) {
                                            <a [href]="basic.privacyUrl" target="_blank" rel="noopener noreferrer" class="truncate text-sm text-primary-600 hover:underline">
                                                {{ basic.privacyUrl }}
                                            </a>
                                        } @else {
                                            <span class="text-sm text-stone-500">{{ t('smartEnrollProjects.detail.noValue') }}</span>
                                        }
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:bg-gray-900/40">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.basic.termsUrl') }}
                                        </span>
                                        @if (basic.termsAndConditionsUrl) {
                                            <a [href]="basic.termsAndConditionsUrl" target="_blank" rel="noopener noreferrer" class="truncate text-sm text-primary-600 hover:underline">
                                                {{ basic.termsAndConditionsUrl }}
                                            </a>
                                        } @else {
                                            <span class="text-sm text-stone-500">{{ t('smartEnrollProjects.detail.noValue') }}</span>
                                        }
                                    </div>
                                </div>

                                <div class="mt-4">
                                    <p class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                        {{ t('smartEnrollProjects.detail.basic.allowedCountries') }}
                                    </p>
                                    @if (basic.allowedCountries.length) {
                                        <div class="mt-2 flex flex-wrap gap-1.5">
                                            @for (c of basic.allowedCountries; track c) {
                                                <span class="inline-flex items-center rounded-full border border-stone-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                                    {{ c }}
                                                </span>
                                            }
                                        </div>
                                    } @else {
                                        <p class="mt-1 text-sm text-stone-500">{{ t('smartEnrollProjects.detail.basic.noCountries') }}</p>
                                    }
                                </div>

                                @if (basic.dpo) {
                                    <div class="mt-4 rounded-xl border border-stone-200/80 bg-stone-50/60 px-3 py-3 dark:border-gray-700 dark:bg-gray-900/40">
                                        <p class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.basic.dpo') }}
                                        </p>
                                        <p class="mt-1 text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ basic.dpo.name || t('smartEnrollProjects.detail.noValue') }}
                                        </p>
                                        <p class="text-xs text-stone-500 dark:text-stone-400">
                                            @if (basic.dpo.email) { {{ basic.dpo.email }} }
                                            @if (basic.dpo.email && (basic.dpo.city || basic.dpo.country)) { \xB7 }
                                            @if (basic.dpo.city) { {{ basic.dpo.city }} }
                                            @if (basic.dpo.city && basic.dpo.country) { , }
                                            @if (basic.dpo.country) { {{ basic.dpo.country }} }
                                        </p>
                                    </div>
                                }
                            </section>

                            <!-- 3. Sign-up form -->
                            <section
                                class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40"
                            >
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartEnrollProjects.setup.steps.signup_form') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.signup.subtitle') }}
                                        </p>
                                    </div>
                                    <div class="flex flex-wrap gap-2">
                                        @if (signUp.email && signUp.emailGateway === 'mailgun') {
                                            <button
                                                mat-stroked-button
                                                type="button"
                                                class="rounded-full"
                                                (click)="toggleOtpEmailEditor()"
                                            >
                                                <mat-icon class="!h-4 !w-4">email</mat-icon>
                                                {{ t('smartEnrollProjects.detail.emailTemplate.title') }}
                                            </button>
                                        }
                                        <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(1)">
                                            <mat-icon class="!h-4 !w-4">edit</mat-icon>
                                            {{ t('smartEnrollProjects.detail.editSection') }}
                                        </button>
                                    </div>
                                </header>

                                <div class="flex flex-wrap gap-2">
                                    <span class="inline-flex items-center gap-1 rounded-full bg-stone-900 px-3 py-1 text-xs font-semibold text-white dark:bg-stone-200 dark:text-stone-900">
                                        {{ t('smartEnrollProjects.detail.summary.target.' + signUp.target) }}
                                    </span>
                                    @if (signUp.target === 'personal' && signUp.fullName) {
                                        <span class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">badge</mat-icon>
                                            {{ t('smartEnrollProjects.detail.signup.fullName.' + (signUp.fullNameStyle || 'separate')) }}
                                        </span>
                                    }
                                    @if (signUp.target === 'business' && signUp.businessBasicInfo) {
                                        <span class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">domain</mat-icon>
                                            {{ t('smartEnrollProjects.detail.signup.business.' + (signUp.businessBasicInfoStyle || 'name_number')) }}
                                        </span>
                                    }
                                    @if (signUp.email) {
                                        <span class="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">mail</mat-icon>
                                            {{ t('smartEnrollProjects.detail.signup.email.' + signUp.emailGateway) }}
                                        </span>
                                    }
                                    @if (signUp.phone) {
                                        <span class="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">phone</mat-icon>
                                            {{ t('smartEnrollProjects.detail.signup.phone.' + signUp.phoneGateway) }}
                                            @if (signUp.countryCode) { \xB7 {{ signUp.countryCode }} }
                                        </span>
                                    }
                                    @if (signUp.address) {
                                        <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">location_on</mat-icon>
                                            {{ t('smartEnrollProjects.detail.signup.address') }}
                                        </span>
                                    }
                                    @if (signUp.showTermsAndConditions) {
                                        <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">description</mat-icon>
                                            {{ t('smartEnrollProjects.detail.signup.terms') }}
                                        </span>
                                    }
                                    @if (signUp.showPrivacyNotice) {
                                        <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">shield</mat-icon>
                                            {{ t('smartEnrollProjects.detail.signup.privacy') }}
                                        </span>
                                    }
                                </div>

                                @if (signUp.target === 'personal' && signUp.additionalFields.length) {
                                    <div class="mt-4">
                                        <p class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.signup.additionalFields') }}
                                        </p>
                                        <div class="mt-2 flex flex-wrap gap-1.5">
                                            @for (f of signUp.additionalFields; track f) {
                                                <span class="inline-flex items-center rounded-full border border-stone-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                                    {{ t('smartEnrollProjects.setup.signupForm.additionalFields.' + f) }}
                                                </span>
                                            }
                                        </div>
                                    </div>
                                }

                                <!-- Email Template Editor Panel -->
                                @if (showOtpEmailEditor() && flow()?._id) {
                                    <project-flow-otp-email-editor
                                        [flowId]="flow()!._id!"
                                        [projectName]="project()?.name || 'Verifik'"
                                        [branding]="otpEmailBranding()"
                                        [emailTemplates]="$any(flow()?.emailTemplates)"
                                        [emailTemplateDesign]="flow()?.emailTemplateDesign || 'standard'"
                                        [isTccOtpEmailClient]="flow()?.isTccOtpEmailClient === true"
                                        (closed)="closeOtpEmailEditor()"
                                        (saved)="onOtpEmailSaved()"
                                    />
                                }
                            </section>

                            <!-- 4. Documents -->
                            <section
                                class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40"
                            >
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{
                                                docs.target === 'business'
                                                    ? t('smartEnrollProjects.setup.steps.business')
                                                    : t('smartEnrollProjects.setup.steps.documents')
                                            }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.documents.subtitle') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(2)">
                                        <mat-icon class="!h-4 !w-4">edit</mat-icon>
                                        {{ t('smartEnrollProjects.detail.editSection') }}
                                    </button>
                                </header>

                                <div class="flex flex-wrap gap-2">
                                    <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">replay</mat-icon>
                                        {{ t('smartEnrollProjects.detail.documents.attempts', { count: docs.attemptLimit }) }}
                                    </span>
                                    @for (m of docs.verificationMethods; track m) {
                                        <span class="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">{{ m === 'scan' ? 'photo_camera' : 'file_upload' }}</mat-icon>
                                            {{ t('smartEnrollProjects.setup.documents.method.' + m) }}
                                        </span>
                                    }
                                    @if (docs.screening) {
                                        <span class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">verified</mat-icon>
                                            {{ t('smartEnrollProjects.detail.documents.screeningOn') }}
                                        </span>
                                    }
                                </div>

                                @if (docs.screening) {
                                    <div class="mt-3 flex flex-wrap gap-1.5">
                                        @if (docs.informationVerification) {
                                            <span class="inline-flex items-center rounded-full border border-stone-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                                {{ t('smartEnrollProjects.setup.documents.screening.informationVerification') }}
                                            </span>
                                        }
                                        @if (docs.criminalHistoryVerification) {
                                            <span class="inline-flex items-center rounded-full border border-stone-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                                {{ t('smartEnrollProjects.setup.documents.screening.criminalHistory') }}
                                            </span>
                                        }
                                        @for (e of docs.criminalEndpoints; track e) {
                                            <span class="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
                                                {{ criminalEndpointLabel(e) }}
                                            </span>
                                        }
                                    </div>
                                }

                                <div class="mt-4 flex flex-col gap-2">
                                    @if (docs.countries.length === 0) {
                                        <p class="text-sm text-stone-500">{{ t('smartEnrollProjects.detail.documents.noCountries') }}</p>
                                    } @else {
                                        @for (country of docs.countries; track country.country) {
                                            <div class="flex flex-col gap-2 rounded-xl border border-stone-200/80 bg-stone-50/60 px-3 py-2 dark:border-gray-700 dark:bg-gray-900/40">
                                                <div class="flex items-center justify-between gap-3">
                                                    <p class="m-0 text-sm font-semibold text-stone-800 dark:text-stone-100">
                                                        {{ country.country || t('smartEnrollProjects.detail.noValue') }}
                                                    </p>
                                                    <span class="text-[11px] text-stone-500 dark:text-stone-400">
                                                        {{ t('smartEnrollProjects.detail.documents.activeCount', { count: country.activeCategories.length }) }}
                                                    </span>
                                                </div>
                                                @if (country.activeCategories.length) {
                                                    <div class="flex flex-wrap gap-1.5">
                                                        @for (cat of country.activeCategories; track cat.documentCategory) {
                                                            <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                                                {{ t('smartEnrollProjects.setup.documents.category.' + cat.documentCategory) }}
                                                                @if (cat.templates) { \xB7 {{ cat.templates }} }
                                                            </span>
                                                        }
                                                    </div>
                                                } @else {
                                                    <p class="text-[11px] text-amber-700 dark:text-amber-400">{{ t('smartEnrollProjects.setup.documents.types.activateHint') }}</p>
                                                }
                                            </div>
                                        }
                                    }
                                </div>
                            </section>

                            <!-- 5. Liveness -->
                            <section
                                class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40"
                            >
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartEnrollProjects.setup.steps.liveness') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.liveness.subtitle') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(3)">
                                        <mat-icon class="!h-4 !w-4">edit</mat-icon>
                                        {{ t('smartEnrollProjects.detail.editSection') }}
                                    </button>
                                </header>

                                <div class="mb-4 flex flex-wrap items-center gap-2">
                                    <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">replay</mat-icon>
                                        {{ t('smartEnrollProjects.detail.documents.attempts', { count: liveness.attemptLimit }) }}
                                    </span>
                                </div>

                                <div class="flex flex-col gap-3">
                                    <div class="flex flex-col gap-1">
                                        <div class="flex items-baseline justify-between gap-2">
                                            <span class="text-xs font-medium text-stone-600 dark:text-stone-300">
                                                {{ t('smartEnrollProjects.setup.liveness.thresholds.minScore') }}
                                            </span>
                                            <span class="font-mono text-sm font-semibold text-stone-900 dark:text-stone-100">
                                                {{ liveness.minScore }}%
                                            </span>
                                        </div>
                                        <div class="h-2 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-gray-800">
                                            <div class="h-full" [ngClass]="scoreBarClass(liveness.minScore)" [style.width.%]="liveness.minScore"></div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <div class="flex items-baseline justify-between gap-2">
                                            <span class="text-xs font-medium text-stone-600 dark:text-stone-300">
                                                {{ t('smartEnrollProjects.setup.liveness.thresholds.compareMinScore') }}
                                            </span>
                                            <span class="font-mono text-sm font-semibold text-stone-900 dark:text-stone-100">
                                                {{ liveness.compareMinScore }}%
                                            </span>
                                        </div>
                                        <div class="h-2 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-gray-800">
                                            <div class="h-full" [ngClass]="scoreBarClass(liveness.compareMinScore)" [style.width.%]="liveness.compareMinScore"></div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <!-- 5a. HumanID & Encrypted Storage (when enabled or legacy HumanAuthn) -->
                            @if (humanAuthnPreview(); as ha) {
                                <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                    <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                        <div class="flex items-start gap-3">
                                            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-400">
                                                <mat-icon class="!h-5 !w-5 !text-[20px] !text-current">fingerprint</mat-icon>
                                            </span>
                                            <div>
                                                <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                                    {{ t('smartEnrollProjects.setup.liveness.humanId.title') }}
                                                </h2>
                                                <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                                    {{ t('humanAuthnProjects.detail.humanAuthn.subtitle') }}
                                                </p>
                                            </div>
                                        </div>
                                        <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(3)">
                                            <mat-icon class="!h-4 !w-4">edit</mat-icon>
                                            {{ t('smartEnrollProjects.detail.editSection') }}
                                        </button>
                                    </header>

                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-semibold text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">tune</mat-icon>
                                            {{ t('humanAuthnProjects.detail.humanAuthn.modeLabel') }}:
                                            {{
                                                ha.mode === 'active_user'
                                                    ? t('humanAuthnProjects.detail.humanAuthn.modeActive')
                                                    : t('humanAuthnProjects.detail.humanAuthn.modeStandard')
                                            }}
                                        </span>
                                        <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-semibold text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">security</mat-icon>
                                            {{ t('humanAuthnProjects.setup.humanAuthn.toleranceTitle') }}:
                                            {{ t('humanAuthnProjects.setup.humanAuthn.tolerance.' + ha.tolerance) }}
                                        </span>
                                        <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-semibold text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">qr_code</mat-icon>
                                            {{
                                                ha.outputFormat === 'qrCode'
                                                    ? t('humanAuthnProjects.setup.humanAuthn.outputQr')
                                                    : t('humanAuthnProjects.setup.humanAuthn.outputString')
                                            }}
                                        </span>
                                        <span class="inline-flex items-center gap-1 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-current">hub</mat-icon>
                                            {{ t('humanAuthnProjects.setup.storage.' + ha.storageProvider + 'Title') }}
                                        </span>
                                    </div>
                                </section>
                            }

                            <!-- 5b. Representatives (business only) -->
                            @if (reps) {
                                <section
                                    class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40"
                                >
                                    <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                                {{ t('smartEnrollProjects.setup.steps.representatives') }}
                                            </h2>
                                            <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                                {{ t('smartEnrollProjects.detail.representatives.subtitle') }}
                                            </p>
                                        </div>
                                        <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(3)">
                                            <mat-icon class="!h-4 !w-4">edit</mat-icon>
                                            {{ t('smartEnrollProjects.detail.editSection') }}
                                        </button>
                                    </header>
                                    <div class="flex flex-wrap gap-2">
                                        <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">groups</mat-icon>
                                            {{ t('smartEnrollProjects.detail.summary.representatives', { min: reps.minRepresentatives, max: reps.maxRepresentatives }) }}
                                        </span>
                                        <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">notifications</mat-icon>
                                            {{ t('smartEnrollProjects.detail.representatives.notification.' + reps.notificationType) }}
                                        </span>
                                    </div>
                                </section>
                            }

                            <!-- 6. Integrations -->
                            <section
                                class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40"
                            >
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartEnrollProjects.setup.steps.integrations') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.integrations.subtitle') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(4)">
                                        <mat-icon class="!h-4 !w-4">edit</mat-icon>
                                        {{ t('smartEnrollProjects.detail.editSection') }}
                                    </button>
                                </header>

                                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:bg-gray-900/40">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.setup.integrations.redirect.title') }}
                                        </span>
                                        @if (integ.redirectUrl) {
                                            <div class="flex items-center gap-2">
                                                <code class="min-w-0 flex-1 truncate text-xs text-stone-800 dark:text-stone-200">{{ integ.redirectUrl }}</code>
                                                <button mat-icon-button type="button" (click)="copyValue(integ.redirectUrl, $event)" [attr.aria-label]="t('smartEnrollProjects.detail.copy')">
                                                    <mat-icon class="!h-4 !w-4">content_copy</mat-icon>
                                                </button>
                                            </div>
                                        } @else {
                                            <span class="text-sm text-stone-500">{{ t('smartEnrollProjects.detail.noValue') }}</span>
                                        }
                                    </div>
                                    <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:bg-gray-900/40">
                                        <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.setup.integrations.webhook.title') }}
                                        </span>
                                        @if (integ.webhook) {
                                            <code class="truncate text-xs text-stone-800 dark:text-stone-200">{{ integ.webhook }}</code>
                                        } @else {
                                            <span class="text-sm text-stone-500">{{ t('smartEnrollProjects.setup.integrations.webhook.none') }}</span>
                                        }
                                    </div>
                                </div>

                                <div class="mt-3 flex flex-wrap gap-2">
                                    <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">tune</mat-icon>
                                        {{
                                            integ.source === 'API'
                                                ? t('smartEnrollProjects.setup.integrations.source.api')
                                                : t('smartEnrollProjects.setup.integrations.source.none')
                                        }}
                                    </span>
                                    @if (integ.source === 'API' && integ.apiUrl) {
                                        <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">link</mat-icon>
                                            <code class="font-mono text-[11px]">{{ integ.apiUrl }}</code>
                                        </span>
                                    }
                                </div>
                            </section>

                            <!-- 7. Brand preview -->
                            <section
                                class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40"
                            >
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartEnrollProjects.detail.brand.title') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.brand.subtitle') }}
                                        </p>
                                    </div>
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(5)">
                                        <mat-icon class="!h-4 !w-4">edit</mat-icon>
                                        {{ t('smartEnrollProjects.detail.editSection') }}
                                    </button>
                                </header>

                                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                                    <div class="flex flex-col gap-2 rounded-xl border border-stone-200/80 bg-stone-50 p-3 dark:border-gray-700 dark:bg-gray-900/40">
                                        <p class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.brand.logo') }}
                                        </p>
                                        <div class="flex h-32 items-center justify-center overflow-hidden rounded-lg" [style.background-color]="brand.imageBackgroundColor">
                                            @if (brand.logo) {
                                                <img [src]="brand.logo" alt="" class="max-h-full max-w-full object-contain" />
                                            } @else {
                                                <span class="text-xs text-stone-500">{{ t('smartEnrollProjects.detail.noValue') }}</span>
                                            }
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-2 rounded-xl border border-stone-200/80 bg-stone-50 p-3 dark:border-gray-700 dark:bg-gray-900/40">
                                        <p class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartEnrollProjects.detail.brand.image') }}
                                        </p>
                                        <div class="flex h-32 items-center justify-center overflow-hidden rounded-lg" [style.background-color]="brand.imageBackgroundColor">
                                            @if (brand.image) {
                                                <img [src]="brand.image" alt="" class="max-h-full max-w-full object-contain" />
                                            } @else {
                                                <span class="text-xs text-stone-500">{{ t('smartEnrollProjects.detail.noValue') }}</span>
                                            }
                                        </div>
                                    </div>
                                </div>

                                <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
                                    @for (sw of swatchEntries(); track sw.key) {
                                        <div class="flex flex-col items-center gap-1 rounded-xl border border-stone-200/80 px-2 py-3 dark:border-gray-700">
                                            <span class="h-8 w-8 rounded-full border border-black/10 shadow-sm" [style.background-color]="sw.value"></span>
                                            <p class="m-0 text-[10px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                                {{ t(sw.labelKey) }}
                                            </p>
                                            <p class="m-0 font-mono text-[10px] text-stone-700 dark:text-stone-300">{{ sw.value }}</p>
                                        </div>
                                    }
                                </div>
                            </section>

                            <!-- 8. API integration -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <h2 class="text-base font-semibold text-stone-900 dark:text-white">
                                    {{ t('smartEnrollProjects.detail.sectionApi') }}
                                </h2>
                                <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                    {{ t('smartEnrollProjects.detail.apiIntro') }}
                                </p>
                                <div class="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                                    <div class="flex items-center justify-between gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                        <div class="min-w-0">
                                            <p class="text-[11px] uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                                {{ t('smartEnrollProjects.detail.projectId') }}
                                            </p>
                                            <code class="block truncate text-xs text-stone-800 dark:text-stone-200">{{ project()!._id }}</code>
                                        </div>
                                        <button
                                            mat-icon-button
                                            type="button"
                                            (click)="copyValue(project()!._id, $event)"
                                            [attr.aria-label]="t('smartEnrollProjects.detail.copy')"
                                        >
                                            <mat-icon class="icon-size-5" svgIcon="mat_outline:content_copy"></mat-icon>
                                        </button>
                                    </div>

                                    @if (flow(); as f) {
                                        <div class="flex items-center justify-between gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                            <div class="min-w-0">
                                                <p class="text-[11px] uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                                    {{ t('smartEnrollProjects.detail.projectFlowId') }}
                                                </p>
                                                <code class="block truncate text-xs text-stone-800 dark:text-stone-200">{{ f._id }}</code>
                                            </div>
                                            <button
                                                mat-icon-button
                                                type="button"
                                                (click)="copyValue(f._id, $event)"
                                                [attr.aria-label]="t('smartEnrollProjects.detail.copy')"
                                            >
                                                <mat-icon class="icon-size-5" svgIcon="mat_outline:content_copy"></mat-icon>
                                            </button>
                                        </div>
                                    }
                                </div>
                                <p class="mt-4 text-xs text-stone-500 dark:text-stone-400">
                                    {{ t('smartEnrollProjects.detail.documentation') }}
                                    <a
                                        [href]="docsUrl()"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="font-semibold text-primary-600 hover:underline"
                                        >{{ t('smartEnrollProjects.detail.viewDocs') }}</a
                                    >
                                </p>
                            </section>

                            <!-- 9. Data retention & privacy -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <header class="mb-5 flex flex-wrap items-start justify-between gap-3">
                                    <div class="flex items-start gap-3">
                                        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/60 dark:text-blue-300">
                                            <mat-icon class="icon-size-5 !text-current" svgIcon="heroicons_outline:shield-check"></mat-icon>
                                        </div>
                                        <div>
                                            <div class="flex items-center gap-2">
                                                <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                                    {{ t('smartEnrollProjects.detail.retention.title') }}
                                                </h2>
                                                <span class="inline-flex items-center gap-1 rounded-full border border-blue-100 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-600 dark:border-blue-800/60 dark:bg-blue-950/60 dark:text-blue-300">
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

                                <!-- Read-only Summary (Normalized to match Granular Rules) -->
                                @if (!editingRetention()) {
                                    <div class="space-y-6">
                                        <!-- Mode status banner -->
                                        <div
                                            class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
                                            [ngClass]="{
                                                'border-blue-200 bg-blue-50/50 dark:border-blue-900/40 dark:bg-blue-950/20': effectiveRetentionIsOverride(),
                                                'border-stone-200/80 bg-stone-50/80 dark:border-gray-800 dark:bg-gray-800/40': !effectiveRetentionIsOverride()
                                            }"
                                        >
                                            <div class="flex items-center gap-3">
                                                <span
                                                    class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                                                    [ngClass]="{
                                                        'border border-blue-200 bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300': effectiveRetentionIsOverride(),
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

                                        <!-- Project Data-Type Granular Rules (Read-Only Preview matching Screenshot 2) -->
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
                                                            class="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/60"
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
                                                <!-- Document Images (Front / Back) -->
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
                                                                <p class="mt-1 text-xs text-blue-700 dark:text-blue-300">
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
                                    <!-- Interactive Edit Form (Normalized with Settings page) -->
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
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProjectDetailComponent, { className: "ProjectDetailComponent", filePath: "src/app/modules/smart-enroll/projects/project-detail/project-detail.component.ts", lineNumber: 151 });
})();
export {
  ProjectDetailComponent
};
//# sourceMappingURL=chunk-AUEFNZSV.js.map
