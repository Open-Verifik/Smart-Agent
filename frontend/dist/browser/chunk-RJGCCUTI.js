import {
  SmartLinkSessionDeleteDialogComponent,
  SmartLinkSessionEditDialogComponent,
  SmartLinkSessionResendDialogComponent,
  decodeJwtClaimsSafe,
  extractLinkedSelfieDataUrl,
  formatSessionDate,
  formatTimelineMetaEntries,
  interactionBadgeClass,
  interactionIcon,
  isActiveAutoRefreshState,
  isLinkedSelfieSuppressed,
  isTerminalSessionState,
  resolveSessionTargetLabel,
  resolveTimelineSummaryDescriptor,
  sessionStatePillClass
} from "./chunk-GLEYY2YQ.js";
import {
  SmartLinksService
} from "./chunk-OBBI2TV7.js";
import {
  WebhookEventsComponent
} from "./chunk-TLMN5JMP.js";
import "./chunk-K2ZLL57E.js";
import {
  require_browser
} from "./chunk-NN4S4CSJ.js";
import "./chunk-WXSXM7LL.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-B7ZHSHY5.js";
import "./chunk-E4XWFVN5.js";
import "./chunk-PVNAGTAY.js";
import "./chunk-KEYNDOVH.js";
import "./chunk-MTXLDCTH.js";
import "./chunk-PMNUIYE2.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-PZPRJNYO.js";
import "./chunk-BMRKNOZU.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
import "./chunk-HJZ4SAGZ.js";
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
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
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
  JsonPipe,
  NgClass,
  Subject,
  computed,
  inject,
  setClassMetadata,
  signal,
  takeUntil,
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
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-H6CGBOPK.js";
import {
  __toESM
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-links/session-detail/smart-link-session-detail.component.ts
var import_qrcode = __toESM(require_browser());
var _c0 = (a0) => ["/smart-links/projects", a0];
var _c1 = (a0) => ["/smart-links/projects", a0, "sessions"];
var _c2 = (a0) => ({ seconds: a0 });
var _c3 = (a0, a1, a2) => ({ "text-emerald-600 dark:text-emerald-400": a0, "text-blue-600 dark:text-blue-400": a1, "text-zinc-400 dark:text-zinc-500": a2 });
var _c4 = (a0) => ["..", a0];
var _c5 = (a0, a1) => ["/smart-enroll/projects", a0, "records", a1];
var _c6 = (a0, a1) => ["/smart-access/projects", a0, "records", a1];
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item._id;
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleAutoRefresh());
    });
    \u0275\u0275element(1, "span", 32);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("matTooltip", ctx_r1.autoRefresh() ? t_r5("smartLinks.sessionDetail.livePollingTooltipOn") : t_r5("smartLinks.sessionDetail.livePollingTooltipOff"))("ngClass", ctx_r1.autoRefresh() ? "border-emerald-300/90 bg-emerald-50/90 text-emerald-800 hover:bg-emerald-100/70 dark:border-emerald-700/70 dark:bg-emerald-950/50 dark:text-emerald-200" : "border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800");
    \u0275\u0275attribute("aria-pressed", ctx_r1.autoRefresh());
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.autoRefresh() ? "animate-pulse bg-emerald-500" : "bg-zinc-400 dark:bg-zinc-500");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.autoRefresh() ? t_r5("smartLinks.sessionDetail.livePollingLabel", \u0275\u0275pureFunction1(5, _c2, ctx_r1.refreshCountdown())) : t_r5("smartLinks.sessionDetail.livePollingPaused"), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openResendDialog());
    });
    \u0275\u0275elementStart(1, "mat-icon", 34);
    \u0275\u0275text(2, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.resendLink"));
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.revoke());
    });
    \u0275\u0275elementStart(1, "mat-icon", 24);
    \u0275\u0275text(2, "block");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.revoke"));
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDeleteDialog());
    });
    \u0275\u0275elementStart(1, "mat-icon", 36);
    \u0275\u0275text(2, "delete_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.delete"));
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275template(1, SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_1_Template, 4, 7, "button", 22);
    \u0275\u0275elementStart(2, "button", 23);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.manualRefresh());
    });
    \u0275\u0275elementStart(3, "mat-icon", 24);
    \u0275\u0275text(4, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_7_Template, 5, 1, "button", 25);
    \u0275\u0275elementStart(8, "button", 26);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openEditDialog());
    });
    \u0275\u0275elementStart(9, "mat-icon", 24);
    \u0275\u0275text(10, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 27);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleDevView());
    });
    \u0275\u0275elementStart(14, "mat-icon", 28);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_18_Template, 5, 1, "button", 29)(19, SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Conditional_19_Template, 5, 1, "button", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r9 = ctx;
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isTerminalState() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.refreshing())("matTooltip", t_r5("smartLinks.sessionDetail.manualRefreshLabel"));
    \u0275\u0275attribute("aria-label", t_r5("smartLinks.sessionDetail.manualRefreshLabel"));
    \u0275\u0275advance();
    \u0275\u0275classProp("animate-spin", ctx_r1.refreshing());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessionDetail.manualRefreshLabel"));
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r9.state !== "COMPLETED" && d_r9.state !== "REVOKED" ? 7 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.editLink"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.devView() ? "border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white" : "border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800");
    \u0275\u0275attribute("aria-pressed", ctx_r1.devView());
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.devView() ? "!text-white dark:!text-zinc-900" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.devView() ? "visibility" : "code", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.devView() ? t_r5("smartEnrollProjects.recordDetail.devView.toggleOff") : t_r5("smartEnrollProjects.recordDetail.devView.toggleOn"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r9.canRevoke ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r9.state !== "COMPLETED" ? 19 : -1);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275element(1, "mat-progress-spinner", 37);
    \u0275\u0275elementEnd();
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorMessage(), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_0_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 44)(1, "header", 45)(2, "h2", 46);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 47);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_0_For_10_Template_button_click_4_listener() {
      const section_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.copyJson(section_r11.value));
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "content_copy");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "pre", 48);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "json");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r11 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessionDetail.dev_" + section_r11.key));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r5("smartLinks.actions.copy"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 3, section_r11.value));
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 44)(1, "header", 45)(2, "h2", 46);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 49);
    \u0275\u0275element(5, "webhook-events", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext(2);
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartEnrollProjects.recordDetail.devView.webhookEvents"));
    \u0275\u0275advance(2);
    \u0275\u0275property("projectFlowFilter", d_r12.smartLinkFlow);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 38)(1, "header", 39)(2, "div", 40)(3, "p", 41);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 42);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 43);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(9, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_0_For_10_Template, 10, 5, "article", 44, _forTrack0);
    \u0275\u0275template(11, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_0_Conditional_11_Template, 6, 2, "article", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.targetTitle());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", d_r12._id, " (", d_r12.shortCode, ") ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.stateClass(d_r12.state));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r12.state, " ");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.devSections());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(d_r12.smartLinkFlow ? 11 : -1);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r12.externalRefId, " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58)(1, "div", 101);
    \u0275\u0275element(2, "img", 102);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 103);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.recordDetail.livenessSelfie"), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "div", 104)(2, "div", 105)(3, "mat-icon", 106);
    \u0275\u0275text(4, "verified_user");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 107);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.recordDetail.retentionNoStorageTitle"), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_20_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 110)(1, "code", 111);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 112);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_20_Conditional_4_Template_button_click_3_listener() {
      const reissued_r15 = \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.copyValue(reissued_r15.url));
    });
    \u0275\u0275elementStart(4, "mat-icon", 24);
    \u0275\u0275text(5, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx.url, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.copyUrl"));
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275element(1, "img", 108);
    \u0275\u0275elementStart(2, "p", 109);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_20_Conditional_4_Template, 8, 2, "div", 110);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_10_0;
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.qrDataUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.qrCaption"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_10_0 = ctx_r1.reissuedPreview()) ? 4 : -1, tmp_10_0);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61)(1, "div", 113)(2, "mat-icon");
    \u0275\u0275text(3, "lock");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 114);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 115);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 116);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_21_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openResendDialog());
    });
    \u0275\u0275elementStart(9, "mat-icon", 34);
    \u0275\u0275text(10, "qr_code_2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.signedUrlHiddenTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.signedUrlHiddenBody"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessionDetail.reissueFreshUrlQrBtn"));
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_For_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "button", 117);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_For_26_Template_button_click_1_listener() {
      const step_r18 = \u0275\u0275restoreView(_r17).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.scrollToStep(step_r18));
    });
    \u0275\u0275elementStart(2, "mat-icon", 118);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 119);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r18 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const st_r19 = ctx_r1.stepState(step_r18);
    \u0275\u0275advance();
    \u0275\u0275classProp("record-stepper-btn--active", ctx_r1.activeStep() === step_r18);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(5, _c3, st_r19 === "ok", st_r19 === "info", st_r19 === "pending"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", st_r19 === "ok" ? "check_circle" : st_r19 === "info" ? "info" : "radio_button_unchecked", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.nav_" + step_r18), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73)(1, "mat-icon", 120);
    \u0275\u0275text(2, "hourglass_top");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 14)(4, "p", 121);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 122);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessionDetail.awaitingAsyncTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.awaitingAsyncBody"), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 74)(1, "code", 123);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 124);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_43_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r20);
      const d_r12 = \u0275\u0275nextContext(2);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue(d_r12.shareUrl));
    });
    \u0275\u0275elementStart(4, "mat-icon", 125);
    \u0275\u0275text(5, "content_copy");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext(2);
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r12.shareUrl);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r5("smartLinks.actions.copy"));
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 80);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessions.multiUseBadge"), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 81);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext(2);
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c4, d_r12.parentSession));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessions.childUseBadge"), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 84)(1, "span", 126);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 127);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext(2);
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.dialogs.notesLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r12.notes);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_105_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 87);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.noInteractions"), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 134);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r21 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.eventActor(ev_r21.actor), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 135);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const summaryText_r22 = \u0275\u0275readContextLet(12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(summaryText_r22);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_For_2_Conditional_15_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 137)(1, "span", 138);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 139);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r23 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r23.label, ":");
    \u0275\u0275advance();
    \u0275\u0275classProp("font-mono", item_r23.isMono);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r23.value, " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 136);
    \u0275\u0275repeaterCreate(1, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_For_2_Conditional_15_For_2_Template, 5, 4, "span", 137, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const details_r24 = \u0275\u0275readContextLet(14);
    \u0275\u0275advance();
    \u0275\u0275repeater(details_r24);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 128)(1, "span", 129)(2, "mat-icon", 130);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 131)(5, "div", 132)(6, "div", 17)(7, "span", 133);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_For_2_Conditional_9_Template, 2, 1, "span", 134);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "time", 55);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275declareLet(12);
    \u0275\u0275template(13, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_For_2_Conditional_13_Template, 2, 1, "p", 135);
    \u0275\u0275declareLet(14);
    \u0275\u0275template(15, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_For_2_Conditional_15_Template, 3, 0, "div", 136);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ev_r21 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.eventBadgeClass(ev_r21.type));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.eventIcon(ev_r21.type));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.eventTitle(ev_r21.type), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ev_r21.actor ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(ev_r21.at, true), " ");
    \u0275\u0275advance();
    const summaryText_r25 = \u0275\u0275storeLet(ctx_r1.eventSummary(ev_r21));
    \u0275\u0275advance();
    \u0275\u0275conditional(summaryText_r25 ? 13 : -1);
    \u0275\u0275advance();
    const details_r26 = \u0275\u0275storeLet(ctx_r1.eventDetails(ev_r21));
    \u0275\u0275advance();
    \u0275\u0275conditional(details_r26.length ? 15 : -1);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ol", 88);
    \u0275\u0275repeaterCreate(1, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_For_2_Template, 16, 9, "li", 128, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(d_r12.interactions);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_116_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 91)(1, "mat-icon", 24);
    \u0275\u0275text(2, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext(2);
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(2, _c5, d_r12.linkedRegistration.project, d_r12.linkedRegistration._id));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessionDetail.openEnrollRecord"));
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_117_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 91)(1, "mat-icon", 24);
    \u0275\u0275text(2, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext(2);
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(2, _c6, d_r12.linkedLogin.project, d_r12.linkedLogin._id));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessionDetail.openAccessLogin"));
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_120_Conditional_31_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 150);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "json");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx));
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_120_Conditional_31_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 149);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_120_Conditional_31_Conditional_13_Conditional_2_Template, 3, 3, "pre", 150);
  }
  if (rf & 2) {
    let tmp_12_0;
    \u0275\u0275nextContext();
    const jwtToken_r28 = \u0275\u0275readContextLet(0);
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", jwtToken_r28, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_12_0 = ctx_r1.decodedJwtClaims()) ? 2 : -1, tmp_12_0);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_120_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 143)(2, "div", 132)(3, "span", 144);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 145)(6, "button", 146);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_120_Conditional_31_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.showJwt.set(!ctx_r1.showJwt()));
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 147);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_120_Conditional_31_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r27);
      const jwtToken_r28 = \u0275\u0275readContextLet(0);
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.copyValue(jwtToken_r28));
    });
    \u0275\u0275elementStart(9, "mat-icon", 148);
    \u0275\u0275text(10, " content_copy ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(13, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_120_Conditional_31_Conditional_13_Template, 3, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext(3);
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275storeLet(d_r12.token || (d_r12.outcome == null ? null : d_r12.outcome.verificationToken) || "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.jwtProofTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.showJwt() ? t_r5("smartLinks.actions.hideToken") : t_r5("smartLinks.actions.revealToken"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.copy"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.showJwt() ? 13 : -1);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_120_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dl", 75)(1, "div")(2, "dt", 76);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd", 140);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "dt", 76);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "dd", 78);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div")(12, "dt", 76);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "dd", 82);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div")(17, "dt", 76);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "dd", 78);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div")(22, "dt", 76);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "dd", 141);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div")(27, "dt", 76);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "dd", 142);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(31, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_120_Conditional_31_Template, 14, 5, "div", 143);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ident_r29 = \u0275\u0275readContextLet(119);
    const d_r12 = \u0275\u0275nextContext();
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.fullNameLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ident_r29.fullName || "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.identifiers.email.label"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ident_r29.email || "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.identifiers.phone.label"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ident_r29.phone || "-", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.documentTypeLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ident_r29.documentType || "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.documentNumberLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ident_r29.documentNumber || "-", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.confirmationCodeLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (d_r12.outcome == null ? null : d_r12.outcome.confirmationCode) || "-", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r12.token || (d_r12.outcome == null ? null : d_r12.outcome.verificationToken) ? 31 : -1);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_121_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 87);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.pendingIdentity"), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "dt", 76);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 152);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.livenessScoreLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_12_0 = ctx.livenessScore) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "-", "% ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "dt", 76);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 78);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.documentStatusLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.status);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 153)(1, "span", 154);
    \u0275\u0275text(2, "Front");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 155);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 153)(1, "span", 154);
    \u0275\u0275text(2, "Back");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 156);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 151);
    \u0275\u0275template(1, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Conditional_8_Conditional_1_Template, 4, 1, "div", 153)(2, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Conditional_8_Conditional_2_Template, 4, 1, "div", 153);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_10_0;
    let tmp_11_0;
    const reg_r30 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_10_0 = reg_r30.documentValidation == null ? null : reg_r30.documentValidation.frontUrl) ? 1 : -1, tmp_10_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_11_0 = reg_r30.documentValidation == null ? null : reg_r30.documentValidation.backUrl) ? 2 : -1, tmp_11_0);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dl", 75)(1, "div")(2, "dt", 76);
    \u0275\u0275text(3, " SmartEnroll Status ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd", 140);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Conditional_6_Template, 5, 2, "div")(7, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Conditional_7_Template, 5, 2, "div");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Conditional_8_Template, 3, 2, "div", 151);
  }
  if (rf & 2) {
    let tmp_10_0;
    let tmp_11_0;
    const reg_r30 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(reg_r30.status);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_10_0 = reg_r30.biometricValidation) ? 6 : -1, tmp_10_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_11_0 = reg_r30.documentValidation) ? 7 : -1, tmp_11_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((reg_r30.documentValidation == null ? null : reg_r30.documentValidation.frontUrl) || (reg_r30.documentValidation == null ? null : reg_r30.documentValidation.backUrl) ? 8 : -1);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_129_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "dt", 76);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 152);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const t_r5 = \u0275\u0275nextContext(6).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.livenessScoreLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_13_0 = ctx.livenessScore) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : "-", "% ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_129_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dl", 75)(1, "div")(2, "dt", 76);
    \u0275\u0275text(3, " SmartAccess Status ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd", 140);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "dt", 76);
    \u0275\u0275text(8, "Mode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "dd", 78);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_129_Conditional_0_Conditional_11_Template, 5, 2, "div");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_12_0;
    const login_r31 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(login_r31.status);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", login_r31.accessMode || login_r31.type, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_12_0 = login_r31.biometricValidation) ? 11 : -1, tmp_12_0);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_129_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 87);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.noVerificationYet"), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_129_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_129_Conditional_0_Template, 12, 3, "dl", 75)(1, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_129_Conditional_1_Template, 2, 1, "p", 87);
  }
  if (rf & 2) {
    let tmp_8_0;
    const d_r12 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_8_0 = d_r12.linkedLogin) ? 0 : 1, tmp_8_0);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_135_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 71);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_135_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openResendDialog());
    });
    \u0275\u0275elementStart(1, "mat-icon", 24);
    \u0275\u0275text(2, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.resendLink"));
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_137_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 87);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.noDispatches"), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_138_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 161);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 162);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 163)(6, "span", 164);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 165);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const disp_r33 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", disp_r33.channel, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", disp_r33.recipient, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", disp_r33.status === "sent" ? "border border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300" : "border border-rose-200/80 bg-rose-50 text-rose-700 dark:border-rose-800/70 dark:bg-rose-950/50 dark:text-rose-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", disp_r33.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(disp_r33.sentAt || disp_r33.createdAt), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_138_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 95)(1, "table", 157)(2, "thead")(3, "tr", 158)(4, "th", 159);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 159);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 159);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 159);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "tbody", 160);
    \u0275\u0275repeaterCreate(13, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_138_For_14_Template, 10, 5, "tr", null, _forTrack1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext(2);
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dispatch.channel"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.dispatch.recipient"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.detail.colState"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartLinks.sessions.colCreated"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(d_r12.dispatches);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51)(1, "div", 52)(2, "div", 17)(3, "span", 53);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 41);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 42);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 43);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 43);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_13_Template, 2, 1, "span", 54);
    \u0275\u0275elementStart(14, "span", 55);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 56)(17, "aside", 57);
    \u0275\u0275template(18, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_18_Template, 5, 2, "div", 58)(19, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_19_Template, 7, 1, "div", 59)(20, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_20_Template, 5, 3, "div", 60)(21, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_21_Template, 13, 3, "div", 61);
    \u0275\u0275elementStart(22, "p", 62);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "nav", 63);
    \u0275\u0275repeaterCreate(25, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_For_26_Template, 6, 9, "button", 64, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 65)(28, "section", 66)(29, "div", 67)(30, "div", 68)(31, "div")(32, "h2", 69);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 70);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "button", 71);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openEditDialog());
    });
    \u0275\u0275elementStart(37, "mat-icon", 24);
    \u0275\u0275text(38, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 72);
    \u0275\u0275template(42, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_42_Template, 8, 2, "div", 73)(43, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_43_Template, 6, 2, "div", 74);
    \u0275\u0275elementStart(44, "dl", 75)(45, "div")(46, "dt", 76);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "dd", 77);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div")(51, "dt", 76);
    \u0275\u0275text(52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "dd", 78);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div")(56, "dt", 76);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "dd", 79)(59, "span");
    \u0275\u0275text(60);
    \u0275\u0275elementEnd();
    \u0275\u0275template(61, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_61_Template, 2, 1, "span", 80)(62, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_62_Template, 2, 4, "a", 81);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div")(64, "dt", 76);
    \u0275\u0275text(65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "dd", 82);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div")(69, "dt", 76);
    \u0275\u0275text(70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "dd", 82);
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(73, "div")(74, "dt", 76);
    \u0275\u0275text(75);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "dd", 78);
    \u0275\u0275text(77);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(78, "div")(79, "dt", 76);
    \u0275\u0275text(80);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "dd", 78);
    \u0275\u0275text(82);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "div")(84, "dt", 76);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "dd", 82);
    \u0275\u0275text(87);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(88, "div")(89, "dt", 76);
    \u0275\u0275text(90);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "dd", 83);
    \u0275\u0275text(92);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(93, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_93_Template, 5, 2, "div", 84);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(94, "section", 85)(95, "div", 67)(96, "div", 68)(97, "div")(98, "h2", 69);
    \u0275\u0275text(99);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(100, "p", 70);
    \u0275\u0275text(101);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(102, "span", 86);
    \u0275\u0275text(103);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(104, "div", 72);
    \u0275\u0275template(105, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_105_Template, 2, 1, "p", 87)(106, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_106_Template, 3, 0, "ol", 88);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(107, "section", 89)(108, "div", 67)(109, "div", 68)(110, "div")(111, "h2", 69);
    \u0275\u0275text(112);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(113, "p", 70);
    \u0275\u0275text(114);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(115, "div", 90);
    \u0275\u0275template(116, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_116_Template, 5, 5, "a", 91)(117, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_117_Template, 5, 5, "a", 91);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(118, "div", 72);
    \u0275\u0275declareLet(119);
    \u0275\u0275template(120, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_120_Template, 32, 13)(121, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_121_Template, 2, 1, "p", 87);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(122, "section", 92)(123, "div", 67)(124, "div", 68)(125, "h2", 69);
    \u0275\u0275text(126);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(127, "div", 72);
    \u0275\u0275template(128, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_128_Template, 9, 4)(129, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_129_Template, 2, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(130, "section", 93)(131, "div", 67)(132, "div", 68)(133, "h2", 69);
    \u0275\u0275text(134);
    \u0275\u0275elementEnd();
    \u0275\u0275template(135, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_135_Template, 5, 1, "button", 94);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(136, "div", 72);
    \u0275\u0275template(137, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_137_Template, 2, 1, "p", 87)(138, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Conditional_138_Template, 15, 4, "div", 95);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(139, "section", 96)(140, "div", 67)(141, "div", 68)(142, "h2", 69);
    \u0275\u0275text(143);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(144, "div", 72)(145, "dl", 97)(146, "div")(147, "dt", 76);
    \u0275\u0275text(148, " Session ID ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(149, "dd", 98);
    \u0275\u0275text(150);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(151, "div")(152, "dt", 76);
    \u0275\u0275text(153, " Routed Target Project ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(154, "dd", 99);
    \u0275\u0275text(155);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(156, "div")(157, "dt", 76);
    \u0275\u0275text(158, " SmartLink Flow ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(159, "dd", 98);
    \u0275\u0275text(160);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(161, "div")(162, "dt", 76);
    \u0275\u0275text(163, " Session Code Consumed ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(164, "dd", 100);
    \u0275\u0275text(165);
    \u0275\u0275elementEnd()()()()()()()();
  }
  if (rf & 2) {
    let tmp_15_0;
    let tmp_28_0;
    let tmp_54_0;
    const d_r12 = \u0275\u0275nextContext();
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(d_r12.shortCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.targetTitle());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r12._id);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.stateClass(d_r12.state));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r12.state, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", d_r12.requireDocument ? "border border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-200" : "border border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r12.requireDocument ? t_r5("smartLinks.detail.badgeDocAndFace") : t_r5("smartLinks.detail.badgeFaceOnly"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r12.externalRefId ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(d_r12.completedAt || d_r12.updatedAt || d_r12.createdAt), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_15_0 = ctx_r1.selfieUrl()) ? 18 : ctx_r1.selfieSuppressed() ? 19 : ctx_r1.qrDataUrl() ? 20 : !d_r12.shareUrl && d_r12.requireSignedSession && d_r12.canRevoke ? 21 : -1, tmp_15_0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.sectionsHeading"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.dossierSteps);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.nav_overview"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.overviewSubtitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartLinks.actions.editLink"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(d_r12.state === "IN_PROGRESS" && (d_r12.pendingAppRegistration || d_r12.pendingBusinessRegistration) ? 42 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r12.shareUrl ? 43 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.colCode"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r12.shortCode);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.colChannel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r12.createdByChannel || "api");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessions.colUses"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", d_r12.useCount || 0, " / ", d_r12.maxUses === 0 ? "\u221E" : (tmp_28_0 = d_r12.maxUses) !== null && tmp_28_0 !== void 0 ? tmp_28_0 : 1, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r12.isMultiUseTemplate || d_r12.maxUses !== void 0 && d_r12.maxUses !== 1 ? 61 : d_r12.parentSession ? 62 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.openCountLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", d_r12.openCount || 0, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.expiresAtLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(d_r12.expiresAt), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.completionLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.completionModes." + (d_r12.completionMode || "receipt")), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.prefillEmail"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((d_r12.prefill == null ? null : d_r12.prefill.email) || "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.prefillPhone"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (d_r12.prefill == null ? null : d_r12.prefill.phone) ? ((d_r12.prefill == null ? null : d_r12.prefill.countryCode) ? d_r12.prefill.countryCode + " " : "") + d_r12.prefill.phone : "-", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.detail.externalRef"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r12.externalRefId || "-");
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r12.notes ? 93 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.nav_timeline"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.timelineSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", (d_r12.interactions == null ? null : d_r12.interactions.length) || 0, " ", t_r5("smartLinks.sessionDetail.eventsCount"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!(d_r12.interactions == null ? null : d_r12.interactions.length) ? 105 : 106);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.nav_identity"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.identitySubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(d_r12.linkedRegistration && d_r12.linkedRegistration.project ? 116 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r12.linkedLogin && d_r12.linkedLogin.project ? 117 : -1);
    \u0275\u0275advance(2);
    const ident_r34 = \u0275\u0275storeLet(d_r12.identity || (d_r12.outcome == null ? null : d_r12.outcome.identity));
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r12.state === "COMPLETED" && ident_r34 ? 120 : 121);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.nav_verification"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_54_0 = d_r12.linkedRegistration) ? 128 : 129, tmp_54_0);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.nav_dispatches"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r12.state !== "COMPLETED" && d_r12.state !== "REVOKED" ? 135 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!(d_r12.dispatches == null ? null : d_r12.dispatches.length) ? 137 : 138);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.nav_technical"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(d_r12._id);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (d_r12.routedProjectInfo == null ? null : d_r12.routedProjectInfo.name) || d_r12.routedProject || "-", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(d_r12.smartLinkFlow || "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(d_r12.sessionCodeConsumedAt, true), " ");
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_0_Template, 12, 6, "section", 38)(1, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Conditional_1_Template, 166, 58);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r1.devView() ? 0 : 1);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Conditional_0_Template, 2, 1);
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_3_0 = ctx_r1.detail()) ? 0 : -1, tmp_3_0);
  }
}
function SmartLinkSessionDetailComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "header", 2)(3, "div", 3)(4, "nav", 4)(5, "a", 5);
    \u0275\u0275text(6, " Verifik ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 6);
    \u0275\u0275text(8, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "a", 7);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-icon", 6);
    \u0275\u0275text(12, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "a", 8);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-icon", 6);
    \u0275\u0275text(16, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "a", 8);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-icon", 6);
    \u0275\u0275text(20, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 9);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 10)(24, "div", 11)(25, "button", 12);
    \u0275\u0275listener("click", function SmartLinkSessionDetailComponent_ng_container_0_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275elementStart(26, "mat-icon", 13);
    \u0275\u0275text(27, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 14)(29, "h1", 15);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "p", 16);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(33, SmartLinkSessionDetailComponent_ng_container_0_Conditional_33_Template, 20, 16, "div", 17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "main", 18)(35, "div", 19);
    \u0275\u0275template(36, SmartLinkSessionDetailComponent_ng_container_0_Conditional_36_Template, 2, 0, "div", 20)(37, SmartLinkSessionDetailComponent_ng_container_0_Conditional_37_Template, 2, 1, "div", 21)(38, SmartLinkSessionDetailComponent_ng_container_0_Conditional_38_Template, 1, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_7_0;
    let tmp_11_0;
    const t_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.list.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(11, _c0, ctx_r1.projectId()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_4_0 = ctx_r1.detail()) == null ? null : tmp_4_0.projectInfo == null ? null : tmp_4_0.projectInfo.name) || ctx_r1.projectId(), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(13, _c1, ctx_r1.projectId()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessions.title"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ((tmp_7_0 = ctx_r1.detail()) == null ? null : tmp_7_0.shortCode) || ctx_r1.sessionId(), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r5("smartLinks.actions.back"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartLinks.sessionDetail.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_11_0 = ctx_r1.detail()) ? 33 : -1, tmp_11_0);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.loading() ? 36 : ctx_r1.errorMessage() ? 37 : 38);
  }
}
var SmartLinkSessionDetailComponent = class _SmartLinkSessionDetailComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._service = inject(SmartLinksService);
    this._dialog = inject(MatDialog);
    this._clipboard = inject(Clipboard);
    this._snack = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._cdr = inject(ChangeDetectorRef);
    this._destroy$ = new Subject();
    this._refreshTimer = null;
    this._userToggledAutoRefresh = false;
    this._visibilityHandler = () => {
      if (typeof document === "undefined")
        return;
      if (document.visibilityState === "hidden") {
        this._stopAutoRefresh();
        this._cdr.markForCheck();
      } else if (document.visibilityState === "visible" && !this._userToggledAutoRefresh && isActiveAutoRefreshState(this.detail()?.state)) {
        this._startAutoRefresh();
        this._cdr.markForCheck();
      }
    };
    this.autoRefreshIntervalSeconds = 5;
    this.dossierSteps = [
      "overview",
      "timeline",
      "identity",
      "verification",
      "dispatches",
      "technical"
    ];
    this.projectId = signal("");
    this.sessionId = signal("");
    this.detail = signal(null);
    this.loading = signal(true);
    this.errorMessage = signal(null);
    this.devView = signal(false);
    this.showJwt = signal(false);
    this.activeStep = signal("overview");
    this.qrDataUrl = signal("");
    this.autoRefresh = signal(false);
    this.refreshCountdown = signal(5);
    this.refreshing = signal(false);
    this.reissuedPreview = signal(null);
    this.isTerminalState = computed(() => isTerminalSessionState(this.detail()?.state));
    this.selfieUrl = computed(() => extractLinkedSelfieDataUrl(this.detail()));
    this.selfieSuppressed = computed(() => isLinkedSelfieSuppressed(this.detail()));
    this.decodedJwtClaims = computed(() => decodeJwtClaimsSafe(this.detail()?.token || this.detail()?.outcome?.verificationToken));
    this.targetTitle = computed(() => {
      const d = this.detail();
      if (!d)
        return "";
      return resolveSessionTargetLabel(d, this._transloco.translate("smartLinks.detail.openLinkLabel") || "Open link");
    });
    this.devSections = computed(() => {
      const d = this.detail();
      if (!d)
        return [];
      return [
        {
          key: "session",
          value: {
            _id: d._id,
            shortCode: d.shortCode,
            state: d.state,
            requireDocument: d.requireDocument,
            resolvedMode: d.resolvedMode,
            completionMode: d.completionMode,
            createdByChannel: d.createdByChannel,
            useCount: d.useCount,
            maxUses: d.maxUses,
            openCount: d.openCount,
            externalRefId: d.externalRefId,
            notes: d.notes,
            prefill: d.prefill,
            expiresAt: d.expiresAt,
            openedAt: d.openedAt,
            routedAt: d.routedAt,
            completedAt: d.completedAt
          }
        },
        {
          key: "identityProof",
          value: {
            verified: d.verified || false,
            identity: d.identity || d.outcome?.identity || {},
            outcome: d.outcome || {},
            decodedJwtClaims: this.decodedJwtClaims()
          }
        },
        { key: "interactions", value: d.interactions || [] },
        { key: "dispatches", value: d.dispatches || [] },
        {
          key: "linkedVerification",
          value: {
            routedProjectInfo: d.routedProjectInfo,
            linkedRegistration: d.linkedRegistration,
            linkedLogin: d.linkedLogin
          }
        }
      ];
    });
  }
  ngOnInit() {
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", this._visibilityHandler);
    }
    this._route.paramMap.pipe(takeUntil(this._destroy$)).subscribe((params) => {
      const pid = (params.get("projectId") || "").trim();
      const sid = (params.get("sessionId") || "").trim();
      if (!pid || !sid) {
        void this._router.navigate(["/smart-links/projects"]);
        return;
      }
      this._userToggledAutoRefresh = false;
      this._stopAutoRefresh();
      this.reissuedPreview.set(null);
      this.projectId.set(pid);
      this.sessionId.set(sid);
      this.loadDetail(false);
    });
  }
  ngOnDestroy() {
    this._stopAutoRefresh();
    if (typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", this._visibilityHandler);
    }
    this._destroy$.next();
    this._destroy$.complete();
  }
  loadDetail(silent = false) {
    if (!silent) {
      this.loading.set(true);
      this.errorMessage.set(null);
    } else {
      this.refreshing.set(true);
    }
    this._service.getSessionDetail(this.sessionId()).pipe(takeUntil(this._destroy$)).subscribe({
      next: (d) => {
        this.detail.set(d);
        this.loading.set(false);
        this.refreshing.set(false);
        if (d?.shareUrl) {
          this.reissuedPreview.set(null);
          void import_qrcode.default.toDataURL(d.shareUrl, { margin: 1, width: 220 }).then((qr) => {
            this.qrDataUrl.set(qr);
            this._cdr.markForCheck();
          });
        } else if (d?.canRevoke && this.reissuedPreview()?.sessionId === d?._id && this.reissuedPreview()?.qrDataUrl) {
          this.qrDataUrl.set(this.reissuedPreview().qrDataUrl);
        } else {
          this.reissuedPreview.set(null);
          this.qrDataUrl.set("");
        }
        const isHidden = typeof document !== "undefined" && document.visibilityState === "hidden";
        if (isTerminalSessionState(d?.state) || isHidden) {
          this._stopAutoRefresh();
        } else if (!this._userToggledAutoRefresh && isActiveAutoRefreshState(d?.state)) {
          this._startAutoRefresh();
        }
        this._cdr.markForCheck();
      },
      error: (err) => {
        if (!silent) {
          this.errorMessage.set(err?.error?.message || "SmartLink session not found");
          this.loading.set(false);
        }
        this.refreshing.set(false);
        this._stopAutoRefresh();
        this._cdr.markForCheck();
      }
    });
  }
  manualRefresh() {
    if (this.autoRefresh()) {
      this.refreshCountdown.set(this.autoRefreshIntervalSeconds);
    }
    this.loadDetail(true);
  }
  toggleAutoRefresh() {
    const d = this.detail();
    if (!d || isTerminalSessionState(d.state)) {
      this._stopAutoRefresh();
      return;
    }
    this._userToggledAutoRefresh = true;
    if (this.autoRefresh()) {
      this._stopAutoRefresh();
    } else {
      if (typeof document !== "undefined" && document.visibilityState === "hidden")
        return;
      this._startAutoRefresh();
      this.loadDetail(true);
    }
    this._cdr.markForCheck();
  }
  _startAutoRefresh() {
    this.autoRefresh.set(true);
    this.refreshCountdown.set(this.autoRefreshIntervalSeconds);
    if (this._refreshTimer !== null)
      return;
    this._refreshTimer = setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState === "hidden") {
        this._stopAutoRefresh();
        this._cdr.markForCheck();
        return;
      }
      if (isTerminalSessionState(this.detail()?.state)) {
        this._stopAutoRefresh();
        this._cdr.markForCheck();
        return;
      }
      const next = this.refreshCountdown() - 1;
      if (next <= 0) {
        this.refreshCountdown.set(this.autoRefreshIntervalSeconds);
        this.loadDetail(true);
      } else {
        this.refreshCountdown.set(next);
      }
      this._cdr.markForCheck();
    }, 1e3);
  }
  _stopAutoRefresh() {
    this.autoRefresh.set(false);
    this.refreshCountdown.set(this.autoRefreshIntervalSeconds);
    if (this._refreshTimer !== null) {
      clearInterval(this._refreshTimer);
      this._refreshTimer = null;
    }
  }
  toggleDevView() {
    this.devView.update((v) => !v);
  }
  scrollToStep(step) {
    this.activeStep.set(step);
    if (typeof document === "undefined")
      return;
    const el = document.getElementById(`step-${step}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  stateClass(state) {
    return sessionStatePillClass(state);
  }
  eventIcon(type) {
    return interactionIcon(type);
  }
  eventBadgeClass(type) {
    return interactionBadgeClass(type);
  }
  formatDate(value, withSeconds = false) {
    return formatSessionDate(value, withSeconds);
  }
  eventTitle(type) {
    const key = `smartLinks.timeline.types.${type}`;
    const translated = this._transloco.translate(key);
    return translated && translated !== key ? translated : type;
  }
  eventActor(actor) {
    if (!actor)
      return "";
    const key = `smartLinks.timeline.actors.${actor}`;
    const translated = this._transloco.translate(key);
    return translated && translated !== key ? translated : actor;
  }
  eventSummary(ev) {
    const desc = resolveTimelineSummaryDescriptor(ev);
    if (desc.key) {
      const translated = this._transloco.translate(desc.key, desc.params);
      if (translated && translated !== desc.key)
        return translated;
    }
    return desc.fallback;
  }
  eventDetails(ev) {
    const out = [];
    const items = formatTimelineMetaEntries(ev);
    for (const item of items) {
      const translatedLabel = item.labelKey ? this._transloco.translate(item.labelKey) : "";
      const label = translatedLabel && translatedLabel !== item.labelKey ? translatedLabel : item.fallbackLabel;
      const translatedValue = item.valueKey ? this._transloco.translate(item.valueKey) : "";
      const value = translatedValue && translatedValue !== item.valueKey ? translatedValue : item.rawValue;
      out.push({ key: item.key, label, value, isMono: item.isMono });
    }
    if (ev.ip) {
      const ipKey = "smartLinks.timeline.metaLabels.ip";
      const translatedIp = this._transloco.translate(ipKey);
      out.push({
        key: "ip",
        label: translatedIp && translatedIp !== ipKey ? translatedIp : "IP",
        value: ev.ip,
        isMono: true
      });
    }
    return out;
  }
  metaEntries(meta) {
    if (!meta || typeof meta !== "object")
      return [];
    return Object.entries(meta).filter(([, v]) => v !== void 0 && v !== null && v !== "").slice(0, 8).map(([key, v]) => ({
      key,
      value: typeof v === "object" ? JSON.stringify(v) : String(v)
    }));
  }
  stepState(step) {
    const d = this.detail();
    if (!d)
      return "pending";
    switch (step) {
      case "overview":
        return "ok";
      case "timeline":
        return (d.interactions?.length || 0) > 0 ? "ok" : "pending";
      case "identity":
        return d.state === "COMPLETED" ? "ok" : d.prefill?.email || d.prefill?.phone ? "info" : "pending";
      case "verification":
        return d.linkedRegistration || d.linkedLogin ? "ok" : "pending";
      case "dispatches":
        return (d.dispatches?.length || 0) > 0 ? "ok" : "pending";
      case "technical":
      default:
        return "info";
    }
  }
  copyValue(text) {
    if (!text)
      return;
    this._clipboard.copy(text);
    this._snack.open(this._transloco.translate("smartLinks.actions.copied"), void 0, { duration: 1800 });
  }
  copyJson(value) {
    this.copyValue(JSON.stringify(value, null, 2));
  }
  openEditDialog() {
    const d = this.detail();
    if (!d)
      return;
    const ref = this._dialog.open(SmartLinkSessionEditDialogComponent, {
      width: "580px",
      maxWidth: "95vw",
      data: { session: d }
    });
    ref.afterClosed().subscribe((updated) => {
      if (updated) {
        this.detail.set(updated);
        if (isTerminalSessionState(updated.state)) {
          this._stopAutoRefresh();
        } else if (!this._userToggledAutoRefresh && isActiveAutoRefreshState(updated.state)) {
          this._startAutoRefresh();
        }
        this._snack.open(this._transloco.translate("smartLinks.dialogs.updatedToast"), void 0, { duration: 2200 });
        this._cdr.markForCheck();
      }
    });
  }
  openResendDialog() {
    const d = this.detail();
    if (!d || d.state === "COMPLETED")
      return;
    const ref = this._dialog.open(SmartLinkSessionResendDialogComponent, {
      width: "540px",
      maxWidth: "95vw",
      data: { session: d }
    });
    ref.afterClosed().subscribe((res) => {
      if (res) {
        this.reissuedPreview.set(res);
        this.loadDetail(true);
      }
    });
  }
  revoke() {
    const d = this.detail();
    if (!d || d.state === "COMPLETED")
      return;
    this._service.revokeSession(d._id).subscribe({
      next: (updated) => {
        this.detail.set(updated);
        this.reissuedPreview.set(null);
        this._stopAutoRefresh();
        this._snack.open(this._transloco.translate("smartLinks.dialogs.revokedToast"), void 0, { duration: 2200 });
        this._cdr.markForCheck();
      },
      error: (err) => {
        this._snack.open(err?.error?.message || "Unable to revoke session", void 0, { duration: 3e3 });
      }
    });
  }
  openDeleteDialog() {
    const d = this.detail();
    if (!d || d.state === "COMPLETED")
      return;
    const ref = this._dialog.open(SmartLinkSessionDeleteDialogComponent, {
      width: "460px",
      maxWidth: "95vw",
      data: { mode: "single", session: d }
    });
    ref.afterClosed().subscribe((res) => {
      if (res?.deleted) {
        this._snack.open(this._transloco.translate("smartLinks.dialogs.deletedToast"), void 0, { duration: 2200 });
        void this._router.navigate(["/smart-links/projects", this.projectId(), "sessions"]);
      }
    });
  }
  goBack() {
    void this._router.navigate(["/smart-links/projects", this.projectId(), "sessions"]);
  }
  static {
    this.\u0275fac = function SmartLinkSessionDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartLinkSessionDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartLinkSessionDetailComponent, selectors: [["smart-link-session-detail"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "max-w-6xl", "px-5", "py-5", "md:px-8", "md:py-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-hidden", "true", 1, "!mx-1.5", "!h-4", "!w-4", "!text-[16px]", "text-zinc-400"], ["routerLink", "/smart-links/projects", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], [1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white", 3, "routerLink"], ["aria-current", "page", 1, "font-mono", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["type", "button", 1, "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "shadow-xs", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click"], [1, "!h-[18px]", "!w-[18px]", "!text-[18px]"], [1, "min-w-0"], [1, "m-0", "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], [1, "mt-0.5", "mb-0", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-7", "md:px-8", "md:py-9"], [1, "mx-auto", "w-full", "max-w-6xl"], [1, "flex", "justify-center", "py-20"], [1, "rounded-2xl", "border", "border-rose-200/90", "bg-rose-50/90", "p-4", "text-sm", "text-rose-800", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "gap-1.5", "rounded-xl", "border", "px-3", "text-xs", "font-semibold", "transition-colors", "whitespace-nowrap", "tabular-nums", 3, "matTooltip", "ngClass"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click", "disabled", "matTooltip"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "px-3", "text-xs", "font-semibold", "shadow-xs", "transition-colors", 3, "click", "ngClass"], [1, "!h-4", "!w-4", "!text-[16px]", 3, "ngClass"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800"], ["type", "button", 1, "sl-btn-danger", "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-rose-600", "px-3.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-rose-700", "dark:bg-rose-500", "dark:hover:bg-rose-600"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "gap-1.5", "rounded-xl", "border", "px-3", "text-xs", "font-semibold", "transition-colors", "whitespace-nowrap", "tabular-nums", 3, "click", "matTooltip", "ngClass"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", 3, "ngClass"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], ["type", "button", 1, "sl-btn-danger", "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-rose-600", "px-3.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-rose-700", "dark:bg-rose-500", "dark:hover:bg-rose-600", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white"], ["diameter", "40", "mode", "indeterminate"], [1, "dev-view"], [1, "dev-view__header"], [1, "dev-view__title-block"], [1, "m-0", "text-lg", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-1", "mb-0", "font-mono", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", 3, "ngClass"], [1, "dev-view__card"], [1, "dev-view__card-header"], [1, "dev-view__card-title"], ["type", "button", "mat-icon-button", "", 1, "!text-zinc-500", "hover:!text-zinc-900", "dark:!text-zinc-400", "dark:hover:!text-white", 3, "click"], [1, "dev-json"], [1, "p-3", "md:p-4"], [3, "projectFlowFilter"], [1, "record-detail-meta", "mb-7"], [1, "min-w-0", "flex-1"], [1, "record-detail-code"], [1, "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2.5", "py-0.5", "font-mono", "text-xs", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "lg:grid", "lg:grid-cols-12", "lg:gap-8"], [1, "mb-8", "lg:sticky", "lg:top-24", "lg:col-span-3", "lg:mb-0", "lg:self-start"], [1, "mb-6", "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "mb-6", "overflow-hidden", "rounded-2xl", "border", "border-indigo-200/85", "bg-white", "shadow-xs", "dark:border-indigo-900/60", "dark:bg-zinc-900/90"], [1, "mb-6", "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-4", "text-center", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "mb-6", "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "text-center", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "mb-3", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-col", "gap-1"], ["type", "button", 1, "record-stepper-btn", 3, "record-stepper-btn--active"], [1, "space-y-6", "lg:col-span-9"], ["id", "step-overview", 1, "scroll-mt-28"], [1, "record-detail-panel"], [1, "record-detail-panel__header"], [1, "m-0", "text-base", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "mb-0", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[34px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "p-5", "md:p-6"], [1, "mb-5", "flex", "items-start", "gap-3", "rounded-2xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-3.5", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [1, "mb-5", "flex", "items-center", "gap-2", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "px-3", "py-2", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "grid", "gap-4", "sm:grid-cols-2", "lg:grid-cols-3"], [1, "text-xs", "font-medium", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-1", "font-mono", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-1", "text-sm", "font-medium", "text-zinc-900", "dark:text-white"], [1, "mt-1", "flex", "flex-wrap", "items-center", "gap-2", "text-sm", "font-medium", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-indigo-200/80", "bg-indigo-50", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-indigo-700", "dark:border-indigo-800/70", "dark:bg-indigo-950/50", "dark:text-indigo-200"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/80", "bg-zinc-100", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-zinc-700", "underline-offset-2", "hover:underline", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", 3, "routerLink"], [1, "mt-1", "text-sm", "font-medium", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "mt-1", "font-mono", "text-sm", "text-zinc-900", "dark:text-white"], [1, "mt-5", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-3.5", "dark:border-zinc-800", "dark:bg-zinc-950/60"], ["id", "step-timeline", 1, "scroll-mt-28"], [1, "rounded-full", "border", "border-zinc-200/80", "bg-zinc-100", "px-3", "py-1", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "m-0", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "relative", "m-0", "space-y-5", "border-l", "border-zinc-200", "pl-6", "dark:border-zinc-800"], ["id", "step-identity", 1, "scroll-mt-28"], [1, "flex", "flex-wrap", "gap-2"], [1, "sl-btn-secondary", "inline-flex", "min-h-[34px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "routerLink"], ["id", "step-verification", 1, "scroll-mt-28"], ["id", "step-dispatches", 1, "scroll-mt-28"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[34px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800"], [1, "overflow-x-auto"], ["id", "step-technical", 1, "scroll-mt-28"], [1, "grid", "gap-4", "sm:grid-cols-2"], [1, "mt-1", "font-mono", "text-xs", "text-zinc-800", "dark:text-zinc-200"], [1, "mt-1", "text-xs", "text-zinc-800", "dark:text-zinc-200"], [1, "mt-1", "tabular-nums", "text-xs", "text-zinc-800", "dark:text-zinc-200"], [1, "aspect-[3/4]", "w-full", "overflow-hidden", "bg-zinc-100", "dark:bg-zinc-800"], ["alt", "", 1, "h-full", "w-full", "object-cover", 3, "src"], [1, "m-0", "border-t", "border-zinc-100", "px-3", "py-2.5", "text-center", "text-xs", "font-medium", "text-zinc-600", "dark:border-zinc-800", "dark:text-zinc-400"], [1, "flex", "aspect-[3/4]", "w-full", "flex-col", "items-center", "justify-center", "bg-gradient-to-br", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-5", "text-center", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-2xl", "border", "border-indigo-100", "bg-white", "shadow-xs", "dark:border-indigo-900/50", "dark:bg-zinc-800"], [1, "text-indigo-600", "dark:text-indigo-400"], [1, "mt-3", "mb-0", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-indigo-800", "dark:text-indigo-200"], ["alt", "SmartLink QR", 1, "mx-auto", "h-40", "w-40", "rounded-xl", "bg-white", "p-1", 3, "src"], [1, "mt-2.5", "mb-0", "text-xs", "font-medium", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "space-y-2", "border-t", "border-zinc-100", "pt-3", "text-left", "dark:border-zinc-800"], [1, "block", "break-all", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50", "px-2.5", "py-1.5", "text-[11px]", "text-zinc-800", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-200"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[34px]", "w-full", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "mx-auto", "mb-3", "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "m-0", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-1", "mb-4", "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[38px]", "w-full", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], ["type", "button", 1, "record-stepper-btn", 3, "click"], [1, "icon-size-5", "shrink-0", 3, "ngClass"], [1, "text-sm", "font-medium", "text-zinc-800", "dark:text-zinc-200"], [1, "mt-0.5", "shrink-0", "!text-indigo-600", "dark:!text-indigo-400"], [1, "m-0", "text-sm", "font-semibold"], [1, "mt-0.5", "mb-0", "text-xs", "text-indigo-900/80", "dark:text-indigo-200/90"], [1, "min-w-0", "flex-1", "break-all", "text-xs", "text-zinc-800", "dark:text-zinc-200"], ["mat-icon-button", "", "type", "button", 1, "!text-zinc-500", "hover:!text-zinc-900", "dark:!text-zinc-400", "dark:hover:!text-white", 3, "click"], [1, "!h-4", "!w-4"], [1, "block", "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-1", "mb-0", "text-sm", "text-zinc-800", "dark:text-zinc-200"], [1, "relative"], [1, "absolute", "-left-[2.15rem]", "top-0.5", "flex", "h-7", "w-7", "items-center", "justify-center", "rounded-full", "shadow-xs", 3, "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[15px]"], [1, "rounded-2xl", "border", "border-zinc-200/80", "bg-zinc-50/70", "p-3.5", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "rounded-full", "bg-zinc-200/80", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "mt-1.5", "mb-0", "text-sm", "text-zinc-700", "dark:text-zinc-200"], [1, "mt-3", "flex", "flex-wrap", "gap-2"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-zinc-200/80", "bg-white", "px-2.5", "py-1", "text-xs", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "text-zinc-500", "dark:text-zinc-400"], [1, "font-medium", "text-zinc-800", "dark:text-zinc-100"], [1, "mt-1", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-1", "font-mono", "text-sm", "font-medium", "text-zinc-900", "dark:text-white"], [1, "mt-1", "font-mono", "text-sm", "font-semibold", "text-emerald-700", "dark:text-emerald-300"], [1, "mt-5", "rounded-2xl", "border", "border-emerald-200/90", "bg-emerald-50/60", "p-4", "dark:border-emerald-900/60", "dark:bg-emerald-950/25"], [1, "text-xs", "font-semibold", "text-emerald-800", "dark:text-emerald-200"], [1, "flex", "gap-2"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[32px]", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[32px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-white", "dark:!text-zinc-900"], [1, "mt-3", "block", "break-all", "rounded-xl", "border", "border-zinc-200/80", "bg-white/95", "p-3", "text-xs", "text-zinc-800", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-200"], [1, "dev-json", "mt-3", "rounded-xl"], [1, "mt-5", "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2"], [1, "mt-1", "text-sm", "font-semibold", "tabular-nums", "text-emerald-700", "dark:text-emerald-300"], [1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-zinc-50", "p-3", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "mb-2", "block", "text-xs", "font-semibold", "text-zinc-500", "dark:text-zinc-400"], ["alt", "Document Front", 1, "max-h-48", "w-full", "rounded-xl", "object-contain", 3, "src"], ["alt", "Document Back", 1, "max-h-48", "w-full", "rounded-xl", "object-contain", 3, "src"], [1, "w-full", "text-left", "text-sm"], [1, "border-b", "border-zinc-200/80", "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:border-zinc-800", "dark:text-zinc-400"], [1, "py-2", "pr-3"], [1, "divide-y", "divide-zinc-100", "dark:divide-zinc-800/80"], [1, "py-2.5", "pr-3", "text-xs", "font-semibold", "uppercase", "text-zinc-700", "dark:text-zinc-200"], [1, "py-2.5", "pr-3", "text-xs", "text-zinc-800", "dark:text-zinc-200"], [1, "py-2.5", "pr-3"], [1, "inline-flex", "items-center", "rounded-full", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "py-2.5", "pr-3", "tabular-nums", "text-xs", "text-zinc-500", "dark:text-zinc-400"]], template: function SmartLinkSessionDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartLinkSessionDetailComponent_ng_container_0_Template, 39, 15, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      JsonPipe,
      ClipboardModule,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatIconButton,
      MatDialogModule,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      MatTooltipModule,
      MatTooltip,
      TranslocoModule,
      TranslocoDirective,
      WebhookEventsComponent
    ], styles: ['\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback), .dark   [_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n.dark[_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #fb7185;\n}\n[_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .card-create-cta[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .record-stepper-btn[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n    min-height: 44px;\n  }\n  button[mat-icon-button][_ngcontent-%COMP%] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.icon-size-4[_ngcontent-%COMP%] {\n  font-size: 1rem !important;\n  width: 1rem !important;\n  height: 1rem !important;\n}\n.icon-size-5[_ngcontent-%COMP%] {\n  font-size: 1.25rem !important;\n  width: 1.25rem !important;\n  height: 1.25rem !important;\n}\n.record-detail-panel[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.record-detail-panel[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(24 24 27 / 0.9);\n}\n.record-detail-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  border-bottom-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(244 244 245 / var(--tw-border-opacity, 1));\n  padding-left: 1.25rem;\n  padding-right: 1.25rem;\n  padding-top: 1rem;\n  padding-bottom: 1rem;\n}\n@media (min-width: 960px) {\n  .record-detail-panel__header[_ngcontent-%COMP%] {\n    padding-left: 1.5rem;\n    padding-right: 1.5rem;\n    padding-top: 1rem;\n    padding-bottom: 1rem;\n  }\n}\n.record-detail-panel__header[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n}\n.record-detail-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.record-detail-meta[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(24 24 27 / 0.9);\n}\n.record-detail-code[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 0.5rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.8);\n  --tw-bg-opacity: 1;\n  background-color: rgb(244 244 245 / var(--tw-bg-opacity, 1));\n  padding-left: 0.625rem;\n  padding-right: 0.625rem;\n  padding-top: 0.25rem;\n  padding-bottom: 0.25rem;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.625rem;\n  font-weight: 600;\n  letter-spacing: 0.025em;\n  --tw-text-opacity: 1;\n  color: rgb(39 39 42 / var(--tw-text-opacity, 1));\n}\n.record-detail-code[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(63 63 70 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(39 39 42 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(228 228 231 / var(--tw-text-opacity, 1));\n}\n.record-stepper-btn[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 0.75rem;\n  border-width: 1px;\n  border-color: transparent;\n  padding-left: 0.75rem;\n  padding-right: 0.75rem;\n  padding-top: 0.625rem;\n  padding-bottom: 0.625rem;\n  text-align: left;\n  transition-property:\n    color,\n    background-color,\n    border-color,\n    text-decoration-color,\n    fill,\n    stroke;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.record-stepper-btn[_ngcontent-%COMP%]:hover {\n  border-color: rgb(228 228 231 / 0.8);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n}\n.record-stepper-btn[_ngcontent-%COMP%]:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(63 63 70 / var(--tw-border-opacity, 1));\n  background-color: rgb(39 39 42 / 0.6);\n}\n.record-stepper-btn--active[_ngcontent-%COMP%] {\n  --tw-border-opacity: 1;\n  border-color: rgb(212 212 216 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.record-stepper-btn--active[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(63 63 70 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(39 39 42 / var(--tw-bg-opacity, 1));\n}\n.dev-view[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.dev-view__header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.dev-view__header[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(24 24 27 / 0.9);\n}\n.dev-view__title-block[_ngcontent-%COMP%] {\n  min-width: 0px;\n  flex: 1 1 0%;\n}\n.dev-view__card[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.dev-view__card[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(24 24 27 / 0.9);\n}\n.dev-view__card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  border-bottom-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(244 244 245 / var(--tw-border-opacity, 1));\n  padding-left: 1.25rem;\n  padding-right: 1.25rem;\n  padding-top: 0.75rem;\n  padding-bottom: 0.75rem;\n}\n.dev-view__card-header[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n}\n.dev-view__card-title[_ngcontent-%COMP%] {\n  margin: 0px;\n  min-width: 0px;\n  flex: 1 1 0%;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.75rem;\n  font-weight: 600;\n  letter-spacing: -0.025em;\n  --tw-text-opacity: 1;\n  color: rgb(39 39 42 / var(--tw-text-opacity, 1));\n}\n.dev-view__card-title[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(244 244 245 / var(--tw-text-opacity, 1));\n}\n.dev-json[_ngcontent-%COMP%] {\n  margin: 0px;\n  max-height: 420px;\n  overflow: auto;\n  --tw-bg-opacity: 1;\n  background-color: rgb(9 9 11 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.625rem;\n  line-height: 1.625;\n  --tw-text-opacity: 1;\n  color: rgb(244 244 245 / var(--tw-text-opacity, 1));\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .dev-json[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .dev-json[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dev-json[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  background-color: rgb(0 0 0 / 0.7);\n}\n.dev-json[_ngcontent-%COMP%] {\n  color-scheme: dark;\n  white-space: pre;\n  word-break: normal;\n}\n/*# sourceMappingURL=smart-link-session-detail.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartLinkSessionDetailComponent, [{
    type: Component,
    args: [{ selector: "smart-link-session-detail", standalone: true, imports: [
      CommonModule,
      ClipboardModule,
      RouterModule,
      MatButtonModule,
      MatDialogModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatTooltipModule,
      TranslocoModule,
      WebhookEventsComponent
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
                    <a
                        [routerLink]="['/smart-links/projects', projectId()]"
                        class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                    >
                        {{ detail()?.projectInfo?.name || projectId() }}
                    </a>
                    <mat-icon class="!mx-1.5 !h-4 !w-4 !text-[16px] text-zinc-400" aria-hidden="true">chevron_right</mat-icon>
                    <a
                        [routerLink]="['/smart-links/projects', projectId(), 'sessions']"
                        class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                    >
                        {{ t('smartLinks.sessions.title') }}
                    </a>
                    <mat-icon class="!mx-1.5 !h-4 !w-4 !text-[16px] text-zinc-400" aria-hidden="true">chevron_right</mat-icon>
                    <span class="font-mono font-semibold text-zinc-900 dark:text-white" aria-current="page">
                        {{ detail()?.shortCode || sessionId() }}
                    </span>
                </nav>

                <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div class="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            (click)="goBack()"
                            class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 shadow-xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                            [attr.aria-label]="t('smartLinks.actions.back')"
                        >
                            <mat-icon class="!h-[18px] !w-[18px] !text-[18px]">arrow_back</mat-icon>
                        </button>
                        <div class="min-w-0">
                            <h1 class="m-0 text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">
                                {{ t('smartLinks.sessionDetail.title') }}
                            </h1>
                            <p class="mt-0.5 mb-0 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                                {{ t('smartLinks.sessionDetail.subtitle') }}
                            </p>
                        </div>
                    </div>

                    @if (detail(); as d) {
                        <div class="flex flex-wrap items-center gap-2">
                            @if (!isTerminalState()) {
                                <button
                                    type="button"
                                    class="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap tabular-nums"
                                    [attr.aria-pressed]="autoRefresh()"
                                    [matTooltip]="autoRefresh() ? t('smartLinks.sessionDetail.livePollingTooltipOn') : t('smartLinks.sessionDetail.livePollingTooltipOff')"
                                    [ngClass]="autoRefresh()
                                        ? 'border-emerald-300/90 bg-emerald-50/90 text-emerald-800 hover:bg-emerald-100/70 dark:border-emerald-700/70 dark:bg-emerald-950/50 dark:text-emerald-200'
                                        : 'border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800'"
                                    (click)="toggleAutoRefresh()"
                                >
                                    <span
                                        class="h-2 w-2 rounded-full"
                                        [ngClass]="autoRefresh() ? 'animate-pulse bg-emerald-500' : 'bg-zinc-400 dark:bg-zinc-500'"
                                        aria-hidden="true"
                                    ></span>
                                    <span>
                                        {{
                                            autoRefresh()
                                                ? t('smartLinks.sessionDetail.livePollingLabel', { seconds: refreshCountdown() })
                                                : t('smartLinks.sessionDetail.livePollingPaused')
                                        }}
                                    </span>
                                </button>
                            }
                            <button
                                type="button"
                                class="sl-btn-secondary inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                [disabled]="refreshing()"
                                [matTooltip]="t('smartLinks.sessionDetail.manualRefreshLabel')"
                                [attr.aria-label]="t('smartLinks.sessionDetail.manualRefreshLabel')"
                                (click)="manualRefresh()"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]" [class.animate-spin]="refreshing()">refresh</mat-icon>
                                <span>{{ t('smartLinks.sessionDetail.manualRefreshLabel') }}</span>
                            </button>
                            @if (d.state !== 'COMPLETED' && d.state !== 'REVOKED') {
                                <button
                                    type="button"
                                    class="sl-btn-primary inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                    (click)="openResendDialog()"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">send</mat-icon>
                                    <span>{{ t('smartLinks.actions.resendLink') }}</span>
                                </button>
                            }
                            <button
                                type="button"
                                class="sl-btn-secondary inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                (click)="openEditDialog()"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">edit</mat-icon>
                                <span>{{ t('smartLinks.actions.editLink') }}</span>
                            </button>
                            <button
                                type="button"
                                class="sl-btn-secondary inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold shadow-xs transition-colors"
                                [ngClass]="devView()
                                    ? 'border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white'
                                    : 'border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800'"
                                (click)="toggleDevView()"
                                [attr.aria-pressed]="devView()"
                            >
                                <mat-icon
                                    class="!h-4 !w-4 !text-[16px]"
                                    [ngClass]="devView() ? '!text-white dark:!text-zinc-900' : ''"
                                >
                                    {{ devView() ? 'visibility' : 'code' }}
                                </mat-icon>
                                <span>
                                    {{
                                        devView()
                                            ? t('smartEnrollProjects.recordDetail.devView.toggleOff')
                                            : t('smartEnrollProjects.recordDetail.devView.toggleOn')
                                    }}
                                </span>
                            </button>
                            @if (d.canRevoke) {
                                <button
                                    type="button"
                                    class="sl-btn-secondary inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                    (click)="revoke()"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]">block</mat-icon>
                                    <span>{{ t('smartLinks.actions.revoke') }}</span>
                                </button>
                            }
                            @if (d.state !== 'COMPLETED') {
                                <button
                                    type="button"
                                    class="sl-btn-danger inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600"
                                    (click)="openDeleteDialog()"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px] !text-white">delete_outline</mat-icon>
                                    <span>{{ t('smartLinks.actions.delete') }}</span>
                                </button>
                            }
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
                } @else if (errorMessage()) {
                    <div
                        class="rounded-2xl border border-rose-200/90 bg-rose-50/90 p-4 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                    >
                        {{ errorMessage() }}
                    </div>
                } @else {
                    @if (detail(); as d) {
                        @if (devView()) {
                            <!-- Developer Raw JSON + Webhook Events Inspector -->
                            <section class="dev-view">
                                <header class="dev-view__header">
                                    <div class="dev-view__title-block">
                                        <p class="m-0 text-lg font-semibold text-zinc-900 dark:text-white">{{ targetTitle() }}</p>
                                        <p class="mt-1 mb-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ d._id }} ({{ d.shortCode }})
                                        </p>
                                    </div>
                                    <span class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold" [ngClass]="stateClass(d.state)">
                                        {{ d.state }}
                                    </span>
                                </header>

                                @for (section of devSections(); track section.key) {
                                    <article class="dev-view__card">
                                        <header class="dev-view__card-header">
                                            <h2 class="dev-view__card-title">{{ t('smartLinks.sessionDetail.dev_' + section.key) }}</h2>
                                            <button
                                                type="button"
                                                mat-icon-button
                                                class="!text-zinc-500 hover:!text-zinc-900 dark:!text-zinc-400 dark:hover:!text-white"
                                                (click)="copyJson(section.value)"
                                                [attr.aria-label]="t('smartLinks.actions.copy')"
                                            >
                                                <mat-icon>content_copy</mat-icon>
                                            </button>
                                        </header>
                                        <pre class="dev-json">{{ section.value | json }}</pre>
                                    </article>
                                }

                                @if (d.smartLinkFlow) {
                                    <article class="dev-view__card">
                                        <header class="dev-view__card-header">
                                            <h2 class="dev-view__card-title">{{ t('smartEnrollProjects.recordDetail.devView.webhookEvents') }}</h2>
                                        </header>
                                        <div class="p-3 md:p-4">
                                            <webhook-events [projectFlowFilter]="d.smartLinkFlow"></webhook-events>
                                        </div>
                                    </article>
                                }
                            </section>
                        } @else {
                            <!-- Meta Summary Strip -->
                            <div class="record-detail-meta mb-7">
                                <div class="min-w-0 flex-1">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="record-detail-code">{{ d.shortCode }}</span>
                                        <p class="m-0 text-lg font-semibold text-zinc-900 dark:text-white">{{ targetTitle() }}</p>
                                    </div>
                                    <p class="mt-1 mb-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">{{ d._id }}</p>
                                </div>

                                <span class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold" [ngClass]="stateClass(d.state)">
                                    {{ d.state }}
                                </span>
                                <span
                                    class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
                                    [ngClass]="d.requireDocument
                                        ? 'border border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-200'
                                        : 'border border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-200'"
                                >
                                    {{ d.requireDocument ? t('smartLinks.detail.badgeDocAndFace') : t('smartLinks.detail.badgeFaceOnly') }}
                                </span>
                                @if (d.externalRefId) {
                                    <span
                                        class="rounded-full border border-zinc-200/90 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                    >
                                        {{ d.externalRefId }}
                                    </span>
                                }
                                <span class="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                    {{ formatDate(d.completedAt || d.updatedAt || d.createdAt) }}
                                </span>
                            </div>

                            <!-- 2-Column Dossier -->
                            <div class="lg:grid lg:grid-cols-12 lg:gap-8">
                                <!-- Sticky Left Sidebar: Media/QR + Section Nav -->
                                <aside class="mb-8 lg:sticky lg:top-24 lg:col-span-3 lg:mb-0 lg:self-start">
                                    @if (selfieUrl(); as imgSrc) {
                                        <div
                                            class="mb-6 overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                                        >
                                            <div class="aspect-[3/4] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                                                <img class="h-full w-full object-cover" [src]="imgSrc" alt="" />
                                            </div>
                                            <p
                                                class="m-0 border-t border-zinc-100 px-3 py-2.5 text-center text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
                                            >
                                                {{ t('smartEnrollProjects.recordDetail.livenessSelfie') }}
                                            </p>
                                        </div>
                                    } @else if (selfieSuppressed()) {
                                        <div
                                            class="mb-6 overflow-hidden rounded-2xl border border-indigo-200/85 bg-white shadow-xs dark:border-indigo-900/60 dark:bg-zinc-900/90"
                                        >
                                            <div
                                                class="flex aspect-[3/4] w-full flex-col items-center justify-center bg-gradient-to-br from-indigo-50/90 via-blue-50/75 to-white p-5 text-center dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
                                            >
                                                <div
                                                    class="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-100 bg-white shadow-xs dark:border-indigo-900/50 dark:bg-zinc-800"
                                                >
                                                    <mat-icon class="text-indigo-600 dark:text-indigo-400">verified_user</mat-icon>
                                                </div>
                                                <p class="mt-3 mb-0 text-xs font-semibold uppercase tracking-wider text-indigo-800 dark:text-indigo-200">
                                                    {{ t('smartEnrollProjects.recordDetail.retentionNoStorageTitle') }}
                                                </p>
                                            </div>
                                        </div>
                                    } @else if (qrDataUrl()) {
                                        <div
                                            class="mb-6 overflow-hidden rounded-2xl border border-zinc-200/85 bg-white p-4 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                                        >
                                            <img [src]="qrDataUrl()" alt="SmartLink QR" class="mx-auto h-40 w-40 rounded-xl bg-white p-1" />
                                            <p class="mt-2.5 mb-0 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartLinks.detail.qrCaption') }}
                                            </p>
                                            @if (reissuedPreview(); as reissued) {
                                                <div class="mt-3 space-y-2 border-t border-zinc-100 pt-3 text-left dark:border-zinc-800">
                                                    <code
                                                        class="block break-all rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1.5 text-[11px] text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                                                    >
                                                        {{ reissued.url }}
                                                    </code>
                                                    <button
                                                        type="button"
                                                        class="sl-btn-secondary inline-flex min-h-[34px] w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                                        (click)="copyValue(reissued.url)"
                                                    >
                                                        <mat-icon class="!h-4 !w-4 !text-[16px]">content_copy</mat-icon>
                                                        <span>{{ t('smartLinks.actions.copyUrl') }}</span>
                                                    </button>
                                                </div>
                                            }
                                        </div>
                                    } @else if (!d.shareUrl && d.requireSignedSession && d.canRevoke) {
                                        <div
                                            class="mb-6 overflow-hidden rounded-2xl border border-zinc-200/85 bg-white p-5 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                                        >
                                            <div
                                                class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                            >
                                                <mat-icon>lock</mat-icon>
                                            </div>
                                            <p class="m-0 text-sm font-semibold text-zinc-900 dark:text-white">
                                                {{ t('smartLinks.sessionDetail.signedUrlHiddenTitle') }}
                                            </p>
                                            <p class="mt-1 mb-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartLinks.sessionDetail.signedUrlHiddenBody') }}
                                            </p>
                                            <button
                                                type="button"
                                                class="sl-btn-primary inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                                (click)="openResendDialog()"
                                            >
                                                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">qr_code_2</mat-icon>
                                                <span>{{ t('smartLinks.sessionDetail.reissueFreshUrlQrBtn') }}</span>
                                            </button>
                                        </div>
                                    }

                                    <p class="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                        {{ t('smartLinks.sessionDetail.sectionsHeading') }}
                                    </p>
                                    <nav class="flex flex-col gap-1">
                                        @for (step of dossierSteps; track step) {
                                            @let st = stepState(step);
                                            <button
                                                type="button"
                                                class="record-stepper-btn"
                                                [class.record-stepper-btn--active]="activeStep() === step"
                                                (click)="scrollToStep(step)"
                                            >
                                                <mat-icon
                                                    class="icon-size-5 shrink-0"
                                                    [ngClass]="{
                                                        'text-emerald-600 dark:text-emerald-400': st === 'ok',
                                                        'text-blue-600 dark:text-blue-400': st === 'info',
                                                        'text-zinc-400 dark:text-zinc-500': st === 'pending'
                                                    }"
                                                >
                                                    {{ st === 'ok' ? 'check_circle' : st === 'info' ? 'info' : 'radio_button_unchecked' }}
                                                </mat-icon>
                                                <span class="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                                                    {{ t('smartLinks.sessionDetail.nav_' + step) }}
                                                </span>
                                            </button>
                                        }
                                    </nav>
                                </aside>

                                <!-- Right Dossier Sections -->
                                <div class="space-y-6 lg:col-span-9">
                                    <!-- 1. Overview & Configuration -->
                                    <section id="step-overview" class="scroll-mt-28">
                                        <div class="record-detail-panel">
                                            <div class="record-detail-panel__header">
                                                <div>
                                                    <h2 class="m-0 text-base font-semibold text-zinc-900 dark:text-white">
                                                        {{ t('smartLinks.sessionDetail.nav_overview') }}
                                                    </h2>
                                                    <p class="mt-0.5 mb-0 text-xs text-zinc-500 dark:text-zinc-400">
                                                        {{ t('smartLinks.sessionDetail.overviewSubtitle') }}
                                                    </p>
                                                </div>
                                                <button
                                                    type="button"
                                                    class="sl-btn-secondary inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                                    (click)="openEditDialog()"
                                                >
                                                    <mat-icon class="!h-4 !w-4 !text-[16px]">edit</mat-icon>
                                                    <span>{{ t('smartLinks.actions.editLink') }}</span>
                                                </button>
                                            </div>
                                            <div class="p-5 md:p-6">
                                                @if (d.state === 'IN_PROGRESS' && (d.pendingAppRegistration || d.pendingBusinessRegistration)) {
                                                    <div
                                                        class="mb-5 flex items-start gap-3 rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-3.5 text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100"
                                                    >
                                                        <mat-icon class="mt-0.5 shrink-0 !text-indigo-600 dark:!text-indigo-400">hourglass_top</mat-icon>
                                                        <div class="min-w-0">
                                                            <p class="m-0 text-sm font-semibold">{{ t('smartLinks.sessionDetail.awaitingAsyncTitle') }}</p>
                                                            <p class="mt-0.5 mb-0 text-xs text-indigo-900/80 dark:text-indigo-200/90">
                                                                {{ t('smartLinks.sessionDetail.awaitingAsyncBody') }}
                                                            </p>
                                                        </div>
                                                    </div>
                                                }
                                                @if (d.shareUrl) {
                                                    <div
                                                        class="mb-5 flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950"
                                                    >
                                                        <code class="min-w-0 flex-1 break-all text-xs text-zinc-800 dark:text-zinc-200">{{ d.shareUrl }}</code>
                                                        <button
                                                            mat-icon-button
                                                            type="button"
                                                            class="!text-zinc-500 hover:!text-zinc-900 dark:!text-zinc-400 dark:hover:!text-white"
                                                            (click)="copyValue(d.shareUrl)"
                                                            [attr.aria-label]="t('smartLinks.actions.copy')"
                                                        >
                                                            <mat-icon class="!h-4 !w-4">content_copy</mat-icon>
                                                        </button>
                                                    </div>
                                                }

                                                <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            {{ t('smartLinks.detail.colCode') }}
                                                        </dt>
                                                        <dd class="mt-1 font-mono text-sm font-semibold text-zinc-900 dark:text-white">{{ d.shortCode }}</dd>
                                                    </div>
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            {{ t('smartLinks.detail.colChannel') }}
                                                        </dt>
                                                        <dd class="mt-1 text-sm font-medium text-zinc-900 dark:text-white">{{ d.createdByChannel || 'api' }}</dd>
                                                    </div>
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            {{ t('smartLinks.sessions.colUses') }}
                                                        </dt>
                                                        <dd class="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium tabular-nums text-zinc-900 dark:text-white">
                                                            <span>{{ d.useCount || 0 }} / {{ d.maxUses === 0 ? '\u221E' : (d.maxUses ?? 1) }}</span>
                                                            @if (d.isMultiUseTemplate || (d.maxUses !== undefined && d.maxUses !== 1)) {
                                                                <span
                                                                    class="inline-flex items-center rounded-full border border-indigo-200/80 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-200"
                                                                >
                                                                    {{ t('smartLinks.sessions.multiUseBadge') }}
                                                                </span>
                                                            } @else if (d.parentSession) {
                                                                <a
                                                                    [routerLink]="['..', d.parentSession]"
                                                                    class="inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-700 underline-offset-2 hover:underline dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                                                >
                                                                    {{ t('smartLinks.sessions.childUseBadge') }}
                                                                </a>
                                                            }
                                                        </dd>
                                                    </div>
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            {{ t('smartLinks.sessionDetail.openCountLabel') }}
                                                        </dt>
                                                        <dd class="mt-1 text-sm font-medium tabular-nums text-zinc-900 dark:text-white">
                                                            {{ d.openCount || 0 }}
                                                        </dd>
                                                    </div>
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            {{ t('smartLinks.sessionDetail.expiresAtLabel') }}
                                                        </dt>
                                                        <dd class="mt-1 text-sm font-medium tabular-nums text-zinc-900 dark:text-white">
                                                            {{ formatDate(d.expiresAt) }}
                                                        </dd>
                                                    </div>
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            {{ t('smartLinks.detail.completionLabel') }}
                                                        </dt>
                                                        <dd class="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                                                            {{ t('smartLinks.completionModes.' + (d.completionMode || 'receipt')) }}
                                                        </dd>
                                                    </div>
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            {{ t('smartLinks.detail.prefillEmail') }}
                                                        </dt>
                                                        <dd class="mt-1 text-sm font-medium text-zinc-900 dark:text-white">{{ d.prefill?.email || '-' }}</dd>
                                                    </div>
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            {{ t('smartLinks.detail.prefillPhone') }}
                                                        </dt>
                                                        <dd class="mt-1 text-sm font-medium tabular-nums text-zinc-900 dark:text-white">
                                                            {{ d.prefill?.phone ? (d.prefill?.countryCode ? d.prefill.countryCode + ' ' : '') + d.prefill.phone : '-' }}
                                                        </dd>
                                                    </div>
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            {{ t('smartLinks.detail.externalRef') }}
                                                        </dt>
                                                        <dd class="mt-1 font-mono text-sm text-zinc-900 dark:text-white">{{ d.externalRefId || '-' }}</dd>
                                                    </div>
                                                </dl>

                                                @if (d.notes) {
                                                    <div
                                                        class="mt-5 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60"
                                                    >
                                                        <span class="block text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            {{ t('smartLinks.dialogs.notesLabel') }}
                                                        </span>
                                                        <p class="mt-1 mb-0 text-sm text-zinc-800 dark:text-zinc-200">{{ d.notes }}</p>
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    </section>

                                    <!-- 2. Interaction Timeline -->
                                    <section id="step-timeline" class="scroll-mt-28">
                                        <div class="record-detail-panel">
                                            <div class="record-detail-panel__header">
                                                <div>
                                                    <h2 class="m-0 text-base font-semibold text-zinc-900 dark:text-white">
                                                        {{ t('smartLinks.sessionDetail.nav_timeline') }}
                                                    </h2>
                                                    <p class="mt-0.5 mb-0 text-xs text-zinc-500 dark:text-zinc-400">
                                                        {{ t('smartLinks.sessionDetail.timelineSubtitle') }}
                                                    </p>
                                                </div>
                                                <span
                                                    class="rounded-full border border-zinc-200/80 bg-zinc-100 px-3 py-1 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                                >
                                                    {{ d.interactions?.length || 0 }} {{ t('smartLinks.sessionDetail.eventsCount') }}
                                                </span>
                                            </div>

                                            <div class="p-5 md:p-6">
                                                @if (!d.interactions?.length) {
                                                    <p class="m-0 text-sm text-zinc-500 dark:text-zinc-400">
                                                        {{ t('smartLinks.sessionDetail.noInteractions') }}
                                                    </p>
                                                } @else {
                                                    <ol class="relative m-0 space-y-5 border-l border-zinc-200 pl-6 dark:border-zinc-800">
                                                        @for (ev of d.interactions; track $index) {
                                                            <li class="relative">
                                                                <span
                                                                    class="absolute -left-[2.15rem] top-0.5 flex h-7 w-7 items-center justify-center rounded-full shadow-xs"
                                                                    [ngClass]="eventBadgeClass(ev.type)"
                                                                >
                                                                    <mat-icon class="!h-3.5 !w-3.5 !text-[15px]">{{ eventIcon(ev.type) }}</mat-icon>
                                                                </span>

                                                                <div
                                                                    class="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60"
                                                                >
                                                                    <div class="flex flex-wrap items-center justify-between gap-2">
                                                                        <div class="flex flex-wrap items-center gap-2">
                                                                            <span class="text-sm font-semibold text-zinc-900 dark:text-white">
                                                                                {{ eventTitle(ev.type) }}
                                                                            </span>
                                                                            @if (ev.actor) {
                                                                                <span
                                                                                    class="rounded-full bg-zinc-200/80 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                                                                >
                                                                                    {{ eventActor(ev.actor) }}
                                                                                </span>
                                                                            }
                                                                        </div>
                                                                        <time class="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                                                            {{ formatDate(ev.at, true) }}
                                                                        </time>
                                                                    </div>

                                                                    @let summaryText = eventSummary(ev);
                                                                    @if (summaryText) {
                                                                        <p class="mt-1.5 mb-0 text-sm text-zinc-700 dark:text-zinc-200">{{ summaryText }}</p>
                                                                    }

                                                                    @let details = eventDetails(ev);
                                                                    @if (details.length) {
                                                                        <div class="mt-3 flex flex-wrap gap-2">
                                                                            @for (item of details; track item.key) {
                                                                                <span
                                                                                    class="inline-flex items-center gap-1 rounded-lg border border-zinc-200/80 bg-white px-2.5 py-1 text-xs dark:border-zinc-800 dark:bg-zinc-900"
                                                                                >
                                                                                    <span class="text-zinc-500 dark:text-zinc-400">{{ item.label }}:</span>
                                                                                    <span
                                                                                        class="font-medium text-zinc-800 dark:text-zinc-100"
                                                                                        [class.font-mono]="item.isMono"
                                                                                    >
                                                                                        {{ item.value }}
                                                                                    </span>
                                                                                </span>
                                                                            }
                                                                        </div>
                                                                    }
                                                                </div>
                                                            </li>
                                                        }
                                                    </ol>
                                                }
                                            </div>
                                        </div>
                                    </section>

                                    <!-- 3. Verified Identity & Signed Proof Token -->
                                    <section id="step-identity" class="scroll-mt-28">
                                        <div class="record-detail-panel">
                                            <div class="record-detail-panel__header">
                                                <div>
                                                    <h2 class="m-0 text-base font-semibold text-zinc-900 dark:text-white">
                                                        {{ t('smartLinks.sessionDetail.nav_identity') }}
                                                    </h2>
                                                    <p class="mt-0.5 mb-0 text-xs text-zinc-500 dark:text-zinc-400">
                                                        {{ t('smartLinks.sessionDetail.identitySubtitle') }}
                                                    </p>
                                                </div>
                                                <div class="flex flex-wrap gap-2">
                                                    @if (d.linkedRegistration && d.linkedRegistration.project) {
                                                        <a
                                                            class="sl-btn-secondary inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                                            [routerLink]="['/smart-enroll/projects', d.linkedRegistration.project, 'records', d.linkedRegistration._id]"
                                                        >
                                                            <mat-icon class="!h-4 !w-4 !text-[16px]">open_in_new</mat-icon>
                                                            <span>{{ t('smartLinks.sessionDetail.openEnrollRecord') }}</span>
                                                        </a>
                                                    }
                                                    @if (d.linkedLogin && d.linkedLogin.project) {
                                                        <a
                                                            class="sl-btn-secondary inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                                            [routerLink]="['/smart-access/projects', d.linkedLogin.project, 'records', d.linkedLogin._id]"
                                                        >
                                                            <mat-icon class="!h-4 !w-4 !text-[16px]">open_in_new</mat-icon>
                                                            <span>{{ t('smartLinks.sessionDetail.openAccessLogin') }}</span>
                                                        </a>
                                                    }
                                                </div>
                                            </div>

                                            <div class="p-5 md:p-6">
                                                @let ident = d.identity || d.outcome?.identity;
                                                @if (d.state === 'COMPLETED' && ident) {
                                                    <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                                        <div>
                                                            <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                                {{ t('smartLinks.detail.fullNameLabel') }}
                                                            </dt>
                                                            <dd class="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">{{ ident.fullName || '-' }}</dd>
                                                        </div>
                                                        <div>
                                                            <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                                {{ t('smartLinks.identifiers.email.label') }}
                                                            </dt>
                                                            <dd class="mt-1 text-sm font-medium text-zinc-900 dark:text-white">{{ ident.email || '-' }}</dd>
                                                        </div>
                                                        <div>
                                                            <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                                {{ t('smartLinks.identifiers.phone.label') }}
                                                            </dt>
                                                            <dd class="mt-1 text-sm font-medium tabular-nums text-zinc-900 dark:text-white">
                                                                {{ ident.phone || '-' }}
                                                            </dd>
                                                        </div>
                                                        <div>
                                                            <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                                {{ t('smartLinks.sessionDetail.documentTypeLabel') }}
                                                            </dt>
                                                            <dd class="mt-1 text-sm font-medium text-zinc-900 dark:text-white">{{ ident.documentType || '-' }}</dd>
                                                        </div>
                                                        <div>
                                                            <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                                {{ t('smartLinks.sessionDetail.documentNumberLabel') }}
                                                            </dt>
                                                            <dd class="mt-1 font-mono text-sm font-medium text-zinc-900 dark:text-white">
                                                                {{ ident.documentNumber || '-' }}
                                                            </dd>
                                                        </div>
                                                        <div>
                                                            <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                                {{ t('smartLinks.sessionDetail.confirmationCodeLabel') }}
                                                            </dt>
                                                            <dd class="mt-1 font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                                                                {{ d.outcome?.confirmationCode || '-' }}
                                                            </dd>
                                                        </div>
                                                    </dl>

                                                    @if (d.token || d.outcome?.verificationToken) {
                                                        @let jwtToken = d.token || d.outcome?.verificationToken || '';
                                                        <div
                                                            class="mt-5 rounded-2xl border border-emerald-200/90 bg-emerald-50/60 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/25"
                                                        >
                                                            <div class="flex flex-wrap items-center justify-between gap-2">
                                                                <span class="text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                                                                    {{ t('smartLinks.sessionDetail.jwtProofTitle') }}
                                                                </span>
                                                                <div class="flex gap-2">
                                                                    <button
                                                                        type="button"
                                                                        class="sl-btn-secondary inline-flex min-h-[32px] items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                                                        (click)="showJwt.set(!showJwt())"
                                                                    >
                                                                        {{ showJwt() ? t('smartLinks.actions.hideToken') : t('smartLinks.actions.revealToken') }}
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        class="sl-btn-primary inline-flex min-h-[32px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                                                        (click)="copyValue(jwtToken)"
                                                                    >
                                                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-white dark:!text-zinc-900">
                                                                            content_copy
                                                                        </mat-icon>
                                                                        <span>{{ t('smartLinks.actions.copy') }}</span>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                            @if (showJwt()) {
                                                                <code
                                                                    class="mt-3 block break-all rounded-xl border border-zinc-200/80 bg-white/95 p-3 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                                                                >
                                                                    {{ jwtToken }}
                                                                </code>
                                                                @if (decodedJwtClaims(); as claims) {
                                                                    <pre class="dev-json mt-3 rounded-xl">{{ claims | json }}</pre>
                                                                }
                                                            }
                                                        </div>
                                                    }
                                                } @else {
                                                    <p class="m-0 text-sm text-zinc-500 dark:text-zinc-400">
                                                        {{ t('smartLinks.sessionDetail.pendingIdentity') }}
                                                    </p>
                                                }
                                            </div>
                                        </div>
                                    </section>

                                    <!-- 4. Linked Biometrics & Document Verification -->
                                    <section id="step-verification" class="scroll-mt-28">
                                        <div class="record-detail-panel">
                                            <div class="record-detail-panel__header">
                                                <h2 class="m-0 text-base font-semibold text-zinc-900 dark:text-white">
                                                    {{ t('smartLinks.sessionDetail.nav_verification') }}
                                                </h2>
                                            </div>
                                            <div class="p-5 md:p-6">
                                                @if (d.linkedRegistration; as reg) {
                                                    <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                                        <div>
                                                            <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                                SmartEnroll Status
                                                            </dt>
                                                            <dd class="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">{{ reg.status }}</dd>
                                                        </div>
                                                        @if (reg.biometricValidation; as bio) {
                                                            <div>
                                                                <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                                    {{ t('smartLinks.sessionDetail.livenessScoreLabel') }}
                                                                </dt>
                                                                <dd class="mt-1 text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                                                                    {{ bio.livenessScore ?? '-' }}%
                                                                </dd>
                                                            </div>
                                                        }
                                                        @if (reg.documentValidation; as doc) {
                                                            <div>
                                                                <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                                    {{ t('smartLinks.sessionDetail.documentStatusLabel') }}
                                                                </dt>
                                                                <dd class="mt-1 text-sm font-medium text-zinc-900 dark:text-white">{{ doc.status }}</dd>
                                                            </div>
                                                        }
                                                    </dl>

                                                    @if (reg.documentValidation?.frontUrl || reg.documentValidation?.backUrl) {
                                                        <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                            @if (reg.documentValidation?.frontUrl; as frontUrl) {
                                                                <div
                                                                    class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                                                                >
                                                                    <span class="mb-2 block text-xs font-semibold text-zinc-500 dark:text-zinc-400">Front</span>
                                                                    <img [src]="frontUrl" alt="Document Front" class="max-h-48 w-full rounded-xl object-contain" />
                                                                </div>
                                                            }
                                                            @if (reg.documentValidation?.backUrl; as backUrl) {
                                                                <div
                                                                    class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                                                                >
                                                                    <span class="mb-2 block text-xs font-semibold text-zinc-500 dark:text-zinc-400">Back</span>
                                                                    <img [src]="backUrl" alt="Document Back" class="max-h-48 w-full rounded-xl object-contain" />
                                                                </div>
                                                            }
                                                        </div>
                                                    }
                                                } @else {
                                                    @if (d.linkedLogin; as login) {
                                                        <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                                            <div>
                                                                <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                                    SmartAccess Status
                                                                </dt>
                                                                <dd class="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">{{ login.status }}</dd>
                                                            </div>
                                                            <div>
                                                                <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Mode</dt>
                                                                <dd class="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                                                                    {{ login.accessMode || login.type }}
                                                                </dd>
                                                            </div>
                                                            @if (login.biometricValidation; as bio) {
                                                                <div>
                                                                    <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                                        {{ t('smartLinks.sessionDetail.livenessScoreLabel') }}
                                                                    </dt>
                                                                    <dd class="mt-1 text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                                                                        {{ bio.livenessScore ?? '-' }}%
                                                                    </dd>
                                                                </div>
                                                            }
                                                        </dl>
                                                    } @else {
                                                        <p class="m-0 text-sm text-zinc-500 dark:text-zinc-400">
                                                            {{ t('smartLinks.sessionDetail.noVerificationYet') }}
                                                        </p>
                                                    }
                                                }
                                            </div>
                                        </div>
                                    </section>

                                    <!-- 5. Dispatches & Delivery -->
                                    <section id="step-dispatches" class="scroll-mt-28">
                                        <div class="record-detail-panel">
                                            <div class="record-detail-panel__header">
                                                <h2 class="m-0 text-base font-semibold text-zinc-900 dark:text-white">
                                                    {{ t('smartLinks.sessionDetail.nav_dispatches') }}
                                                </h2>
                                                @if (d.state !== 'COMPLETED' && d.state !== 'REVOKED') {
                                                    <button
                                                        type="button"
                                                        class="sl-btn-secondary inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                                        (click)="openResendDialog()"
                                                    >
                                                        <mat-icon class="!h-4 !w-4 !text-[16px]">send</mat-icon>
                                                        <span>{{ t('smartLinks.actions.resendLink') }}</span>
                                                    </button>
                                                }
                                            </div>
                                            <div class="p-5 md:p-6">
                                                @if (!d.dispatches?.length) {
                                                    <p class="m-0 text-sm text-zinc-500 dark:text-zinc-400">
                                                        {{ t('smartLinks.sessionDetail.noDispatches') }}
                                                    </p>
                                                } @else {
                                                    <div class="overflow-x-auto">
                                                        <table class="w-full text-left text-sm">
                                                            <thead>
                                                                <tr
                                                                    class="border-b border-zinc-200/80 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
                                                                >
                                                                    <th class="py-2 pr-3">{{ t('smartLinks.dispatch.channel') }}</th>
                                                                    <th class="py-2 pr-3">{{ t('smartLinks.dispatch.recipient') }}</th>
                                                                    <th class="py-2 pr-3">{{ t('smartLinks.detail.colState') }}</th>
                                                                    <th class="py-2 pr-3">{{ t('smartLinks.sessions.colCreated') }}</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                                                                @for (disp of d.dispatches; track disp._id) {
                                                                    <tr>
                                                                        <td class="py-2.5 pr-3 text-xs font-semibold uppercase text-zinc-700 dark:text-zinc-200">
                                                                            {{ disp.channel }}
                                                                        </td>
                                                                        <td class="py-2.5 pr-3 text-xs text-zinc-800 dark:text-zinc-200">
                                                                            {{ disp.recipient }}
                                                                        </td>
                                                                        <td class="py-2.5 pr-3">
                                                                            <span
                                                                                class="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                                                                                [ngClass]="disp.status === 'sent'
                                                                                    ? 'border border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                                                    : 'border border-rose-200/80 bg-rose-50 text-rose-700 dark:border-rose-800/70 dark:bg-rose-950/50 dark:text-rose-300'"
                                                                            >
                                                                                {{ disp.status }}
                                                                            </span>
                                                                        </td>
                                                                        <td class="py-2.5 pr-3 tabular-nums text-xs text-zinc-500 dark:text-zinc-400">
                                                                            {{ formatDate(disp.sentAt || disp.createdAt) }}
                                                                        </td>
                                                                    </tr>
                                                                }
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    </section>

                                    <!-- 6. Technical Metadata -->
                                    <section id="step-technical" class="scroll-mt-28">
                                        <div class="record-detail-panel">
                                            <div class="record-detail-panel__header">
                                                <h2 class="m-0 text-base font-semibold text-zinc-900 dark:text-white">
                                                    {{ t('smartLinks.sessionDetail.nav_technical') }}
                                                </h2>
                                            </div>
                                            <div class="p-5 md:p-6">
                                                <dl class="grid gap-4 sm:grid-cols-2">
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            Session ID
                                                        </dt>
                                                        <dd class="mt-1 font-mono text-xs text-zinc-800 dark:text-zinc-200">{{ d._id }}</dd>
                                                    </div>
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            Routed Target Project
                                                        </dt>
                                                        <dd class="mt-1 text-xs text-zinc-800 dark:text-zinc-200">
                                                            {{ d.routedProjectInfo?.name || d.routedProject || '-' }}
                                                        </dd>
                                                    </div>
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            SmartLink Flow
                                                        </dt>
                                                        <dd class="mt-1 font-mono text-xs text-zinc-800 dark:text-zinc-200">{{ d.smartLinkFlow || '-' }}</dd>
                                                    </div>
                                                    <div>
                                                        <dt class="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                            Session Code Consumed
                                                        </dt>
                                                        <dd class="mt-1 tabular-nums text-xs text-zinc-800 dark:text-zinc-200">
                                                            {{ formatDate(d.sessionCodeConsumedAt, true) }}
                                                        </dd>
                                                    </div>
                                                </dl>
                                            </div>
                                        </div>
                                    </section>
                                </div>
                            </div>
                        }
                    }
                }
            </div>
        </main>
    </div>
</ng-container>
`, styles: ['/* src/app/modules/smart-links/session-detail/smart-link-session-detail.component.scss */\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .overflow-auto, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n:host-context(.dark) .mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #fb7185;\n}\n:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .card-create-cta, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .record-stepper-btn, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n    min-height: 44px;\n  }\n  button[mat-icon-button] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n:host {\n  display: block;\n}\n.icon-size-4 {\n  font-size: 1rem !important;\n  width: 1rem !important;\n  height: 1rem !important;\n}\n.icon-size-5 {\n  font-size: 1.25rem !important;\n  width: 1.25rem !important;\n  height: 1.25rem !important;\n}\n.record-detail-panel {\n  overflow: hidden;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.record-detail-panel:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(24 24 27 / 0.9);\n}\n.record-detail-panel__header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  border-bottom-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(244 244 245 / var(--tw-border-opacity, 1));\n  padding-left: 1.25rem;\n  padding-right: 1.25rem;\n  padding-top: 1rem;\n  padding-bottom: 1rem;\n}\n@media (min-width: 960px) {\n  .record-detail-panel__header {\n    padding-left: 1.5rem;\n    padding-right: 1.5rem;\n    padding-top: 1rem;\n    padding-bottom: 1rem;\n  }\n}\n.record-detail-panel__header:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n}\n.record-detail-meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.record-detail-meta:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(24 24 27 / 0.9);\n}\n.record-detail-code {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 0.5rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.8);\n  --tw-bg-opacity: 1;\n  background-color: rgb(244 244 245 / var(--tw-bg-opacity, 1));\n  padding-left: 0.625rem;\n  padding-right: 0.625rem;\n  padding-top: 0.25rem;\n  padding-bottom: 0.25rem;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.625rem;\n  font-weight: 600;\n  letter-spacing: 0.025em;\n  --tw-text-opacity: 1;\n  color: rgb(39 39 42 / var(--tw-text-opacity, 1));\n}\n.record-detail-code:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(63 63 70 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(39 39 42 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(228 228 231 / var(--tw-text-opacity, 1));\n}\n.record-stepper-btn {\n  display: flex;\n  width: 100%;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 0.75rem;\n  border-width: 1px;\n  border-color: transparent;\n  padding-left: 0.75rem;\n  padding-right: 0.75rem;\n  padding-top: 0.625rem;\n  padding-bottom: 0.625rem;\n  text-align: left;\n  transition-property:\n    color,\n    background-color,\n    border-color,\n    text-decoration-color,\n    fill,\n    stroke;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.record-stepper-btn:hover {\n  border-color: rgb(228 228 231 / 0.8);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n}\n.record-stepper-btn:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(63 63 70 / var(--tw-border-opacity, 1));\n  background-color: rgb(39 39 42 / 0.6);\n}\n.record-stepper-btn--active {\n  --tw-border-opacity: 1;\n  border-color: rgb(212 212 216 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.record-stepper-btn--active:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(63 63 70 / var(--tw-border-opacity, 1));\n  --tw-bg-opacity: 1;\n  background-color: rgb(39 39 42 / var(--tw-bg-opacity, 1));\n}\n.dev-view {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.dev-view__header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.dev-view__header:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(24 24 27 / 0.9);\n}\n.dev-view__title-block {\n  min-width: 0px;\n  flex: 1 1 0%;\n}\n.dev-view__card {\n  overflow: hidden;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(228 228 231 / 0.85);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.dev-view__card:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n  background-color: rgb(24 24 27 / 0.9);\n}\n.dev-view__card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  border-bottom-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(244 244 245 / var(--tw-border-opacity, 1));\n  padding-left: 1.25rem;\n  padding-right: 1.25rem;\n  padding-top: 0.75rem;\n  padding-bottom: 0.75rem;\n}\n.dev-view__card-header:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));\n}\n.dev-view__card-title {\n  margin: 0px;\n  min-width: 0px;\n  flex: 1 1 0%;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.75rem;\n  font-weight: 600;\n  letter-spacing: -0.025em;\n  --tw-text-opacity: 1;\n  color: rgb(39 39 42 / var(--tw-text-opacity, 1));\n}\n.dev-view__card-title:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(244 244 245 / var(--tw-text-opacity, 1));\n}\n.dev-json {\n  margin: 0px;\n  max-height: 420px;\n  overflow: auto;\n  --tw-bg-opacity: 1;\n  background-color: rgb(9 9 11 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.625rem;\n  line-height: 1.625;\n  --tw-text-opacity: 1;\n  color: rgb(244 244 245 / var(--tw-text-opacity, 1));\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .dev-json, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n.dev-json:where(.dark, .dark *) {\n  background-color: rgb(0 0 0 / 0.7);\n}\n.dev-json {\n  color-scheme: dark;\n  white-space: pre;\n  word-break: normal;\n}\n/*# sourceMappingURL=smart-link-session-detail.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartLinkSessionDetailComponent, { className: "SmartLinkSessionDetailComponent", filePath: "src/app/modules/smart-links/session-detail/smart-link-session-detail.component.ts", lineNumber: 71 });
})();
export {
  SmartLinkSessionDetailComponent
};
//# sourceMappingURL=chunk-RJGCCUTI.js.map
