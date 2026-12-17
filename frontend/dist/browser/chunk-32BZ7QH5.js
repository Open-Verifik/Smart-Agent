import {
  BUSINESS_VERIFY_STYLES
} from "./chunk-3Y7D2DZW.js";
import {
  SmartBusinessService
} from "./chunk-UBJBWB7Y.js";
import {
  isIncompleteSmartAccessWizard,
  resumeStepIndex
} from "./chunk-H3FBMRRA.js";
import {
  UnifiedCreditChipComponent
} from "./chunk-IP5C3RUT.js";
import "./chunk-SXOKGPQ7.js";
import {
  VerifikDocsLinkComponent
} from "./chunk-4UDVPEZS.js";
import {
  AuthRequiredGateService
} from "./chunk-SJGNYDR4.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-B7ZHSHY5.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-PVNAGTAY.js";
import "./chunk-DCUT7NRX.js";
import "./chunk-KEYNDOVH.js";
import {
  DateTime
} from "./chunk-MTXLDCTH.js";
import {
  HasStaffPermissionDirective,
  TeamFilterSelectComponent,
  extractProjectTeam
} from "./chunk-QDNISMRT.js";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-LWVEZI5J.js";
import "./chunk-PMNUIYE2.js";
import "./chunk-PZPRJNYO.js";
import "./chunk-KYSZ2X3I.js";
import "./chunk-CZGV5BIJ.js";
import "./chunk-BMRKNOZU.js";
import "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
import "./chunk-HJZ4SAGZ.js";
import "./chunk-3ID7RUMT.js";
import "./chunk-LQZIFUC2.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-ZHPFQEO4.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-HBAA5N5A.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import "./chunk-PGNMFAPX.js";
import "./chunk-26JZGUXI.js";
import "./chunk-P3KVGDMC.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-7WWERYGF.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  CommonModule,
  Component,
  NgClass,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
} from "./chunk-H6CGBOPK.js";
import {
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-business/projects/project-list/business-project-list.component.ts
var _forTrack0 = ($index, $item) => $item._id;
function BusinessProjectListComponent_ng_container_0_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", t_r2("projectList.totalCount") + ": " + ctx_r2.statusCounts().total);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.statusCounts().total, " ");
  }
}
function BusinessProjectListComponent_ng_container_0_button_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_button_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.createProject());
    });
    \u0275\u0275element(1, "mat-icon", 43);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.newProjectBtn"));
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275element(1, "unified-credit-chip", 44);
    \u0275\u0275elementEnd();
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_49_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.searchQuery.set(""));
    });
    \u0275\u0275elementStart(1, "span", 46);
    \u0275\u0275text(2, "\xD7");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("title", t_r2("projectList.clearFilters"));
    \u0275\u0275attribute("aria-label", t_r2("projectList.clearFilters"));
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 47);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_51_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.clearFilters"));
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275element(1, "mat-progress-spinner", 48);
    \u0275\u0275elementEnd();
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275element(1, "mat-icon", 49);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, ctx_r2.error()));
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_63_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 56);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_63_button_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.createProject());
    });
    \u0275\u0275element(1, "mat-icon", 43);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.createFirstBtn"));
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 50);
    \u0275\u0275element(2, "mat-icon", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 52);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 53);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 54);
    \u0275\u0275template(8, BusinessProjectListComponent_ng_container_0_Conditional_63_button_8_Template, 4, 1, "button", 55);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.list.emptyTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.list.emptySubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("hasStaffPermission", "smartBusinessProjects.create");
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 57);
    \u0275\u0275element(2, "mat-icon", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 59);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 60);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 61)(8, "button", 62);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_64_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.noMatchesTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.noMatchesSubtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("projectList.clearFilters"));
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 67);
  }
  if (rf & 2) {
    const project_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r10.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275element(1, "mat-icon", 104);
    \u0275\u0275elementEnd();
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 88);
    \u0275\u0275element(1, "span", 105);
    \u0275\u0275elementStart(2, "span", 106);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tb_r11 = ctx;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", tb_r11.color || "#71717a");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tb_r11.name);
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const project_r10 = \u0275\u0275nextContext().$implicit;
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate2(" ", t_r2("smartBusiness.common.updated"), " ", ctx_r2.formatUpdated(project_r10.updatedAt), " ");
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 64);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_article_click_0_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProjectOrResume(project_r10, $event));
    });
    \u0275\u0275elementStart(1, "header", 65)(2, "div", 66);
    \u0275\u0275template(3, BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Conditional_3_Template, 1, 1, "img", 67)(4, BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Conditional_4_Template, 2, 0, "div", 68);
    \u0275\u0275elementStart(5, "div", 12)(6, "h2", 69)(7, "button", 70);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_7_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProjectOrResume(project_r10, $event));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "p", 71);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 72);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_div_click_11_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(12, "span", 73);
    \u0275\u0275element(13, "span", 74);
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "mat-slide-toggle", 75);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_mat_slide_toggle_click_16_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_mat_slide_toggle_change_16_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onStatusToggle($event, project_r10));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 76);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_17_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(18, "mat-icon", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-menu", null, 0)(21, "button", 78);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_21_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveVerification(project_r10, $event));
    });
    \u0275\u0275element(22, "mat-icon", 79);
    \u0275\u0275elementStart(23, "span");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "button", 78);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_25_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.copyLiveUrl(project_r10, $event));
    });
    \u0275\u0275element(26, "mat-icon", 80);
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "button", 78);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_29_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProject(project_r10, $event));
    });
    \u0275\u0275element(30, "mat-icon", 81);
    \u0275\u0275elementStart(31, "span");
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "button", 78);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_33_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openRecords(project_r10, $event));
    });
    \u0275\u0275element(34, "mat-icon", 82);
    \u0275\u0275elementStart(35, "span");
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(37, "div", 83)(38, "span", 84)(39, "span", 85);
    \u0275\u0275text(40, "KYB");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 86);
    \u0275\u0275text(42, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span", 87);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(45, BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Conditional_45_Template, 4, 3, "span", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 89);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_div_click_46_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(47, "p", 90);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "div", 91)(50, "button", 92);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_50_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSetup(project_r10, 1, $event));
    });
    \u0275\u0275element(51, "mat-icon", 93);
    \u0275\u0275elementStart(52, "span");
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "button", 92);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_54_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSetup(project_r10, 2, $event));
    });
    \u0275\u0275element(55, "mat-icon", 94);
    \u0275\u0275elementStart(56, "span");
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "button", 92);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_58_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSetup(project_r10, 3, $event));
    });
    \u0275\u0275element(59, "mat-icon", 95);
    \u0275\u0275elementStart(60, "span");
    \u0275\u0275text(61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "button", 92);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_62_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSection(project_r10, "api", $event));
    });
    \u0275\u0275element(63, "mat-icon", 96);
    \u0275\u0275elementStart(64, "span");
    \u0275\u0275text(65);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(66, "footer", 97);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_footer_click_66_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(67, "span", 98);
    \u0275\u0275template(68, BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Conditional_68_Template, 1, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "div", 99)(70, "button", 100);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_70_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveVerification(project_r10, $event));
    });
    \u0275\u0275element(71, "mat-icon", 101);
    \u0275\u0275elementStart(72, "span");
    \u0275\u0275text(73);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(74, "button", 102);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_74_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openRecords(project_r10, $event));
    });
    \u0275\u0275text(75);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "button", 103);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template_button_click_76_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProject(project_r10, $event));
    });
    \u0275\u0275text(77);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_32_0;
    const project_r10 = ctx.$implicit;
    const cardProjectMenu_r12 = \u0275\u0275reference(20);
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional((project_r10.branding == null ? null : project_r10.branding.logo) ? 3 : 4);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", project_r10.name || project_r10._id, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("title", project_r10._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.shortId(project_r10._id), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", project_r10.status === "active" ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/25" : "bg-zinc-100 text-zinc-600 ring-1 ring-inset ring-zinc-300/70 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-700");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", project_r10.status === "active" ? "bg-emerald-500 dark:bg-emerald-400" : "bg-zinc-400 dark:bg-zinc-500");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", project_r10.status === "active" ? t_r2("smartBusiness.common.active") : t_r2("smartBusiness.common.draft"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", project_r10.status === "active");
    \u0275\u0275attribute("aria-label", (project_r10.name || project_r10._id) + " " + t_r2("projectList.colStatus"));
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", cardProjectMenu_r12)("title", t_r2("smartBusiness.list.moreActions"));
    \u0275\u0275attribute("aria-label", t_r2("smartBusiness.list.moreActions"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.openLiveVerification"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.detail.copyLink"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.edit"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.common.viewRecords"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("title", ctx_r2.getStyleName(project_r10) || "KYB");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.getStyleName(project_r10));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_32_0 = ctx_r2.teamBadge(project_r10)) ? 45 : -1, tmp_32_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.quickJump"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.companyIntake"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.corporateDocs"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.representativesPolicy"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.integrations"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(project_r10.updatedAt ? 68 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("title", t_r2("smartBusiness.list.openLiveVerification"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("projectList.openLive"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.list.dossiersBtn"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.list.details"), " ");
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275repeaterCreate(1, BusinessProjectListComponent_ng_container_0_Conditional_65_For_2_Template, 78, 29, "article", 63, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.filteredProjects());
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 116);
  }
  if (rf & 2) {
    const project_r14 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r14.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 117);
    \u0275\u0275element(1, "mat-icon", 135);
    \u0275\u0275elementEnd();
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 88);
    \u0275\u0275element(1, "span", 105);
    \u0275\u0275elementStart(2, "span", 136);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tb_r15 = ctx;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", tb_r15.color || "#71717a");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tb_r15.name);
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 124);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 113);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_tr_click_0_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProjectOrResume(project_r14, $event));
    });
    \u0275\u0275elementStart(1, "th", 114)(2, "div", 115);
    \u0275\u0275template(3, BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Conditional_3_Template, 1, 1, "img", 116)(4, BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Conditional_4_Template, 2, 0, "div", 117);
    \u0275\u0275elementStart(5, "div", 12)(6, "button", 118);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_button_click_6_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProjectOrResume(project_r14, $event));
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 119);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "td", 120);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_td_click_10_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(11, "div", 121)(12, "span", 73);
    \u0275\u0275element(13, "span", 74);
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "mat-slide-toggle", 75);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_mat_slide_toggle_click_16_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_mat_slide_toggle_change_16_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onStatusToggle($event, project_r14));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "td", 122)(18, "span", 84)(19, "span", 85);
    \u0275\u0275text(20, "KYB");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 86);
    \u0275\u0275text(22, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 123);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "td", 122);
    \u0275\u0275template(26, BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Conditional_26_Template, 4, 3, "span", 88)(27, BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Conditional_27_Template, 2, 0, "span", 124);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "td", 125);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "td", 126);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_td_click_30_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(31, "div", 127)(32, "button", 128);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_button_click_32_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveVerification(project_r14, $event));
    });
    \u0275\u0275element(33, "mat-icon", 101);
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "button", 129);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_button_click_36_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openRecords(project_r14, $event));
    });
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "button", 130);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_button_click_38_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProject(project_r14, $event));
    });
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "button", 76);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_button_click_40_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(41, "mat-icon", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "mat-menu", null, 1)(44, "button", 78);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_button_click_44_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveVerification(project_r14, $event));
    });
    \u0275\u0275element(45, "mat-icon", 79);
    \u0275\u0275elementStart(46, "span");
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "button", 78);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_button_click_48_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.copyLiveUrl(project_r14, $event));
    });
    \u0275\u0275element(49, "mat-icon", 80);
    \u0275\u0275elementStart(50, "span");
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "button", 78);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_button_click_52_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSetup(project_r14, 1, $event));
    });
    \u0275\u0275element(53, "mat-icon", 131);
    \u0275\u0275elementStart(54, "span");
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "button", 78);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_button_click_56_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSetup(project_r14, 2, $event));
    });
    \u0275\u0275element(57, "mat-icon", 132);
    \u0275\u0275elementStart(58, "span");
    \u0275\u0275text(59);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "button", 78);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_button_click_60_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSetup(project_r14, 3, $event));
    });
    \u0275\u0275element(61, "mat-icon", 133);
    \u0275\u0275elementStart(62, "span");
    \u0275\u0275text(63);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "button", 78);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template_button_click_64_listener($event) {
      const project_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSection(project_r14, "api", $event));
    });
    \u0275\u0275element(65, "mat-icon", 134);
    \u0275\u0275elementStart(66, "span");
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_25_0;
    const project_r14 = ctx.$implicit;
    const tableProjectMenu_r16 = \u0275\u0275reference(43);
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional((project_r14.branding == null ? null : project_r14.branding.logo) ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", project_r14.name || project_r14._id, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("title", project_r14._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.shortId(project_r14._id), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", project_r14.status === "active" ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/25" : "bg-zinc-100 text-zinc-600 ring-1 ring-inset ring-zinc-300/70 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-700");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", project_r14.status === "active" ? "bg-emerald-500 dark:bg-emerald-400" : "bg-zinc-400 dark:bg-zinc-500");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", project_r14.status === "active" ? t_r2("smartBusiness.common.active") : t_r2("smartBusiness.common.draft"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", project_r14.status === "active");
    \u0275\u0275attribute("aria-label", (project_r14.name || project_r14._id) + " " + t_r2("projectList.colStatus"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("title", ctx_r2.getStyleName(project_r14) || "KYB");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.getStyleName(project_r14));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_25_0 = ctx_r2.teamBadge(project_r14)) ? 26 : 27, tmp_25_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatUpdated(project_r14.updatedAt) || "\u2014", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("title", t_r2("smartBusiness.list.openLiveVerification"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("projectList.openLive"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.list.dossiersBtn"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.list.details"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", tableProjectMenu_r16)("title", t_r2("smartBusiness.list.moreActions"));
    \u0275\u0275attribute("aria-label", t_r2("smartBusiness.list.moreActions"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.openLiveVerification"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.detail.copyLink"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.companyIntake"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.corporateDocs"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.representativesPolicy"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.integrations"));
  }
}
function BusinessProjectListComponent_ng_container_0_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "table", 107)(2, "thead")(3, "tr", 108)(4, "th", 109);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 109);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 109);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 109);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 109);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 110);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody", 111);
    \u0275\u0275repeaterCreate(17, BusinessProjectListComponent_ng_container_0_Conditional_66_For_18_Template, 68, 26, "tr", 112, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", t_r2("smartBusiness.list.title"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.colProject"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.colStatus"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.colType"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.colTeam"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.colUpdated"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.colActions"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.filteredProjects());
  }
}
function BusinessProjectListComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 3)(2, "header", 4)(3, "div", 5)(4, "nav", 6)(5, "a", 7);
    \u0275\u0275text(6, " Verifik ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 8);
    \u0275\u0275text(8, "\u203A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 9);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 8);
    \u0275\u0275text(12, "\u203A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 10);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 11)(16, "div", 12)(17, "div", 13)(18, "h1", 14);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, BusinessProjectListComponent_ng_container_0_Conditional_20_Template, 2, 2, "span", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p", 16);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 17);
    \u0275\u0275element(24, "verifik-docs-link", 18);
    \u0275\u0275template(25, BusinessProjectListComponent_ng_container_0_button_25_Template, 4, 1, "button", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 20)(27, "button", 21);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.statusFilter.set("all"));
    });
    \u0275\u0275elementStart(28, "span");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 22);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "button", 21);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.statusFilter.set("active"));
    });
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 22);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "button", 21);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.statusFilter.set("draft"));
    });
    \u0275\u0275elementStart(38, "span");
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "span", 22);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(42, "main", 23);
    \u0275\u0275template(43, BusinessProjectListComponent_ng_container_0_Conditional_43_Template, 2, 0, "div", 24);
    \u0275\u0275elementStart(44, "div", 25)(45, "div", 26)(46, "div", 27);
    \u0275\u0275element(47, "mat-icon", 28);
    \u0275\u0275elementStart(48, "input", 29);
    \u0275\u0275listener("input", function BusinessProjectListComponent_ng_container_0_Template_input_input_48_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.searchQuery.set($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(49, BusinessProjectListComponent_ng_container_0_Conditional_49_Template, 3, 2, "button", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "app-team-filter-select", 31);
    \u0275\u0275listener("valueChange", function BusinessProjectListComponent_ng_container_0_Template_app_team_filter_select_valueChange_50_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onTeamFilterChange($event));
    })("teamsLoaded", function BusinessProjectListComponent_ng_container_0_Template_app_team_filter_select_teamsLoaded_50_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.availableTeams.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(51, BusinessProjectListComponent_ng_container_0_Conditional_51_Template, 3, 1, "button", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "div", 33)(53, "button", 34);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Template_button_click_53_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewMode.set("cards"));
    });
    \u0275\u0275element(54, "mat-icon", 35);
    \u0275\u0275elementStart(55, "span");
    \u0275\u0275text(56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "button", 34);
    \u0275\u0275listener("click", function BusinessProjectListComponent_ng_container_0_Template_button_click_57_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewMode.set("table"));
    });
    \u0275\u0275element(58, "mat-icon", 36);
    \u0275\u0275elementStart(59, "span");
    \u0275\u0275text(60);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(61, BusinessProjectListComponent_ng_container_0_Conditional_61_Template, 2, 0, "div", 37)(62, BusinessProjectListComponent_ng_container_0_Conditional_62_Template, 5, 3, "div", 38)(63, BusinessProjectListComponent_ng_container_0_Conditional_63_Template, 9, 3, "div", 39)(64, BusinessProjectListComponent_ng_container_0_Conditional_64_Template, 11, 3, "div", 39)(65, BusinessProjectListComponent_ng_container_0_Conditional_65_Template, 3, 0, "div", 40)(66, BusinessProjectListComponent_ng_container_0_Conditional_66_Template, 19, 7, "div", 41);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(t_r2("nav.smart_business"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.list.title"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.list.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.loading() ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.list.subtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("hasStaffPermission", "smartBusinessProjects.create");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r2("projectList.colStatus"));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-selected", ctx_r2.statusFilter() === "all");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.filterAll"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.statusFilter() === "all" ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.statusCounts().total, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-selected", ctx_r2.statusFilter() === "active");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.filterActive"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.statusFilter() === "active" ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.statusCounts().active, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-selected", ctx_r2.statusFilter() === "draft");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.filterDraft"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.statusFilter() === "draft" ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.statusCounts().draft, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.loading() ? 43 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r2("smartBusiness.list.title"));
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r2.searchQuery())("placeholder", t_r2("projectList.searchPlaceholder"));
    \u0275\u0275attribute("aria-label", t_r2("projectList.searchPlaceholder"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.searchQuery() ? 49 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r2.selectedTeam());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.hasActiveFilters() ? 51 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r2("projectList.viewCards") + " / " + t_r2("projectList.viewTable"));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-pressed", ctx_r2.viewMode() === "cards");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("projectList.viewCards"));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-pressed", ctx_r2.viewMode() === "table");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("projectList.viewTable"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.loading() ? 61 : ctx_r2.error() ? 62 : ctx_r2.projects().length === 0 ? 63 : ctx_r2.filteredProjects().length === 0 ? 64 : ctx_r2.viewMode() === "cards" ? 65 : 66);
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
    this.searchQuery = signal("");
    this.statusFilter = signal("all");
    this.viewMode = signal("cards");
    this.statusCounts = computed(() => {
      const list = this.projects();
      let active = 0;
      for (const p of list) {
        if (p.status === "active")
          active += 1;
      }
      return {
        total: list.length,
        active,
        draft: list.length - active
      };
    });
    this.filteredProjects = computed(() => {
      const list = this.projects();
      const status = this.statusFilter();
      const query = this.searchQuery().trim().toLowerCase();
      return list.filter((p) => {
        if (status === "active" && p.status !== "active")
          return false;
        if (status === "draft" && p.status === "active")
          return false;
        if (!query)
          return true;
        const name = (p.name || "").toLowerCase();
        const id = (p._id || "").toLowerCase();
        const style = this.getStyleName(p).toLowerCase();
        const teamName = (this.teamBadge(p)?.name || "").toLowerCase();
        return name.includes(query) || id.includes(query) || style.includes(query) || teamName.includes(query);
      });
    });
    this.hasActiveFilters = computed(() => this.searchQuery().trim().length > 0 || this.statusFilter() !== "all" || this.selectedTeam().length > 0);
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
  clearFilters() {
    this.searchQuery.set("");
    this.statusFilter.set("all");
    if (this.selectedTeam()) {
      this.onTeamFilterChange("");
    }
  }
  onTeamFilterChange(teamId) {
    this.selectedTeam.set(teamId || "");
    this._loadProjects();
  }
  teamBadge(project) {
    return extractProjectTeam(project.team, this.availableTeams());
  }
  shortId(id) {
    if (!id)
      return "";
    return id.length > 14 ? `${id.slice(0, 8)}\u2026${id.slice(-4)}` : id;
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BusinessProjectListComponent, selectors: [["business-project-list"]], decls: 1, vars: 0, consts: [["cardProjectMenu", "matMenu"], ["tableProjectMenu", "matMenu"], [4, "transloco"], [1, "flex", "min-h-full", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "mx-auto", "w-full", "max-w-[1440px]", "px-5", "pt-5", "md:px-8", "md:pt-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-950", "hover:underline", "dark:text-zinc-400", "dark:hover:text-zinc-50"], ["aria-hidden", "true", 1, "mx-1.5", "text-zinc-300", "dark:text-zinc-700"], [1, "text-zinc-600", "dark:text-zinc-400"], [1, "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-4", "pb-5"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "mt-1", "max-w-2xl", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "shrink-0", "flex-wrap", "items-center", "gap-2.5"], ["topic", "docsHome"], ["type", "button", "class", "inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-white dark:focus-visible:ring-offset-zinc-900", 3, "click", 4, "hasStaffPermission"], ["role", "tablist", 1, "bpl-tablist", "-mx-1", "border-t", "border-zinc-100", "px-1", "dark:border-zinc-800/80"], ["type", "button", "role", "tab", 1, "bpl-tab", 3, "click"], [1, "inline-flex", "min-w-[20px]", "items-center", "justify-center", "rounded-full", "px-1.5", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", "transition-colors", 3, "ngClass"], [1, "mx-auto", "w-full", "max-w-[1440px]", "flex-1", "px-5", "py-6", "md:px-8"], [1, "mb-5"], ["role", "toolbar", 1, "mb-5", "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "flex", "min-w-0", "flex-1", "flex-wrap", "items-center", "gap-2.5"], [1, "relative", "min-w-[220px]", "flex-1", "sm:max-w-sm"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:magnifying-glass", 1, "pointer-events-none", "absolute", "left-3", "top-1/2", "!h-4", "!w-4", "-translate-y-1/2", "!text-[16px]", "text-zinc-400", "dark:text-zinc-500"], ["type", "text", 1, "h-9", "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "pl-9", "pr-8", "text-xs", "font-medium", "text-zinc-900", "placeholder:text-zinc-400", "transition-colors", "focus:border-zinc-900", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-400", "dark:focus:ring-zinc-100/10", 3, "input", "value", "placeholder"], ["type", "button", 1, "absolute", "right-1.5", "top-1/2", "inline-flex", "h-6", "w-6", "-translate-y-1/2", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-700", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-zinc-500", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-200", "dark:focus-visible:ring-zinc-100", 3, "title"], [3, "valueChange", "teamsLoaded", "value"], ["type", "button", 1, "inline-flex", "h-9", "items-center", "gap-1", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-medium", "text-zinc-600", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:border-zinc-700", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100"], ["role", "group", 1, "bpl-view-toggle", "inline-flex", "items-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "p-0.5", "dark:border-zinc-800", "dark:bg-zinc-900"], ["type", "button", 1, "bpl-view-btn", "inline-flex", "min-h-[30px]", "items-center", "gap-1.5", "rounded-lg", "px-2.5", "py-1", "text-xs", "font-medium", "transition-colors", 3, "click"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:squares-2x2", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:table-cells", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "flex", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "py-20", "dark:border-zinc-800", "dark:bg-zinc-900"], ["role", "alert", 1, "flex", "items-center", "gap-3", "rounded-2xl", "border", "border-rose-200/90", "bg-rose-50", "px-4", "py-3.5", "text-sm", "font-medium", "text-rose-800", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "mx-auto", "max-w-lg", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "px-6", "py-12", "text-center", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "grid", "grid-cols-1", "gap-4", "md:grid-cols-2", "xl:grid-cols-3"], ["tabindex", "0", "role", "region", 1, "bpl-table-wrap", "overflow-x-auto", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-900"], ["type", "button", 1, "inline-flex", "min-h-[38px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-950", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-950", "focus-visible:ring-offset-2", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-white", "dark:focus-visible:ring-offset-zinc-900", 3, "click"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:plus", 1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-950"], ["product", "smartBusiness"], ["type", "button", 1, "absolute", "right-1.5", "top-1/2", "inline-flex", "h-6", "w-6", "-translate-y-1/2", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-700", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-zinc-500", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-200", "dark:focus-visible:ring-zinc-100", 3, "click", "title"], ["aria-hidden", "true", 1, "text-sm", "leading-none"], ["type", "button", 1, "inline-flex", "h-9", "items-center", "gap-1", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-medium", "text-zinc-600", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:border-zinc-700", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100", 3, "click"], ["diameter", "36", "mode", "indeterminate"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:exclamation-circle", 1, "!h-5", "!w-5", "shrink-0", "!text-[20px]"], [1, "mx-auto", "mb-4", "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200", "bg-zinc-50", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:building-office-2", 1, "!h-6", "!w-6", "!text-[24px]"], [1, "text-lg", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "mx-auto", "mt-2", "max-w-md", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-6"], ["type", "button", "class", "inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-white dark:focus-visible:ring-offset-zinc-900", 3, "click", 4, "hasStaffPermission"], ["type", "button", 1, "inline-flex", "min-h-[40px]", "items-center", "gap-2", "rounded-xl", "bg-zinc-950", "px-5", "py-2.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-950", "focus-visible:ring-offset-2", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-white", "dark:focus-visible:ring-offset-zinc-900", 3, "click"], [1, "mx-auto", "mb-4", "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200", "bg-zinc-50", "text-zinc-500", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-400"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:magnifying-glass", 1, "!h-5", "!w-5", "!text-[20px]"], [1, "text-base", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "mx-auto", "mt-1.5", "max-w-sm", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200", "bg-white", "px-4", "py-2", "text-xs", "font-semibold", "text-zinc-900", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-100", "dark:hover:bg-zinc-700", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "group", "flex", "cursor-pointer", "flex-col", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "p-5", "transition-all", "hover:border-zinc-300", "hover:shadow-md", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:hover:border-zinc-700"], [1, "group", "flex", "cursor-pointer", "flex-col", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "p-5", "transition-all", "hover:border-zinc-300", "hover:shadow-md", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:hover:border-zinc-700", 3, "click"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["alt", "", 1, "h-11", "w-11", "shrink-0", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "object-contain", "p-1", "dark:border-zinc-700/80", "dark:bg-zinc-800", 3, "src"], [1, "flex", "h-11", "w-11", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-600", "dark:border-zinc-700/80", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "truncate", "text-[15px]", "font-semibold", "leading-snug", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], ["type", "button", 1, "max-w-full", "truncate", "text-left", "underline-offset-2", "hover:underline", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "mt-0.5", "truncate", "font-mono", "text-[11px]", "text-zinc-400", "dark:text-zinc-500"], [1, "flex", "shrink-0", "items-center", "gap-1.5", 3, "click"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-2", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], ["color", "primary", 1, "bpl-slide-toggle", 3, "click", "change", "checked"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "border", "border-transparent", "text-zinc-500", "transition-colors", "hover:border-zinc-200", "hover:bg-zinc-50", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-zinc-400", "dark:hover:border-zinc-700", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-100", "dark:focus-visible:ring-zinc-100", 3, "click", "matMenuTriggerFor", "title"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:ellipsis-vertical", 1, "!h-4", "!w-4", "!text-[16px]"], ["mat-menu-item", "", "type", "button", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "bpl-menu-icon"], ["svgIcon", "heroicons_outline:link", 1, "bpl-menu-icon"], ["svgIcon", "heroicons_outline:pencil-square", 1, "bpl-menu-icon"], ["svgIcon", "heroicons_outline:folder-open", 1, "bpl-menu-icon"], [1, "mt-3.5", "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "border", "border-zinc-200/90", "bg-zinc-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:border-zinc-700/80", "dark:bg-zinc-800/80", "dark:text-zinc-300"], [1, "font-semibold", "text-zinc-900", "dark:text-zinc-100"], ["aria-hidden", "true", 1, "text-zinc-400", "dark:text-zinc-500"], [1, "truncate", "max-w-[190px]"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-md", "border", "border-zinc-200/90", "bg-white", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:border-zinc-700/80", "dark:bg-zinc-900", "dark:text-zinc-300"], [1, "mb-4", "mt-4", "border-t", "border-zinc-100", "pt-3.5", "dark:border-zinc-800/80", 3, "click"], [1, "mb-2", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-400", "dark:text-zinc-500"], [1, "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50/70", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-100", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-800", "dark:bg-zinc-800/60", "dark:text-zinc-300", "dark:hover:border-zinc-700", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100", 3, "click"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:building-office", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-400", "dark:text-zinc-500"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:document-duplicate", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-400", "dark:text-zinc-500"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:user-group", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-400", "dark:text-zinc-500"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:code-bracket", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-400", "dark:text-zinc-500"], [1, "mt-auto", "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "border-t", "border-zinc-100", "pt-3.5", "dark:border-zinc-800/80", 3, "click"], [1, "text-[11px]", "text-zinc-400", "dark:text-zinc-500"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "gap-1", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100", 3, "click", "title"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "rounded-lg", "bg-zinc-950", "px-3", "py-1", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-950", "focus-visible:ring-offset-1", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-white", 3, "click"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:building-office-2", 1, "!h-5", "!w-5", "!text-[20px]"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full"], [1, "truncate", "max-w-[140px]"], [1, "w-full", "min-w-[780px]", "border-separate", "border-spacing-0", "text-left"], [1, "border-b", "border-zinc-200/80", "bg-zinc-50/80", "dark:border-zinc-800", "dark:bg-zinc-900/95"], ["scope", "col", 1, "border-b", "border-zinc-200/80", "px-4", "py-3", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:border-zinc-800", "dark:text-zinc-400"], ["scope", "col", 1, "border-b", "border-zinc-200/80", "px-4", "py-3", "text-right", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:border-zinc-800", "dark:text-zinc-400"], [1, "divide-y", "divide-zinc-100", "dark:divide-zinc-800/80"], [1, "cursor-pointer", "transition-colors", "hover:bg-zinc-50/90", "dark:hover:bg-zinc-800/40"], [1, "cursor-pointer", "transition-colors", "hover:bg-zinc-50/90", "dark:hover:bg-zinc-800/40", 3, "click"], ["scope", "row", 1, "border-b", "border-zinc-100", "px-4", "py-3.5", "font-normal", "dark:border-zinc-800/80"], [1, "flex", "items-center", "gap-3"], ["alt", "", 1, "h-9", "w-9", "shrink-0", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50", "object-contain", "p-0.5", "dark:border-zinc-700/80", "dark:bg-zinc-800", 3, "src"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-600", "dark:border-zinc-700/80", "dark:bg-zinc-800", "dark:text-zinc-300"], ["type", "button", 1, "block", "max-w-[240px]", "truncate", "text-left", "text-sm", "font-semibold", "text-zinc-950", "underline-offset-2", "hover:underline", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-zinc-50", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "truncate", "font-mono", "text-[11px]", "text-zinc-400", "dark:text-zinc-500"], [1, "border-b", "border-zinc-100", "px-4", "py-3.5", "align-middle", "whitespace-nowrap", "dark:border-zinc-800/80", 3, "click"], [1, "inline-flex", "items-center", "gap-2"], [1, "border-b", "border-zinc-100", "px-4", "py-3.5", "align-middle", "whitespace-nowrap", "dark:border-zinc-800/80"], [1, "max-w-[180px]", "truncate"], [1, "text-xs", "text-zinc-400", "dark:text-zinc-600"], [1, "border-b", "border-zinc-100", "px-4", "py-3.5", "align-middle", "whitespace-nowrap", "text-xs", "text-zinc-500", "dark:border-zinc-800/80", "dark:text-zinc-400"], [1, "border-b", "border-zinc-100", "px-4", "py-3.5", "text-right", "align-middle", "whitespace-nowrap", "dark:border-zinc-800/80", 3, "click"], [1, "inline-flex", "items-center", "justify-end", "gap-1.5"], ["type", "button", 1, "inline-flex", "min-h-[30px]", "items-center", "gap-1", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100", 3, "click", "title"], ["type", "button", 1, "inline-flex", "min-h-[30px]", "items-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[30px]", "items-center", "rounded-lg", "bg-zinc-950", "px-3", "py-1", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-950", "focus-visible:ring-offset-1", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-white", 3, "click"], ["svgIcon", "heroicons_outline:building-office", 1, "bpl-menu-icon"], ["svgIcon", "heroicons_outline:document-duplicate", 1, "bpl-menu-icon"], ["svgIcon", "heroicons_outline:user-group", 1, "bpl-menu-icon"], ["svgIcon", "heroicons_outline:code-bracket", 1, "bpl-menu-icon"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:building-office-2", 1, "!h-4", "!w-4", "!text-[16px]"], [1, "max-w-[140px]", "truncate"]], template: function BusinessProjectListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, BusinessProjectListComponent_ng_container_0_Template, 67, 33, "ng-container", 2);
      }
    }, dependencies: [
      ClipboardModule,
      CommonModule,
      NgClass,
      RouterModule,
      RouterLink,
      MatButtonModule,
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
      UnifiedCreditChipComponent,
      VerifikDocsLinkComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  min-height: 100%;\n}\n.bpl-tablist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scroll-padding-inline: 1rem;\n  scrollbar-width: none;\n}\n.bpl-tablist[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.bpl-tab[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 0 0 auto;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  background: transparent;\n  border: 0;\n  cursor: pointer;\n  transition: color 150ms ease;\n}\n.bpl-tab[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.bpl-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(24, 24, 27);\n}\n.bpl-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: -2px;\n  border-radius: 0.375rem;\n}\n.bpl-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(9, 9, 11);\n  font-weight: 600;\n}\n.bpl-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  background-color: #09090b;\n  border-block-end: 2px solid currentColor;\n}\n.dark[_nghost-%COMP%]   .bpl-tab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .bpl-tab[_ngcontent-%COMP%] {\n  color: rgb(161, 161, 170);\n}\n.dark[_nghost-%COMP%]   .bpl-tab[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .bpl-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(250, 250, 250);\n}\n.dark[_nghost-%COMP%]   .bpl-tab[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .bpl-tab[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .bpl-tab[aria-selected=true][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .bpl-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(250, 250, 250);\n}\n.dark[_nghost-%COMP%]   .bpl-tab[aria-selected=true][_ngcontent-%COMP%]::after, .dark   [_nghost-%COMP%]   .bpl-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  background-color: #fafafa;\n}\n.bpl-view-btn[_ngcontent-%COMP%] {\n  color: rgb(113, 113, 122);\n  background-color: transparent;\n}\n.bpl-view-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(24, 24, 27);\n}\n.bpl-view-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 1px;\n}\n.bpl-view-btn[aria-pressed=true][_ngcontent-%COMP%] {\n  background-color: #09090b;\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .bpl-view-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .bpl-view-btn[_ngcontent-%COMP%] {\n  color: rgb(161, 161, 170);\n}\n.dark[_nghost-%COMP%]   .bpl-view-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .bpl-view-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(250, 250, 250);\n}\n.dark[_nghost-%COMP%]   .bpl-view-btn[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .bpl-view-btn[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .bpl-view-btn[aria-pressed=true][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .bpl-view-btn[aria-pressed=true][_ngcontent-%COMP%] {\n  background-color: #fafafa;\n  color: #09090b;\n}\n.bpl-table-wrap[_ngcontent-%COMP%] {\n  container-type: inline-size;\n}\n.bpl-table-wrap[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n}\n.bpl-table-wrap[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 1;\n}\n.bpl-table-wrap[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   th[_ngcontent-%COMP%], \n.bpl-table-wrap[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: 0;\n}\n.dark[_nghost-%COMP%]   .bpl-table-wrap[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .bpl-table-wrap[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #fafafa;\n}\n.bpl-slide-toggle[_ngcontent-%COMP%] {\n  transform: scale(0.85);\n  transform-origin: center;\n}\n.bpl-menu-icon[_ngcontent-%COMP%] {\n  width: 1.1rem !important;\n  height: 1.1rem !important;\n  font-size: 1.1rem !important;\n  margin-right: 0.6rem;\n  color: rgb(113, 113, 122);\n}\n/*# sourceMappingURL=business-project-list.component.css.map */'] });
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
      UnifiedCreditChipComponent,
      VerifikDocsLinkComponent
    ], template: `<ng-container *transloco="let t">
    <div class="flex min-h-full min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
        <!-- Full-bleed Monochrome Enterprise Header -->
        <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div class="mx-auto w-full max-w-[1440px] px-5 pt-5 md:px-8 md:pt-6">
                <!-- Breadcrumb -->
                <nav
                    aria-label="Breadcrumb"
                    class="flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400"
                >
                    <a
                        routerLink="/chat"
                        class="text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-zinc-50"
                    >
                        Verifik
                    </a>
                    <span class="mx-1.5 text-zinc-300 dark:text-zinc-700" aria-hidden="true">\u203A</span>
                    <span class="text-zinc-600 dark:text-zinc-400">{{ t('nav.smart_business') }}</span>
                    <span class="mx-1.5 text-zinc-300 dark:text-zinc-700" aria-hidden="true">\u203A</span>
                    <span class="font-semibold text-zinc-950 dark:text-zinc-50">{{ t('smartBusiness.list.title') }}</span>
                </nav>

                <!-- Title + Right Actions -->
                <div class="mt-4 flex flex-wrap items-start justify-between gap-4 pb-5">
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2.5">
                            <h1 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                                {{ t('smartBusiness.list.title') }}
                            </h1>
                            @if (!loading()) {
                                <span
                                    class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                    [attr.aria-label]="t('projectList.totalCount') + ': ' + statusCounts().total"
                                >
                                    {{ statusCounts().total }}
                                </span>
                            }
                        </div>
                        <p class="mt-1 max-w-2xl text-sm text-zinc-500 dark:text-zinc-400">
                            {{ t('smartBusiness.list.subtitle') }}
                        </p>
                    </div>

                    <div class="flex shrink-0 flex-wrap items-center gap-2.5">
                        <verifik-docs-link topic="docsHome" />
                        <button
                            *hasStaffPermission="'smartBusinessProjects.create'"
                            type="button"
                            (click)="createProject()"
                            class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-white dark:focus-visible:ring-offset-zinc-900"
                        >
                            <mat-icon
                                aria-hidden="true"
                                class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-950"
                                svgIcon="heroicons_outline:plus"
                            ></mat-icon>
                            <span>{{ t('smartBusiness.list.newProjectBtn') }}</span>
                        </button>
                    </div>
                </div>

                <!-- Status Underline Tab Bar -->
                <div
                    role="tablist"
                    [attr.aria-label]="t('projectList.colStatus')"
                    class="bpl-tablist -mx-1 border-t border-zinc-100 px-1 dark:border-zinc-800/80"
                >
                    <button
                        type="button"
                        role="tab"
                        class="bpl-tab"
                        [attr.aria-selected]="statusFilter() === 'all'"
                        (click)="statusFilter.set('all')"
                    >
                        <span>{{ t('projectList.filterAll') }}</span>
                        <span
                            class="inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors"
                            [ngClass]="
                                statusFilter() === 'all'
                                    ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                                    : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                            "
                        >
                            {{ statusCounts().total }}
                        </span>
                    </button>

                    <button
                        type="button"
                        role="tab"
                        class="bpl-tab"
                        [attr.aria-selected]="statusFilter() === 'active'"
                        (click)="statusFilter.set('active')"
                    >
                        <span>{{ t('projectList.filterActive') }}</span>
                        <span
                            class="inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors"
                            [ngClass]="
                                statusFilter() === 'active'
                                    ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                                    : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                            "
                        >
                            {{ statusCounts().active }}
                        </span>
                    </button>

                    <button
                        type="button"
                        role="tab"
                        class="bpl-tab"
                        [attr.aria-selected]="statusFilter() === 'draft'"
                        (click)="statusFilter.set('draft')"
                    >
                        <span>{{ t('projectList.filterDraft') }}</span>
                        <span
                            class="inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors"
                            [ngClass]="
                                statusFilter() === 'draft'
                                    ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                                    : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                            "
                        >
                            {{ statusCounts().draft }}
                        </span>
                    </button>
                </div>
            </div>
        </header>

        <!-- Main Workspace -->
        <main class="mx-auto w-full max-w-[1440px] flex-1 px-5 py-6 md:px-8">
            @if (!loading()) {
                <div class="mb-5">
                    <unified-credit-chip product="smartBusiness"></unified-credit-chip>
                </div>
            }

            <!-- Compact Filter Toolbar (Modern Web Guidance \`toolbar\`) -->
            <div
                role="toolbar"
                [attr.aria-label]="t('smartBusiness.list.title')"
                class="mb-5 flex flex-wrap items-center justify-between gap-3"
            >
                <div class="flex min-w-0 flex-1 flex-wrap items-center gap-2.5">
                    <!-- Search Input -->
                    <div class="relative min-w-[220px] flex-1 sm:max-w-sm">
                        <mat-icon
                            aria-hidden="true"
                            class="pointer-events-none absolute left-3 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400 dark:text-zinc-500"
                            svgIcon="heroicons_outline:magnifying-glass"
                        ></mat-icon>
                        <input
                            type="text"
                            [value]="searchQuery()"
                            (input)="searchQuery.set($any($event.target).value)"
                            [placeholder]="t('projectList.searchPlaceholder')"
                            [attr.aria-label]="t('projectList.searchPlaceholder')"
                            class="h-9 w-full rounded-xl border border-zinc-200/90 bg-white pl-9 pr-8 text-xs font-medium text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400 dark:focus:ring-zinc-100/10"
                        />
                        @if (searchQuery()) {
                            <button
                                type="button"
                                (click)="searchQuery.set('')"
                                [attr.aria-label]="t('projectList.clearFilters')"
                                [title]="t('projectList.clearFilters')"
                                class="absolute right-1.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 dark:focus-visible:ring-zinc-100"
                            >
                                <span aria-hidden="true" class="text-sm leading-none">&times;</span>
                            </button>
                        }
                    </div>

                    <!-- Team Filter -->
                    <app-team-filter-select
                        [value]="selectedTeam()"
                        (valueChange)="onTeamFilterChange($event)"
                        (teamsLoaded)="availableTeams.set($event)"
                    ></app-team-filter-select>

                    @if (hasActiveFilters()) {
                        <button
                            type="button"
                            (click)="clearFilters()"
                            class="inline-flex h-9 items-center gap-1 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                        >
                            <span>{{ t('projectList.clearFilters') }}</span>
                        </button>
                    }
                </div>

                <!-- Cards / Table Segmented Toggle -->
                <div
                    role="group"
                    [attr.aria-label]="t('projectList.viewCards') + ' / ' + t('projectList.viewTable')"
                    class="bpl-view-toggle inline-flex items-center rounded-xl border border-zinc-200/90 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
                >
                    <button
                        type="button"
                        class="bpl-view-btn inline-flex min-h-[30px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors"
                        [attr.aria-pressed]="viewMode() === 'cards'"
                        (click)="viewMode.set('cards')"
                    >
                        <mat-icon
                            aria-hidden="true"
                            class="!h-3.5 !w-3.5 !text-[14px]"
                            svgIcon="heroicons_outline:squares-2x2"
                        ></mat-icon>
                        <span>{{ t('projectList.viewCards') }}</span>
                    </button>
                    <button
                        type="button"
                        class="bpl-view-btn inline-flex min-h-[30px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors"
                        [attr.aria-pressed]="viewMode() === 'table'"
                        (click)="viewMode.set('table')"
                    >
                        <mat-icon
                            aria-hidden="true"
                            class="!h-3.5 !w-3.5 !text-[14px]"
                            svgIcon="heroicons_outline:table-cells"
                        ></mat-icon>
                        <span>{{ t('projectList.viewTable') }}</span>
                    </button>
                </div>
            </div>

            <!-- Content States -->
            @if (loading()) {
                <div class="flex items-center justify-center rounded-2xl border border-zinc-200/80 bg-white py-20 dark:border-zinc-800 dark:bg-zinc-900">
                    <mat-progress-spinner diameter="36" mode="indeterminate"></mat-progress-spinner>
                </div>
            } @else if (error()) {
                <div
                    role="alert"
                    class="flex items-center gap-3 rounded-2xl border border-rose-200/90 bg-rose-50 px-4 py-3.5 text-sm font-medium text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                >
                    <mat-icon aria-hidden="true" class="!h-5 !w-5 shrink-0 !text-[20px]" svgIcon="heroicons_outline:exclamation-circle"></mat-icon>
                    <span>{{ error()! | transloco }}</span>
                </div>
            } @else if (projects().length === 0) {
                <!-- Empty Workspace State -->
                <div class="mx-auto max-w-lg rounded-2xl border border-zinc-200/80 bg-white px-6 py-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
                    <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                        <mat-icon aria-hidden="true" class="!h-6 !w-6 !text-[24px]" svgIcon="heroicons_outline:building-office-2"></mat-icon>
                    </div>
                    <h2 class="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {{ t('smartBusiness.list.emptyTitle') }}
                    </h2>
                    <p class="mx-auto mt-2 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
                        {{ t('smartBusiness.list.emptySubtitle') }}
                    </p>
                    <div class="mt-6">
                        <button
                            *hasStaffPermission="'smartBusinessProjects.create'"
                            type="button"
                            (click)="createProject()"
                            class="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-white dark:focus-visible:ring-offset-zinc-900"
                        >
                            <mat-icon
                                aria-hidden="true"
                                class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-950"
                                svgIcon="heroicons_outline:plus"
                            ></mat-icon>
                            <span>{{ t('smartBusiness.list.createFirstBtn') }}</span>
                        </button>
                    </div>
                </div>
            } @else if (filteredProjects().length === 0) {
                <!-- No Filter Matches State -->
                <div class="mx-auto max-w-lg rounded-2xl border border-zinc-200/80 bg-white px-6 py-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
                    <div class="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
                        <mat-icon aria-hidden="true" class="!h-5 !w-5 !text-[20px]" svgIcon="heroicons_outline:magnifying-glass"></mat-icon>
                    </div>
                    <h2 class="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {{ t('projectList.noMatchesTitle') }}
                    </h2>
                    <p class="mx-auto mt-1.5 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
                        {{ t('projectList.noMatchesSubtitle') }}
                    </p>
                    <div class="mt-5">
                        <button
                            type="button"
                            (click)="clearFilters()"
                            class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700 dark:focus-visible:ring-zinc-100"
                        >
                            <span>{{ t('projectList.clearFilters') }}</span>
                        </button>
                    </div>
                </div>
            } @else if (viewMode() === 'cards') {
                <!-- Monochrome Cards Grid -->
                <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    @for (project of filteredProjects(); track project._id) {
                        <article
                            (click)="openProjectOrResume(project, $event)"
                            class="group flex cursor-pointer flex-col rounded-2xl border border-zinc-200/80 bg-white p-5 transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
                        >
                            <!-- Card Header -->
                            <header class="flex items-start justify-between gap-3">
                                <div class="flex min-w-0 items-center gap-3">
                                    @if (project.branding?.logo) {
                                        <img
                                            [src]="project.branding!.logo"
                                            alt=""
                                            class="h-11 w-11 shrink-0 rounded-xl border border-zinc-200/80 bg-zinc-50 object-contain p-1 dark:border-zinc-700/80 dark:bg-zinc-800"
                                        />
                                    } @else {
                                        <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-600 dark:border-zinc-700/80 dark:bg-zinc-800 dark:text-zinc-300">
                                            <mat-icon
                                                aria-hidden="true"
                                                class="!h-5 !w-5 !text-[20px]"
                                                svgIcon="heroicons_outline:building-office-2"
                                            ></mat-icon>
                                        </div>
                                    }
                                    <div class="min-w-0">
                                        <h2 class="truncate text-[15px] font-semibold leading-snug tracking-tight text-zinc-950 dark:text-zinc-50">
                                            <button
                                                type="button"
                                                (click)="openProjectOrResume(project, $event)"
                                                class="max-w-full truncate text-left underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100"
                                            >
                                                {{ project.name || project._id }}
                                            </button>
                                        </h2>
                                        <p
                                            class="mt-0.5 truncate font-mono text-[11px] text-zinc-400 dark:text-zinc-500"
                                            [attr.title]="project._id"
                                        >
                                            {{ shortId(project._id) }}
                                        </p>
                                    </div>
                                </div>

                                <!-- Status + Toggle + Overflow Menu -->
                                <div class="flex shrink-0 items-center gap-1.5" (click)="$event.stopPropagation()">
                                    <span
                                        class="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold"
                                        [ngClass]="
                                            project.status === 'active'
                                                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/25'
                                                : 'bg-zinc-100 text-zinc-600 ring-1 ring-inset ring-zinc-300/70 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-700'
                                        "
                                    >
                                        <span
                                            class="h-1.5 w-1.5 rounded-full"
                                            [ngClass]="
                                                project.status === 'active'
                                                    ? 'bg-emerald-500 dark:bg-emerald-400'
                                                    : 'bg-zinc-400 dark:bg-zinc-500'
                                            "
                                            aria-hidden="true"
                                        ></span>
                                        <span>
                                            {{
                                                project.status === 'active'
                                                    ? t('smartBusiness.common.active')
                                                    : t('smartBusiness.common.draft')
                                            }}
                                        </span>
                                    </span>

                                    <mat-slide-toggle
                                        class="bpl-slide-toggle"
                                        color="primary"
                                        [checked]="project.status === 'active'"
                                        [attr.aria-label]="(project.name || project._id) + ' ' + t('projectList.colStatus')"
                                        (click)="$event.stopPropagation()"
                                        (change)="onStatusToggle($event, project)"
                                    ></mat-slide-toggle>

                                    <button
                                        type="button"
                                        [matMenuTriggerFor]="cardProjectMenu"
                                        (click)="$event.stopPropagation()"
                                        [attr.aria-label]="t('smartBusiness.list.moreActions')"
                                        [title]="t('smartBusiness.list.moreActions')"
                                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-zinc-500 transition-colors hover:border-zinc-200 hover:bg-zinc-50 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-100"
                                    >
                                        <mat-icon
                                            aria-hidden="true"
                                            class="!h-4 !w-4 !text-[16px]"
                                            svgIcon="heroicons_outline:ellipsis-vertical"
                                        ></mat-icon>
                                    </button>

                                    <mat-menu #cardProjectMenu="matMenu">
                                        <button mat-menu-item type="button" (click)="openLiveVerification(project, $event)">
                                            <mat-icon class="bpl-menu-icon" svgIcon="heroicons_outline:arrow-top-right-on-square"></mat-icon>
                                            <span>{{ t('smartBusiness.list.openLiveVerification') }}</span>
                                        </button>
                                        <button mat-menu-item type="button" (click)="copyLiveUrl(project, $event)">
                                            <mat-icon class="bpl-menu-icon" svgIcon="heroicons_outline:link"></mat-icon>
                                            <span>{{ t('smartBusiness.detail.copyLink') }}</span>
                                        </button>
                                        <button mat-menu-item type="button" (click)="openProject(project, $event)">
                                            <mat-icon class="bpl-menu-icon" svgIcon="heroicons_outline:pencil-square"></mat-icon>
                                            <span>{{ t('smartBusiness.list.edit') }}</span>
                                        </button>
                                        <button mat-menu-item type="button" (click)="openRecords(project, $event)">
                                            <mat-icon class="bpl-menu-icon" svgIcon="heroicons_outline:folder-open"></mat-icon>
                                            <span>{{ t('smartBusiness.common.viewRecords') }}</span>
                                        </button>
                                    </mat-menu>
                                </div>
                            </header>

                            <!-- Metadata Badges Row -->
                            <div class="mt-3.5 flex flex-wrap items-center gap-1.5">
                                <span
                                    class="inline-flex items-center gap-1 rounded-md border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-300"
                                    [attr.title]="getStyleName(project) || 'KYB'"
                                >
                                    <span class="font-semibold text-zinc-900 dark:text-zinc-100">KYB</span>
                                    <span class="text-zinc-400 dark:text-zinc-500" aria-hidden="true">&middot;</span>
                                    <span class="truncate max-w-[190px]">{{ getStyleName(project) }}</span>
                                </span>

                                @if (teamBadge(project); as tb) {
                                    <span class="inline-flex items-center gap-1.5 rounded-md border border-zinc-200/90 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-300">
                                        <span
                                            class="h-1.5 w-1.5 rounded-full"
                                            [style.backgroundColor]="tb.color || '#71717a'"
                                            aria-hidden="true"
                                        ></span>
                                        <span class="truncate max-w-[140px]">{{ tb.name }}</span>
                                    </span>
                                }
                            </div>

                            <!-- Compact Quick-Setup Pills -->
                            <div class="mb-4 mt-4 border-t border-zinc-100 pt-3.5 dark:border-zinc-800/80" (click)="$event.stopPropagation()">
                                <p class="mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                                    {{ t('projectList.quickJump') }}
                                </p>
                                <div class="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        (click)="openSetup(project, 1, $event)"
                                        class="inline-flex items-center gap-1 rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                    >
                                        <mat-icon aria-hidden="true" class="!h-3.5 !w-3.5 !text-[14px] text-zinc-400 dark:text-zinc-500" svgIcon="heroicons_outline:building-office"></mat-icon>
                                        <span>{{ t('smartBusiness.list.companyIntake') }}</span>
                                    </button>
                                    <button
                                        type="button"
                                        (click)="openSetup(project, 2, $event)"
                                        class="inline-flex items-center gap-1 rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                    >
                                        <mat-icon aria-hidden="true" class="!h-3.5 !w-3.5 !text-[14px] text-zinc-400 dark:text-zinc-500" svgIcon="heroicons_outline:document-duplicate"></mat-icon>
                                        <span>{{ t('smartBusiness.list.corporateDocs') }}</span>
                                    </button>
                                    <button
                                        type="button"
                                        (click)="openSetup(project, 3, $event)"
                                        class="inline-flex items-center gap-1 rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                    >
                                        <mat-icon aria-hidden="true" class="!h-3.5 !w-3.5 !text-[14px] text-zinc-400 dark:text-zinc-500" svgIcon="heroicons_outline:user-group"></mat-icon>
                                        <span>{{ t('smartBusiness.list.representativesPolicy') }}</span>
                                    </button>
                                    <button
                                        type="button"
                                        (click)="openSection(project, 'api', $event)"
                                        class="inline-flex items-center gap-1 rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                    >
                                        <mat-icon aria-hidden="true" class="!h-3.5 !w-3.5 !text-[14px] text-zinc-400 dark:text-zinc-500" svgIcon="heroicons_outline:code-bracket"></mat-icon>
                                        <span>{{ t('smartBusiness.list.integrations') }}</span>
                                    </button>
                                </div>
                            </div>

                            <!-- Card Footer -->
                            <footer
                                class="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3.5 dark:border-zinc-800/80"
                                (click)="$event.stopPropagation()"
                            >
                                <span class="text-[11px] text-zinc-400 dark:text-zinc-500">
                                    @if (project.updatedAt) {
                                        {{ t('smartBusiness.common.updated') }} {{ formatUpdated(project.updatedAt) }}
                                    }
                                </span>

                                <div class="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        (click)="openLiveVerification(project, $event)"
                                        [title]="t('smartBusiness.list.openLiveVerification')"
                                        class="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                    >
                                        <mat-icon
                                            aria-hidden="true"
                                            class="!h-3.5 !w-3.5 !text-[14px]"
                                            svgIcon="heroicons_outline:arrow-top-right-on-square"
                                        ></mat-icon>
                                        <span>{{ t('projectList.openLive') }}</span>
                                    </button>

                                    <button
                                        type="button"
                                        (click)="openRecords(project, $event)"
                                        class="inline-flex min-h-[32px] items-center rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                    >
                                        {{ t('smartBusiness.list.dossiersBtn') }}
                                    </button>

                                    <button
                                        type="button"
                                        (click)="openProject(project, $event)"
                                        class="inline-flex min-h-[32px] items-center rounded-lg bg-zinc-950 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-1 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-white"
                                    >
                                        {{ t('smartBusiness.list.details') }}
                                    </button>
                                </div>
                            </footer>
                        </article>
                    }
                </div>
            } @else {
                <!-- Monochrome Enterprise Table View (Modern Web Guidance \`responsive-table\`) -->
                <div
                    tabindex="0"
                    role="region"
                    [attr.aria-label]="t('smartBusiness.list.title')"
                    class="bpl-table-wrap overflow-x-auto rounded-2xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                >
                    <table class="w-full min-w-[780px] border-separate border-spacing-0 text-left">
                        <thead>
                            <tr class="border-b border-zinc-200/80 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-900/95">
                                <th
                                    scope="col"
                                    class="border-b border-zinc-200/80 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
                                >
                                    {{ t('projectList.colProject') }}
                                </th>
                                <th
                                    scope="col"
                                    class="border-b border-zinc-200/80 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
                                >
                                    {{ t('projectList.colStatus') }}
                                </th>
                                <th
                                    scope="col"
                                    class="border-b border-zinc-200/80 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
                                >
                                    {{ t('projectList.colType') }}
                                </th>
                                <th
                                    scope="col"
                                    class="border-b border-zinc-200/80 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
                                >
                                    {{ t('projectList.colTeam') }}
                                </th>
                                <th
                                    scope="col"
                                    class="border-b border-zinc-200/80 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
                                >
                                    {{ t('projectList.colUpdated') }}
                                </th>
                                <th
                                    scope="col"
                                    class="border-b border-zinc-200/80 px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
                                >
                                    {{ t('projectList.colActions') }}
                                </th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                            @for (project of filteredProjects(); track project._id) {
                                <tr
                                    (click)="openProjectOrResume(project, $event)"
                                    class="cursor-pointer transition-colors hover:bg-zinc-50/90 dark:hover:bg-zinc-800/40"
                                >
                                    <!-- Project -->
                                    <th scope="row" class="border-b border-zinc-100 px-4 py-3.5 font-normal dark:border-zinc-800/80">
                                        <div class="flex items-center gap-3">
                                            @if (project.branding?.logo) {
                                                <img
                                                    [src]="project.branding!.logo"
                                                    alt=""
                                                    class="h-9 w-9 shrink-0 rounded-lg border border-zinc-200/80 bg-zinc-50 object-contain p-0.5 dark:border-zinc-700/80 dark:bg-zinc-800"
                                                />
                                            } @else {
                                                <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-600 dark:border-zinc-700/80 dark:bg-zinc-800 dark:text-zinc-300">
                                                    <mat-icon
                                                        aria-hidden="true"
                                                        class="!h-4 !w-4 !text-[16px]"
                                                        svgIcon="heroicons_outline:building-office-2"
                                                    ></mat-icon>
                                                </div>
                                            }
                                            <div class="min-w-0">
                                                <button
                                                    type="button"
                                                    (click)="openProjectOrResume(project, $event)"
                                                    class="block max-w-[240px] truncate text-left text-sm font-semibold text-zinc-950 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                                >
                                                    {{ project.name || project._id }}
                                                </button>
                                                <div
                                                    class="truncate font-mono text-[11px] text-zinc-400 dark:text-zinc-500"
                                                    [attr.title]="project._id"
                                                >
                                                    {{ shortId(project._id) }}
                                                </div>
                                            </div>
                                        </div>
                                    </th>

                                    <!-- Status -->
                                    <td
                                        class="border-b border-zinc-100 px-4 py-3.5 align-middle whitespace-nowrap dark:border-zinc-800/80"
                                        (click)="$event.stopPropagation()"
                                    >
                                        <div class="inline-flex items-center gap-2">
                                            <span
                                                class="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold"
                                                [ngClass]="
                                                    project.status === 'active'
                                                        ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/25'
                                                        : 'bg-zinc-100 text-zinc-600 ring-1 ring-inset ring-zinc-300/70 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-700'
                                                "
                                            >
                                                <span
                                                    class="h-1.5 w-1.5 rounded-full"
                                                    [ngClass]="
                                                        project.status === 'active'
                                                            ? 'bg-emerald-500 dark:bg-emerald-400'
                                                            : 'bg-zinc-400 dark:bg-zinc-500'
                                                    "
                                                    aria-hidden="true"
                                                ></span>
                                                <span>
                                                    {{
                                                        project.status === 'active'
                                                            ? t('smartBusiness.common.active')
                                                            : t('smartBusiness.common.draft')
                                                    }}
                                                </span>
                                            </span>
                                            <mat-slide-toggle
                                                class="bpl-slide-toggle"
                                                color="primary"
                                                [checked]="project.status === 'active'"
                                                [attr.aria-label]="(project.name || project._id) + ' ' + t('projectList.colStatus')"
                                                (click)="$event.stopPropagation()"
                                                (change)="onStatusToggle($event, project)"
                                            ></mat-slide-toggle>
                                        </div>
                                    </td>

                                    <!-- Configuration -->
                                    <td class="border-b border-zinc-100 px-4 py-3.5 align-middle whitespace-nowrap dark:border-zinc-800/80">
                                        <span
                                            class="inline-flex items-center gap-1 rounded-md border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-300"
                                            [attr.title]="getStyleName(project) || 'KYB'"
                                        >
                                            <span class="font-semibold text-zinc-900 dark:text-zinc-100">KYB</span>
                                            <span class="text-zinc-400 dark:text-zinc-500" aria-hidden="true">&middot;</span>
                                            <span class="max-w-[180px] truncate">{{ getStyleName(project) }}</span>
                                        </span>
                                    </td>

                                    <!-- Team -->
                                    <td class="border-b border-zinc-100 px-4 py-3.5 align-middle whitespace-nowrap dark:border-zinc-800/80">
                                        @if (teamBadge(project); as tb) {
                                            <span class="inline-flex items-center gap-1.5 rounded-md border border-zinc-200/90 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-300">
                                                <span
                                                    class="h-1.5 w-1.5 rounded-full"
                                                    [style.backgroundColor]="tb.color || '#71717a'"
                                                    aria-hidden="true"
                                                ></span>
                                                <span class="max-w-[140px] truncate">{{ tb.name }}</span>
                                            </span>
                                        } @else {
                                            <span class="text-xs text-zinc-400 dark:text-zinc-600">&mdash;</span>
                                        }
                                    </td>

                                    <!-- Updated -->
                                    <td class="border-b border-zinc-100 px-4 py-3.5 align-middle whitespace-nowrap text-xs text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
                                        {{ formatUpdated(project.updatedAt) || '\u2014' }}
                                    </td>

                                    <!-- Actions -->
                                    <td
                                        class="border-b border-zinc-100 px-4 py-3.5 text-right align-middle whitespace-nowrap dark:border-zinc-800/80"
                                        (click)="$event.stopPropagation()"
                                    >
                                        <div class="inline-flex items-center justify-end gap-1.5">
                                            <button
                                                type="button"
                                                (click)="openLiveVerification(project, $event)"
                                                [title]="t('smartBusiness.list.openLiveVerification')"
                                                class="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                            >
                                                <mat-icon
                                                    aria-hidden="true"
                                                    class="!h-3.5 !w-3.5 !text-[14px]"
                                                    svgIcon="heroicons_outline:arrow-top-right-on-square"
                                                ></mat-icon>
                                                <span>{{ t('projectList.openLive') }}</span>
                                            </button>

                                            <button
                                                type="button"
                                                (click)="openRecords(project, $event)"
                                                class="inline-flex min-h-[30px] items-center rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                            >
                                                {{ t('smartBusiness.list.dossiersBtn') }}
                                            </button>

                                            <button
                                                type="button"
                                                (click)="openProject(project, $event)"
                                                class="inline-flex min-h-[30px] items-center rounded-lg bg-zinc-950 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-1 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-white"
                                            >
                                                {{ t('smartBusiness.list.details') }}
                                            </button>

                                            <button
                                                type="button"
                                                [matMenuTriggerFor]="tableProjectMenu"
                                                (click)="$event.stopPropagation()"
                                                [attr.aria-label]="t('smartBusiness.list.moreActions')"
                                                [title]="t('smartBusiness.list.moreActions')"
                                                class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-zinc-500 transition-colors hover:border-zinc-200 hover:bg-zinc-50 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-100"
                                            >
                                                <mat-icon
                                                    aria-hidden="true"
                                                    class="!h-4 !w-4 !text-[16px]"
                                                    svgIcon="heroicons_outline:ellipsis-vertical"
                                                ></mat-icon>
                                            </button>

                                            <mat-menu #tableProjectMenu="matMenu">
                                                <button mat-menu-item type="button" (click)="openLiveVerification(project, $event)">
                                                    <mat-icon class="bpl-menu-icon" svgIcon="heroicons_outline:arrow-top-right-on-square"></mat-icon>
                                                    <span>{{ t('smartBusiness.list.openLiveVerification') }}</span>
                                                </button>
                                                <button mat-menu-item type="button" (click)="copyLiveUrl(project, $event)">
                                                    <mat-icon class="bpl-menu-icon" svgIcon="heroicons_outline:link"></mat-icon>
                                                    <span>{{ t('smartBusiness.detail.copyLink') }}</span>
                                                </button>
                                                <button mat-menu-item type="button" (click)="openSetup(project, 1, $event)">
                                                    <mat-icon class="bpl-menu-icon" svgIcon="heroicons_outline:building-office"></mat-icon>
                                                    <span>{{ t('smartBusiness.list.companyIntake') }}</span>
                                                </button>
                                                <button mat-menu-item type="button" (click)="openSetup(project, 2, $event)">
                                                    <mat-icon class="bpl-menu-icon" svgIcon="heroicons_outline:document-duplicate"></mat-icon>
                                                    <span>{{ t('smartBusiness.list.corporateDocs') }}</span>
                                                </button>
                                                <button mat-menu-item type="button" (click)="openSetup(project, 3, $event)">
                                                    <mat-icon class="bpl-menu-icon" svgIcon="heroicons_outline:user-group"></mat-icon>
                                                    <span>{{ t('smartBusiness.list.representativesPolicy') }}</span>
                                                </button>
                                                <button mat-menu-item type="button" (click)="openSection(project, 'api', $event)">
                                                    <mat-icon class="bpl-menu-icon" svgIcon="heroicons_outline:code-bracket"></mat-icon>
                                                    <span>{{ t('smartBusiness.list.integrations') }}</span>
                                                </button>
                                            </mat-menu>
                                        </div>
                                    </td>
                                </tr>
                            }
                        </tbody>
                    </table>
                </div>
            }
        </main>
    </div>
</ng-container>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-business/projects/project-list/business-project-list.component.scss */\n:host {\n  display: block;\n  width: 100%;\n  min-height: 100%;\n}\n.bpl-tablist {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scroll-padding-inline: 1rem;\n  scrollbar-width: none;\n}\n.bpl-tablist::-webkit-scrollbar {\n  display: none;\n}\n.bpl-tab {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 0 0 auto;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  background: transparent;\n  border: 0;\n  cursor: pointer;\n  transition: color 150ms ease;\n}\n.bpl-tab::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.bpl-tab:hover {\n  color: rgb(24, 24, 27);\n}\n.bpl-tab:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: -2px;\n  border-radius: 0.375rem;\n}\n.bpl-tab[aria-selected=true] {\n  color: rgb(9, 9, 11);\n  font-weight: 600;\n}\n.bpl-tab[aria-selected=true]::after {\n  background-color: #09090b;\n  border-block-end: 2px solid currentColor;\n}\n:host-context(.dark) .bpl-tab {\n  color: rgb(161, 161, 170);\n}\n:host-context(.dark) .bpl-tab:hover {\n  color: rgb(250, 250, 250);\n}\n:host-context(.dark) .bpl-tab:focus-visible {\n  outline-color: #fafafa;\n}\n:host-context(.dark) .bpl-tab[aria-selected=true] {\n  color: rgb(250, 250, 250);\n}\n:host-context(.dark) .bpl-tab[aria-selected=true]::after {\n  background-color: #fafafa;\n}\n.bpl-view-btn {\n  color: rgb(113, 113, 122);\n  background-color: transparent;\n}\n.bpl-view-btn:hover {\n  color: rgb(24, 24, 27);\n}\n.bpl-view-btn:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 1px;\n}\n.bpl-view-btn[aria-pressed=true] {\n  background-color: #09090b;\n  color: #ffffff;\n}\n:host-context(.dark) .bpl-view-btn {\n  color: rgb(161, 161, 170);\n}\n:host-context(.dark) .bpl-view-btn:hover {\n  color: rgb(250, 250, 250);\n}\n:host-context(.dark) .bpl-view-btn:focus-visible {\n  outline-color: #fafafa;\n}\n:host-context(.dark) .bpl-view-btn[aria-pressed=true] {\n  background-color: #fafafa;\n  color: #09090b;\n}\n.bpl-table-wrap {\n  container-type: inline-size;\n}\n.bpl-table-wrap:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n}\n.bpl-table-wrap thead {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 1;\n}\n.bpl-table-wrap tbody tr:last-child th,\n.bpl-table-wrap tbody tr:last-child td {\n  border-bottom: 0;\n}\n:host-context(.dark) .bpl-table-wrap:focus-visible {\n  outline-color: #fafafa;\n}\n.bpl-slide-toggle {\n  transform: scale(0.85);\n  transform-origin: center;\n}\n.bpl-menu-icon {\n  width: 1.1rem !important;\n  height: 1.1rem !important;\n  font-size: 1.1rem !important;\n  margin-right: 0.6rem;\n  color: rgb(113, 113, 122);\n}\n/*# sourceMappingURL=business-project-list.component.css.map */\n'] }]
  }], () => [{ type: Router }, { type: SmartBusinessService }, { type: TranslocoService }, { type: Clipboard }, { type: MatSnackBar }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BusinessProjectListComponent, { className: "BusinessProjectListComponent", filePath: "src/app/modules/smart-business/projects/project-list/business-project-list.component.ts", lineNumber: 54 });
})();
export {
  BusinessProjectListComponent
};
//# sourceMappingURL=chunk-32BZ7QH5.js.map
