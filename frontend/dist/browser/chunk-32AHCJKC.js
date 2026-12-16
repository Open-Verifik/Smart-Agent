import {
  BUSINESS_VERIFY_STYLES
} from "./chunk-3Y7D2DZW.js";
import {
  SmartBusinessService
} from "./chunk-IOVNMJMT.js";
import {
  isIncompleteSmartAccessWizard,
  resumeStepIndex
} from "./chunk-H3FBMRRA.js";
import {
  UnifiedCreditChipComponent
} from "./chunk-H2MJK6SS.js";
import "./chunk-SXOKGPQ7.js";
import {
  AuthRequiredGateService
} from "./chunk-56BHLORC.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-MBSBNVYK.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-NFH7LBMG.js";
import {
  DateTime
} from "./chunk-6QCC24DR.js";
import "./chunk-2CBYOEVB.js";
import {
  HasStaffPermissionDirective,
  TeamFilterSelectComponent,
  extractProjectTeam
} from "./chunk-UZJNZTZO.js";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-JEW63HMO.js";
import "./chunk-QNPQGPNL.js";
import "./chunk-RSNAJTRJ.js";
import "./chunk-SMAPNJYI.js";
import "./chunk-263XHUXA.js";
import "./chunk-V5O5XDRI.js";
import "./chunk-RA3CX753.js";
import "./chunk-4XNUWOE4.js";
import "./chunk-WF4LQYBZ.js";
import "./chunk-LIVZONM4.js";
import "./chunk-KIDCOZ6S.js";
import "./chunk-XS3YI2SQ.js";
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
import "./chunk-2WYJ6R7E.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-MTVFKSFA.js";
import {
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
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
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
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-business/projects/project-list/business-project-list.component.ts
var _forTrack0 = ($index, $item) => $item._id;
function BusinessProjectListComponent_ng_container_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "unified-credit-chip", 13);
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "mat-progress-spinner", 22);
    \u0275\u0275elementEnd();
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r1.error()));
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_29_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_29_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createProject());
    });
    \u0275\u0275element(1, "mat-icon", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.list.createFirstBtn"), " ");
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 23);
    \u0275\u0275element(2, "mat-icon", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 25);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 26);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, BusinessProjectListComponent_ng_container_0_Conditional_29_button_7_Template, 3, 1, "button", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.emptyTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.emptySubtitle"));
    \u0275\u0275advance();
    \u0275\u0275property("hasStaffPermission", "smartBusinessProjects.create");
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_30_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createProject());
    });
    \u0275\u0275elementStart(1, "div", 32);
    \u0275\u0275element(2, "mat-icon", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 33)(4, "h2", 34);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 35);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 36);
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "span", 37);
    \u0275\u0275text(11, "\u203A");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275attribute("aria-label", t_r4("smartBusiness.list.newProjectBtn"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.newProjectTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.newProjectSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.list.newProjectBtn"), " ");
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 41);
  }
  if (rf & 2) {
    const project_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r7.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "mat-icon", 6);
    \u0275\u0275elementEnd();
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 53);
    \u0275\u0275element(1, "span", 77);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tb_r8 = ctx;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", tb_r8.color || "#6366f1");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tb_r8.name, " ");
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const project_r7 = \u0275\u0275nextContext().$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", t_r4("smartBusiness.common.updated"), ": ", ctx_r1.formatUpdated(project_r7.updatedAt), "");
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 38);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_article_click_0_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openProjectOrResume(project_r7, $event));
    });
    \u0275\u0275elementStart(1, "div", 39)(2, "div", 40);
    \u0275\u0275template(3, BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Conditional_3_Template, 1, 1, "img", 41)(4, BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Conditional_4_Template, 2, 0, "div", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 43)(6, "h2", 44);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 45)(9, "span", 46);
    \u0275\u0275element(10, "span", 47);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 48)(13, "span", 49);
    \u0275\u0275text(14, "KYB");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 50);
    \u0275\u0275text(16, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 51);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "mat-slide-toggle", 52);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_mat_slide_toggle_click_19_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_mat_slide_toggle_change_19_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onStatusToggle($event, project_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Conditional_20_Template, 3, 3, "span", 53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "button", 54);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_21_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(22, "mat-icon", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "mat-menu", null, 0)(25, "button", 56);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_25_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openLiveVerification(project_r7, $event));
    });
    \u0275\u0275element(26, "mat-icon", 57);
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "button", 56);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_29_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyLiveUrl(project_r7, $event));
    });
    \u0275\u0275element(30, "mat-icon", 58);
    \u0275\u0275elementStart(31, "span");
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "button", 56);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_33_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openProject(project_r7, $event));
    });
    \u0275\u0275element(34, "mat-icon", 59);
    \u0275\u0275elementStart(35, "span");
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "button", 56);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_37_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRecords(project_r7, $event));
    });
    \u0275\u0275element(38, "mat-icon", 60);
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(41, "div", 61);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_div_click_41_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(42, "button", 62);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_42_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r7, 1, $event));
    });
    \u0275\u0275element(43, "mat-icon", 63);
    \u0275\u0275elementStart(44, "span", 64);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "span", 65);
    \u0275\u0275text(47, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "button", 62);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_48_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r7, 2, $event));
    });
    \u0275\u0275element(49, "mat-icon", 66);
    \u0275\u0275elementStart(50, "span", 64);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "span", 65);
    \u0275\u0275text(53, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "button", 62);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_54_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r7, 3, $event));
    });
    \u0275\u0275element(55, "mat-icon", 67);
    \u0275\u0275elementStart(56, "span", 64);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span", 65);
    \u0275\u0275text(59, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "button", 68);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_60_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSection(project_r7, "api", $event));
    });
    \u0275\u0275element(61, "mat-icon", 69);
    \u0275\u0275elementStart(62, "span", 64);
    \u0275\u0275text(63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "span", 65);
    \u0275\u0275text(65, "\u203A");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(66, BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Conditional_66_Template, 2, 2, "div", 70);
    \u0275\u0275elementStart(67, "div", 71);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_div_click_67_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(68, "button", 72);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_68_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openLiveVerification(project_r7, $event));
    });
    \u0275\u0275element(69, "mat-icon", 73);
    \u0275\u0275text(70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "div", 74)(72, "button", 75);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_72_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openProject(project_r7, $event));
    });
    \u0275\u0275text(73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "button", 76);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template_button_click_74_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRecords(project_r7, $event));
    });
    \u0275\u0275text(75);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_22_0;
    const project_r7 = ctx.$implicit;
    const projectMenu_r9 = \u0275\u0275reference(24);
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional((project_r7.branding == null ? null : project_r7.branding.logo) ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(project_r7.name || project_r7._id);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pill-on", project_r7.status === "active")("pill-off", project_r7.status !== "active");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", project_r7.status === "active" ? t_r4("smartBusiness.common.active") : t_r4("smartBusiness.common.draft"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("title", ctx_r1.getStyleName(project_r7) || "KYB");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.getStyleName(project_r7));
    \u0275\u0275advance();
    \u0275\u0275property("checked", project_r7.status === "active");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_22_0 = ctx_r1.teamBadge(project_r7)) ? 20 : -1, tmp_22_0);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", projectMenu_r9);
    \u0275\u0275attribute("aria-label", t_r4("smartBusiness.list.moreActions"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.openLiveVerification"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.detail.copyLink"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.edit"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.common.viewRecords"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.companyIntake"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.corporateDocs"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.representativesPolicy"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.integrations"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(project_r7.updatedAt ? 66 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.list.openLiveVerification"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.list.details"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.list.dossiersBtn"), " ");
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275template(1, BusinessProjectListComponent_ng_container_0_Conditional_30_button_1_Template, 12, 4, "button", 29);
    \u0275\u0275repeaterCreate(2, BusinessProjectListComponent_ng_container_0_Conditional_30_For_3_Template, 76, 25, "article", 30, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("hasStaffPermission", "smartBusinessProjects.create");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.projects());
  }
}
function BusinessProjectListComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 2)(2, "div", 3)(3, "header", 4)(4, "div", 5);
    \u0275\u0275element(5, "mat-icon", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h1", 7);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 8);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 9)(12, "a", 10);
    \u0275\u0275text(13, "Verifik");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 11);
    \u0275\u0275text(15, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 12);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 11);
    \u0275\u0275text(19, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 12);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, BusinessProjectListComponent_ng_container_0_Conditional_22_Template, 1, 0, "unified-credit-chip", 13);
    \u0275\u0275elementStart(23, "div", 14)(24, "app-team-filter-select", 15);
    \u0275\u0275listener("valueChange", function BusinessProjectListComponent_ng_container_0_Template_app_team_filter_select_valueChange_24_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onTeamFilterChange($event));
    })("teamsLoaded", function BusinessProjectListComponent_ng_container_0_Template_app_team_filter_select_teamsLoaded_24_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.availableTeams.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 16)(26, "div", 17);
    \u0275\u0275template(27, BusinessProjectListComponent_ng_container_0_Conditional_27_Template, 2, 0, "div", 18)(28, BusinessProjectListComponent_ng_container_0_Conditional_28_Template, 3, 3, "div", 19)(29, BusinessProjectListComponent_ng_container_0_Conditional_29_Template, 8, 3, "div", 20)(30, BusinessProjectListComponent_ng_container_0_Conditional_30_Template, 4, 1, "div", 21);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.subtitle"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r4("nav.smart_business"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.list.title"));
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.loading() ? 22 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.selectedTeam());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.loading() ? 27 : ctx_r1.error() ? 28 : ctx_r1.projects().length === 0 ? 29 : 30);
  }
}
var BusinessProjectListComponent = class _BusinessProjectListComponent {
  constructor(router, businessService, transloco, clipboard, snackBar) {
    this._transloco = null;
    this._authGate = null;
    this.projects = signal([]);
    this.loading = signal(true);
    this.error = signal(null);
    this.selectedTeam = signal("");
    this.availableTeams = signal([]);
    this._router = router || inject(Router, { optional: true });
    this._businessService = businessService || inject(SmartBusinessService, { optional: true });
    try {
      this._transloco = transloco ?? inject(TranslocoService, { optional: true });
    } catch {
      this._transloco = null;
    }
    try {
      this._authGate = inject(AuthRequiredGateService, { optional: true });
    } catch {
      this._authGate = null;
    }
    this._clipboard = clipboard || inject(Clipboard, { optional: true });
    this._snackBar = snackBar || inject(MatSnackBar, { optional: true });
  }
  onTeamFilterChange(teamId) {
    this.selectedTeam.set(teamId || "");
    this._loadProjects();
  }
  teamBadge(project) {
    return extractProjectTeam(project.team, this.availableTeams());
  }
  ngOnInit() {
    if (this._authGate) {
      this._authGate.runWithAuthOrDialog({
        onAuthenticated: () => this._loadProjects(),
        panelClass: "auth-required-dialog"
      });
      return;
    }
    this._loadProjects();
  }
  _loadProjects() {
    this.loading.set(true);
    this.error.set(null);
    const team = this.selectedTeam() || void 0;
    const req$ = team ? this._businessService.listProjects(team) : this._businessService.listProjects();
    req$.subscribe({
      next: (list) => {
        this.projects.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set("smartBusiness.list.loadError");
      }
    });
  }
  createProject() {
    void this._router.navigate(["/smart-business/projects", "new", "setup", "0"]);
  }
  openProject(p, event) {
    event?.stopPropagation();
    void this._router.navigate(["/smart-business/projects", p._id]);
  }
  openProjectOrResume(p, event) {
    event?.stopPropagation();
    if (isIncompleteSmartAccessWizard(p, 6)) {
      void this._router.navigate(["/smart-business/projects", p._id, "setup", resumeStepIndex(p, 6)]);
      return;
    }
    this.openProject(p);
  }
  openSetup(p, step = 0, event) {
    event?.stopPropagation();
    void this._router.navigate(["/smart-business/projects", p._id, "setup", step]);
  }
  openRecords(p, event) {
    event?.stopPropagation();
    void this._router.navigate(["/smart-business/projects", p._id, "records"]);
  }
  openSection(p, section, event) {
    event?.stopPropagation();
    void this._router.navigate(["/smart-business/projects", p._id], {
      queryParams: { section }
    });
  }
  currentFlow(p) {
    const flows = p?.projectFlows;
    if (!flows?.length)
      return void 0;
    return flows.find((f) => f.status === "active") ?? flows[0];
  }
  openLiveVerification(p, event) {
    event?.stopPropagation();
    const url = this.getLiveVerificationUrl(p);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }
  copyLiveUrl(p, event) {
    event?.stopPropagation();
    const url = this.getLiveVerificationUrl(p);
    if (url) {
      this._clipboard.copy(url);
      const msg = this._transloco?.translate("smartBusiness.detail.linkCopied") || "Copied";
      this._snackBar.open(msg, void 0, { duration: 2500 });
    }
  }
  getLiveVerificationUrl(p) {
    if (!p?._id)
      return "";
    const base = (environment.kycBaseUrl || "https://access.verifik.co").replace(/\/+$/, "");
    return `${base}/verify-business/${p._id}`;
  }
  getStyleId(p) {
    const os = this.currentFlow(p)?.onboardingSettings;
    const raw = os?.verifyStyle || (typeof os?.style === "string" ? os.style.replace(/^style_/i, "") : "") || "a";
    return String(raw).toLowerCase();
  }
  getStyleName(p) {
    const styleId = this.getStyleId(p);
    const translated = this._transloco?.translate(`smartBusiness.styles.${styleId}_name`);
    if (translated && translated !== `smartBusiness.styles.${styleId}_name`) {
      return `${styleId.toUpperCase()} \u2014 ${translated}`;
    }
    const found = BUSINESS_VERIFY_STYLES.find((s) => s.id === styleId);
    if (!found)
      return styleId.toUpperCase();
    const lang = (this._transloco?.getActiveLang() || "en").toLowerCase();
    const label = lang.startsWith("es") ? found.nameEs : found.nameEn;
    return `${found.id.toUpperCase()} \u2014 ${label}`;
  }
  formatUpdated(date) {
    if (!date)
      return "";
    try {
      const dt = DateTime.fromISO(date);
      if (!dt.isValid)
        return "";
      const lang = (this._transloco?.getActiveLang() || "en").toLowerCase();
      return dt.setLocale(lang).toRelative() || dt.toFormat("yyyy-LL-dd");
    } catch {
      return "";
    }
  }
  onStatusToggle(event, project) {
    const newStatus = event.checked ? "active" : "draft";
    const prevStatus = project.status;
    project.status = newStatus;
    const flow = this.currentFlow(project);
    if (flow) {
      flow.status = newStatus;
    }
    this.projects.update((list) => [...list]);
    if (flow?._id) {
      this._businessService.updateProjectFlow(flow._id, { status: newStatus }).subscribe({
        error: () => {
        }
      });
    }
    this._businessService.updateProject(project._id, { status: newStatus }).subscribe({
      next: (res) => {
        if (res?.data) {
          this.projects.update((list) => list.map((item) => item._id === project._id ? __spreadValues(__spreadValues({}, item), res.data) : item));
        }
      },
      error: () => {
        if (event?.source) {
          event.source.checked = prevStatus === "active";
        }
        project.status = prevStatus;
        if (flow)
          flow.status = prevStatus;
        this.projects.update((list) => [...list]);
      }
    });
  }
  static {
    this.\u0275fac = function BusinessProjectListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BusinessProjectListComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(SmartBusinessService), \u0275\u0275directiveInject(TranslocoService), \u0275\u0275directiveInject(Clipboard), \u0275\u0275directiveInject(MatSnackBar));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BusinessProjectListComponent, selectors: [["business-project-list"]], decls: 1, vars: 0, consts: [["projectMenu", "matMenu"], [4, "transloco"], [1, "page"], [1, "inner"], [1, "hero"], [1, "hero-icon"], ["svgIcon", "heroicons_outline:building-office-2"], [1, "title"], [1, "subtitle"], [1, "crumb"], ["routerLink", "/chat", 1, "crumb-link"], [1, "crumb-sep"], [1, "crumb-here"], ["product", "smartBusiness"], [1, "mb-4", "flex", "flex-wrap", "items-center", "justify-end", "gap-3"], [3, "valueChange", "teamsLoaded", "value"], [1, "workspace"], [1, "workspace__main"], [1, "state-loading"], [1, "banner-error"], [1, "empty-hero-card"], [1, "grid"], ["diameter", "40", "mode", "indeterminate"], [1, "empty-hero-icon"], ["svgIcon", "heroicons_outline:plus-circle"], [1, "empty-hero-title"], [1, "empty-hero-text"], ["mat-flat-button", "", "color", "primary", "type", "button", "class", "empty-hero-cta", 3, "click", 4, "hasStaffPermission"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "empty-hero-cta", 3, "click"], ["type", "button", "class", "card card-create", 3, "click", 4, "hasStaffPermission"], [1, "card"], ["type", "button", 1, "card", "card-create", 3, "click"], [1, "card-create-icon"], [1, "card-create-copy"], [1, "card-create-title"], [1, "card-create-text"], [1, "card-create-cta"], ["aria-hidden", "true"], [1, "card", 3, "click"], [1, "card-top"], [1, "card-brand"], ["alt", "", 1, "logo", 3, "src"], [1, "logo-fallback"], [1, "card-heading"], [1, "card-title"], [1, "status-row"], [1, "pill"], [1, "pill-dot"], [1, "version-badge", "version-badge-v2"], [1, "version-badge-tag"], [1, "version-badge-sep"], [1, "version-badge-style"], ["color", "primary", 3, "click", "change", "checked"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-slate-200", "bg-slate-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-slate-700"], ["type", "button", "mat-icon-button", "", 1, "menu-btn", 3, "click", "matMenuTriggerFor"], ["svgIcon", "heroicons_outline:ellipsis-vertical"], ["mat-menu-item", "", "type", "button", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:link", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:pencil-square", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:folder-open", 1, "menu-item-icon"], [1, "rows", 3, "click"], ["type", "button", 1, "row", 3, "click"], ["svgIcon", "heroicons_outline:building-office", 1, "row-ic"], [1, "row-label"], ["aria-hidden", "true", 1, "row-chev"], ["svgIcon", "heroicons_outline:document-duplicate", 1, "row-ic"], ["svgIcon", "heroicons_outline:user-group", 1, "row-ic"], ["type", "button", 1, "row", "row-last", 3, "click"], ["svgIcon", "heroicons_outline:code-bracket", 1, "row-ic"], [1, "meta"], [1, "card-actions", 3, "click"], ["type", "button", 1, "btn-live", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "btn-live-icon"], [1, "card-actions-row"], ["type", "button", 1, "btn-primary", 3, "click"], ["type", "button", 1, "btn-secondary", 3, "click"], [1, "h-1.5", "w-1.5", "rounded-full"]], template: function BusinessProjectListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, BusinessProjectListComponent_ng_container_0_Template, 31, 7, "ng-container", 1);
      }
    }, dependencies: [
      ClipboardModule,
      CommonModule,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatIconModule,
      MatIcon,
      MatMenuModule,
      MatMenu,
      MatMenuItem,
      MatMenuTrigger,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSlideToggleModule,
      MatSlideToggle,
      MatSnackBarModule,
      TranslocoModule,
      TranslocoDirective,
      TranslocoPipe,
      HasStaffPermissionDirective,
      TeamFilterSelectComponent,
      UnifiedCreditChipComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.page[_ngcontent-%COMP%] {\n  min-height: 100%;\n  background: rgb(249, 250, 251);\n}\n.inner[_ngcontent-%COMP%] {\n  max-width: 88rem;\n  margin: 0 auto;\n  padding: 2rem 1.25rem 3rem;\n}\n.workspace[_ngcontent-%COMP%] {\n  display: block;\n}\n.hero[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.hero-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgb(236, 253, 245);\n  border: 1px solid rgb(167, 243, 208);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(5, 150, 105);\n  flex-shrink: 0;\n}\n.hero-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  font-size: 26px;\n}\n.title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.875rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.subtitle[_ngcontent-%COMP%] {\n  margin: 0.4rem 0 0;\n  font-size: 1rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.crumb[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n  margin-bottom: 1.5rem;\n}\n.crumb-link[_ngcontent-%COMP%] {\n  color: rgb(55, 65, 81);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.crumb-sep[_ngcontent-%COMP%] {\n  margin: 0 0.35rem;\n  color: rgb(209, 213, 219);\n}\n.crumb-here[_ngcontent-%COMP%] {\n  color: rgb(75, 85, 99);\n}\n.state-loading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.banner-error[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  border: 1px solid rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(127, 29, 29);\n  padding: 0.85rem 1rem;\n  font-size: 0.9rem;\n}\n.empty-hero-card[_ngcontent-%COMP%] {\n  max-width: 36rem;\n  margin: 0 auto;\n  text-align: center;\n  padding: 2.75rem 1.75rem 2.25rem;\n  border-radius: 18px;\n  border: 1px solid rgb(229, 231, 235);\n  background:\n    linear-gradient(\n      180deg,\n      #fff 0%,\n      rgb(248, 250, 252) 100%);\n  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.08);\n}\n.empty-hero-icon[_ngcontent-%COMP%] {\n  width: 4rem;\n  height: 4rem;\n  margin: 0 auto 1.25rem;\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgb(236, 253, 245);\n  border: 1px solid rgb(167, 243, 208);\n  color: rgb(5, 150, 105);\n}\n.empty-hero-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 2.25rem;\n  height: 2.25rem;\n  font-size: 2.25rem;\n}\n.empty-hero-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.empty-hero-text[_ngcontent-%COMP%] {\n  margin: 0.65rem auto 0;\n  max-width: 26rem;\n  font-size: 0.9375rem;\n  line-height: 1.55;\n  color: rgb(107, 114, 128);\n}\n.empty-hero-cta[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n  min-width: 12rem;\n  border-radius: 12px !important;\n  padding: 0.5rem 1.25rem !important;\n  font-weight: 600 !important;\n}\n.empty-hero-cta[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin-right: 0.35rem;\n  vertical-align: middle;\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .page[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .page[_ngcontent-%COMP%] {\n  background: #0f0f1f;\n}\n.dark[_nghost-%COMP%]   .banner-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .banner-error[_ngcontent-%COMP%] {\n  border-color: rgba(248, 113, 113, 0.35);\n  background: rgba(127, 29, 29, 0.28);\n  color: #fecaca;\n}\n.dark[_nghost-%COMP%]   .title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .subtitle[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .subtitle[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb-sep[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .crumb-link[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-link[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb-here[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-here[_ngcontent-%COMP%] {\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .empty-hero-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-card[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .empty-hero-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-icon[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.15);\n  border-color: rgba(52, 211, 153, 0.28);\n  color: rgb(52, 211, 153);\n}\n.dark[_nghost-%COMP%]   .empty-hero-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .empty-hero-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-text[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .hero-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.15);\n  border-color: rgba(52, 211, 153, 0.28);\n  color: rgb(52, 211, 153);\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .logo-fallback[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .logo-fallback[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .card-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.2);\n  color: rgb(167, 243, 208);\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(52, 211, 153);\n}\n.dark[_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(100, 116, 139);\n}\n.dark[_nghost-%COMP%]   .version-badge-v2[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .version-badge-v2[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.16);\n  color: #6ee7b7;\n  border-color: rgba(52, 211, 153, 0.35);\n}\n.dark[_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n  border-color: rgba(255, 255, 255, 0.1);\n  background: rgba(255, 255, 255, 0.04);\n  box-shadow: none;\n}\n.dark[_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%]:hover {\n  color: #f8fafc;\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.16);\n}\n.dark[_nghost-%COMP%]   .rows[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .rows[_ngcontent-%COMP%] {\n  border-top-color: rgba(255, 255, 255, 0.06);\n}\n.dark[_nghost-%COMP%]   .row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(255, 255, 255, 0.06);\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .row[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .row[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.04);\n}\n.dark[_nghost-%COMP%]   .row-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row-ic[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .row-chev[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row-chev[_ngcontent-%COMP%] {\n  color: rgb(52, 211, 153);\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%] {\n  background: transparent;\n  border-color: rgb(52, 211, 153);\n  color: rgb(167, 243, 208);\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:hover {\n  background: rgba(16, 185, 129, 0.15);\n  border-color: rgb(110, 231, 183);\n  color: rgb(209, 250, 229);\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:active, .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:active {\n  background: rgba(16, 185, 129, 0.25);\n}\n.dark[_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  color: #f8fafc;\n  border-color: rgba(255, 255, 255, 0.1);\n}\n.dark[_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.16);\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card[_ngcontent-%COMP%] {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.1rem 1.15rem 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n  text-align: left;\n}\n.card[_ngcontent-%COMP%]:hover {\n  border-color: rgb(209, 213, 219);\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);\n}\n.card-create[_ngcontent-%COMP%] {\n  appearance: none;\n  background:\n    linear-gradient(\n      180deg,\n      rgb(236, 253, 245) 0%,\n      #ffffff 100%);\n  border-style: dashed;\n  border-color: rgb(167, 243, 208);\n  align-items: stretch;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    box-shadow 0.15s ease,\n    transform 0.15s ease;\n}\n.card-create[_ngcontent-%COMP%]:hover {\n  border-color: rgb(52, 211, 153);\n  background:\n    linear-gradient(\n      180deg,\n      rgb(209, 250, 229) 0%,\n      #ffffff 100%);\n  box-shadow: 0 6px 18px rgba(16, 185, 129, 0.12);\n  transform: translateY(-1px);\n}\n.card-create[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  border-color: rgb(16, 185, 129);\n  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.25);\n}\n.card-create-icon[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(209, 250, 229);\n  color: rgb(5, 150, 105);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.card-create-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.85rem;\n  height: 1.85rem;\n  font-size: 1.85rem;\n}\n.card-create-copy[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.card-create-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n  color: rgb(17, 24, 39);\n}\n.card-create-text[_ngcontent-%COMP%] {\n  margin: 0.35rem 0 0;\n  color: rgb(75, 85, 99);\n  font-size: 0.875rem;\n  line-height: 1.5;\n}\n.card-create-cta[_ngcontent-%COMP%] {\n  margin-top: auto;\n  align-self: flex-end;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.55rem 1rem;\n  border-radius: 999px;\n  background: rgb(5, 150, 105);\n  color: #fff;\n  font-weight: 600;\n  font-size: 0.875rem;\n}\n.dark[_nghost-%COMP%]   .card-create[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      180deg,\n      rgba(16, 185, 129, 0.12) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n  border-color: rgba(52, 211, 153, 0.35);\n}\n.dark[_nghost-%COMP%]   .card-create[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .card-create[_ngcontent-%COMP%]:hover {\n  border-color: rgb(52, 211, 153);\n  background:\n    linear-gradient(\n      180deg,\n      rgba(16, 185, 129, 0.2) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n}\n.dark[_nghost-%COMP%]   .card-create-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-icon[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.18);\n  color: rgb(167, 243, 208);\n}\n.dark[_nghost-%COMP%]   .card-create-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .card-create-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-text[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.card-top[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 0.65rem;\n  position: relative;\n}\n.card-brand[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.logo[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  object-fit: contain;\n}\n.logo-fallback[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(243, 244, 246);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(107, 114, 128);\n}\n.card-heading[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.card-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.status-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  border-radius: 999px;\n  padding: 0.2rem 0.55rem 0.2rem 0.4rem;\n  font-size: 0.72rem;\n  font-weight: 650;\n  letter-spacing: 0.02em;\n}\n.pill-dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.pill-on[_ngcontent-%COMP%] {\n  background: rgb(209, 250, 229);\n  color: rgb(6, 95, 70);\n}\n.pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(5, 150, 105);\n}\n.pill-off[_ngcontent-%COMP%] {\n  background: rgb(243, 244, 246);\n  color: rgb(75, 85, 99);\n}\n.pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(156, 163, 175);\n}\n.version-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  border-radius: 999px;\n  padding: 0.18rem 0.55rem;\n  font-size: 0.7rem;\n  line-height: 1;\n  letter-spacing: 0.02em;\n  border: 1px solid transparent;\n}\n.version-badge-tag[_ngcontent-%COMP%] {\n  font-weight: 750;\n}\n.version-badge-sep[_ngcontent-%COMP%] {\n  opacity: 0.6;\n  font-weight: 600;\n}\n.version-badge-style[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.version-badge-v2[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #047857;\n  border-color: rgba(16, 185, 129, 0.28);\n}\n.menu-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin: 0;\n  justify-self: end;\n  align-self: start;\n  color: rgb(55, 65, 81);\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 999px;\n  background: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n}\n.menu-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(17, 24, 39);\n  background: rgb(249, 250, 251);\n  border-color: rgb(209, 213, 219);\n}\n.menu-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  font-size: 22px;\n}\n.menu-item-icon[_ngcontent-%COMP%] {\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  font-size: 1.15rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: rgb(107, 114, 128);\n}\n.rows[_ngcontent-%COMP%] {\n  border-top: 1px solid rgb(243, 244, 246);\n  margin-top: 0.15rem;\n}\n.row[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.65rem 0.15rem;\n  border: none;\n  border-bottom: 1px solid rgb(243, 244, 246);\n  background: transparent;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  color: rgb(17, 24, 39);\n}\n.row-last[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.row[_ngcontent-%COMP%]:hover {\n  background: rgb(249, 250, 251);\n}\n.row-ic[_ngcontent-%COMP%] {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n  color: rgb(107, 114, 128);\n  flex-shrink: 0;\n}\n.row-label[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 0.9rem;\n  font-weight: 500;\n}\n.row-chev[_ngcontent-%COMP%] {\n  color: rgb(5, 150, 105);\n  font-size: 1.25rem;\n  font-weight: 300;\n  line-height: 1;\n}\n.meta[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(156, 163, 175);\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n  margin-top: 0.35rem;\n}\n.card-actions-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.btn-live[_ngcontent-%COMP%] {\n  width: 100%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 999px;\n  padding: 0.62rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  cursor: pointer;\n  color: rgb(5, 150, 105);\n  background: rgb(255, 255, 255);\n  border: 1.5px solid rgb(5, 150, 105);\n  box-shadow: none;\n  transition:\n    background-color 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.btn-live[_ngcontent-%COMP%]:hover {\n  background: rgb(236, 253, 245);\n  border-color: rgb(4, 120, 87);\n  color: rgb(4, 120, 87);\n}\n.btn-live[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid rgb(16, 185, 129);\n  outline-offset: 2px;\n}\n.btn-live[_ngcontent-%COMP%]:active {\n  background: rgb(209, 250, 229);\n}\n.btn-live-icon[_ngcontent-%COMP%] {\n  width: 1.05rem !important;\n  height: 1.05rem !important;\n  font-size: 1.05rem !important;\n  flex-shrink: 0;\n  color: inherit;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 6rem;\n  border: none;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: rgb(5, 150, 105);\n  color: #fff;\n  transition: background-color 0.15s ease;\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: rgb(4, 120, 87);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 6rem;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border: 1px solid rgb(229, 231, 235);\n  transition: border-color 0.15s ease, background-color 0.15s ease;\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  border-color: rgb(209, 213, 219);\n  background: rgb(249, 250, 251);\n}\n/*# sourceMappingURL=business-project-list.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessProjectListComponent, [{
    type: Component,
    args: [{ selector: "business-project-list", standalone: true, imports: [
      ClipboardModule,
      CommonModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatMenuModule,
      MatProgressSpinnerModule,
      MatSlideToggleModule,
      MatSnackBarModule,
      TranslocoModule,
      HasStaffPermissionDirective,
      TeamFilterSelectComponent,
      UnifiedCreditChipComponent
    ], template: `<ng-container *transloco="let t">
    <div class="page">
        <div class="inner">
            <header class="hero">
                <div class="hero-icon">
                    <mat-icon svgIcon="heroicons_outline:building-office-2"></mat-icon>
                </div>
                <div>
                    <h1 class="title">{{ t('smartBusiness.list.title') }}</h1>
                    <p class="subtitle">{{ t('smartBusiness.list.subtitle') }}</p>
                </div>
            </header>

            <div class="crumb">
                <a routerLink="/chat" class="crumb-link">Verifik</a>
                <span class="crumb-sep">/</span>
                <span class="crumb-here">{{ t('nav.smart_business') }}</span>
                <span class="crumb-sep">/</span>
                <span class="crumb-here">{{ t('smartBusiness.list.title') }}</span>
            </div>

            @if (!loading()) {
                <unified-credit-chip product="smartBusiness"></unified-credit-chip>
            }

            <div class="mb-4 flex flex-wrap items-center justify-end gap-3">
                <app-team-filter-select
                    [value]="selectedTeam()"
                    (valueChange)="onTeamFilterChange($event)"
                    (teamsLoaded)="availableTeams.set($event)"
                ></app-team-filter-select>
            </div>

            <div class="workspace">
                <div class="workspace__main">
                    @if (loading()) {
                        <div class="state-loading">
                            <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
                        </div>
                    } @else if (error()) {
                        <div class="banner-error">{{ error()! | transloco }}</div>
                    } @else if (projects().length === 0) {
                        <div class="empty-hero-card">
                            <div class="empty-hero-icon">
                                <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                            </div>
                            <h2 class="empty-hero-title">{{ t('smartBusiness.list.emptyTitle') }}</h2>
                            <p class="empty-hero-text">{{ t('smartBusiness.list.emptySubtitle') }}</p>
                            <button
                                *hasStaffPermission="'smartBusinessProjects.create'"
                                mat-flat-button
                                color="primary"
                                type="button"
                                class="empty-hero-cta"
                                (click)="createProject()"
                            >
                                <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                                {{ t('smartBusiness.list.createFirstBtn') }}
                            </button>
                        </div>
                    } @else {
                        <div class="grid">
                            <button
                                *hasStaffPermission="'smartBusinessProjects.create'"
                                type="button"
                                class="card card-create"
                                (click)="createProject()"
                                [attr.aria-label]="t('smartBusiness.list.newProjectBtn')"
                            >
                                <div class="card-create-icon">
                                    <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                                </div>
                                <div class="card-create-copy">
                                    <h2 class="card-create-title">{{ t('smartBusiness.list.newProjectTitle') }}</h2>
                                    <p class="card-create-text">{{ t('smartBusiness.list.newProjectSubtitle') }}</p>
                                </div>
                                <span class="card-create-cta">
                                    {{ t('smartBusiness.list.newProjectBtn') }}
                                    <span aria-hidden="true">\u203A</span>
                                </span>
                            </button>

                            @for (project of projects(); track project._id) {
                                <article class="card" (click)="openProjectOrResume(project, $event)">
                                    <div class="card-top">
                                        <div class="card-brand">
                                            @if (project.branding?.logo) {
                                                <img class="logo" [src]="project.branding!.logo" alt="" />
                                            } @else {
                                                <div class="logo-fallback">
                                                    <mat-icon svgIcon="heroicons_outline:building-office-2"></mat-icon>
                                                </div>
                                            }
                                        </div>
                                        <div class="card-heading">
                                            <h2 class="card-title">{{ project.name || project._id }}</h2>
                                            <div class="status-row">
                                                <span
                                                    class="pill"
                                                    [class.pill-on]="project.status === 'active'"
                                                    [class.pill-off]="project.status !== 'active'"
                                                >
                                                    <span class="pill-dot"></span>
                                                    {{
                                                        project.status === 'active'
                                                            ? t('smartBusiness.common.active')
                                                            : t('smartBusiness.common.draft')
                                                    }}
                                                </span>
                                                <span class="version-badge version-badge-v2" [attr.title]="getStyleName(project) || 'KYB'">
                                                    <span class="version-badge-tag">KYB</span>
                                                    <span class="version-badge-sep">\xB7</span>
                                                    <span class="version-badge-style">{{ getStyleName(project) }}</span>
                                                </span>
                                                <mat-slide-toggle
                                                    color="primary"
                                                    [checked]="project.status === 'active'"
                                                    (click)="$event.stopPropagation()"
                                                    (change)="onStatusToggle($event, project)"
                                                ></mat-slide-toggle>
                                                @if (teamBadge(project); as tb) {
                                                    <span class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                                                        <span class="h-1.5 w-1.5 rounded-full" [style.backgroundColor]="tb.color || '#6366f1'"></span>
                                                        {{ tb.name }}
                                                    </span>
                                                }
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            mat-icon-button
                                            class="menu-btn"
                                            [matMenuTriggerFor]="projectMenu"
                                            (click)="$event.stopPropagation()"
                                            [attr.aria-label]="t('smartBusiness.list.moreActions')"
                                        >
                                            <mat-icon svgIcon="heroicons_outline:ellipsis-vertical"></mat-icon>
                                        </button>
                                        <mat-menu #projectMenu="matMenu">
                                            <button mat-menu-item type="button" (click)="openLiveVerification(project, $event)">
                                                <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:arrow-top-right-on-square"></mat-icon>
                                                <span>{{ t('smartBusiness.list.openLiveVerification') }}</span>
                                            </button>
                                            <button mat-menu-item type="button" (click)="copyLiveUrl(project, $event)">
                                                <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:link"></mat-icon>
                                                <span>{{ t('smartBusiness.detail.copyLink') }}</span>
                                            </button>
                                            <button mat-menu-item type="button" (click)="openProject(project, $event)">
                                                <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:pencil-square"></mat-icon>
                                                <span>{{ t('smartBusiness.list.edit') }}</span>
                                            </button>
                                            <button mat-menu-item type="button" (click)="openRecords(project, $event)">
                                                <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:folder-open"></mat-icon>
                                                <span>{{ t('smartBusiness.common.viewRecords') }}</span>
                                            </button>
                                        </mat-menu>
                                    </div>

                                    <div class="rows" (click)="$event.stopPropagation()">
                                        <button type="button" class="row" (click)="openSetup(project, 1, $event)">
                                            <mat-icon class="row-ic" svgIcon="heroicons_outline:building-office"></mat-icon>
                                            <span class="row-label">{{ t('smartBusiness.list.companyIntake') }}</span>
                                            <span class="row-chev" aria-hidden="true">\u203A</span>
                                        </button>
                                        <button type="button" class="row" (click)="openSetup(project, 2, $event)">
                                            <mat-icon class="row-ic" svgIcon="heroicons_outline:document-duplicate"></mat-icon>
                                            <span class="row-label">{{ t('smartBusiness.list.corporateDocs') }}</span>
                                            <span class="row-chev" aria-hidden="true">\u203A</span>
                                        </button>
                                        <button type="button" class="row" (click)="openSetup(project, 3, $event)">
                                            <mat-icon class="row-ic" svgIcon="heroicons_outline:user-group"></mat-icon>
                                            <span class="row-label">{{ t('smartBusiness.list.representativesPolicy') }}</span>
                                            <span class="row-chev" aria-hidden="true">\u203A</span>
                                        </button>
                                        <button type="button" class="row row-last" (click)="openSection(project, 'api', $event)">
                                            <mat-icon class="row-ic" svgIcon="heroicons_outline:code-bracket"></mat-icon>
                                            <span class="row-label">{{ t('smartBusiness.list.integrations') }}</span>
                                            <span class="row-chev" aria-hidden="true">\u203A</span>
                                        </button>
                                    </div>

                                    @if (project.updatedAt) {
                                        <div class="meta">{{ t('smartBusiness.common.updated') }}: {{ formatUpdated(project.updatedAt) }}</div>
                                    }

                                    <div class="card-actions" (click)="$event.stopPropagation()">
                                        <button
                                            type="button"
                                            class="btn-live"
                                            (click)="openLiveVerification(project, $event)"
                                        >
                                            <mat-icon class="btn-live-icon" svgIcon="heroicons_outline:arrow-top-right-on-square"></mat-icon>
                                            {{ t('smartBusiness.list.openLiveVerification') }}
                                        </button>
                                        <div class="card-actions-row">
                                            <button type="button" class="btn-primary" (click)="openProject(project, $event)">
                                                {{ t('smartBusiness.list.details') }}
                                            </button>
                                            <button type="button" class="btn-secondary" (click)="openRecords(project, $event)">
                                                {{ t('smartBusiness.list.dossiersBtn') }}
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            }
                        </div>
                    }
                </div>
            </div>
        </div>
    </div>
</ng-container>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-business/projects/project-list/business-project-list.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.page {\n  min-height: 100%;\n  background: rgb(249, 250, 251);\n}\n.inner {\n  max-width: 88rem;\n  margin: 0 auto;\n  padding: 2rem 1.25rem 3rem;\n}\n.workspace {\n  display: block;\n}\n.hero {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.hero-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgb(236, 253, 245);\n  border: 1px solid rgb(167, 243, 208);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(5, 150, 105);\n  flex-shrink: 0;\n}\n.hero-icon mat-icon {\n  width: 26px;\n  height: 26px;\n  font-size: 26px;\n}\n.title {\n  margin: 0;\n  font-size: 1.875rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.subtitle {\n  margin: 0.4rem 0 0;\n  font-size: 1rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.crumb {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n  margin-bottom: 1.5rem;\n}\n.crumb-link {\n  color: rgb(55, 65, 81);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.crumb-sep {\n  margin: 0 0.35rem;\n  color: rgb(209, 213, 219);\n}\n.crumb-here {\n  color: rgb(75, 85, 99);\n}\n.state-loading {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.banner-error {\n  border-radius: 12px;\n  border: 1px solid rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(127, 29, 29);\n  padding: 0.85rem 1rem;\n  font-size: 0.9rem;\n}\n.empty-hero-card {\n  max-width: 36rem;\n  margin: 0 auto;\n  text-align: center;\n  padding: 2.75rem 1.75rem 2.25rem;\n  border-radius: 18px;\n  border: 1px solid rgb(229, 231, 235);\n  background:\n    linear-gradient(\n      180deg,\n      #fff 0%,\n      rgb(248, 250, 252) 100%);\n  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.08);\n}\n.empty-hero-icon {\n  width: 4rem;\n  height: 4rem;\n  margin: 0 auto 1.25rem;\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgb(236, 253, 245);\n  border: 1px solid rgb(167, 243, 208);\n  color: rgb(5, 150, 105);\n}\n.empty-hero-icon mat-icon {\n  width: 2.25rem;\n  height: 2.25rem;\n  font-size: 2.25rem;\n}\n.empty-hero-title {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.empty-hero-text {\n  margin: 0.65rem auto 0;\n  max-width: 26rem;\n  font-size: 0.9375rem;\n  line-height: 1.55;\n  color: rgb(107, 114, 128);\n}\n.empty-hero-cta {\n  margin-top: 1.5rem;\n  min-width: 12rem;\n  border-radius: 12px !important;\n  padding: 0.5rem 1.25rem !important;\n  font-weight: 600 !important;\n}\n.empty-hero-cta mat-icon {\n  margin-right: 0.35rem;\n  vertical-align: middle;\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .page {\n  background: #0f0f1f;\n}\n:host-context(.dark) .banner-error {\n  border-color: rgba(248, 113, 113, 0.35);\n  background: rgba(127, 29, 29, 0.28);\n  color: #fecaca;\n}\n:host-context(.dark) .title {\n  color: #f8fafc;\n}\n:host-context(.dark) .subtitle,\n:host-context(.dark) .crumb,\n:host-context(.dark) .crumb-sep {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .crumb-link,\n:host-context(.dark) .crumb-here {\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .empty-hero-card {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .empty-hero-icon {\n  background: rgba(16, 185, 129, 0.15);\n  border-color: rgba(52, 211, 153, 0.28);\n  color: rgb(52, 211, 153);\n}\n:host-context(.dark) .empty-hero-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .empty-hero-text {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .hero-icon {\n  background: rgba(16, 185, 129, 0.15);\n  border-color: rgba(52, 211, 153, 0.28);\n  color: rgb(52, 211, 153);\n}\n:host-context(.dark) .card {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);\n}\n:host-context(.dark) .card:hover {\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .logo-fallback {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .card-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .pill-on {\n  background: rgba(16, 185, 129, 0.2);\n  color: rgb(167, 243, 208);\n}\n:host-context(.dark) .pill-on .pill-dot {\n  background: rgb(52, 211, 153);\n}\n:host-context(.dark) .pill-off {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .pill-off .pill-dot {\n  background: rgb(100, 116, 139);\n}\n:host-context(.dark) .version-badge-v2 {\n  background: rgba(16, 185, 129, 0.16);\n  color: #6ee7b7;\n  border-color: rgba(52, 211, 153, 0.35);\n}\n:host-context(.dark) .menu-btn {\n  color: rgb(148, 163, 184);\n  border-color: rgba(255, 255, 255, 0.1);\n  background: rgba(255, 255, 255, 0.04);\n  box-shadow: none;\n}\n:host-context(.dark) .menu-btn:hover {\n  color: #f8fafc;\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.16);\n}\n:host-context(.dark) .rows {\n  border-top-color: rgba(255, 255, 255, 0.06);\n}\n:host-context(.dark) .row {\n  border-bottom-color: rgba(255, 255, 255, 0.06);\n  color: #f8fafc;\n}\n:host-context(.dark) .row:hover {\n  background: rgba(255, 255, 255, 0.04);\n}\n:host-context(.dark) .row-ic {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .row-chev {\n  color: rgb(52, 211, 153);\n}\n:host-context(.dark) .btn-live {\n  background: transparent;\n  border-color: rgb(52, 211, 153);\n  color: rgb(167, 243, 208);\n}\n:host-context(.dark) .btn-live:hover {\n  background: rgba(16, 185, 129, 0.15);\n  border-color: rgb(110, 231, 183);\n  color: rgb(209, 250, 229);\n}\n:host-context(.dark) .btn-live:active {\n  background: rgba(16, 185, 129, 0.25);\n}\n:host-context(.dark) .btn-secondary {\n  background: rgba(255, 255, 255, 0.04);\n  color: #f8fafc;\n  border-color: rgba(255, 255, 255, 0.1);\n}\n:host-context(.dark) .btn-secondary:hover {\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.16);\n}\n.grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.1rem 1.15rem 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n  text-align: left;\n}\n.card:hover {\n  border-color: rgb(209, 213, 219);\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);\n}\n.card-create {\n  appearance: none;\n  background:\n    linear-gradient(\n      180deg,\n      rgb(236, 253, 245) 0%,\n      #ffffff 100%);\n  border-style: dashed;\n  border-color: rgb(167, 243, 208);\n  align-items: stretch;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    box-shadow 0.15s ease,\n    transform 0.15s ease;\n}\n.card-create:hover {\n  border-color: rgb(52, 211, 153);\n  background:\n    linear-gradient(\n      180deg,\n      rgb(209, 250, 229) 0%,\n      #ffffff 100%);\n  box-shadow: 0 6px 18px rgba(16, 185, 129, 0.12);\n  transform: translateY(-1px);\n}\n.card-create:focus-visible {\n  outline: none;\n  border-color: rgb(16, 185, 129);\n  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.25);\n}\n.card-create-icon {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(209, 250, 229);\n  color: rgb(5, 150, 105);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.card-create-icon mat-icon {\n  width: 1.85rem;\n  height: 1.85rem;\n  font-size: 1.85rem;\n}\n.card-create-copy {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.card-create-title {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n  color: rgb(17, 24, 39);\n}\n.card-create-text {\n  margin: 0.35rem 0 0;\n  color: rgb(75, 85, 99);\n  font-size: 0.875rem;\n  line-height: 1.5;\n}\n.card-create-cta {\n  margin-top: auto;\n  align-self: flex-end;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.55rem 1rem;\n  border-radius: 999px;\n  background: rgb(5, 150, 105);\n  color: #fff;\n  font-weight: 600;\n  font-size: 0.875rem;\n}\n:host-context(.dark) .card-create {\n  background:\n    linear-gradient(\n      180deg,\n      rgba(16, 185, 129, 0.12) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n  border-color: rgba(52, 211, 153, 0.35);\n}\n:host-context(.dark) .card-create:hover {\n  border-color: rgb(52, 211, 153);\n  background:\n    linear-gradient(\n      180deg,\n      rgba(16, 185, 129, 0.2) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n}\n:host-context(.dark) .card-create-icon {\n  background: rgba(16, 185, 129, 0.18);\n  color: rgb(167, 243, 208);\n}\n:host-context(.dark) .card-create-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .card-create-text {\n  color: rgb(148, 163, 184);\n}\n.card-top {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 0.65rem;\n  position: relative;\n}\n.card-brand {\n  flex-shrink: 0;\n}\n.logo {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  object-fit: contain;\n}\n.logo-fallback {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(243, 244, 246);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(107, 114, 128);\n}\n.card-heading {\n  flex: 1;\n  min-width: 0;\n}\n.card-title {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.status-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  border-radius: 999px;\n  padding: 0.2rem 0.55rem 0.2rem 0.4rem;\n  font-size: 0.72rem;\n  font-weight: 650;\n  letter-spacing: 0.02em;\n}\n.pill-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.pill-on {\n  background: rgb(209, 250, 229);\n  color: rgb(6, 95, 70);\n}\n.pill-on .pill-dot {\n  background: rgb(5, 150, 105);\n}\n.pill-off {\n  background: rgb(243, 244, 246);\n  color: rgb(75, 85, 99);\n}\n.pill-off .pill-dot {\n  background: rgb(156, 163, 175);\n}\n.version-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  border-radius: 999px;\n  padding: 0.18rem 0.55rem;\n  font-size: 0.7rem;\n  line-height: 1;\n  letter-spacing: 0.02em;\n  border: 1px solid transparent;\n}\n.version-badge-tag {\n  font-weight: 750;\n}\n.version-badge-sep {\n  opacity: 0.6;\n  font-weight: 600;\n}\n.version-badge-style {\n  font-weight: 600;\n}\n.version-badge-v2 {\n  background: #ecfdf5;\n  color: #047857;\n  border-color: rgba(16, 185, 129, 0.28);\n}\n.menu-btn {\n  flex-shrink: 0;\n  margin: 0;\n  justify-self: end;\n  align-self: start;\n  color: rgb(55, 65, 81);\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 999px;\n  background: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n}\n.menu-btn:hover {\n  color: rgb(17, 24, 39);\n  background: rgb(249, 250, 251);\n  border-color: rgb(209, 213, 219);\n}\n.menu-btn mat-icon {\n  width: 22px;\n  height: 22px;\n  font-size: 22px;\n}\n.menu-item-icon {\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  font-size: 1.15rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: rgb(107, 114, 128);\n}\n.rows {\n  border-top: 1px solid rgb(243, 244, 246);\n  margin-top: 0.15rem;\n}\n.row {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.65rem 0.15rem;\n  border: none;\n  border-bottom: 1px solid rgb(243, 244, 246);\n  background: transparent;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  color: rgb(17, 24, 39);\n}\n.row-last {\n  border-bottom: none;\n}\n.row:hover {\n  background: rgb(249, 250, 251);\n}\n.row-ic {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n  color: rgb(107, 114, 128);\n  flex-shrink: 0;\n}\n.row-label {\n  flex: 1;\n  font-size: 0.9rem;\n  font-weight: 500;\n}\n.row-chev {\n  color: rgb(5, 150, 105);\n  font-size: 1.25rem;\n  font-weight: 300;\n  line-height: 1;\n}\n.meta {\n  font-size: 0.75rem;\n  color: rgb(156, 163, 175);\n}\n.card-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n  margin-top: 0.35rem;\n}\n.card-actions-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.btn-live {\n  width: 100%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 999px;\n  padding: 0.62rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  cursor: pointer;\n  color: rgb(5, 150, 105);\n  background: rgb(255, 255, 255);\n  border: 1.5px solid rgb(5, 150, 105);\n  box-shadow: none;\n  transition:\n    background-color 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.btn-live:hover {\n  background: rgb(236, 253, 245);\n  border-color: rgb(4, 120, 87);\n  color: rgb(4, 120, 87);\n}\n.btn-live:focus-visible {\n  outline: 2px solid rgb(16, 185, 129);\n  outline-offset: 2px;\n}\n.btn-live:active {\n  background: rgb(209, 250, 229);\n}\n.btn-live-icon {\n  width: 1.05rem !important;\n  height: 1.05rem !important;\n  font-size: 1.05rem !important;\n  flex-shrink: 0;\n  color: inherit;\n}\n.btn-primary {\n  flex: 1;\n  min-width: 6rem;\n  border: none;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: rgb(5, 150, 105);\n  color: #fff;\n  transition: background-color 0.15s ease;\n}\n.btn-primary:hover {\n  background: rgb(4, 120, 87);\n}\n.btn-secondary {\n  flex: 1;\n  min-width: 6rem;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border: 1px solid rgb(229, 231, 235);\n  transition: border-color 0.15s ease, background-color 0.15s ease;\n}\n.btn-secondary:hover {\n  border-color: rgb(209, 213, 219);\n  background: rgb(249, 250, 251);\n}\n/*# sourceMappingURL=business-project-list.component.css.map */\n'] }]
  }], () => [{ type: Router }, { type: SmartBusinessService }, { type: TranslocoService }, { type: Clipboard }, { type: MatSnackBar }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BusinessProjectListComponent, { className: "BusinessProjectListComponent", filePath: "src/app/modules/smart-business/projects/project-list/business-project-list.component.ts", lineNumber: 49 });
})();
export {
  BusinessProjectListComponent
};
//# sourceMappingURL=chunk-32AHCJKC.js.map
