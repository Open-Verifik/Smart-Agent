import {
  SmartLinkProjectDeleteDialogComponent
} from "./chunk-CGXROSJ6.js";
import {
  SmartLinksService
} from "./chunk-7H4PSRHA.js";
import {
  require_browser
} from "./chunk-JSKGOOQP.js";
import {
  AuthRequiredGateService
} from "./chunk-PX2ZLYL3.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-O2IC7JLD.js";
import {
  MatDivider,
  MatDividerModule
} from "./chunk-TRR3CQRF.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-FPQIH32V.js";
import {
  DateTime
} from "./chunk-KEGR3TMU.js";
import "./chunk-ISZHKXZG.js";
import {
  HasStaffPermissionDirective,
  TeamFilterSelectComponent,
  extractProjectTeam
} from "./chunk-SQ3TT54P.js";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-JJVQJFFO.js";
import "./chunk-CKLT5GVB.js";
import "./chunk-O7K2LS6W.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-J2FMUI47.js";
import "./chunk-XQDXYOXK.js";
import "./chunk-K65S2TGO.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-7F66QTAM.js";
import "./chunk-BTYSPUED.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel,
  MatPrefix
} from "./chunk-IA6ACO6P.js";
import "./chunk-5VYFXFIO.js";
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
import {
  MatDialog,
  MatDialogModule
} from "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import {
  MatAnchor,
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XSG62WKF.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService
} from "./chunk-QWSFT3VT.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-3IWEH3PB.js";
import "./chunk-E7WJJ6NH.js";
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
} from "./chunk-QFOMXKRG.js";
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
function SmartLinkProjectListComponent_ng_container_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 21);
    \u0275\u0275element(2, "mat-icon", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 24)(8, "button", 25);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_24_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.promptSignIn());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 26);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_24_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createNew());
    });
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.emptyTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.emptySubtitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.signInCta"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.createCta"), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "mat-progress-spinner", 27);
    \u0275\u0275elementEnd();
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 28);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_26_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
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
function SmartLinkProjectListComponent_ng_container_0_Conditional_27_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_27_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createNew());
    });
    \u0275\u0275element(1, "mat-icon", 29);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.createCta"), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 21);
    \u0275\u0275element(2, "mat-icon", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SmartLinkProjectListComponent_ng_container_0_Conditional_27_button_7_Template, 3, 1, "button", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.emptyTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.emptySubtitle"));
    \u0275\u0275advance();
    \u0275\u0275property("hasStaffPermission", "smartLinks.create");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_28_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "mat-form-field", 35)(2, "mat-icon", 36);
    \u0275\u0275text(3, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 37);
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_Conditional_0_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r7);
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
function SmartLinkProjectListComponent_ng_container_0_Conditional_28_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createNew());
    });
    \u0275\u0275elementStart(1, "div", 39);
    \u0275\u0275element(2, "mat-icon", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 40)(4, "h2", 41);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 42);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 43);
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "span", 44);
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
function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 48);
  }
  if (rf & 2) {
    const project_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r10.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275element(1, "mat-icon", 7);
    \u0275\u0275elementEnd();
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56);
    \u0275\u0275element(1, "span", 80);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tb_r11 = ctx;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", tb_r11.color || "#6366f1");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tb_r11.name, " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_button_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 81);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_button_38_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const project_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDeleteHubDialog(project_r10, $event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 82);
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
function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 83);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Conditional_39_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "code", 84);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 85);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Conditional_39_Template_button_click_3_listener($event) {
      \u0275\u0275restoreView(_r13);
      const project_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyPublicUrl(project_r10, $event));
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const project_r10 = \u0275\u0275nextContext().$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartLinks.actions.copyUrl"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copiedProjectId() === project_r10._id ? "check" : "content_copy");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "article", 45);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_article_click_1_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDetail(project_r10, $event));
    });
    \u0275\u0275elementStart(2, "div", 46)(3, "div", 47);
    \u0275\u0275template(4, SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Conditional_4_Template, 1, 1, "img", 48)(5, SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Conditional_5_Template, 2, 0, "div", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 50)(7, "h2", 51);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 52)(10, "span", 53);
    \u0275\u0275element(11, "span", 54);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-slide-toggle", 55);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_mat_slide_toggle_click_13_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_mat_slide_toggle_change_13_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onFlowStatusToggle($event, project_r10));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Conditional_14_Template, 3, 3, "span", 56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 57);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_15_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(16, "mat-icon", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-menu", null, 1)(19, "button", 59);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_19_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.mintTestLink(project_r10, $event));
    });
    \u0275\u0275element(20, "mat-icon", 60);
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 59);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_23_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openLiveLink(project_r10, $event));
    });
    \u0275\u0275element(24, "mat-icon", 61);
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 59);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_27_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyPublicUrl(project_r10, $event));
    });
    \u0275\u0275element(28, "mat-icon", 62);
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 59);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_31_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r10, 0, $event));
    });
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 59);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_33_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDetail(project_r10, $event));
    });
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "button", 59);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_35_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSessions(project_r10, $event));
    });
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "mat-divider");
    \u0275\u0275template(38, SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_button_38_Template, 5, 1, "button", 63);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(39, SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Conditional_39_Template, 6, 3, "div", 64);
    \u0275\u0275elementStart(40, "div", 65);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_div_click_40_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(41, "button", 66);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_41_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r10, 1, $event));
    });
    \u0275\u0275element(42, "mat-icon", 67);
    \u0275\u0275elementStart(43, "span", 68);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "span", 69);
    \u0275\u0275text(46, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "button", 66);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_47_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r10, 2, $event));
    });
    \u0275\u0275element(48, "mat-icon", 70);
    \u0275\u0275elementStart(49, "span", 68);
    \u0275\u0275text(50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "span", 69);
    \u0275\u0275text(52, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "button", 71);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_53_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r10, 3, $event));
    });
    \u0275\u0275element(54, "mat-icon", 72);
    \u0275\u0275elementStart(55, "span", 68);
    \u0275\u0275text(56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "span", 69);
    \u0275\u0275text(58, "\u203A");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "div", 73);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "div", 74);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_div_click_61_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(62, "button", 75);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_62_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openLiveLink(project_r10, $event));
    });
    \u0275\u0275element(63, "mat-icon", 76);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "div", 77)(66, "button", 78);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_66_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSetup(project_r10, 0, $event));
    });
    \u0275\u0275text(67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "button", 79);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template_button_click_68_listener($event) {
      const project_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDetail(project_r10, $event));
    });
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_22_0;
    let tmp_32_0;
    const project_r10 = ctx.$implicit;
    const projectMenu_r14 = \u0275\u0275reference(18);
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const flow_r15 = ctx_r1.flowOf(project_r10);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((project_r10.branding == null ? null : project_r10.branding.logo) ? 4 : 5);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(project_r10.name || project_r10._id);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pill-on", !ctx_r1.isDraftFlow(flow_r15))("pill-off", ctx_r1.isDraftFlow(flow_r15));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isDraftFlow(flow_r15) ? t_r4("smartAccessProjects.list.draft") : t_r4("smartAccessProjects.list.active"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", !ctx_r1.isDraftFlow(flow_r15));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_22_0 = ctx_r1.teamBadge(project_r10)) ? 14 : -1, tmp_22_0);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", projectMenu_r14);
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
    \u0275\u0275conditional((tmp_32_0 = ctx_r1.publicUrl(project_r10)) ? 39 : -1, tmp_32_0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartLinks.setup.steps.s1"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartLinks.setup.steps.s2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", t_r4("smartLinks.setup.steps.s3"), " \xB7 ", ctx_r1.styleLabel(flow_r15), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", t_r4("smartAccessProjects.updated"), ": ", ctx_r1.formatUpdated(project_r10.updatedAt), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.openLive"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.setup"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.openHub"), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SmartLinkProjectListComponent_ng_container_0_Conditional_28_Conditional_0_Template, 5, 2, "div", 31);
    \u0275\u0275elementStart(1, "div", 32);
    \u0275\u0275template(2, SmartLinkProjectListComponent_ng_container_0_Conditional_28_button_2_Template, 12, 4, "button", 33);
    \u0275\u0275repeaterCreate(3, SmartLinkProjectListComponent_ng_container_0_Conditional_28_For_4_Template, 70, 28, "article", 34, _forTrack0);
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
function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_36_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 92)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 115);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_36_Conditional_11_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r18);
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
function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 103)(1, "mat-form-field", 92)(2, "mat-label");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-select", 110);
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_36_Template_mat_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onMintSendChannelChanged($event));
    });
    \u0275\u0275elementStart(5, "mat-option", 111);
    \u0275\u0275text(6, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-option", 112);
    \u0275\u0275text(8, "WhatsApp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-option", 113);
    \u0275\u0275text(10, "SMS");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(11, SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_36_Conditional_11_Template, 4, 2, "mat-form-field", 92);
    \u0275\u0275elementStart(12, "mat-form-field", 92)(13, "mat-label");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 114);
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_36_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r17);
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
function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 107);
    \u0275\u0275element(1, "mat-progress-spinner", 116);
    \u0275\u0275elementStart(2, "p", 117);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.mintModal.minting"), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 108);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.mintError(), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_44_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 118)(1, "mat-icon", 127);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 128);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const disp_r20 = ctx;
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275property("ngClass", disp_r20.status === "sent" ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200" : "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(disp_r20.status === "sent" ? "check_circle" : "warning_amber");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", disp_r20.status === "sent" ? t_r4("smartLinks.mintModal.deliverySent", \u0275\u0275pureFunction2(3, _c1, disp_r20.channel, disp_r20.recipient)) : t_r4("smartLinks.mintModal.deliveryFailed", \u0275\u0275pureFunction3(6, _c2, disp_r20.channel, disp_r20.recipient, disp_r20.errorMessage || "dispatch_failed")), " ");
  }
}
function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 109);
    \u0275\u0275template(1, SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_44_Conditional_1_Template, 5, 10, "div", 118);
    \u0275\u0275element(2, "img", 119);
    \u0275\u0275elementStart(3, "div", 120)(4, "span", 121);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 122)(7, "code", 123);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 90);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_44_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue(ctx_r1.mintedSession().url));
    });
    \u0275\u0275elementStart(10, "mat-icon");
    \u0275\u0275text(11, "content_copy");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "div", 124)(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementStart(15, "strong", 125);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "a", 126);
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
function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 86)(2, "div")(3, "span", 87);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2", 88);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 89);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 90);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeMintModal());
    });
    \u0275\u0275elementStart(10, "mat-icon");
    \u0275\u0275text(11, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 91)(13, "mat-form-field", 92)(14, "mat-label");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 93);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintEmail, $event) || (ctx_r1.mintEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template_input_ngModelChange_16_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMintPrefillChanged());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "mat-form-field", 92)(18, "mat-label");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "input", 94);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintPhone, $event) || (ctx_r1.mintPhone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template_input_ngModelChange_20_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMintPrefillChanged());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 95)(22, "div", 96)(23, "p", 97);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 98);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "mat-slide-toggle", 99);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template_mat_slide_toggle_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintRequireDocument, $event) || (ctx_r1.mintRequireDocument = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template_mat_slide_toggle_change_27_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMintRequireDocToggle());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 100)(29, "div", 101)(30, "div", 96)(31, "p", 97);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "p", 98);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "mat-slide-toggle", 102);
    \u0275\u0275listener("change", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template_mat_slide_toggle_change_35_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMintSendToggleChanged($event.checked));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(36, SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_36_Template, 16, 8, "div", 103);
    \u0275\u0275elementStart(37, "div", 104)(38, "button", 105);
    \u0275\u0275listener("click", function SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.regenerateTestLink());
    });
    \u0275\u0275elementStart(39, "mat-icon", 106);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd();
    \u0275\u0275text(41);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(42, SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_42_Template, 4, 1, "div", 107)(43, SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_43_Template, 2, 1, "div", 108)(44, SmartLinkProjectListComponent_ng_container_0_Conditional_31_Conditional_44_Template, 19, 9, "div", 109);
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
    \u0275\u0275textInterpolate(ctx_r1.mintSendImmediately ? "send" : "autorenew");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.mintSendImmediately ? t_r4("smartLinks.mintModal.generateAndSendBtn") : t_r4("smartLinks.mintModal.regenerateBtn"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mintLoading() ? 42 : ctx_r1.mintError() ? 43 : ctx_r1.mintedSession() ? 44 : -1);
  }
}
function SmartLinkProjectListComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 3)(2, "div", 4)(3, "header", 5)(4, "div", 6);
    \u0275\u0275element(5, "mat-icon", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h1", 8);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 9);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 10)(12, "a", 11);
    \u0275\u0275text(13, "Verifik");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 12);
    \u0275\u0275text(15, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 13);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 12);
    \u0275\u0275text(19, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 13);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 14)(23, "app-team-filter-select", 15);
    \u0275\u0275listener("valueChange", function SmartLinkProjectListComponent_ng_container_0_Template_app_team_filter_select_valueChange_23_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onTeamFilterChange($event));
    })("teamsLoaded", function SmartLinkProjectListComponent_ng_container_0_Template_app_team_filter_select_teamsLoaded_23_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.availableTeams.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(24, SmartLinkProjectListComponent_ng_container_0_Conditional_24_Template, 12, 4, "div", 16)(25, SmartLinkProjectListComponent_ng_container_0_Conditional_25_Template, 2, 0, "div", 17)(26, SmartLinkProjectListComponent_ng_container_0_Conditional_26_Template, 5, 2, "div", 18)(27, SmartLinkProjectListComponent_ng_container_0_Conditional_27_Template, 8, 3, "div", 16)(28, SmartLinkProjectListComponent_ng_container_0_Conditional_28_Template, 5, 2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "dialog", 19, 0);
    \u0275\u0275listener("close", function SmartLinkProjectListComponent_ng_container_0_Template_dialog_close_29_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMintDialogClosed());
    })("click", function SmartLinkProjectListComponent_ng_container_0_Template_dialog_click_29_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMintDialogBackdropClick($event));
    });
    \u0275\u0275template(31, SmartLinkProjectListComponent_ng_container_0_Conditional_31_Template, 45, 21, "div", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.subtitle"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r4("nav.smart_links"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.list.title"));
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.selectedTeam());
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isAuthenticated() ? 24 : ctx_r1.loading() ? 25 : ctx_r1.error() ? 26 : ctx_r1.projects().length === 0 ? 27 : 28);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r1.mintModalOpen() && ctx_r1.mintTargetProject() ? 31 : -1);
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
    }, decls: 1, vars: 0, consts: [["mintDialog", ""], ["projectMenu", "matMenu"], [4, "transloco"], [1, "page"], [1, "inner"], [1, "hero"], [1, "hero-icon"], ["svgIcon", "heroicons_outline:link"], [1, "title"], [1, "subtitle"], [1, "crumb"], ["routerLink", "/chat", 1, "crumb-link"], [1, "crumb-sep"], [1, "crumb-here"], [1, "mb-4", "flex", "flex-wrap", "items-center", "justify-end", "gap-3"], [3, "valueChange", "teamsLoaded", "value"], [1, "empty-hero-card"], [1, "state-loading"], [1, "banner-error", "flex", "items-center", "justify-between", "gap-3"], ["aria-labelledby", "smartlink-mint-title", 1, "sl-mint-dialog", 3, "close", "click"], [1, "sl-mint-card"], [1, "empty-hero-icon"], [1, "empty-hero-title"], [1, "empty-hero-text"], [1, "mt-6", "flex", "flex-wrap", "justify-center", "gap-3"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "empty-hero-cta", 3, "click"], ["mat-stroked-button", "", "type", "button", 1, "empty-hero-cta", 3, "click"], ["diameter", "40", "mode", "indeterminate"], ["mat-stroked-button", "", "type", "button", 3, "click"], ["svgIcon", "heroicons_outline:plus-circle"], ["mat-flat-button", "", "color", "primary", "type", "button", "class", "empty-hero-cta", 3, "click", 4, "hasStaffPermission"], [1, "mb-5", "max-w-md"], [1, "grid"], ["type", "button", "class", "card card-create", 3, "click", 4, "hasStaffPermission"], [1, "card"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full"], ["matPrefix", "", 1, "mr-1.5", "text-stone-400"], ["matInput", "", "type", "search", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", 1, "card", "card-create", 3, "click"], [1, "card-create-icon"], [1, "card-create-copy"], [1, "card-create-title"], [1, "card-create-text"], [1, "card-create-cta"], ["aria-hidden", "true"], [1, "card", 3, "click"], [1, "card-top"], [1, "card-brand"], ["alt", "", 1, "logo", 3, "src"], [1, "logo-fallback"], [1, "card-heading"], [1, "card-title"], [1, "status-row"], [1, "pill"], [1, "pill-dot"], ["color", "primary", 3, "click", "change", "checked"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-slate-200", "bg-slate-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-slate-700"], ["type", "button", "mat-icon-button", "", 1, "menu-btn", 3, "click", "matMenuTriggerFor"], ["svgIcon", "heroicons_outline:ellipsis-vertical"], ["mat-menu-item", "", "type", "button", 3, "click"], ["svgIcon", "heroicons_outline:qr-code", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:link", 1, "menu-item-icon"], ["mat-menu-item", "", "type", "button", "class", "!text-red-600 dark:!text-red-400", 3, "click", 4, "hasStaffPermission"], [1, "slug-strip"], [1, "rows", 3, "click"], ["type", "button", 1, "row", 3, "click"], ["svgIcon", "heroicons_outline:finger-print", 1, "row-ic"], [1, "row-label"], ["aria-hidden", "true", 1, "row-chev"], ["svgIcon", "heroicons_outline:code-bracket", 1, "row-ic"], ["type", "button", 1, "row", "row-last", 3, "click"], ["svgIcon", "heroicons_outline:paint-brush", 1, "row-ic"], [1, "meta"], [1, "card-actions", 3, "click"], ["type", "button", 1, "btn-live", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "btn-live-icon"], [1, "card-actions-row"], ["type", "button", 1, "btn-primary", 3, "click"], ["type", "button", 1, "btn-secondary", 3, "click"], [1, "h-1.5", "w-1.5", "rounded-full"], ["mat-menu-item", "", "type", "button", 1, "!text-red-600", "dark:!text-red-400", 3, "click"], [1, "menu-item-icon", "!text-red-600", "dark:!text-red-400"], [1, "slug-strip", 3, "click"], [1, "slug-strip__code"], ["type", "button", 1, "slug-strip__copy", 3, "click"], [1, "sl-mint-card__head"], [1, "sl-mint-card__eyebrow"], ["id", "smartlink-mint-title", 1, "sl-mint-card__title"], [1, "sl-mint-card__sub"], ["mat-icon-button", "", "type", "button", 3, "click"], [1, "mb-3", "grid", "grid-cols-1", "gap-2.5", "sm:grid-cols-2"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "type", "email", "placeholder", "john.doe@company.com", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "3001234567", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], [1, "mb-3", "flex", "items-center", "justify-between", "gap-3", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3.5", "py-2.5", "dark:border-gray-800", "dark:bg-gray-900"], [1, "min-w-0"], [1, "m-0", "text-xs", "font-semibold", "text-stone-900", "dark:text-white"], [1, "m-0", "text-[11px]", "text-stone-500", "dark:text-stone-300"], ["color", "primary", 3, "ngModelChange", "change", "ngModel", "disabled"], [1, "mb-4", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3.5", "py-2.5", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "items-center", "justify-between", "gap-3"], ["color", "primary", 3, "change", "ngModel", "disabled"], [1, "mt-3", "grid", "grid-cols-1", "gap-2.5", "sm:grid-cols-2"], [1, "mt-3", "flex", "justify-end"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "rounded-xl", "whitespace-nowrap", 3, "click", "disabled"], [1, "!h-4", "!w-4", "mr-1"], [1, "flex", "flex-col", "items-center", "gap-3", "py-8"], [1, "rounded-xl", "border", "border-red-200", "bg-red-50", "px-4", "py-3", "text-sm", "text-red-700", "dark:border-red-900/50", "dark:bg-red-950/40", "dark:text-red-300"], [1, "flex", "flex-col", "items-center", "gap-4"], [3, "ngModelChange", "ngModel"], ["value", "email"], ["value", "whatsapp"], ["value", "sms"], ["matInput", "", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel", "placeholder"], ["matInput", "", "placeholder", "+1", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], ["diameter", "32", "mode", "indeterminate"], [1, "m-0", "text-xs", "text-stone-500", "dark:text-stone-300"], [1, "flex", "w-full", "items-center", "gap-2", "rounded-xl", "border", "px-3", "py-2", "text-xs", "font-medium", 3, "ngClass"], ["alt", "SmartLink QR", 1, "h-44", "w-44", "rounded-xl", "border", "border-stone-200", "bg-white", "p-2", "dark:border-gray-700", 3, "src"], [1, "w-full", "space-y-2"], [1, "block", "text-xs", "font-semibold", "text-stone-600", "dark:text-stone-300"], [1, "flex", "items-center", "gap-2", "rounded-xl", "bg-stone-100", "px-3", "py-2", "dark:bg-gray-800"], [1, "min-w-0", "flex-1", "break-all", "text-xs", "text-stone-800", "dark:text-stone-200"], [1, "flex", "w-full", "items-center", "justify-between", "text-xs", "text-stone-500", "dark:text-stone-300"], [1, "font-mono", "text-stone-900", "dark:text-white"], ["mat-stroked-button", "", "target", "_blank", "rel", "noopener noreferrer", 1, "rounded-full", "whitespace-nowrap", 3, "href"], [1, "!h-4", "!w-4", "shrink-0"], [1, "min-w-0", "flex-1", "break-words"]], template: function SmartLinkProjectListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartLinkProjectListComponent_ng_container_0_Template, 32, 7, "ng-container", 2);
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
      MatAnchor,
      MatButton,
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
    ], styles: ["\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback), .dark   [_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #f87171;\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.dark[_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #f87171;\n}\n[_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #dc2626;\n  background-color: rgba(254, 242, 242, 0.7);\n}\n.mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #dc2626;\n}\n:is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .card-create-cta[_ngcontent-%COMP%]) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .record-stepper-btn[_ngcontent-%COMP%]) {\n    min-height: 48px;\n  }\n  button[mat-icon-button][_ngcontent-%COMP%] {\n    min-width: 48px;\n    min-height: 48px;\n  }\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.page[_ngcontent-%COMP%] {\n  min-height: 100%;\n  background: rgb(249, 250, 251);\n}\n.inner[_ngcontent-%COMP%] {\n  max-width: 72rem;\n  margin: 0 auto;\n  padding: 2rem 1.25rem 3rem;\n}\n.hero[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.hero-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(37, 99, 235);\n  flex-shrink: 0;\n}\n.hero-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  font-size: 26px;\n}\n.title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.875rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.subtitle[_ngcontent-%COMP%] {\n  margin: 0.4rem 0 0;\n  font-size: 1rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.crumb[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n  margin-bottom: 1.5rem;\n}\n.crumb-link[_ngcontent-%COMP%] {\n  color: rgb(55, 65, 81);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.crumb-sep[_ngcontent-%COMP%] {\n  margin: 0 0.35rem;\n  color: rgb(209, 213, 219);\n}\n.crumb-here[_ngcontent-%COMP%] {\n  color: rgb(75, 85, 99);\n}\n.state-loading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.banner-error[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  border: 1px solid rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(127, 29, 29);\n  padding: 0.85rem 1rem;\n  font-size: 0.9rem;\n}\n.empty-hero-card[_ngcontent-%COMP%] {\n  max-width: 36rem;\n  margin: 0 auto;\n  text-align: center;\n  padding: 2.75rem 1.75rem 2.25rem;\n  border-radius: 18px;\n  border: 1px solid rgb(229, 231, 235);\n  background:\n    linear-gradient(\n      180deg,\n      #fff 0%,\n      rgb(248, 250, 252) 100%);\n  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.08);\n}\n.empty-hero-icon[_ngcontent-%COMP%] {\n  width: 4rem;\n  height: 4rem;\n  margin: 0 auto 1.25rem;\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n}\n.empty-hero-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 2.25rem;\n  height: 2.25rem;\n  font-size: 2.25rem;\n}\n.empty-hero-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.empty-hero-text[_ngcontent-%COMP%] {\n  margin: 0.65rem auto 0;\n  max-width: 26rem;\n  font-size: 0.9375rem;\n  line-height: 1.55;\n  color: rgb(107, 114, 128);\n}\n.empty-hero-cta[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n  min-width: 11rem;\n  border-radius: 12px !important;\n  padding: 0.5rem 1.25rem !important;\n  font-weight: 600 !important;\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card[_ngcontent-%COMP%] {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.1rem 1.15rem 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n  text-align: left;\n}\n.card[_ngcontent-%COMP%]:hover {\n  border-color: rgb(209, 213, 219);\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);\n}\n.card-create[_ngcontent-%COMP%] {\n  appearance: none;\n  background:\n    linear-gradient(\n      180deg,\n      rgb(239, 246, 255) 0%,\n      #ffffff 100%);\n  border-style: dashed;\n  border-color: rgb(191, 219, 254);\n  align-items: stretch;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    box-shadow 0.15s ease,\n    transform 0.15s ease;\n}\n.card-create[_ngcontent-%COMP%]:hover {\n  border-color: rgb(96, 165, 250);\n  background:\n    linear-gradient(\n      180deg,\n      rgb(219, 234, 254) 0%,\n      #ffffff 100%);\n  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.12);\n  transform: translateY(-1px);\n}\n.card-create-icon[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.card-create-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.85rem;\n  height: 1.85rem;\n  font-size: 1.85rem;\n}\n.card-create-copy[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.card-create-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n  color: rgb(17, 24, 39);\n}\n.card-create-text[_ngcontent-%COMP%] {\n  margin: 0.35rem 0 0;\n  color: rgb(75, 85, 99);\n  font-size: 0.875rem;\n  line-height: 1.5;\n}\n.card-create-cta[_ngcontent-%COMP%] {\n  margin-top: auto;\n  align-self: flex-end;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.55rem 1rem;\n  border-radius: 999px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  font-weight: 600;\n  font-size: 0.875rem;\n  white-space: nowrap;\n}\n.card-top[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 0.65rem;\n  position: relative;\n}\n.card-brand[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.logo[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  object-fit: contain;\n}\n.logo-fallback[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(243, 244, 246);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(107, 114, 128);\n}\n.card-heading[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.card-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.status-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  border-radius: 999px;\n  padding: 0.2rem 0.55rem 0.2rem 0.4rem;\n  font-size: 0.72rem;\n  font-weight: 650;\n  letter-spacing: 0.02em;\n}\n.pill-dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.pill-on[_ngcontent-%COMP%] {\n  background: rgb(219, 234, 254);\n  color: rgb(30, 64, 175);\n}\n.pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(37, 99, 235);\n}\n.pill-off[_ngcontent-%COMP%] {\n  background: rgb(243, 244, 246);\n  color: rgb(75, 85, 99);\n}\n.pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(156, 163, 175);\n}\n.menu-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin: 0;\n  justify-self: end;\n  align-self: start;\n  color: rgb(55, 65, 81);\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 999px;\n  background: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n}\n.menu-item-icon[_ngcontent-%COMP%] {\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  font-size: 1.15rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: rgb(107, 114, 128);\n}\n.slug-strip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  border-radius: 10px;\n  background: rgb(248, 250, 252);\n  border: 1px solid rgb(241, 245, 249);\n  padding: 0.4rem 0.65rem;\n}\n.slug-strip__code[_ngcontent-%COMP%] {\n  min-width: 0;\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 0.75rem;\n  color: rgb(71, 85, 105);\n}\n.slug-strip__copy[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  color: rgb(100, 116, 139);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  padding: 0.15rem;\n  border-radius: 6px;\n}\n.slug-strip__copy[_ngcontent-%COMP%]:hover {\n  color: rgb(15, 23, 42);\n  background: rgb(226, 232, 240);\n}\n.slug-strip__copy[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.rows[_ngcontent-%COMP%] {\n  border-top: 1px solid rgb(243, 244, 246);\n  margin-top: 0.15rem;\n}\n.row[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.62rem 0.15rem;\n  border: none;\n  border-bottom: 1px solid rgb(243, 244, 246);\n  background: transparent;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  color: rgb(17, 24, 39);\n}\n.row-last[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.row[_ngcontent-%COMP%]:hover {\n  background: rgb(249, 250, 251);\n}\n.row-ic[_ngcontent-%COMP%] {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n  color: rgb(107, 114, 128);\n  flex-shrink: 0;\n}\n.row-label[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 0.9rem;\n  font-weight: 500;\n}\n.row-chev[_ngcontent-%COMP%] {\n  color: rgb(37, 99, 235);\n  font-size: 1.25rem;\n  font-weight: 300;\n  line-height: 1;\n}\n.meta[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(87, 83, 78);\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n  margin-top: 0.35rem;\n}\n.card-actions-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.btn-live[_ngcontent-%COMP%] {\n  width: 100%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 999px;\n  padding: 0.62rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  white-space: nowrap;\n  cursor: pointer;\n  color: rgb(37, 99, 235);\n  background: rgb(255, 255, 255);\n  border: 1.5px solid rgb(37, 99, 235);\n  transition:\n    background-color 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.btn-live[_ngcontent-%COMP%]:hover {\n  background: rgb(239, 246, 255);\n  border-color: rgb(29, 78, 216);\n  color: rgb(29, 78, 216);\n}\n.btn-live-icon[_ngcontent-%COMP%] {\n  width: 1.05rem !important;\n  height: 1.05rem !important;\n  font-size: 1.05rem !important;\n  flex-shrink: 0;\n  color: inherit;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 6rem;\n  border: none;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: rgb(29, 78, 216);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 6rem;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border: 1px solid rgb(229, 231, 235);\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  border-color: rgb(209, 213, 219);\n  background: rgb(249, 250, 251);\n}\n.sl-mint-dialog[_ngcontent-%COMP%] {\n  width: min(92vw, 32rem);\n  max-width: 92vw;\n  max-height: 90dvh;\n  margin: auto;\n  padding: 0;\n  border: 0;\n  border-radius: 1.25rem;\n  background: transparent;\n  overflow: hidden;\n}\n.sl-mint-dialog[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\n.sl-mint-dialog[_ngcontent-%COMP%]::backdrop {\n  background: rgba(2, 6, 23, 0.58);\n  backdrop-filter: blur(2px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n.sl-mint-card[_ngcontent-%COMP%] {\n  max-height: 90dvh;\n  overflow-y: auto;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 1.25rem;\n  background: #ffffff;\n  padding: 1.5rem;\n  box-shadow: 0 24px 48px rgba(15, 23, 42, 0.2);\n}\n.sl-mint-card__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.sl-mint-card__eyebrow[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: rgb(37, 99, 235);\n}\n.sl-mint-card__title[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  font-size: 1.15rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n}\n.sl-mint-card__sub[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  font-size: 0.85rem;\n  color: rgb(107, 114, 128);\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .page[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .page[_ngcontent-%COMP%] {\n  background: #0f0f1f;\n}\n.dark[_nghost-%COMP%]   .hero-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n  background: rgba(43, 58, 240, 0.15);\n  border-color: rgba(79, 90, 246, 0.28);\n  color: rgb(129, 140, 248);\n}\n.dark[_nghost-%COMP%]   .title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .subtitle[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .subtitle[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb-sep[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .crumb-link[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-link[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb-here[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-here[_ngcontent-%COMP%] {\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .empty-hero-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-card[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .empty-hero-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-icon[_ngcontent-%COMP%] {\n  background: rgba(43, 58, 240, 0.15);\n  border-color: rgba(79, 90, 246, 0.28);\n  color: rgb(129, 140, 248);\n}\n.dark[_nghost-%COMP%]   .empty-hero-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .empty-hero-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-text[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);\n}\n.dark[_nghost-%COMP%]   .card-create[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      180deg,\n      rgba(37, 99, 235, 0.12) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n  border-color: rgba(96, 165, 250, 0.35);\n}\n.dark[_nghost-%COMP%]   .card-create-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-icon[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .card-create-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .card-create-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-text[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .logo-fallback[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .logo-fallback[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .card-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.2);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(96, 165, 250);\n}\n.dark[_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n  border-color: rgba(255, 255, 255, 0.1);\n  background: rgba(255, 255, 255, 0.04);\n  box-shadow: none;\n}\n.dark[_nghost-%COMP%]   .slug-strip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .slug-strip[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border-color: rgba(255, 255, 255, 0.08);\n}\n.dark[_nghost-%COMP%]   .slug-strip__code[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .slug-strip__code[_ngcontent-%COMP%] {\n  color: rgb(203, 213, 225);\n}\n.dark[_nghost-%COMP%]   .rows[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .rows[_ngcontent-%COMP%] {\n  border-top-color: rgba(255, 255, 255, 0.06);\n}\n.dark[_nghost-%COMP%]   .row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(255, 255, 255, 0.06);\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .row[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .row[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.04);\n}\n.dark[_nghost-%COMP%]   .row-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row-ic[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .row-chev[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row-chev[_ngcontent-%COMP%] {\n  color: rgb(129, 140, 248);\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%] {\n  background: transparent;\n  border-color: rgb(96, 165, 250);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:hover {\n  background: rgba(37, 99, 235, 0.15);\n}\n.dark[_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  color: #f8fafc;\n  border-color: rgba(255, 255, 255, 0.1);\n}\n.dark[_nghost-%COMP%]   .meta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .meta[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .sl-mint-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sl-mint-card[_ngcontent-%COMP%] {\n  color-scheme: dark;\n  border-color: rgba(255, 255, 255, 0.12);\n  background: #111827;\n}\n.dark[_nghost-%COMP%]   .sl-mint-card__title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sl-mint-card__title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .sl-mint-card__sub[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sl-mint-card__sub[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n/*# sourceMappingURL=smart-link-project-list.component.css.map */"], changeDetection: 0 });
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
    <div class="page">
        <div class="inner">
            <header class="hero">
                <div class="hero-icon">
                    <mat-icon svgIcon="heroicons_outline:link"></mat-icon>
                </div>
                <div>
                    <h1 class="title">{{ t('smartLinks.list.title') }}</h1>
                    <p class="subtitle">{{ t('smartLinks.list.subtitle') }}</p>
                </div>
            </header>

            <div class="crumb">
                <a routerLink="/chat" class="crumb-link">Verifik</a>
                <span class="crumb-sep">/</span>
                <span class="crumb-here">{{ t('nav.smart_links') }}</span>
                <span class="crumb-sep">/</span>
                <span class="crumb-here">{{ t('smartLinks.list.title') }}</span>
            </div>

            <div class="mb-4 flex flex-wrap items-center justify-end gap-3">
                <app-team-filter-select
                    [value]="selectedTeam()"
                    (valueChange)="onTeamFilterChange($event)"
                    (teamsLoaded)="availableTeams.set($event)"
                ></app-team-filter-select>
            </div>

            @if (!isAuthenticated()) {
                <div class="empty-hero-card">
                    <div class="empty-hero-icon">
                        <mat-icon svgIcon="heroicons_outline:link"></mat-icon>
                    </div>
                    <h2 class="empty-hero-title">{{ t('smartLinks.list.emptyTitle') }}</h2>
                    <p class="empty-hero-text">{{ t('smartLinks.list.emptySubtitle') }}</p>
                    <div class="mt-6 flex flex-wrap justify-center gap-3">
                        <button
                            mat-flat-button
                            color="primary"
                            type="button"
                            class="empty-hero-cta"
                            (click)="promptSignIn()"
                        >
                            {{ t('smartLinks.list.signInCta') }}
                        </button>
                        <button
                            mat-stroked-button
                            type="button"
                            class="empty-hero-cta"
                            (click)="createNew()"
                        >
                            {{ t('smartLinks.list.createCta') }}
                        </button>
                    </div>
                </div>
            } @else if (loading()) {
                <div class="state-loading">
                    <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
                </div>
            } @else if (error()) {
                <div class="banner-error flex items-center justify-between gap-3">
                    <span>{{ error() }}</span>
                    <button mat-stroked-button type="button" (click)="loadProjects()">
                        {{ t('smartLinks.actions.retry') }}
                    </button>
                </div>
            } @else if (projects().length === 0) {
                <div class="empty-hero-card">
                    <div class="empty-hero-icon">
                        <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                    </div>
                    <h2 class="empty-hero-title">{{ t('smartLinks.list.emptyTitle') }}</h2>
                    <p class="empty-hero-text">{{ t('smartLinks.list.emptySubtitle') }}</p>
                    <button
                        *hasStaffPermission="'smartLinks.create'"
                        mat-flat-button
                        color="primary"
                        type="button"
                        class="empty-hero-cta"
                        (click)="createNew()"
                    >
                        <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                        {{ t('smartLinks.list.createCta') }}
                    </button>
                </div>
            } @else {
                @if (projects().length > 3) {
                    <div class="mb-5 max-w-md">
                        <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                            <mat-icon matPrefix class="mr-1.5 text-stone-400">search</mat-icon>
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

                <div class="grid">
                    <!-- Dashed Create New Card mirroring AccessProjectListComponent -->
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
                                    <button *hasStaffPermission="'smartLinks.delete'" mat-menu-item type="button" class="!text-red-600 dark:!text-red-400" (click)="openDeleteHubDialog(project, $event)">
                                        <mat-icon class="menu-item-icon !text-red-600 dark:!text-red-400">delete_outline</mat-icon>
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

                            <!-- Step shortcut rows matching SmartAccess -->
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

                            <div class="meta">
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
    </div>

    <!-- Native modal dialog for Mint Test Link & QR (per modern-web-guidance dialog spec) -->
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
                    <button mat-icon-button type="button" (click)="closeMintModal()" [attr.aria-label]="t('close')">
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

                <div class="mb-3 flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 dark:border-gray-800 dark:bg-gray-900">
                    <div class="min-w-0">
                        <p class="m-0 text-xs font-semibold text-stone-900 dark:text-white">
                            {{ t('smartLinks.detail.requireDocumentLabel') }}
                        </p>
                        <p class="m-0 text-[11px] text-stone-500 dark:text-stone-300">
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
                <div class="mb-4 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 dark:border-gray-800 dark:bg-gray-900">
                    <div class="flex items-center justify-between gap-3">
                        <div class="min-w-0">
                            <p class="m-0 text-xs font-semibold text-stone-900 dark:text-white">
                                {{ t('smartLinks.mintModal.sendImmediatelyLabel') }}
                            </p>
                            <p class="m-0 text-[11px] text-stone-500 dark:text-stone-300">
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
                            mat-flat-button
                            color="primary"
                            type="button"
                            class="rounded-xl whitespace-nowrap"
                            [disabled]="mintLoading()"
                            (click)="regenerateTestLink()"
                        >
                            <mat-icon class="!h-4 !w-4 mr-1">{{ mintSendImmediately ? 'send' : 'autorenew' }}</mat-icon>
                            {{ mintSendImmediately ? t('smartLinks.mintModal.generateAndSendBtn') : t('smartLinks.mintModal.regenerateBtn') }}
                        </button>
                    </div>
                </div>

                @if (mintLoading()) {
                    <div class="flex flex-col items-center gap-3 py-8">
                        <mat-progress-spinner diameter="32" mode="indeterminate"></mat-progress-spinner>
                        <p class="m-0 text-xs text-stone-500 dark:text-stone-300">
                            {{ t('smartLinks.mintModal.minting') }}
                        </p>
                    </div>
                } @else if (mintError()) {
                    <div class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
                        {{ mintError() }}
                    </div>
                } @else if (mintedSession()) {
                    <div class="flex flex-col items-center gap-4">
                        @if (mintDispatchResult(); as disp) {
                            <div
                                class="flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium"
                                [ngClass]="disp.status === 'sent'
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200'
                                    : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200'"
                            >
                                <mat-icon class="!h-4 !w-4 shrink-0">{{ disp.status === 'sent' ? 'check_circle' : 'warning_amber' }}</mat-icon>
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
                            class="h-44 w-44 rounded-xl border border-stone-200 bg-white p-2 dark:border-gray-700"
                        />

                        <div class="w-full space-y-2">
                            <span class="block text-xs font-semibold text-stone-600 dark:text-stone-300">
                                {{ t('smartLinks.mintModal.signedUrl') }}
                            </span>
                            <div class="flex items-center gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                <code class="min-w-0 flex-1 break-all text-xs text-stone-800 dark:text-stone-200">
                                    {{ mintedSession()!.url }}
                                </code>
                                <button
                                    mat-icon-button
                                    type="button"
                                    (click)="copyValue(mintedSession()!.url)"
                                    [attr.aria-label]="t('smartLinks.actions.copy')"
                                >
                                    <mat-icon>content_copy</mat-icon>
                                </button>
                            </div>
                        </div>

                        <div class="flex w-full items-center justify-between text-xs text-stone-500 dark:text-stone-300">
                            <span>
                                {{ t('smartLinks.mintModal.shortCode') }}:
                                <strong class="font-mono text-stone-900 dark:text-white">{{ mintedSession()!.shortCode }}</strong>
                            </span>
                            <a
                                mat-stroked-button
                                [href]="mintedSession()!.url"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="rounded-full whitespace-nowrap"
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
`, styles: ["/* src/app/modules/smart-links/project-list/smart-link-project-list.component.scss */\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .overflow-auto, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #f87171;\n  background-color: rgba(127, 29, 29, 0.25);\n}\n:host-context(.dark) .mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #f87171;\n}\n:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #dc2626;\n  background-color: rgba(254, 242, 242, 0.7);\n}\n.mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #dc2626;\n}\n:is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .card-create-cta) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .record-stepper-btn) {\n    min-height: 48px;\n  }\n  button[mat-icon-button] {\n    min-width: 48px;\n    min-height: 48px;\n  }\n}\n:host {\n  display: block;\n}\n.page {\n  min-height: 100%;\n  background: rgb(249, 250, 251);\n}\n.inner {\n  max-width: 72rem;\n  margin: 0 auto;\n  padding: 2rem 1.25rem 3rem;\n}\n.hero {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.hero-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(37, 99, 235);\n  flex-shrink: 0;\n}\n.hero-icon mat-icon {\n  width: 26px;\n  height: 26px;\n  font-size: 26px;\n}\n.title {\n  margin: 0;\n  font-size: 1.875rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.subtitle {\n  margin: 0.4rem 0 0;\n  font-size: 1rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.crumb {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n  margin-bottom: 1.5rem;\n}\n.crumb-link {\n  color: rgb(55, 65, 81);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.crumb-sep {\n  margin: 0 0.35rem;\n  color: rgb(209, 213, 219);\n}\n.crumb-here {\n  color: rgb(75, 85, 99);\n}\n.state-loading {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.banner-error {\n  border-radius: 12px;\n  border: 1px solid rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(127, 29, 29);\n  padding: 0.85rem 1rem;\n  font-size: 0.9rem;\n}\n.empty-hero-card {\n  max-width: 36rem;\n  margin: 0 auto;\n  text-align: center;\n  padding: 2.75rem 1.75rem 2.25rem;\n  border-radius: 18px;\n  border: 1px solid rgb(229, 231, 235);\n  background:\n    linear-gradient(\n      180deg,\n      #fff 0%,\n      rgb(248, 250, 252) 100%);\n  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.08);\n}\n.empty-hero-icon {\n  width: 4rem;\n  height: 4rem;\n  margin: 0 auto 1.25rem;\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n}\n.empty-hero-icon mat-icon {\n  width: 2.25rem;\n  height: 2.25rem;\n  font-size: 2.25rem;\n}\n.empty-hero-title {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.empty-hero-text {\n  margin: 0.65rem auto 0;\n  max-width: 26rem;\n  font-size: 0.9375rem;\n  line-height: 1.55;\n  color: rgb(107, 114, 128);\n}\n.empty-hero-cta {\n  margin-top: 1.5rem;\n  min-width: 11rem;\n  border-radius: 12px !important;\n  padding: 0.5rem 1.25rem !important;\n  font-weight: 600 !important;\n}\n.grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.1rem 1.15rem 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n  text-align: left;\n}\n.card:hover {\n  border-color: rgb(209, 213, 219);\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);\n}\n.card-create {\n  appearance: none;\n  background:\n    linear-gradient(\n      180deg,\n      rgb(239, 246, 255) 0%,\n      #ffffff 100%);\n  border-style: dashed;\n  border-color: rgb(191, 219, 254);\n  align-items: stretch;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    box-shadow 0.15s ease,\n    transform 0.15s ease;\n}\n.card-create:hover {\n  border-color: rgb(96, 165, 250);\n  background:\n    linear-gradient(\n      180deg,\n      rgb(219, 234, 254) 0%,\n      #ffffff 100%);\n  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.12);\n  transform: translateY(-1px);\n}\n.card-create-icon {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.card-create-icon mat-icon {\n  width: 1.85rem;\n  height: 1.85rem;\n  font-size: 1.85rem;\n}\n.card-create-copy {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.card-create-title {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n  color: rgb(17, 24, 39);\n}\n.card-create-text {\n  margin: 0.35rem 0 0;\n  color: rgb(75, 85, 99);\n  font-size: 0.875rem;\n  line-height: 1.5;\n}\n.card-create-cta {\n  margin-top: auto;\n  align-self: flex-end;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.55rem 1rem;\n  border-radius: 999px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  font-weight: 600;\n  font-size: 0.875rem;\n  white-space: nowrap;\n}\n.card-top {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 0.65rem;\n  position: relative;\n}\n.card-brand {\n  flex-shrink: 0;\n}\n.logo {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  object-fit: contain;\n}\n.logo-fallback {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(243, 244, 246);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(107, 114, 128);\n}\n.card-heading {\n  flex: 1;\n  min-width: 0;\n}\n.card-title {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.status-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  border-radius: 999px;\n  padding: 0.2rem 0.55rem 0.2rem 0.4rem;\n  font-size: 0.72rem;\n  font-weight: 650;\n  letter-spacing: 0.02em;\n}\n.pill-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.pill-on {\n  background: rgb(219, 234, 254);\n  color: rgb(30, 64, 175);\n}\n.pill-on .pill-dot {\n  background: rgb(37, 99, 235);\n}\n.pill-off {\n  background: rgb(243, 244, 246);\n  color: rgb(75, 85, 99);\n}\n.pill-off .pill-dot {\n  background: rgb(156, 163, 175);\n}\n.menu-btn {\n  flex-shrink: 0;\n  margin: 0;\n  justify-self: end;\n  align-self: start;\n  color: rgb(55, 65, 81);\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 999px;\n  background: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n}\n.menu-item-icon {\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  font-size: 1.15rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: rgb(107, 114, 128);\n}\n.slug-strip {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  border-radius: 10px;\n  background: rgb(248, 250, 252);\n  border: 1px solid rgb(241, 245, 249);\n  padding: 0.4rem 0.65rem;\n}\n.slug-strip__code {\n  min-width: 0;\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 0.75rem;\n  color: rgb(71, 85, 105);\n}\n.slug-strip__copy {\n  border: 0;\n  background: transparent;\n  color: rgb(100, 116, 139);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  padding: 0.15rem;\n  border-radius: 6px;\n}\n.slug-strip__copy:hover {\n  color: rgb(15, 23, 42);\n  background: rgb(226, 232, 240);\n}\n.slug-strip__copy mat-icon {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.rows {\n  border-top: 1px solid rgb(243, 244, 246);\n  margin-top: 0.15rem;\n}\n.row {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.62rem 0.15rem;\n  border: none;\n  border-bottom: 1px solid rgb(243, 244, 246);\n  background: transparent;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  color: rgb(17, 24, 39);\n}\n.row-last {\n  border-bottom: none;\n}\n.row:hover {\n  background: rgb(249, 250, 251);\n}\n.row-ic {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n  color: rgb(107, 114, 128);\n  flex-shrink: 0;\n}\n.row-label {\n  flex: 1;\n  font-size: 0.9rem;\n  font-weight: 500;\n}\n.row-chev {\n  color: rgb(37, 99, 235);\n  font-size: 1.25rem;\n  font-weight: 300;\n  line-height: 1;\n}\n.meta {\n  font-size: 0.75rem;\n  color: rgb(87, 83, 78);\n}\n.card-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n  margin-top: 0.35rem;\n}\n.card-actions-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.btn-live {\n  width: 100%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 999px;\n  padding: 0.62rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  white-space: nowrap;\n  cursor: pointer;\n  color: rgb(37, 99, 235);\n  background: rgb(255, 255, 255);\n  border: 1.5px solid rgb(37, 99, 235);\n  transition:\n    background-color 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.btn-live:hover {\n  background: rgb(239, 246, 255);\n  border-color: rgb(29, 78, 216);\n  color: rgb(29, 78, 216);\n}\n.btn-live-icon {\n  width: 1.05rem !important;\n  height: 1.05rem !important;\n  font-size: 1.05rem !important;\n  flex-shrink: 0;\n  color: inherit;\n}\n.btn-primary {\n  flex: 1;\n  min-width: 6rem;\n  border: none;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.btn-primary:hover {\n  background: rgb(29, 78, 216);\n}\n.btn-secondary {\n  flex: 1;\n  min-width: 6rem;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border: 1px solid rgb(229, 231, 235);\n}\n.btn-secondary:hover {\n  border-color: rgb(209, 213, 219);\n  background: rgb(249, 250, 251);\n}\n.sl-mint-dialog {\n  width: min(92vw, 32rem);\n  max-width: 92vw;\n  max-height: 90dvh;\n  margin: auto;\n  padding: 0;\n  border: 0;\n  border-radius: 1.25rem;\n  background: transparent;\n  overflow: hidden;\n}\n.sl-mint-dialog:modal {\n  overscroll-behavior: contain;\n}\n.sl-mint-dialog::backdrop {\n  background: rgba(2, 6, 23, 0.58);\n  backdrop-filter: blur(2px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n.sl-mint-card {\n  max-height: 90dvh;\n  overflow-y: auto;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 1.25rem;\n  background: #ffffff;\n  padding: 1.5rem;\n  box-shadow: 0 24px 48px rgba(15, 23, 42, 0.2);\n}\n.sl-mint-card__head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.sl-mint-card__eyebrow {\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: rgb(37, 99, 235);\n}\n.sl-mint-card__title {\n  margin: 0.2rem 0 0;\n  font-size: 1.15rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n}\n.sl-mint-card__sub {\n  margin: 0.2rem 0 0;\n  font-size: 0.85rem;\n  color: rgb(107, 114, 128);\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .page {\n  background: #0f0f1f;\n}\n:host-context(.dark) .hero-icon {\n  background: rgba(43, 58, 240, 0.15);\n  border-color: rgba(79, 90, 246, 0.28);\n  color: rgb(129, 140, 248);\n}\n:host-context(.dark) .title {\n  color: #f8fafc;\n}\n:host-context(.dark) .subtitle,\n:host-context(.dark) .crumb,\n:host-context(.dark) .crumb-sep {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .crumb-link,\n:host-context(.dark) .crumb-here {\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .empty-hero-card {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .empty-hero-icon {\n  background: rgba(43, 58, 240, 0.15);\n  border-color: rgba(79, 90, 246, 0.28);\n  color: rgb(129, 140, 248);\n}\n:host-context(.dark) .empty-hero-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .empty-hero-text {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .card {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);\n}\n:host-context(.dark) .card-create {\n  background:\n    linear-gradient(\n      180deg,\n      rgba(37, 99, 235, 0.12) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n  border-color: rgba(96, 165, 250, 0.35);\n}\n:host-context(.dark) .card-create-icon {\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .card-create-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .card-create-text {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .logo-fallback {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .card-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .pill-on {\n  background: rgba(37, 99, 235, 0.2);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .pill-on .pill-dot {\n  background: rgb(96, 165, 250);\n}\n:host-context(.dark) .pill-off {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .menu-btn {\n  color: rgb(148, 163, 184);\n  border-color: rgba(255, 255, 255, 0.1);\n  background: rgba(255, 255, 255, 0.04);\n  box-shadow: none;\n}\n:host-context(.dark) .slug-strip {\n  background: rgba(255, 255, 255, 0.04);\n  border-color: rgba(255, 255, 255, 0.08);\n}\n:host-context(.dark) .slug-strip__code {\n  color: rgb(203, 213, 225);\n}\n:host-context(.dark) .rows {\n  border-top-color: rgba(255, 255, 255, 0.06);\n}\n:host-context(.dark) .row {\n  border-bottom-color: rgba(255, 255, 255, 0.06);\n  color: #f8fafc;\n}\n:host-context(.dark) .row:hover {\n  background: rgba(255, 255, 255, 0.04);\n}\n:host-context(.dark) .row-ic {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .row-chev {\n  color: rgb(129, 140, 248);\n}\n:host-context(.dark) .btn-live {\n  background: transparent;\n  border-color: rgb(96, 165, 250);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .btn-live:hover {\n  background: rgba(37, 99, 235, 0.15);\n}\n:host-context(.dark) .btn-secondary {\n  background: rgba(255, 255, 255, 0.04);\n  color: #f8fafc;\n  border-color: rgba(255, 255, 255, 0.1);\n}\n:host-context(.dark) .meta {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .sl-mint-card {\n  color-scheme: dark;\n  border-color: rgba(255, 255, 255, 0.12);\n  background: #111827;\n}\n:host-context(.dark) .sl-mint-card__title {\n  color: #f8fafc;\n}\n:host-context(.dark) .sl-mint-card__sub {\n  color: rgb(148, 163, 184);\n}\n/*# sourceMappingURL=smart-link-project-list.component.css.map */\n"] }]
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
//# sourceMappingURL=chunk-CNV5GXKL.js.map
