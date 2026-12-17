import {
  WebhookEventsComponent
} from "./chunk-HJUIPJ33.js";
import {
  BatchExecutorControlComponent
} from "./chunk-OAMIE7ED.js";
import {
  WebhooksService
} from "./chunk-K2ZLL57E.js";
import {
  SmartReportAgentKitComponent
} from "./chunk-SVSZLU2G.js";
import {
  SmartBatchInputModeService,
  inferBatchCategory
} from "./chunk-PVKCQVKZ.js";
import "./chunk-JETI2LRZ.js";
import "./chunk-B7ZHSHY5.js";
import {
  getCountryFlag
} from "./chunk-PX27GE2O.js";
import {
  DEFAULT_PER_PAGE,
  SmartBatchService
} from "./chunk-HGMRFP5S.js";
import {
  extractRequiredFieldsFromConfig
} from "./chunk-7E6UL4CI.js";
import "./chunk-G5UUZJ6Q.js";
import "./chunk-E4XWFVN5.js";
import {
  MatProgressBar,
  MatProgressBarModule
} from "./chunk-IP76AHJR.js";
import {
  HasStaffPermissionDirective
} from "./chunk-YNPVAWOY.js";
import "./chunk-PMNUIYE2.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-PZPRJNYO.js";
import "./chunk-PM3ZUNX6.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-3HYL6F6E.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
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
  StaffPermissionService
} from "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import "./chunk-HJZ4SAGZ.js";
import {
  TranslocoModule,
  TranslocoPipe,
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
  CommonModule,
  Component,
  NgClass,
  NgForOf,
  NgIf,
  ViewEncapsulation,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵresetView,
  ɵɵrestoreView,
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

// src/app/modules/smart-batch/dashboard/batch-dashboard.component.ts
var _c0 = (a0) => ["/smart-monitor/webhooks", a0];
var _c1 = () => ["/smart-monitor/webhooks"];
var _c2 = (a0) => ({ count: a0 });
var _c3 = (a0, a1, a2) => ({ start: a0, end: a1, total: a2 });
var _c4 = (a0, a1) => ({ page: a0, pages: a1 });
function BatchDashboardComponent_span_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.getCountryFlag(ctx_r0.configuration().country));
  }
}
function BatchDashboardComponent_Conditional_31_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function BatchDashboardComponent_Conditional_31_Conditional_7_Template_button_click_0_listener() {
      const tplId_r4 = \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyId(tplId_r4));
    });
    \u0275\u0275elementStart(2, "mat-icon", 35);
    \u0275\u0275text(3, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 2, "staffRbac.common.copy") + " Template ID");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Template: ", ctx, "");
  }
}
function BatchDashboardComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "button", 34);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275listener("click", function BatchDashboardComponent_Conditional_31_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyId(ctx_r0.configId()));
    });
    \u0275\u0275elementStart(3, "mat-icon", 35);
    \u0275\u0275text(4, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, BatchDashboardComponent_Conditional_31_Conditional_7_Template, 6, 4, "button", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(2, 3, "staffRbac.common.copy") + " Config ID");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Config: ", ctx_r0.configId(), "");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_3_0 = ctx_r0.agentKitContext().templateId) ? 7 : -1, tmp_3_0);
  }
}
function BatchDashboardComponent_button_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function BatchDashboardComponent_button_38_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.createBatch());
    });
    \u0275\u0275elementStart(1, "mat-icon", 38);
    \u0275\u0275text(2, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "batchDashboard.createBatch"), " ");
  }
}
function BatchDashboardComponent_div_41_mat_icon_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 47);
    \u0275\u0275text(1, "chevron_right");
    \u0275\u0275elementEnd();
  }
}
function BatchDashboardComponent_div_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 40);
    \u0275\u0275listener("click", function BatchDashboardComponent_div_41_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleStepsPanel());
    });
    \u0275\u0275elementStart(2, "div", 41)(3, "div", 42)(4, "mat-icon", 43);
    \u0275\u0275text(5, "layers");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 44)(7, "span", 45);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 46);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "mat-icon", 47);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 48)(15, "div", 41)(16, "div", 49)(17, "mat-icon", 50);
    \u0275\u0275text(18, "bolt");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 44)(20, "span", 45);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 51)(24, "batch-executor-control", 52);
    \u0275\u0275listener("executorChange", function BatchDashboardComponent_div_41_Template_batch_executor_control_executorChange_24_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setConfigExecutor($event));
    });
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(25, "div", 48)(26, "div", 41)(27, "div", 53)(28, "mat-icon", 54);
    \u0275\u0275text(29, "account_tree");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 13)(31, "span", 45);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 55);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(36, "div", 48)(37, "div", 41)(38, "div", 53)(39, "mat-icon", 54);
    \u0275\u0275text(40, "swap_horiz");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 13)(42, "span", 45);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "span", 56);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(47, "div", 57);
    \u0275\u0275listener("click", function BatchDashboardComponent_div_41_Template_div_click_47_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleCostPanel());
    });
    \u0275\u0275elementStart(48, "div", 41)(49, "div", 58)(50, "mat-icon", 59);
    \u0275\u0275text(51, "attach_money");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 44)(53, "span", 45);
    \u0275\u0275text(54);
    \u0275\u0275pipe(55, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "span", 60);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "mat-icon", 47);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(60, "div", 61);
    \u0275\u0275listener("click", function BatchDashboardComponent_div_41_Template_div_click_60_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openLinkedWebhook());
    })("keydown.enter", function BatchDashboardComponent_div_41_Template_div_keydown_enter_60_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openLinkedWebhook());
    });
    \u0275\u0275elementStart(61, "div", 41)(62, "div", 49)(63, "mat-icon", 50);
    \u0275\u0275text(64, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 44)(66, "span", 45);
    \u0275\u0275text(67);
    \u0275\u0275pipe(68, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "span", 62);
    \u0275\u0275pipe(70, "transloco");
    \u0275\u0275text(71);
    \u0275\u0275pipe(72, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(73, BatchDashboardComponent_div_41_mat_icon_73_Template, 2, 0, "mat-icon", 63);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_12_0;
    let tmp_14_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("ring-2", ctx_r0.showStepsPanel())("ring-indigo-500", ctx_r0.showStepsPanel());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 32, "batchDashboard.steps"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.stepsCount());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.showStepsPanel() ? "expand_less" : "expand_more");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 34, "batchDashboard.executor"));
    \u0275\u0275advance(3);
    \u0275\u0275property("executor", ctx_r0.configuration().executor)("saving", ctx_r0.savingExecutor())("showBadge", false)("compact", true);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(33, 36, "batchDashboard.strategy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (tmp_12_0 = ctx_r0.configuration()) == null ? null : tmp_12_0.mergeStrategy == null ? null : tmp_12_0.mergeStrategy.replace("-", " "), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(44, 38, "batchDashboard.format"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", (tmp_14_0 = ctx_r0.configuration()) == null ? null : tmp_14_0.inputFormat, " \u2192 ", (tmp_14_0 = ctx_r0.configuration()) == null ? null : tmp_14_0.outputFormat, " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("ring-2", ctx_r0.showCostPanel())("ring-emerald-500", ctx_r0.showCostPanel());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(55, 40, "batchDashboard.costPerRow"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" $", ctx_r0.estimatedCostPerRow().toFixed(2), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.showCostPanel() ? "expand_less" : "expand_more");
    \u0275\u0275advance();
    \u0275\u0275classProp("cursor-pointer", ctx_r0.canOpenWebhook());
    \u0275\u0275attribute("role", ctx_r0.canOpenWebhook() ? "link" : null)("tabindex", ctx_r0.canOpenWebhook() ? 0 : null);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(68, 42, "batchDashboard.webhook"));
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r0.webhookLabel() || \u0275\u0275pipeBind1(70, 44, "batchDashboard.webhookNone"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.webhookLabel() || \u0275\u0275pipeBind1(72, 46, "batchDashboard.webhookNone"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.canOpenWebhook());
  }
}
function BatchDashboardComponent_div_42_div_11_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const step_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", step_r8.url, " ");
  }
}
function BatchDashboardComponent_div_42_div_11_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 79);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "batchDashboard.disabled"));
  }
}
function BatchDashboardComponent_div_42_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71)(1, "div", 72);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 44)(4, "p", 73);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, BatchDashboardComponent_div_42_div_11_p_6_Template, 2, 1, "p", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 75)(8, "span", 76);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, BatchDashboardComponent_div_42_div_11_span_10_Template, 3, 3, "span", 77);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const step_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", step_r8.sequence, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(step_r8.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", step_r8.url);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("$", step_r8.price.toFixed(2), "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !step_r8.enabled);
  }
}
function BatchDashboardComponent_div_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 64)(1, "div", 65)(2, "h3", 66)(3, "mat-icon", 67);
    \u0275\u0275text(4, "layers");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 68);
    \u0275\u0275listener("click", function BatchDashboardComponent_div_42_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleStepsPanel());
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 69);
    \u0275\u0275template(11, BatchDashboardComponent_div_42_div_11_Template, 11, 5, "div", 70);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, "batchDashboard.processingSteps"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r0.stepsDetails());
  }
}
function BatchDashboardComponent_div_43_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87)(1, "div", 41)(2, "span", 88);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 89);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 73);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r10 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", step_r10.sequence, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r10.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("$", step_r10.price.toFixed(2), "");
  }
}
function BatchDashboardComponent_div_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 80)(1, "div", 65)(2, "h3", 66)(3, "mat-icon", 81);
    \u0275\u0275text(4, "attach_money");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 68);
    \u0275\u0275listener("click", function BatchDashboardComponent_div_43_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleCostPanel());
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 82);
    \u0275\u0275template(11, BatchDashboardComponent_div_43_div_11_Template, 8, 3, "div", 83);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 84)(13, "span", 85);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 86);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "batchDashboard.costBreakdown"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r0.stepsDetails());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 6, "batchDashboard.totalPerRow"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("$", ctx_r0.estimatedCostPerRow().toFixed(2), "");
  }
}
function BatchDashboardComponent_smart_report_agent_kit_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "smart-report-agent-kit", 90);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("context", ctx_r0.agentKitContext());
  }
}
function BatchDashboardComponent_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "mat-icon", 91);
    \u0275\u0275text(2, "lock_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(5, 2, "staffRbac.resources.smartReportsResults"), " \u2014 ", \u0275\u0275pipeBind1(6, 4, "staffRbac.insufficientPermissionsToast"), "");
  }
}
function BatchDashboardComponent_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92)(1, "div", 93)(2, "div", 94)(3, "div", 41)(4, "div", 95)(5, "mat-icon", 96);
    \u0275\u0275text(6, "inbox");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 97)(8, "span", 98);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 99)(12, "p", 100);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 101);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 102)(18, "div", 94)(19, "div", 41)(20, "div", 103)(21, "mat-icon", 59);
    \u0275\u0275text(22, "check_circle");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 104)(24, "span", 105);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 99)(28, "p", 100);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "p", 101);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(33, "div", 106);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 107)(35, "div", 94)(36, "div", 41)(37, "div", 108)(38, "mat-icon", 50);
    \u0275\u0275text(39, "schedule");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 109)(41, "span", 110);
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(44, "div", 99)(45, "p", 111);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "p", 112);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(50, "div", 113);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "div", 114)(52, "div", 94)(53, "div", 41)(54, "div", 115)(55, "mat-icon", 116);
    \u0275\u0275text(56, "error_outline");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(57, "div", 117)(58, "span", 118);
    \u0275\u0275text(59);
    \u0275\u0275pipe(60, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(61, "div", 99)(62, "p", 100);
    \u0275\u0275text(63);
    \u0275\u0275pipe(64, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "p", 101);
    \u0275\u0275text(66);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(67, "div", 119);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 12, "batchDashboard.total"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 14, "batchDashboard.totalBatches"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.stats().totalBatches, " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 16, "batchDashboard.success"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(30, 18, "batchDashboard.completedRows"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.stats().completedRows, " ");
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(43, 20, "batchDashboard.queue"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(47, 22, "batchDashboard.pendingRows"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.stats().pendingRows, " ");
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(60, 24, "batchDashboard.error"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(64, 26, "batchDashboard.failedRows"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.stats().failedRows, " ");
  }
}
function BatchDashboardComponent_section_47_webhook_events_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "webhook-events", 126);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("webhookId", ctx_r0.webhookId());
  }
}
function BatchDashboardComponent_section_47_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 127);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "batchDashboard.webhookEventsEmpty"), " ");
  }
}
function BatchDashboardComponent_section_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 120)(1, "div", 121)(2, "div", 13)(3, "h3", 122);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 15);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "a", 123);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, BatchDashboardComponent_section_47_webhook_events_12_Template, 1, 1, "webhook-events", 124)(13, BatchDashboardComponent_section_47_p_13_Template, 3, 3, "p", 125);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 6, "batchDashboard.webhookEvents"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 8, "batchDashboard.webhookEventsHint"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", ctx_r0.webhookId() ? \u0275\u0275pureFunction1(12, _c0, ctx_r0.webhookId()) : \u0275\u0275pureFunction0(14, _c1));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 10, "batchDashboard.openSmartMonitorWebhooks"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.webhookId());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.webhookId());
  }
}
function BatchDashboardComponent_div_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 128);
    \u0275\u0275element(1, "mat-spinner", 129);
    \u0275\u0275elementStart(2, "p", 130);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "batchDashboard.loadingBatches"), " ");
  }
}
function BatchDashboardComponent_div_49_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 137);
    \u0275\u0275listener("click", function BatchDashboardComponent_div_49_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.createBatch());
    });
    \u0275\u0275elementStart(1, "mat-icon", 138);
    \u0275\u0275text(2, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "batchDashboard.createFirstBatch"), " ");
  }
}
function BatchDashboardComponent_div_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 131)(1, "div", 132)(2, "mat-icon", 133);
    \u0275\u0275text(3, "inbox");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3", 134);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 135);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, BatchDashboardComponent_div_49_button_10_Template, 5, 3, "button", 136);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 3, "batchDashboard.noBatchesYet"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 5, "batchDashboard.createFirstBatchDescription"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("hasStaffPermission", "smartReportsBatch.execute");
  }
}
function BatchDashboardComponent_div_50_tr_28_span_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 166);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const batch_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", \u0275\u0275pipeBind2(2, 1, "batchDashboard.failedCount", \u0275\u0275pureFunction1(4, _c2, batch_r13.failedRows)), ")");
  }
}
function BatchDashboardComponent_div_50_tr_28_span_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 167);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const batch_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", \u0275\u0275pipeBind2(2, 1, "batchDashboard.partialCount", \u0275\u0275pureFunction1(4, _c2, batch_r13.partialRows || 0)), ")");
  }
}
function BatchDashboardComponent_div_50_tr_28_button_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 164);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function BatchDashboardComponent_div_50_tr_28_button_26_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const batch_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.addInputs(batch_r13._id);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "mat-icon", 165);
    \u0275\u0275text(3, "playlist_add");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 1, "batchDashboard.addInputs"));
  }
}
function BatchDashboardComponent_div_50_tr_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 148);
    \u0275\u0275listener("click", function BatchDashboardComponent_div_50_tr_28_Template_tr_click_0_listener() {
      const batch_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.viewBatch(batch_r13._id));
    });
    \u0275\u0275elementStart(1, "td", 149)(2, "span", 150);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td", 149)(5, "span", 151);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 152)(9, "div", 41);
    \u0275\u0275element(10, "mat-progress-bar", 153);
    \u0275\u0275elementStart(11, "span", 154);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "td", 149)(14, "div", 155)(15, "span", 156);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 157);
    \u0275\u0275text(18, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 158);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, BatchDashboardComponent_div_50_tr_28_span_21_Template, 3, 6, "span", 159)(22, BatchDashboardComponent_div_50_tr_28_span_22_Template, 3, 6, "span", 160);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "td", 161);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "td", 162);
    \u0275\u0275template(26, BatchDashboardComponent_div_50_tr_28_button_26_Template, 4, 3, "button", 163);
    \u0275\u0275elementStart(27, "button", 164);
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275listener("click", function BatchDashboardComponent_div_50_tr_28_Template_button_click_27_listener($event) {
      const batch_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.viewBatch(batch_r13._id);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(29, "mat-icon", 165);
    \u0275\u0275text(30, "visibility");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const batch_r13 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(batch_r13.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.getStatusColor(batch_r13.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 12, "batchProcessing." + batch_r13.status), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r0.getBatchProgress(batch_r13));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.getBatchProgress(batch_r13).toFixed(0), "% ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(batch_r13.completedRows);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(batch_r13.totalRows);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", batch_r13.failedRows > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (batch_r13.partialRows || 0) > 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatDate(batch_r13.createdAt), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.canAddInputs(batch_r13));
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(28, 14, "batchDashboard.viewDetails"));
  }
}
function BatchDashboardComponent_div_50_div_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 168)(1, "p", 127);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 169)(5, "button", 170);
    \u0275\u0275listener("click", function BatchDashboardComponent_div_50_div_29_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.previousPage());
    });
    \u0275\u0275elementStart(6, "mat-icon", 165);
    \u0275\u0275text(7, "chevron_left");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 127);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 170);
    \u0275\u0275listener("click", function BatchDashboardComponent_div_50_div_29_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.nextPage());
    });
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementStart(16, "mat-icon", 165);
    \u0275\u0275text(17, "chevron_right");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 6, "batchDashboard.paginationRange", \u0275\u0275pureFunction3(16, _c3, ctx_r0.rangeStart(), ctx_r0.rangeEnd(), ctx_r0.totalBatches())), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r0.canGoPrevious());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 9, "batchDashboard.previousPage"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(12, 11, "batchDashboard.pageOf", \u0275\u0275pureFunction2(20, _c4, ctx_r0.page(), ctx_r0.totalPages())), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r0.canGoNext());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 14, "batchDashboard.nextPage"), " ");
  }
}
function BatchDashboardComponent_div_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 139)(1, "h2", 122);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 140);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "table", 141)(7, "thead", 142)(8, "tr")(9, "th", 143);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 143);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 143);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 143);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "th", 143);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "th", 144);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "tbody", 145);
    \u0275\u0275template(28, BatchDashboardComponent_div_50_tr_28_Template, 31, 16, "tr", 146);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(29, BatchDashboardComponent_div_50_div_29_Template, 18, 23, "div", 147);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 10, "batchDashboard.batches"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 12, "batchDashboard.batches"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 14, "batchDashboard.name"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 16, "batchDashboard.status"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 18, "batchDashboard.progress"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 20, "batchDashboard.rows"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 22, "batchDashboard.created"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 24, "batchDashboard.actions"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.batches());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.totalPages() > 1);
  }
}
var BatchDashboardComponent = class _BatchDashboardComponent {
  constructor() {
    this._smartBatchService = inject(SmartBatchService);
    this._router = inject(Router);
    this._route = inject(ActivatedRoute);
    this._inputModeService = inject(SmartBatchInputModeService);
    this._webhooksService = inject(WebhooksService);
    this._transloco = inject(TranslocoService);
    this._snackBar = inject(MatSnackBar);
    this.permService = inject(StaffPermissionService);
    this.canViewResults = computed(() => this.permService.can("smartReportsResults", "read"));
    this.configId = signal(null);
    this.configuration = signal(null);
    this.batches = signal([]);
    this.stats = signal(null);
    this.isLoading = signal(true);
    this.isLoadingBatches = signal(false);
    this.page = signal(1);
    this.perPage = signal(DEFAULT_PER_PAGE);
    this.totalBatches = signal(0);
    this.totalPages = signal(1);
    this.rangeStart = computed(() => this.totalBatches() === 0 ? 0 : (this.page() - 1) * this.perPage() + 1);
    this.rangeEnd = computed(() => Math.min(this.page() * this.perPage(), this.totalBatches()));
    this.canGoPrevious = computed(() => this.page() > 1 && !this.isLoadingBatches());
    this.canGoNext = computed(() => this.page() < this.totalPages() && !this.isLoadingBatches());
    this.showStepsPanel = signal(false);
    this.showCostPanel = signal(false);
    this.showAgentKitPanel = signal(false);
    this.webhookId = signal(null);
    this.webhookName = signal("");
    this.webhookUrl = computed(() => this.configuration()?.notification?.webhookUrl || "");
    this.webhookLabel = computed(() => {
      const name = this.webhookName().trim();
      if (name)
        return name;
      const url = this.webhookUrl();
      if (!url)
        return "";
      try {
        return new URL(url).host;
      } catch {
        return url;
      }
    });
    this.canOpenWebhook = computed(() => Boolean(this.webhookId() || this.webhookUrl()));
    this.savingExecutor = signal(false);
    this.stepsCount = computed(() => this.configuration()?.steps?.length ?? 0);
    this.stepsDetails = computed(() => {
      const config = this.configuration();
      if (!config?.steps)
        return [];
      return config.steps.sort((a, b) => a.sequence - b.sequence).map((step) => {
        const feature = step.appFeature;
        return {
          sequence: step.sequence,
          name: feature?.name || feature?.code || "Unknown",
          url: feature?.url || "",
          price: feature?.price || feature?.smartCheckPrice || 0,
          enabled: step.enabled
        };
      });
    });
    this.estimatedCostPerRow = computed(() => {
      return this.stepsDetails().reduce((sum, step) => sum + step.price, 0);
    });
    this.agentKitContext = computed(() => {
      const configuration = this.configuration();
      const preferredTemplate = configuration?.preferredReportTemplate;
      const templateId = typeof preferredTemplate === "string" ? preferredTemplate : preferredTemplate?._id;
      const requiredFields = configuration ? extractRequiredFieldsFromConfig(configuration) : [];
      return {
        configId: this.configId() || configuration?._id || configuration?.id,
        configName: configuration?.name,
        templateId,
        webhookUrl: this.webhookUrl() || void 0,
        requiredInputs: requiredFields.map((requiredField) => ({
          field: requiredField.field,
          required: requiredField.required,
          enumValues: requiredField.enumValues
        }))
      };
    });
  }
  toggleAgentKitPanel() {
    this.showAgentKitPanel.update((isVisible) => !isVisible);
  }
  toggleStepsPanel() {
    this.showStepsPanel.update((v) => !v);
    if (this.showStepsPanel()) {
      this.showCostPanel.set(false);
    }
  }
  toggleCostPanel() {
    this.showCostPanel.update((v) => !v);
    if (this.showCostPanel()) {
      this.showStepsPanel.set(false);
    }
  }
  ngOnInit() {
    const id = this._route.snapshot.paramMap.get("configId");
    if (id) {
      this.configId.set(id);
      this.loadData(id);
    } else {
      this._router.navigate(["/smart-batch/workspace"]);
    }
  }
  loadData(configId) {
    this.isLoading.set(true);
    this._smartBatchService.getConfiguration(configId).subscribe({
      next: (res) => {
        this.configuration.set(res.data);
        this.resolveWebhook(res.data);
        if (!this.canViewResults()) {
          this.isLoading.set(false);
        }
      },
      error: (err) => {
        if (err?.status === 404) {
          this._router.navigate(["/access-restricted"], { queryParams: { reason: "not_found" } });
          return;
        }
        this._router.navigate(["/smart-batch/workspace"]);
      }
    });
    if (!this.canViewResults()) {
      this.batches.set([]);
      this.stats.set(null);
      this.isLoadingBatches.set(false);
      return;
    }
    this.loadBatches(1);
    this._smartBatchService.getSmartBatchStats(configId).subscribe({
      next: (res) => {
        this.stats.set(res.data);
      }
    });
  }
  copyId(value) {
    if (!value || typeof navigator === "undefined" || !navigator.clipboard)
      return;
    void navigator.clipboard.writeText(value);
    this._snackBar.open(`${this._transloco.translate("staffRbac.common.copy") || "Copied"}: ${value}`, void 0, { duration: 2500 });
  }
  resolveWebhook(config) {
    const ref = config?.notification?.webhook;
    const storedId = typeof ref === "object" && ref ? ref._id : typeof ref === "string" ? ref : "";
    if (storedId) {
      this.webhookId.set(storedId);
      this.webhookName.set(typeof ref === "object" && ref?.name ? ref.name : "");
      return;
    }
    const trimmed = (config?.notification?.webhookUrl || "").trim();
    if (!trimmed) {
      this.webhookId.set(null);
      this.webhookName.set("");
      return;
    }
    this._webhooksService.get({ where_url: trimmed, where_isActive: true, perPage: 1 }).subscribe({
      next: (res) => {
        const match = (res.data || []).find((webhook) => webhook.url === trimmed);
        this.webhookId.set(match?._id ?? null);
        this.webhookName.set(match?.name ?? "");
      },
      error: () => {
        this.webhookId.set(null);
        this.webhookName.set("");
      }
    });
  }
  openLinkedWebhook() {
    const id = this.webhookId();
    if (id) {
      this._router.navigate(["/smart-monitor/webhooks", id]);
      return;
    }
    if (this.webhookUrl()) {
      this._router.navigate(["/smart-monitor/webhooks"]);
    }
  }
  loadBatches(page) {
    const configId = this.configId();
    if (!configId)
      return;
    this.isLoadingBatches.set(true);
    this._smartBatchService.getSmartBatches(configId, { page, perPage: this.perPage() }).subscribe({
      next: (res) => {
        this.batches.set(res.data || []);
        this.page.set(res.page ?? page);
        this.perPage.set(res.limit ?? this.perPage());
        this.totalBatches.set(res.total ?? res.data?.length ?? 0);
        this.totalPages.set(Math.max(1, res.pages ?? 1));
        this.isLoadingBatches.set(false);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoadingBatches.set(false);
        this.isLoading.set(false);
      }
    });
  }
  previousPage() {
    if (!this.canGoPrevious())
      return;
    this.loadBatches(this.page() - 1);
  }
  nextPage() {
    if (!this.canGoNext())
      return;
    this.loadBatches(this.page() + 1);
  }
  setConfigExecutor(executor) {
    const config = this.configuration();
    const id = this.configId();
    if (!id || !config || this.savingExecutor() || config.executor === executor)
      return;
    this.savingExecutor.set(true);
    this._smartBatchService.updateConfiguration(id, { executor }).subscribe({
      next: (res) => {
        this.configuration.set(__spreadProps(__spreadValues(__spreadValues({}, config), res.data), { executor }));
        this.savingExecutor.set(false);
      },
      error: () => {
        this.savingExecutor.set(false);
        this._snackBar.open(this._transloco.translate("batchDashboard.executorUpdateFailed"), void 0, { duration: 4e3 });
      }
    });
  }
  createBatch() {
    const configId = this.configId();
    if (!configId) {
      return;
    }
    const title = this.configuration()?.name ?? "";
    const category = inferBatchCategory(title);
    this._inputModeService.openModeDialog({
      context: "useTemplate",
      title,
      category
    }).subscribe((mode) => {
      if (!mode) {
        return;
      }
      if (mode === "single") {
        this._router.navigate(["/smart-batch", configId, "quick-validate"], { queryParams: { from: "dashboard" } });
        return;
      }
      this._router.navigate(["/smart-batch", configId, "batch", "new"]);
    });
  }
  viewBatch(batchId) {
    this._router.navigate(["/smart-batch", this.configId(), "batch", batchId]);
  }
  addInputs(batchId) {
    const configId = this.configId();
    if (!configId) {
      return;
    }
    const batch = this.batches().find((b) => b._id === batchId);
    if (batch?.status === "processing") {
      return;
    }
    const title = batch?.name ?? this.configuration()?.name ?? "";
    const category = inferBatchCategory(title || this.configuration()?.name);
    this._inputModeService.openModeDialog({
      context: "addInputs",
      title,
      category
    }).subscribe((mode) => {
      if (!mode) {
        return;
      }
      if (mode === "single") {
        this._router.navigate([
          "/smart-batch",
          configId,
          "batch",
          batchId,
          "quick-validate"
        ]);
        return;
      }
      this._router.navigate(["/smart-batch", configId, "batch", batchId, "inputs"]);
    });
  }
  canAddInputs(batch) {
    return batch.status !== "processing";
  }
  getCountryFlag(country) {
    return getCountryFlag(country);
  }
  getStatusColor(status) {
    const colors = {
      draft: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
      pending: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
      processing: "bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60",
      completed: "bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60",
      failed: "bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60",
      cancelled: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
    };
    return colors[status] || colors.draft;
  }
  getBatchProgress(batch) {
    if (batch.totalRows === 0)
      return 0;
    return (batch.completedRows + batch.failedRows + (batch.partialRows || 0)) / batch.totalRows * 100;
  }
  formatDate(dateString) {
    if (!dateString)
      return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  static {
    this.\u0275fac = function BatchDashboardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BatchDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BatchDashboardComponent, selectors: [["batch-dashboard"]], decls: 51, vars: 35, consts: [[1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white/95", "px-5", "py-4", "backdrop-blur-sm", "dark:border-zinc-800", "dark:bg-zinc-950/95", "md:px-8"], [1, "flex", "w-full", "flex-col", "gap-4"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-1.5", "text-zinc-400"], ["routerLink", "/smart-batch/workspace", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], [1, "cursor-default", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "flex", "min-w-0", "flex-1", "flex-col", "gap-5"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "flex", "min-w-0", "items-start", "gap-3"], ["routerLink", "/smart-batch/workspace", 1, "sb-back-btn", 3, "matTooltip"], ["class", "shrink-0 text-3xl", 4, "ngIf"], [1, "min-w-0"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-3xl"], [1, "mt-1", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "mt-2", "flex", "flex-wrap", "items-center", "gap-2", "text-xs"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], ["type", "button", 1, "inline-flex", "min-h-10", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-sm", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", "class", "inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950", 3, "click", 4, "hasStaffPermission"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-8", "md:px-8", "md:py-10"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-6"], ["class", "grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6", 4, "ngIf"], ["class", "animate-fade-in rounded-2xl border border-indigo-200/90 bg-white p-5 shadow-sm dark:border-indigo-900/50 dark:bg-gray-900", 4, "ngIf"], ["class", "animate-fade-in rounded-2xl border border-green-200/90 bg-white p-5 shadow-sm dark:border-green-900/50 dark:bg-gray-900", 4, "ngIf"], [3, "context", 4, "ngIf"], [1, "flex", "items-center", "gap-2.5", "rounded-2xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-4", "text-sm", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-200"], ["class", "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4", 4, "ngIf"], ["class", "rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900", 4, "ngIf"], ["class", "flex flex-1 flex-col items-center justify-center py-20", 4, "ngIf"], ["class", "flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-200 p-12 text-center dark:border-gray-800", 4, "ngIf"], ["class", "flex flex-col gap-4", 4, "ngIf"], [1, "shrink-0", "text-3xl"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-md", "border", "border-stone-200", "bg-stone-50", "px-2", "py-0.5", "font-mono", "text-[11px]", "text-stone-600", "transition", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-300", "dark:hover:bg-gray-800", 3, "click", "matTooltip"], [1, "!h-3.5", "!w-3.5", "!text-[13px]"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-md", "border", "border-stone-200", "bg-stone-50", "px-2", "py-0.5", "font-mono", "text-[11px]", "text-stone-600", "transition", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-300", "dark:hover:bg-gray-800", 3, "matTooltip"], ["type", "button", 1, "inline-flex", "min-h-10", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-5", "text-sm", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-950", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "grid", "grid-cols-2", "gap-4", "lg:grid-cols-3", "xl:grid-cols-6"], [1, "cursor-pointer", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "transition-all", "hover:border-indigo-300", "hover:shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/90", "dark:hover:border-indigo-700", 3, "click"], [1, "flex", "items-center", "gap-3"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-indigo-50", "dark:bg-indigo-950/50"], [1, "icon-size-5", "text-indigo-600", "dark:text-indigo-400"], [1, "min-w-0", "flex-1"], [1, "block", "text-xs", "font-medium", "uppercase", "text-zinc-500", "dark:text-zinc-400"], [1, "text-xl", "font-bold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "icon-size-4", "shrink-0", "text-zinc-400"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-blue-50", "dark:bg-blue-950/50"], [1, "icon-size-5", "text-blue-600", "dark:text-blue-400"], [1, "mt-1"], ["hintKey", "batchDashboard.executorHint", 3, "executorChange", "executor", "saving", "showBadge", "compact"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-zinc-100", "dark:bg-zinc-800"], [1, "icon-size-5", "text-zinc-700", "dark:text-zinc-300"], [1, "text-lg", "font-semibold", "capitalize", "text-zinc-900", "dark:text-white"], [1, "text-lg", "font-semibold", "uppercase", "text-zinc-900", "dark:text-white"], [1, "cursor-pointer", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "transition-all", "hover:border-emerald-300", "hover:shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/90", "dark:hover:border-emerald-700", 3, "click"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-emerald-50", "dark:bg-emerald-950/50"], [1, "icon-size-5", "text-emerald-600", "dark:text-emerald-400"], [1, "text-xl", "font-bold", "tabular-nums", "text-emerald-600", "dark:text-emerald-400"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "transition-all", "hover:border-blue-300", "hover:shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/90", "dark:hover:border-blue-700", 3, "click", "keydown.enter"], [1, "block", "truncate", "text-lg", "font-semibold", "text-zinc-900", "dark:text-white", 3, "matTooltip"], ["class", "icon-size-4 shrink-0 text-zinc-400", 4, "ngIf"], [1, "animate-fade-in", "rounded-2xl", "border", "border-indigo-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-indigo-900/50", "dark:bg-gray-900"], [1, "mb-4", "flex", "items-center", "justify-between"], [1, "flex", "items-center", "gap-2", "text-lg", "font-semibold", "text-stone-900", "dark:text-white"], [1, "text-indigo-600", "dark:text-indigo-400"], ["mat-icon-button", "", "type", "button", 1, "!text-stone-600", "dark:!text-stone-400", 3, "click"], [1, "space-y-3"], ["class", "flex items-center gap-4 rounded-xl bg-stone-50 p-3 dark:bg-gray-800/50", 4, "ngFor", "ngForOf"], [1, "flex", "items-center", "gap-4", "rounded-xl", "bg-stone-50", "p-3", "dark:bg-gray-800/50"], [1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-indigo-100", "text-sm", "font-bold", "text-indigo-600", "dark:bg-indigo-900/50", "dark:text-indigo-400"], [1, "font-medium", "text-stone-900", "dark:text-white"], ["class", "font-mono text-sm text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "shrink-0", "text-right"], [1, "text-sm", "font-medium", "tabular-nums", "text-emerald-600", "dark:text-emerald-400"], ["class", "shrink-0 rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300", 4, "ngIf"], [1, "font-mono", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "shrink-0", "rounded-full", "border", "border-zinc-200", "bg-zinc-100", "px-2.5", "py-0.5", "text-xs", "font-medium", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "animate-fade-in", "rounded-2xl", "border", "border-green-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-green-900/50", "dark:bg-gray-900"], [1, "text-green-600", "dark:text-green-400"], [1, "space-y-2"], ["class", "flex items-center justify-between border-b border-stone-100 py-2 last:border-0 dark:border-gray-800", 4, "ngFor", "ngForOf"], [1, "mt-4", "flex", "items-center", "justify-between", "border-t", "border-stone-200", "pt-4", "dark:border-gray-700"], [1, "font-semibold", "text-stone-900", "dark:text-white"], [1, "text-2xl", "font-bold", "text-green-600", "dark:text-green-400"], [1, "flex", "items-center", "justify-between", "border-b", "border-stone-100", "py-2", "last:border-0", "dark:border-gray-800"], [1, "flex", "h-6", "w-6", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-stone-100", "text-xs", "font-medium", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-400"], [1, "text-stone-700", "dark:text-stone-300"], [3, "context"], [1, "!h-5", "!w-5", "!text-[20px]", "shrink-0", "text-indigo-600", "dark:text-indigo-400"], [1, "grid", "grid-cols-1", "gap-4", "md:grid-cols-2", "lg:grid-cols-4"], [1, "group", "relative", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "shadow-sm", "transition-all", "duration-200", "hover:border-stone-300", "hover:shadow-md", "dark:border-gray-800", "dark:bg-gray-900", "dark:hover:border-gray-700"], [1, "mb-4", "flex", "items-start", "justify-between"], [1, "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-xl", "border", "border-stone-200/80", "bg-gradient-to-br", "from-stone-50", "to-stone-100", "dark:border-gray-700/60", "dark:from-gray-800", "dark:to-gray-900"], [1, "icon-size-5", "text-stone-600", "dark:text-stone-400"], [1, "rounded-md", "border", "border-stone-200/80", "bg-stone-50", "px-2.5", "py-0.5", "dark:border-gray-700/60", "dark:bg-gray-800/50"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], [1, "space-y-1"], [1, "text-[13px]", "font-medium", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "text-3xl", "font-bold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "group", "relative", "rounded-2xl", "border", "border-emerald-200/60", "bg-white", "p-6", "shadow-sm", "transition-all", "duration-200", "hover:border-emerald-300/80", "hover:shadow-md", "dark:border-emerald-900/40", "dark:bg-gray-900", "dark:hover:border-emerald-800/60"], [1, "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-xl", "border", "border-emerald-200/60", "bg-gradient-to-br", "from-emerald-50", "to-emerald-100/80", "dark:border-emerald-800/60", "dark:from-emerald-950/50", "dark:to-emerald-900/30"], [1, "rounded-md", "border", "border-emerald-200/60", "bg-emerald-50", "px-2.5", "py-0.5", "dark:border-emerald-800/40", "dark:bg-emerald-950/30"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-emerald-600", "dark:text-emerald-400"], [1, "absolute", "bottom-0", "left-0", "right-0", "h-1", "rounded-b-2xl", "bg-gradient-to-r", "from-emerald-500/20", "to-emerald-400/20"], [1, "group", "relative", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-6", "shadow-xs", "transition-all", "duration-200", "hover:border-zinc-300", "hover:shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/90", "dark:hover:border-zinc-700"], [1, "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-xl", "border", "border-blue-200/60", "bg-gradient-to-br", "from-blue-50", "to-indigo-50/80", "dark:border-blue-800/60", "dark:from-blue-950/50", "dark:to-indigo-950/30"], [1, "rounded-md", "border", "border-blue-200/60", "bg-blue-50", "px-2.5", "py-0.5", "dark:border-blue-800/40", "dark:bg-blue-950/30"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-blue-700", "dark:text-blue-300"], [1, "text-[13px]", "font-medium", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], [1, "text-3xl", "font-bold", "tracking-tight", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "absolute", "bottom-0", "left-0", "right-0", "h-1", "rounded-b-2xl", "bg-gradient-to-r", "from-blue-500/20", "to-indigo-400/20"], [1, "group", "relative", "rounded-2xl", "border", "border-rose-200/60", "bg-white", "p-6", "shadow-sm", "transition-all", "duration-200", "hover:border-rose-300/80", "hover:shadow-md", "dark:border-rose-900/40", "dark:bg-gray-900", "dark:hover:border-rose-800/60"], [1, "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-xl", "border", "border-rose-200/60", "bg-gradient-to-br", "from-rose-50", "to-rose-100/80", "dark:border-rose-800/60", "dark:from-rose-950/50", "dark:to-rose-900/30"], [1, "icon-size-5", "text-rose-600", "dark:text-rose-400"], [1, "rounded-md", "border", "border-rose-200/60", "bg-rose-50", "px-2.5", "py-0.5", "dark:border-rose-800/40", "dark:bg-rose-950/30"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-rose-600", "dark:text-rose-400"], [1, "absolute", "bottom-0", "left-0", "right-0", "h-1", "rounded-b-2xl", "bg-gradient-to-r", "from-rose-500/20", "to-rose-400/20"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "mb-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "text-lg", "font-semibold", "text-stone-900", "dark:text-white"], [1, "shrink-0", "text-sm", "font-medium", "text-indigo-600", "underline-offset-4", "hover:underline", "dark:text-indigo-400", 3, "routerLink"], [3, "webhookId", 4, "ngIf"], ["class", "text-sm text-stone-500 dark:text-stone-400", 4, "ngIf"], [3, "webhookId"], [1, "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-1", "flex-col", "items-center", "justify-center", "py-20"], ["diameter", "48"], [1, "mt-4", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-1", "flex-col", "items-center", "justify-center", "rounded-2xl", "border-2", "border-dashed", "border-stone-200", "p-12", "text-center", "dark:border-gray-800"], [1, "mb-6", "flex", "h-20", "w-20", "items-center", "justify-center", "rounded-full", "bg-stone-50", "dark:bg-gray-900"], [1, "icon-size-10", "text-stone-400"], [1, "text-lg", "font-medium", "text-stone-900", "dark:text-white"], [1, "mb-6", "mt-2", "max-w-sm", "text-stone-500", "dark:text-stone-400"], ["mat-flat-button", "", "color", "primary", "type", "button", "class", "rounded-xl", 3, "click", 4, "hasStaffPermission"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "rounded-xl", 3, "click"], [1, "mr-2"], [1, "flex", "flex-col", "gap-4"], ["tabindex", "0", "role", "region", 1, "overflow-x-auto", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "w-full"], [1, "bg-zinc-50/90", "dark:bg-zinc-800/60"], ["scope", "col", 1, "px-6", "py-3", "text-left", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["scope", "col", 1, "px-6", "py-3", "text-right", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "divide-y", "divide-zinc-100", "dark:divide-zinc-800"], ["class", "cursor-pointer transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40", 3, "click", 4, "ngFor", "ngForOf"], ["class", "flex items-center justify-between gap-4 px-1", 4, "ngIf"], [1, "cursor-pointer", "transition-colors", "hover:bg-zinc-50/80", "dark:hover:bg-zinc-800/40", 3, "click"], [1, "px-6", "py-4"], [1, "font-medium", "text-zinc-900", "dark:text-white"], [1, "inline-flex", "items-center", "rounded-full", "px-2.5", "py-0.5", "text-xs", "font-medium", "capitalize", 3, "ngClass"], [1, "w-48", "px-6", "py-4"], ["mode", "determinate", 1, "!h-2", "rounded-full", 3, "value"], [1, "whitespace-nowrap", "text-sm", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "items-center", "gap-1", "text-sm", "tabular-nums"], [1, "font-medium", "text-emerald-600", "dark:text-emerald-400"], [1, "text-zinc-400"], [1, "text-zinc-600", "dark:text-zinc-400"], ["class", "ml-1 text-rose-600 dark:text-rose-400", 4, "ngIf"], ["class", "ml-1 text-indigo-600 dark:text-indigo-400", 4, "ngIf"], [1, "px-6", "py-4", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "px-6", "py-4", "text-right"], ["mat-icon-button", "", "type", "button", 3, "matTooltip", "click", 4, "ngIf"], ["mat-icon-button", "", "type", "button", 3, "click", "matTooltip"], [1, "icon-size-5"], [1, "ml-1", "text-rose-600", "dark:text-rose-400"], [1, "ml-1", "text-indigo-600", "dark:text-indigo-400"], [1, "flex", "items-center", "justify-between", "gap-4", "px-1"], [1, "flex", "items-center", "gap-2"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", 3, "click", "disabled"]], template: function BatchDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "nav", 3)(4, "a", 4);
        \u0275\u0275text(5, " Verifik ");
        \u0275\u0275elementEnd();
        \u0275\u0275element(6, "mat-icon", 5);
        \u0275\u0275elementStart(7, "a", 6);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(10, "mat-icon", 5);
        \u0275\u0275elementStart(11, "span", 7);
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "div", 8)(15, "div", 9)(16, "div", 10)(17, "a", 11);
        \u0275\u0275pipe(18, "transloco");
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275elementStart(20, "mat-icon");
        \u0275\u0275text(21, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "div", 10);
        \u0275\u0275template(23, BatchDashboardComponent_span_23_Template, 2, 1, "span", 12);
        \u0275\u0275elementStart(24, "div", 13)(25, "h1", 14);
        \u0275\u0275text(26);
        \u0275\u0275pipe(27, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "p", 15);
        \u0275\u0275text(29);
        \u0275\u0275pipe(30, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(31, BatchDashboardComponent_Conditional_31_Template, 8, 5, "div", 16);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(32, "div", 17)(33, "button", 18);
        \u0275\u0275listener("click", function BatchDashboardComponent_Template_button_click_33_listener() {
          return ctx.toggleAgentKitPanel();
        });
        \u0275\u0275elementStart(34, "mat-icon", 19);
        \u0275\u0275text(35, "code");
        \u0275\u0275elementEnd();
        \u0275\u0275text(36);
        \u0275\u0275pipe(37, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(38, BatchDashboardComponent_button_38_Template, 5, 3, "button", 20);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(39, "main", 21)(40, "div", 22);
        \u0275\u0275template(41, BatchDashboardComponent_div_41_Template, 74, 48, "div", 23)(42, BatchDashboardComponent_div_42_Template, 12, 4, "div", 24)(43, BatchDashboardComponent_div_43_Template, 18, 8, "div", 25)(44, BatchDashboardComponent_smart_report_agent_kit_44_Template, 1, 1, "smart-report-agent-kit", 26)(45, BatchDashboardComponent_Conditional_45_Template, 7, 6, "div", 27)(46, BatchDashboardComponent_div_46_Template, 68, 28, "div", 28)(47, BatchDashboardComponent_section_47_Template, 14, 15, "section", 29)(48, BatchDashboardComponent_div_48_Template, 5, 3, "div", 30)(49, BatchDashboardComponent_div_49_Template, 11, 7, "div", 31)(50, BatchDashboardComponent_div_50_Template, 30, 26, "div", 32);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_1_0;
        let tmp_5_0;
        let tmp_6_0;
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 21, "smartBatchLanding.title"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(((tmp_1_0 = ctx.configuration()) == null ? null : tmp_1_0.name) || \u0275\u0275pipeBind1(13, 23, "batchDashboard.loading"));
        \u0275\u0275advance(5);
        \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(18, 25, "batchDashboard.backToSmartBatch"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(19, 27, "batchDashboard.backToSmartBatch"));
        \u0275\u0275advance(6);
        \u0275\u0275property("ngIf", ctx.configuration());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ((tmp_5_0 = ctx.configuration()) == null ? null : tmp_5_0.name) || \u0275\u0275pipeBind1(27, 29, "batchDashboard.loading"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ((tmp_6_0 = ctx.configuration()) == null ? null : tmp_6_0.description) || \u0275\u0275pipeBind1(30, 31, "batchDashboard.batchProcessingDashboard"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.configId() ? 31 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-expanded", ctx.showAgentKitPanel());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 33, "smartReportKit.openBtn"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("hasStaffPermission", "smartReportsBatch.execute");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.configuration());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showStepsPanel());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showCostPanel());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showAgentKitPanel() && ctx.configuration());
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.canViewResults() ? 45 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.canViewResults() && ctx.stats() && ctx.stats().totalBatches > 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.webhookUrl());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isLoading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.canViewResults() && !ctx.isLoading() && ctx.batches().length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.canViewResults() && !ctx.isLoading() && ctx.batches().length > 0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      TranslocoModule,
      TranslocoPipe,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatIconModule,
      MatIcon,
      MatTooltipModule,
      MatTooltip,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatProgressBarModule,
      MatProgressBar,
      MatSnackBarModule,
      WebhookEventsComponent,
      BatchExecutorControlComponent,
      SmartReportAgentKitComponent,
      HasStaffPermissionDirective
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BatchDashboardComponent, [{
    type: Component,
    args: [{ selector: "batch-dashboard", standalone: true, imports: [
      CommonModule,
      TranslocoModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatTooltipModule,
      MatProgressSpinnerModule,
      MatProgressBarModule,
      MatSnackBarModule,
      WebhookEventsComponent,
      BatchExecutorControlComponent,
      SmartReportAgentKitComponent,
      HasStaffPermissionDirective
    ], encapsulation: ViewEncapsulation.None, template: `<div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
    <header
        class="border-b border-zinc-200/80 bg-white/95 px-5 py-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/95 md:px-8"
    >
        <div class="flex w-full flex-col gap-4">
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
                <mat-icon
                    class="icon-size-4 mx-1.5 text-zinc-400"
                    svgIcon="heroicons_solid:chevron-right"
                ></mat-icon>
                <a
                    routerLink="/smart-batch/workspace"
                    class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                >
                    {{ 'smartBatchLanding.title' | transloco }}
                </a>
                <mat-icon
                    class="icon-size-4 mx-1.5 text-zinc-400"
                    svgIcon="heroicons_solid:chevron-right"
                ></mat-icon>
                <span class="cursor-default font-semibold text-zinc-900 dark:text-white">{{
                    configuration()?.name || ('batchDashboard.loading' | transloco)
                }}</span>
            </nav>

            <div class="flex min-w-0 flex-1 flex-col gap-5">
            <div class="flex flex-wrap items-start justify-between gap-3">
                <div class="flex min-w-0 items-start gap-3">
                    <a
                        routerLink="/smart-batch/workspace"
                        class="sb-back-btn"
                        [matTooltip]="'batchDashboard.backToSmartBatch' | transloco"
                        [attr.aria-label]="'batchDashboard.backToSmartBatch' | transloco"
                    >
                        <mat-icon>arrow_back</mat-icon>
                    </a>
                    <div class="flex min-w-0 items-start gap-3">
                        <span class="shrink-0 text-3xl" *ngIf="configuration()">{{
                            getCountryFlag(configuration()!.country)
                        }}</span>
                        <div class="min-w-0">
                            <h1
                                class="text-2xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-3xl"
                            >
                                {{ configuration()?.name || ('batchDashboard.loading' | transloco) }}
                            </h1>
                            <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">
                                {{
                                    configuration()?.description
                                        || ('batchDashboard.batchProcessingDashboard' | transloco)
                                }}
                            </p>
                            @if (configId()) {
                                <div class="mt-2 flex flex-wrap items-center gap-2 text-xs">
                                    <button
                                        type="button"
                                        (click)="copyId(configId())"
                                        [matTooltip]="('staffRbac.common.copy' | transloco) + ' Config ID'"
                                        class="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[11px] text-stone-600 transition hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-300 dark:hover:bg-gray-800"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[13px]">content_copy</mat-icon>
                                        <span>Config: {{ configId() }}</span>
                                    </button>
                                    @if (agentKitContext().templateId; as tplId) {
                                        <button
                                            type="button"
                                            (click)="copyId(tplId)"
                                            [matTooltip]="('staffRbac.common.copy' | transloco) + ' Template ID'"
                                            class="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[11px] text-stone-600 transition hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-300 dark:hover:bg-gray-800"
                                        >
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[13px]">content_copy</mat-icon>
                                            <span>Template: {{ tplId }}</span>
                                        </button>
                                    }
                                </div>
                            }
                        </div>
                    </div>
                </div>
                <div class="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        (click)="toggleAgentKitPanel()"
                        [attr.aria-expanded]="showAgentKitPanel()"
                        class="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-4 text-sm font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">code</mat-icon>
                        {{ 'smartReportKit.openBtn' | transloco }}
                    </button>
                    <button
                        *hasStaffPermission="'smartReportsBatch.execute'"
                        type="button"
                        (click)="createBatch()"
                        class="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">add</mat-icon>
                        {{ 'batchDashboard.createBatch' | transloco }}
                    </button>
                </div>
            </div>
            </div>
        </div>
    </header>

    <main class="flex flex-auto flex-col px-5 py-8 md:px-8 md:py-10">
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-6">
            <!-- Summary Cards -->
            <div class="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6" *ngIf="configuration()">
                <!-- Steps Count - Clickable -->
                <div
                    (click)="toggleStepsPanel()"
                    class="cursor-pointer rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs transition-all hover:border-indigo-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-indigo-700"
                    [class.ring-2]="showStepsPanel()"
                    [class.ring-indigo-500]="showStepsPanel()"
                >
                    <div class="flex items-center gap-3">
                        <div
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/50"
                        >
                            <mat-icon class="icon-size-5 text-indigo-600 dark:text-indigo-400"
                                >layers</mat-icon
                            >
                        </div>
                        <div class="min-w-0 flex-1">
                            <span
                                class="block text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400"
                                >{{ 'batchDashboard.steps' | transloco }}</span
                            >
                            <span class="text-xl font-bold tabular-nums text-zinc-900 dark:text-white">{{
                                stepsCount()
                            }}</span>
                        </div>
                        <mat-icon class="icon-size-4 shrink-0 text-zinc-400">{{
                            showStepsPanel() ? 'expand_less' : 'expand_more'
                        }}</mat-icon>
                    </div>
                </div>

                <!-- Executor -->
                <div
                    class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                >
                    <div class="flex items-center gap-3">
                        <div
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/50"
                        >
                            <mat-icon class="icon-size-5 text-blue-600 dark:text-blue-400"
                                >bolt</mat-icon
                            >
                        </div>
                        <div class="min-w-0 flex-1">
                            <span
                                class="block text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400"
                                >{{ 'batchDashboard.executor' | transloco }}</span
                            >
                            <div class="mt-1">
                                <batch-executor-control
                                    [executor]="configuration()!.executor"
                                    [saving]="savingExecutor()"
                                    [showBadge]="false"
                                    [compact]="true"
                                    hintKey="batchDashboard.executorHint"
                                    (executorChange)="setConfigExecutor($event)"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Strategy -->
                <div
                    class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                >
                    <div class="flex items-center gap-3">
                        <div
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800"
                        >
                            <mat-icon class="icon-size-5 text-zinc-700 dark:text-zinc-300"
                                >account_tree</mat-icon
                            >
                        </div>
                        <div class="min-w-0">
                            <span
                                class="block text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400"
                                >{{ 'batchDashboard.strategy' | transloco }}</span
                            >
                            <span
                                class="text-lg font-semibold capitalize text-zinc-900 dark:text-white"
                            >
                                {{ configuration()?.mergeStrategy?.replace('-', ' ') }}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Format -->
                <div
                    class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                >
                    <div class="flex items-center gap-3">
                        <div
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800"
                        >
                            <mat-icon class="icon-size-5 text-zinc-700 dark:text-zinc-300"
                                >swap_horiz</mat-icon
                            >
                        </div>
                        <div class="min-w-0">
                            <span
                                class="block text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400"
                                >{{ 'batchDashboard.format' | transloco }}</span
                            >
                            <span class="text-lg font-semibold uppercase text-zinc-900 dark:text-white">
                                {{ configuration()?.inputFormat }} \u2192 {{ configuration()?.outputFormat }}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Cost per Row - Clickable -->
                <div
                    (click)="toggleCostPanel()"
                    class="cursor-pointer rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs transition-all hover:border-emerald-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-emerald-700"
                    [class.ring-2]="showCostPanel()"
                    [class.ring-emerald-500]="showCostPanel()"
                >
                    <div class="flex items-center gap-3">
                        <div
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950/50"
                        >
                            <mat-icon class="icon-size-5 text-emerald-600 dark:text-emerald-400"
                                >attach_money</mat-icon
                            >
                        </div>
                        <div class="min-w-0 flex-1">
                            <span
                                class="block text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400"
                                >{{ 'batchDashboard.costPerRow' | transloco }}</span
                            >
                            <span class="text-xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                                \${{ estimatedCostPerRow().toFixed(2) }}
                            </span>
                        </div>
                        <mat-icon class="icon-size-4 shrink-0 text-zinc-400">{{
                            showCostPanel() ? 'expand_less' : 'expand_more'
                        }}</mat-icon>
                    </div>
                </div>

                <div
                    (click)="openLinkedWebhook()"
                    class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs transition-all hover:border-blue-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-blue-700"
                    [class.cursor-pointer]="canOpenWebhook()"
                    [attr.role]="canOpenWebhook() ? 'link' : null"
                    [attr.tabindex]="canOpenWebhook() ? 0 : null"
                    (keydown.enter)="openLinkedWebhook()"
                >
                    <div class="flex items-center gap-3">
                        <div
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/50"
                        >
                            <mat-icon class="icon-size-5 text-blue-600 dark:text-blue-400">link</mat-icon>
                        </div>
                        <div class="min-w-0 flex-1">
                            <span
                                class="block text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400"
                                >{{ 'batchDashboard.webhook' | transloco }}</span
                            >
                            <span
                                class="block truncate text-lg font-semibold text-zinc-900 dark:text-white"
                                [matTooltip]="webhookLabel() || ('batchDashboard.webhookNone' | transloco)"
                            >
                                {{ webhookLabel() || ('batchDashboard.webhookNone' | transloco) }}
                            </span>
                        </div>
                        <mat-icon
                            *ngIf="canOpenWebhook()"
                            class="icon-size-4 shrink-0 text-zinc-400"
                            >chevron_right</mat-icon
                        >
                    </div>
                </div>
            </div>

            <!-- Steps Panel (expanded) -->
            <div
                *ngIf="showStepsPanel()"
                class="animate-fade-in rounded-2xl border border-indigo-200/90 bg-white p-5 shadow-sm dark:border-indigo-900/50 dark:bg-gray-900"
            >
                <div class="mb-4 flex items-center justify-between">
                    <h3
                        class="flex items-center gap-2 text-lg font-semibold text-stone-900 dark:text-white"
                    >
                        <mat-icon class="text-indigo-600 dark:text-indigo-400">layers</mat-icon>
                        {{ 'batchDashboard.processingSteps' | transloco }}
                    </h3>
                    <button
                        mat-icon-button
                        type="button"
                        class="!text-stone-600 dark:!text-stone-400"
                        (click)="toggleStepsPanel()"
                    >
                        <mat-icon>close</mat-icon>
                    </button>
                </div>
                <div class="space-y-3">
                    <div
                        *ngFor="let step of stepsDetails(); let idx = index"
                        class="flex items-center gap-4 rounded-xl bg-stone-50 p-3 dark:bg-gray-800/50"
                    >
                        <div
                            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400"
                        >
                            {{ step.sequence }}
                        </div>
                        <div class="min-w-0 flex-1">
                            <p class="font-medium text-stone-900 dark:text-white">{{ step.name }}</p>
                            <p
                                *ngIf="step.url"
                                class="font-mono text-sm text-stone-500 dark:text-stone-400"
                            >
                                {{ step.url }}
                            </p>
                        </div>
                        <div class="shrink-0 text-right">
                            <span class="text-sm font-medium tabular-nums text-emerald-600 dark:text-emerald-400"
                                >\${{ step.price.toFixed(2) }}</span
                            >
                        </div>
                        <span
                            *ngIf="!step.enabled"
                            class="shrink-0 rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                            >{{ 'batchDashboard.disabled' | transloco }}</span
                        >
                    </div>
                </div>
            </div>

            <!-- Cost Breakdown Panel (expanded) -->
            <div
                *ngIf="showCostPanel()"
                class="animate-fade-in rounded-2xl border border-green-200/90 bg-white p-5 shadow-sm dark:border-green-900/50 dark:bg-gray-900"
            >
                <div class="mb-4 flex items-center justify-between">
                    <h3
                        class="flex items-center gap-2 text-lg font-semibold text-stone-900 dark:text-white"
                    >
                        <mat-icon class="text-green-600 dark:text-green-400">attach_money</mat-icon>
                        {{ 'batchDashboard.costBreakdown' | transloco }}
                    </h3>
                    <button
                        mat-icon-button
                        type="button"
                        class="!text-stone-600 dark:!text-stone-400"
                        (click)="toggleCostPanel()"
                    >
                        <mat-icon>close</mat-icon>
                    </button>
                </div>
                <div class="space-y-2">
                    <div
                        *ngFor="let step of stepsDetails()"
                        class="flex items-center justify-between border-b border-stone-100 py-2 last:border-0 dark:border-gray-800"
                    >
                        <div class="flex items-center gap-3">
                            <span
                                class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-stone-100 text-xs font-medium text-stone-600 dark:bg-gray-800 dark:text-stone-400"
                            >
                                {{ step.sequence }}
                            </span>
                            <span class="text-stone-700 dark:text-stone-300">{{ step.name }}</span>
                        </div>
                        <span class="font-medium text-stone-900 dark:text-white"
                            >\${{ step.price.toFixed(2) }}</span
                        >
                    </div>
                </div>
                <div
                    class="mt-4 flex items-center justify-between border-t border-stone-200 pt-4 dark:border-gray-700"
                >
                    <span class="font-semibold text-stone-900 dark:text-white">{{
                        'batchDashboard.totalPerRow' | transloco
                    }}</span>
                    <span class="text-2xl font-bold text-green-600 dark:text-green-400"
                        >\${{ estimatedCostPerRow().toFixed(2) }}</span
                    >
                </div>
            </div>

            <!-- Developer & AI Agent Kit (expanded) -->
            <smart-report-agent-kit
                *ngIf="showAgentKitPanel() && configuration()"
                [context]="agentKitContext()"
            ></smart-report-agent-kit>

            @if (!canViewResults()) {
                <div class="flex items-center gap-2.5 rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-4 text-sm text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-200">
                    <mat-icon class="!h-5 !w-5 !text-[20px] shrink-0 text-indigo-600 dark:text-indigo-400">lock_outline</mat-icon>
                    <span>{{ 'staffRbac.resources.smartReportsResults' | transloco }} \u2014 {{ 'staffRbac.insufficientPermissionsToast' | transloco }}</span>
                </div>
            }

            <!-- Stats Row -->
            <div
                *ngIf="canViewResults() && stats() && stats()!.totalBatches > 0"
                class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
            >
                <!-- Total Batches -->
                <div
                    class="group relative rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:border-stone-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700"
                >
                    <div class="mb-4 flex items-start justify-between">
                        <div class="flex items-center gap-3">
                            <div
                                class="flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200/80 bg-gradient-to-br from-stone-50 to-stone-100 dark:border-gray-700/60 dark:from-gray-800 dark:to-gray-900"
                            >
                                <mat-icon class="icon-size-5 text-stone-600 dark:text-stone-400"
                                    >inbox</mat-icon
                                >
                            </div>
                        </div>
                        <div
                            class="rounded-md border border-stone-200/80 bg-stone-50 px-2.5 py-0.5 dark:border-gray-700/60 dark:bg-gray-800/50"
                        >
                            <span
                                class="text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
                                >{{ 'batchDashboard.total' | transloco }}</span
                            >
                        </div>
                    </div>
                    <div class="space-y-1">
                        <p
                            class="text-[13px] font-medium tracking-wide text-stone-500 dark:text-stone-400"
                        >
                            {{ 'batchDashboard.totalBatches' | transloco }}
                        </p>
                        <p class="text-3xl font-bold tracking-tight text-stone-900 dark:text-white">
                            {{ stats()!.totalBatches }}
                        </p>
                    </div>
                </div>

                <!-- Completed Rows -->
                <div
                    class="group relative rounded-2xl border border-emerald-200/60 bg-white p-6 shadow-sm transition-all duration-200 hover:border-emerald-300/80 hover:shadow-md dark:border-emerald-900/40 dark:bg-gray-900 dark:hover:border-emerald-800/60"
                >
                    <div class="mb-4 flex items-start justify-between">
                        <div class="flex items-center gap-3">
                            <div
                                class="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-200/60 bg-gradient-to-br from-emerald-50 to-emerald-100/80 dark:border-emerald-800/60 dark:from-emerald-950/50 dark:to-emerald-900/30"
                            >
                                <mat-icon class="icon-size-5 text-emerald-600 dark:text-emerald-400"
                                    >check_circle</mat-icon
                                >
                            </div>
                        </div>
                        <div
                            class="rounded-md border border-emerald-200/60 bg-emerald-50 px-2.5 py-0.5 dark:border-emerald-800/40 dark:bg-emerald-950/30"
                        >
                            <span
                                class="text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400"
                                >{{ 'batchDashboard.success' | transloco }}</span
                            >
                        </div>
                    </div>
                    <div class="space-y-1">
                        <p
                            class="text-[13px] font-medium tracking-wide text-stone-500 dark:text-stone-400"
                        >
                            {{ 'batchDashboard.completedRows' | transloco }}
                        </p>
                        <p class="text-3xl font-bold tracking-tight text-stone-900 dark:text-white">
                            {{ stats()!.completedRows }}
                        </p>
                    </div>
                    <div
                        class="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-gradient-to-r from-emerald-500/20 to-emerald-400/20"
                    ></div>
                </div>

                <!-- Pending Rows -->
                <div
                    class="group relative rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs transition-all duration-200 hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-zinc-700"
                >
                    <div class="mb-4 flex items-start justify-between">
                        <div class="flex items-center gap-3">
                            <div
                                class="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200/60 bg-gradient-to-br from-blue-50 to-indigo-50/80 dark:border-blue-800/60 dark:from-blue-950/50 dark:to-indigo-950/30"
                            >
                                <mat-icon class="icon-size-5 text-blue-600 dark:text-blue-400"
                                    >schedule</mat-icon
                                >
                            </div>
                        </div>
                        <div
                            class="rounded-md border border-blue-200/60 bg-blue-50 px-2.5 py-0.5 dark:border-blue-800/40 dark:bg-blue-950/30"
                        >
                            <span
                                class="text-[10px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300"
                                >{{ 'batchDashboard.queue' | transloco }}</span
                            >
                        </div>
                    </div>
                    <div class="space-y-1">
                        <p
                            class="text-[13px] font-medium tracking-wide text-zinc-500 dark:text-zinc-400"
                        >
                            {{ 'batchDashboard.pendingRows' | transloco }}
                        </p>
                        <p class="text-3xl font-bold tracking-tight tabular-nums text-zinc-900 dark:text-white">
                            {{ stats()!.pendingRows }}
                        </p>
                    </div>
                    <div
                        class="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-gradient-to-r from-blue-500/20 to-indigo-400/20"
                    ></div>
                </div>

                <!-- Failed Rows -->
                <div
                    class="group relative rounded-2xl border border-rose-200/60 bg-white p-6 shadow-sm transition-all duration-200 hover:border-rose-300/80 hover:shadow-md dark:border-rose-900/40 dark:bg-gray-900 dark:hover:border-rose-800/60"
                >
                    <div class="mb-4 flex items-start justify-between">
                        <div class="flex items-center gap-3">
                            <div
                                class="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-200/60 bg-gradient-to-br from-rose-50 to-rose-100/80 dark:border-rose-800/60 dark:from-rose-950/50 dark:to-rose-900/30"
                            >
                                <mat-icon class="icon-size-5 text-rose-600 dark:text-rose-400"
                                    >error_outline</mat-icon
                                >
                            </div>
                        </div>
                        <div
                            class="rounded-md border border-rose-200/60 bg-rose-50 px-2.5 py-0.5 dark:border-rose-800/40 dark:bg-rose-950/30"
                        >
                            <span
                                class="text-[10px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400"
                                >{{ 'batchDashboard.error' | transloco }}</span
                            >
                        </div>
                    </div>
                    <div class="space-y-1">
                        <p
                            class="text-[13px] font-medium tracking-wide text-stone-500 dark:text-stone-400"
                        >
                            {{ 'batchDashboard.failedRows' | transloco }}
                        </p>
                        <p class="text-3xl font-bold tracking-tight text-stone-900 dark:text-white">
                            {{ stats()!.failedRows }}
                        </p>
                    </div>
                    <div
                        class="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-gradient-to-r from-rose-500/20 to-rose-400/20"
                    ></div>
                </div>
            </div>

            <section
                *ngIf="webhookUrl()"
                class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <div class="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div class="min-w-0">
                        <h3 class="text-lg font-semibold text-stone-900 dark:text-white">
                            {{ 'batchDashboard.webhookEvents' | transloco }}
                        </h3>
                        <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">
                            {{ 'batchDashboard.webhookEventsHint' | transloco }}
                        </p>
                    </div>
                    <a
                        [routerLink]="webhookId() ? ['/smart-monitor/webhooks', webhookId()] : ['/smart-monitor/webhooks']"
                        class="shrink-0 text-sm font-medium text-indigo-600 underline-offset-4 hover:underline dark:text-indigo-400"
                    >
                        {{ 'batchDashboard.openSmartMonitorWebhooks' | transloco }}
                    </a>
                </div>
                <webhook-events *ngIf="webhookId()" [webhookId]="webhookId()!"></webhook-events>
                <p
                    *ngIf="!webhookId()"
                    class="text-sm text-stone-500 dark:text-stone-400"
                >
                    {{ 'batchDashboard.webhookEventsEmpty' | transloco }}
                </p>
            </section>

            <!-- Loading State -->
            <div *ngIf="isLoading()" class="flex flex-1 flex-col items-center justify-center py-20">
                <mat-spinner diameter="48"></mat-spinner>
                <p class="mt-4 text-sm text-stone-500 dark:text-stone-400">
                    {{ 'batchDashboard.loadingBatches' | transloco }}
                </p>
            </div>

            <!-- Empty State -->
            <div
                *ngIf="canViewResults() && !isLoading() && batches().length === 0"
                class="flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-200 p-12 text-center dark:border-gray-800"
            >
                <div
                    class="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-stone-50 dark:bg-gray-900"
                >
                    <mat-icon class="icon-size-10 text-stone-400">inbox</mat-icon>
                </div>
                <h3 class="text-lg font-medium text-stone-900 dark:text-white">
                    {{ 'batchDashboard.noBatchesYet' | transloco }}
                </h3>
                <p class="mb-6 mt-2 max-w-sm text-stone-500 dark:text-stone-400">
                    {{ 'batchDashboard.createFirstBatchDescription' | transloco }}
                </p>
                <button *hasStaffPermission="'smartReportsBatch.execute'" mat-flat-button color="primary" type="button" class="rounded-xl" (click)="createBatch()">
                    <mat-icon class="mr-2">add</mat-icon>
                    {{ 'batchDashboard.createFirstBatch' | transloco }}
                </button>
            </div>

            <!-- Batches List -->
            <div *ngIf="canViewResults() && !isLoading() && batches().length > 0" class="flex flex-col gap-4">
                <h2 class="text-lg font-semibold text-stone-900 dark:text-white">
                    {{ 'batchDashboard.batches' | transloco }}
                </h2>

                <div
                    tabindex="0"
                    role="region"
                    [attr.aria-label]="'batchDashboard.batches' | transloco"
                    class="overflow-x-auto rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                >
                    <table class="w-full">
                        <thead class="bg-zinc-50/90 dark:bg-zinc-800/60">
                            <tr>
                                <th
                                    scope="col"
                                    class="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                >
                                    {{ 'batchDashboard.name' | transloco }}
                                </th>
                                <th
                                    scope="col"
                                    class="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                >
                                    {{ 'batchDashboard.status' | transloco }}
                                </th>
                                <th
                                    scope="col"
                                    class="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                >
                                    {{ 'batchDashboard.progress' | transloco }}
                                </th>
                                <th
                                    scope="col"
                                    class="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                >
                                    {{ 'batchDashboard.rows' | transloco }}
                                </th>
                                <th
                                    scope="col"
                                    class="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                >
                                    {{ 'batchDashboard.created' | transloco }}
                                </th>
                                <th
                                    scope="col"
                                    class="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                >
                                    {{ 'batchDashboard.actions' | transloco }}
                                </th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800">
                            <tr
                                *ngFor="let batch of batches()"
                                class="cursor-pointer transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
                                (click)="viewBatch(batch._id!)"
                            >
                                <td class="px-6 py-4">
                                    <span class="font-medium text-zinc-900 dark:text-white">{{
                                        batch.name
                                    }}</span>
                                </td>
                                <td class="px-6 py-4">
                                    <span
                                        class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize"
                                        [ngClass]="getStatusColor(batch.status)"
                                    >
                                        {{ ('batchProcessing.' + batch.status) | transloco }}
                                    </span>
                                </td>
                                <td class="w-48 px-6 py-4">
                                    <div class="flex items-center gap-3">
                                        <mat-progress-bar
                                            mode="determinate"
                                            [value]="getBatchProgress(batch)"
                                            class="!h-2 rounded-full"
                                        ></mat-progress-bar>
                                        <span class="whitespace-nowrap text-sm tabular-nums text-zinc-500 dark:text-zinc-400">
                                            {{ getBatchProgress(batch).toFixed(0) }}%
                                        </span>
                                    </div>
                                </td>
                                <td class="px-6 py-4">
                                    <div class="flex items-center gap-1 text-sm tabular-nums">
                                        <span class="font-medium text-emerald-600 dark:text-emerald-400">{{ batch.completedRows }}</span>
                                        <span class="text-zinc-400">/</span>
                                        <span class="text-zinc-600 dark:text-zinc-400">{{
                                            batch.totalRows
                                        }}</span>
                                        <span *ngIf="batch.failedRows > 0" class="ml-1 text-rose-600 dark:text-rose-400"
                                            >({{
                                                'batchDashboard.failedCount'
                                                    | transloco: { count: batch.failedRows }
                                            }})</span
                                        >
                                        <span
                                            *ngIf="(batch.partialRows || 0) > 0"
                                            class="ml-1 text-indigo-600 dark:text-indigo-400"
                                            >({{
                                                'batchDashboard.partialCount'
                                                    | transloco: { count: batch.partialRows || 0 }
                                            }})</span
                                        >
                                    </div>
                                </td>
                                <td class="px-6 py-4 text-sm text-stone-500 dark:text-stone-400">
                                    {{ formatDate(batch.createdAt) }}
                                </td>
                                <td class="px-6 py-4 text-right">
                                    <button
                                        *ngIf="canAddInputs(batch)"
                                        mat-icon-button
                                        type="button"
                                        [matTooltip]="'batchDashboard.addInputs' | transloco"
                                        (click)="addInputs(batch._id!); $event.stopPropagation()"
                                    >
                                        <mat-icon class="icon-size-5">playlist_add</mat-icon>
                                    </button>
                                    <button
                                        mat-icon-button
                                        type="button"
                                        [matTooltip]="'batchDashboard.viewDetails' | transloco"
                                        (click)="viewBatch(batch._id!); $event.stopPropagation()"
                                    >
                                        <mat-icon class="icon-size-5">visibility</mat-icon>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div
                    *ngIf="totalPages() > 1"
                    class="flex items-center justify-between gap-4 px-1"
                >
                    <p class="text-sm text-stone-500 dark:text-stone-400">
                        {{
                            'batchDashboard.paginationRange'
                                | transloco
                                    : {
                                          start: rangeStart(),
                                          end: rangeEnd(),
                                          total: totalBatches()
                                      }
                        }}
                    </p>

                    <div class="flex items-center gap-2">
                        <button
                            mat-stroked-button
                            type="button"
                            class="rounded-xl"
                            [disabled]="!canGoPrevious()"
                            (click)="previousPage()"
                        >
                            <mat-icon class="icon-size-5">chevron_left</mat-icon>
                            {{ 'batchDashboard.previousPage' | transloco }}
                        </button>
                        <span class="text-sm text-stone-500 dark:text-stone-400">
                            {{
                                'batchDashboard.pageOf'
                                    | transloco: { page: page(), pages: totalPages() }
                            }}
                        </span>
                        <button
                            mat-stroked-button
                            type="button"
                            class="rounded-xl"
                            [disabled]="!canGoNext()"
                            (click)="nextPage()"
                        >
                            {{ 'batchDashboard.nextPage' | transloco }}
                            <mat-icon class="icon-size-5">chevron_right</mat-icon>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </main>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BatchDashboardComponent, { className: "BatchDashboardComponent", filePath: "src/app/modules/smart-batch/dashboard/batch-dashboard.component.ts", lineNumber: 50 });
})();
export {
  BatchDashboardComponent
};
//# sourceMappingURL=chunk-VIM5O25M.js.map
