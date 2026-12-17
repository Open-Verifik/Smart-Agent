import {
  SmartLinkProjectDeleteDialogComponent
} from "./chunk-UGI2CWZB.js";
import {
  SmartLinkLivePreviewComponent
} from "./chunk-QDLG2RDT.js";
import {
  SmartLinkSessionDeleteDialogComponent,
  SmartLinkSessionEditDialogComponent,
  SmartLinkSessionResendDialogComponent,
  formatSessionDate,
  resolveSessionTargetLabel,
  sessionStatePillClass
} from "./chunk-GLEYY2YQ.js";
import {
  SMART_LINK_STYLE_DEFAULTS,
  SmartLinksService
} from "./chunk-OBBI2TV7.js";
import "./chunk-UQNS6UTV.js";
import {
  require_browser
} from "./chunk-NN4S4CSJ.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-B7ZHSHY5.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-PVNAGTAY.js";
import "./chunk-KEYNDOVH.js";
import "./chunk-MTXLDCTH.js";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-LWVEZI5J.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-BMRKNOZU.js";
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
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-HJZ4SAGZ.js";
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
import {
  ActivatedRoute,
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
  computed,
  forkJoin,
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
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-H6CGBOPK.js";
import {
  __spreadProps,
  __spreadValues,
  __toESM
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-links/project-detail/smart-link-project-detail.component.ts
var import_qrcode = __toESM(require_browser());
var _c0 = (a0, a1) => ({ channel: a0, recipient: a1 });
var _c1 = (a0, a1, a2) => ({ channel: a0, recipient: a1, reason: a2 });
var _c2 = (a0) => ({ total: a0 });
var _c3 = (a0, a1) => ({ sent: a0, total: a1 });
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item._id;
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.project()._id);
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "button", 24);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_24_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openAllSessions());
    });
    \u0275\u0275elementStart(2, "mat-icon", 25);
    \u0275\u0275text(3, "list_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 24);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_24_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openLive());
    });
    \u0275\u0275elementStart(7, "mat-icon", 25);
    \u0275\u0275text(8, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 26);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_24_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editSetup(0));
    });
    \u0275\u0275elementStart(12, "mat-icon", 27);
    \u0275\u0275text(13, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 28)(17, "mat-icon");
    \u0275\u0275text(18, "more_vert");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "mat-menu", null, 0)(21, "button", 29);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_24_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editSetup(0));
    });
    \u0275\u0275elementStart(22, "mat-icon");
    \u0275\u0275text(23, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 29);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_24_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openAllSessions());
    });
    \u0275\u0275elementStart(27, "mat-icon");
    \u0275\u0275text(28, "list_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 30);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_24_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openDeleteHubDialog());
    });
    \u0275\u0275elementStart(32, "mat-icon", 31);
    \u0275\u0275text(33, "delete_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const hubActionsMenu_r4 = \u0275\u0275reference(20);
    const t_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessions.viewAllBtn"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.list.openLive"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.configureBtn"));
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", hubActionsMenu_r4);
    \u0275\u0275attribute("aria-label", t_r5("smartAccessProjects.list.moreActions"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(t_r5("smartLinks.list.setup"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessions.viewAllBtn"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.deleteHub"));
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275element(1, "mat-progress-spinner", 32);
    \u0275\u0275elementEnd();
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.error(), " ");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 37);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r7 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("src", brand_r7.logo, \u0275\u0275sanitizeUrl);
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 99);
    \u0275\u0275text(1, "link");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r7 = \u0275\u0275readContextLet(0);
    \u0275\u0275styleProp("color", brand_r7.titleColor);
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 100);
  }
  if (rf & 2) {
    const sw_r8 = ctx.$implicit;
    \u0275\u0275styleProp("background-color", sw_r8.value);
    \u0275\u0275attribute("title", sw_r8.label + ": " + sw_r8.value);
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 101);
    \u0275\u0275element(1, "img", 102);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r7 = \u0275\u0275readContextLet(0);
    \u0275\u0275styleProp("background-color", brand_r7.imageBackgroundColor);
    \u0275\u0275advance();
    \u0275\u0275property("src", brand_r7.image, \u0275\u0275sanitizeUrl);
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_101_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 62)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 107);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_101_Conditional_15_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(4);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintSendCountryCode, $event) || (ctx_r1.mintSendCountryCode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dialogs.countryCodeLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintSendCountryCode);
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_101_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 81)(1, "mat-form-field", 62)(2, "mat-label");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-select", 66);
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_101_Template_mat_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onMintSendChannelChanged($event));
    });
    \u0275\u0275elementStart(5, "mat-option", 103);
    \u0275\u0275text(6, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-option", 104);
    \u0275\u0275text(8, "WhatsApp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-option", 105);
    \u0275\u0275text(10, "SMS");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "mat-form-field", 62)(12, "mat-label");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 106);
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_101_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onMintSendRecipientInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(15, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_101_Conditional_15_Template, 4, 2, "mat-form-field", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dispatch.channel"));
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.mintSendChannel);
    \u0275\u0275advance(7);
    \u0275\u0275classProp("sm:col-span-2", ctx_r1.mintSendChannel === "email");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dispatch.recipient"));
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.mintSendRecipient)("placeholder", ctx_r1.mintSendChannel === "email" ? "user@company.com" : "3001234567");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mintSendChannel !== "email" ? 15 : -1);
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_104_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 84);
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_105_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.mintSendImmediately ? "send" : "add_link", " ");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_108_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 85);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.mintError());
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_109_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 108)(1, "mat-icon", 119);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 120);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const disp_r12 = ctx;
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275property("ngClass", disp_r12.status === "sent" ? "border-emerald-200/90 bg-white/85 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-200" : "border-rose-200/90 bg-rose-50 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-200");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", disp_r12.status === "sent" ? "check_circle" : "error_outline", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", disp_r12.status === "sent" ? t_r5("smartLinks.mintModal.deliverySent", \u0275\u0275pureFunction2(3, _c0, disp_r12.channel, disp_r12.recipient)) : t_r5("smartLinks.mintModal.deliveryFailed", \u0275\u0275pureFunction3(6, _c1, disp_r12.channel, disp_r12.recipient, disp_r12.errorMessage || "dispatch_failed")), " ");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_109_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 114);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r13 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (m_r13.prefill == null ? null : m_r13.prefill.email) || (m_r13.prefill == null ? null : m_r13.prefill.phone), " ");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_109_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 86);
    \u0275\u0275template(1, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_109_Conditional_1_Template, 5, 10, "div", 108);
    \u0275\u0275elementStart(2, "div", 109);
    \u0275\u0275element(3, "img", 110);
    \u0275\u0275elementStart(4, "div", 111)(5, "div", 18)(6, "span", 112);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 113);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_109_Conditional_10_Template, 2, 1, "span", 114);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "code", 115);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 116)(14, "button", 117);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_109_Template_button_click_14_listener() {
      const m_r13 = \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyText("minted", m_r13.url));
    });
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "a", 118);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const m_r13 = ctx;
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.mintDispatchResult()) ? 1 : -1, tmp_6_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", m_r13.qrDataUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", m_r13.shortCode, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", m_r13.requireDocument ? "border border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-200" : "border border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", m_r13.requireDocument ? t_r5("smartLinks.detail.badgeDocAndFace") : t_r5("smartLinks.detail.badgeFaceOnly"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((m_r13.prefill == null ? null : m_r13.prefill.email) || (m_r13.prefill == null ? null : m_r13.prefill.phone) ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r13.url);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiedKey() === "minted" ? t_r5("smartLinks.actions.copied") : t_r5("smartLinks.actions.copy"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("href", m_r13.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.list.openLive"), " ");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87);
    \u0275\u0275element(1, "img", 121);
    \u0275\u0275elementStart(2, "span", 122);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.staticQrDataUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.qrCaption"), " ");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_For_125_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 89)(1, "mat-icon", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const idType_r14 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", idType_r14 === "phone" ? "smartphone" : "mail_outline", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.identifiers." + idType_r14 + ".label"), " ");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_131_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 92)(1, "button", 123);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_131_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openAllSessions());
    });
    \u0275\u0275elementStart(2, "span", 124);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong", 125);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 123);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_131_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openAllSessions("OPENED,ROUTED,COMPLETED"));
    });
    \u0275\u0275elementStart(7, "span", 124);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "strong", 125);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 123);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_131_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openAllSessions("ROUTED,COMPLETED"));
    });
    \u0275\u0275elementStart(12, "span", 124);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "strong", 125);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 123);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_131_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openAllSessions("COMPLETED"));
    });
    \u0275\u0275elementStart(17, "span", 124);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "strong", 125);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "button", 126);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_131_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openAllSessions("COMPLETED"));
    });
    \u0275\u0275elementStart(22, "span", 124);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "strong", 127);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const stats_r16 = ctx;
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.analytics.created"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", stats_r16.total, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.analytics.opened"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", stats_r16.opened, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.analytics.routed"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", stats_r16.routed, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.analytics.completed"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", stats_r16.completed, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.analytics.conversion"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", stats_r16.conversionRate, "% ");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 145);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.noSessions"), " ");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r20);
      const s_r19 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openResendDialog(s_r19));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.resendLink"));
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Conditional_30_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const s_r19 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.revoke(s_r19));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "block");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.revoke"));
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Conditional_31_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const s_r19 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openDeleteDialog(s_r19));
    });
    \u0275\u0275elementStart(1, "mat-icon", 31);
    \u0275\u0275text(2, "delete_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.delete"));
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 153);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Template_tr_click_0_listener() {
      const s_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openSessionDetail(s_r19));
    });
    \u0275\u0275elementStart(1, "td", 154);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 155);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 156)(6, "span", 157);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 156)(9, "span", 158);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td", 159);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 160);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Template_td_click_13_listener($event) {
      \u0275\u0275restoreView(_r18);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(14, "button", 161)(15, "mat-icon");
    \u0275\u0275text(16, "more_vert");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "mat-menu", null, 1)(19, "button", 29);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Template_button_click_19_listener() {
      const s_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openSessionDetail(s_r19));
    });
    \u0275\u0275elementStart(20, "mat-icon");
    \u0275\u0275text(21, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "button", 29);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Template_button_click_24_listener() {
      const s_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openEditDialog(s_r19));
    });
    \u0275\u0275elementStart(25, "mat-icon");
    \u0275\u0275text(26, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(29, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Conditional_29_Template, 5, 1, "button", 162)(30, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Conditional_30_Template, 5, 1, "button", 162)(31, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Conditional_31_Template, 5, 1, "button", 163);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r19 = ctx.$implicit;
    const sessionMenu_r23 = \u0275\u0275reference(18);
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", s_r19.shortCode, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.sessionIdentityLabel(s_r19), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", s_r19.requireDocument ? "border border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-200" : "border border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r19.requireDocument ? t_r5("smartLinks.detail.badgeDocAndFace") : t_r5("smartLinks.detail.badgeFaceOnly"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.statePillClass(s_r19.state));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r19.state, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", s_r19.createdByChannel || "portal", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matMenuTriggerFor", sessionMenu_r23);
    \u0275\u0275attribute("aria-label", t_r5("smartLinks.sessions.rowActions"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.viewDetails"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.editLink"));
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r19.state !== "COMPLETED" && s_r19.state !== "REVOKED" ? 29 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r19.state !== "COMPLETED" && s_r19.state !== "REVOKED" && s_r19.state !== "EXPIRED" ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r19.state !== "COMPLETED" ? 31 : -1);
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 146)(1, "table", 147)(2, "thead")(3, "tr", 148)(4, "th", 149);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 149);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 149);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 149);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 149);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "th", 150);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "tbody", 151);
    \u0275\u0275repeaterCreate(16, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_For_17_Template, 32, 14, "tr", 152, _forTrack1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.colCode"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.colIdentity"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.colRequirement"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.colState"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.colChannel"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.sessions());
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 128)(1, "h3", 75);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 18)(4, "button", 129);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openAllSessions());
    });
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 25);
    \u0275\u0275text(8, "arrow_forward");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 129);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.loadHub());
    });
    \u0275\u0275elementStart(10, "mat-icon", 25);
    \u0275\u0275text(11, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(14, "div", 130)(15, "mat-form-field", 131)(16, "mat-icon", 132);
    \u0275\u0275text(17, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 106);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.sessionSearch, $event) || (ctx_r1.sessionSearch = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Template_input_ngModelChange_18_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onQuickSessionSearch());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "mat-form-field", 133)(20, "mat-label");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-select", 134);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Template_mat_select_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.sessionStateFilter, $event) || (ctx_r1.sessionStateFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("selectionChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Template_mat_select_selectionChange_22_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onQuickFilterChange());
    });
    \u0275\u0275elementStart(23, "mat-option", 135);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-option", 136);
    \u0275\u0275text(26, "CREATED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "mat-option", 137);
    \u0275\u0275text(28, "OPENED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "mat-option", 138);
    \u0275\u0275text(30, "ROUTED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "mat-option", 139);
    \u0275\u0275text(32, "COMPLETED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "mat-option", 140);
    \u0275\u0275text(34, "EXPIRED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "mat-option", 141);
    \u0275\u0275text(36, "REVOKED");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "mat-form-field", 142)(38, "mat-label");
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "mat-select", 134);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Template_mat_select_ngModelChange_40_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.sessionDocFilter, $event) || (ctx_r1.sessionDocFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("selectionChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Template_mat_select_selectionChange_40_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onQuickFilterChange());
    });
    \u0275\u0275elementStart(41, "mat-option", 135);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "mat-option", 143);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "mat-option", 144);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(47, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_47_Template, 2, 1, "p", 145)(48, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Conditional_48_Template, 18, 5, "div", 146);
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.recentSessions"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessions.viewAllBtn"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.refresh"));
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.sessionSearch);
    \u0275\u0275property("placeholder", t_r5("smartLinks.sessions.searchPlaceholder"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessions.filterState"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.sessionStateFilter);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessions.filterAll"));
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.colRequirement"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.sessionDocFilter);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessions.filterAll"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.badgeFaceOnly"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.badgeDocAndFace"));
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.sessions().length ? 47 : 48);
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 175);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.dispatchError(), " ");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 176);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dr_r25 = ctx;
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dr_r25.processing ? t_r5("smartLinks.dispatch.batchQueued", \u0275\u0275pureFunction1(1, _c2, dr_r25.total)) : t_r5("smartLinks.dispatch.batchDone", \u0275\u0275pureFunction2(3, _c3, dr_r25.sent, dr_r25.total)), " ");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 164)(1, "div", 165)(2, "h3", 75);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-form-field", 166)(5, "mat-label");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-select", 66);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Template_mat_select_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.quickChannel, $event) || (ctx_r1.quickChannel = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(8, "mat-option", 103);
    \u0275\u0275text(9, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-option", 104);
    \u0275\u0275text(11, "WhatsApp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-option", 105);
    \u0275\u0275text(13, "SMS");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "mat-form-field", 166)(15, "mat-label");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 106);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.quickRecipient, $event) || (ctx_r1.quickRecipient = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "mat-form-field", 166)(19, "mat-label");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 167);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.quickName, $event) || (ctx_r1.quickName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 168);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.sendQuickDispatch());
    });
    \u0275\u0275elementStart(23, "mat-icon", 27);
    \u0275\u0275text(24, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 165)(28, "h3", 75);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-form-field", 166)(31, "mat-label");
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "input", 167);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Template_input_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.campaignName, $event) || (ctx_r1.campaignName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "input", 169);
    \u0275\u0275listener("change", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Template_input_change_34_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onCsvFileSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "mat-form-field", 166)(36, "mat-label");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "textarea", 170);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Template_textarea_ngModelChange_38_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.csvContent, $event) || (ctx_r1.csvContent = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 171)(40, "div", 15)(41, "p", 172);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "p", 173);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "mat-slide-toggle", 174);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Template_mat_slide_toggle_ngModelChange_45_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.csvRequireDocument, $event) || (ctx_r1.csvRequireDocument = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "button", 168);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.sendCsvCampaign());
    });
    \u0275\u0275elementStart(47, "mat-icon", 27);
    \u0275\u0275text(48, "campaign");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "span");
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(51, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Conditional_51_Template, 2, 1, "div", 175)(52, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Conditional_52_Template, 2, 6, "div", 176);
  }
  if (rf & 2) {
    let tmp_27_0;
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.dispatch.quickTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dispatch.channel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.quickChannel);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dispatch.recipient"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.quickRecipient);
    \u0275\u0275property("placeholder", ctx_r1.quickChannel === "email" ? "user@company.com" : "+573001234567");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dispatch.name"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.quickName);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.dispatchBusy());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dispatch.sendBtn"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.dispatch.csvTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dispatch.campaign"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.campaignName);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dispatch.csvHint"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.csvContent);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.dispatch.csvRequireDocLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.dispatch.csvRequireDocHint"), " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.csvRequireDocument);
    \u0275\u0275property("disabled", ctx_r1.dispatchBusy());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.dispatchBusy());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dispatch.sendCsvBtn"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.dispatchError() ? 51 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_27_0 = ctx_r1.dispatchResult()) ? 52 : -1, tmp_27_0);
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_141_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "div", 177)(2, "div", 178)(3, "button", 179);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_141_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.kitTab.set("prompt"));
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 179);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_141_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.kitTab.set("mcp"));
    });
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 179);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_141_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.kitTab.set("embed"));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 179);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_141_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.kitTab.set("curl"));
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 180);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_141_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyText("kit", ctx_r1.activeKitText()));
    });
    \u0275\u0275elementStart(12, "mat-icon", 27);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "pre", 181)(17, "code");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.kitTab() === "prompt" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.kit.tabPrompt"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.kitTab() === "mcp" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.kit.tabMcp"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.kitTab() === "embed" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.kit.tabEmbed"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.kitTab() === "curl" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.kit.tabCurl"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiedKey() === "kit" ? "check" : "content_copy", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiedKey() === "kit" ? t_r5("smartLinks.actions.copied") : t_r5("smartLinks.kit.copyBtn"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.activeKitText());
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 23)(2, "section", 33)(3, "div", 34)(4, "div", 35)(5, "div", 36);
    \u0275\u0275template(6, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_6_Template, 1, 1, "img", 37)(7, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_7_Template, 2, 2, "mat-icon", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 15)(9, "p", 39);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 40);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 41)(14, "span", 42);
    \u0275\u0275element(15, "span", 43);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 44);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 45);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editSetup(3));
    });
    \u0275\u0275elementStart(20, "mat-icon", 46);
    \u0275\u0275text(21, "palette");
    \u0275\u0275elementEnd();
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(23, "div", 47);
    \u0275\u0275repeaterCreate(24, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_For_25_Template, 1, 3, "span", 48, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(26, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_26_Template, 2, 3, "div", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "section", 50)(28, "header", 51)(29, "div")(30, "h2", 52);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "p", 53);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "button", 54);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_button_click_34_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editSetup(2));
    });
    \u0275\u0275elementStart(35, "mat-icon", 25);
    \u0275\u0275text(36, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span");
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(39, "div", 55)(40, "div", 56)(41, "div", 57)(42, "code", 58);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "button", 59);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_button_click_44_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyText("public", ctx_r1.publicUrl()));
    });
    \u0275\u0275elementStart(45, "mat-icon", 60);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(47, "div", 61)(48, "mat-form-field", 62)(49, "mat-label");
    \u0275\u0275text(50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "input", 63);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_input_ngModelChange_51_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintEmail, $event) || (ctx_r1.mintEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_input_ngModelChange_51_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMintPrefillChanged());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "mat-form-field", 62)(53, "mat-label");
    \u0275\u0275text(54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "input", 64);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_input_ngModelChange_55_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintPhone, $event) || (ctx_r1.mintPhone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_input_ngModelChange_55_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMintPrefillChanged());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "mat-form-field", 62)(57, "mat-label");
    \u0275\u0275text(58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "input", 65);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_input_ngModelChange_59_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintFullName, $event) || (ctx_r1.mintFullName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "mat-form-field", 62)(61, "mat-label");
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "mat-select", 66);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_mat_select_ngModelChange_63_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintCompletion, $event) || (ctx_r1.mintCompletion = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(64, "mat-option", 67);
    \u0275\u0275text(65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "mat-option", 68);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "mat-option", 69);
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(70, "mat-form-field", 62)(71, "mat-label");
    \u0275\u0275text(72);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "input", 70);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_input_ngModelChange_73_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintTtlMinutes, $event) || (ctx_r1.mintTtlMinutes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(74, "mat-form-field", 62)(75, "mat-label");
    \u0275\u0275text(76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "input", 71);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_input_ngModelChange_77_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintExternalRef, $event) || (ctx_r1.mintExternalRef = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(78, "div", 72)(79, "div", 73)(80, "div", 74)(81, "mat-icon", 27);
    \u0275\u0275text(82, "badge");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "div")(84, "p", 75);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "p", 76);
    \u0275\u0275text(87);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(88, "mat-slide-toggle", 77);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_mat_slide_toggle_ngModelChange_88_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.mintRequireDocument, $event) || (ctx_r1.mintRequireDocument = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(89, "div", 78)(90, "div", 79)(91, "div", 73)(92, "div", 74)(93, "mat-icon", 27);
    \u0275\u0275text(94, "send");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "div")(96, "p", 75);
    \u0275\u0275text(97);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "p", 76);
    \u0275\u0275text(99);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(100, "mat-slide-toggle", 80);
    \u0275\u0275listener("change", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_mat_slide_toggle_change_100_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMintSendToggleChanged($event.checked));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(101, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_101_Template, 16, 8, "div", 81);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "div", 82)(103, "button", 83);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_button_click_103_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.mintSession());
    });
    \u0275\u0275template(104, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_104_Template, 1, 0, "mat-spinner", 84)(105, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_105_Template, 2, 1, "mat-icon", 27);
    \u0275\u0275elementStart(106, "span");
    \u0275\u0275text(107);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(108, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_108_Template, 2, 1, "span", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275template(109, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_109_Template, 18, 10, "div", 86);
    \u0275\u0275elementEnd();
    \u0275\u0275template(110, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_110_Template, 4, 2, "div", 87);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(111, "section", 50)(112, "header", 51)(113, "div")(114, "h2", 52);
    \u0275\u0275text(115);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(116, "p", 53);
    \u0275\u0275text(117);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(118, "button", 54);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_button_click_118_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editSetup(1));
    });
    \u0275\u0275elementStart(119, "mat-icon", 25);
    \u0275\u0275text(120, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(121, "span");
    \u0275\u0275text(122);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(123, "div", 88);
    \u0275\u0275repeaterCreate(124, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_For_125_Template, 4, 2, "span", 89, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(126, "span", 90);
    \u0275\u0275text(127);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(128, "span", 91);
    \u0275\u0275text(129);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(130, "section", 50);
    \u0275\u0275template(131, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_131_Template, 26, 10, "div", 92);
    \u0275\u0275elementStart(132, "div", 93)(133, "button", 94);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_button_click_133_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.activeTab.set("sessions"));
    });
    \u0275\u0275text(134);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(135, "button", 94);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_button_click_135_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.activeTab.set("dispatch"));
    });
    \u0275\u0275text(136);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(137, "button", 94);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template_button_click_137_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.activeTab.set("kit"));
    });
    \u0275\u0275text(138);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(139, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_139_Template, 49, 14)(140, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_140_Template, 53, 23)(141, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Conditional_141_Template, 19, 11, "div", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(142, "section", 95)(143, "div", 96)(144, "h2", 52);
    \u0275\u0275text(145);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(146, "p", 53);
    \u0275\u0275text(147);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(148, "div", 97);
    \u0275\u0275element(149, "smart-link-live-preview", 98);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_21_0;
    let tmp_53_0;
    let tmp_60_0;
    let tmp_61_0;
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const brand_r27 = \u0275\u0275storeLet(ctx_r1.brandPreview());
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", brand_r27.backgroundColor);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background-color", brand_r27.imageBackgroundColor || "#ffffff");
    \u0275\u0275advance();
    \u0275\u0275conditional(brand_r27.logo ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", brand_r27.textColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.badge"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", brand_r27.titleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.project().name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.isActiveFlow() ? "border border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300" : "border border-zinc-200/80 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isActiveFlow() ? "bg-emerald-500" : "bg-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isActiveFlow() ? t_r5("smartAccessProjects.list.active") : t_r5("smartAccessProjects.list.draft"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Style ", (((tmp_14_0 = ctx_r1.flow()) == null ? null : tmp_14_0.onboardingSettings == null ? null : tmp_14_0.onboardingSettings.verifyStyle) || "a").toUpperCase(), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", brand_r27.buttonColor)("color", brand_r27.buttonTextColor);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.detail.editBrand"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.swatchEntries());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(brand_r27.image ? 26 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.mintTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_21_0 = ctx_r1.flow()) == null ? null : tmp_21_0.security == null ? null : tmp_21_0.security.requireSignedSession) ? t_r5("smartLinks.detail.signedOnly") : t_r5("smartLinks.detail.publicSlugOpen"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartAccessProjects.detail.editSection"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.publicUrl());
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r5("smartLinks.actions.copy"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copiedKey() === "public" ? "check" : "content_copy");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.prefillEmail"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintEmail);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.prefillPhone"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintPhone);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.fullNameLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintFullName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.completionLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintCompletion);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.completionModes.receipt"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.completionModes.redirect"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.completionModes.postMessage"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.ttlMinutes"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintTtlMinutes);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.externalRef"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintExternalRef);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.requireDocumentLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.requireDocumentHint"), " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.mintRequireDocument);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.mintModal.sendImmediatelyLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.mintModal.sendImmediatelyHint"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.mintSendImmediately)("disabled", ctx_r1.mintBusy());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mintSendImmediately ? 101 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.mintBusy());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mintBusy() ? 104 : 105);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.mintSendImmediately ? t_r5("smartLinks.mintModal.generateAndSendBtn") : t_r5("smartLinks.detail.mintBtn"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mintError() ? 108 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_53_0 = ctx_r1.minted()) ? 109 : -1, tmp_53_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.staticQrDataUrl() ? 110 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.routingSummaryTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.routingSummarySubtitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartAccessProjects.detail.editSection"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.allowedIdentifiers());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.badgeAutoLiveness"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.completionModes." + (((tmp_60_0 = ctx_r1.flow()) == null ? null : tmp_60_0.completion == null ? null : tmp_60_0.completion.mode) || "receipt")), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_61_0 = ctx_r1.analytics()) ? 131 : -1, tmp_61_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.activeTab() === "sessions" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.tabs.sessions"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.activeTab() === "dispatch" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.tabs.dispatch"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.activeTab() === "kit" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.tabs.kit"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab() === "sessions" ? 139 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab() === "dispatch" ? 140 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab() === "kit" ? 141 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.detail.previewTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.preview.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("project", ctx_r1.project())("branding", ctx_r1.project().branding)("defaultDevice", "desktop");
  }
}
function SmartLinkProjectDetailComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 3)(2, "header", 4)(3, "div", 5)(4, "nav", 6)(5, "a", 7);
    \u0275\u0275text(6, " Verifik ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 8);
    \u0275\u0275text(8, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "a", 9);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-icon", 8);
    \u0275\u0275text(12, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 10);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 11)(16, "div", 12)(17, "button", 13);
    \u0275\u0275listener("click", function SmartLinkProjectDetailComponent_ng_container_0_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275elementStart(18, "mat-icon", 14);
    \u0275\u0275text(19, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 15)(21, "h1", 16);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, SmartLinkProjectDetailComponent_ng_container_0_Conditional_23_Template, 2, 1, "p", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(24, SmartLinkProjectDetailComponent_ng_container_0_Conditional_24_Template, 36, 8, "div", 18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "main", 19)(26, "div", 20);
    \u0275\u0275template(27, SmartLinkProjectDetailComponent_ng_container_0_Conditional_27_Template, 2, 0, "div", 21)(28, SmartLinkProjectDetailComponent_ng_container_0_Conditional_28_Template, 2, 1, "div", 22)(29, SmartLinkProjectDetailComponent_ng_container_0_Conditional_29_Template, 150, 77, "div", 23);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_5_0;
    let tmp_6_0;
    const t_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.list.title"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ((tmp_3_0 = ctx_r1.project()) == null ? null : tmp_3_0.name) || ctx_r1.projectId(), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r5("smartLinks.actions.backToList"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ((tmp_5_0 = ctx_r1.project()) == null ? null : tmp_5_0.name) || ctx_r1.projectId(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_6_0 = ctx_r1.project()) == null ? null : tmp_6_0._id) ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.project() && !ctx_r1.loading() ? 24 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.loading() ? 27 : ctx_r1.error() ? 28 : ctx_r1.project() ? 29 : -1);
  }
}
var SmartLinkProjectDetailComponent = class _SmartLinkProjectDetailComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._service = inject(SmartLinksService);
    this._dialog = inject(MatDialog);
    this._clipboard = inject(Clipboard);
    this._snack = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._cdr = inject(ChangeDetectorRef);
    this._searchDebounce = null;
    this.projectId = signal("");
    this.project = signal(null);
    this.analytics = signal(null);
    this.sessions = signal([]);
    this.loading = signal(true);
    this.error = signal(null);
    this.staticQrDataUrl = signal("");
    this.sessionSearch = "";
    this.sessionStateFilter = "all";
    this.sessionDocFilter = "all";
    this.activeTab = signal("sessions");
    this.kitTab = signal("prompt");
    this.copiedKey = signal(null);
    this.mintEmail = "";
    this.mintPhone = "";
    this.mintFullName = "";
    this.mintRequireDocument = false;
    this.mintCompletion = "receipt";
    this.mintExternalRef = "";
    this.mintTtlMinutes = 60;
    this.mintSendImmediately = false;
    this.mintSendChannel = "email";
    this.mintSendRecipient = "";
    this.mintSendCountryCode = "+1";
    this._mintSendRecipientEdited = false;
    this.mintBusy = signal(false);
    this.minted = signal(null);
    this.mintDispatchResult = signal(null);
    this.mintError = signal(null);
    this.quickChannel = "email";
    this.quickRecipient = "";
    this.quickName = "";
    this.campaignName = "Onboarding Wave 1";
    this.csvContent = "";
    this.csvRequireDocument = false;
    this.dispatchBusy = signal(false);
    this.dispatchResult = signal(null);
    this.dispatchError = signal(null);
    this.flow = computed(() => this._service.extractSmartLinkFlow(this.project()));
    this.publicUrl = computed(() => this.project() ? this._service.buildPublicLinkUrl(this.project()) : "");
    this.brandPreview = computed(() => {
      const p = this.project();
      const f = this.flow();
      const styleId = f?.onboardingSettings?.verifyStyle || "a";
      const styleDefaults = SMART_LINK_STYLE_DEFAULTS[styleId] || SMART_LINK_STYLE_DEFAULTS.a;
      return __spreadValues(__spreadValues({
        logo: "",
        image: ""
      }, styleDefaults), p?.branding || {});
    });
    this.swatchEntries = computed(() => {
      const b = this.brandPreview();
      return [
        { label: "Button", value: b.buttonColor },
        { label: "Button text", value: b.buttonTextColor },
        { label: "Canvas", value: b.backgroundColor },
        { label: "Title", value: b.titleColor },
        { label: "Text", value: b.textColor }
      ];
    });
    this.allowedIdentifiers = computed(() => {
      const ids = this.flow()?.routing?.allowedIdentifiers;
      return Array.isArray(ids) && ids.length ? ids : ["email", "phone"];
    });
    this.activeKitText = computed(() => {
      const p = this.project();
      if (!p)
        return "";
      switch (this.kitTab()) {
        case "prompt":
          return this._service.buildAiPromptKit(p);
        case "mcp":
          return this._service.buildMcpSnippet(p);
        case "embed":
          return this._service.buildEmbedSnippet(p);
        case "curl":
          return this._service.buildCurlSnippet(p);
      }
    });
  }
  ngOnInit() {
    this._route.paramMap.subscribe((params) => {
      const id = (params.get("projectId") || "").trim();
      if (!id)
        return;
      this.projectId.set(id);
      this.loadHub();
    });
  }
  loadHub() {
    const id = this.projectId();
    if (!id)
      return;
    this.loading.set(true);
    this.error.set(null);
    forkJoin({
      project: this._service.getSmartLinkProject(id),
      analytics: this._service.getAnalytics(id),
      sessions: this._service.listSessions(id, 1, 25)
    }).subscribe({
      next: ({ project, analytics, sessions }) => {
        this.project.set(project);
        this.analytics.set(analytics);
        this.sessions.set(sessions?.docs || []);
        if (project) {
          const f = this._service.extractSmartLinkFlow(project);
          if (f?.completion?.mode)
            this.mintCompletion = f.completion.mode;
          const url = this._service.buildPublicLinkUrl(project);
          if (url) {
            void import_qrcode.default.toDataURL(url, { margin: 1, width: 200 }).then((qr) => {
              this.staticQrDataUrl.set(qr);
              this._cdr.markForCheck();
            });
          }
        }
        this.loading.set(false);
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.error.set(err?.error?.message || "Unable to load SmartLink hub");
        this.loading.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  goBack() {
    void this._router.navigate(["/smart-links/projects"]);
  }
  editSetup(step = 0) {
    void this._router.navigate(["/smart-links/projects", this.projectId(), "setup", step]);
  }
  openLive() {
    const url = this.publicUrl();
    if (!url || typeof window === "undefined")
      return;
    window.open(url, "_blank", "noopener,noreferrer");
  }
  openDeleteHubDialog() {
    const proj = this.project();
    if (!proj?._id)
      return;
    const ref = this._dialog.open(SmartLinkProjectDeleteDialogComponent, {
      width: "460px",
      maxWidth: "95vw",
      data: { project: proj }
    });
    ref.afterClosed().subscribe((res) => {
      if (res?.deleted) {
        this._snack.open(this._transloco.translate("smartLinks.dialogs.deleteHubToast"), void 0, { duration: 2400 });
        void this._router.navigate(["/smart-links/projects"]);
      }
    });
  }
  isActiveFlow() {
    const st = this.flow()?.status;
    return st === "active";
  }
  sessionIdentityLabel(session) {
    return resolveSessionTargetLabel(session, this._transloco.translate("smartLinks.detail.openLinkLabel") || "Open link");
  }
  statePillClass(state) {
    return sessionStatePillClass(state);
  }
  formatDate(date) {
    return formatSessionDate(date);
  }
  openAllSessions(state) {
    void this._router.navigate(["/smart-links/projects", this.projectId(), "sessions"], __spreadValues({}, state && state !== "all" ? { queryParams: { state } } : {}));
  }
  openSessionDetail(session) {
    void this._router.navigate(["/smart-links/projects", this.projectId(), "sessions", session._id]);
  }
  onQuickSessionSearch() {
    if (this._searchDebounce)
      clearTimeout(this._searchDebounce);
    this._searchDebounce = setTimeout(() => {
      this._searchDebounce = null;
      this.refreshSessionsAndAnalytics();
    }, 350);
  }
  onQuickFilterChange() {
    this.refreshSessionsAndAnalytics();
  }
  openEditDialog(session, event) {
    event?.stopPropagation();
    const ref = this._dialog.open(SmartLinkSessionEditDialogComponent, {
      width: "580px",
      maxWidth: "95vw",
      data: { session }
    });
    ref.afterClosed().subscribe((updated) => {
      if (updated) {
        this._snack.open(this._transloco.translate("smartLinks.dialogs.updatedToast"), void 0, { duration: 2200 });
        this.refreshSessionsAndAnalytics();
      }
    });
  }
  openResendDialog(session, event) {
    event?.stopPropagation();
    const ref = this._dialog.open(SmartLinkSessionResendDialogComponent, {
      width: "540px",
      maxWidth: "95vw",
      data: { session }
    });
    ref.afterClosed().subscribe((res) => {
      if (res) {
        this.refreshSessionsAndAnalytics();
      }
    });
  }
  openDeleteDialog(session, event) {
    event?.stopPropagation();
    if (session.state === "COMPLETED")
      return;
    const ref = this._dialog.open(SmartLinkSessionDeleteDialogComponent, {
      width: "460px",
      maxWidth: "95vw",
      data: { mode: "single", session }
    });
    ref.afterClosed().subscribe((res) => {
      if (res?.deleted) {
        this._snack.open(this._transloco.translate("smartLinks.dialogs.deletedToast"), void 0, { duration: 2200 });
        this.refreshSessionsAndAnalytics();
      }
    });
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
  mintSession() {
    if (!this.projectId() || this.mintBusy())
      return;
    const cleanRecipient = this.mintSendRecipient.trim();
    if (this.mintSendImmediately && !cleanRecipient) {
      this.mintError.set(this._transloco.translate("smartLinks.mintModal.sendRecipientRequired"));
      this._cdr.markForCheck();
      return;
    }
    this.mintBusy.set(true);
    this.mintError.set(null);
    this.mintDispatchResult.set(null);
    const email = this.mintEmail.trim() || void 0;
    const phone = this.mintPhone.trim() || void 0;
    const fullName = this.mintFullName.trim() || void 0;
    const cleanCountryCode = phone && !phone.startsWith("+") ? this.mintSendCountryCode.trim() || "+1" : void 0;
    this._service.createSession(this.projectId(), {
      email,
      phone,
      countryCode: cleanCountryCode,
      fullName,
      requireDocument: Boolean(this.mintRequireDocument),
      completionMode: this.mintCompletion,
      externalRefId: this.mintExternalRef.trim() || void 0,
      expiresInMinutes: Number(this.mintTtlMinutes) || 60,
      createdByChannel: "portal"
    }).pipe(switchMap((created) => {
      if (!this.mintSendImmediately) {
        return of({ session: created, dispatch: null });
      }
      return this._service.resendSession(created.sessionId, {
        send: true,
        channel: this.mintSendChannel,
        recipient: cleanRecipient,
        countryCode: this.mintSendChannel === "email" ? void 0 : this.mintSendCountryCode.trim() || "+1",
        recipientName: fullName
      }).pipe(map((resend) => ({
        session: __spreadProps(__spreadValues({}, created), {
          url: resend.url || created.url,
          qrDataUrl: resend.qrDataUrl || created.qrDataUrl,
          expiresAt: resend.expiresAt || created.expiresAt,
          state: resend.state || created.state
        }),
        dispatch: resend.dispatch ?? null
      })));
    })).subscribe({
      next: ({ session, dispatch }) => {
        this.minted.set(session);
        this.mintDispatchResult.set(dispatch);
        this.mintBusy.set(false);
        this.refreshSessionsAndAnalytics();
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.mintError.set(err?.error?.message || "Failed to generate link");
        this.mintBusy.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  revoke(session) {
    this._service.revokeSession(session._id).subscribe({
      next: () => this.refreshSessionsAndAnalytics()
    });
  }
  sendQuickDispatch() {
    const target = this.quickRecipient.trim();
    if (!target || this.dispatchBusy())
      return;
    this.dispatchBusy.set(true);
    this.dispatchError.set(null);
    this._service.dispatchBatch(this.projectId(), {
      campaignName: this.campaignName.trim() || "Quick Send",
      recipients: [
        {
          channel: this.quickChannel,
          email: this.quickChannel === "email" ? target : void 0,
          phone: this.quickChannel !== "email" ? target : void 0,
          name: this.quickName.trim() || void 0
        }
      ]
    }).subscribe({
      next: (res) => {
        this.dispatchResult.set(res);
        this.dispatchBusy.set(false);
        this.quickRecipient = "";
        this.refreshSessionsAndAnalytics();
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.dispatchError.set(err?.error?.message || "Dispatch failed");
        this.dispatchBusy.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  onCsvFileSelected(event) {
    const input = event.target;
    const file = input?.files?.[0];
    if (!file)
      return;
    const reader = new FileReader();
    reader.onload = () => {
      this.csvContent = String(reader.result || "");
      this._cdr.markForCheck();
    };
    reader.readAsText(file);
  }
  sendCsvCampaign() {
    const parsedRecipients = this._service.parseDispatchCsv(this.csvContent, this.quickChannel);
    if (!parsedRecipients.length || this.dispatchBusy()) {
      this.dispatchError.set("No valid CSV rows found. Expect email or phone column.");
      return;
    }
    const batchRequireDocument = Boolean(this.csvRequireDocument);
    const recipients = batchRequireDocument ? parsedRecipients.map((r) => __spreadProps(__spreadValues({}, r), { requireDocument: true })) : parsedRecipients;
    this.dispatchBusy.set(true);
    this.dispatchError.set(null);
    this._service.dispatchBatch(this.projectId(), {
      campaignName: this.campaignName.trim() || "CSV Batch",
      requireDocument: batchRequireDocument,
      recipients
    }).subscribe({
      next: (res) => {
        this.dispatchResult.set(res);
        this.dispatchBusy.set(false);
        this.refreshSessionsAndAnalytics();
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.dispatchError.set(err?.error?.message || "CSV dispatch failed");
        this.dispatchBusy.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  copyText(key, text) {
    if (!text)
      return;
    this._clipboard.copy(text);
    this.copiedKey.set(key);
    this._snack.open(this._transloco.translate("smartLinks.actions.copied"), void 0, { duration: 1800 });
    setTimeout(() => {
      if (this.copiedKey() === key) {
        this.copiedKey.set(null);
        this._cdr.markForCheck();
      }
    }, 2e3);
  }
  refreshSessionsAndAnalytics() {
    const id = this.projectId();
    const filters = {
      search: this.sessionSearch.trim() || void 0,
      state: this.sessionStateFilter,
      requireDocument: this.sessionDocFilter
    };
    forkJoin({
      analytics: this._service.getAnalytics(id),
      sessions: this._service.listSessions(id, 1, 25, filters)
    }).subscribe({
      next: ({ analytics, sessions }) => {
        this.analytics.set(analytics);
        this.sessions.set(sessions?.docs || []);
        this._cdr.markForCheck();
      }
    });
  }
  static {
    this.\u0275fac = function SmartLinkProjectDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartLinkProjectDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartLinkProjectDetailComponent, selectors: [["smart-link-project-detail"]], decls: 1, vars: 0, consts: [["hubActionsMenu", "matMenu"], ["sessionMenu", "matMenu"], [4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "max-w-6xl", "px-5", "py-5", "md:px-8", "md:py-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-hidden", "true", 1, "!mx-1.5", "!h-4", "!w-4", "!text-[16px]", "text-zinc-400"], ["routerLink", "/smart-links/projects", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-current", "page", 1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["type", "button", 1, "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "shadow-xs", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click"], [1, "!h-[18px]", "!w-[18px]", "!text-[18px]"], [1, "min-w-0"], [1, "m-0", "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], [1, "mt-0.5", "mb-0", "font-mono", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-7", "md:px-8", "md:py-9"], [1, "mx-auto", "w-full", "max-w-6xl"], [1, "flex", "justify-center", "py-20"], [1, "rounded-2xl", "border", "border-rose-200/90", "bg-rose-50/90", "p-4", "text-sm", "text-rose-800", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "flex", "flex-col", "gap-6"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-2", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], ["mat-icon-button", "", "type", "button", 1, "shrink-0", "!text-zinc-600", "hover:!text-zinc-900", "dark:!text-zinc-300", "dark:hover:!text-white", 3, "matMenuTriggerFor"], ["mat-menu-item", "", "type", "button", 3, "click"], ["mat-menu-item", "", "type", "button", 1, "!text-rose-600", "dark:!text-rose-400", 3, "click"], [1, "!text-rose-600", "dark:!text-rose-400"], ["diameter", "40", "mode", "indeterminate"], [1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "shadow-xs", "dark:border-zinc-800"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-6", "p-6", "md:p-8"], [1, "flex", "items-start", "gap-4"], [1, "flex", "h-16", "w-16", "shrink-0", "items-center", "justify-center", "overflow-hidden", "rounded-2xl", "border", "border-black/10"], ["alt", "", 1, "h-full", "w-full", "object-contain", 3, "src"], [1, "!h-7", "!w-7", 3, "color"], [1, "mb-1", "text-xs", "font-semibold", "uppercase", "tracking-widest"], [1, "m-0", "text-2xl", "font-semibold", "leading-tight"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", 3, "ngClass"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], [1, "rounded-full", "border", "border-zinc-200/80", "bg-white/90", "px-3", "py-1", "text-xs", "font-semibold", "text-zinc-800"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", "shadow-xs", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "flex", "items-center", "gap-1.5"], [1, "h-6", "w-6", "rounded-full", "border", "border-black/15", 3, "background-color"], [1, "h-24", "w-full", "overflow-hidden", 3, "background-color"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-6", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "mb-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "m-0", "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-1", "mb-0", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[34px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "grid", "grid-cols-1", "gap-5", "lg:grid-cols-[minmax(0,1fr)_auto]"], [1, "space-y-4"], [1, "flex", "min-w-0", "items-center", "gap-2", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "px-3", "py-2", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "min-w-0", "flex-1", "break-all", "text-xs", "text-zinc-800", "dark:text-zinc-200"], ["mat-icon-button", "", "type", "button", 1, "!text-zinc-500", "hover:!text-zinc-900", "dark:!text-zinc-400", "dark:hover:!text-white", 3, "click"], [1, "icon-size-5"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2", "lg:grid-cols-3"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "type", "email", "placeholder", "john.doe@company.com", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "+15551234567", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "John Doe", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "ngModel"], ["value", "receipt"], ["value", "redirect"], ["value", "postMessage"], ["matInput", "", "type", "number", "min", "5", "max", "10080", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "ticket-9842", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], [1, "flex", "items-start", "justify-between", "gap-4", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "px-4", "py-3", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "flex", "items-start", "gap-3"], [1, "mt-0.5", "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-zinc-900", "text-white", "dark:bg-zinc-100", "dark:text-zinc-900"], [1, "m-0", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "m-0", "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["color", "primary", 3, "ngModelChange", "ngModel"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "px-4", "py-3", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "flex", "items-start", "justify-between", "gap-4"], ["color", "primary", 3, "change", "ngModel", "disabled"], [1, "mt-3", "grid", "grid-cols-1", "gap-3", "sm:grid-cols-3"], [1, "flex", "flex-wrap", "items-center", "gap-3"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[40px]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], ["diameter", "16", 1, "inline-block"], [1, "text-xs", "font-medium", "text-rose-600", "dark:text-rose-400"], [1, "space-y-3", "rounded-xl", "border", "border-emerald-200/90", "bg-emerald-50/70", "p-4", "dark:border-emerald-900/60", "dark:bg-emerald-950/30"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/85", "bg-zinc-50", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "flex", "flex-wrap", "gap-2"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-blue-200/80", "bg-blue-50", "px-3", "py-1", "text-xs", "font-medium", "text-blue-700", "dark:border-blue-800/70", "dark:bg-blue-950/50", "dark:text-blue-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-emerald-200/80", "bg-emerald-50", "px-3", "py-1", "text-xs", "font-medium", "text-emerald-700", "dark:border-emerald-800/70", "dark:bg-emerald-950/50", "dark:text-emerald-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/85", "bg-zinc-100", "px-3", "py-1", "text-xs", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "mb-6", "grid", "grid-cols-2", "gap-3", "sm:grid-cols-5"], [1, "mb-5", "flex", "flex-wrap", "gap-2", "border-b", "border-zinc-200/80", "pb-4", "dark:border-zinc-800"], ["type", "button", 1, "rounded-xl", "px-4", "py-1.5", "text-xs", "font-semibold", "transition-colors", "whitespace-nowrap", 3, "click", "ngClass"], [1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "px-6", "pt-6", "pb-4"], [1, "px-6", "pb-6"], [3, "project", "branding", "defaultDevice"], [1, "!h-7", "!w-7"], [1, "h-6", "w-6", "rounded-full", "border", "border-black/15"], [1, "h-24", "w-full", "overflow-hidden"], ["alt", "", 1, "h-full", "w-full", "object-cover", "object-center", 3, "src"], ["value", "email"], ["value", "whatsapp"], ["value", "sms"], ["matInput", "", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel", "placeholder"], ["matInput", "", "placeholder", "+1", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], [1, "flex", "items-center", "gap-2", "rounded-lg", "border", "px-3", "py-2", "text-xs", "font-medium", 3, "ngClass"], [1, "flex", "flex-wrap", "items-center", "gap-4"], ["alt", "Signed QR", 1, "h-24", "w-24", "shrink-0", "rounded-lg", "border", "border-zinc-200", "bg-white", "p-1", "dark:border-zinc-700", 3, "src"], [1, "min-w-0", "flex-1", "space-y-1.5"], [1, "rounded-full", "border", "border-emerald-200/80", "bg-emerald-100/80", "px-2.5", "py-0.5", "font-mono", "text-xs", "font-semibold", "text-emerald-800", "dark:border-emerald-800/70", "dark:bg-emerald-900/60", "dark:text-emerald-200"], [1, "rounded-full", "px-2.5", "py-0.5", "text-xs", "font-semibold", 3, "ngClass"], [1, "text-xs", "text-zinc-600", "dark:text-zinc-300"], [1, "block", "break-all", "text-xs", "text-zinc-800", "dark:text-zinc-200"], [1, "flex", "flex-wrap", "gap-2", "pt-1"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[32px]", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-semibold", "text-zinc-800", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:hover:bg-zinc-800", 3, "click"], ["target", "_blank", "rel", "noopener noreferrer", 1, "sl-btn-primary", "inline-flex", "min-h-[32px]", "items-center", "justify-center", "rounded-xl", "bg-zinc-900", "px-3", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "href"], [1, "!h-4", "!w-4", "shrink-0"], [1, "min-w-0", "flex-1", "break-words"], ["alt", "Public QR", 1, "h-36", "w-36", "rounded-lg", "bg-white", "p-1", 3, "src"], [1, "mt-2", "text-xs", "font-medium", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-3.5", "text-left", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-100/70", "dark:border-zinc-800", "dark:bg-zinc-950/60", "dark:hover:border-zinc-700", 3, "click"], [1, "block", "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-1", "block", "text-2xl", "font-bold", "tabular-nums", "text-zinc-900", "dark:text-white"], ["type", "button", 1, "col-span-2", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-3.5", "text-left", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-100/70", "dark:border-zinc-800", "dark:bg-zinc-950/60", "dark:hover:border-zinc-700", "sm:col-span-1", 3, "click"], [1, "mt-1", "block", "text-2xl", "font-bold", "tabular-nums", "text-emerald-600", "dark:text-emerald-400"], [1, "mb-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[34px]", "items-center", "justify-center", "gap-1", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "mb-4", "flex", "flex-wrap", "items-end", "gap-3"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "min-w-[13rem]", "flex-1"], ["matPrefix", "", 1, "mr-2", "text-zinc-400"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "sm:w-40"], [3, "ngModelChange", "selectionChange", "ngModel"], ["value", "all"], ["value", "CREATED"], ["value", "OPENED"], ["value", "ROUTED"], ["value", "COMPLETED"], ["value", "EXPIRED"], ["value", "REVOKED"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "sm:w-44"], ["value", "false"], ["value", "true"], [1, "py-8", "text-center", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "overflow-x-auto"], [1, "w-full", "text-left", "text-sm"], [1, "border-b", "border-zinc-200/80", "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:border-zinc-800", "dark:text-zinc-400"], [1, "py-2.5", "pr-3"], [1, "py-2.5", "text-right"], [1, "divide-y", "divide-zinc-100", "dark:divide-zinc-800/80"], [1, "cursor-pointer", "transition-colors", "hover:bg-zinc-50", "dark:hover:bg-zinc-800/60"], [1, "cursor-pointer", "transition-colors", "hover:bg-zinc-50", "dark:hover:bg-zinc-800/60", 3, "click"], [1, "py-3", "pr-3", "font-mono", "text-xs", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "py-3", "pr-3", "text-xs", "font-medium", "text-zinc-800", "dark:text-zinc-200"], [1, "py-3", "pr-3"], [1, "inline-flex", "items-center", "rounded-full", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "inline-flex", "items-center", "rounded-full", "px-2.5", "py-0.5", "text-xs", "font-semibold", 3, "ngClass"], [1, "py-3", "pr-3", "text-xs", "text-zinc-600", "dark:text-zinc-300"], [1, "py-3", "text-right", 3, "click"], ["mat-icon-button", "", "type", "button", 1, "!text-zinc-500", "hover:!text-zinc-900", "dark:!text-zinc-400", "dark:hover:!text-white", 3, "matMenuTriggerFor"], ["mat-menu-item", "", "type", "button"], ["mat-menu-item", "", "type", "button", 1, "!text-rose-600", "dark:!text-rose-400"], [1, "grid", "grid-cols-1", "gap-6", "md:grid-cols-2"], [1, "space-y-3", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/60"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full"], ["matInput", "", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], ["type", "file", "accept", ".csv,text/csv", 1, "block", "w-full", "text-xs", "text-zinc-600", "dark:text-zinc-300", 3, "change"], ["matInput", "", "rows", "4", "placeholder", "email,phone,countryCode,name,externalRefId,requireDocument", 3, "ngModelChange", "ngModel"], [1, "flex", "items-center", "justify-between", "gap-3", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "px-3.5", "py-2.5", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "m-0", "text-xs", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "m-0", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], ["color", "primary", 3, "ngModelChange", "ngModel", "disabled"], [1, "mt-4", "rounded-xl", "border", "border-rose-200/90", "bg-rose-50", "px-4", "py-3", "text-sm", "text-rose-700", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "mt-4", "rounded-xl", "border", "border-emerald-200/90", "bg-emerald-50", "px-4", "py-3", "text-sm", "font-medium", "text-emerald-800", "dark:border-emerald-900/60", "dark:bg-emerald-950/40", "dark:text-emerald-200"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "rounded-xl", "px-3.5", "py-1.5", "text-xs", "font-semibold", "transition-colors", 3, "click", "ngClass"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[34px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "sl-detail-code"]], template: function SmartLinkProjectDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartLinkProjectDetailComponent_ng_container_0_Template, 30, 7, "ng-container", 2);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      FormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      MinValidator,
      MaxValidator,
      NgModel,
      ClipboardModule,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatIconButton,
      MatDialogModule,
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
      SmartLinkLivePreviewComponent
    ], styles: ["\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback), .dark   [_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n.dark[_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #fb7185;\n}\n[_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .card-create-cta[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .record-stepper-btn[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n    min-height: 44px;\n  }\n  button[mat-icon-button][_ngcontent-%COMP%] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.icon-size-4[_ngcontent-%COMP%] {\n  font-size: 1rem !important;\n  width: 1rem !important;\n  height: 1rem !important;\n}\n.icon-size-5[_ngcontent-%COMP%] {\n  font-size: 1.25rem !important;\n  width: 1.25rem !important;\n  height: 1.25rem !important;\n}\n.sl-detail-code[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 1rem 1.25rem;\n  border-radius: 0.9rem;\n  border: 1px solid #27272a;\n  background: #09090b;\n  color: #e4e4e7;\n  color-scheme: dark;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.78rem;\n  line-height: 1.55;\n  overflow-x: auto;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n/*# sourceMappingURL=smart-link-project-detail.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartLinkProjectDetailComponent, [{
    type: Component,
    args: [{ selector: "smart-link-project-detail", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ClipboardModule,
      RouterModule,
      MatButtonModule,
      MatDialogModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatMenuModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatSlideToggleModule,
      MatSnackBarModule,
      TranslocoModule,
      SmartLinkLivePreviewComponent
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
                    <mat-icon class="!mx-1.5 !h-4 !w-4 !text-[16px] text-zinc-400" aria-hidden="true">chevron_right</mat-icon>
                    <a
                        routerLink="/smart-links/projects"
                        class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                    >
                        {{ t('smartLinks.list.title') }}
                    </a>
                    <mat-icon class="!mx-1.5 !h-4 !w-4 !text-[16px] text-zinc-400" aria-hidden="true">chevron_right</mat-icon>
                    <span class="font-semibold text-zinc-900 dark:text-white" aria-current="page">
                        {{ project()?.name || projectId() }}
                    </span>
                </nav>

                <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div class="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            (click)="goBack()"
                            class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 shadow-xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                            [attr.aria-label]="t('smartLinks.actions.backToList')"
                        >
                            <mat-icon class="!h-[18px] !w-[18px] !text-[18px]">arrow_back</mat-icon>
                        </button>
                        <div class="min-w-0">
                            <h1 class="m-0 text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">
                                {{ project()?.name || projectId() }}
                            </h1>
                            @if (project()?._id) {
                                <p class="mt-0.5 mb-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">{{ project()!._id }}</p>
                            }
                        </div>
                    </div>

                    @if (project() && !loading()) {
                        <div class="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                class="sl-btn-secondary inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                (click)="openAllSessions()"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">list_alt</mat-icon>
                                <span>{{ t('smartLinks.sessions.viewAllBtn') }}</span>
                            </button>
                            <button
                                type="button"
                                class="sl-btn-secondary inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                (click)="openLive()"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">open_in_new</mat-icon>
                                <span>{{ t('smartLinks.list.openLive') }}</span>
                            </button>
                            <button
                                type="button"
                                class="sl-btn-primary inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                (click)="editSetup(0)"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">tune</mat-icon>
                                <span>{{ t('smartLinks.detail.configureBtn') }}</span>
                            </button>
                            <button
                                mat-icon-button
                                type="button"
                                class="shrink-0 !text-zinc-600 hover:!text-zinc-900 dark:!text-zinc-300 dark:hover:!text-white"
                                [matMenuTriggerFor]="hubActionsMenu"
                                [attr.aria-label]="t('smartAccessProjects.list.moreActions')"
                            >
                                <mat-icon>more_vert</mat-icon>
                            </button>
                            <mat-menu #hubActionsMenu="matMenu">
                                <button mat-menu-item type="button" (click)="editSetup(0)">
                                    <mat-icon>edit</mat-icon>
                                    <span>{{ t('smartLinks.list.setup') }}</span>
                                </button>
                                <button mat-menu-item type="button" (click)="openAllSessions()">
                                    <mat-icon>list_alt</mat-icon>
                                    <span>{{ t('smartLinks.sessions.viewAllBtn') }}</span>
                                </button>
                                <button
                                    mat-menu-item
                                    type="button"
                                    class="!text-rose-600 dark:!text-rose-400"
                                    (click)="openDeleteHubDialog()"
                                >
                                    <mat-icon class="!text-rose-600 dark:!text-rose-400">delete_outline</mat-icon>
                                    <span>{{ t('smartLinks.actions.deleteHub') }}</span>
                                </button>
                            </mat-menu>
                        </div>
                    }
                </div>
            </div>
        </header>

        <main class="flex flex-auto flex-col px-5 py-7 md:px-8 md:py-9">
            <div class="mx-auto w-full max-w-6xl">
                @if (loading()) {
                    <div class="flex justify-center py-20">
                        <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
                    </div>
                } @else if (error()) {
                    <div
                        class="rounded-2xl border border-rose-200/90 bg-rose-50/90 p-4 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                    >
                        {{ error() }}
                    </div>
                } @else if (project()) {
                    @let brand = brandPreview();
                    <div class="flex flex-col gap-6">
                        <!-- 1. Brand Hero -->
                        <section
                            class="overflow-hidden rounded-2xl border border-zinc-200/85 shadow-xs dark:border-zinc-800"
                            [style.background-color]="brand.backgroundColor"
                        >
                            <div class="flex flex-wrap items-start justify-between gap-6 p-6 md:p-8">
                                <div class="flex items-start gap-4">
                                    <div
                                        class="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-black/10"
                                        [style.background-color]="brand.imageBackgroundColor || '#ffffff'"
                                    >
                                        @if (brand.logo) {
                                            <img [src]="brand.logo" alt="" class="h-full w-full object-contain" />
                                        } @else {
                                            <mat-icon class="!h-7 !w-7" [style.color]="brand.titleColor">link</mat-icon>
                                        }
                                    </div>

                                    <div class="min-w-0">
                                        <p class="mb-1 text-xs font-semibold uppercase tracking-widest" [style.color]="brand.textColor">
                                            {{ t('smartLinks.badge') }}
                                        </p>
                                        <p class="m-0 text-2xl font-semibold leading-tight" [style.color]="brand.titleColor">
                                            {{ project()!.name }}
                                        </p>
                                        <div class="mt-3 flex flex-wrap items-center gap-2">
                                            <span
                                                class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                                                [ngClass]="isActiveFlow()
                                                    ? 'border border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300'
                                                    : 'border border-zinc-200/80 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'"
                                            >
                                                <span
                                                    class="h-1.5 w-1.5 rounded-full"
                                                    [ngClass]="isActiveFlow() ? 'bg-emerald-500' : 'bg-zinc-400'"
                                                    aria-hidden="true"
                                                ></span>
                                                {{ isActiveFlow() ? t('smartAccessProjects.list.active') : t('smartAccessProjects.list.draft') }}
                                            </span>
                                            <span
                                                class="rounded-full border border-zinc-200/80 bg-white/90 px-3 py-1 text-xs font-semibold text-zinc-800"
                                            >
                                                Style {{ (flow()?.onboardingSettings?.verifyStyle || 'a').toUpperCase() }}
                                            </span>
                                            <button
                                                type="button"
                                                class="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold shadow-xs"
                                                [style.background-color]="brand.buttonColor"
                                                [style.color]="brand.buttonTextColor"
                                                (click)="editSetup(3)"
                                            >
                                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">palette</mat-icon>
                                                {{ t('smartAccessProjects.detail.editBrand') }}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div class="flex items-center gap-1.5">
                                    @for (sw of swatchEntries(); track sw.label) {
                                        <span
                                            class="h-6 w-6 rounded-full border border-black/15"
                                            [style.background-color]="sw.value"
                                            [attr.title]="sw.label + ': ' + sw.value"
                                        ></span>
                                    }
                                </div>
                            </div>

                            @if (brand.image) {
                                <div class="h-24 w-full overflow-hidden" [style.background-color]="brand.imageBackgroundColor">
                                    <img [src]="brand.image" alt="" class="h-full w-full object-cover object-center" />
                                </div>
                            }
                        </section>

                        <!-- 2. Live Public SmartLink URL, Static QR & Per-Link Session Generator -->
                        <section
                            class="rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                        >
                            <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2 class="m-0 text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                                        {{ t('smartLinks.detail.mintTitle') }}
                                    </h2>
                                    <p class="mt-1 mb-0 text-xs text-zinc-500 dark:text-zinc-400">
                                        {{
                                            flow()?.security?.requireSignedSession
                                                ? t('smartLinks.detail.signedOnly')
                                                : t('smartLinks.detail.publicSlugOpen')
                                        }}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    class="sl-btn-secondary inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                    (click)="editSetup(2)"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]">tune</mat-icon>
                                    <span>{{ t('smartAccessProjects.detail.editSection') }}</span>
                                </button>
                            </header>

                            <div class="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_auto]">
                                <div class="space-y-4">
                                    <div
                                        class="flex min-w-0 items-center gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950"
                                    >
                                        <code class="min-w-0 flex-1 break-all text-xs text-zinc-800 dark:text-zinc-200">{{ publicUrl() }}</code>
                                        <button
                                            mat-icon-button
                                            type="button"
                                            class="!text-zinc-500 hover:!text-zinc-900 dark:!text-zinc-400 dark:hover:!text-white"
                                            (click)="copyText('public', publicUrl())"
                                            [attr.aria-label]="t('smartLinks.actions.copy')"
                                        >
                                            <mat-icon class="icon-size-5">{{ copiedKey() === 'public' ? 'check' : 'content_copy' }}</mat-icon>
                                        </button>
                                    </div>

                                    <!-- Per-Link Session Builder -->
                                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
                                                placeholder="+15551234567"
                                                autocorrect="off"
                                                autocapitalize="none"
                                                spellcheck="false"
                                            />
                                        </mat-form-field>

                                        <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                            <mat-label>{{ t('smartLinks.detail.fullNameLabel') }}</mat-label>
                                            <input matInput [(ngModel)]="mintFullName" placeholder="John Doe" />
                                        </mat-form-field>

                                        <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                            <mat-label>{{ t('smartLinks.detail.completionLabel') }}</mat-label>
                                            <mat-select [(ngModel)]="mintCompletion">
                                                <mat-option value="receipt">{{ t('smartLinks.completionModes.receipt') }}</mat-option>
                                                <mat-option value="redirect">{{ t('smartLinks.completionModes.redirect') }}</mat-option>
                                                <mat-option value="postMessage">{{ t('smartLinks.completionModes.postMessage') }}</mat-option>
                                            </mat-select>
                                        </mat-form-field>

                                        <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                            <mat-label>{{ t('smartLinks.detail.ttlMinutes') }}</mat-label>
                                            <input matInput type="number" min="5" max="10080" [(ngModel)]="mintTtlMinutes" />
                                        </mat-form-field>

                                        <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                            <mat-label>{{ t('smartLinks.detail.externalRef') }}</mat-label>
                                            <input
                                                matInput
                                                [(ngModel)]="mintExternalRef"
                                                placeholder="ticket-9842"
                                                autocorrect="off"
                                                autocapitalize="none"
                                                spellcheck="false"
                                            />
                                        </mat-form-field>
                                    </div>

                                    <!-- Per-link Document Requirement Toggle -->
                                    <div
                                        class="flex items-start justify-between gap-4 rounded-xl border border-zinc-200/85 bg-zinc-50/70 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                                    >
                                        <div class="flex items-start gap-3">
                                            <div
                                                class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                                            >
                                                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">badge</mat-icon>
                                            </div>
                                            <div>
                                                <p class="m-0 text-sm font-semibold text-zinc-900 dark:text-white">
                                                    {{ t('smartLinks.detail.requireDocumentLabel') }}
                                                </p>
                                                <p class="m-0 mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                                    {{ t('smartLinks.detail.requireDocumentHint') }}
                                                </p>
                                            </div>
                                        </div>
                                        <mat-slide-toggle color="primary" [(ngModel)]="mintRequireDocument"></mat-slide-toggle>
                                    </div>

                                    <!-- Send Immediately Toggle & Channel Selector -->
                                    <div
                                        class="rounded-xl border border-zinc-200/85 bg-zinc-50/70 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                                    >
                                        <div class="flex items-start justify-between gap-4">
                                            <div class="flex items-start gap-3">
                                                <div
                                                    class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                                                >
                                                    <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">send</mat-icon>
                                                </div>
                                                <div>
                                                    <p class="m-0 text-sm font-semibold text-zinc-900 dark:text-white">
                                                        {{ t('smartLinks.mintModal.sendImmediatelyLabel') }}
                                                    </p>
                                                    <p class="m-0 mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                                        {{ t('smartLinks.mintModal.sendImmediatelyHint') }}
                                                    </p>
                                                </div>
                                            </div>
                                            <mat-slide-toggle
                                                color="primary"
                                                [ngModel]="mintSendImmediately"
                                                [disabled]="mintBusy()"
                                                (change)="onMintSendToggleChanged($event.checked)"
                                            ></mat-slide-toggle>
                                        </div>

                                        @if (mintSendImmediately) {
                                            <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                                <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                                    <mat-label>{{ t('smartLinks.dispatch.channel') }}</mat-label>
                                                    <mat-select [ngModel]="mintSendChannel" (ngModelChange)="onMintSendChannelChanged($event)">
                                                        <mat-option value="email">Email</mat-option>
                                                        <mat-option value="whatsapp">WhatsApp</mat-option>
                                                        <mat-option value="sms">SMS</mat-option>
                                                    </mat-select>
                                                </mat-form-field>

                                                <mat-form-field
                                                    appearance="outline"
                                                    subscriptSizing="dynamic"
                                                    [class.sm:col-span-2]="mintSendChannel === 'email'"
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
                                            </div>
                                        }
                                    </div>

                                    <div class="flex flex-wrap items-center gap-3">
                                        <button
                                            type="button"
                                            class="sl-btn-primary inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                            [disabled]="mintBusy()"
                                            (click)="mintSession()"
                                        >
                                            @if (mintBusy()) {
                                                <mat-spinner diameter="16" class="inline-block"></mat-spinner>
                                            } @else {
                                                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">
                                                    {{ mintSendImmediately ? 'send' : 'add_link' }}
                                                </mat-icon>
                                            }
                                            <span>
                                                {{ mintSendImmediately ? t('smartLinks.mintModal.generateAndSendBtn') : t('smartLinks.detail.mintBtn') }}
                                            </span>
                                        </button>
                                        @if (mintError()) {
                                            <span class="text-xs font-medium text-rose-600 dark:text-rose-400">{{ mintError() }}</span>
                                        }
                                    </div>

                                    @if (minted(); as m) {
                                        <div
                                            class="space-y-3 rounded-xl border border-emerald-200/90 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30"
                                        >
                                            @if (mintDispatchResult(); as disp) {
                                                <div
                                                    class="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium"
                                                    [ngClass]="disp.status === 'sent'
                                                        ? 'border-emerald-200/90 bg-white/85 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-200'
                                                        : 'border-rose-200/90 bg-rose-50 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-200'"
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

                                            <div class="flex flex-wrap items-center gap-4">
                                                <img
                                                    [src]="m.qrDataUrl"
                                                    alt="Signed QR"
                                                    class="h-24 w-24 shrink-0 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-700"
                                                />
                                                <div class="min-w-0 flex-1 space-y-1.5">
                                                    <div class="flex flex-wrap items-center gap-2">
                                                        <span
                                                            class="rounded-full border border-emerald-200/80 bg-emerald-100/80 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-900/60 dark:text-emerald-200"
                                                        >
                                                            {{ m.shortCode }}
                                                        </span>
                                                        <span
                                                            class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                                                            [ngClass]="m.requireDocument
                                                                ? 'border border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-200'
                                                                : 'border border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-200'"
                                                        >
                                                            {{
                                                                m.requireDocument
                                                                    ? t('smartLinks.detail.badgeDocAndFace')
                                                                    : t('smartLinks.detail.badgeFaceOnly')
                                                            }}
                                                        </span>
                                                        @if (m.prefill?.email || m.prefill?.phone) {
                                                            <span class="text-xs text-zinc-600 dark:text-zinc-300">
                                                                {{ m.prefill?.email || m.prefill?.phone }}
                                                            </span>
                                                        }
                                                    </div>
                                                    <code class="block break-all text-xs text-zinc-800 dark:text-zinc-200">{{ m.url }}</code>
                                                    <div class="flex flex-wrap gap-2 pt-1">
                                                        <button
                                                            type="button"
                                                            class="sl-btn-secondary inline-flex min-h-[32px] items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                                                            (click)="copyText('minted', m.url)"
                                                        >
                                                            {{ copiedKey() === 'minted' ? t('smartLinks.actions.copied') : t('smartLinks.actions.copy') }}
                                                        </button>
                                                        <a
                                                            [href]="m.url"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            class="sl-btn-primary inline-flex min-h-[32px] items-center justify-center rounded-xl bg-zinc-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                                        >
                                                            {{ t('smartLinks.list.openLive') }}
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    }
                                </div>

                                @if (staticQrDataUrl()) {
                                    <div
                                        class="flex flex-col items-center justify-center rounded-2xl border border-zinc-200/85 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                                    >
                                        <img [src]="staticQrDataUrl()" alt="Public QR" class="h-36 w-36 rounded-lg bg-white p-1" />
                                        <span class="mt-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartLinks.detail.qrCaption') }}
                                        </span>
                                    </div>
                                }
                            </div>
                        </section>

                        <!-- 3. Identity Identifiers & Linked Flows Summary -->
                        <section
                            class="rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                        >
                            <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2 class="m-0 text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                                        {{ t('smartLinks.detail.routingSummaryTitle') }}
                                    </h2>
                                    <p class="mt-1 mb-0 text-xs text-zinc-500 dark:text-zinc-400">
                                        {{ t('smartLinks.detail.routingSummarySubtitle') }}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    class="sl-btn-secondary inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                    (click)="editSetup(1)"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]">edit</mat-icon>
                                    <span>{{ t('smartAccessProjects.detail.editSection') }}</span>
                                </button>
                            </header>

                            <div class="flex flex-wrap gap-2">
                                @for (idType of allowedIdentifiers(); track idType) {
                                    <span
                                        class="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-200"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                            {{ idType === 'phone' ? 'smartphone' : 'mail_outline' }}
                                        </mat-icon>
                                        {{ t('smartLinks.identifiers.' + idType + '.label') }}
                                    </span>
                                }
                                <span
                                    class="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300"
                                >
                                    {{ t('smartLinks.detail.badgeAutoLiveness') }}
                                </span>
                                <span
                                    class="inline-flex items-center gap-1 rounded-full border border-zinc-200/85 bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                >
                                    {{ t('smartLinks.completionModes.' + (flow()?.completion?.mode || 'receipt')) }}
                                </span>
                            </div>
                        </section>

                        <!-- 4. Funnel Analytics + Sessions / Dispatch / Developer Kit -->
                        <section
                            class="rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                        >
                            @if (analytics(); as stats) {
                                <div class="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
                                    <button
                                        type="button"
                                        class="rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 text-left transition-colors hover:border-zinc-300 hover:bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                                        (click)="openAllSessions()"
                                    >
                                        <span class="block text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartLinks.analytics.created') }}
                                        </span>
                                        <strong class="mt-1 block text-2xl font-bold tabular-nums text-zinc-900 dark:text-white">
                                            {{ stats.total }}
                                        </strong>
                                    </button>
                                    <button
                                        type="button"
                                        class="rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 text-left transition-colors hover:border-zinc-300 hover:bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                                        (click)="openAllSessions('OPENED,ROUTED,COMPLETED')"
                                    >
                                        <span class="block text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartLinks.analytics.opened') }}
                                        </span>
                                        <strong class="mt-1 block text-2xl font-bold tabular-nums text-zinc-900 dark:text-white">
                                            {{ stats.opened }}
                                        </strong>
                                    </button>
                                    <button
                                        type="button"
                                        class="rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 text-left transition-colors hover:border-zinc-300 hover:bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                                        (click)="openAllSessions('ROUTED,COMPLETED')"
                                    >
                                        <span class="block text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartLinks.analytics.routed') }}
                                        </span>
                                        <strong class="mt-1 block text-2xl font-bold tabular-nums text-zinc-900 dark:text-white">
                                            {{ stats.routed }}
                                        </strong>
                                    </button>
                                    <button
                                        type="button"
                                        class="rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 text-left transition-colors hover:border-zinc-300 hover:bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                                        (click)="openAllSessions('COMPLETED')"
                                    >
                                        <span class="block text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartLinks.analytics.completed') }}
                                        </span>
                                        <strong class="mt-1 block text-2xl font-bold tabular-nums text-zinc-900 dark:text-white">
                                            {{ stats.completed }}
                                        </strong>
                                    </button>
                                    <button
                                        type="button"
                                        class="col-span-2 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 text-left transition-colors hover:border-zinc-300 hover:bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700 sm:col-span-1"
                                        (click)="openAllSessions('COMPLETED')"
                                    >
                                        <span class="block text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartLinks.analytics.conversion') }}
                                        </span>
                                        <strong class="mt-1 block text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                                            {{ stats.conversionRate }}%
                                        </strong>
                                    </button>
                                </div>
                            }

                            <!-- Tab switcher -->
                            <div class="mb-5 flex flex-wrap gap-2 border-b border-zinc-200/80 pb-4 dark:border-zinc-800">
                                <button
                                    type="button"
                                    class="rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap"
                                    [ngClass]="activeTab() === 'sessions'
                                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                        : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'"
                                    (click)="activeTab.set('sessions')"
                                >
                                    {{ t('smartLinks.detail.tabs.sessions') }}
                                </button>
                                <button
                                    type="button"
                                    class="rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap"
                                    [ngClass]="activeTab() === 'dispatch'
                                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                        : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'"
                                    (click)="activeTab.set('dispatch')"
                                >
                                    {{ t('smartLinks.detail.tabs.dispatch') }}
                                </button>
                                <button
                                    type="button"
                                    class="rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap"
                                    [ngClass]="activeTab() === 'kit'
                                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                        : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'"
                                    (click)="activeTab.set('kit')"
                                >
                                    {{ t('smartLinks.detail.tabs.kit') }}
                                </button>
                            </div>

                            @if (activeTab() === 'sessions') {
                                <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
                                    <h3 class="m-0 text-sm font-semibold text-zinc-900 dark:text-white">
                                        {{ t('smartLinks.detail.recentSessions') }}
                                    </h3>
                                    <div class="flex flex-wrap items-center gap-2">
                                        <button
                                            type="button"
                                            class="sl-btn-secondary inline-flex min-h-[34px] items-center justify-center gap-1 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                            (click)="openAllSessions()"
                                        >
                                            <span>{{ t('smartLinks.sessions.viewAllBtn') }}</span>
                                            <mat-icon class="!h-4 !w-4 !text-[16px]">arrow_forward</mat-icon>
                                        </button>
                                        <button
                                            type="button"
                                            class="sl-btn-secondary inline-flex min-h-[34px] items-center justify-center gap-1 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                            (click)="loadHub()"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px]">refresh</mat-icon>
                                            <span>{{ t('smartLinks.actions.refresh') }}</span>
                                        </button>
                                    </div>
                                </div>

                                <!-- Quick Search & Filter Row -->
                                <div class="mb-4 flex flex-wrap items-end gap-3">
                                    <mat-form-field appearance="outline" class="min-w-[13rem] flex-1" subscriptSizing="dynamic">
                                        <mat-icon matPrefix class="mr-2 text-zinc-400">search</mat-icon>
                                        <input
                                            matInput
                                            [(ngModel)]="sessionSearch"
                                            (ngModelChange)="onQuickSessionSearch()"
                                            [placeholder]="t('smartLinks.sessions.searchPlaceholder')"
                                            autocorrect="off"
                                            autocapitalize="none"
                                            spellcheck="false"
                                        />
                                    </mat-form-field>

                                    <mat-form-field appearance="outline" class="w-full sm:w-40" subscriptSizing="dynamic">
                                        <mat-label>{{ t('smartLinks.sessions.filterState') }}</mat-label>
                                        <mat-select [(ngModel)]="sessionStateFilter" (selectionChange)="onQuickFilterChange()">
                                            <mat-option value="all">{{ t('smartLinks.sessions.filterAll') }}</mat-option>
                                            <mat-option value="CREATED">CREATED</mat-option>
                                            <mat-option value="OPENED">OPENED</mat-option>
                                            <mat-option value="ROUTED">ROUTED</mat-option>
                                            <mat-option value="COMPLETED">COMPLETED</mat-option>
                                            <mat-option value="EXPIRED">EXPIRED</mat-option>
                                            <mat-option value="REVOKED">REVOKED</mat-option>
                                        </mat-select>
                                    </mat-form-field>

                                    <mat-form-field appearance="outline" class="w-full sm:w-44" subscriptSizing="dynamic">
                                        <mat-label>{{ t('smartLinks.detail.colRequirement') }}</mat-label>
                                        <mat-select [(ngModel)]="sessionDocFilter" (selectionChange)="onQuickFilterChange()">
                                            <mat-option value="all">{{ t('smartLinks.sessions.filterAll') }}</mat-option>
                                            <mat-option value="false">{{ t('smartLinks.detail.badgeFaceOnly') }}</mat-option>
                                            <mat-option value="true">{{ t('smartLinks.detail.badgeDocAndFace') }}</mat-option>
                                        </mat-select>
                                    </mat-form-field>
                                </div>

                                @if (!sessions().length) {
                                    <p class="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                                        {{ t('smartLinks.detail.noSessions') }}
                                    </p>
                                } @else {
                                    <div class="overflow-x-auto">
                                        <table class="w-full text-left text-sm">
                                            <thead>
                                                <tr
                                                    class="border-b border-zinc-200/80 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
                                                >
                                                    <th class="py-2.5 pr-3">{{ t('smartLinks.detail.colCode') }}</th>
                                                    <th class="py-2.5 pr-3">{{ t('smartLinks.detail.colIdentity') }}</th>
                                                    <th class="py-2.5 pr-3">{{ t('smartLinks.detail.colRequirement') }}</th>
                                                    <th class="py-2.5 pr-3">{{ t('smartLinks.detail.colState') }}</th>
                                                    <th class="py-2.5 pr-3">{{ t('smartLinks.detail.colChannel') }}</th>
                                                    <th class="py-2.5 text-right"></th>
                                                </tr>
                                            </thead>
                                            <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                                                @for (s of sessions(); track s._id) {
                                                    <tr
                                                        class="cursor-pointer transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
                                                        (click)="openSessionDetail(s)"
                                                    >
                                                        <td class="py-3 pr-3 font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                                                            {{ s.shortCode }}
                                                        </td>
                                                        <td class="py-3 pr-3 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                                                            {{ sessionIdentityLabel(s) }}
                                                        </td>
                                                        <td class="py-3 pr-3">
                                                            <span
                                                                class="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                                                                [ngClass]="s.requireDocument
                                                                    ? 'border border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-200'
                                                                    : 'border border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-200'"
                                                            >
                                                                {{
                                                                    s.requireDocument
                                                                        ? t('smartLinks.detail.badgeDocAndFace')
                                                                        : t('smartLinks.detail.badgeFaceOnly')
                                                                }}
                                                            </span>
                                                        </td>
                                                        <td class="py-3 pr-3">
                                                            <span
                                                                class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
                                                                [ngClass]="statePillClass(s.state)"
                                                            >
                                                                {{ s.state }}
                                                            </span>
                                                        </td>
                                                        <td class="py-3 pr-3 text-xs text-zinc-600 dark:text-zinc-300">
                                                            {{ s.createdByChannel || 'portal' }}
                                                        </td>
                                                        <td class="py-3 text-right" (click)="$event.stopPropagation()">
                                                            <button
                                                                mat-icon-button
                                                                type="button"
                                                                class="!text-zinc-500 hover:!text-zinc-900 dark:!text-zinc-400 dark:hover:!text-white"
                                                                [matMenuTriggerFor]="sessionMenu"
                                                                [attr.aria-label]="t('smartLinks.sessions.rowActions')"
                                                            >
                                                                <mat-icon>more_vert</mat-icon>
                                                            </button>
                                                            <mat-menu #sessionMenu="matMenu">
                                                                <button mat-menu-item type="button" (click)="openSessionDetail(s)">
                                                                    <mat-icon>visibility</mat-icon>
                                                                    <span>{{ t('smartLinks.actions.viewDetails') }}</span>
                                                                </button>
                                                                <button mat-menu-item type="button" (click)="openEditDialog(s)">
                                                                    <mat-icon>edit</mat-icon>
                                                                    <span>{{ t('smartLinks.actions.editLink') }}</span>
                                                                </button>
                                                                @if (s.state !== 'COMPLETED' && s.state !== 'REVOKED') {
                                                                    <button mat-menu-item type="button" (click)="openResendDialog(s)">
                                                                        <mat-icon>send</mat-icon>
                                                                        <span>{{ t('smartLinks.actions.resendLink') }}</span>
                                                                    </button>
                                                                }
                                                                @if (s.state !== 'COMPLETED' && s.state !== 'REVOKED' && s.state !== 'EXPIRED') {
                                                                    <button mat-menu-item type="button" (click)="revoke(s)">
                                                                        <mat-icon>block</mat-icon>
                                                                        <span>{{ t('smartLinks.actions.revoke') }}</span>
                                                                    </button>
                                                                }
                                                                @if (s.state !== 'COMPLETED') {
                                                                    <button
                                                                        mat-menu-item
                                                                        type="button"
                                                                        class="!text-rose-600 dark:!text-rose-400"
                                                                        (click)="openDeleteDialog(s)"
                                                                    >
                                                                        <mat-icon class="!text-rose-600 dark:!text-rose-400">delete_outline</mat-icon>
                                                                        <span>{{ t('smartLinks.actions.delete') }}</span>
                                                                    </button>
                                                                }
                                                            </mat-menu>
                                                        </td>
                                                    </tr>
                                                }
                                            </tbody>
                                        </table>
                                    </div>
                                }
                            }

                            @if (activeTab() === 'dispatch') {
                                <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div
                                        class="space-y-3 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                                    >
                                        <h3 class="m-0 text-sm font-semibold text-zinc-900 dark:text-white">
                                            {{ t('smartLinks.dispatch.quickTitle') }}
                                        </h3>

                                        <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                                            <mat-label>{{ t('smartLinks.dispatch.channel') }}</mat-label>
                                            <mat-select [(ngModel)]="quickChannel">
                                                <mat-option value="email">Email</mat-option>
                                                <mat-option value="whatsapp">WhatsApp</mat-option>
                                                <mat-option value="sms">SMS</mat-option>
                                            </mat-select>
                                        </mat-form-field>

                                        <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                                            <mat-label>{{ t('smartLinks.dispatch.recipient') }}</mat-label>
                                            <input
                                                matInput
                                                [(ngModel)]="quickRecipient"
                                                [placeholder]="quickChannel === 'email' ? 'user@company.com' : '+573001234567'"
                                                autocorrect="off"
                                                autocapitalize="none"
                                                spellcheck="false"
                                            />
                                        </mat-form-field>

                                        <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                                            <mat-label>{{ t('smartLinks.dispatch.name') }}</mat-label>
                                            <input matInput [(ngModel)]="quickName" />
                                        </mat-form-field>

                                        <button
                                            type="button"
                                            class="sl-btn-primary inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                            [disabled]="dispatchBusy()"
                                            (click)="sendQuickDispatch()"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">send</mat-icon>
                                            <span>{{ t('smartLinks.dispatch.sendBtn') }}</span>
                                        </button>
                                    </div>

                                    <div
                                        class="space-y-3 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                                    >
                                        <h3 class="m-0 text-sm font-semibold text-zinc-900 dark:text-white">
                                            {{ t('smartLinks.dispatch.csvTitle') }}
                                        </h3>

                                        <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                                            <mat-label>{{ t('smartLinks.dispatch.campaign') }}</mat-label>
                                            <input matInput [(ngModel)]="campaignName" />
                                        </mat-form-field>

                                        <input
                                            type="file"
                                            accept=".csv,text/csv"
                                            class="block w-full text-xs text-zinc-600 dark:text-zinc-300"
                                            (change)="onCsvFileSelected($event)"
                                        />

                                        <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                                            <mat-label>{{ t('smartLinks.dispatch.csvHint') }}</mat-label>
                                            <textarea
                                                matInput
                                                rows="4"
                                                [(ngModel)]="csvContent"
                                                placeholder="email,phone,countryCode,name,externalRefId,requireDocument"
                                            ></textarea>
                                        </mat-form-field>

                                        <div
                                            class="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/85 bg-white px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900"
                                        >
                                            <div class="min-w-0">
                                                <p class="m-0 text-xs font-semibold text-zinc-900 dark:text-white">
                                                    {{ t('smartLinks.dispatch.csvRequireDocLabel') }}
                                                </p>
                                                <p class="m-0 text-[11px] text-zinc-500 dark:text-zinc-400">
                                                    {{ t('smartLinks.dispatch.csvRequireDocHint') }}
                                                </p>
                                            </div>
                                            <mat-slide-toggle
                                                color="primary"
                                                [(ngModel)]="csvRequireDocument"
                                                [disabled]="dispatchBusy()"
                                            ></mat-slide-toggle>
                                        </div>

                                        <button
                                            type="button"
                                            class="sl-btn-primary inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                            [disabled]="dispatchBusy()"
                                            (click)="sendCsvCampaign()"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">campaign</mat-icon>
                                            <span>{{ t('smartLinks.dispatch.sendCsvBtn') }}</span>
                                        </button>
                                    </div>
                                </div>

                                @if (dispatchError()) {
                                    <div
                                        class="mt-4 rounded-xl border border-rose-200/90 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                                    >
                                        {{ dispatchError() }}
                                    </div>
                                }
                                @if (dispatchResult(); as dr) {
                                    <div
                                        class="mt-4 rounded-xl border border-emerald-200/90 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
                                    >
                                        {{
                                            dr.processing
                                                ? t('smartLinks.dispatch.batchQueued', { total: dr.total })
                                                : t('smartLinks.dispatch.batchDone', { sent: dr.sent, total: dr.total })
                                        }}
                                    </div>
                                }
                            }

                            @if (activeTab() === 'kit') {
                                <div class="space-y-4">
                                    <div class="flex flex-wrap items-center justify-between gap-3">
                                        <div class="flex flex-wrap gap-1.5">
                                            <button
                                                type="button"
                                                class="rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors"
                                                [ngClass]="kitTab() === 'prompt'
                                                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300'"
                                                (click)="kitTab.set('prompt')"
                                            >
                                                {{ t('smartLinks.kit.tabPrompt') }}
                                            </button>
                                            <button
                                                type="button"
                                                class="rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors"
                                                [ngClass]="kitTab() === 'mcp'
                                                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300'"
                                                (click)="kitTab.set('mcp')"
                                            >
                                                {{ t('smartLinks.kit.tabMcp') }}
                                            </button>
                                            <button
                                                type="button"
                                                class="rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors"
                                                [ngClass]="kitTab() === 'embed'
                                                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300'"
                                                (click)="kitTab.set('embed')"
                                            >
                                                {{ t('smartLinks.kit.tabEmbed') }}
                                            </button>
                                            <button
                                                type="button"
                                                class="rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors"
                                                [ngClass]="kitTab() === 'curl'
                                                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300'"
                                                (click)="kitTab.set('curl')"
                                            >
                                                {{ t('smartLinks.kit.tabCurl') }}
                                            </button>
                                        </div>

                                        <button
                                            type="button"
                                            class="sl-btn-primary inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                            (click)="copyText('kit', activeKitText())"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">
                                                {{ copiedKey() === 'kit' ? 'check' : 'content_copy' }}
                                            </mat-icon>
                                            <span>
                                                {{ copiedKey() === 'kit' ? t('smartLinks.actions.copied') : t('smartLinks.kit.copyBtn') }}
                                            </span>
                                        </button>
                                    </div>

                                    <pre class="sl-detail-code"><code>{{ activeKitText() }}</code></pre>
                                </div>
                            }
                        </section>

                        <!-- 5. Embedded Live Preview -->
                        <section
                            class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                        >
                            <div class="px-6 pt-6 pb-4">
                                <h2 class="m-0 text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                                    {{ t('smartAccessProjects.detail.previewTitle') }}
                                </h2>
                                <p class="mt-1 mb-0 text-xs text-zinc-500 dark:text-zinc-400">
                                    {{ t('smartLinks.preview.subtitle') }}
                                </p>
                            </div>
                            <div class="px-6 pb-6">
                                <smart-link-live-preview
                                    [project]="project()"
                                    [branding]="project()!.branding"
                                    [defaultDevice]="'desktop'"
                                ></smart-link-live-preview>
                            </div>
                        </section>
                    </div>
                }
            </div>
        </main>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-links/project-detail/smart-link-project-detail.component.scss */\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .overflow-auto, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n:host-context(.dark) .mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #fb7185;\n}\n:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .card-create-cta, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .record-stepper-btn, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n    min-height: 44px;\n  }\n  button[mat-icon-button] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n:host {\n  display: block;\n}\n.icon-size-4 {\n  font-size: 1rem !important;\n  width: 1rem !important;\n  height: 1rem !important;\n}\n.icon-size-5 {\n  font-size: 1.25rem !important;\n  width: 1.25rem !important;\n  height: 1.25rem !important;\n}\n.sl-detail-code {\n  margin: 0;\n  padding: 1rem 1.25rem;\n  border-radius: 0.9rem;\n  border: 1px solid #27272a;\n  background: #09090b;\n  color: #e4e4e7;\n  color-scheme: dark;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.78rem;\n  line-height: 1.55;\n  overflow-x: auto;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n/*# sourceMappingURL=smart-link-project-detail.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartLinkProjectDetailComponent, { className: "SmartLinkProjectDetailComponent", filePath: "src/app/modules/smart-links/project-detail/smart-link-project-detail.component.ts", lineNumber: 78 });
})();
export {
  SmartLinkProjectDetailComponent
};
//# sourceMappingURL=chunk-T3EGD4GT.js.map
