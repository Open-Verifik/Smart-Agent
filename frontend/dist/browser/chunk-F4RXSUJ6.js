import {
  SmartLinkProjectDeleteDialogComponent
} from "./chunk-UGI2CWZB.js";
import {
  SmartLinksService
} from "./chunk-OBBI2TV7.js";
import {
  require_browser
} from "./chunk-NN4S4CSJ.js";
import {
  AuthRequiredGateService
} from "./chunk-SJGNYDR4.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-B7ZHSHY5.js";
import {
  MatDivider,
  MatDividerModule
} from "./chunk-WXJWPVGL.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-PVNAGTAY.js";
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
import "./chunk-KYSZ2X3I.js";
import "./chunk-CZGV5BIJ.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-BMRKNOZU.js";
import "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel,
  MatPrefix
} from "./chunk-CF4IDGAL.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-HJZ4SAGZ.js";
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
import "./chunk-E7WJJ6NH.js";
import {
  MatDialog,
  MatDialogModule
} from "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatButtonModule,
  MatIconButton
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  NgClass,
  ViewChild,
  computed,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  switchMap,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵqueryRefresh,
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
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-H6CGBOPK.js";
import {
  __spreadProps,
  __spreadValues,
  __toESM
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-links/project-list/smart-link-project-list.component.ts
var import_qrcode = __toESM(require_browser());
var _c0 = ["mintDialog"];
var _c1 = (a0, a1) => ({ channel: a0, recipient: a1 });
var _c2 = (a0, a1, a2) => ({ channel: a0, recipient: a1, reason: a2 });
var _forTrack0 = ($index, $item) => $item._id;
function SmartLinkProjectListComponent_ng_container_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.projects().length, " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_28_button_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_button_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createNew());
    });
    \u0275\u0275elementStart(1, "mat-icon", 32);
    \u0275\u0275text(2, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.createCta"));
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SmartLinkProjectListComponent_ng_container_0_Conditional_28_button_0_Template, 5, 1, "button", 30);
  }
  if (rf & 2) {
    \u0275\u0275property("hasStaffPermission", "smartLinks.create");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 33);
    \u0275\u0275element(2, "mat-icon", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 36);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 37)(8, "button", 38);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.promptSignIn());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 39);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createNew());
    });
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.emptyTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.emptySubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.signInCta"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.createCta"), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275element(1, "mat-progress-spinner", 40);
    \u0275\u0275elementEnd();
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 41);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_33_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loadProjects());
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.error());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.actions.retry"), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_34_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 44);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_34_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createNew());
    });
    \u0275\u0275element(1, "mat-icon", 45);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.createCta"));
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 33);
    \u0275\u0275element(2, "mat-icon", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 36);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SmartLinkProjectListComponent_ng_container_0_Conditional_34_button_7_Template, 4, 1, "button", 43);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.emptyTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.emptySubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("hasStaffPermission", "smartLinks.create");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_35_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 46)(1, "mat-form-field", 50)(2, "mat-icon", 51);
    \u0275\u0275text(3, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 52);
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_Conditional_0_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.searchTerm.set($event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.searchTerm())("placeholder", t_r4("smartLinks.list.searchPlaceholder"));
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_35_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createNew());
    });
    \u0275\u0275elementStart(1, "div", 54);
    \u0275\u0275element(2, "mat-icon", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 56)(4, "h2", 57);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 58);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 59);
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "span", 60);
    \u0275\u0275text(11, "\u203A");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275attribute("aria-label", t_r4("smartLinks.list.createCta"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.createCta"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.newProjectSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.createCta"), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 64);
  }
  if (rf & 2) {
    const project_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r11.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275element(1, "mat-icon", 96);
    \u0275\u0275elementEnd();
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 72);
    \u0275\u0275element(1, "span", 97);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tb_r12 = ctx;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", tb_r12.color || "#6366f1");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tb_r12.name, " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_button_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 98);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_button_38_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const project_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDeleteHubDialog(project_r11, $event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 99);
    \u0275\u0275text(2, "delete_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.actions.deleteHub"));
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 100);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Conditional_39_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "code", 101);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 102);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Conditional_39_Template_button_click_3_listener($event) {
      \u0275\u0275restoreView(_r14);
      const project_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyPublicUrl(project_r11, $event));
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const project_r11 = \u0275\u0275nextContext().$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartLinks.actions.copyUrl"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copiedProjectId() === project_r11._id ? "check" : "content_copy");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "article", 61);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_article_click_1_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDetail(project_r11, $event));
    });
    \u0275\u0275elementStart(2, "div", 62)(3, "div", 63);
    \u0275\u0275template(4, SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Conditional_4_Template, 1, 1, "img", 64)(5, SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Conditional_5_Template, 2, 0, "div", 65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 66)(7, "h2", 67);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 68)(10, "span", 69);
    \u0275\u0275element(11, "span", 70);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-slide-toggle", 71);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_mat_slide_toggle_click_13_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_mat_slide_toggle_change_13_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onFlowStatusToggle($event, project_r11));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Conditional_14_Template, 3, 3, "span", 72);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 73);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_15_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(16, "mat-icon", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-menu", null, 1)(19, "button", 75);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_19_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.mintTestLink(project_r11, $event));
    });
    \u0275\u0275element(20, "mat-icon", 76);
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 75);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_23_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openLiveLink(project_r11, $event));
    });
    \u0275\u0275element(24, "mat-icon", 77);
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 75);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_27_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyPublicUrl(project_r11, $event));
    });
    \u0275\u0275element(28, "mat-icon", 78);
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 75);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_31_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r11, 0, $event));
    });
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 75);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_33_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDetail(project_r11, $event));
    });
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "button", 75);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_35_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSessions(project_r11, $event));
    });
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "mat-divider");
    \u0275\u0275template(38, SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_button_38_Template, 5, 1, "button", 79);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(39, SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Conditional_39_Template, 6, 3, "div", 80);
    \u0275\u0275elementStart(40, "div", 81);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_div_click_40_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(41, "button", 82);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_41_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r11, 1, $event));
    });
    \u0275\u0275element(42, "mat-icon", 83);
    \u0275\u0275elementStart(43, "span", 84);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "span", 85);
    \u0275\u0275text(46, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "button", 82);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_47_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r11, 2, $event));
    });
    \u0275\u0275element(48, "mat-icon", 86);
    \u0275\u0275elementStart(49, "span", 84);
    \u0275\u0275text(50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "span", 85);
    \u0275\u0275text(52, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "button", 87);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_53_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r11, 3, $event));
    });
    \u0275\u0275element(54, "mat-icon", 88);
    \u0275\u0275elementStart(55, "span", 84);
    \u0275\u0275text(56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "span", 85);
    \u0275\u0275text(58, "\u203A");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "div", 89);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "div", 90);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_div_click_61_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(62, "button", 91);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_62_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openLiveLink(project_r11, $event));
    });
    \u0275\u0275element(63, "mat-icon", 92);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "div", 93)(66, "button", 94);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_66_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r11, 0, $event));
    });
    \u0275\u0275text(67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "button", 95);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template_button_click_68_listener($event) {
      const project_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDetail(project_r11, $event));
    });
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_22_0;
    let tmp_32_0;
    const project_r11 = ctx.$implicit;
    const projectMenu_r15 = \u0275\u0275reference(18);
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const flow_r16 = ctx_r1.flowOf(project_r11);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((project_r11.branding == null ? null : project_r11.branding.logo) ? 4 : 5);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(project_r11.name || project_r11._id);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pill-on", !ctx_r1.isDraftFlow(flow_r16))("pill-off", ctx_r1.isDraftFlow(flow_r16));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isDraftFlow(flow_r16) ? t_r4("smartAccessProjects.list.draft") : t_r4("smartAccessProjects.list.active"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", !ctx_r1.isDraftFlow(flow_r16));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_22_0 = ctx_r1.teamBadge(project_r11)) ? 14 : -1, tmp_22_0);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", projectMenu_r15);
    \u0275\u0275attribute("aria-label", t_r4("smartAccessProjects.list.moreActions"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.mintTest"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.openLive"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.actions.copyUrl"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.setup"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.openHub"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.sessions.viewAllBtn"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("hasStaffPermission", "smartLinks.delete");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_32_0 = ctx_r1.publicUrl(project_r11)) ? 39 : -1, tmp_32_0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartLinks.setup.steps.s1"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartLinks.setup.steps.s2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", t_r4("smartLinks.setup.steps.s3"), " \xB7 ", ctx_r1.styleLabel(flow_r16), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", t_r4("smartAccessProjects.updated"), ": ", ctx_r1.formatUpdated(project_r11.updatedAt), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.openLive"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.setup"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.openHub"), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SmartLinkProjectListComponent_ng_container_0_Conditional_35_Conditional_0_Template, 5, 2, "div", 46);
    \u0275\u0275elementStart(1, "div", 47);
    \u0275\u0275template(2, SmartLinkProjectListComponent_ng_container_0_Conditional_35_button_2_Template, 12, 4, "button", 48);
    \u0275\u0275repeaterCreate(3, SmartLinkProjectListComponent_ng_container_0_Conditional_35_For_4_Template, 70, 28, "article", 49, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.projects().length > 3 ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasStaffPermission", "smartLinks.create");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredProjects());
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_36_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 109)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 131);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_36_Conditional_11_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(4);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintSendCountryCode, $event) || (ctx_r1.mintSendCountryCode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.dialogs.countryCodeLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintSendCountryCode);
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 119)(1, "mat-form-field", 109)(2, "mat-label");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-select", 126);
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_36_Template_mat_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onMintSendChannelChanged($event));
    });
    \u0275\u0275elementStart(5, "mat-option", 127);
    \u0275\u0275text(6, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-option", 128);
    \u0275\u0275text(8, "WhatsApp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-option", 129);
    \u0275\u0275text(10, "SMS");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(11, SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_36_Conditional_11_Template, 4, 2, "mat-form-field", 109);
    \u0275\u0275elementStart(12, "mat-form-field", 109)(13, "mat-label");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 130);
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_36_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onMintSendRecipientInput($event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartLinks.dispatch.channel"));
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.mintSendChannel);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r1.mintSendChannel !== "email" ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("sm:col-span-2", ctx_r1.mintSendChannel !== "email");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.dispatch.recipient"));
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.mintSendRecipient)("placeholder", ctx_r1.mintSendChannel === "email" ? "user@company.com" : "3001234567");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 123);
    \u0275\u0275element(1, "mat-progress-spinner", 132);
    \u0275\u0275elementStart(2, "p", 133);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.mintModal.minting"), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 124);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.mintError(), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_45_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 134)(1, "mat-icon", 143);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 144);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const disp_r21 = ctx;
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275property("ngClass", disp_r21.status === "sent" ? "border-emerald-200/90 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200" : "border-rose-200/90 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", disp_r21.status === "sent" ? "check_circle" : "error_outline", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", disp_r21.status === "sent" ? t_r4("smartLinks.mintModal.deliverySent", \u0275\u0275pureFunction2(3, _c1, disp_r21.channel, disp_r21.recipient)) : t_r4("smartLinks.mintModal.deliveryFailed", \u0275\u0275pureFunction3(6, _c2, disp_r21.channel, disp_r21.recipient, disp_r21.errorMessage || "dispatch_failed")), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 125);
    \u0275\u0275template(1, SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_45_Conditional_1_Template, 5, 10, "div", 134);
    \u0275\u0275element(2, "img", 135);
    \u0275\u0275elementStart(3, "div", 136)(4, "span", 137);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 138)(7, "code", 139);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 107);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_45_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue(ctx_r1.mintedSession().url));
    });
    \u0275\u0275elementStart(10, "mat-icon");
    \u0275\u0275text(11, "content_copy");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "div", 140)(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementStart(15, "strong", 141);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "a", 142);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.mintDispatchResult()) ? 1 : -1, tmp_5_0);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.mintedSession().qrDataUrl || ctx_r1.staticQrDataUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.mintModal.signedUrl"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.mintedSession().url, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartLinks.actions.copy"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.mintModal.shortCode"), ": ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.mintedSession().shortCode);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.mintedSession().url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.openLive"), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 103)(2, "div")(3, "span", 104);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2", 105);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 106);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 107);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeMintModal());
    });
    \u0275\u0275elementStart(10, "mat-icon");
    \u0275\u0275text(11, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 108)(13, "mat-form-field", 109)(14, "mat-label");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 110);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintEmail, $event) || (ctx_r1.mintEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Template_input_ngModelChange_16_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMintPrefillChanged());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "mat-form-field", 109)(18, "mat-label");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "input", 111);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintPhone, $event) || (ctx_r1.mintPhone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Template_input_ngModelChange_20_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMintPrefillChanged());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 112)(22, "div", 15)(23, "p", 113);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 114);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "mat-slide-toggle", 115);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Template_mat_slide_toggle_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintRequireDocument, $event) || (ctx_r1.mintRequireDocument = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Template_mat_slide_toggle_change_27_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMintRequireDocToggle());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 116)(29, "div", 117)(30, "div", 15)(31, "p", 113);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "p", 114);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "mat-slide-toggle", 118);
    \u0275\u0275listener("change", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Template_mat_slide_toggle_change_35_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMintSendToggleChanged($event.checked));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(36, SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_36_Template, 16, 8, "div", 119);
    \u0275\u0275elementStart(37, "div", 120)(38, "button", 121);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_38_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.regenerateTestLink());
    });
    \u0275\u0275elementStart(39, "mat-icon", 122);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span");
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(43, SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_43_Template, 4, 1, "div", 123)(44, SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_44_Template, 2, 1, "div", 124)(45, SmartLinkProjectListComponent_ng_container_0_Conditional_38_Conditional_45_Template, 19, 9, "div", 125);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.badge"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.mintModal.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.mintTargetProject().name);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("close"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.prefillEmail"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintEmail);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.prefillPhone"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintPhone);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.detail.requireDocumentLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.mintModal.requireDocHint"), " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintRequireDocument);
    \u0275\u0275property("disabled", ctx_r1.mintLoading());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.mintModal.sendImmediatelyLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.mintModal.sendImmediatelyHint"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.mintSendImmediately)("disabled", ctx_r1.mintLoading());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mintSendImmediately ? 36 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.mintLoading());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.mintSendImmediately ? "send" : "autorenew", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.mintSendImmediately ? t_r4("smartLinks.mintModal.generateAndSendBtn") : t_r4("smartLinks.mintModal.regenerateBtn"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mintLoading() ? 43 : ctx_r1.mintError() ? 44 : ctx_r1.mintedSession() ? 45 : -1);
  }
}
function SmartLinkProjectListComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 3)(2, "header", 4)(3, "div", 5)(4, "nav", 6)(5, "a", 7);
    \u0275\u0275text(6, " Verifik ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 8);
    \u0275\u0275text(8, " chevron_right ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 9);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-icon", 8);
    \u0275\u0275text(12, " chevron_right ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 10);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 11)(16, "div", 12)(17, "div", 13);
    \u0275\u0275element(18, "mat-icon", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 15)(20, "div", 16)(21, "h1", 17);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, SmartLinkProjectListComponent_ng_container_0_Conditional_23_Template, 2, 1, "span", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p", 19);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 20)(27, "app-team-filter-select", 21);
    \u0275\u0275listener("valueChange", function SmartLinkProjectListComponent_ng_container_0_Template_app_team_filter_select_valueChange_27_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onTeamFilterChange($event));
    })("teamsLoaded", function SmartLinkProjectListComponent_ng_container_0_Template_app_team_filter_select_teamsLoaded_27_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.availableTeams.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, SmartLinkProjectListComponent_ng_container_0_Conditional_28_Template, 1, 1, "button", 22);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(29, "main", 23)(30, "div", 24);
    \u0275\u0275template(31, SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template, 12, 4, "div", 25)(32, SmartLinkProjectListComponent_ng_container_0_Conditional_32_Template, 2, 0, "div", 26)(33, SmartLinkProjectListComponent_ng_container_0_Conditional_33_Template, 5, 2, "div", 27)(34, SmartLinkProjectListComponent_ng_container_0_Conditional_34_Template, 8, 3, "div", 25)(35, SmartLinkProjectListComponent_ng_container_0_Conditional_35_Template, 5, 2);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "dialog", 28, 0);
    \u0275\u0275listener("close", function SmartLinkProjectListComponent_ng_container_0_Template_dialog_close_36_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMintDialogClosed());
    })("click", function SmartLinkProjectListComponent_ng_container_0_Template_dialog_click_36_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMintDialogBackdropClick($event));
    });
    \u0275\u0275template(38, SmartLinkProjectListComponent_ng_container_0_Conditional_38_Template, 46, 21, "div", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(t_r4("nav.smart_links"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.title"), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isAuthenticated() && !ctx_r1.loading() && ctx_r1.projects().length > 0 ? 23 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.selectedTeam());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isAuthenticated() ? 28 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r1.isAuthenticated() ? 31 : ctx_r1.loading() ? 32 : ctx_r1.error() ? 33 : ctx_r1.projects().length === 0 ? 34 : 35);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r1.mintModalOpen() && ctx_r1.mintTargetProject() ? 38 : -1);
  }
}
var SmartLinkProjectListComponent = class _SmartLinkProjectListComponent {
  constructor() {
    this._service = inject(SmartLinksService);
    this._dialog = inject(MatDialog);
    this._clipboard = inject(Clipboard);
    this._router = inject(Router);
    this._authGate = inject(AuthRequiredGateService);
    this._transloco = inject(TranslocoService);
    this._snack = inject(MatSnackBar);
    this._cdr = inject(ChangeDetectorRef);
    this.projects = signal([]);
    this.loading = signal(false);
    this.isAuthenticated = signal(false);
    this.searchTerm = signal("");
    this.selectedTeam = signal("");
    this.availableTeams = signal([]);
    this.error = signal(null);
    this.copiedProjectId = signal(null);
    this.mintModalOpen = signal(false);
    this.mintLoading = signal(false);
    this.mintError = signal(null);
    this.mintTargetProject = signal(null);
    this.mintedSession = signal(null);
    this.mintDispatchResult = signal(null);
    this.staticQrDataUrl = signal("");
    this.mintRequireDocument = false;
    this.mintEmail = "";
    this.mintPhone = "";
    this.mintSendImmediately = false;
    this.mintSendChannel = "email";
    this.mintSendRecipient = "";
    this.mintSendCountryCode = "+1";
    this._mintSendRecipientEdited = false;
    this.filteredProjects = computed(() => {
      const q = this.searchTerm().trim().toLowerCase();
      const items = this.projects();
      if (!q)
        return items;
      return items.filter((p) => {
        const flow = this._service.extractSmartLinkFlow(p);
        return (p.name || "").toLowerCase().includes(q) || (flow?.slug || "").toLowerCase().includes(q) || (p._id || "").toLowerCase().includes(q);
      });
    });
  }
  onTeamFilterChange(teamId) {
    this.selectedTeam.set(teamId || "");
    this.loadProjects();
  }
  teamBadge(project) {
    return extractProjectTeam(project.team, this.availableTeams());
  }
  ngOnInit() {
    const hasToken = typeof localStorage !== "undefined" && Boolean(localStorage.getItem("accessToken"));
    this.isAuthenticated.set(hasToken);
    if (hasToken) {
      this.loadProjects();
    }
  }
  promptSignIn() {
    this._authGate.runWithAuthOrDialog({
      onAuthenticated: () => {
        this.isAuthenticated.set(true);
        this.loadProjects();
      },
      panelClass: "auth-required-dialog"
    });
  }
  loadProjects() {
    this.loading.set(true);
    this.error.set(null);
    const team = this.selectedTeam() || void 0;
    this._service.listSmartLinkProjects(team).subscribe({
      next: (rows) => {
        this.projects.set(rows);
        this.loading.set(false);
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.error.set(err?.error?.message || this._transloco.translate("smartLinks.list.loadError"));
        this.loading.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  createNew() {
    void this._router.navigate(["/smart-links/projects/new/setup/0"]);
  }
  openDetail(project, event) {
    event?.stopPropagation();
    if (!project._id)
      return;
    void this._router.navigate(["/smart-links/projects", project._id]);
  }
  openSessions(project, event) {
    event?.stopPropagation();
    if (!project._id)
      return;
    void this._router.navigate(["/smart-links/projects", project._id, "sessions"]);
  }
  openSetup(project, step = 0, event) {
    event?.stopPropagation();
    if (!project._id)
      return;
    void this._router.navigate(["/smart-links/projects", project._id, "setup", step]);
  }
  publicUrl(project) {
    return this._service.buildPublicLinkUrl(project);
  }
  openLiveLink(project, event) {
    event?.stopPropagation();
    const url = this.publicUrl(project);
    if (!url || typeof window === "undefined")
      return;
    window.open(url, "_blank", "noopener,noreferrer");
  }
  flowOf(project) {
    return this._service.extractSmartLinkFlow(project);
  }
  isDraftFlow(flow) {
    return !flow?.status || flow.status === "draft" || flow.status === "paused";
  }
  styleLabel(flow) {
    const s = `${flow?.onboardingSettings?.verifyStyle || "a"}`.toUpperCase();
    return `Style ${s}`;
  }
  formatUpdated(date) {
    if (!date)
      return "-";
    const parsed = DateTime.fromISO(date);
    return parsed.isValid ? parsed.toFormat("MMM dd, yyyy") : "-";
  }
  onFlowStatusToggle(event, project) {
    const flow = this.flowOf(project);
    if (!project._id || !flow) {
      event.source.checked = !event.source.checked;
      return;
    }
    const nextStatus = event.checked ? "active" : "draft";
    const updated = __spreadProps(__spreadValues({}, project), {
      status: nextStatus,
      projectFlows: [__spreadProps(__spreadValues({}, flow), { status: nextStatus })]
    });
    this._service.updateSmartLinkProject(project._id, updated).subscribe({
      next: (saved) => {
        const populatedFlow = this._service.extractSmartLinkFlow(saved);
        const merged = __spreadProps(__spreadValues(__spreadValues({}, project), saved || {}), {
          status: nextStatus,
          projectFlows: [populatedFlow || __spreadProps(__spreadValues({}, flow), { status: nextStatus })]
        });
        this.projects.update((list) => list.map((p) => p._id === project._id ? merged : p));
        this._cdr.markForCheck();
      },
      error: () => {
        event.source.checked = !event.checked;
        this._cdr.markForCheck();
      }
    });
  }
  copyPublicUrl(project, event) {
    event?.stopPropagation();
    const url = this.publicUrl(project);
    if (!url)
      return;
    this._clipboard.copy(url);
    this.copiedProjectId.set(project._id || null);
    this._snack.open(this._transloco.translate("smartLinks.actions.copied"), void 0, { duration: 1800 });
    setTimeout(() => {
      if (this.copiedProjectId() === project._id) {
        this.copiedProjectId.set(null);
        this._cdr.markForCheck();
      }
    }, 2e3);
  }
  openDeleteHubDialog(project, event) {
    event?.stopPropagation();
    if (!project._id)
      return;
    const ref = this._dialog.open(SmartLinkProjectDeleteDialogComponent, {
      width: "460px",
      maxWidth: "95vw",
      data: { project }
    });
    ref.afterClosed().subscribe((res) => {
      if (res?.deleted) {
        this.projects.update((list) => list.filter((p) => p._id !== project._id));
        this._snack.open(this._transloco.translate("smartLinks.dialogs.deleteHubToast"), void 0, { duration: 2400 });
        this._cdr.markForCheck();
      }
    });
  }
  mintTestLink(project, event) {
    event?.stopPropagation();
    if (!project._id)
      return;
    this.mintTargetProject.set(project);
    this.mintModalOpen.set(true);
    this.mintRequireDocument = false;
    this.mintEmail = "";
    this.mintPhone = "";
    this.mintSendImmediately = false;
    this.mintSendChannel = "email";
    this.mintSendRecipient = "";
    this.mintSendCountryCode = "+1";
    this._mintSendRecipientEdited = false;
    this.mintDispatchResult.set(null);
    this.staticQrDataUrl.set("");
    this._cdr.detectChanges();
    const dialogEl = this.mintDialog?.nativeElement;
    if (dialogEl && !dialogEl.open) {
      dialogEl.showModal();
    }
    const pub = this.publicUrl(project);
    if (pub) {
      void import_qrcode.default.toDataURL(pub, { margin: 1, width: 220 }).then((url) => {
        this.staticQrDataUrl.set(url);
        this._cdr.markForCheck();
      });
    }
    this.regenerateTestLink();
  }
  onMintPrefillChanged() {
    if (this._mintSendRecipientEdited)
      return;
    this.mintSendRecipient = this.mintSendChannel === "email" ? this.mintEmail.trim() : this.mintPhone.trim();
  }
  onMintSendToggleChanged(checked) {
    this.mintSendImmediately = checked;
    this.mintError.set(null);
    if (checked && !this._mintSendRecipientEdited) {
      if (!this.mintEmail.trim() && this.mintPhone.trim()) {
        this.mintSendChannel = "whatsapp";
        this.mintSendRecipient = this.mintPhone.trim();
      } else {
        this.mintSendChannel = "email";
        this.mintSendRecipient = this.mintEmail.trim();
      }
    }
  }
  onMintSendChannelChanged(next) {
    this.mintSendChannel = next;
    this.mintError.set(null);
    if (!this._mintSendRecipientEdited) {
      this.mintSendRecipient = next === "email" ? this.mintEmail.trim() : this.mintPhone.trim();
    }
  }
  onMintSendRecipientInput(value) {
    this.mintSendRecipient = value;
    this._mintSendRecipientEdited = Boolean(value.trim());
  }
  onMintRequireDocToggle() {
    if (!this.mintSendImmediately) {
      this.regenerateTestLink();
    }
  }
  regenerateTestLink() {
    const project = this.mintTargetProject();
    if (!project?._id || this.mintLoading())
      return;
    const cleanRecipient = this.mintSendRecipient.trim();
    if (this.mintSendImmediately && !cleanRecipient) {
      this.mintError.set(this._transloco.translate("smartLinks.mintModal.sendRecipientRequired"));
      this._cdr.markForCheck();
      return;
    }
    this.mintLoading.set(true);
    this.mintError.set(null);
    this.mintedSession.set(null);
    this.mintDispatchResult.set(null);
    this._cdr.markForCheck();
    const email = this.mintEmail.trim() || void 0;
    const phone = this.mintPhone.trim() || void 0;
    const cleanCountryCode = phone && !phone.startsWith("+") ? this.mintSendCountryCode.trim() || "+1" : void 0;
    this._service.createSession(project._id, {
      email,
      phone,
      countryCode: cleanCountryCode,
      requireDocument: Boolean(this.mintRequireDocument),
      createdByChannel: "portal",
      externalRefId: `test-${Date.now()}`
    }).pipe(switchMap((session) => {
      if (!this.mintSendImmediately) {
        return of({ session, dispatch: null });
      }
      return this._service.resendSession(session.sessionId, {
        send: true,
        channel: this.mintSendChannel,
        recipient: cleanRecipient,
        countryCode: this.mintSendChannel === "email" ? void 0 : this.mintSendCountryCode.trim() || "+1"
      }).pipe(map((resend) => ({
        session: __spreadProps(__spreadValues({}, session), {
          url: resend.url || session.url,
          qrDataUrl: resend.qrDataUrl || session.qrDataUrl,
          expiresAt: resend.expiresAt || session.expiresAt,
          state: resend.state || session.state
        }),
        dispatch: resend.dispatch ?? null
      })));
    })).subscribe({
      next: ({ session, dispatch }) => {
        this.mintedSession.set(session);
        this.mintDispatchResult.set(dispatch);
        this.mintLoading.set(false);
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.mintError.set(err?.error?.message || "Unable to generate link");
        this.mintLoading.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  closeMintModal() {
    const dialogEl = this.mintDialog?.nativeElement;
    if (dialogEl?.open) {
      dialogEl.close();
    }
    this.mintModalOpen.set(false);
    this.mintTargetProject.set(null);
    this.mintedSession.set(null);
    this.mintDispatchResult.set(null);
    this._cdr.markForCheck();
  }
  onMintDialogClosed() {
    this.mintModalOpen.set(false);
    this.mintTargetProject.set(null);
    this.mintedSession.set(null);
    this.mintDispatchResult.set(null);
    this._cdr.markForCheck();
  }
  onMintDialogBackdropClick(event) {
    if (event.target === this.mintDialog?.nativeElement) {
      this.closeMintModal();
    }
  }
  copyValue(value) {
    if (!value)
      return;
    this._clipboard.copy(value);
    this._snack.open(this._transloco.translate("smartLinks.actions.copied"), void 0, { duration: 1800 });
  }
  static {
    this.\u0275fac = function SmartLinkProjectListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartLinkProjectListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartLinkProjectListComponent, selectors: [["smart-link-project-list"]], viewQuery: function SmartLinkProjectListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.mintDialog = _t.first);
      }
    }, decls: 1, vars: 0, consts: [["mintDialog", ""], ["projectMenu", "matMenu"], [4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "max-w-6xl", "px-5", "py-5", "md:px-8", "md:py-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-hidden", "true", 1, "!mx-1.5", "!h-4", "!w-4", "!text-[16px]", "text-zinc-400"], [1, "text-zinc-600", "dark:text-zinc-400"], ["aria-current", "page", 1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-center", "gap-3.5"], [1, "flex", "h-11", "w-11", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-900", "text-white", "shadow-xs", "dark:border-zinc-700", "dark:bg-zinc-100", "dark:text-zinc-900"], ["svgIcon", "heroicons_outline:link", 1, "!h-5", "!w-5", "!text-white", "dark:!text-zinc-900"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "m-0", "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "mt-0.5", "mb-0", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], [1, "flex", "shrink-0", "flex-wrap", "items-center", "gap-2.5"], [3, "valueChange", "teamsLoaded", "value"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-7", "md:px-8", "md:py-9"], [1, "mx-auto", "w-full", "max-w-6xl"], [1, "mx-auto", "max-w-xl", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "px-6", "py-11", "text-center", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "justify-center", "py-20"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "border-rose-200/90", "bg-rose-50/90", "px-4", "py-3.5", "text-sm", "text-rose-800", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], ["aria-labelledby", "smartlink-mint-title", 1, "sl-mint-dialog", 3, "close", "click"], [1, "sl-mint-card"], ["type", "button", "class", "sl-btn-primary inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white", 3, "click", 4, "hasStaffPermission"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "mx-auto", "mb-5", "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-100"], ["svgIcon", "heroicons_outline:link", 1, "!h-7", "!w-7"], [1, "m-0", "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mx-auto", "mt-2", "mb-0", "max-w-md", "text-sm", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-6", "flex", "flex-wrap", "justify-center", "gap-3"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[40px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-5", "py-2", "text-sm", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[40px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-5", "py-2", "text-sm", "font-semibold", "text-zinc-800", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], ["diameter", "40", "mode", "indeterminate"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[34px]", "items-center", "rounded-lg", "border", "border-rose-200", "bg-white", "px-3", "text-xs", "font-semibold", "text-rose-700", "transition-colors", "hover:bg-rose-50", "dark:border-rose-800", "dark:bg-zinc-900", "dark:text-rose-200", "dark:hover:bg-rose-950/60", 3, "click"], ["svgIcon", "heroicons_outline:plus-circle", 1, "!h-7", "!w-7"], ["type", "button", "class", "sl-btn-primary mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white", 3, "click", 4, "hasStaffPermission"], ["type", "button", 1, "sl-btn-primary", "mt-6", "inline-flex", "min-h-[42px]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-900", "px-5", "py-2.5", "text-sm", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], ["svgIcon", "heroicons_outline:plus-circle", 1, "!h-4", "!w-4", "!text-white", "dark:!text-zinc-900"], [1, "mb-5", "max-w-md"], [1, "sl-project-grid"], ["type", "button", "class", "card card-create", 3, "click", 4, "hasStaffPermission"], [1, "card"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full"], ["matPrefix", "", 1, "mr-1.5", "text-zinc-400"], ["matInput", "", "type", "search", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", 1, "card", "card-create", 3, "click"], [1, "card-create-icon"], ["svgIcon", "heroicons_outline:plus-circle"], [1, "card-create-copy"], [1, "card-create-title"], [1, "card-create-text"], [1, "card-create-cta"], ["aria-hidden", "true"], [1, "card", 3, "click"], [1, "card-top"], [1, "card-brand"], ["alt", "", 1, "logo", 3, "src"], [1, "logo-fallback"], [1, "card-heading"], [1, "card-title"], [1, "status-row"], [1, "pill"], [1, "pill-dot"], ["color", "primary", 3, "click", "change", "checked"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], ["type", "button", "mat-icon-button", "", 1, "menu-btn", 3, "click", "matMenuTriggerFor"], ["svgIcon", "heroicons_outline:ellipsis-vertical"], ["mat-menu-item", "", "type", "button", 3, "click"], ["svgIcon", "heroicons_outline:qr-code", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:link", 1, "menu-item-icon"], ["mat-menu-item", "", "type", "button", "class", "!text-rose-600 dark:!text-rose-400", 3, "click", 4, "hasStaffPermission"], [1, "slug-strip"], [1, "rows", 3, "click"], ["type", "button", 1, "row", 3, "click"], ["svgIcon", "heroicons_outline:finger-print", 1, "row-ic"], [1, "row-label"], ["aria-hidden", "true", 1, "row-chev"], ["svgIcon", "heroicons_outline:code-bracket", 1, "row-ic"], ["type", "button", 1, "row", "row-last", 3, "click"], ["svgIcon", "heroicons_outline:paint-brush", 1, "row-ic"], [1, "meta", "tabular-nums"], [1, "card-actions", 3, "click"], ["type", "button", 1, "btn-live", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "btn-live-icon"], [1, "card-actions-row"], ["type", "button", 1, "btn-primary", 3, "click"], ["type", "button", 1, "btn-secondary", 3, "click"], ["svgIcon", "heroicons_outline:link"], [1, "h-1.5", "w-1.5", "rounded-full"], ["mat-menu-item", "", "type", "button", 1, "!text-rose-600", "dark:!text-rose-400", 3, "click"], [1, "menu-item-icon", "!text-rose-600", "dark:!text-rose-400"], [1, "slug-strip", 3, "click"], [1, "slug-strip__code"], ["type", "button", 1, "slug-strip__copy", 3, "click"], [1, "sl-mint-card__head"], [1, "sl-mint-card__eyebrow"], ["id", "smartlink-mint-title", 1, "sl-mint-card__title"], [1, "sl-mint-card__sub"], ["mat-icon-button", "", "type", "button", 1, "!text-zinc-500", "hover:!text-zinc-900", "dark:!text-zinc-400", "dark:hover:!text-white", 3, "click"], [1, "mb-3", "grid", "grid-cols-1", "gap-2.5", "sm:grid-cols-2"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "type", "email", "placeholder", "john.doe@company.com", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "3001234567", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], [1, "mb-3", "flex", "items-center", "justify-between", "gap-3", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50", "px-3.5", "py-2.5", "dark:border-zinc-800", "dark:bg-zinc-950/70"], [1, "m-0", "text-xs", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "m-0", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], ["color", "primary", 3, "ngModelChange", "change", "ngModel", "disabled"], [1, "mb-4", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50", "px-3.5", "py-2.5", "dark:border-zinc-800", "dark:bg-zinc-950/70"], [1, "flex", "items-center", "justify-between", "gap-3"], ["color", "primary", 3, "change", "ngModel", "disabled"], [1, "mt-3", "grid", "grid-cols-1", "gap-2.5", "sm:grid-cols-2"], [1, "mt-3", "flex", "justify-end"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[36px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "flex", "flex-col", "items-center", "gap-3", "py-8"], [1, "rounded-xl", "border", "border-rose-200/90", "bg-rose-50", "px-4", "py-3", "text-sm", "text-rose-700", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-300"], [1, "flex", "flex-col", "items-center", "gap-4"], [3, "ngModelChange", "ngModel"], ["value", "email"], ["value", "whatsapp"], ["value", "sms"], ["matInput", "", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel", "placeholder"], ["matInput", "", "placeholder", "+1", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], ["diameter", "32", "mode", "indeterminate"], [1, "m-0", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "w-full", "items-center", "gap-2", "rounded-xl", "border", "px-3", "py-2", "text-xs", "font-medium", 3, "ngClass"], ["alt", "SmartLink QR", 1, "h-44", "w-44", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "p-2", "shadow-xs", "dark:border-zinc-700", 3, "src"], [1, "w-full", "space-y-2"], [1, "block", "text-xs", "font-semibold", "text-zinc-600", "dark:text-zinc-300"], [1, "flex", "items-center", "gap-2", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "px-3", "py-2", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "min-w-0", "flex-1", "break-all", "text-xs", "text-zinc-800", "dark:text-zinc-200"], [1, "flex", "w-full", "items-center", "justify-between", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "font-mono", "text-zinc-900", "dark:text-white"], ["target", "_blank", "rel", "noopener noreferrer", 1, "sl-btn-secondary", "inline-flex", "min-h-[34px]", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "text-xs", "font-semibold", "text-zinc-800", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:hover:bg-zinc-800", 3, "href"], [1, "!h-4", "!w-4", "shrink-0"], [1, "min-w-0", "flex-1", "break-words"]], template: function SmartLinkProjectListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartLinkProjectListComponent_ng_container_0_Template, 39, 9, "ng-container", 2);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      ClipboardModule,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatIconButton,
      MatDialogModule,
      MatDividerModule,
      MatDivider,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatPrefix,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatInput,
      MatMenuModule,
      MatMenu,
      MatMenuItem,
      MatMenuTrigger,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSelectModule,
      MatSelect,
      MatOption,
      MatSlideToggleModule,
      MatSlideToggle,
      MatSnackBarModule,
      TranslocoModule,
      TranslocoDirective,
      HasStaffPermissionDirective,
      TeamFilterSelectComponent
    ], styles: ["\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback), .dark   [_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n.dark[_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #fb7185;\n}\n[_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .card-create-cta[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .record-stepper-btn[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n    min-height: 44px;\n  }\n  button[mat-icon-button][_ngcontent-%COMP%] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.sl-project-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .sl-project-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card[_ngcontent-%COMP%] {\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  border-radius: 1rem;\n  background: #ffffff;\n  padding: 1.15rem 1.2rem 1.05rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.7rem;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  transition:\n    border-color 0.15s ease,\n    box-shadow 0.15s ease,\n    transform 0.15s ease;\n  text-align: left;\n}\n.card[_ngcontent-%COMP%]:hover {\n  border-color: #d4d4d8;\n  box-shadow: 0 4px 14px rgba(9, 9, 11, 0.06);\n}\n.card-create[_ngcontent-%COMP%] {\n  appearance: none;\n  background: #ffffff;\n  border-style: dashed;\n  border-color: #d4d4d8;\n  align-items: stretch;\n  text-align: left;\n  cursor: pointer;\n}\n.card-create[_ngcontent-%COMP%]:hover {\n  border-color: #18181b;\n  background: #fafafa;\n  box-shadow: 0 6px 18px rgba(9, 9, 11, 0.07);\n  transform: translateY(-1px);\n}\n.card-create-icon[_ngcontent-%COMP%] {\n  width: 3.25rem;\n  height: 3.25rem;\n  border-radius: 0.85rem;\n  background: #f4f4f5;\n  border: 1px solid #e4e4e7;\n  color: #18181b;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.card-create-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.7rem;\n  height: 1.7rem;\n  font-size: 1.7rem;\n}\n.card-create-copy[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.card-create-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.025rem;\n  font-weight: 600;\n  letter-spacing: -0.015em;\n  color: #18181b;\n}\n.card-create-text[_ngcontent-%COMP%] {\n  margin: 0.35rem 0 0;\n  color: #71717a;\n  font-size: 0.85rem;\n  line-height: 1.5;\n}\n.card-create-cta[_ngcontent-%COMP%] {\n  margin-top: auto;\n  align-self: flex-end;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.5rem 0.95rem;\n  border-radius: 0.75rem;\n  background: #18181b;\n  color: #ffffff;\n  font-weight: 600;\n  font-size: 0.8rem;\n  white-space: nowrap;\n  transition: background-color 0.15s ease;\n}\n.card-create[_ngcontent-%COMP%]:hover   .card-create-cta[_ngcontent-%COMP%] {\n  background: #27272a;\n}\n.card-top[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 0.7rem;\n  position: relative;\n}\n.card-brand[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.logo[_ngcontent-%COMP%] {\n  width: 3.25rem;\n  height: 3.25rem;\n  border-radius: 0.85rem;\n  border: 1px solid #e4e4e7;\n  background: #fafafa;\n  object-fit: contain;\n  padding: 0.25rem;\n}\n.logo-fallback[_ngcontent-%COMP%] {\n  width: 3.25rem;\n  height: 3.25rem;\n  border-radius: 0.85rem;\n  border: 1px solid #e4e4e7;\n  background: #f4f4f5;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #52525b;\n}\n.card-heading[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.card-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.025rem;\n  font-weight: 600;\n  letter-spacing: -0.015em;\n  color: #18181b;\n  line-height: 1.3;\n}\n.status-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  border-radius: 999px;\n  padding: 0.18rem 0.55rem 0.18rem 0.42rem;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.015em;\n}\n.pill-dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.pill-on[_ngcontent-%COMP%] {\n  border: 1px solid rgba(167, 243, 208, 0.85);\n  background: #ecfdf5;\n  color: #047857;\n}\n.pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: #10b981;\n}\n.pill-off[_ngcontent-%COMP%] {\n  border: 1px solid #e4e4e7;\n  background: #f4f4f5;\n  color: #52525b;\n}\n.pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: #a1a1aa;\n}\n.menu-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin: 0;\n  justify-self: end;\n  align-self: start;\n  color: #52525b;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.menu-item-icon[_ngcontent-%COMP%] {\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  font-size: 1.15rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: #71717a;\n}\n.slug-strip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  background: #fafafa;\n  border: 1px solid #e4e4e7;\n  padding: 0.4rem 0.65rem;\n}\n.slug-strip__code[_ngcontent-%COMP%] {\n  min-width: 0;\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 0.74rem;\n  color: #3f3f46;\n}\n.slug-strip__copy[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  color: #71717a;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  padding: 0.2rem;\n  border-radius: 0.45rem;\n  transition: color 0.15s ease, background-color 0.15s ease;\n}\n.slug-strip__copy[_ngcontent-%COMP%]:hover {\n  color: #18181b;\n  background: #e4e4e7;\n}\n.slug-strip__copy[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.rows[_ngcontent-%COMP%] {\n  border-top: 1px solid #f4f4f5;\n  margin-top: 0.1rem;\n}\n.row[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n  padding: 0.6rem 0.25rem;\n  border: none;\n  border-bottom: 1px solid #f4f4f5;\n  border-radius: 0.5rem;\n  background: transparent;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  color: #18181b;\n  transition: background-color 0.15s ease;\n}\n.row-last[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.row[_ngcontent-%COMP%]:hover {\n  background: #fafafa;\n}\n.row-ic[_ngcontent-%COMP%] {\n  width: 1.1rem;\n  height: 1.1rem;\n  font-size: 1.1rem;\n  color: #71717a;\n  flex-shrink: 0;\n}\n.row-label[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 0.85rem;\n  font-weight: 500;\n}\n.row-chev[_ngcontent-%COMP%] {\n  color: #71717a;\n  font-size: 1.15rem;\n  font-weight: 400;\n  line-height: 1;\n}\n.meta[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  color: #71717a;\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  margin-top: 0.2rem;\n}\n.card-actions-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.btn-live[_ngcontent-%COMP%] {\n  width: 100%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  border-radius: 0.75rem;\n  padding: 0.55rem 0.95rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  white-space: nowrap;\n  cursor: pointer;\n  color: #18181b;\n  background: #fafafa;\n  border: 1px solid #e4e4e7;\n  transition:\n    background-color 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.btn-live[_ngcontent-%COMP%]:hover {\n  background: #f4f4f5;\n  border-color: #d4d4d8;\n  color: #09090b;\n}\n.btn-live-icon[_ngcontent-%COMP%] {\n  width: 1rem !important;\n  height: 1rem !important;\n  font-size: 1rem !important;\n  flex-shrink: 0;\n  color: inherit;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 6rem;\n  border: none;\n  border-radius: 0.75rem;\n  padding: 0.55rem 0.95rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  background: #18181b;\n  color: #ffffff;\n  transition: background-color 0.15s ease;\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: #27272a;\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 6rem;\n  border-radius: 0.75rem;\n  padding: 0.55rem 0.95rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  background: #ffffff;\n  color: #18181b;\n  border: 1px solid #e4e4e7;\n  transition: border-color 0.15s ease, background-color 0.15s ease;\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  border-color: #d4d4d8;\n  background: #fafafa;\n}\n.sl-mint-dialog[_ngcontent-%COMP%] {\n  width: min(92vw, 32rem);\n  max-width: 92vw;\n  max-height: 90dvh;\n  margin: auto;\n  padding: 0;\n  border: 0;\n  border-radius: 1.15rem;\n  background: transparent;\n  overflow: hidden;\n}\n.sl-mint-dialog[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\n.sl-mint-dialog[_ngcontent-%COMP%]::backdrop {\n  background: rgba(9, 9, 11, 0.58);\n  backdrop-filter: blur(2px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n.sl-mint-card[_ngcontent-%COMP%] {\n  max-height: 90dvh;\n  overflow-y: auto;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  border-radius: 1.15rem;\n  background: #ffffff;\n  padding: 1.5rem;\n  box-shadow: 0 24px 48px rgba(9, 9, 11, 0.22);\n}\n.sl-mint-card__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.sl-mint-card__eyebrow[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #2563eb;\n}\n.sl-mint-card__title[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  font-size: 1.125rem;\n  font-weight: 600;\n  letter-spacing: -0.015em;\n  color: #18181b;\n}\n.sl-mint-card__sub[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  font-size: 0.82rem;\n  color: #71717a;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%] {\n  border-color: #27272a;\n  background: rgba(24, 24, 27, 0.9);\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.28);\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%]:hover {\n  border-color: #3f3f46;\n}\n.dark[_nghost-%COMP%]   .card-create[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create[_ngcontent-%COMP%] {\n  background: rgba(24, 24, 27, 0.7);\n  border-color: #3f3f46;\n}\n.dark[_nghost-%COMP%]   .card-create[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .card-create[_ngcontent-%COMP%]:hover {\n  border-color: #a1a1aa;\n  background: #18181b;\n}\n.dark[_nghost-%COMP%]   .card-create-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-icon[_ngcontent-%COMP%] {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #f4f4f5;\n}\n.dark[_nghost-%COMP%]   .card-create-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-title[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .card-create-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-text[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .card-create-cta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-cta[_ngcontent-%COMP%] {\n  background: #f4f4f5;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .card-create[_ngcontent-%COMP%]:hover   .card-create-cta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create[_ngcontent-%COMP%]:hover   .card-create-cta[_ngcontent-%COMP%] {\n  background: #ffffff;\n}\n.dark[_nghost-%COMP%]   .logo[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .logo[_ngcontent-%COMP%] {\n  border-color: #27272a;\n  background: #09090b;\n}\n.dark[_nghost-%COMP%]   .logo-fallback[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .logo-fallback[_ngcontent-%COMP%] {\n  border-color: #27272a;\n  background: #27272a;\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .card-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%] {\n  border-color: rgba(6, 95, 70, 0.7);\n  background: rgba(6, 78, 59, 0.45);\n  color: #6ee7b7;\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: #34d399;\n}\n.dark[_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: #27272a;\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n  border-color: #3f3f46;\n  background: #18181b;\n}\n.dark[_nghost-%COMP%]   .menu-item-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .menu-item-icon[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .slug-strip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .slug-strip[_ngcontent-%COMP%] {\n  background: #09090b;\n  border-color: #27272a;\n}\n.dark[_nghost-%COMP%]   .slug-strip__code[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .slug-strip__code[_ngcontent-%COMP%] {\n  color: #d4d4d8;\n}\n.dark[_nghost-%COMP%]   .slug-strip__copy[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .slug-strip__copy[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .slug-strip__copy[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .slug-strip__copy[_ngcontent-%COMP%]:hover {\n  color: #ffffff;\n  background: #27272a;\n}\n.dark[_nghost-%COMP%]   .rows[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .rows[_ngcontent-%COMP%] {\n  border-top-color: #27272a;\n}\n.dark[_nghost-%COMP%]   .row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row[_ngcontent-%COMP%] {\n  border-bottom-color: #27272a;\n  color: #f4f4f5;\n}\n.dark[_nghost-%COMP%]   .row[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .row[_ngcontent-%COMP%]:hover {\n  background: rgba(39, 39, 42, 0.65);\n}\n.dark[_nghost-%COMP%]   .row-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row-ic[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .row-chev[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row-chev[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%] {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #f4f4f5;\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:hover {\n  background: #3f3f46;\n  border-color: #52525b;\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .btn-primary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: #f4f4f5;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  background: #ffffff;\n}\n.dark[_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: #18181b;\n  color: #f4f4f5;\n  border-color: #3f3f46;\n}\n.dark[_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background: #27272a;\n  border-color: #52525b;\n}\n.dark[_nghost-%COMP%]   .meta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .meta[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .sl-mint-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sl-mint-card[_ngcontent-%COMP%] {\n  color-scheme: dark;\n  border-color: #27272a;\n  background: #18181b;\n}\n.dark[_nghost-%COMP%]   .sl-mint-card__eyebrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sl-mint-card__eyebrow[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .sl-mint-card__title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sl-mint-card__title[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .sl-mint-card__sub[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sl-mint-card__sub[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n/*# sourceMappingURL=smart-link-project-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartLinkProjectListComponent, [{
    type: Component,
    args: [{ selector: "smart-link-project-list", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ClipboardModule,
      RouterModule,
      MatButtonModule,
      MatDialogModule,
      MatDividerModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatMenuModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatSlideToggleModule,
      MatSnackBarModule,
      TranslocoModule,
      HasStaffPermissionDirective,
      TeamFilterSelectComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
        <!-- Unified Monochrome Command Header -->
        <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <div class="mx-auto max-w-6xl px-5 py-5 md:px-8 md:py-6">
                <nav
                    aria-label="Breadcrumb"
                    class="flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400"
                >
                    <a
                        routerLink="/chat"
                        class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                    >
                        Verifik
                    </a>
                    <mat-icon class="!mx-1.5 !h-4 !w-4 !text-[16px] text-zinc-400" aria-hidden="true">
                        chevron_right
                    </mat-icon>
                    <span class="text-zinc-600 dark:text-zinc-400">{{ t('nav.smart_links') }}</span>
                    <mat-icon class="!mx-1.5 !h-4 !w-4 !text-[16px] text-zinc-400" aria-hidden="true">
                        chevron_right
                    </mat-icon>
                    <span class="font-semibold text-zinc-900 dark:text-white" aria-current="page">
                        {{ t('smartLinks.list.title') }}
                    </span>
                </nav>

                <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div class="flex min-w-0 items-center gap-3.5">
                        <div
                            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-zinc-900 text-white shadow-xs dark:border-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
                        >
                            <mat-icon
                                class="!h-5 !w-5 !text-white dark:!text-zinc-900"
                                svgIcon="heroicons_outline:link"
                            ></mat-icon>
                        </div>
                        <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-2.5">
                                <h1 class="m-0 text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">
                                    {{ t('smartLinks.list.title') }}
                                </h1>
                                @if (isAuthenticated() && !loading() && projects().length > 0) {
                                    <span
                                        class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                    >
                                        {{ projects().length }}
                                    </span>
                                }
                            </div>
                            <p class="mt-0.5 mb-0 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                                {{ t('smartLinks.list.subtitle') }}
                            </p>
                        </div>
                    </div>

                    <div class="flex shrink-0 flex-wrap items-center gap-2.5">
                        <app-team-filter-select
                            [value]="selectedTeam()"
                            (valueChange)="onTeamFilterChange($event)"
                            (teamsLoaded)="availableTeams.set($event)"
                        ></app-team-filter-select>

                        @if (isAuthenticated()) {
                            <button
                                *hasStaffPermission="'smartLinks.create'"
                                type="button"
                                class="sl-btn-primary inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                (click)="createNew()"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900" aria-hidden="true">add</mat-icon>
                                <span>{{ t('smartLinks.list.createCta') }}</span>
                            </button>
                        }
                    </div>
                </div>
            </div>
        </header>

        <main class="flex flex-auto flex-col px-5 py-7 md:px-8 md:py-9">
            <div class="mx-auto w-full max-w-6xl">
                @if (!isAuthenticated()) {
                    <div
                        class="mx-auto max-w-xl rounded-2xl border border-zinc-200/85 bg-white px-6 py-11 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                    >
                        <div
                            class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                        >
                            <mat-icon class="!h-7 !w-7" svgIcon="heroicons_outline:link"></mat-icon>
                        </div>
                        <h2 class="m-0 text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                            {{ t('smartLinks.list.emptyTitle') }}
                        </h2>
                        <p class="mx-auto mt-2 mb-0 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                            {{ t('smartLinks.list.emptySubtitle') }}
                        </p>
                        <div class="mt-6 flex flex-wrap justify-center gap-3">
                            <button
                                type="button"
                                class="sl-btn-primary inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                (click)="promptSignIn()"
                            >
                                {{ t('smartLinks.list.signInCta') }}
                            </button>
                            <button
                                type="button"
                                class="sl-btn-secondary inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-5 py-2 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                (click)="createNew()"
                            >
                                {{ t('smartLinks.list.createCta') }}
                            </button>
                        </div>
                    </div>
                } @else if (loading()) {
                    <div class="flex justify-center py-20">
                        <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
                    </div>
                } @else if (error()) {
                    <div
                        class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200/90 bg-rose-50/90 px-4 py-3.5 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                    >
                        <span>{{ error() }}</span>
                        <button
                            type="button"
                            class="sl-btn-secondary inline-flex min-h-[34px] items-center rounded-lg border border-rose-200 bg-white px-3 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50 dark:border-rose-800 dark:bg-zinc-900 dark:text-rose-200 dark:hover:bg-rose-950/60"
                            (click)="loadProjects()"
                        >
                            {{ t('smartLinks.actions.retry') }}
                        </button>
                    </div>
                } @else if (projects().length === 0) {
                    <div
                        class="mx-auto max-w-xl rounded-2xl border border-zinc-200/85 bg-white px-6 py-11 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                    >
                        <div
                            class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                        >
                            <mat-icon class="!h-7 !w-7" svgIcon="heroicons_outline:plus-circle"></mat-icon>
                        </div>
                        <h2 class="m-0 text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                            {{ t('smartLinks.list.emptyTitle') }}
                        </h2>
                        <p class="mx-auto mt-2 mb-0 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                            {{ t('smartLinks.list.emptySubtitle') }}
                        </p>
                        <button
                            *hasStaffPermission="'smartLinks.create'"
                            type="button"
                            class="sl-btn-primary mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                            (click)="createNew()"
                        >
                            <mat-icon class="!h-4 !w-4 !text-white dark:!text-zinc-900" svgIcon="heroicons_outline:plus-circle"></mat-icon>
                            <span>{{ t('smartLinks.list.createCta') }}</span>
                        </button>
                    </div>
                } @else {
                    @if (projects().length > 3) {
                        <div class="mb-5 max-w-md">
                            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                                <mat-icon matPrefix class="mr-1.5 text-zinc-400">search</mat-icon>
                                <input
                                    matInput
                                    type="search"
                                    [ngModel]="searchTerm()"
                                    (ngModelChange)="searchTerm.set($event)"
                                    [placeholder]="t('smartLinks.list.searchPlaceholder')"
                                    autocorrect="off"
                                    autocapitalize="none"
                                    spellcheck="false"
                                />
                            </mat-form-field>
                        </div>
                    }

                    <div class="sl-project-grid">
                        <!-- Dashed Create New Card -->
                        <button
                            *hasStaffPermission="'smartLinks.create'"
                            type="button"
                            class="card card-create"
                            (click)="createNew()"
                            [attr.aria-label]="t('smartLinks.list.createCta')"
                        >
                            <div class="card-create-icon">
                                <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                            </div>
                            <div class="card-create-copy">
                                <h2 class="card-create-title">{{ t('smartLinks.list.createCta') }}</h2>
                                <p class="card-create-text">{{ t('smartLinks.list.newProjectSubtitle') }}</p>
                            </div>
                            <span class="card-create-cta">
                                {{ t('smartLinks.list.createCta') }}
                                <span aria-hidden="true">\u203A</span>
                            </span>
                        </button>

                        @for (project of filteredProjects(); track project._id) {
                            @let flow = flowOf(project);
                            <article class="card" (click)="openDetail(project, $event)">
                                <div class="card-top">
                                    <div class="card-brand">
                                        @if (project.branding?.logo) {
                                            <img class="logo" [src]="project.branding.logo" alt="" />
                                        } @else {
                                            <div class="logo-fallback">
                                                <mat-icon svgIcon="heroicons_outline:link"></mat-icon>
                                            </div>
                                        }
                                    </div>
                                    <div class="card-heading">
                                        <h2 class="card-title">{{ project.name || project._id }}</h2>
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
                                                [checked]="!isDraftFlow(flow)"
                                                (click)="$event.stopPropagation()"
                                                (change)="onFlowStatusToggle($event, project)"
                                            ></mat-slide-toggle>
                                            @if (teamBadge(project); as tb) {
                                                <span
                                                    class="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                                >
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
                                        [attr.aria-label]="t('smartAccessProjects.list.moreActions')"
                                    >
                                        <mat-icon svgIcon="heroicons_outline:ellipsis-vertical"></mat-icon>
                                    </button>

                                    <mat-menu #projectMenu="matMenu">
                                        <button mat-menu-item type="button" (click)="mintTestLink(project, $event)">
                                            <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:qr-code"></mat-icon>
                                            <span>{{ t('smartLinks.list.mintTest') }}</span>
                                        </button>
                                        <button mat-menu-item type="button" (click)="openLiveLink(project, $event)">
                                            <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:arrow-top-right-on-square"></mat-icon>
                                            <span>{{ t('smartLinks.list.openLive') }}</span>
                                        </button>
                                        <button mat-menu-item type="button" (click)="copyPublicUrl(project, $event)">
                                            <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:link"></mat-icon>
                                            <span>{{ t('smartLinks.actions.copyUrl') }}</span>
                                        </button>
                                        <button mat-menu-item type="button" (click)="openSetup(project, 0, $event)">
                                            {{ t('smartLinks.list.setup') }}
                                        </button>
                                        <button mat-menu-item type="button" (click)="openDetail(project, $event)">
                                            {{ t('smartLinks.list.openHub') }}
                                        </button>
                                        <button mat-menu-item type="button" (click)="openSessions(project, $event)">
                                            {{ t('smartLinks.sessions.viewAllBtn') }}
                                        </button>
                                        <mat-divider></mat-divider>
                                        <button
                                            *hasStaffPermission="'smartLinks.delete'"
                                            mat-menu-item
                                            type="button"
                                            class="!text-rose-600 dark:!text-rose-400"
                                            (click)="openDeleteHubDialog(project, $event)"
                                        >
                                            <mat-icon class="menu-item-icon !text-rose-600 dark:!text-rose-400">delete_outline</mat-icon>
                                            <span>{{ t('smartLinks.actions.deleteHub') }}</span>
                                        </button>
                                    </mat-menu>
                                </div>

                                <!-- Compact public URL bar -->
                                @if (publicUrl(project); as url) {
                                    <div class="slug-strip" (click)="$event.stopPropagation()">
                                        <code class="slug-strip__code">{{ url }}</code>
                                        <button
                                            type="button"
                                            class="slug-strip__copy"
                                            (click)="copyPublicUrl(project, $event)"
                                            [attr.aria-label]="t('smartLinks.actions.copyUrl')"
                                        >
                                            <mat-icon>{{ copiedProjectId() === project._id ? 'check' : 'content_copy' }}</mat-icon>
                                        </button>
                                    </div>
                                }

                                <!-- Step shortcut rows -->
                                <div class="rows" (click)="$event.stopPropagation()">
                                    <button type="button" class="row" (click)="openSetup(project, 1, $event)">
                                        <mat-icon class="row-ic" svgIcon="heroicons_outline:finger-print"></mat-icon>
                                        <span class="row-label">{{ t('smartLinks.setup.steps.s1') }}</span>
                                        <span class="row-chev" aria-hidden="true">\u203A</span>
                                    </button>
                                    <button type="button" class="row" (click)="openSetup(project, 2, $event)">
                                        <mat-icon class="row-ic" svgIcon="heroicons_outline:code-bracket"></mat-icon>
                                        <span class="row-label">{{ t('smartLinks.setup.steps.s2') }}</span>
                                        <span class="row-chev" aria-hidden="true">\u203A</span>
                                    </button>
                                    <button type="button" class="row row-last" (click)="openSetup(project, 3, $event)">
                                        <mat-icon class="row-ic" svgIcon="heroicons_outline:paint-brush"></mat-icon>
                                        <span class="row-label">{{ t('smartLinks.setup.steps.s3') }} \xB7 {{ styleLabel(flow) }}</span>
                                        <span class="row-chev" aria-hidden="true">\u203A</span>
                                    </button>
                                </div>

                                <div class="meta tabular-nums">
                                    {{ t('smartAccessProjects.updated') }}: {{ formatUpdated(project.updatedAt) }}
                                </div>

                                <div class="card-actions" (click)="$event.stopPropagation()">
                                    <button type="button" class="btn-live" (click)="openLiveLink(project, $event)">
                                        <mat-icon class="btn-live-icon" svgIcon="heroicons_outline:arrow-top-right-on-square"></mat-icon>
                                        {{ t('smartLinks.list.openLive') }}
                                    </button>
                                    <div class="card-actions-row">
                                        <button type="button" class="btn-primary" (click)="openSetup(project, 0, $event)">
                                            {{ t('smartLinks.list.setup') }}
                                        </button>
                                        <button type="button" class="btn-secondary" (click)="openDetail(project, $event)">
                                            {{ t('smartLinks.list.openHub') }}
                                        </button>
                                    </div>
                                </div>
                            </article>
                        }
                    </div>
                }
            </div>
        </main>
    </div>

    <!-- Native modal dialog for Mint Test Link & QR -->
    <dialog
        #mintDialog
        class="sl-mint-dialog"
        aria-labelledby="smartlink-mint-title"
        (close)="onMintDialogClosed()"
        (click)="onMintDialogBackdropClick($event)"
    >
        @if (mintModalOpen() && mintTargetProject()) {
            <div class="sl-mint-card">
                <div class="sl-mint-card__head">
                    <div>
                        <span class="sl-mint-card__eyebrow">{{ t('smartLinks.badge') }}</span>
                        <h2 id="smartlink-mint-title" class="sl-mint-card__title">
                            {{ t('smartLinks.mintModal.title') }}
                        </h2>
                        <p class="sl-mint-card__sub">{{ mintTargetProject()!.name }}</p>
                    </div>
                    <button
                        mat-icon-button
                        type="button"
                        class="!text-zinc-500 hover:!text-zinc-900 dark:!text-zinc-400 dark:hover:!text-white"
                        (click)="closeMintModal()"
                        [attr.aria-label]="t('close')"
                    >
                        <mat-icon>close</mat-icon>
                    </button>
                </div>

                <div class="mb-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                        <mat-label>{{ t('smartLinks.detail.prefillEmail') }}</mat-label>
                        <input
                            matInput
                            type="email"
                            [(ngModel)]="mintEmail"
                            (ngModelChange)="onMintPrefillChanged()"
                            placeholder="john.doe@company.com"
                            autocorrect="off"
                            autocapitalize="none"
                            spellcheck="false"
                        />
                    </mat-form-field>

                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                        <mat-label>{{ t('smartLinks.detail.prefillPhone') }}</mat-label>
                        <input
                            matInput
                            [(ngModel)]="mintPhone"
                            (ngModelChange)="onMintPrefillChanged()"
                            placeholder="3001234567"
                            autocorrect="off"
                            autocapitalize="none"
                            spellcheck="false"
                        />
                    </mat-form-field>
                </div>

                <div
                    class="mb-3 flex items-center justify-between gap-3 rounded-xl border border-zinc-200/85 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/70"
                >
                    <div class="min-w-0">
                        <p class="m-0 text-xs font-semibold text-zinc-900 dark:text-white">
                            {{ t('smartLinks.detail.requireDocumentLabel') }}
                        </p>
                        <p class="m-0 text-[11px] text-zinc-500 dark:text-zinc-400">
                            {{ t('smartLinks.mintModal.requireDocHint') }}
                        </p>
                    </div>
                    <mat-slide-toggle
                        color="primary"
                        [(ngModel)]="mintRequireDocument"
                        [disabled]="mintLoading()"
                        (change)="onMintRequireDocToggle()"
                    ></mat-slide-toggle>
                </div>

                <!-- Optional Send Immediately controls -->
                <div
                    class="mb-4 rounded-xl border border-zinc-200/85 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/70"
                >
                    <div class="flex items-center justify-between gap-3">
                        <div class="min-w-0">
                            <p class="m-0 text-xs font-semibold text-zinc-900 dark:text-white">
                                {{ t('smartLinks.mintModal.sendImmediatelyLabel') }}
                            </p>
                            <p class="m-0 text-[11px] text-zinc-500 dark:text-zinc-400">
                                {{ t('smartLinks.mintModal.sendImmediatelyHint') }}
                            </p>
                        </div>
                        <mat-slide-toggle
                            color="primary"
                            [ngModel]="mintSendImmediately"
                            [disabled]="mintLoading()"
                            (change)="onMintSendToggleChanged($event.checked)"
                        ></mat-slide-toggle>
                    </div>

                    @if (mintSendImmediately) {
                        <div class="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartLinks.dispatch.channel') }}</mat-label>
                                <mat-select [ngModel]="mintSendChannel" (ngModelChange)="onMintSendChannelChanged($event)">
                                    <mat-option value="email">Email</mat-option>
                                    <mat-option value="whatsapp">WhatsApp</mat-option>
                                    <mat-option value="sms">SMS</mat-option>
                                </mat-select>
                            </mat-form-field>

                            @if (mintSendChannel !== 'email') {
                                <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                    <mat-label>{{ t('smartLinks.dialogs.countryCodeLabel') }}</mat-label>
                                    <input
                                        matInput
                                        [(ngModel)]="mintSendCountryCode"
                                        placeholder="+1"
                                        autocorrect="off"
                                        autocapitalize="none"
                                        spellcheck="false"
                                    />
                                </mat-form-field>
                            }

                            <mat-form-field
                                appearance="outline"
                                subscriptSizing="dynamic"
                                [class.sm:col-span-2]="mintSendChannel !== 'email'"
                            >
                                <mat-label>{{ t('smartLinks.dispatch.recipient') }}</mat-label>
                                <input
                                    matInput
                                    [ngModel]="mintSendRecipient"
                                    (ngModelChange)="onMintSendRecipientInput($event)"
                                    [placeholder]="mintSendChannel === 'email' ? 'user@company.com' : '3001234567'"
                                    autocorrect="off"
                                    autocapitalize="none"
                                    spellcheck="false"
                                />
                            </mat-form-field>
                        </div>
                    }

                    <div class="mt-3 flex justify-end">
                        <button
                            type="button"
                            class="sl-btn-primary inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                            [disabled]="mintLoading()"
                            (click)="regenerateTestLink()"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">
                                {{ mintSendImmediately ? 'send' : 'autorenew' }}
                            </mat-icon>
                            <span>
                                {{ mintSendImmediately ? t('smartLinks.mintModal.generateAndSendBtn') : t('smartLinks.mintModal.regenerateBtn') }}
                            </span>
                        </button>
                    </div>
                </div>

                @if (mintLoading()) {
                    <div class="flex flex-col items-center gap-3 py-8">
                        <mat-progress-spinner diameter="32" mode="indeterminate"></mat-progress-spinner>
                        <p class="m-0 text-xs text-zinc-500 dark:text-zinc-400">
                            {{ t('smartLinks.mintModal.minting') }}
                        </p>
                    </div>
                } @else if (mintError()) {
                    <div
                        class="rounded-xl border border-rose-200/90 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
                    >
                        {{ mintError() }}
                    </div>
                } @else if (mintedSession()) {
                    <div class="flex flex-col items-center gap-4">
                        @if (mintDispatchResult(); as disp) {
                            <div
                                class="flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium"
                                [ngClass]="disp.status === 'sent'
                                    ? 'border-emerald-200/90 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                                    : 'border-rose-200/90 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200'"
                            >
                                <mat-icon class="!h-4 !w-4 shrink-0">
                                    {{ disp.status === 'sent' ? 'check_circle' : 'error_outline' }}
                                </mat-icon>
                                <span class="min-w-0 flex-1 break-words">
                                    {{
                                        disp.status === 'sent'
                                            ? t('smartLinks.mintModal.deliverySent', { channel: disp.channel, recipient: disp.recipient })
                                            : t('smartLinks.mintModal.deliveryFailed', {
                                                  channel: disp.channel,
                                                  recipient: disp.recipient,
                                                  reason: disp.errorMessage || 'dispatch_failed'
                                              })
                                    }}
                                </span>
                            </div>
                        }

                        <img
                            [src]="mintedSession()!.qrDataUrl || staticQrDataUrl()"
                            alt="SmartLink QR"
                            class="h-44 w-44 rounded-xl border border-zinc-200/90 bg-white p-2 shadow-xs dark:border-zinc-700"
                        />

                        <div class="w-full space-y-2">
                            <span class="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                                {{ t('smartLinks.mintModal.signedUrl') }}
                            </span>
                            <div
                                class="flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950"
                            >
                                <code class="min-w-0 flex-1 break-all text-xs text-zinc-800 dark:text-zinc-200">
                                    {{ mintedSession()!.url }}
                                </code>
                                <button
                                    mat-icon-button
                                    type="button"
                                    class="!text-zinc-500 hover:!text-zinc-900 dark:!text-zinc-400 dark:hover:!text-white"
                                    (click)="copyValue(mintedSession()!.url)"
                                    [attr.aria-label]="t('smartLinks.actions.copy')"
                                >
                                    <mat-icon>content_copy</mat-icon>
                                </button>
                            </div>
                        </div>

                        <div class="flex w-full items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                            <span>
                                {{ t('smartLinks.mintModal.shortCode') }}:
                                <strong class="font-mono text-zinc-900 dark:text-white">{{ mintedSession()!.shortCode }}</strong>
                            </span>
                            <a
                                [href]="mintedSession()!.url"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="sl-btn-secondary inline-flex min-h-[34px] items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-3.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                            >
                                {{ t('smartLinks.list.openLive') }}
                            </a>
                        </div>
                    </div>
                }
            </div>
        }
    </dialog>
</ng-container>
`, styles: ["/* src/app/modules/smart-links/project-list/smart-link-project-list.component.scss */\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .overflow-auto, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n:host-context(.dark) .mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #fb7185;\n}\n:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .card-create-cta, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .record-stepper-btn, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n    min-height: 44px;\n  }\n  button[mat-icon-button] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n:host {\n  display: block;\n}\n.sl-project-grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .sl-project-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card {\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  border-radius: 1rem;\n  background: #ffffff;\n  padding: 1.15rem 1.2rem 1.05rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.7rem;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  transition:\n    border-color 0.15s ease,\n    box-shadow 0.15s ease,\n    transform 0.15s ease;\n  text-align: left;\n}\n.card:hover {\n  border-color: #d4d4d8;\n  box-shadow: 0 4px 14px rgba(9, 9, 11, 0.06);\n}\n.card-create {\n  appearance: none;\n  background: #ffffff;\n  border-style: dashed;\n  border-color: #d4d4d8;\n  align-items: stretch;\n  text-align: left;\n  cursor: pointer;\n}\n.card-create:hover {\n  border-color: #18181b;\n  background: #fafafa;\n  box-shadow: 0 6px 18px rgba(9, 9, 11, 0.07);\n  transform: translateY(-1px);\n}\n.card-create-icon {\n  width: 3.25rem;\n  height: 3.25rem;\n  border-radius: 0.85rem;\n  background: #f4f4f5;\n  border: 1px solid #e4e4e7;\n  color: #18181b;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.card-create-icon mat-icon {\n  width: 1.7rem;\n  height: 1.7rem;\n  font-size: 1.7rem;\n}\n.card-create-copy {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.card-create-title {\n  margin: 0;\n  font-size: 1.025rem;\n  font-weight: 600;\n  letter-spacing: -0.015em;\n  color: #18181b;\n}\n.card-create-text {\n  margin: 0.35rem 0 0;\n  color: #71717a;\n  font-size: 0.85rem;\n  line-height: 1.5;\n}\n.card-create-cta {\n  margin-top: auto;\n  align-self: flex-end;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.5rem 0.95rem;\n  border-radius: 0.75rem;\n  background: #18181b;\n  color: #ffffff;\n  font-weight: 600;\n  font-size: 0.8rem;\n  white-space: nowrap;\n  transition: background-color 0.15s ease;\n}\n.card-create:hover .card-create-cta {\n  background: #27272a;\n}\n.card-top {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 0.7rem;\n  position: relative;\n}\n.card-brand {\n  flex-shrink: 0;\n}\n.logo {\n  width: 3.25rem;\n  height: 3.25rem;\n  border-radius: 0.85rem;\n  border: 1px solid #e4e4e7;\n  background: #fafafa;\n  object-fit: contain;\n  padding: 0.25rem;\n}\n.logo-fallback {\n  width: 3.25rem;\n  height: 3.25rem;\n  border-radius: 0.85rem;\n  border: 1px solid #e4e4e7;\n  background: #f4f4f5;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #52525b;\n}\n.card-heading {\n  flex: 1;\n  min-width: 0;\n}\n.card-title {\n  margin: 0;\n  font-size: 1.025rem;\n  font-weight: 600;\n  letter-spacing: -0.015em;\n  color: #18181b;\n  line-height: 1.3;\n}\n.status-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  border-radius: 999px;\n  padding: 0.18rem 0.55rem 0.18rem 0.42rem;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.015em;\n}\n.pill-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.pill-on {\n  border: 1px solid rgba(167, 243, 208, 0.85);\n  background: #ecfdf5;\n  color: #047857;\n}\n.pill-on .pill-dot {\n  background: #10b981;\n}\n.pill-off {\n  border: 1px solid #e4e4e7;\n  background: #f4f4f5;\n  color: #52525b;\n}\n.pill-off .pill-dot {\n  background: #a1a1aa;\n}\n.menu-btn {\n  flex-shrink: 0;\n  margin: 0;\n  justify-self: end;\n  align-self: start;\n  color: #52525b;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.menu-item-icon {\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  font-size: 1.15rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: #71717a;\n}\n.slug-strip {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  background: #fafafa;\n  border: 1px solid #e4e4e7;\n  padding: 0.4rem 0.65rem;\n}\n.slug-strip__code {\n  min-width: 0;\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 0.74rem;\n  color: #3f3f46;\n}\n.slug-strip__copy {\n  border: 0;\n  background: transparent;\n  color: #71717a;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  padding: 0.2rem;\n  border-radius: 0.45rem;\n  transition: color 0.15s ease, background-color 0.15s ease;\n}\n.slug-strip__copy:hover {\n  color: #18181b;\n  background: #e4e4e7;\n}\n.slug-strip__copy mat-icon {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.rows {\n  border-top: 1px solid #f4f4f5;\n  margin-top: 0.1rem;\n}\n.row {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n  padding: 0.6rem 0.25rem;\n  border: none;\n  border-bottom: 1px solid #f4f4f5;\n  border-radius: 0.5rem;\n  background: transparent;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  color: #18181b;\n  transition: background-color 0.15s ease;\n}\n.row-last {\n  border-bottom: none;\n}\n.row:hover {\n  background: #fafafa;\n}\n.row-ic {\n  width: 1.1rem;\n  height: 1.1rem;\n  font-size: 1.1rem;\n  color: #71717a;\n  flex-shrink: 0;\n}\n.row-label {\n  flex: 1;\n  font-size: 0.85rem;\n  font-weight: 500;\n}\n.row-chev {\n  color: #71717a;\n  font-size: 1.15rem;\n  font-weight: 400;\n  line-height: 1;\n}\n.meta {\n  font-size: 0.74rem;\n  color: #71717a;\n}\n.card-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  margin-top: 0.2rem;\n}\n.card-actions-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.btn-live {\n  width: 100%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  border-radius: 0.75rem;\n  padding: 0.55rem 0.95rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  white-space: nowrap;\n  cursor: pointer;\n  color: #18181b;\n  background: #fafafa;\n  border: 1px solid #e4e4e7;\n  transition:\n    background-color 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.btn-live:hover {\n  background: #f4f4f5;\n  border-color: #d4d4d8;\n  color: #09090b;\n}\n.btn-live-icon {\n  width: 1rem !important;\n  height: 1rem !important;\n  font-size: 1rem !important;\n  flex-shrink: 0;\n  color: inherit;\n}\n.btn-primary {\n  flex: 1;\n  min-width: 6rem;\n  border: none;\n  border-radius: 0.75rem;\n  padding: 0.55rem 0.95rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  background: #18181b;\n  color: #ffffff;\n  transition: background-color 0.15s ease;\n}\n.btn-primary:hover {\n  background: #27272a;\n}\n.btn-secondary {\n  flex: 1;\n  min-width: 6rem;\n  border-radius: 0.75rem;\n  padding: 0.55rem 0.95rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  background: #ffffff;\n  color: #18181b;\n  border: 1px solid #e4e4e7;\n  transition: border-color 0.15s ease, background-color 0.15s ease;\n}\n.btn-secondary:hover {\n  border-color: #d4d4d8;\n  background: #fafafa;\n}\n.sl-mint-dialog {\n  width: min(92vw, 32rem);\n  max-width: 92vw;\n  max-height: 90dvh;\n  margin: auto;\n  padding: 0;\n  border: 0;\n  border-radius: 1.15rem;\n  background: transparent;\n  overflow: hidden;\n}\n.sl-mint-dialog:modal {\n  overscroll-behavior: contain;\n}\n.sl-mint-dialog::backdrop {\n  background: rgba(9, 9, 11, 0.58);\n  backdrop-filter: blur(2px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n.sl-mint-card {\n  max-height: 90dvh;\n  overflow-y: auto;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  border-radius: 1.15rem;\n  background: #ffffff;\n  padding: 1.5rem;\n  box-shadow: 0 24px 48px rgba(9, 9, 11, 0.22);\n}\n.sl-mint-card__head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.sl-mint-card__eyebrow {\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #2563eb;\n}\n.sl-mint-card__title {\n  margin: 0.2rem 0 0;\n  font-size: 1.125rem;\n  font-weight: 600;\n  letter-spacing: -0.015em;\n  color: #18181b;\n}\n.sl-mint-card__sub {\n  margin: 0.2rem 0 0;\n  font-size: 0.82rem;\n  color: #71717a;\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .card {\n  border-color: #27272a;\n  background: rgba(24, 24, 27, 0.9);\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.28);\n}\n:host-context(.dark) .card:hover {\n  border-color: #3f3f46;\n}\n:host-context(.dark) .card-create {\n  background: rgba(24, 24, 27, 0.7);\n  border-color: #3f3f46;\n}\n:host-context(.dark) .card-create:hover {\n  border-color: #a1a1aa;\n  background: #18181b;\n}\n:host-context(.dark) .card-create-icon {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #f4f4f5;\n}\n:host-context(.dark) .card-create-title {\n  color: #fafafa;\n}\n:host-context(.dark) .card-create-text {\n  color: #a1a1aa;\n}\n:host-context(.dark) .card-create-cta {\n  background: #f4f4f5;\n  color: #18181b;\n}\n:host-context(.dark) .card-create:hover .card-create-cta {\n  background: #ffffff;\n}\n:host-context(.dark) .logo {\n  border-color: #27272a;\n  background: #09090b;\n}\n:host-context(.dark) .logo-fallback {\n  border-color: #27272a;\n  background: #27272a;\n  color: #a1a1aa;\n}\n:host-context(.dark) .card-title {\n  color: #fafafa;\n}\n:host-context(.dark) .pill-on {\n  border-color: rgba(6, 95, 70, 0.7);\n  background: rgba(6, 78, 59, 0.45);\n  color: #6ee7b7;\n}\n:host-context(.dark) .pill-on .pill-dot {\n  background: #34d399;\n}\n:host-context(.dark) .pill-off {\n  border-color: #3f3f46;\n  background: #27272a;\n  color: #a1a1aa;\n}\n:host-context(.dark) .menu-btn {\n  color: #a1a1aa;\n  border-color: #3f3f46;\n  background: #18181b;\n}\n:host-context(.dark) .menu-item-icon {\n  color: #a1a1aa;\n}\n:host-context(.dark) .slug-strip {\n  background: #09090b;\n  border-color: #27272a;\n}\n:host-context(.dark) .slug-strip__code {\n  color: #d4d4d8;\n}\n:host-context(.dark) .slug-strip__copy {\n  color: #a1a1aa;\n}\n:host-context(.dark) .slug-strip__copy:hover {\n  color: #ffffff;\n  background: #27272a;\n}\n:host-context(.dark) .rows {\n  border-top-color: #27272a;\n}\n:host-context(.dark) .row {\n  border-bottom-color: #27272a;\n  color: #f4f4f5;\n}\n:host-context(.dark) .row:hover {\n  background: rgba(39, 39, 42, 0.65);\n}\n:host-context(.dark) .row-ic,\n:host-context(.dark) .row-chev {\n  color: #a1a1aa;\n}\n:host-context(.dark) .btn-live {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #f4f4f5;\n}\n:host-context(.dark) .btn-live:hover {\n  background: #3f3f46;\n  border-color: #52525b;\n  color: #ffffff;\n}\n:host-context(.dark) .btn-primary {\n  background: #f4f4f5;\n  color: #18181b;\n}\n:host-context(.dark) .btn-primary:hover {\n  background: #ffffff;\n}\n:host-context(.dark) .btn-secondary {\n  background: #18181b;\n  color: #f4f4f5;\n  border-color: #3f3f46;\n}\n:host-context(.dark) .btn-secondary:hover {\n  background: #27272a;\n  border-color: #52525b;\n}\n:host-context(.dark) .meta {\n  color: #a1a1aa;\n}\n:host-context(.dark) .sl-mint-card {\n  color-scheme: dark;\n  border-color: #27272a;\n  background: #18181b;\n}\n:host-context(.dark) .sl-mint-card__eyebrow {\n  color: #60a5fa;\n}\n:host-context(.dark) .sl-mint-card__title {\n  color: #fafafa;\n}\n:host-context(.dark) .sl-mint-card__sub {\n  color: #a1a1aa;\n}\n/*# sourceMappingURL=smart-link-project-list.component.css.map */\n"] }]
  }], null, { mintDialog: [{
    type: ViewChild,
    args: ["mintDialog"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartLinkProjectListComponent, { className: "SmartLinkProjectListComponent", filePath: "src/app/modules/smart-links/project-list/smart-link-project-list.component.ts", lineNumber: 76 });
})();
export {
  SmartLinkProjectListComponent
};
//# sourceMappingURL=chunk-F4RXSUJ6.js.map
