import {
  isIncompleteSmartAccessWizard,
  resumeStepIndex
} from "./chunk-H3FBMRRA.js";
import {
  SmartAccessProjectsService,
  smartAccessLoginFlow
} from "./chunk-R6ED63XQ.js";
import {
  UnifiedCreditChipComponent
} from "./chunk-IP5C3RUT.js";
import {
  hasActiveUnmigratedLegacyPlan
} from "./chunk-SXOKGPQ7.js";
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
import "./chunk-HBAA5N5A.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoPipe
} from "./chunk-6OLU52GS.js";
import "./chunk-PGNMFAPX.js";
import "./chunk-26JZGUXI.js";
import "./chunk-P3KVGDMC.js";
import {
  StaffPermissionService
} from "./chunk-PIXJR42P.js";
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
  MatButtonModule,
  MatIconButton
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  CommonModule,
  Component,
  NgClass,
  catchError,
  computed,
  forkJoin,
  inject,
  of,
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
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-H6CGBOPK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/project-list/access-project-list.component.ts
var _forTrack0 = ($index, $item) => $item._id;
function AccessProjectListComponent_ng_container_0_Conditional_18_Template(rf, ctx) {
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
function AccessProjectListComponent_ng_container_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.createProject());
    });
    \u0275\u0275element(1, "mat-icon", 39);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.createProject"));
  }
}
function AccessProjectListComponent_ng_container_0_For_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "button", 40);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_For_26_Template_button_click_1_listener() {
      const tab_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setStatusFilter(tab_r6));
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 41);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r6 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    const count_r7 = ctx_r2.tabCount(tab_r6);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-selected", ctx_r2.statusFilter() === tab_r6);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2(ctx_r2.tabLabelKey(tab_r6)));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.statusFilter() === tab_r6 ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", count_r7, " ");
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "unified-credit-chip", 22);
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearSearch());
    });
    \u0275\u0275elementStart(1, "mat-icon", 43);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("title", t_r2("projectList.clearFilters"));
    \u0275\u0275attribute("aria-label", t_r2("projectList.clearFilters"));
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275element(1, "mat-progress-spinner", 44);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "mat-icon", 45);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx_r2.error()));
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_50_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 49);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartAccessProjects.emptyStaffTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartAccessProjects.emptyStaffSubtitle"), " ");
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_50_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h2", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 49);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 50);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_50_Conditional_4_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.createProject());
    });
    \u0275\u0275element(5, "mat-icon", 39);
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartAccessProjects.emptyHeroTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartAccessProjects.emptyHeroSubtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.createProject"));
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34)(1, "div", 46);
    \u0275\u0275element(2, "mat-icon", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AccessProjectListComponent_ng_container_0_Conditional_50_Conditional_3_Template, 4, 2)(4, AccessProjectListComponent_ng_container_0_Conditional_50_Conditional_4_Template, 8, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.canCreateProject() ? "border-zinc-900 bg-zinc-950 text-white dark:border-zinc-200 dark:bg-white dark:text-zinc-950" : "border-zinc-200 bg-zinc-100 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.canCreateProject() ? 3 : 4);
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 51)(2, "mat-icon", 52);
    \u0275\u0275text(3, "search_off");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h2", 53);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 54);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 55);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_51_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.noMatchesTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.noMatchesSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.clearFilters"), " ");
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 59);
  }
  if (rf & 2) {
    const project_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r12.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275element(1, "mat-icon", 89);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_32_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 92);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_32_Conditional_1_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "span", 93);
    \u0275\u0275element(2, "span", 94);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-slide-toggle", 95);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_32_Conditional_1_Template_mat_slide_toggle_click_4_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_32_Conditional_1_Template_mat_slide_toggle_change_4_listener($event) {
      \u0275\u0275restoreView(_r13);
      const project_r12 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onFlowStatusToggle($event, project_r12));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const flow_r14 = \u0275\u0275readContextLet(0);
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", !ctx_r2.isDraftFlow(flow_r14) ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300" : "border-zinc-200 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", !ctx_r2.isDraftFlow(flow_r14) ? "bg-emerald-500 dark:bg-emerald-400" : "bg-zinc-400 dark:bg-zinc-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isDraftFlow(flow_r14) ? t_r2("smartAccessProjects.list.draft") : t_r2("smartAccessProjects.list.active"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r2.flowToggleChecked(flow_r14))("disabled", !ctx_r2.canUpdateProject());
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_32_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 91);
    \u0275\u0275element(1, "span", 96);
    \u0275\u0275elementStart(2, "span", 97);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tb_r15 = ctx;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", tb_r15.color || "#52525b");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tb_r15.name);
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275template(1, AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_32_Conditional_1_Template, 5, 5, "div", 90)(2, AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_32_Conditional_2_Template, 4, 3, "span", 91);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_18_0;
    const project_r12 = \u0275\u0275nextContext().$implicit;
    const flow_r14 = \u0275\u0275readContextLet(0);
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(flow_r14 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_18_0 = ctx_r2.teamBadge(project_r12)) ? 2 : -1, tmp_18_0);
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_For_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r16 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("title", (m_r16.staff == null ? null : m_r16.staff.name) || "")("aria-label", (m_r16.staff == null ? null : m_r16.staff.name) || "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatAcronym(m_r16.staff == null ? null : m_r16.staff.name), " ");
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1);
    \u0275\u0275elementStart(2, "article", 57);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_article_click_2_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProjectOrResume(project_r12, $event));
    });
    \u0275\u0275elementStart(3, "header", 58);
    \u0275\u0275template(4, AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_4_Template, 1, 1, "img", 59)(5, AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_5_Template, 2, 0, "div", 60);
    \u0275\u0275elementStart(6, "div", 61)(7, "h2", 62);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 63);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 64);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_11_listener($event) {
      \u0275\u0275restoreView(_r11);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(12, "mat-icon", 65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-menu", null, 0)(15, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_15_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveSignIn(project_r12, $event));
    });
    \u0275\u0275element(16, "mat-icon", 67);
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_19_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.copyLiveSignInUrl(project_r12, $event));
    });
    \u0275\u0275element(20, "mat-icon", 68);
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_23_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProject(project_r12, $event));
    });
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_26_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openRecords(project_r12, $event));
    });
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_29_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openStaff(project_r12, $event));
    });
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(32, AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Conditional_32_Template, 3, 2, "div", 69);
    \u0275\u0275elementStart(33, "div", 70);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_div_click_33_listener($event) {
      \u0275\u0275restoreView(_r11);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(34, "span", 71);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 72)(37, "button", 73);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_37_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.gotoSetup(project_r12, 1, $event));
    });
    \u0275\u0275element(38, "mat-icon", 74);
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "button", 73);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_41_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.gotoSetup(project_r12, 2, $event));
    });
    \u0275\u0275element(42, "mat-icon", 75);
    \u0275\u0275elementStart(43, "span");
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "button", 73);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_45_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.gotoSetup(project_r12, 3, $event));
    });
    \u0275\u0275element(46, "mat-icon", 76);
    \u0275\u0275elementStart(47, "span");
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(49, "div", 77);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_div_click_49_listener($event) {
      \u0275\u0275restoreView(_r11);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(50, "div", 78)(51, "div", 79);
    \u0275\u0275repeaterCreate(52, AccessProjectListComponent_ng_container_0_Conditional_52_For_2_For_53_Template, 2, 3, "div", 80, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "button", 81);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_54_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openStaff(project_r12, $event));
    });
    \u0275\u0275text(55, " + ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "span", 82);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "footer", 83);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_footer_click_58_listener($event) {
      \u0275\u0275restoreView(_r11);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(59, "button", 84);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_59_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveSignIn(project_r12, $event));
    });
    \u0275\u0275element(60, "mat-icon", 85);
    \u0275\u0275elementStart(61, "span");
    \u0275\u0275text(62);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 86)(64, "button", 87);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_64_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openRecords(project_r12, $event));
    });
    \u0275\u0275text(65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "button", 88);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template_button_click_66_listener($event) {
      const project_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProject(project_r12, $event));
    });
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const project_r12 = ctx.$implicit;
    const cardMenu_r17 = \u0275\u0275reference(14);
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    const flow_r18 = \u0275\u0275storeLet(ctx_r2.currentFlow(project_r12));
    const members_r19 = ctx_r2.membersForCard(project_r12);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((project_r12.branding == null ? null : project_r12.branding.logo) ? 4 : 5);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", project_r12.name || project_r12._id, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("title", project_r12._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.shortId(project_r12._id), " ");
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", cardMenu_r17);
    \u0275\u0275attribute("aria-label", t_r2("smartAccessProjects.list.moreActions"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.menuLiveSignIn"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.copySignInLink"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.menuEdit"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.menuRecords"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.menuStaff"));
    \u0275\u0275advance();
    \u0275\u0275conditional(flow_r18 || ctx_r2.teamBadge(project_r12) ? 32 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.quickJump"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.loginMethods"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.whitelistConnect"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.brandUi"));
    \u0275\u0275advance(4);
    \u0275\u0275repeater(members_r19.slice(0, 5));
    \u0275\u0275advance(2);
    \u0275\u0275property("title", t_r2("smartAccessProjects.list.addMember"));
    \u0275\u0275attribute("aria-label", t_r2("smartAccessProjects.list.addMember"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", t_r2("smartAccessProjects.updated"), " ", ctx_r2.formatUpdated(project_r12.updatedAt), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("title", t_r2("smartAccessProjects.list.openLiveSignIn"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("projectList.openLive"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartAccessProjects.list.seeLogs"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartAccessProjects.list.edit"), " ");
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275repeaterCreate(1, AccessProjectListComponent_ng_container_0_Conditional_52_For_2_Template, 68, 25, "article", 56, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.filteredProjects());
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 106);
  }
  if (rf & 2) {
    const project_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r21.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 107);
    \u0275\u0275element(1, "mat-icon", 128);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 111)(1, "span", 129);
    \u0275\u0275element(2, "span", 94);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-slide-toggle", 95);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_13_Template_mat_slide_toggle_click_4_listener($event) {
      \u0275\u0275restoreView(_r22);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_13_Template_mat_slide_toggle_change_4_listener($event) {
      \u0275\u0275restoreView(_r22);
      const project_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onFlowStatusToggle($event, project_r21));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const flow_r23 = \u0275\u0275readContextLet(0);
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", !ctx_r2.isDraftFlow(flow_r23) ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300" : "border-zinc-200 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", !ctx_r2.isDraftFlow(flow_r23) ? "bg-emerald-500 dark:bg-emerald-400" : "bg-zinc-400 dark:bg-zinc-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isDraftFlow(flow_r23) ? t_r2("smartAccessProjects.list.draft") : t_r2("smartAccessProjects.list.active"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r2.flowToggleChecked(flow_r23))("disabled", !ctx_r2.canUpdateProject());
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 112);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 113);
    \u0275\u0275element(1, "span", 96);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tb_r24 = ctx;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", tb_r24.color || "#52525b");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tb_r24.name);
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 114);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r25 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("title", (m_r25.staff == null ? null : m_r25.staff.name) || "")("aria-label", (m_r25.staff == null ? null : m_r25.staff.name) || "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatAcronym(m_r25.staff == null ? null : m_r25.staff.name), " ");
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1);
    \u0275\u0275elementStart(2, "tr", 103);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_tr_click_2_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProjectOrResume(project_r21, $event));
    });
    \u0275\u0275elementStart(3, "th", 104)(4, "div", 105);
    \u0275\u0275template(5, AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_5_Template, 1, 1, "img", 106)(6, AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_6_Template, 2, 0, "div", 107);
    \u0275\u0275elementStart(7, "div", 12)(8, "div", 108);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 109);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "td", 110);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_td_click_12_listener($event) {
      \u0275\u0275restoreView(_r20);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275template(13, AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_13_Template, 5, 5, "div", 111)(14, AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_14_Template, 2, 0, "span", 112);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275template(16, AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_16_Template, 4, 3, "span", 113)(17, AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Conditional_17_Template, 2, 0, "span", 114);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td", 110);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_td_click_18_listener($event) {
      \u0275\u0275restoreView(_r20);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(19, "div", 115)(20, "div", 79);
    \u0275\u0275repeaterCreate(21, AccessProjectListComponent_ng_container_0_Conditional_53_For_18_For_22_Template, 2, 3, "div", 80, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 116);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_23_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openStaff(project_r21, $event));
    });
    \u0275\u0275text(24, " + ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "td", 117);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "td", 118);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_td_click_27_listener($event) {
      \u0275\u0275restoreView(_r20);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(28, "div", 119)(29, "button", 120);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_29_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveSignIn(project_r21, $event));
    });
    \u0275\u0275element(30, "mat-icon", 85);
    \u0275\u0275elementStart(31, "span");
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "button", 121);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_33_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openRecords(project_r21, $event));
    });
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "button", 122);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_35_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProject(project_r21, $event));
    });
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "button", 123);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_37_listener($event) {
      \u0275\u0275restoreView(_r20);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(38, "mat-icon", 124);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "mat-menu", null, 1)(41, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_41_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveSignIn(project_r21, $event));
    });
    \u0275\u0275element(42, "mat-icon", 67);
    \u0275\u0275elementStart(43, "span");
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_45_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.copyLiveSignInUrl(project_r21, $event));
    });
    \u0275\u0275element(46, "mat-icon", 68);
    \u0275\u0275elementStart(47, "span");
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_49_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.gotoSetup(project_r21, 1, $event));
    });
    \u0275\u0275element(50, "mat-icon", 125);
    \u0275\u0275elementStart(51, "span");
    \u0275\u0275text(52);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_53_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.gotoSetup(project_r21, 2, $event));
    });
    \u0275\u0275element(54, "mat-icon", 126);
    \u0275\u0275elementStart(55, "span");
    \u0275\u0275text(56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_57_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.gotoSetup(project_r21, 3, $event));
    });
    \u0275\u0275element(58, "mat-icon", 127);
    \u0275\u0275elementStart(59, "span");
    \u0275\u0275text(60);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_61_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProject(project_r21, $event));
    });
    \u0275\u0275elementStart(62, "span");
    \u0275\u0275text(63);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_64_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openRecords(project_r21, $event));
    });
    \u0275\u0275elementStart(65, "span");
    \u0275\u0275text(66);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "button", 66);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template_button_click_67_listener($event) {
      const project_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openStaff(project_r21, $event));
    });
    \u0275\u0275elementStart(68, "span");
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_21_0;
    const project_r21 = ctx.$implicit;
    const tableMenu_r26 = \u0275\u0275reference(40);
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    const flow_r27 = \u0275\u0275storeLet(ctx_r2.currentFlow(project_r21));
    const members_r28 = ctx_r2.membersForCard(project_r21);
    \u0275\u0275advance(5);
    \u0275\u0275conditional((project_r21.branding == null ? null : project_r21.branding.logo) ? 5 : 6);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", project_r21.name || project_r21._id, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("title", project_r21._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.shortId(project_r21._id), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(flow_r27 ? 13 : 14);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_21_0 = ctx_r2.teamBadge(project_r21)) ? 16 : 17, tmp_21_0);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(members_r28.slice(0, 4));
    \u0275\u0275advance(2);
    \u0275\u0275property("title", t_r2("smartAccessProjects.list.addMember"));
    \u0275\u0275attribute("aria-label", t_r2("smartAccessProjects.list.addMember"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatUpdated(project_r21.updatedAt), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("title", t_r2("smartAccessProjects.list.openLiveSignIn"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("projectList.openLive"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartAccessProjects.list.seeLogs"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartAccessProjects.list.edit"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", tableMenu_r26);
    \u0275\u0275attribute("aria-label", t_r2("smartAccessProjects.list.moreActions"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.menuLiveSignIn"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.copySignInLink"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.loginMethods"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.whitelistConnect"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.brandUi"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.menuEdit"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.menuRecords"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartAccessProjects.list.menuStaff"));
  }
}
function AccessProjectListComponent_ng_container_0_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "table", 98)(2, "thead")(3, "tr")(4, "th", 99);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 100);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 100);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 100);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 100);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 101);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, AccessProjectListComponent_ng_container_0_Conditional_53_For_18_Template, 70, 24, "tr", 102, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", t_r2("smartAccessProjects.title"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("projectList.colProject"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.colStatus"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.colTeam"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.colMembers"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.colUpdated"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.colActions"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.filteredProjects());
  }
}
function AccessProjectListComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 3)(2, "header", 4)(3, "div", 5)(4, "nav", 6)(5, "a", 7);
    \u0275\u0275text(6, " Verifik ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "mat-icon", 8);
    \u0275\u0275elementStart(8, "span", 9);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "mat-icon", 8);
    \u0275\u0275elementStart(11, "span", 10);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 11)(14, "div", 12)(15, "div", 13)(16, "h1", 14);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, AccessProjectListComponent_ng_container_0_Conditional_18_Template, 2, 2, "span", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 16);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 13);
    \u0275\u0275element(22, "verifik-docs-link", 17);
    \u0275\u0275template(23, AccessProjectListComponent_ng_container_0_Conditional_23_Template, 4, 1, "button", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 19);
    \u0275\u0275repeaterCreate(25, AccessProjectListComponent_ng_container_0_For_26_Template, 6, 4, "button", 20, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "main", 21);
    \u0275\u0275template(28, AccessProjectListComponent_ng_container_0_Conditional_28_Template, 1, 0, "unified-credit-chip", 22);
    \u0275\u0275elementStart(29, "div", 23)(30, "div", 24)(31, "mat-icon", 25);
    \u0275\u0275text(32, " search ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "input", 26);
    \u0275\u0275listener("input", function AccessProjectListComponent_ng_container_0_Template_input_input_33_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSearchInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(34, AccessProjectListComponent_ng_container_0_Conditional_34_Template, 3, 2, "button", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 13)(36, "app-team-filter-select", 28);
    \u0275\u0275listener("valueChange", function AccessProjectListComponent_ng_container_0_Template_app_team_filter_select_valueChange_36_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onTeamFilterChange($event));
    })("teamsLoaded", function AccessProjectListComponent_ng_container_0_Template_app_team_filter_select_teamsLoaded_36_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.availableTeams.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 29)(38, "button", 30);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setViewMode("cards"));
    });
    \u0275\u0275elementStart(39, "mat-icon", 31);
    \u0275\u0275text(40, "grid_view");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span");
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "button", 30);
    \u0275\u0275listener("click", function AccessProjectListComponent_ng_container_0_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setViewMode("table"));
    });
    \u0275\u0275elementStart(44, "mat-icon", 31);
    \u0275\u0275text(45, "table_rows");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "span");
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275template(48, AccessProjectListComponent_ng_container_0_Conditional_48_Template, 2, 0, "div", 32)(49, AccessProjectListComponent_ng_container_0_Conditional_49_Template, 6, 3, "div", 33)(50, AccessProjectListComponent_ng_container_0_Conditional_50_Template, 5, 2, "div", 34)(51, AccessProjectListComponent_ng_container_0_Conditional_51_Template, 10, 3, "div", 35)(52, AccessProjectListComponent_ng_container_0_Conditional_52_Template, 3, 0, "div", 36)(53, AccessProjectListComponent_ng_container_0_Conditional_53_Template, 19, 7, "div", 37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(t_r2("nav.smart_access"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartAccessProjects.title"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("smartAccessProjects.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.loading() && ctx_r2.statusCounts().total > 0 ? 18 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartAccessProjects.subtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.canCreateProject() ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r2("projectList.colStatus"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.statusTabs);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r2.hasLegacyQuotaPlan() && !ctx_r2.loading() ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r2("smartAccessProjects.title"));
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r2.searchQuery())("placeholder", t_r2("projectList.searchPlaceholder"));
    \u0275\u0275attribute("aria-label", t_r2("projectList.searchPlaceholder"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.searchQuery() ? 34 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r2.selectedTeam());
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r2("projectList.viewCards") + " / " + t_r2("projectList.viewTable"));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-pressed", ctx_r2.viewMode() === "cards");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("projectList.viewCards"));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-pressed", ctx_r2.viewMode() === "table");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("projectList.viewTable"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.loading() ? 48 : ctx_r2.error() ? 49 : ctx_r2.projects().length === 0 && !ctx_r2.hasActiveFilters() ? 50 : ctx_r2.filteredProjects().length === 0 ? 51 : ctx_r2.viewMode() === "cards" ? 52 : 53);
  }
}
var AccessProjectListComponent = class _AccessProjectListComponent {
  constructor() {
    this._clipboard = inject(Clipboard);
    this._projectsService = inject(SmartAccessProjectsService);
    this._router = inject(Router);
    this._authGate = inject(AuthRequiredGateService);
    this._permissions = inject(StaffPermissionService);
    this.statusTabs = ["all", "active", "draft"];
    this.projects = signal([]);
    this.loading = signal(true);
    this.error = signal(null);
    this.noActivePlan = signal(false);
    this.hasLegacyQuotaPlan = signal(false);
    this.selectedTeam = signal("");
    this.availableTeams = signal([]);
    this.searchQuery = signal("");
    this.statusFilter = signal("all");
    this.viewMode = signal("cards");
    this.statusCounts = computed(() => {
      const list = this.projects();
      let active = 0;
      for (const project of list) {
        if (!this.isDraftFlow(this.currentFlow(project))) {
          active += 1;
        }
      }
      return {
        total: list.length,
        active,
        draft: list.length - active
      };
    });
    this.filteredProjects = computed(() => {
      const status = this.statusFilter();
      const query = this.searchQuery().trim().toLowerCase();
      return this.projects().filter((project) => {
        const isActive = !this.isDraftFlow(this.currentFlow(project));
        if (status === "active" && !isActive)
          return false;
        if (status === "draft" && isActive)
          return false;
        if (!query)
          return true;
        const name = (project.name ?? "").toLowerCase();
        const id = (project._id ?? "").toLowerCase();
        const teamName = (this.teamBadge(project)?.name ?? "").toLowerCase();
        return name.includes(query) || id.includes(query) || teamName.includes(query);
      });
    });
    this.hasActiveFilters = computed(() => this.statusFilter() !== "all" || this.searchQuery().trim().length > 0 || this.selectedTeam().length > 0);
  }
  setStatusFilter(status) {
    this.statusFilter.set(status);
  }
  setViewMode(mode) {
    this.viewMode.set(mode);
  }
  onSearchInput(event) {
    const target = event.target;
    this.searchQuery.set(target?.value ?? "");
  }
  clearSearch() {
    this.searchQuery.set("");
  }
  clearFilters() {
    this.searchQuery.set("");
    this.statusFilter.set("all");
    if (this.selectedTeam()) {
      this.onTeamFilterChange("");
    }
  }
  tabCount(tab) {
    const counts = this.statusCounts();
    if (tab === "active")
      return counts.active;
    if (tab === "draft")
      return counts.draft;
    return counts.total;
  }
  tabLabelKey(tab) {
    if (tab === "active")
      return "projectList.filterActive";
    if (tab === "draft")
      return "projectList.filterDraft";
    return "projectList.filterAll";
  }
  shortId(id) {
    if (!id)
      return "";
    return id.length > 14 ? `${id.slice(0, 8)}\u2026${id.slice(-4)}` : id;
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessProjectListComponent, selectors: [["smart-access-project-list"]], decls: 1, vars: 0, consts: [["cardMenu", "matMenu"], ["tableMenu", "matMenu"], [4, "transloco"], [1, "flex", "min-h-full", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "mx-auto", "max-w-[1440px]", "px-5", "pt-5", "md:px-7", "md:pt-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-950", "hover:underline", "dark:text-zinc-400", "dark:hover:text-zinc-100"], ["aria-hidden", "true", "svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-1.5", "text-zinc-400", "dark:text-zinc-600"], [1, "text-zinc-600", "dark:text-zinc-400"], [1, "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-4", "pb-4"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "mt-1", "text-sm", "text-zinc-500", "dark:text-zinc-400"], ["topic", "docsHome"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-950", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900"], ["role", "tablist", 1, "projects-tablist", "-mx-1", "border-t", "border-zinc-100", "px-1", "dark:border-zinc-800/80"], ["type", "button", "role", "tab", 1, "projects-tab"], [1, "mx-auto", "flex", "w-full", "max-w-[1440px]", "flex-1", "flex-col", "gap-5", "px-5", "py-6", "md:px-7", "md:py-7"], ["product", "smartAccess"], ["role", "toolbar", 1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "p-3", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "relative", "min-w-[220px]", "flex-1"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "left-3", "top-1/2", "!h-[18px]", "!w-[18px]", "-translate-y-1/2", "!text-[18px]", "text-zinc-400", "dark:text-zinc-500"], ["type", "search", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50/70", "py-2", "pl-9", "pr-9", "text-sm", "text-zinc-950", "placeholder:text-zinc-400", "transition-colors", "focus:border-zinc-900", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950/70", "dark:text-zinc-50", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-300", "dark:focus:bg-zinc-900", 3, "input", "value", "placeholder"], ["type", "button", 1, "absolute", "right-2.5", "top-1/2", "inline-flex", "h-5", "w-5", "-translate-y-1/2", "items-center", "justify-center", "rounded-full", "text-zinc-400", "transition-colors", "hover:bg-zinc-200/80", "hover:text-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:hover:bg-zinc-700", "dark:hover:text-zinc-100", "dark:focus-visible:ring-zinc-100", 3, "title"], [3, "valueChange", "teamsLoaded", "value"], ["role", "group", 1, "view-toggle", "inline-flex", "items-center", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-100/80", "p-0.5", "dark:border-zinc-700", "dark:bg-zinc-950"], ["type", "button", 1, "view-toggle-btn", "inline-flex", "min-h-[30px]", "items-center", "gap-1.5", "rounded-[10px]", "px-2.5", "py-1", "text-xs", "font-semibold", "transition-colors", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]"], [1, "flex", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "py-20", "dark:border-zinc-800", "dark:bg-zinc-900"], ["role", "alert", 1, "flex", "items-center", "gap-3", "rounded-2xl", "border", "border-rose-200", "bg-rose-50", "px-4", "py-3.5", "text-sm", "font-medium", "text-rose-900", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "mx-auto", "my-4", "flex", "w-full", "max-w-lg", "flex-col", "items-center", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "px-7", "py-12", "text-center", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "px-6", "py-16", "text-center", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "grid", "grid-cols-1", "gap-4", "md:grid-cols-2", "xl:grid-cols-3"], ["tabindex", "0", "role", "region", 1, "projects-table-wrap", "overflow-x-auto", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-900"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-950", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "click"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:plus", 1, "!h-4", "!w-4", "!text-[16px]", "!text-current"], ["type", "button", "role", "tab", 1, "projects-tab", 3, "click"], [1, "inline-flex", "min-w-[20px]", "items-center", "justify-center", "rounded-full", "px-1.5", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", "transition-colors", 3, "ngClass"], ["type", "button", 1, "absolute", "right-2.5", "top-1/2", "inline-flex", "h-5", "w-5", "-translate-y-1/2", "items-center", "justify-center", "rounded-full", "text-zinc-400", "transition-colors", "hover:bg-zinc-200/80", "hover:text-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:hover:bg-zinc-700", "dark:hover:text-zinc-100", "dark:focus-visible:ring-zinc-100", 3, "click", "title"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["diameter", "36", "mode", "indeterminate"], ["aria-hidden", "true", 1, "!h-5", "!w-5", "shrink-0", "!text-[20px]"], [1, "mb-4", "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-2xl", "border", 3, "ngClass"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:plus-circle", 1, "!h-7", "!w-7", "!text-[28px]"], [1, "text-lg", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-2", "max-w-sm", "text-sm", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "mt-6", "inline-flex", "min-h-[40px]", "items-center", "gap-2", "rounded-xl", "bg-zinc-950", "px-5", "py-2.5", "text-sm", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "mb-3", "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200", "bg-zinc-50", "text-zinc-500", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-400"], ["aria-hidden", "true", 1, "!h-6", "!w-6", "!text-[24px]"], [1, "text-base", "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-1", "max-w-md", "text-sm", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "mt-5", "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-950", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "project-card", "flex", "cursor-pointer", "flex-col", "gap-4", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "p-5", "transition-all", "hover:border-zinc-300", "hover:shadow-md", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:hover:border-zinc-700"], [1, "project-card", "flex", "cursor-pointer", "flex-col", "gap-4", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "p-5", "transition-all", "hover:border-zinc-300", "hover:shadow-md", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:hover:border-zinc-700", 3, "click"], [1, "flex", "items-start", "gap-3"], ["alt", "", 1, "h-11", "w-11", "shrink-0", "rounded-xl", "border", "border-zinc-200/80", "bg-white", "object-contain", "p-1", "dark:border-zinc-700", 3, "src"], [1, "flex", "h-11", "w-11", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-500", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-400"], [1, "min-w-0", "flex-1"], [1, "truncate", "text-[15px]", "font-semibold", "leading-snug", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-0.5", "truncate", "font-mono", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", "mat-icon-button", "", 1, "!h-8", "!w-8", "shrink-0", "!p-0", "text-zinc-500", "hover:bg-zinc-100", "hover:text-zinc-950", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-100", 3, "click", "matMenuTriggerFor"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:ellipsis-vertical", 1, "!h-5", "!w-5", "!text-[20px]"], ["mat-menu-item", "", "type", "button", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:link", 1, "menu-item-icon"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "flex", "flex-col", "gap-2", 3, "click"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-400", "dark:text-zinc-500"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50/80", "px-2.5", "py-1.5", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-100", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-800", "dark:bg-zinc-950/60", "dark:text-zinc-300", "dark:hover:border-zinc-700", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100", 3, "click"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:key", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-500", "dark:text-zinc-400"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:shield-check", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-500", "dark:text-zinc-400"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:paint-brush", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "items-center", "justify-between", "gap-3", "pt-1", 3, "click"], [1, "flex", "items-center", "gap-1.5"], [1, "flex", "items-center", "-space-x-1.5"], [1, "flex", "h-7", "w-7", "items-center", "justify-center", "rounded-full", "border-2", "border-white", "bg-zinc-900", "text-[10px]", "font-semibold", "text-white", "dark:border-zinc-900", "dark:bg-zinc-700", "dark:text-zinc-100"], ["type", "button", 1, "inline-flex", "h-7", "w-7", "items-center", "justify-center", "rounded-full", "border", "border-dashed", "border-zinc-300", "bg-zinc-50", "text-xs", "font-semibold", "text-zinc-600", "transition-colors", "hover:border-zinc-900", "hover:bg-zinc-100", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300", "dark:hover:border-zinc-300", "dark:hover:bg-zinc-700", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click", "title"], [1, "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-auto", "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "border-t", "border-zinc-100", "pt-3.5", "dark:border-zinc-800/80", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "justify-center", "rounded-xl", "bg-zinc-950", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-1", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100", 3, "click"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:folder", 1, "!h-5", "!w-5", "!text-[20px]"], [1, "flex", "items-center", "gap-2.5"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200", "bg-zinc-50", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800/80", "dark:text-zinc-200"], [1, "flex", "items-center", "gap-2.5", 3, "click"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "tracking-wide", 3, "ngClass"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], ["color", "primary", 1, "project-status-toggle", 3, "click", "change", "checked", "disabled"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full"], [1, "max-w-[130px]", "truncate"], [1, "projects-table", "w-full", "text-left"], ["scope", "col", 1, "pl-5"], ["scope", "col"], ["scope", "col", 1, "pr-5", "text-right"], [1, "cursor-pointer", "transition-colors", "hover:bg-zinc-50/90", "dark:hover:bg-zinc-800/50"], [1, "cursor-pointer", "transition-colors", "hover:bg-zinc-50/90", "dark:hover:bg-zinc-800/50", 3, "click"], ["scope", "row", 1, "pl-5", "font-normal"], [1, "flex", "min-w-[200px]", "items-center", "gap-3"], ["alt", "", 1, "h-9", "w-9", "shrink-0", "rounded-lg", "border", "border-zinc-200/80", "bg-white", "object-contain", "p-0.5", "dark:border-zinc-700", 3, "src"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-500", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-400"], [1, "truncate", "text-sm", "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "truncate", "font-mono", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], [3, "click"], [1, "flex", "items-center", "gap-2.5", "whitespace-nowrap"], [1, "text-xs", "text-zinc-400"], [1, "inline-flex", "items-center", "gap-1.5", "whitespace-nowrap", "rounded-full", "border", "border-zinc-200", "bg-zinc-50", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800/80", "dark:text-zinc-200"], [1, "text-xs", "text-zinc-400", "dark:text-zinc-600"], [1, "flex", "items-center", "gap-1.5", "whitespace-nowrap"], ["type", "button", 1, "inline-flex", "h-7", "w-7", "items-center", "justify-center", "rounded-full", "border", "border-dashed", "border-zinc-300", "bg-zinc-50", "text-xs", "font-semibold", "text-zinc-600", "transition-colors", "hover:border-zinc-900", "hover:bg-zinc-100", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300", "dark:hover:border-zinc-300", "dark:hover:text-white", 3, "click", "title"], [1, "whitespace-nowrap", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "pr-5", 3, "click"], [1, "flex", "items-center", "justify-end", "gap-1.5", "whitespace-nowrap"], ["type", "button", 1, "inline-flex", "min-h-[30px]", "items-center", "gap-1", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[30px]", "items-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[30px]", "items-center", "rounded-lg", "bg-zinc-950", "px-3", "py-1", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", 3, "click"], ["type", "button", "mat-icon-button", "", 1, "!h-8", "!w-8", "!p-0", "text-zinc-500", "hover:bg-zinc-100", "hover:text-zinc-950", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-100", 3, "click", "matMenuTriggerFor"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:ellipsis-vertical", 1, "!h-4", "!w-4", "!text-[18px]"], ["svgIcon", "heroicons_outline:key", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:shield-check", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:paint-brush", 1, "menu-item-icon"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:folder", 1, "!h-4", "!w-4", "!text-[16px]"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"]], template: function AccessProjectListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, AccessProjectListComponent_ng_container_0_Template, 54, 20, "ng-container", 2);
      }
    }, dependencies: [
      ClipboardModule,
      CommonModule,
      NgClass,
      RouterModule,
      RouterLink,
      MatButtonModule,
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
      UnifiedCreditChipComponent,
      VerifikDocsLinkComponent
    ], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.projects-tablist[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.projects-tablist[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.projects-tab[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 0 0 auto;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  background: transparent;\n  border: 0;\n  cursor: pointer;\n  transition: color 150ms ease;\n}\n.projects-tab[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.projects-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(9, 9, 11);\n}\n.projects-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #09090b;\n  outline-offset: -2px;\n  border-radius: 0.375rem;\n}\n.projects-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(9, 9, 11);\n  font-weight: 600;\n}\n.projects-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  background-color: #09090b;\n}\n.dark[_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%] {\n  color: rgb(161, 161, 170);\n}\n.dark[_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(250, 250, 250);\n}\n.dark[_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .projects-tab[aria-selected=true][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .projects-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(255, 255, 255);\n}\n.dark[_nghost-%COMP%]   .projects-tab[aria-selected=true][_ngcontent-%COMP%]::after, .dark   [_nghost-%COMP%]   .projects-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  background-color: #fafafa;\n}\n.view-toggle-btn[_ngcontent-%COMP%] {\n  color: rgb(113, 113, 122);\n  background: transparent;\n  border: 0;\n  cursor: pointer;\n}\n.view-toggle-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(24, 24, 27);\n}\n.view-toggle-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #09090b;\n  outline-offset: 1px;\n}\n.view-toggle-btn[aria-pressed=true][_ngcontent-%COMP%] {\n  background-color: rgb(9, 9, 11);\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .view-toggle-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .view-toggle-btn[_ngcontent-%COMP%] {\n  color: rgb(161, 161, 170);\n}\n.dark[_nghost-%COMP%]   .view-toggle-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .view-toggle-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(250, 250, 250);\n}\n.dark[_nghost-%COMP%]   .view-toggle-btn[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .view-toggle-btn[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .view-toggle-btn[aria-pressed=true][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .view-toggle-btn[aria-pressed=true][_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  color: rgb(9, 9, 11);\n}\n.projects-table-wrap[_ngcontent-%COMP%] {\n  container-type: inline-size;\n  overscroll-behavior-x: contain;\n}\n.projects-table-wrap[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #09090b;\n  outline-offset: -2px;\n}\n.dark[_nghost-%COMP%]   .projects-table-wrap[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .projects-table-wrap[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #fafafa;\n}\n.projects-table[_ngcontent-%COMP%] {\n  border-collapse: separate;\n  border-spacing: 0;\n}\n.projects-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 2;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  white-space: nowrap;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.9);\n  background-color: rgba(250, 250, 250, 0.96);\n  backdrop-filter: blur(8px);\n  color: rgb(113, 113, 122);\n}\n.projects-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.projects-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.85rem 0.875rem;\n  vertical-align: middle;\n  border-bottom: 1px solid rgb(244, 244, 245);\n}\n.projects-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   th[_ngcontent-%COMP%], \n.projects-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.dark[_nghost-%COMP%]   .projects-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .projects-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom-color: rgb(39, 39, 42);\n  background-color: rgba(24, 24, 27, 0.96);\n  color: rgb(161, 161, 170);\n}\n.dark[_nghost-%COMP%]   .projects-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .projects-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .projects-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .projects-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(39, 39, 42, 0.8);\n}\n.project-status-toggle[_ngcontent-%COMP%] {\n  transform: scale(0.85);\n  transform-origin: left center;\n}\n.menu-item-icon[_ngcontent-%COMP%] {\n  width: 1.1rem !important;\n  height: 1.1rem !important;\n  font-size: 1.1rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: rgb(113, 113, 122);\n}\n.dark[_nghost-%COMP%]   .menu-item-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .menu-item-icon[_ngcontent-%COMP%] {\n  color: rgb(161, 161, 170);\n}\n@media (prefers-reduced-motion: reduce) {\n  .projects-tab[_ngcontent-%COMP%], \n   .projects-tab[_ngcontent-%COMP%]::after, \n   .project-card[_ngcontent-%COMP%], \n   .view-toggle-btn[_ngcontent-%COMP%] {\n    transition: none !important;\n  }\n}\n/*# sourceMappingURL=access-project-list.component.css.map */'] });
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
      UnifiedCreditChipComponent,
      VerifikDocsLinkComponent
    ], template: `<ng-container *transloco="let t">
    <div class="flex min-h-full min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
        <!-- Full-Bleed Enterprise Header + Status Underline Tabs -->
        <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div class="mx-auto max-w-[1440px] px-5 pt-5 md:px-7 md:pt-6">
                <!-- Breadcrumb -->
                <nav
                    aria-label="Breadcrumb"
                    class="flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400"
                >
                    <a
                        routerLink="/chat"
                        class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                        Verifik
                    </a>
                    <mat-icon
                        aria-hidden="true"
                        class="icon-size-4 mx-1.5 text-zinc-400 dark:text-zinc-600"
                        svgIcon="heroicons_solid:chevron-right"
                    ></mat-icon>
                    <span class="text-zinc-600 dark:text-zinc-400">{{ t('nav.smart_access') }}</span>
                    <mat-icon
                        aria-hidden="true"
                        class="icon-size-4 mx-1.5 text-zinc-400 dark:text-zinc-600"
                        svgIcon="heroicons_solid:chevron-right"
                    ></mat-icon>
                    <span class="font-semibold text-zinc-950 dark:text-zinc-50">
                        {{ t('smartAccessProjects.title') }}
                    </span>
                </nav>

                <!-- Title + Actions Row -->
                <div class="mt-4 flex flex-wrap items-start justify-between gap-4 pb-4">
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2.5">
                            <h1 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                                {{ t('smartAccessProjects.title') }}
                            </h1>
                            @if (!loading() && statusCounts().total > 0) {
                                <span
                                    class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                    [attr.aria-label]="t('projectList.totalCount') + ': ' + statusCounts().total"
                                >
                                    {{ statusCounts().total }}
                                </span>
                            }
                        </div>
                        <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                            {{ t('smartAccessProjects.subtitle') }}
                        </p>
                    </div>

                    <div class="flex flex-wrap items-center gap-2.5">
                        <verifik-docs-link topic="docsHome" />
                        @if (canCreateProject()) {
                            <button
                                type="button"
                                (click)="createProject()"
                                class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                            >
                                <mat-icon
                                    aria-hidden="true"
                                    class="!h-4 !w-4 !text-[16px] !text-current"
                                    svgIcon="heroicons_outline:plus"
                                ></mat-icon>
                                <span>{{ t('smartAccessProjects.createProject') }}</span>
                            </button>
                        }
                    </div>
                </div>

                <!-- Status Underline Tab Bar -->
                <div
                    role="tablist"
                    [attr.aria-label]="t('projectList.colStatus')"
                    class="projects-tablist -mx-1 border-t border-zinc-100 px-1 dark:border-zinc-800/80"
                >
                    @for (tab of statusTabs; track tab) {
                        @let count = tabCount(tab);
                        <button
                            type="button"
                            role="tab"
                            class="projects-tab"
                            [attr.aria-selected]="statusFilter() === tab"
                            (click)="setStatusFilter(tab)"
                        >
                            <span>{{ t(tabLabelKey(tab)) }}</span>
                            <span
                                class="inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors"
                                [ngClass]="
                                    statusFilter() === tab
                                        ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                                        : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                                "
                            >
                                {{ count }}
                            </span>
                        </button>
                    }
                </div>
            </div>
        </header>

        <!-- Main Workspace -->
        <main class="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-5 px-5 py-6 md:px-7 md:py-7">
            @if (!hasLegacyQuotaPlan() && !loading()) {
                <unified-credit-chip product="smartAccess"></unified-credit-chip>
            }

            <!-- Compact Filter & View Toolbar -->
            <div
                role="toolbar"
                [attr.aria-label]="t('smartAccessProjects.title')"
                class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900"
            >
                <!-- Search Field -->
                <div class="relative min-w-[220px] flex-1">
                    <mat-icon
                        aria-hidden="true"
                        class="pointer-events-none absolute left-3 top-1/2 !h-[18px] !w-[18px] -translate-y-1/2 !text-[18px] text-zinc-400 dark:text-zinc-500"
                    >
                        search
                    </mat-icon>
                    <input
                        type="search"
                        [value]="searchQuery()"
                        (input)="onSearchInput($event)"
                        [placeholder]="t('projectList.searchPlaceholder')"
                        [attr.aria-label]="t('projectList.searchPlaceholder')"
                        class="w-full rounded-xl border border-zinc-200/90 bg-zinc-50/70 py-2 pl-9 pr-9 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950/70 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-300 dark:focus:bg-zinc-900"
                    />
                    @if (searchQuery()) {
                        <button
                            type="button"
                            (click)="clearSearch()"
                            [attr.aria-label]="t('projectList.clearFilters')"
                            [title]="t('projectList.clearFilters')"
                            class="absolute right-2.5 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-200/80 hover:text-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:hover:bg-zinc-700 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-100"
                        >
                            <mat-icon aria-hidden="true" class="!h-3.5 !w-3.5 !text-[14px]">close</mat-icon>
                        </button>
                    }
                </div>

                <!-- Right Controls: Team Filter + View Mode Segmented Control -->
                <div class="flex flex-wrap items-center gap-2.5">
                    <app-team-filter-select
                        [value]="selectedTeam()"
                        (valueChange)="onTeamFilterChange($event)"
                        (teamsLoaded)="availableTeams.set($event)"
                    ></app-team-filter-select>

                    <div
                        role="group"
                        [attr.aria-label]="t('projectList.viewCards') + ' / ' + t('projectList.viewTable')"
                        class="view-toggle inline-flex items-center rounded-xl border border-zinc-200/90 bg-zinc-100/80 p-0.5 dark:border-zinc-700 dark:bg-zinc-950"
                    >
                        <button
                            type="button"
                            (click)="setViewMode('cards')"
                            [attr.aria-pressed]="viewMode() === 'cards'"
                            class="view-toggle-btn inline-flex min-h-[30px] items-center gap-1.5 rounded-[10px] px-2.5 py-1 text-xs font-semibold transition-colors"
                        >
                            <mat-icon aria-hidden="true" class="!h-4 !w-4 !text-[16px]">grid_view</mat-icon>
                            <span>{{ t('projectList.viewCards') }}</span>
                        </button>
                        <button
                            type="button"
                            (click)="setViewMode('table')"
                            [attr.aria-pressed]="viewMode() === 'table'"
                            class="view-toggle-btn inline-flex min-h-[30px] items-center gap-1.5 rounded-[10px] px-2.5 py-1 text-xs font-semibold transition-colors"
                        >
                            <mat-icon aria-hidden="true" class="!h-4 !w-4 !text-[16px]">table_rows</mat-icon>
                            <span>{{ t('projectList.viewTable') }}</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Content States -->
            @if (loading()) {
                <div
                    class="flex items-center justify-center rounded-2xl border border-zinc-200/80 bg-white py-20 dark:border-zinc-800 dark:bg-zinc-900"
                >
                    <mat-progress-spinner diameter="36" mode="indeterminate"></mat-progress-spinner>
                </div>
            } @else if (error()) {
                <div
                    role="alert"
                    class="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm font-medium text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                >
                    <mat-icon aria-hidden="true" class="!h-5 !w-5 shrink-0 !text-[20px]">error_outline</mat-icon>
                    <span>{{ error()! | transloco }}</span>
                </div>
            } @else if (projects().length === 0 && !hasActiveFilters()) {
                <!-- Initial Empty Workspace State -->
                <div
                    class="mx-auto my-4 flex w-full max-w-lg flex-col items-center rounded-2xl border border-zinc-200/80 bg-white px-7 py-12 text-center dark:border-zinc-800 dark:bg-zinc-900"
                >
                    <div
                        class="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border"
                        [ngClass]="
                            canCreateProject()
                                ? 'border-zinc-900 bg-zinc-950 text-white dark:border-zinc-200 dark:bg-white dark:text-zinc-950'
                                : 'border-zinc-200 bg-zinc-100 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400'
                        "
                    >
                        <mat-icon
                            aria-hidden="true"
                            class="!h-7 !w-7 !text-[28px]"
                            svgIcon="heroicons_outline:plus-circle"
                        ></mat-icon>
                    </div>

                    @if (!canCreateProject()) {
                        <h2 class="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                            {{ t('smartAccessProjects.emptyStaffTitle') }}
                        </h2>
                        <p class="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                            {{ t('smartAccessProjects.emptyStaffSubtitle') }}
                        </p>
                    } @else {
                        <h2 class="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                            {{ t('smartAccessProjects.emptyHeroTitle') }}
                        </h2>
                        <p class="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                            {{ t('smartAccessProjects.emptyHeroSubtitle') }}
                        </p>
                        <button
                            type="button"
                            (click)="createProject()"
                            class="mt-6 inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100"
                        >
                            <mat-icon
                                aria-hidden="true"
                                class="!h-4 !w-4 !text-[16px] !text-current"
                                svgIcon="heroicons_outline:plus"
                            ></mat-icon>
                            <span>{{ t('smartAccessProjects.createProject') }}</span>
                        </button>
                    }
                </div>
            } @else if (filteredProjects().length === 0) {
                <!-- Filtered Empty State -->
                <div
                    class="flex flex-col items-center justify-center rounded-2xl border border-zinc-200/80 bg-white px-6 py-16 text-center dark:border-zinc-800 dark:bg-zinc-900"
                >
                    <div
                        class="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
                    >
                        <mat-icon aria-hidden="true" class="!h-6 !w-6 !text-[24px]">search_off</mat-icon>
                    </div>
                    <h2 class="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                        {{ t('projectList.noMatchesTitle') }}
                    </h2>
                    <p class="mt-1 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
                        {{ t('projectList.noMatchesSubtitle') }}
                    </p>
                    <button
                        type="button"
                        (click)="clearFilters()"
                        class="mt-5 inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100"
                    >
                        {{ t('projectList.clearFilters') }}
                    </button>
                </div>
            } @else if (viewMode() === 'cards') {
                <!-- Monochrome Cards View -->
                <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    @for (project of filteredProjects(); track project._id) {
                        @let flow = currentFlow(project);
                        @let members = membersForCard(project);
                        <article
                            class="project-card flex cursor-pointer flex-col gap-4 rounded-2xl border border-zinc-200/80 bg-white p-5 transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
                            (click)="openProjectOrResume(project, $event)"
                        >
                            <!-- Card Header: Logo + Title/ID + Overflow Menu -->
                            <header class="flex items-start gap-3">
                                @if (project.branding?.logo) {
                                    <img
                                        class="h-11 w-11 shrink-0 rounded-xl border border-zinc-200/80 bg-white object-contain p-1 dark:border-zinc-700"
                                        [src]="project.branding!.logo"
                                        alt=""
                                    />
                                } @else {
                                    <div
                                        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
                                    >
                                        <mat-icon
                                            aria-hidden="true"
                                            class="!h-5 !w-5 !text-[20px]"
                                            svgIcon="heroicons_outline:folder"
                                        ></mat-icon>
                                    </div>
                                }

                                <div class="min-w-0 flex-1">
                                    <h2 class="truncate text-[15px] font-semibold leading-snug text-zinc-950 dark:text-zinc-50">
                                        {{ project.name || project._id }}
                                    </h2>
                                    <p
                                        class="mt-0.5 truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400"
                                        [attr.title]="project._id"
                                    >
                                        {{ shortId(project._id) }}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    mat-icon-button
                                    class="!h-8 !w-8 shrink-0 !p-0 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                                    [matMenuTriggerFor]="cardMenu"
                                    (click)="$event.stopPropagation()"
                                    [attr.aria-label]="t('smartAccessProjects.list.moreActions')"
                                >
                                    <mat-icon
                                        aria-hidden="true"
                                        class="!h-5 !w-5 !text-[20px]"
                                        svgIcon="heroicons_outline:ellipsis-vertical"
                                    ></mat-icon>
                                </button>
                                <mat-menu #cardMenu="matMenu">
                                    <button mat-menu-item type="button" (click)="openLiveSignIn(project, $event)">
                                        <mat-icon
                                            class="menu-item-icon"
                                            svgIcon="heroicons_outline:arrow-top-right-on-square"
                                        ></mat-icon>
                                        <span>{{ t('smartAccessProjects.list.menuLiveSignIn') }}</span>
                                    </button>
                                    <button mat-menu-item type="button" (click)="copyLiveSignInUrl(project, $event)">
                                        <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:link"></mat-icon>
                                        <span>{{ t('smartAccessProjects.list.copySignInLink') }}</span>
                                    </button>
                                    <button mat-menu-item type="button" (click)="openProject(project, $event)">
                                        <span>{{ t('smartAccessProjects.list.menuEdit') }}</span>
                                    </button>
                                    <button mat-menu-item type="button" (click)="openRecords(project, $event)">
                                        <span>{{ t('smartAccessProjects.list.menuRecords') }}</span>
                                    </button>
                                    <button mat-menu-item type="button" (click)="openStaff(project, $event)">
                                        <span>{{ t('smartAccessProjects.list.menuStaff') }}</span>
                                    </button>
                                </mat-menu>
                            </header>

                            <!-- Status + Toggle + Team Badge Row -->
                            @if (flow || teamBadge(project)) {
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    @if (flow) {
                                        <div class="flex items-center gap-2.5" (click)="$event.stopPropagation()">
                                            <span
                                                class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide"
                                                [ngClass]="
                                                    !isDraftFlow(flow)
                                                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                        : 'border-zinc-200 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                                "
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    class="h-1.5 w-1.5 rounded-full"
                                                    [ngClass]="
                                                        !isDraftFlow(flow)
                                                            ? 'bg-emerald-500 dark:bg-emerald-400'
                                                            : 'bg-zinc-400 dark:bg-zinc-500'
                                                    "
                                                ></span>
                                                {{
                                                    isDraftFlow(flow)
                                                        ? t('smartAccessProjects.list.draft')
                                                        : t('smartAccessProjects.list.active')
                                                }}
                                            </span>
                                            <mat-slide-toggle
                                                color="primary"
                                                class="project-status-toggle"
                                                [checked]="flowToggleChecked(flow)"
                                                [disabled]="!canUpdateProject()"
                                                (click)="$event.stopPropagation()"
                                                (change)="onFlowStatusToggle($event, project)"
                                            ></mat-slide-toggle>
                                        </div>
                                    }

                                    @if (teamBadge(project); as tb) {
                                        <span
                                            class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-200"
                                        >
                                            <span
                                                aria-hidden="true"
                                                class="h-1.5 w-1.5 rounded-full"
                                                [style.backgroundColor]="tb.color || '#52525b'"
                                            ></span>
                                            <span class="max-w-[130px] truncate">{{ tb.name }}</span>
                                        </span>
                                    }
                                </div>
                            }

                            <!-- Compact Quick-Setup Pills -->
                            <div class="flex flex-col gap-2" (click)="$event.stopPropagation()">
                                <span
                                    class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500"
                                >
                                    {{ t('projectList.quickJump') }}
                                </span>
                                <div class="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        (click)="gotoSetup(project, 1, $event)"
                                        class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-zinc-50/80 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                    >
                                        <mat-icon
                                            aria-hidden="true"
                                            class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500 dark:text-zinc-400"
                                            svgIcon="heroicons_outline:key"
                                        ></mat-icon>
                                        <span>{{ t('smartAccessProjects.list.loginMethods') }}</span>
                                    </button>
                                    <button
                                        type="button"
                                        (click)="gotoSetup(project, 2, $event)"
                                        class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-zinc-50/80 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                    >
                                        <mat-icon
                                            aria-hidden="true"
                                            class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500 dark:text-zinc-400"
                                            svgIcon="heroicons_outline:shield-check"
                                        ></mat-icon>
                                        <span>{{ t('smartAccessProjects.list.whitelistConnect') }}</span>
                                    </button>
                                    <button
                                        type="button"
                                        (click)="gotoSetup(project, 3, $event)"
                                        class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-zinc-50/80 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                                    >
                                        <mat-icon
                                            aria-hidden="true"
                                            class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500 dark:text-zinc-400"
                                            svgIcon="heroicons_outline:paint-brush"
                                        ></mat-icon>
                                        <span>{{ t('smartAccessProjects.list.brandUi') }}</span>
                                    </button>
                                </div>
                            </div>

                            <!-- Members Strip + Updated Timestamp -->
                            <div
                                class="flex items-center justify-between gap-3 pt-1"
                                (click)="$event.stopPropagation()"
                            >
                                <div class="flex items-center gap-1.5">
                                    <div class="flex items-center -space-x-1.5">
                                        @for (m of members.slice(0, 5); track m._id) {
                                            <div
                                                class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-zinc-900 text-[10px] font-semibold text-white dark:border-zinc-900 dark:bg-zinc-700 dark:text-zinc-100"
                                                [attr.title]="m.staff?.name || ''"
                                                [attr.aria-label]="m.staff?.name || ''"
                                            >
                                                {{ formatAcronym(m.staff?.name) }}
                                            </div>
                                        }
                                    </div>
                                    <button
                                        type="button"
                                        (click)="openStaff(project, $event)"
                                        [attr.aria-label]="t('smartAccessProjects.list.addMember')"
                                        [title]="t('smartAccessProjects.list.addMember')"
                                        class="inline-flex h-7 w-7 items-center justify-center rounded-full border border-dashed border-zinc-300 bg-zinc-50 text-xs font-semibold text-zinc-600 transition-colors hover:border-zinc-900 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-white dark:focus-visible:ring-zinc-100"
                                    >
                                        +
                                    </button>
                                </div>

                                <span class="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                    {{ t('smartAccessProjects.updated') }} {{ formatUpdated(project.updatedAt) }}
                                </span>
                            </div>

                            <!-- Card Footer Actions -->
                            <footer
                                class="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3.5 dark:border-zinc-800/80"
                                (click)="$event.stopPropagation()"
                            >
                                <button
                                    type="button"
                                    (click)="openLiveSignIn(project, $event)"
                                    [attr.title]="t('smartAccessProjects.list.openLiveSignIn')"
                                    class="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100"
                                >
                                    <mat-icon
                                        aria-hidden="true"
                                        class="!h-3.5 !w-3.5 !text-[14px]"
                                        svgIcon="heroicons_outline:arrow-top-right-on-square"
                                    ></mat-icon>
                                    <span>{{ t('projectList.openLive') }}</span>
                                </button>

                                <div class="flex items-center gap-2">
                                    <button
                                        type="button"
                                        (click)="openRecords(project, $event)"
                                        class="inline-flex min-h-[34px] items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100"
                                    >
                                        {{ t('smartAccessProjects.list.seeLogs') }}
                                    </button>
                                    <button
                                        type="button"
                                        (click)="openProject(project, $event)"
                                        class="inline-flex min-h-[34px] items-center justify-center rounded-xl bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100"
                                    >
                                        {{ t('smartAccessProjects.list.edit') }}
                                    </button>
                                </div>
                            </footer>
                        </article>
                    }
                </div>
            } @else {
                <!-- Monochrome Table View -->
                <div
                    tabindex="0"
                    role="region"
                    [attr.aria-label]="t('smartAccessProjects.title')"
                    class="projects-table-wrap overflow-x-auto rounded-2xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                >
                    <table class="projects-table w-full text-left">
                        <thead>
                            <tr>
                                <th scope="col" class="pl-5">{{ t('projectList.colProject') }}</th>
                                <th scope="col">{{ t('projectList.colStatus') }}</th>
                                <th scope="col">{{ t('projectList.colTeam') }}</th>
                                <th scope="col">{{ t('projectList.colMembers') }}</th>
                                <th scope="col">{{ t('projectList.colUpdated') }}</th>
                                <th scope="col" class="pr-5 text-right">{{ t('projectList.colActions') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            @for (project of filteredProjects(); track project._id) {
                                @let flow = currentFlow(project);
                                @let members = membersForCard(project);
                                <tr
                                    class="cursor-pointer transition-colors hover:bg-zinc-50/90 dark:hover:bg-zinc-800/50"
                                    (click)="openProjectOrResume(project, $event)"
                                >
                                    <!-- Project -->
                                    <th scope="row" class="pl-5 font-normal">
                                        <div class="flex min-w-[200px] items-center gap-3">
                                            @if (project.branding?.logo) {
                                                <img
                                                    class="h-9 w-9 shrink-0 rounded-lg border border-zinc-200/80 bg-white object-contain p-0.5 dark:border-zinc-700"
                                                    [src]="project.branding!.logo"
                                                    alt=""
                                                />
                                            } @else {
                                                <div
                                                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
                                                >
                                                    <mat-icon
                                                        aria-hidden="true"
                                                        class="!h-4 !w-4 !text-[16px]"
                                                        svgIcon="heroicons_outline:folder"
                                                    ></mat-icon>
                                                </div>
                                            }
                                            <div class="min-w-0">
                                                <div class="truncate text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                                                    {{ project.name || project._id }}
                                                </div>
                                                <div
                                                    class="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400"
                                                    [attr.title]="project._id"
                                                >
                                                    {{ shortId(project._id) }}
                                                </div>
                                            </div>
                                        </div>
                                    </th>

                                    <!-- Status -->
                                    <td (click)="$event.stopPropagation()">
                                        @if (flow) {
                                            <div class="flex items-center gap-2.5 whitespace-nowrap">
                                                <span
                                                    class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                                                    [ngClass]="
                                                        !isDraftFlow(flow)
                                                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                            : 'border-zinc-200 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                                    "
                                                >
                                                    <span
                                                        aria-hidden="true"
                                                        class="h-1.5 w-1.5 rounded-full"
                                                        [ngClass]="
                                                            !isDraftFlow(flow)
                                                                ? 'bg-emerald-500 dark:bg-emerald-400'
                                                                : 'bg-zinc-400 dark:bg-zinc-500'
                                                        "
                                                    ></span>
                                                    {{
                                                        isDraftFlow(flow)
                                                            ? t('smartAccessProjects.list.draft')
                                                            : t('smartAccessProjects.list.active')
                                                    }}
                                                </span>
                                                <mat-slide-toggle
                                                    color="primary"
                                                    class="project-status-toggle"
                                                    [checked]="flowToggleChecked(flow)"
                                                    [disabled]="!canUpdateProject()"
                                                    (click)="$event.stopPropagation()"
                                                    (change)="onFlowStatusToggle($event, project)"
                                                ></mat-slide-toggle>
                                            </div>
                                        } @else {
                                            <span class="text-xs text-zinc-400">\u2014</span>
                                        }
                                    </td>

                                    <!-- Team -->
                                    <td>
                                        @if (teamBadge(project); as tb) {
                                            <span
                                                class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-200"
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    class="h-1.5 w-1.5 rounded-full"
                                                    [style.backgroundColor]="tb.color || '#52525b'"
                                                ></span>
                                                <span>{{ tb.name }}</span>
                                            </span>
                                        } @else {
                                            <span class="text-xs text-zinc-400 dark:text-zinc-600">\u2014</span>
                                        }
                                    </td>

                                    <!-- Members -->
                                    <td (click)="$event.stopPropagation()">
                                        <div class="flex items-center gap-1.5 whitespace-nowrap">
                                            <div class="flex items-center -space-x-1.5">
                                                @for (m of members.slice(0, 4); track m._id) {
                                                    <div
                                                        class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-zinc-900 text-[10px] font-semibold text-white dark:border-zinc-900 dark:bg-zinc-700 dark:text-zinc-100"
                                                        [attr.title]="m.staff?.name || ''"
                                                        [attr.aria-label]="m.staff?.name || ''"
                                                    >
                                                        {{ formatAcronym(m.staff?.name) }}
                                                    </div>
                                                }
                                            </div>
                                            <button
                                                type="button"
                                                (click)="openStaff(project, $event)"
                                                [attr.aria-label]="t('smartAccessProjects.list.addMember')"
                                                [title]="t('smartAccessProjects.list.addMember')"
                                                class="inline-flex h-7 w-7 items-center justify-center rounded-full border border-dashed border-zinc-300 bg-zinc-50 text-xs font-semibold text-zinc-600 transition-colors hover:border-zinc-900 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-300 dark:hover:text-white"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </td>

                                    <!-- Updated -->
                                    <td class="whitespace-nowrap text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                        {{ formatUpdated(project.updatedAt) }}
                                    </td>

                                    <!-- Actions -->
                                    <td class="pr-5" (click)="$event.stopPropagation()">
                                        <div class="flex items-center justify-end gap-1.5 whitespace-nowrap">
                                            <button
                                                type="button"
                                                (click)="openLiveSignIn(project, $event)"
                                                [attr.title]="t('smartAccessProjects.list.openLiveSignIn')"
                                                class="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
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
                                                class="inline-flex min-h-[30px] items-center rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                                            >
                                                {{ t('smartAccessProjects.list.seeLogs') }}
                                            </button>

                                            <button
                                                type="button"
                                                (click)="openProject(project, $event)"
                                                class="inline-flex min-h-[30px] items-center rounded-lg bg-zinc-950 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                                            >
                                                {{ t('smartAccessProjects.list.edit') }}
                                            </button>

                                            <button
                                                type="button"
                                                mat-icon-button
                                                class="!h-8 !w-8 !p-0 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                                                [matMenuTriggerFor]="tableMenu"
                                                (click)="$event.stopPropagation()"
                                                [attr.aria-label]="t('smartAccessProjects.list.moreActions')"
                                            >
                                                <mat-icon
                                                    aria-hidden="true"
                                                    class="!h-4 !w-4 !text-[18px]"
                                                    svgIcon="heroicons_outline:ellipsis-vertical"
                                                ></mat-icon>
                                            </button>
                                            <mat-menu #tableMenu="matMenu">
                                                <button
                                                    mat-menu-item
                                                    type="button"
                                                    (click)="openLiveSignIn(project, $event)"
                                                >
                                                    <mat-icon
                                                        class="menu-item-icon"
                                                        svgIcon="heroicons_outline:arrow-top-right-on-square"
                                                    ></mat-icon>
                                                    <span>{{ t('smartAccessProjects.list.menuLiveSignIn') }}</span>
                                                </button>
                                                <button
                                                    mat-menu-item
                                                    type="button"
                                                    (click)="copyLiveSignInUrl(project, $event)"
                                                >
                                                    <mat-icon
                                                        class="menu-item-icon"
                                                        svgIcon="heroicons_outline:link"
                                                    ></mat-icon>
                                                    <span>{{ t('smartAccessProjects.list.copySignInLink') }}</span>
                                                </button>
                                                <button
                                                    mat-menu-item
                                                    type="button"
                                                    (click)="gotoSetup(project, 1, $event)"
                                                >
                                                    <mat-icon
                                                        class="menu-item-icon"
                                                        svgIcon="heroicons_outline:key"
                                                    ></mat-icon>
                                                    <span>{{ t('smartAccessProjects.list.loginMethods') }}</span>
                                                </button>
                                                <button
                                                    mat-menu-item
                                                    type="button"
                                                    (click)="gotoSetup(project, 2, $event)"
                                                >
                                                    <mat-icon
                                                        class="menu-item-icon"
                                                        svgIcon="heroicons_outline:shield-check"
                                                    ></mat-icon>
                                                    <span>{{ t('smartAccessProjects.list.whitelistConnect') }}</span>
                                                </button>
                                                <button
                                                    mat-menu-item
                                                    type="button"
                                                    (click)="gotoSetup(project, 3, $event)"
                                                >
                                                    <mat-icon
                                                        class="menu-item-icon"
                                                        svgIcon="heroicons_outline:paint-brush"
                                                    ></mat-icon>
                                                    <span>{{ t('smartAccessProjects.list.brandUi') }}</span>
                                                </button>
                                                <button
                                                    mat-menu-item
                                                    type="button"
                                                    (click)="openProject(project, $event)"
                                                >
                                                    <span>{{ t('smartAccessProjects.list.menuEdit') }}</span>
                                                </button>
                                                <button
                                                    mat-menu-item
                                                    type="button"
                                                    (click)="openRecords(project, $event)"
                                                >
                                                    <span>{{ t('smartAccessProjects.list.menuRecords') }}</span>
                                                </button>
                                                <button
                                                    mat-menu-item
                                                    type="button"
                                                    (click)="openStaff(project, $event)"
                                                >
                                                    <span>{{ t('smartAccessProjects.list.menuStaff') }}</span>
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
`, styles: ['/* src/app/modules/smart-access/projects/project-list/access-project-list.component.scss */\n:host {\n  display: block;\n}\n.projects-tablist {\n  display: flex;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.projects-tablist::-webkit-scrollbar {\n  display: none;\n}\n.projects-tab {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 0 0 auto;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  background: transparent;\n  border: 0;\n  cursor: pointer;\n  transition: color 150ms ease;\n}\n.projects-tab::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.projects-tab:hover {\n  color: rgb(9, 9, 11);\n}\n.projects-tab:focus-visible {\n  outline: 2px solid #09090b;\n  outline-offset: -2px;\n  border-radius: 0.375rem;\n}\n.projects-tab[aria-selected=true] {\n  color: rgb(9, 9, 11);\n  font-weight: 600;\n}\n.projects-tab[aria-selected=true]::after {\n  background-color: #09090b;\n}\n:host-context(.dark) .projects-tab {\n  color: rgb(161, 161, 170);\n}\n:host-context(.dark) .projects-tab:hover {\n  color: rgb(250, 250, 250);\n}\n:host-context(.dark) .projects-tab:focus-visible {\n  outline-color: #fafafa;\n}\n:host-context(.dark) .projects-tab[aria-selected=true] {\n  color: rgb(255, 255, 255);\n}\n:host-context(.dark) .projects-tab[aria-selected=true]::after {\n  background-color: #fafafa;\n}\n.view-toggle-btn {\n  color: rgb(113, 113, 122);\n  background: transparent;\n  border: 0;\n  cursor: pointer;\n}\n.view-toggle-btn:hover {\n  color: rgb(24, 24, 27);\n}\n.view-toggle-btn:focus-visible {\n  outline: 2px solid #09090b;\n  outline-offset: 1px;\n}\n.view-toggle-btn[aria-pressed=true] {\n  background-color: rgb(9, 9, 11);\n  color: #ffffff;\n}\n:host-context(.dark) .view-toggle-btn {\n  color: rgb(161, 161, 170);\n}\n:host-context(.dark) .view-toggle-btn:hover {\n  color: rgb(250, 250, 250);\n}\n:host-context(.dark) .view-toggle-btn:focus-visible {\n  outline-color: #fafafa;\n}\n:host-context(.dark) .view-toggle-btn[aria-pressed=true] {\n  background-color: #ffffff;\n  color: rgb(9, 9, 11);\n}\n.projects-table-wrap {\n  container-type: inline-size;\n  overscroll-behavior-x: contain;\n}\n.projects-table-wrap:focus-visible {\n  outline: 2px solid #09090b;\n  outline-offset: -2px;\n}\n:host-context(.dark) .projects-table-wrap:focus-visible {\n  outline-color: #fafafa;\n}\n.projects-table {\n  border-collapse: separate;\n  border-spacing: 0;\n}\n.projects-table thead th {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 2;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  white-space: nowrap;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.9);\n  background-color: rgba(250, 250, 250, 0.96);\n  backdrop-filter: blur(8px);\n  color: rgb(113, 113, 122);\n}\n.projects-table tbody th,\n.projects-table tbody td {\n  padding: 0.85rem 0.875rem;\n  vertical-align: middle;\n  border-bottom: 1px solid rgb(244, 244, 245);\n}\n.projects-table tbody tr:last-child th,\n.projects-table tbody tr:last-child td {\n  border-bottom: none;\n}\n:host-context(.dark) .projects-table thead th {\n  border-bottom-color: rgb(39, 39, 42);\n  background-color: rgba(24, 24, 27, 0.96);\n  color: rgb(161, 161, 170);\n}\n:host-context(.dark) .projects-table tbody th,\n:host-context(.dark) .projects-table tbody td {\n  border-bottom-color: rgba(39, 39, 42, 0.8);\n}\n.project-status-toggle {\n  transform: scale(0.85);\n  transform-origin: left center;\n}\n.menu-item-icon {\n  width: 1.1rem !important;\n  height: 1.1rem !important;\n  font-size: 1.1rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: rgb(113, 113, 122);\n}\n:host-context(.dark) .menu-item-icon {\n  color: rgb(161, 161, 170);\n}\n@media (prefers-reduced-motion: reduce) {\n  .projects-tab,\n  .projects-tab::after,\n  .project-card,\n  .view-toggle-btn {\n    transition: none !important;\n  }\n}\n/*# sourceMappingURL=access-project-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessProjectListComponent, { className: "AccessProjectListComponent", filePath: "src/app/modules/smart-access/projects/project-list/access-project-list.component.ts", lineNumber: 58 });
})();
export {
  AccessProjectListComponent
};
//# sourceMappingURL=chunk-XGXJEOCW.js.map
