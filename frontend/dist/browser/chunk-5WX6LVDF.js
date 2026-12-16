import {
  SmartAccessProjectsService,
  smartAccessLoginFlow
} from "./chunk-TK6SV4LL.js";
import {
  isIncompleteSmartAccessWizard,
  resumeStepIndex
} from "./chunk-H3FBMRRA.js";
import {
  UnifiedCreditChipComponent
} from "./chunk-H2MJK6SS.js";
import {
  hasActiveUnmigratedLegacyPlan
} from "./chunk-SXOKGPQ7.js";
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
import "./chunk-IEDGIT2X.js";
import "./chunk-YVHMLHMU.js";
import "./chunk-DWI6MM5S.js";
import "./chunk-4RMNSJRL.js";
import {
  StaffPermissionService
} from "./chunk-Y3TYLV2M.js";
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
  TranslocoPipe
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
  catchError,
  forkJoin,
  inject,
  of,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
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
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/project-list/access-project-list.component.ts
var _forTrack0 = ($index, $item) => $item._id;
function AccessProjectListComponent_ng_container_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "unified-credit-chip", 13);
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "mat-progress-spinner", 20);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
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
function AccessProjectListComponent_ng_container_0_Conditional_27_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.emptyStaffTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.emptyStaffSubtitle"));
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_27_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h2", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 25);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_27_Conditional_4_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createProject());
    });
    \u0275\u0275element(5, "mat-icon", 22);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.emptyHeroTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.emptyHeroSubtitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.createProject"), " ");
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 21);
    \u0275\u0275element(2, "mat-icon", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AccessProjectListComponent_ng_container_0_Conditional_27_Conditional_3_Template, 4, 2)(4, AccessProjectListComponent_ng_container_0_Conditional_27_Conditional_4_Template, 7, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("empty-hero-icon--muted", !ctx_r1.canCreateProject());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.canCreateProject() ? 3 : 4);
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_28_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createProject());
    });
    \u0275\u0275elementStart(1, "div", 29);
    \u0275\u0275element(2, "mat-icon", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 30)(4, "h2", 31);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 32);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 33);
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "span", 34);
    \u0275\u0275text(11, "\u203A");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.createProject"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.list.newProjectTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.list.newProjectSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.createProject"), " ");
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 38);
  }
  if (rf & 2) {
    const project_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r7.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275element(1, "mat-icon", 68);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Conditional_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 72);
    \u0275\u0275element(1, "span", 73);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tb_r9 = ctx;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", tb_r9.color || "#6366f1");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tb_r9.name, " ");
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "span", 69);
    \u0275\u0275element(2, "span", 70);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-slide-toggle", 71);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Conditional_8_Template_mat_slide_toggle_click_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Conditional_8_Template_mat_slide_toggle_change_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const project_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onFlowStatusToggle($event, project_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Conditional_8_Conditional_5_Template, 3, 3, "span", 72);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_21_0;
    const flow_r10 = ctx;
    const project_r7 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("pill-on", !ctx_r1.isDraftFlow(flow_r10))("pill-off", ctx_r1.isDraftFlow(flow_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isDraftFlow(flow_r10) ? t_r3("smartAccessProjects.list.draft") : t_r3("smartAccessProjects.list.active"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.flowToggleChecked(flow_r10))("disabled", !ctx_r1.canUpdateProject());
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_21_0 = ctx_r1.teamBadge(project_r7)) ? 5 : -1, tmp_21_0);
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_For_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("title", (m_r11.staff == null ? null : m_r11.staff.name) || "")("aria-label", (m_r11.staff == null ? null : m_r11.staff.name) || "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatAcronym(m_r11.staff == null ? null : m_r11.staff.name), " ");
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 35);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_article_click_0_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openProjectOrResume(project_r7, $event));
    });
    \u0275\u0275elementStart(1, "div", 36)(2, "div", 37);
    \u0275\u0275template(3, AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Conditional_3_Template, 1, 1, "img", 38)(4, AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Conditional_4_Template, 2, 0, "div", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 40)(6, "h2", 41);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Conditional_8_Template, 6, 8, "div", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 43);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_9_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(10, "mat-icon", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-menu", null, 0)(13, "button", 45);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_13_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openLiveSignIn(project_r7, $event));
    });
    \u0275\u0275element(14, "mat-icon", 46);
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 45);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_17_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyLiveSignInUrl(project_r7, $event));
    });
    \u0275\u0275element(18, "mat-icon", 47);
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "button", 45);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_21_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openProject(project_r7, $event));
    });
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 45);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_23_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRecords(project_r7, $event));
    });
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 45);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_25_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openStaff(project_r7, $event));
    });
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 48);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_div_click_27_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(28, "button", 49);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_28_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.gotoSetup(project_r7, 1, $event));
    });
    \u0275\u0275element(29, "mat-icon", 50);
    \u0275\u0275elementStart(30, "span", 51);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 52);
    \u0275\u0275text(33, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "button", 49);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_34_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.gotoSetup(project_r7, 2, $event));
    });
    \u0275\u0275element(35, "mat-icon", 53);
    \u0275\u0275elementStart(36, "span", 51);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 52);
    \u0275\u0275text(39, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "button", 54);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_40_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.gotoSetup(project_r7, 3, $event));
    });
    \u0275\u0275element(41, "mat-icon", 55);
    \u0275\u0275elementStart(42, "span", 51);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "span", 52);
    \u0275\u0275text(45, "\u203A");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "div", 56);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_div_click_46_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(47, "div", 57);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "div", 58);
    \u0275\u0275repeaterCreate(50, AccessProjectListComponent_ng_container_0_Conditional_28_For_3_For_51_Template, 2, 3, "div", 59, _forTrack0);
    \u0275\u0275elementStart(52, "button", 60);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_52_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      ctx_r1.openStaff(project_r7, $event);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(53, " + ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(54, "div", 61);
    \u0275\u0275text(55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "div", 62);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_div_click_56_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(57, "button", 63);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_57_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openLiveSignIn(project_r7, $event));
    });
    \u0275\u0275element(58, "mat-icon", 64);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "div", 65)(61, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_61_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openProject(project_r7, $event));
    });
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "button", 67);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template_button_click_63_listener($event) {
      const project_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRecords(project_r7, $event));
    });
    \u0275\u0275text(64);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    const project_r7 = ctx.$implicit;
    const projectMenu_r12 = \u0275\u0275reference(12);
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional((project_r7.branding == null ? null : project_r7.branding.logo) ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(project_r7.name || project_r7._id);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_16_0 = ctx_r1.currentFlow(project_r7)) ? 8 : -1, tmp_16_0);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", projectMenu_r12);
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.list.moreActions"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.list.menuLiveSignIn"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.list.copySignInLink"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.list.menuEdit"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.list.menuRecords"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.list.menuStaff"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.list.loginMethods"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.list.whitelistConnect"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.list.brandUi"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.list.members"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.membersForCard(project_r7).slice(0, 5));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.list.addMember"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", t_r3("smartAccessProjects.updated"), ": ", ctx_r1.formatUpdated(project_r7.updatedAt), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.list.openLiveSignIn"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.list.edit"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.list.seeLogs"), " ");
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275template(1, AccessProjectListComponent_ng_container_0_Conditional_28_Conditional_1_Template, 12, 4, "button", 26);
    \u0275\u0275repeaterCreate(2, AccessProjectListComponent_ng_container_0_Conditional_28_For_3_Template, 65, 20, "article", 27, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canCreateProject() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.projects());
  }
}
function AccessProjectListComponent_ng_container_0_Template(rf, ctx) {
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
    \u0275\u0275template(22, AccessProjectListComponent_ng_container_0_Conditional_22_Template, 1, 0, "unified-credit-chip", 13);
    \u0275\u0275elementStart(23, "div", 14)(24, "app-team-filter-select", 15);
    \u0275\u0275listener("valueChange", function AccessProjectListComponent_ng_container_0_Template_app_team_filter_select_valueChange_24_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onTeamFilterChange($event));
    })("teamsLoaded", function AccessProjectListComponent_ng_container_0_Template_app_team_filter_select_teamsLoaded_24_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.availableTeams.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(25, AccessProjectListComponent_ng_container_0_Conditional_25_Template, 2, 0, "div", 16)(26, AccessProjectListComponent_ng_container_0_Conditional_26_Template, 3, 3, "div", 17)(27, AccessProjectListComponent_ng_container_0_Conditional_27_Template, 5, 3, "div", 18)(28, AccessProjectListComponent_ng_container_0_Conditional_28_Template, 4, 1, "div", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.subtitle"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r3("nav.smart_access"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.title"));
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.hasLegacyQuotaPlan() && !ctx_r1.loading() ? 22 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.selectedTeam());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 25 : ctx_r1.error() ? 26 : ctx_r1.projects().length === 0 ? 27 : 28);
  }
}
var AccessProjectListComponent = class _AccessProjectListComponent {
  constructor() {
    this._clipboard = inject(Clipboard);
    this._projectsService = inject(SmartAccessProjectsService);
    this._router = inject(Router);
    this._authGate = inject(AuthRequiredGateService);
    this._permissions = inject(StaffPermissionService);
    this.projects = signal([]);
    this.loading = signal(true);
    this.error = signal(null);
    this.noActivePlan = signal(false);
    this.hasLegacyQuotaPlan = signal(false);
    this.selectedTeam = signal("");
    this.availableTeams = signal([]);
  }
  onTeamFilterChange(teamId) {
    this.selectedTeam.set(teamId || "");
    this.loading.set(true);
    this._loadProjects();
  }
  teamBadge(project) {
    return extractProjectTeam(project.team, this.availableTeams());
  }
  ngOnInit() {
    this._authGate.runWithAuthOrDialog({
      onAuthenticated: () => this._loadProjectsAfterAuthGate(),
      panelClass: "auth-required-dialog"
    });
  }
  _loadProjectsAfterAuthGate() {
    const user = this._projectsService.parseStoredUser();
    if (user?.staff) {
      this._loadProjects();
      return;
    }
    forkJoin({
      plans: this._projectsService.getActiveSmartAccessPlans().pipe(catchError(() => of({ data: [] }))),
      settings: this._projectsService.getClientSettings().pipe(catchError(() => of({ data: void 0 })))
    }).subscribe({
      next: ({ plans, settings }) => {
        const rows = plans?.data ?? [];
        const settingsData = settings?.data;
        this.hasLegacyQuotaPlan.set(hasActiveUnmigratedLegacyPlan(settingsData, rows.length));
        this.noActivePlan.set(false);
        this._loadProjects();
      },
      error: () => {
        this.hasLegacyQuotaPlan.set(false);
        this.noActivePlan.set(false);
        this._loadProjects();
      }
    });
  }
  goToPlans() {
    this._router.navigate(["/subscription-plans"], { queryParams: { focus: "smart-access" } });
  }
  isWorkspaceStaff() {
    return !!this._projectsService.parseStoredUser()?.staff;
  }
  canCreateProject() {
    return this._permissions.can("smartAccess", "create");
  }
  canUpdateProject() {
    return this._permissions.can("smartAccess", "update");
  }
  createProject() {
    void this._router.navigate(["/smart-access/projects", "new", "setup", "0"]);
  }
  openProject(project, event) {
    event?.stopPropagation();
    void this._router.navigate(["/smart-access/projects", project._id]);
  }
  /** Incomplete drafts reopen the wizard on the step that was saved. */
  openProjectOrResume(project, event) {
    event?.stopPropagation();
    if (!isIncompleteSmartAccessWizard(project)) {
      this.openProject(project);
      return;
    }
    void this._router.navigate([
      "/smart-access/projects",
      project._id,
      "setup",
      resumeStepIndex(project)
    ]);
  }
  openRecords(project, event) {
    event?.stopPropagation();
    void this._router.navigate(["/smart-access/projects", project._id, "records"]);
  }
  openStaff(project, event) {
    event?.stopPropagation();
    void this._router.navigate(["/smart-access/projects", project._id, "staff"]);
  }
  liveSignInUrl(project) {
    const base = `${environment.kycBaseUrl ?? ""}`.replace(/\/+$/, "");
    return `${base}/sign-in/${project._id}`;
  }
  openLiveSignIn(project, event) {
    event?.stopPropagation();
    const url = this.liveSignInUrl(project);
    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }
  copyLiveSignInUrl(project, event) {
    event?.stopPropagation();
    this._clipboard.copy(this.liveSignInUrl(project));
  }
  gotoSetup(project, step, event) {
    event.stopPropagation();
    void this._router.navigate(["/smart-access/projects", project._id, "setup", step]);
  }
  membersForCard(project) {
    return (project.projectMembers ?? []).filter((m) => m.staff);
  }
  formatAcronym(name) {
    if (!name?.trim())
      return "?";
    const matches = name.match(/\b(\w)/g);
    return matches?.slice(0, 2).join("").toUpperCase() ?? "?";
  }
  onFlowStatusToggle(event, project) {
    const flow = smartAccessLoginFlow(project);
    if (!flow?._id) {
      event.source.checked = !event.source.checked;
      return;
    }
    const nextStatus = event.checked ? "active" : "draft";
    this._projectsService.updateProjectFlow(flow._id, { status: nextStatus }).subscribe({
      next: (res) => {
        const status = res?.data?.status ?? nextStatus;
        this.projects.update((list) => list.map((p) => {
          if (p._id !== project._id)
            return p;
          return __spreadProps(__spreadValues({}, p), {
            projectFlows: p.projectFlows?.map((f) => f._id === flow._id ? __spreadProps(__spreadValues({}, f), { status }) : f) ?? []
          });
        }));
      },
      error: () => {
        event.source.checked = !event.checked;
      }
    });
  }
  flowToggleChecked(flow) {
    return !!flow?.status && flow.status !== "draft";
  }
  currentFlow(project) {
    return smartAccessLoginFlow(project);
  }
  isDraftFlow(flow) {
    return !flow?.status || flow.status === "draft";
  }
  formatUpdated(date) {
    if (!date)
      return "\u2014";
    return DateTime.fromISO(date).toFormat("MMM dd, yyyy");
  }
  _loadProjects() {
    const team = this.selectedTeam() || void 0;
    this._projectsService.listProjects(team).subscribe({
      next: (list) => {
        this.projects.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.error.set("smartAccessProjects.loadError");
        this.loading.set(false);
      }
    });
  }
  static {
    this.\u0275fac = function AccessProjectListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccessProjectListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessProjectListComponent, selectors: [["smart-access-project-list"]], decls: 1, vars: 0, consts: [["projectMenu", "matMenu"], [4, "transloco"], [1, "page"], [1, "inner"], [1, "hero"], [1, "hero-icon"], ["svgIcon", "heroicons_outline:rectangle-stack"], [1, "title"], [1, "subtitle"], [1, "crumb"], ["routerLink", "/chat", 1, "crumb-link"], [1, "crumb-sep"], [1, "crumb-here"], ["product", "smartAccess"], [1, "mb-4", "flex", "flex-wrap", "items-center", "justify-end", "gap-3"], [3, "valueChange", "teamsLoaded", "value"], [1, "state-loading"], [1, "banner-error"], [1, "empty-hero-card"], [1, "grid"], ["diameter", "40", "mode", "indeterminate"], [1, "empty-hero-icon"], ["svgIcon", "heroicons_outline:plus-circle"], [1, "empty-hero-title"], [1, "empty-hero-text"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "empty-hero-cta", 3, "click"], ["type", "button", 1, "card", "card-create"], [1, "card"], ["type", "button", 1, "card", "card-create", 3, "click"], [1, "card-create-icon"], [1, "card-create-copy"], [1, "card-create-title"], [1, "card-create-text"], [1, "card-create-cta"], ["aria-hidden", "true"], [1, "card", 3, "click"], [1, "card-top"], [1, "card-brand"], ["alt", "", 1, "logo", 3, "src"], [1, "logo-fallback"], [1, "card-heading"], [1, "card-title"], [1, "status-row"], ["type", "button", "mat-icon-button", "", 1, "menu-btn", 3, "click", "matMenuTriggerFor"], ["svgIcon", "heroicons_outline:ellipsis-vertical"], ["mat-menu-item", "", "type", "button", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:link", 1, "menu-item-icon"], [1, "rows", 3, "click"], ["type", "button", 1, "row", 3, "click"], ["svgIcon", "heroicons_outline:key", 1, "row-ic"], [1, "row-label"], ["aria-hidden", "true", 1, "row-chev"], ["svgIcon", "heroicons_outline:shield-check", 1, "row-ic"], ["type", "button", 1, "row", "row-last", 3, "click"], ["svgIcon", "heroicons_outline:paint-brush", 1, "row-ic"], [1, "members", 3, "click"], [1, "members-label"], [1, "members-strip"], [1, "member-avatar"], ["type", "button", 1, "member-add", 3, "click"], [1, "meta"], [1, "card-actions", 3, "click"], ["type", "button", 1, "btn-live", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "btn-live-icon"], [1, "card-actions-row"], ["type", "button", 1, "btn-primary", 3, "click"], ["type", "button", 1, "btn-secondary", 3, "click"], ["svgIcon", "heroicons_outline:folder"], [1, "pill"], [1, "pill-dot"], ["color", "primary", 3, "click", "change", "checked", "disabled"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-slate-200", "bg-slate-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-slate-700", "dark:border-slate-700", "dark:bg-slate-800/80", "dark:text-slate-200"], [1, "h-1.5", "w-1.5", "rounded-full"]], template: function AccessProjectListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, AccessProjectListComponent_ng_container_0_Template, 29, 7, "ng-container", 1);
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
      TranslocoModule,
      TranslocoDirective,
      TranslocoPipe,
      TeamFilterSelectComponent,
      UnifiedCreditChipComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.page[_ngcontent-%COMP%] {\n  min-height: 100%;\n  background: rgb(249, 250, 251);\n}\n.inner[_ngcontent-%COMP%] {\n  max-width: 72rem;\n  margin: 0 auto;\n  padding: 2rem 1.25rem 3rem;\n}\n.hero[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.hero-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(37, 99, 235);\n  flex-shrink: 0;\n}\n.hero-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  font-size: 26px;\n}\n.title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.875rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.subtitle[_ngcontent-%COMP%] {\n  margin: 0.4rem 0 0;\n  font-size: 1rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.crumb[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n  margin-bottom: 1.5rem;\n}\n.crumb-link[_ngcontent-%COMP%] {\n  color: rgb(55, 65, 81);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.crumb-sep[_ngcontent-%COMP%] {\n  margin: 0 0.35rem;\n  color: rgb(209, 213, 219);\n}\n.crumb-here[_ngcontent-%COMP%] {\n  color: rgb(75, 85, 99);\n}\n.state-loading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.banner-error[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  border: 1px solid rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(127, 29, 29);\n  padding: 0.85rem 1rem;\n  font-size: 0.9rem;\n}\n.plan-gate[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  background: rgb(15, 23, 42);\n  color: #fff;\n  padding: 1.75rem 1.5rem 1.5rem;\n  max-width: 32rem;\n}\n.plan-gate-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.15rem;\n  font-weight: 650;\n}\n.plan-gate-text[_ngcontent-%COMP%] {\n  margin: 0.5rem 0 0;\n  font-size: 0.9rem;\n  color: rgb(203, 213, 225);\n}\n.plan-gate-muted[_ngcontent-%COMP%] {\n  margin: 0.75rem 0 0;\n  font-size: 0.85rem;\n  color: rgb(148, 163, 184);\n  line-height: 1.5;\n}\n.plan-gate-cta[_ngcontent-%COMP%] {\n  margin-top: 1.25rem;\n  width: 100%;\n  border-radius: 12px;\n}\n.empty-hero-card[_ngcontent-%COMP%] {\n  max-width: 36rem;\n  margin: 0 auto;\n  text-align: center;\n  padding: 2.75rem 1.75rem 2.25rem;\n  border-radius: 18px;\n  border: 1px solid rgb(229, 231, 235);\n  background:\n    linear-gradient(\n      180deg,\n      #fff 0%,\n      rgb(248, 250, 252) 100%);\n  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.08);\n}\n.empty-hero-icon[_ngcontent-%COMP%] {\n  width: 4rem;\n  height: 4rem;\n  margin: 0 auto 1.25rem;\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n}\n.empty-hero-icon--muted[_ngcontent-%COMP%] {\n  background: rgb(243, 244, 246);\n  border-color: rgb(229, 231, 235);\n  color: rgb(107, 114, 128);\n}\n.empty-hero-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 2.25rem;\n  height: 2.25rem;\n  font-size: 2.25rem;\n}\n.empty-hero-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.empty-hero-text[_ngcontent-%COMP%] {\n  margin: 0.65rem auto 0;\n  max-width: 26rem;\n  font-size: 0.9375rem;\n  line-height: 1.55;\n  color: rgb(107, 114, 128);\n}\n.empty-hero-cta[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n  min-width: 12rem;\n  border-radius: 12px !important;\n  padding: 0.5rem 1.25rem !important;\n  font-weight: 600 !important;\n}\n.empty-hero-cta[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin-right: 0.35rem;\n  vertical-align: middle;\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n}\n.dark[_nghost-%COMP%]   .page[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .page[_ngcontent-%COMP%] {\n  background: #0f0f1f;\n}\n.dark[_nghost-%COMP%]   .title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .subtitle[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .subtitle[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb-sep[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .crumb-link[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-link[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb-here[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-here[_ngcontent-%COMP%] {\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .empty-hero-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-card[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .empty-hero-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-icon[_ngcontent-%COMP%] {\n  background: rgba(43, 58, 240, 0.15);\n  border-color: rgba(79, 90, 246, 0.28);\n  color: rgb(129, 140, 248);\n}\n.dark[_nghost-%COMP%]   .empty-hero-icon--muted[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-icon--muted[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  border-color: rgba(255, 255, 255, 0.1);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .empty-hero-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .empty-hero-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-text[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .hero-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.16);\n  border-color: rgba(96, 165, 250, 0.3);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .banner-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .banner-error[_ngcontent-%COMP%] {\n  background: rgba(127, 29, 29, 0.28);\n  border-color: rgba(248, 113, 113, 0.4);\n  color: rgb(254, 202, 202);\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card[_ngcontent-%COMP%] {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.1rem 1.15rem 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n  text-align: left;\n}\n.card[_ngcontent-%COMP%]:hover {\n  border-color: rgb(209, 213, 219);\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);\n}\n.card-create[_ngcontent-%COMP%] {\n  appearance: none;\n  background:\n    linear-gradient(\n      180deg,\n      rgb(239, 246, 255) 0%,\n      #ffffff 100%);\n  border-style: dashed;\n  border-color: rgb(191, 219, 254);\n  align-items: stretch;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    box-shadow 0.15s ease,\n    transform 0.15s ease;\n}\n.card-create[_ngcontent-%COMP%]:hover {\n  border-color: rgb(96, 165, 250);\n  background:\n    linear-gradient(\n      180deg,\n      rgb(219, 234, 254) 0%,\n      #ffffff 100%);\n  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.12);\n  transform: translateY(-1px);\n}\n.card-create[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.25);\n}\n.card-create-icon[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.card-create-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.85rem;\n  height: 1.85rem;\n  font-size: 1.85rem;\n}\n.card-create-copy[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.card-create-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n  color: rgb(17, 24, 39);\n}\n.card-create-text[_ngcontent-%COMP%] {\n  margin: 0.35rem 0 0;\n  color: rgb(75, 85, 99);\n  font-size: 0.875rem;\n  line-height: 1.5;\n}\n.card-create-cta[_ngcontent-%COMP%] {\n  margin-top: auto;\n  align-self: flex-end;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.55rem 1rem;\n  border-radius: 999px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  font-weight: 600;\n  font-size: 0.875rem;\n}\n.dark[_nghost-%COMP%]   .card-create[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      180deg,\n      rgba(37, 99, 235, 0.12) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n  border-color: rgba(96, 165, 250, 0.35);\n}\n.dark[_nghost-%COMP%]   .card-create[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .card-create[_ngcontent-%COMP%]:hover {\n  border-color: rgb(96, 165, 250);\n  background:\n    linear-gradient(\n      180deg,\n      rgba(37, 99, 235, 0.2) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n}\n.dark[_nghost-%COMP%]   .card-create-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-icon[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .card-create-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .card-create-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-text[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.card-top[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 0.65rem;\n  position: relative;\n}\n.card-brand[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.logo[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  object-fit: contain;\n}\n.logo-fallback[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(243, 244, 246);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(107, 114, 128);\n}\n.card-heading[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.card-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.status-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  border-radius: 999px;\n  padding: 0.2rem 0.55rem 0.2rem 0.4rem;\n  font-size: 0.72rem;\n  font-weight: 650;\n  letter-spacing: 0.02em;\n}\n.pill-dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.pill-on[_ngcontent-%COMP%] {\n  background: rgb(219, 234, 254);\n  color: rgb(30, 64, 175);\n}\n.pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(37, 99, 235);\n}\n.pill-off[_ngcontent-%COMP%] {\n  background: rgb(243, 244, 246);\n  color: rgb(75, 85, 99);\n}\n.pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(156, 163, 175);\n}\n.menu-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin: 0;\n  justify-self: end;\n  align-self: start;\n  color: rgb(55, 65, 81);\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 999px;\n  background: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n}\n.menu-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(17, 24, 39);\n  background: rgb(249, 250, 251);\n  border-color: rgb(209, 213, 219);\n}\n.menu-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  font-size: 22px;\n}\n.menu-item-icon[_ngcontent-%COMP%] {\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  font-size: 1.15rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: rgb(107, 114, 128);\n}\n.rows[_ngcontent-%COMP%] {\n  border-top: 1px solid rgb(243, 244, 246);\n  margin-top: 0.15rem;\n}\n.row[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.65rem 0.15rem;\n  border: none;\n  border-bottom: 1px solid rgb(243, 244, 246);\n  background: transparent;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  color: rgb(17, 24, 39);\n}\n.row-last[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.row[_ngcontent-%COMP%]:hover {\n  background: rgb(249, 250, 251);\n}\n.row-ic[_ngcontent-%COMP%] {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n  color: rgb(107, 114, 128);\n  flex-shrink: 0;\n}\n.row-label[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 0.9rem;\n  font-weight: 500;\n}\n.row-chev[_ngcontent-%COMP%] {\n  color: rgb(37, 99, 235);\n  font-size: 1.25rem;\n  font-weight: 300;\n  line-height: 1;\n}\n.members[_ngcontent-%COMP%] {\n  padding-top: 0.35rem;\n}\n.members-label[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  font-weight: 650;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: rgb(156, 163, 175);\n  margin-bottom: 0.35rem;\n}\n.members-strip[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.35rem;\n}\n.member-avatar[_ngcontent-%COMP%] {\n  width: 2rem;\n  height: 2rem;\n  border-radius: 999px;\n  background:\n    linear-gradient(\n      135deg,\n      rgb(59, 130, 246),\n      rgb(37, 99, 235));\n  color: #fff;\n  font-size: 0.65rem;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.member-add[_ngcontent-%COMP%] {\n  width: 2rem;\n  height: 2rem;\n  border-radius: 999px;\n  border: 1px dashed rgb(209, 213, 219);\n  background: rgb(252, 252, 252);\n  color: rgb(37, 99, 235);\n  font-size: 1.1rem;\n  font-weight: 600;\n  line-height: 1;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.member-add[_ngcontent-%COMP%]:hover {\n  border-color: rgb(59, 130, 246);\n  background: rgb(239, 246, 255);\n}\n.meta[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(156, 163, 175);\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n  margin-top: 0.35rem;\n}\n.card-actions-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.btn-live[_ngcontent-%COMP%] {\n  width: 100%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 999px;\n  padding: 0.62rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  cursor: pointer;\n  color: rgb(37, 99, 235);\n  background: rgb(255, 255, 255);\n  border: 1.5px solid rgb(37, 99, 235);\n  box-shadow: none;\n  transition:\n    background-color 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.btn-live[_ngcontent-%COMP%]:hover {\n  background: rgb(239, 246, 255);\n  border-color: rgb(29, 78, 216);\n  color: rgb(29, 78, 216);\n}\n.btn-live[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid rgb(59, 130, 246);\n  outline-offset: 2px;\n}\n.btn-live[_ngcontent-%COMP%]:active {\n  background: rgb(219, 234, 254);\n}\n.btn-live-icon[_ngcontent-%COMP%] {\n  width: 1.05rem !important;\n  height: 1.05rem !important;\n  font-size: 1.05rem !important;\n  flex-shrink: 0;\n  color: inherit;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 6rem;\n  border: none;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: rgb(29, 78, 216);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 6rem;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border: 1px solid rgb(229, 231, 235);\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  border-color: rgb(209, 213, 219);\n  background: rgb(249, 250, 251);\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%]:not(.card-create), .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%]:not(.card-create) {\n  background:\n    linear-gradient(\n      180deg,\n      #16182c 0%,\n      #121426 100%);\n  border-color: rgba(255, 255, 255, 0.14);\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.28);\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%]:not(.card-create):hover, .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%]:not(.card-create):hover {\n  border-color: rgba(96, 165, 250, 0.5);\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);\n}\n.dark[_nghost-%COMP%]   .logo[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .logo[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.94);\n  padding: 5px;\n  box-sizing: border-box;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n}\n.dark[_nghost-%COMP%]   .logo-fallback[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .logo-fallback[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.08);\n  color: rgb(148, 163, 184);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n}\n.dark[_nghost-%COMP%]   .card-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.24);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(96, 165, 250);\n}\n.dark[_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%] {\n  background: rgba(148, 163, 184, 0.16);\n  color: rgb(203, 213, 225);\n}\n.dark[_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%] {\n  color: rgb(203, 213, 225);\n  background: rgba(255, 255, 255, 0.06);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: none;\n}\n.dark[_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%]:hover {\n  color: #f8fafc;\n  background: rgba(255, 255, 255, 0.12);\n  border-color: rgba(255, 255, 255, 0.28);\n}\n.dark[_nghost-%COMP%]   .rows[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .rows[_ngcontent-%COMP%] {\n  border-top-color: rgba(255, 255, 255, 0.09);\n}\n.dark[_nghost-%COMP%]   .row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row[_ngcontent-%COMP%] {\n  color: rgb(226, 232, 240);\n  border-bottom-color: rgba(255, 255, 255, 0.09);\n}\n.dark[_nghost-%COMP%]   .row[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .row[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.06);\n}\n.dark[_nghost-%COMP%]   .row-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row-ic[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .row-chev[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row-chev[_ngcontent-%COMP%] {\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .members-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .members-label[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .member-add[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .member-add[_ngcontent-%COMP%] {\n  border-color: rgba(148, 163, 184, 0.45);\n  background: rgba(255, 255, 255, 0.04);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .member-add[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .member-add[_ngcontent-%COMP%]:hover {\n  border-color: rgb(96, 165, 250);\n  background: rgba(37, 99, 235, 0.18);\n}\n.dark[_nghost-%COMP%]   .meta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .meta[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%] {\n  color: rgb(147, 197, 253);\n  background: rgba(37, 99, 235, 0.12);\n  border-color: rgba(96, 165, 250, 0.6);\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:hover {\n  background: rgba(37, 99, 235, 0.24);\n  border-color: rgb(96, 165, 250);\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:active, .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:active {\n  background: rgba(37, 99, 235, 0.34);\n}\n.dark[_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.18);\n}\n.dark[_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.12);\n  border-color: rgba(255, 255, 255, 0.3);\n  color: #f8fafc;\n}\n/*# sourceMappingURL=access-project-list.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessProjectListComponent, [{
    type: Component,
    args: [{ selector: "smart-access-project-list", standalone: true, imports: [
      ClipboardModule,
      CommonModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatMenuModule,
      MatProgressSpinnerModule,
      MatSlideToggleModule,
      TranslocoModule,
      TeamFilterSelectComponent,
      UnifiedCreditChipComponent
    ], template: `<ng-container *transloco="let t">
    <div class="page">
        <div class="inner">
            <header class="hero">
                <div class="hero-icon">
                    <mat-icon svgIcon="heroicons_outline:rectangle-stack"></mat-icon>
                </div>
                <div>
                    <h1 class="title">{{ t('smartAccessProjects.title') }}</h1>
                    <p class="subtitle">{{ t('smartAccessProjects.subtitle') }}</p>
                </div>
            </header>

            <div class="crumb">
                <a routerLink="/chat" class="crumb-link">Verifik</a>
                <span class="crumb-sep">/</span>
                <span class="crumb-here">{{ t('nav.smart_access') }}</span>
                <span class="crumb-sep">/</span>
                <span class="crumb-here">{{ t('smartAccessProjects.title') }}</span>
            </div>

            @if (!hasLegacyQuotaPlan() && !loading()) {
                <unified-credit-chip product="smartAccess"></unified-credit-chip>
            }

            <div class="mb-4 flex flex-wrap items-center justify-end gap-3">
                <app-team-filter-select
                    [value]="selectedTeam()"
                    (valueChange)="onTeamFilterChange($event)"
                    (teamsLoaded)="availableTeams.set($event)"
                ></app-team-filter-select>
            </div>

            @if (loading()) {
                <div class="state-loading">
                    <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
                </div>
            } @else if (error()) {
                <div class="banner-error">{{ error()! | transloco }}</div>
            } @else if (projects().length === 0) {
                <div class="empty-hero-card">
                    <div class="empty-hero-icon" [class.empty-hero-icon--muted]="!canCreateProject()">
                        <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                    </div>
                    @if (!canCreateProject()) {
                        <h2 class="empty-hero-title">{{ t('smartAccessProjects.emptyStaffTitle') }}</h2>
                        <p class="empty-hero-text">{{ t('smartAccessProjects.emptyStaffSubtitle') }}</p>
                    } @else {
                        <h2 class="empty-hero-title">{{ t('smartAccessProjects.emptyHeroTitle') }}</h2>
                        <p class="empty-hero-text">{{ t('smartAccessProjects.emptyHeroSubtitle') }}</p>
                        <button
                            mat-flat-button
                            color="primary"
                            type="button"
                            class="empty-hero-cta"
                            (click)="createProject()"
                        >
                            <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                            {{ t('smartAccessProjects.createProject') }}
                        </button>
                    }
                </div>
            } @else {
                <div class="grid">
                    @if (canCreateProject()) {
                        <button
                            type="button"
                            class="card card-create"
                            (click)="createProject()"
                            [attr.aria-label]="t('smartAccessProjects.createProject')"
                        >
                            <div class="card-create-icon">
                                <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                            </div>
                            <div class="card-create-copy">
                                <h2 class="card-create-title">{{ t('smartAccessProjects.list.newProjectTitle') }}</h2>
                                <p class="card-create-text">{{ t('smartAccessProjects.list.newProjectSubtitle') }}</p>
                            </div>
                            <span class="card-create-cta">
                                {{ t('smartAccessProjects.createProject') }}
                                <span aria-hidden="true">\u203A</span>
                            </span>
                        </button>
                    }

                    @for (project of projects(); track project._id) {
                        <article class="card" (click)="openProjectOrResume(project, $event)">
                            <div class="card-top">
                                <div class="card-brand">
                                    @if (project.branding?.logo) {
                                        <img class="logo" [src]="project.branding!.logo" alt="" />
                                    } @else {
                                        <div class="logo-fallback">
                                            <mat-icon svgIcon="heroicons_outline:folder"></mat-icon>
                                        </div>
                                    }
                                </div>
                                <div class="card-heading">
                                    <h2 class="card-title">{{ project.name || project._id }}</h2>
                                    @if (currentFlow(project); as flow) {
                                        <div class="status-row">
                                            <span
                                                class="pill"
                                                [class.pill-on]="!isDraftFlow(flow)"
                                                [class.pill-off]="isDraftFlow(flow)"
                                            >
                                                <span class="pill-dot"></span>
                                                {{
                                                    isDraftFlow(flow)
                                                        ? t('smartAccessProjects.list.draft')
                                                        : t('smartAccessProjects.list.active')
                                                }}
                                            </span>
                                            <mat-slide-toggle
                                                color="primary"
                                                [checked]="flowToggleChecked(flow)"
                                                [disabled]="!canUpdateProject()"
                                                (click)="$event.stopPropagation()"
                                                (change)="onFlowStatusToggle($event, project)"
                                            ></mat-slide-toggle>
                                            @if (teamBadge(project); as tb) {
                                                <span class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                                                    <span class="h-1.5 w-1.5 rounded-full" [style.backgroundColor]="tb.color || '#6366f1'"></span>
                                                    {{ tb.name }}
                                                </span>
                                            }
                                        </div>
                                    }
                                </div>
                                <button
                                    type="button"
                                    mat-icon-button
                                    class="menu-btn"
                                    [matMenuTriggerFor]="projectMenu"
                                    (click)="$event.stopPropagation()"
                                    [attr.aria-label]="t('smartAccessProjects.list.moreActions')"
                                >
                                    <mat-icon svgIcon="heroicons_outline:ellipsis-vertical"></mat-icon>
                                </button>
                                <mat-menu #projectMenu="matMenu">
                                    <button mat-menu-item type="button" (click)="openLiveSignIn(project, $event)">
                                        <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:arrow-top-right-on-square"></mat-icon>
                                        <span>{{ t('smartAccessProjects.list.menuLiveSignIn') }}</span>
                                    </button>
                                    <button mat-menu-item type="button" (click)="copyLiveSignInUrl(project, $event)">
                                        <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:link"></mat-icon>
                                        <span>{{ t('smartAccessProjects.list.copySignInLink') }}</span>
                                    </button>
                                    <button mat-menu-item type="button" (click)="openProject(project, $event)">
                                        {{ t('smartAccessProjects.list.menuEdit') }}
                                    </button>
                                    <button mat-menu-item type="button" (click)="openRecords(project, $event)">
                                        {{ t('smartAccessProjects.list.menuRecords') }}
                                    </button>
                                    <button mat-menu-item type="button" (click)="openStaff(project, $event)">
                                        {{ t('smartAccessProjects.list.menuStaff') }}
                                    </button>
                                </mat-menu>
                            </div>

                            <div class="rows" (click)="$event.stopPropagation()">
                                <button type="button" class="row" (click)="gotoSetup(project, 1, $event)">
                                    <mat-icon class="row-ic" svgIcon="heroicons_outline:key"></mat-icon>
                                    <span class="row-label">{{ t('smartAccessProjects.list.loginMethods') }}</span>
                                    <span class="row-chev" aria-hidden="true">\u203A</span>
                                </button>
                                <button type="button" class="row" (click)="gotoSetup(project, 2, $event)">
                                    <mat-icon class="row-ic" svgIcon="heroicons_outline:shield-check"></mat-icon>
                                    <span class="row-label">{{ t('smartAccessProjects.list.whitelistConnect') }}</span>
                                    <span class="row-chev" aria-hidden="true">\u203A</span>
                                </button>
                                <button type="button" class="row row-last" (click)="gotoSetup(project, 3, $event)">
                                    <mat-icon class="row-ic" svgIcon="heroicons_outline:paint-brush"></mat-icon>
                                    <span class="row-label">{{ t('smartAccessProjects.list.brandUi') }}</span>
                                    <span class="row-chev" aria-hidden="true">\u203A</span>
                                </button>
                            </div>

                            <div class="members" (click)="$event.stopPropagation()">
                                <div class="members-label">{{ t('smartAccessProjects.list.members') }}</div>
                                <div class="members-strip">
                                    @for (m of membersForCard(project).slice(0, 5); track m._id) {
                                        <div
                                            class="member-avatar"
                                            [attr.title]="m.staff?.name || ''"
                                            [attr.aria-label]="m.staff?.name || ''"
                                        >
                                            {{ formatAcronym(m.staff?.name) }}
                                        </div>
                                    }
                                    <button
                                        type="button"
                                        class="member-add"
                                        (click)="openStaff(project, $event); $event.stopPropagation()"
                                        [attr.aria-label]="t('smartAccessProjects.list.addMember')"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <div class="meta">{{ t('smartAccessProjects.updated') }}: {{ formatUpdated(project.updatedAt) }}</div>

                            <div class="card-actions" (click)="$event.stopPropagation()">
                                <button type="button" class="btn-live" (click)="openLiveSignIn(project, $event)">
                                    <mat-icon class="btn-live-icon" svgIcon="heroicons_outline:arrow-top-right-on-square"></mat-icon>
                                    {{ t('smartAccessProjects.list.openLiveSignIn') }}
                                </button>
                                <div class="card-actions-row">
                                    <button type="button" class="btn-primary" (click)="openProject(project, $event)">
                                        {{ t('smartAccessProjects.list.edit') }}
                                    </button>
                                    <button type="button" class="btn-secondary" (click)="openRecords(project, $event)">
                                        {{ t('smartAccessProjects.list.seeLogs') }}
                                    </button>
                                </div>
                            </div>
                        </article>
                    }
                </div>
            }
        </div>
    </div>
</ng-container>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-access/projects/project-list/access-project-list.component.scss */\n:host {\n  display: block;\n}\n.page {\n  min-height: 100%;\n  background: rgb(249, 250, 251);\n}\n.inner {\n  max-width: 72rem;\n  margin: 0 auto;\n  padding: 2rem 1.25rem 3rem;\n}\n.hero {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.hero-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(37, 99, 235);\n  flex-shrink: 0;\n}\n.hero-icon mat-icon {\n  width: 26px;\n  height: 26px;\n  font-size: 26px;\n}\n.title {\n  margin: 0;\n  font-size: 1.875rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.subtitle {\n  margin: 0.4rem 0 0;\n  font-size: 1rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.crumb {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n  margin-bottom: 1.5rem;\n}\n.crumb-link {\n  color: rgb(55, 65, 81);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.crumb-sep {\n  margin: 0 0.35rem;\n  color: rgb(209, 213, 219);\n}\n.crumb-here {\n  color: rgb(75, 85, 99);\n}\n.state-loading {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.banner-error {\n  border-radius: 12px;\n  border: 1px solid rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(127, 29, 29);\n  padding: 0.85rem 1rem;\n  font-size: 0.9rem;\n}\n.plan-gate {\n  border-radius: 16px;\n  background: rgb(15, 23, 42);\n  color: #fff;\n  padding: 1.75rem 1.5rem 1.5rem;\n  max-width: 32rem;\n}\n.plan-gate-title {\n  margin: 0;\n  font-size: 1.15rem;\n  font-weight: 650;\n}\n.plan-gate-text {\n  margin: 0.5rem 0 0;\n  font-size: 0.9rem;\n  color: rgb(203, 213, 225);\n}\n.plan-gate-muted {\n  margin: 0.75rem 0 0;\n  font-size: 0.85rem;\n  color: rgb(148, 163, 184);\n  line-height: 1.5;\n}\n.plan-gate-cta {\n  margin-top: 1.25rem;\n  width: 100%;\n  border-radius: 12px;\n}\n.empty-hero-card {\n  max-width: 36rem;\n  margin: 0 auto;\n  text-align: center;\n  padding: 2.75rem 1.75rem 2.25rem;\n  border-radius: 18px;\n  border: 1px solid rgb(229, 231, 235);\n  background:\n    linear-gradient(\n      180deg,\n      #fff 0%,\n      rgb(248, 250, 252) 100%);\n  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.08);\n}\n.empty-hero-icon {\n  width: 4rem;\n  height: 4rem;\n  margin: 0 auto 1.25rem;\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n}\n.empty-hero-icon--muted {\n  background: rgb(243, 244, 246);\n  border-color: rgb(229, 231, 235);\n  color: rgb(107, 114, 128);\n}\n.empty-hero-icon mat-icon {\n  width: 2.25rem;\n  height: 2.25rem;\n  font-size: 2.25rem;\n}\n.empty-hero-title {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.empty-hero-text {\n  margin: 0.65rem auto 0;\n  max-width: 26rem;\n  font-size: 0.9375rem;\n  line-height: 1.55;\n  color: rgb(107, 114, 128);\n}\n.empty-hero-cta {\n  margin-top: 1.5rem;\n  min-width: 12rem;\n  border-radius: 12px !important;\n  padding: 0.5rem 1.25rem !important;\n  font-weight: 600 !important;\n}\n.empty-hero-cta mat-icon {\n  margin-right: 0.35rem;\n  vertical-align: middle;\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n}\n:host-context(.dark) .page {\n  background: #0f0f1f;\n}\n:host-context(.dark) .title {\n  color: #f8fafc;\n}\n:host-context(.dark) .subtitle,\n:host-context(.dark) .crumb,\n:host-context(.dark) .crumb-sep {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .crumb-link,\n:host-context(.dark) .crumb-here {\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .empty-hero-card {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .empty-hero-icon {\n  background: rgba(43, 58, 240, 0.15);\n  border-color: rgba(79, 90, 246, 0.28);\n  color: rgb(129, 140, 248);\n}\n:host-context(.dark) .empty-hero-icon--muted {\n  background: rgba(255, 255, 255, 0.06);\n  border-color: rgba(255, 255, 255, 0.1);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .empty-hero-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .empty-hero-text {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .hero-icon {\n  background: rgba(37, 99, 235, 0.16);\n  border-color: rgba(96, 165, 250, 0.3);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .banner-error {\n  background: rgba(127, 29, 29, 0.28);\n  border-color: rgba(248, 113, 113, 0.4);\n  color: rgb(254, 202, 202);\n}\n.grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.1rem 1.15rem 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n  text-align: left;\n}\n.card:hover {\n  border-color: rgb(209, 213, 219);\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);\n}\n.card-create {\n  appearance: none;\n  background:\n    linear-gradient(\n      180deg,\n      rgb(239, 246, 255) 0%,\n      #ffffff 100%);\n  border-style: dashed;\n  border-color: rgb(191, 219, 254);\n  align-items: stretch;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    box-shadow 0.15s ease,\n    transform 0.15s ease;\n}\n.card-create:hover {\n  border-color: rgb(96, 165, 250);\n  background:\n    linear-gradient(\n      180deg,\n      rgb(219, 234, 254) 0%,\n      #ffffff 100%);\n  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.12);\n  transform: translateY(-1px);\n}\n.card-create:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.25);\n}\n.card-create-icon {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.card-create-icon mat-icon {\n  width: 1.85rem;\n  height: 1.85rem;\n  font-size: 1.85rem;\n}\n.card-create-copy {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.card-create-title {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n  color: rgb(17, 24, 39);\n}\n.card-create-text {\n  margin: 0.35rem 0 0;\n  color: rgb(75, 85, 99);\n  font-size: 0.875rem;\n  line-height: 1.5;\n}\n.card-create-cta {\n  margin-top: auto;\n  align-self: flex-end;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.55rem 1rem;\n  border-radius: 999px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  font-weight: 600;\n  font-size: 0.875rem;\n}\n:host-context(.dark) .card-create {\n  background:\n    linear-gradient(\n      180deg,\n      rgba(37, 99, 235, 0.12) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n  border-color: rgba(96, 165, 250, 0.35);\n}\n:host-context(.dark) .card-create:hover {\n  border-color: rgb(96, 165, 250);\n  background:\n    linear-gradient(\n      180deg,\n      rgba(37, 99, 235, 0.2) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n}\n:host-context(.dark) .card-create-icon {\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .card-create-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .card-create-text {\n  color: rgb(148, 163, 184);\n}\n.card-top {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 0.65rem;\n  position: relative;\n}\n.card-brand {\n  flex-shrink: 0;\n}\n.logo {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  object-fit: contain;\n}\n.logo-fallback {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(243, 244, 246);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(107, 114, 128);\n}\n.card-heading {\n  flex: 1;\n  min-width: 0;\n}\n.card-title {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.status-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  border-radius: 999px;\n  padding: 0.2rem 0.55rem 0.2rem 0.4rem;\n  font-size: 0.72rem;\n  font-weight: 650;\n  letter-spacing: 0.02em;\n}\n.pill-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.pill-on {\n  background: rgb(219, 234, 254);\n  color: rgb(30, 64, 175);\n}\n.pill-on .pill-dot {\n  background: rgb(37, 99, 235);\n}\n.pill-off {\n  background: rgb(243, 244, 246);\n  color: rgb(75, 85, 99);\n}\n.pill-off .pill-dot {\n  background: rgb(156, 163, 175);\n}\n.menu-btn {\n  flex-shrink: 0;\n  margin: 0;\n  justify-self: end;\n  align-self: start;\n  color: rgb(55, 65, 81);\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 999px;\n  background: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n}\n.menu-btn:hover {\n  color: rgb(17, 24, 39);\n  background: rgb(249, 250, 251);\n  border-color: rgb(209, 213, 219);\n}\n.menu-btn mat-icon {\n  width: 22px;\n  height: 22px;\n  font-size: 22px;\n}\n.menu-item-icon {\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  font-size: 1.15rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: rgb(107, 114, 128);\n}\n.rows {\n  border-top: 1px solid rgb(243, 244, 246);\n  margin-top: 0.15rem;\n}\n.row {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.65rem 0.15rem;\n  border: none;\n  border-bottom: 1px solid rgb(243, 244, 246);\n  background: transparent;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  color: rgb(17, 24, 39);\n}\n.row-last {\n  border-bottom: none;\n}\n.row:hover {\n  background: rgb(249, 250, 251);\n}\n.row-ic {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n  color: rgb(107, 114, 128);\n  flex-shrink: 0;\n}\n.row-label {\n  flex: 1;\n  font-size: 0.9rem;\n  font-weight: 500;\n}\n.row-chev {\n  color: rgb(37, 99, 235);\n  font-size: 1.25rem;\n  font-weight: 300;\n  line-height: 1;\n}\n.members {\n  padding-top: 0.35rem;\n}\n.members-label {\n  font-size: 0.65rem;\n  font-weight: 650;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: rgb(156, 163, 175);\n  margin-bottom: 0.35rem;\n}\n.members-strip {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.35rem;\n}\n.member-avatar {\n  width: 2rem;\n  height: 2rem;\n  border-radius: 999px;\n  background:\n    linear-gradient(\n      135deg,\n      rgb(59, 130, 246),\n      rgb(37, 99, 235));\n  color: #fff;\n  font-size: 0.65rem;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.member-add {\n  width: 2rem;\n  height: 2rem;\n  border-radius: 999px;\n  border: 1px dashed rgb(209, 213, 219);\n  background: rgb(252, 252, 252);\n  color: rgb(37, 99, 235);\n  font-size: 1.1rem;\n  font-weight: 600;\n  line-height: 1;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.member-add:hover {\n  border-color: rgb(59, 130, 246);\n  background: rgb(239, 246, 255);\n}\n.meta {\n  font-size: 0.75rem;\n  color: rgb(156, 163, 175);\n}\n.card-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n  margin-top: 0.35rem;\n}\n.card-actions-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.btn-live {\n  width: 100%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 999px;\n  padding: 0.62rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  cursor: pointer;\n  color: rgb(37, 99, 235);\n  background: rgb(255, 255, 255);\n  border: 1.5px solid rgb(37, 99, 235);\n  box-shadow: none;\n  transition:\n    background-color 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.btn-live:hover {\n  background: rgb(239, 246, 255);\n  border-color: rgb(29, 78, 216);\n  color: rgb(29, 78, 216);\n}\n.btn-live:focus-visible {\n  outline: 2px solid rgb(59, 130, 246);\n  outline-offset: 2px;\n}\n.btn-live:active {\n  background: rgb(219, 234, 254);\n}\n.btn-live-icon {\n  width: 1.05rem !important;\n  height: 1.05rem !important;\n  font-size: 1.05rem !important;\n  flex-shrink: 0;\n  color: inherit;\n}\n.btn-primary {\n  flex: 1;\n  min-width: 6rem;\n  border: none;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.btn-primary:hover {\n  background: rgb(29, 78, 216);\n}\n.btn-secondary {\n  flex: 1;\n  min-width: 6rem;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border: 1px solid rgb(229, 231, 235);\n}\n.btn-secondary:hover {\n  border-color: rgb(209, 213, 219);\n  background: rgb(249, 250, 251);\n}\n:host-context(.dark) .card:not(.card-create) {\n  background:\n    linear-gradient(\n      180deg,\n      #16182c 0%,\n      #121426 100%);\n  border-color: rgba(255, 255, 255, 0.14);\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.28);\n}\n:host-context(.dark) .card:not(.card-create):hover {\n  border-color: rgba(96, 165, 250, 0.5);\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);\n}\n:host-context(.dark) .logo {\n  background: rgba(255, 255, 255, 0.94);\n  padding: 5px;\n  box-sizing: border-box;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n}\n:host-context(.dark) .logo-fallback {\n  background: rgba(255, 255, 255, 0.08);\n  color: rgb(148, 163, 184);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n}\n:host-context(.dark) .card-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .pill-on {\n  background: rgba(37, 99, 235, 0.24);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .pill-on .pill-dot {\n  background: rgb(96, 165, 250);\n}\n:host-context(.dark) .pill-off {\n  background: rgba(148, 163, 184, 0.16);\n  color: rgb(203, 213, 225);\n}\n:host-context(.dark) .pill-off .pill-dot {\n  background: rgb(148, 163, 184);\n}\n:host-context(.dark) .menu-btn {\n  color: rgb(203, 213, 225);\n  background: rgba(255, 255, 255, 0.06);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: none;\n}\n:host-context(.dark) .menu-btn:hover {\n  color: #f8fafc;\n  background: rgba(255, 255, 255, 0.12);\n  border-color: rgba(255, 255, 255, 0.28);\n}\n:host-context(.dark) .rows {\n  border-top-color: rgba(255, 255, 255, 0.09);\n}\n:host-context(.dark) .row {\n  color: rgb(226, 232, 240);\n  border-bottom-color: rgba(255, 255, 255, 0.09);\n}\n:host-context(.dark) .row:hover {\n  background: rgba(255, 255, 255, 0.06);\n}\n:host-context(.dark) .row-ic {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .row-chev {\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .members-label {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .member-add {\n  border-color: rgba(148, 163, 184, 0.45);\n  background: rgba(255, 255, 255, 0.04);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .member-add:hover {\n  border-color: rgb(96, 165, 250);\n  background: rgba(37, 99, 235, 0.18);\n}\n:host-context(.dark) .meta {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .btn-live {\n  color: rgb(147, 197, 253);\n  background: rgba(37, 99, 235, 0.12);\n  border-color: rgba(96, 165, 250, 0.6);\n}\n:host-context(.dark) .btn-live:hover {\n  background: rgba(37, 99, 235, 0.24);\n  border-color: rgb(96, 165, 250);\n  color: #ffffff;\n}\n:host-context(.dark) .btn-live:active {\n  background: rgba(37, 99, 235, 0.34);\n}\n:host-context(.dark) .btn-secondary {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.18);\n}\n:host-context(.dark) .btn-secondary:hover {\n  background: rgba(255, 255, 255, 0.12);\n  border-color: rgba(255, 255, 255, 0.3);\n  color: #f8fafc;\n}\n/*# sourceMappingURL=access-project-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessProjectListComponent, { className: "AccessProjectListComponent", filePath: "src/app/modules/smart-access/projects/project-list/access-project-list.component.ts", lineNumber: 53 });
})();
export {
  AccessProjectListComponent
};
//# sourceMappingURL=chunk-5WX6LVDF.js.map
