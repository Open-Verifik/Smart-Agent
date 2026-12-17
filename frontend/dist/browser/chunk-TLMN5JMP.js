import {
  WebhooksService
} from "./chunk-K2ZLL57E.js";
import {
  MatPaginator,
  MatPaginatorModule
} from "./chunk-WXSXM7LL.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-B7ZHSHY5.js";
import {
  FuseSplashScreenService
} from "./chunk-E4XWFVN5.js";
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
  MatButtonModule,
  MatIconButton
} from "./chunk-DECLK5W6.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DatePipe,
  Input,
  JsonPipe,
  NgForOf,
  NgIf,
  Subject,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-H6CGBOPK.js";

// src/app/modules/smart-monitor/webhooks/webhook-events.component.ts
function WebhookEventsComponent_ng_container_0_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "mat-progress-spinner", 19);
    \u0275\u0275elementEnd();
  }
}
function WebhookEventsComponent_ng_container_0_button_21_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const n_r5 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r5);
  }
}
function WebhookEventsComponent_ng_container_0_button_21_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const event_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.returnProjectName(event_r4.projectFlow) || "\u2014", " ");
  }
}
function WebhookEventsComponent_ng_container_0_button_21_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("t-ok", ctx_r1.httpStatusClass(event_r4.response.httpStatus) === "ok")("t-fail", ctx_r1.httpStatusClass(event_r4.response.httpStatus) === "fail");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", event_r4.response.httpStatus, " ");
  }
}
function WebhookEventsComponent_ng_container_0_button_21_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", event_r4.response.latencyMs, " ms ");
  }
}
function WebhookEventsComponent_ng_container_0_button_21_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275element(1, "mat-icon", 32);
    \u0275\u0275text(2, " HMAC ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r6 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("title", t_r6("webhooks.signing.hmac_signed"));
  }
}
function WebhookEventsComponent_ng_container_0_button_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function WebhookEventsComponent_ng_container_0_button_21_Template_button_click_0_listener() {
      const event_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectedWebhookEvent(event_r4));
    });
    \u0275\u0275elementStart(1, "div", 21);
    \u0275\u0275element(2, "span", 22);
    \u0275\u0275elementStart(3, "span", 23);
    \u0275\u0275template(4, WebhookEventsComponent_ng_container_0_button_21_ng_container_4_Template, 2, 1, "ng-container", 16)(5, WebhookEventsComponent_ng_container_0_button_21_ng_container_5_Template, 2, 1, "ng-container", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 24);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 8);
    \u0275\u0275template(9, WebhookEventsComponent_ng_container_0_button_21_span_9_Template, 2, 5, "span", 25)(10, WebhookEventsComponent_ng_container_0_button_21_span_10_Template, 2, 1, "span", 26)(11, WebhookEventsComponent_ng_container_0_button_21_span_11_Template, 3, 1, "span", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 28);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const event_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", (ctx_r1.eventSelected == null ? null : ctx_r1.eventSelected._id) === event_r4._id);
    \u0275\u0275advance();
    \u0275\u0275property("title", (event_r4.projectFlow == null ? null : event_r4.projectFlow.project == null ? null : event_r4.projectFlow.project.name) || ctx_r1.returnProjectName(event_r4.projectFlow) || "\u2014");
    \u0275\u0275advance();
    \u0275\u0275classProp("ok", (event_r4.response == null ? null : event_r4.response.status) === "success")("fail", (event_r4.response == null ? null : event_r4.response.status) === "fail");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", event_r4.projectFlow == null ? null : event_r4.projectFlow.project == null ? null : event_r4.projectFlow.project.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !(event_r4.projectFlow == null ? null : event_r4.projectFlow.project == null ? null : event_r4.projectFlow.project.name));
    \u0275\u0275advance();
    \u0275\u0275property("title", event_r4.type);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(event_r4.type);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (event_r4.response == null ? null : event_r4.response.httpStatus) != null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (event_r4.response == null ? null : event_r4.response.latencyMs) != null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r4.signed === true);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 15, event_r4.sentAt, "short"));
  }
}
function WebhookEventsComponent_ng_container_0_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r6("webhooks.details.not_events"), " ");
  }
}
function WebhookEventsComponent_ng_container_0_div_23_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const size_r8 = ctx.$implicit;
    \u0275\u0275property("value", size_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(size_r8);
  }
}
function WebhookEventsComponent_ng_container_0_div_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "label", 35)(2, "select", 36);
    \u0275\u0275listener("change", function WebhookEventsComponent_ng_container_0_div_23_Template_select_change_2_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPageSizeChange(+$event.target.value));
    });
    \u0275\u0275repeaterCreate(3, WebhookEventsComponent_ng_container_0_div_23_For_4_Template, 2, 2, "option", 37, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "mat-paginator", 38);
    \u0275\u0275listener("page", function WebhookEventsComponent_ng_container_0_div_23_Template_mat_paginator_page_5_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPaginatorEvent($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.paginatorData.pageSize);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.pageSizeOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("length", ctx_r1.paginatorData.length)("pageIndex", ctx_r1.paginatorData.pageIndex)("pageSize", ctx_r1.paginatorData.pageSize)("hidePageSize", true);
  }
}
function WebhookEventsComponent_ng_container_0_ng_container_25_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58)(1, "div", 59)(2, "span", 60);
    \u0275\u0275text(3, "X-Verifik-Event-Id");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "code", 61);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 62);
    \u0275\u0275listener("click", function WebhookEventsComponent_ng_container_0_ng_container_25_div_9_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyToClipboard(ctx_r1.eventSelected.eventId));
    });
    \u0275\u0275element(7, "mat-icon", 63);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r6 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.eventSelected.eventId);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r6("webhooks.events.copy_event_id"));
  }
}
function WebhookEventsComponent_ng_container_0_ng_container_25_span_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 64);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("ok", ctx_r1.httpStatusClass(ctx_r1.eventSelected.response.httpStatus) === "ok")("fail", ctx_r1.httpStatusClass(ctx_r1.eventSelected.response.httpStatus) === "fail");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" HTTP ", ctx_r1.eventSelected.response.httpStatus, " ");
  }
}
function WebhookEventsComponent_ng_container_0_ng_container_25_span_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 64);
    \u0275\u0275element(1, "mat-icon", 65);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.eventSelected.response.latencyMs, " ms ");
  }
}
function WebhookEventsComponent_ng_container_0_ng_container_25_span_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 66);
    \u0275\u0275element(1, "mat-icon", 67);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r6 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r6("webhooks.signing.hmac_signed"), " ");
  }
}
function WebhookEventsComponent_ng_container_0_ng_container_25_span_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.eventSelected.response.errorCode, " ");
  }
}
function WebhookEventsComponent_ng_container_0_ng_container_25_pre_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 57);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "json");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r1.eventSelected.response.body));
  }
}
function WebhookEventsComponent_ng_container_0_ng_container_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 39)(2, "div", 40)(3, "span", 41);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 42);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 43);
    \u0275\u0275listener("click", function WebhookEventsComponent_ng_container_0_ng_container_25_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.resend(ctx_r1.eventSelected._id));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, WebhookEventsComponent_ng_container_0_ng_container_25_div_9_Template, 8, 2, "div", 44);
    \u0275\u0275elementStart(10, "div", 45)(11, "h3", 46);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 47);
    \u0275\u0275listener("click", function WebhookEventsComponent_ng_container_0_ng_container_25_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyToClipboard(ctx_r1.eventSelected.response));
    });
    \u0275\u0275element(14, "mat-icon", 48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 49)(16, "span", 50);
    \u0275\u0275element(17, "mat-icon", 51);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, WebhookEventsComponent_ng_container_0_ng_container_25_span_19_Template, 2, 5, "span", 52)(20, WebhookEventsComponent_ng_container_0_ng_container_25_span_20_Template, 3, 1, "span", 53)(21, WebhookEventsComponent_ng_container_0_ng_container_25_span_21_Template, 3, 1, "span", 54)(22, WebhookEventsComponent_ng_container_0_ng_container_25_span_22_Template, 2, 1, "span", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, WebhookEventsComponent_ng_container_0_ng_container_25_pre_23_Template, 3, 3, "pre", 56);
    \u0275\u0275elementStart(24, "div", 45)(25, "h3", 46);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 47);
    \u0275\u0275listener("click", function WebhookEventsComponent_ng_container_0_ng_container_25_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyToClipboard(ctx_r1.eventSelected.body));
    });
    \u0275\u0275element(28, "mat-icon", 48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "pre", 57);
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "json");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((ctx_r1.eventSelected.projectFlow == null ? null : ctx_r1.eventSelected.projectFlow.project == null ? null : ctx_r1.eventSelected.projectFlow.project.name) || ctx_r1.returnProjectName(ctx_r1.eventSelected.projectFlow) || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.eventSelected.type);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r6("webhooks.details.resend"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.eventSelected.eventId);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r6("webhooks.details.response"));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.eventSelected.response);
    \u0275\u0275attribute("aria-label", t_r6("webhooks.details.copy_response"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("ok", (ctx_r1.eventSelected.response == null ? null : ctx_r1.eventSelected.response.status) === "success")("fail", (ctx_r1.eventSelected.response == null ? null : ctx_r1.eventSelected.response.status) === "fail");
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", (ctx_r1.eventSelected.response == null ? null : ctx_r1.eventSelected.response.status) === "fail" ? "heroicons_outline:x-circle" : "heroicons_outline:check-circle");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (ctx_r1.eventSelected.response == null ? null : ctx_r1.eventSelected.response.status) === "success" ? t_r6("webhooks.details.success") : t_r6("webhooks.details.failed"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r1.eventSelected.response == null ? null : ctx_r1.eventSelected.response.httpStatus) != null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r1.eventSelected.response == null ? null : ctx_r1.eventSelected.response.latencyMs) != null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.eventSelected.signed === true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.eventSelected.response == null ? null : ctx_r1.eventSelected.response.errorCode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.eventSelected.response == null ? null : ctx_r1.eventSelected.response.body);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r6("webhooks.details.request"));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.eventSelected.body);
    \u0275\u0275attribute("aria-label", t_r6("webhooks.details.copy_request"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(31, 22, ctx_r1.eventSelected.body));
  }
}
function WebhookEventsComponent_ng_container_0_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r6("webhooks.details.select_event"), " ");
  }
}
function WebhookEventsComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "button", 4);
    \u0275\u0275listener("click", function WebhookEventsComponent_ng_container_0_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectFilter(void 0));
    });
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 4);
    \u0275\u0275listener("click", function WebhookEventsComponent_ng_container_0_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectFilter("success"));
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 4);
    \u0275\u0275listener("click", function WebhookEventsComponent_ng_container_0_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectFilter("fail"));
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 5)(11, "span", 6);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 7);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 8);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 9);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 10);
    \u0275\u0275template(20, WebhookEventsComponent_ng_container_0_div_20_Template, 2, 0, "div", 11)(21, WebhookEventsComponent_ng_container_0_button_21_Template, 15, 18, "button", 12)(22, WebhookEventsComponent_ng_container_0_div_22_Template, 2, 1, "div", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, WebhookEventsComponent_ng_container_0_div_23_Template, 6, 5, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 15);
    \u0275\u0275template(25, WebhookEventsComponent_ng_container_0_ng_container_25_Template, 32, 24, "ng-container", 16)(26, WebhookEventsComponent_ng_container_0_div_26_Template, 2, 1, "div", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r1.filterSelected === void 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r6("webhooks.details.all"), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.filterSelected === "success");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r6("webhooks.details.success"), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.filterSelected === "fail");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r6("webhooks.details.failed"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r6("webhooks.details.project_name"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r6("webhooks.details.webhook_type"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r6("webhooks.events.delivery_col"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r6("webhooks.events.sent"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.searching);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.eventsData);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.searching && !(ctx_r1.eventsData == null ? null : ctx_r1.eventsData.length));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.paginatorData.length > ctx_r1.paginatorData.pageSize || ctx_r1.paginatorData.length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.eventSelected);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.eventSelected);
  }
}
var WebhookEventsComponent = class _WebhookEventsComponent {
  constructor() {
    this._service = inject(WebhooksService);
    this._splash = inject(FuseSplashScreenService);
    this._cdr = inject(ChangeDetectorRef);
    this._clipboard = inject(Clipboard);
    this._snack = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this.webhookId = "";
    this.appRegistrationId = "";
    this.projectFlowFilter = "";
    this._destroyed = new Subject();
    this._initialEventsProvided = false;
    this.eventsData = [];
    this.searching = false;
    this.projectFlows = [];
    this.pageSizeOptions = [10, 20, 50];
    this.paginatorData = {
      length: 0,
      pageIndex: 0,
      pageSize: 10,
      lastPage: 0
    };
  }
  /** Initial events from parent */
  set initialEvents(value) {
    this.eventsData = value ? [...value] : [];
    this._initialEventsProvided = !!value;
    this._cdr.markForCheck();
  }
  set initialPaginator(meta) {
    if (!meta)
      return;
    this.paginatorData.length = meta.total ?? 0;
    this.paginatorData.lastPage = meta.pages ?? 0;
    if (meta.limit)
      this.paginatorData.pageSize = meta.limit;
    this._cdr.markForCheck();
  }
  ngOnChanges(changes) {
    const pf = changes["projectFlowFilter"];
    if (pf && !pf.firstChange && this._hasFilterId()) {
      this.eventSelected = void 0;
      this.paginatorData.pageIndex = 0;
      this._searchEvents();
    }
  }
  ngOnInit() {
    this._service.getProjectFlows().subscribe({
      next: (result) => {
        this.projectFlows = result.data || [];
        this._cdr.markForCheck();
      },
      error: () => {
      }
    });
    if (!this._initialEventsProvided && this._hasFilterId()) {
      this._searchEvents();
    }
  }
  _hasFilterId() {
    return !!(this.webhookId || this.appRegistrationId);
  }
  /** Reloads the current page of events — used by callers that just triggered a new event (e.g. a status override). */
  refresh() {
    if (!this._hasFilterId())
      return;
    this.eventSelected = void 0;
    this.paginatorData.pageIndex = 0;
    this._searchEvents();
  }
  ngOnDestroy() {
    this._destroyed.next();
    this._destroyed.complete();
  }
  returnProjectName(projectFlow) {
    const id = typeof projectFlow === "string" ? projectFlow : projectFlow?._id;
    if (!id || !this.projectFlows.length)
      return null;
    const current = this.projectFlows.find((e) => e._id === id);
    return current?.project?.name ?? null;
  }
  httpStatusClass(status) {
    if (typeof status !== "number")
      return "neutral";
    if (status >= 200 && status < 300)
      return "ok";
    if (status >= 400)
      return "fail";
    return "neutral";
  }
  selectFilter(filter) {
    this.filterSelected = filter;
    this.eventSelected = void 0;
    this.paginatorData.pageIndex = 0;
    this._searchEvents();
  }
  selectedWebhookEvent(ev) {
    this.eventSelected = ev;
    this._cdr.markForCheck();
  }
  onPaginatorEvent(ev) {
    if (ev.pageSize === this.paginatorData.pageSize && ev.pageIndex >= this.paginatorData.lastPage) {
      return;
    }
    this.paginatorData.pageSize = ev.pageSize;
    if (ev.pageSize === this.paginatorData.pageSize) {
      this.paginatorData.pageIndex = ev.pageIndex;
    } else {
      this.paginatorData.pageIndex = 0;
    }
    this._searchEvents();
  }
  onPageSizeChange(pageSize) {
    if (!pageSize || pageSize === this.paginatorData.pageSize)
      return;
    this.paginatorData.pageSize = pageSize;
    this.paginatorData.pageIndex = 0;
    this._searchEvents();
  }
  copyToClipboard(value) {
    if (value === void 0 || value === null)
      return;
    const text = typeof value === "string" ? value : JSON.stringify(value, null, 2);
    this._clipboard.copy(text);
    this._snack.open(this._transloco.translate("webhooks.details.copied"), void 0, { duration: 2e3 });
  }
  resend(webhookEventId) {
    this._splash.show();
    const t0 = Date.now();
    this._service.resendWebhookEvent(webhookEventId).subscribe({
      next: (response) => {
        if (response.data) {
          this.eventsData = [response.data, ...this.eventsData];
        }
        this._closeSplash(t0);
      },
      error: () => this._closeSplash(t0)
    });
  }
  _closeSplash(start) {
    const wait = Math.max(0, 1e3 - (Date.now() - start));
    setTimeout(() => {
      this._splash.hide();
      this._cdr.markForCheck();
    }, wait);
  }
  _searchEvents() {
    if (!this._hasFilterId())
      return;
    this.searching = true;
    this._cdr.markForCheck();
    const query = {
      page: this.paginatorData.pageIndex + 1,
      perPage: this.paginatorData.pageSize,
      sort: "-createdAt"
    };
    if (this.webhookId) {
      query["where_webhook"] = this.webhookId;
    } else if (this.appRegistrationId) {
      query["where_appRegistration"] = this.appRegistrationId;
    }
    if (this.filterSelected)
      query["where_response.status"] = this.filterSelected;
    if (this.projectFlowFilter)
      query["where_projectFlow"] = this.projectFlowFilter;
    this._service.getEvents(query).subscribe({
      next: (response) => {
        this.eventsData = response.data || [];
        this.paginatorData.length = response.total ?? 0;
        this.paginatorData.pageIndex = (response.page ?? 1) - 1;
        this.paginatorData.lastPage = response.pages ?? 0;
        this.searching = false;
        this._cdr.markForCheck();
      },
      error: () => {
        this.searching = false;
        this._cdr.markForCheck();
      }
    });
  }
  static {
    this.\u0275fac = function WebhookEventsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WebhookEventsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WebhookEventsComponent, selectors: [["webhook-events"]], inputs: { webhookId: "webhookId", appRegistrationId: "appRegistrationId", initialEvents: "initialEvents", initialPaginator: "initialPaginator", projectFlowFilter: "projectFlowFilter" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "events-shell"], [1, "events-pane", "list-pane"], ["role", "tablist", 1, "segmented"], ["type", "button", "role", "tab", 1, "seg-btn", 3, "click"], [1, "table-head"], [1, "col-project"], [1, "col-type", "hide-sm"], [1, "col-telemetry", "hide-sm"], [1, "col-date", "hide-sm"], [1, "table-body-wrap"], ["class", "loading-overlay", 4, "ngIf"], ["type", "button", "class", "event-row", 3, "selected", "click", 4, "ngFor", "ngForOf"], ["class", "empty-banner", 4, "ngIf"], ["class", "flex flex-wrap items-center justify-end gap-3", 4, "ngIf"], [1, "events-pane", "detail-pane"], [4, "ngIf"], ["class", "detail-empty", 4, "ngIf"], [1, "loading-overlay"], ["diameter", "36", "mode", "indeterminate"], ["type", "button", 1, "event-row", 3, "click"], [1, "col-project", 3, "title"], [1, "status-dot"], [1, "proj-name"], [1, "col-type", "hide-sm", 3, "title"], ["class", "t-badge", 3, "t-ok", "t-fail", 4, "ngIf"], ["class", "t-badge t-neutral", 4, "ngIf"], ["class", "t-badge t-hmac", 3, "title", 4, "ngIf"], [1, "col-date", "hide-sm", "muted-xs"], [1, "t-badge"], [1, "t-badge", "t-neutral"], [1, "t-badge", "t-hmac", 3, "title"], ["svgIcon", "heroicons_outline:shield-check", 1, "t-hmac-ic"], [1, "empty-banner"], [1, "flex", "flex-wrap", "items-center", "justify-end", "gap-3"], [1, "flex", "items-center", "gap-2", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "rounded-lg", "border", "border-stone-200", "bg-white", "px-2", "py-1", "text-sm", "text-stone-800", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", 3, "change", "value"], [3, "value"], [1, "paginator", 3, "page", "length", "pageIndex", "pageSize", "hidePageSize"], [1, "detail-header"], [1, "detail-titles"], [1, "detail-project"], [1, "detail-type", "mono-xs"], ["type", "button", 1, "btn-resend", 3, "click"], ["class", "event-id-strip", 4, "ngIf"], [1, "detail-section-head"], [1, "detail-section-title"], ["type", "button", "mat-icon-button", "", 1, "btn-copy", 3, "click", "disabled"], ["svgIcon", "heroicons_outline:clipboard-document", 1, "copy-ic"], [1, "pill-row"], [1, "status-pill"], [1, "pill-icon", 3, "svgIcon"], ["class", "status-pill mono-num", 3, "ok", "fail", 4, "ngIf"], ["class", "status-pill mono-num", 4, "ngIf"], ["class", "status-pill signed", 4, "ngIf"], ["class", "status-pill fail mono-num", 4, "ngIf"], ["class", "code-block", 4, "ngIf"], [1, "code-block"], [1, "event-id-strip"], [1, "event-id-meta"], [1, "event-id-label"], [1, "event-id-val"], ["type", "button", 1, "btn-copy-sm", 3, "click"], ["svgIcon", "heroicons_outline:clipboard-document"], [1, "status-pill", "mono-num"], ["svgIcon", "heroicons_outline:clock", 1, "pill-icon"], [1, "status-pill", "signed"], ["svgIcon", "heroicons_outline:shield-check", 1, "pill-icon"], [1, "status-pill", "fail", "mono-num"], [1, "detail-empty"]], template: function WebhookEventsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, WebhookEventsComponent_ng_container_0_Template, 27, 19, "ng-container", 0);
      }
    }, dependencies: [
      ClipboardModule,
      CommonModule,
      NgForOf,
      NgIf,
      JsonPipe,
      DatePipe,
      TranslocoModule,
      TranslocoDirective,
      MatButtonModule,
      MatIconButton,
      MatIconModule,
      MatIcon,
      MatPaginatorModule,
      MatPaginator,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule
    ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n  overflow: hidden;\n}\n.events-shell[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 0;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 14px;\n  overflow: hidden;\n  background: #fff;\n  min-height: 420px;\n  width: 100%;\n  box-sizing: border-box;\n}\n@media (min-width: 960px) {\n  .events-shell[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);\n  }\n}\n.events-pane[_ngcontent-%COMP%] {\n  min-height: 320px;\n}\n.list-pane[_ngcontent-%COMP%] {\n  border-bottom: 1px solid rgb(243, 244, 246);\n  display: flex;\n  flex-direction: column;\n}\n@media (min-width: 960px) {\n  .list-pane[_ngcontent-%COMP%] {\n    border-bottom: none;\n    border-right: 1px solid rgb(243, 244, 246);\n  }\n}\n.segmented[_ngcontent-%COMP%] {\n  display: flex;\n  padding: 0.65rem 0.75rem;\n  gap: 0.35rem;\n  background: rgb(249, 250, 251);\n  border-bottom: 1px solid rgb(243, 244, 246);\n}\n.seg-btn[_ngcontent-%COMP%] {\n  flex: 1;\n  border: 1px solid transparent;\n  background: transparent;\n  border-radius: 10px;\n  padding: 0.45rem 0.5rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: rgb(107, 114, 128);\n  cursor: pointer;\n  transition:\n    background 0.15s ease,\n    color 0.15s ease,\n    border-color 0.15s ease;\n}\n.seg-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(17, 24, 39);\n  background: rgb(243, 244, 246);\n}\n.seg-btn.active[_ngcontent-%COMP%] {\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border-color: rgb(229, 231, 235);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n}\n@media (max-width: 639px) {\n  .table-head[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .event-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr !important;\n  }\n}\n.table-head[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr 140px 92px;\n  gap: 0.5rem;\n  padding: 0.5rem 0.85rem;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: rgb(156, 163, 175);\n  border-bottom: 1px solid rgb(243, 244, 246);\n}\n.table-body-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 1;\n  overflow-y: auto;\n  max-height: 440px;\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: rgba(255, 255, 255, 0.72);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2;\n}\n.event-row[_ngcontent-%COMP%] {\n  width: 100%;\n  display: grid;\n  grid-template-columns: 1fr 1fr 140px 92px;\n  gap: 0.5rem;\n  align-items: center;\n  padding: 0.55rem 0.85rem;\n  border: none;\n  border-bottom: 1px solid rgb(249, 250, 251);\n  background: #fff;\n  text-align: left;\n  cursor: pointer;\n  transition: background 0.12s ease;\n}\n.event-row[_ngcontent-%COMP%]:hover {\n  background: rgb(249, 250, 251);\n}\n.event-row.selected[_ngcontent-%COMP%] {\n  background: rgb(239, 246, 255);\n}\n.col-project[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n}\n.status-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 999px;\n  flex-shrink: 0;\n  background: rgb(209, 213, 219);\n}\n.status-dot.ok[_ngcontent-%COMP%] {\n  background: rgb(34, 197, 94);\n}\n.status-dot.fail[_ngcontent-%COMP%] {\n  background: rgb(239, 68, 68);\n}\n.proj-name[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(17, 24, 39);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.col-type[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.73rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  min-width: 0;\n}\n.col-telemetry[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.25rem;\n  min-width: 0;\n}\n.t-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.18rem;\n  padding: 0.12rem 0.38rem;\n  border-radius: 6px;\n  font-size: 0.65rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  line-height: 1.3;\n  border: 1px solid rgb(226, 232, 240);\n  background: rgb(248, 250, 252);\n  color: rgb(71, 85, 105);\n}\n.t-ok[_ngcontent-%COMP%] {\n  background: rgb(240, 253, 244);\n  border-color: rgb(187, 247, 208);\n  color: rgb(22, 101, 52);\n}\n.t-fail[_ngcontent-%COMP%] {\n  background: rgb(254, 242, 242);\n  border-color: rgb(254, 202, 202);\n  color: rgb(185, 28, 28);\n}\n.t-neutral[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.t-hmac[_ngcontent-%COMP%] {\n  background: rgb(239, 246, 255);\n  border-color: rgb(191, 219, 254);\n  color: rgb(29, 78, 216);\n}\n.t-hmac-ic[_ngcontent-%COMP%] {\n  width: 11px;\n  height: 11px;\n  font-size: 11px;\n}\n.mono-xs[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.75rem;\n}\n.mono-num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n.muted-xs[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: rgb(107, 114, 128);\n}\n.hide-sm[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (min-width: 640px) {\n  .hide-sm[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .col-telemetry.hide-sm[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .table-head[_ngcontent-%COMP%], \n   .event-row[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr) 150px 88px;\n  }\n}\n.empty-banner[_ngcontent-%COMP%] {\n  margin: 1.5rem;\n  padding: 0.75rem 1rem;\n  border-radius: 12px;\n  background: rgb(248, 250, 252);\n  border: 1px dashed rgb(203, 213, 225);\n  color: rgb(100, 116, 139);\n  font-size: 0.8125rem;\n  font-weight: 500;\n  text-align: center;\n}\n.paginator[_ngcontent-%COMP%] {\n  border-top: 1px solid rgb(243, 244, 246);\n  background: rgb(249, 250, 251);\n}\n.detail-pane[_ngcontent-%COMP%] {\n  padding: 1rem 1.1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  background: rgb(252, 252, 252);\n}\n.detail-empty[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(156, 163, 175);\n  font-size: 0.875rem;\n  font-weight: 500;\n  padding: 2rem;\n  text-align: center;\n}\n.detail-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.detail-titles[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n  min-width: 0;\n}\n.detail-project[_ngcontent-%COMP%] {\n  font-weight: 650;\n  font-size: 0.9375rem;\n  color: rgb(17, 24, 39);\n}\n.detail-type[_ngcontent-%COMP%] {\n  color: rgb(107, 114, 128);\n  word-break: break-all;\n}\n.btn-resend[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  border: none;\n  border-radius: 10px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.45rem 0.85rem;\n  cursor: pointer;\n}\n.btn-resend[_ngcontent-%COMP%]:hover {\n  background: rgb(29, 78, 216);\n}\n.event-id-strip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  padding: 0.48rem 0.65rem;\n  border-radius: 10px;\n  border: 1px solid rgb(226, 232, 240);\n  background: rgb(248, 250, 252);\n}\n.event-id-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.1rem;\n  min-width: 0;\n}\n.event-id-label[_ngcontent-%COMP%] {\n  font-size: 0.625rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: rgb(100, 116, 139);\n}\n.event-id-val[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.72rem;\n  color: rgb(30, 41, 59);\n  word-break: break-all;\n}\n.btn-copy-sm[_ngcontent-%COMP%] {\n  border: 1px solid rgb(226, 232, 240);\n  background: #fff;\n  color: rgb(71, 85, 105);\n  border-radius: 8px;\n  width: 30px;\n  height: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.btn-copy-sm[_ngcontent-%COMP%]:hover {\n  border-color: rgb(147, 197, 253);\n  color: rgb(37, 99, 235);\n}\n.btn-copy-sm[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  font-size: 15px;\n}\n.detail-section-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  margin: 0.25rem 0 0;\n}\n.detail-section-head[_ngcontent-%COMP%]   .detail-section-title[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.detail-section-title[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: rgb(107, 114, 128);\n}\n.btn-copy[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 36px;\n  height: 36px;\n  color: rgb(107, 114, 128);\n}\n.btn-copy[_ngcontent-%COMP%]:hover:not(:disabled) {\n  color: rgb(37, 99, 235);\n}\n.copy-ic[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n}\n.pill-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.status-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.3rem 0.6rem;\n  border-radius: 999px;\n  font-size: 0.72rem;\n  font-weight: 600;\n  border: 1px solid rgb(229, 231, 235);\n  background: #fff;\n  color: rgb(51, 65, 85);\n}\n.status-pill.ok[_ngcontent-%COMP%] {\n  border-color: rgb(187, 247, 208);\n  background: rgb(240, 253, 244);\n  color: rgb(22, 101, 52);\n}\n.status-pill.fail[_ngcontent-%COMP%] {\n  border-color: rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(185, 28, 28);\n}\n.status-pill.signed[_ngcontent-%COMP%] {\n  border-color: rgb(191, 219, 254);\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n}\n.pill-icon[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  font-size: 15px;\n}\n.code-block[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0.75rem;\n  border-radius: 12px;\n  border: 1px solid rgb(229, 231, 235);\n  background: rgb(17, 24, 39);\n  color: rgb(243, 244, 246);\n  font-size: 0.7rem;\n  line-height: 1.45;\n  overflow: auto;\n  max-height: 220px;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n.dark[_nghost-%COMP%]   .events-shell[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .events-shell[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n.dark[_nghost-%COMP%]   .list-pane[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .list-pane[_ngcontent-%COMP%] {\n  border-bottom-color: rgb(51, 65, 85);\n}\n@media (min-width: 960px) {\n  .dark[_nghost-%COMP%]   .list-pane[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .list-pane[_ngcontent-%COMP%] {\n    border-right-color: rgb(51, 65, 85);\n  }\n}\n.dark[_nghost-%COMP%]   .segmented[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .segmented[_ngcontent-%COMP%] {\n  background: rgb(15, 23, 42);\n  border-bottom-color: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .seg-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .seg-btn[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .seg-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .seg-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(248, 250, 252);\n  background: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .seg-btn.active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .seg-btn.active[_ngcontent-%COMP%] {\n  background: rgb(30, 41, 59);\n  color: rgb(248, 250, 252);\n  border-color: rgb(71, 85, 105);\n  box-shadow: none;\n}\n.dark[_nghost-%COMP%]   .table-head[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .table-head[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n  border-bottom-color: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .loading-overlay[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .loading-overlay[_ngcontent-%COMP%] {\n  background: rgba(15, 23, 42, 0.75);\n}\n.dark[_nghost-%COMP%]   .event-row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .event-row[_ngcontent-%COMP%] {\n  border-bottom-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n.dark[_nghost-%COMP%]   .event-row[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .event-row[_ngcontent-%COMP%]:hover {\n  background: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .event-row.selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .event-row.selected[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.2);\n}\n.dark[_nghost-%COMP%]   .proj-name[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .proj-name[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .muted-xs[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .muted-xs[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .t-badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .t-badge[_ngcontent-%COMP%] {\n  background: rgba(148, 163, 184, 0.14);\n  border-color: rgb(71, 85, 105);\n  color: rgb(203, 213, 225);\n}\n.dark[_nghost-%COMP%]   .t-ok[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .t-ok[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.16);\n  border-color: rgba(74, 222, 128, 0.4);\n  color: rgb(187, 247, 208);\n}\n.dark[_nghost-%COMP%]   .t-fail[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .t-fail[_ngcontent-%COMP%] {\n  background: rgba(248, 113, 113, 0.14);\n  border-color: rgba(248, 113, 113, 0.4);\n  color: rgb(254, 202, 202);\n}\n.dark[_nghost-%COMP%]   .t-hmac[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .t-hmac[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.24);\n  border-color: rgba(96, 165, 250, 0.45);\n  color: rgb(191, 219, 254);\n}\n.dark[_nghost-%COMP%]   .empty-banner[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-banner[_ngcontent-%COMP%] {\n  background: rgba(30, 41, 59, 0.5);\n  color: rgb(148, 163, 184);\n  border: 1px dashed rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .paginator[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .paginator[_ngcontent-%COMP%] {\n  border-top-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .detail-pane[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .detail-pane[_ngcontent-%COMP%] {\n  background: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .detail-empty[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .detail-empty[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .detail-project[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .detail-project[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .detail-type[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .detail-type[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .btn-resend[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-resend[_ngcontent-%COMP%] {\n  background: rgb(59, 130, 246);\n  color: rgb(255, 255, 255) !important;\n}\n.dark[_nghost-%COMP%]   .btn-resend[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-resend[_ngcontent-%COMP%]:hover {\n  background: rgb(37, 99, 235);\n}\n.dark[_nghost-%COMP%]   .event-id-strip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .event-id-strip[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n.dark[_nghost-%COMP%]   .event-id-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .event-id-label[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .event-id-val[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .event-id-val[_ngcontent-%COMP%] {\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .btn-copy-sm[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-copy-sm[_ngcontent-%COMP%] {\n  border-color: rgb(71, 85, 105);\n  background: rgb(15, 23, 42);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .btn-copy-sm[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-copy-sm[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.5);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .detail-section-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .detail-section-title[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .btn-copy[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-copy[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .btn-copy[_ngcontent-%COMP%]:hover:not(:disabled), .dark   [_nghost-%COMP%]   .btn-copy[_ngcontent-%COMP%]:hover:not(:disabled) {\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .status-pill[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .status-pill[_ngcontent-%COMP%] {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .status-pill.ok[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .status-pill.ok[_ngcontent-%COMP%] {\n  border-color: rgba(74, 222, 128, 0.45);\n  background: rgba(34, 197, 94, 0.14);\n  color: rgb(187, 247, 208);\n}\n.dark[_nghost-%COMP%]   .status-pill.fail[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .status-pill.fail[_ngcontent-%COMP%] {\n  border-color: rgba(248, 113, 113, 0.45);\n  background: rgba(248, 113, 113, 0.12);\n  color: rgb(254, 202, 202);\n}\n.dark[_nghost-%COMP%]   .status-pill.signed[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .status-pill.signed[_ngcontent-%COMP%] {\n  border-color: rgba(96, 165, 250, 0.45);\n  background: rgba(37, 99, 235, 0.22);\n  color: rgb(191, 219, 254);\n}\n.dark[_nghost-%COMP%]   .code-block[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .code-block[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n  color: rgb(226, 232, 240);\n}\n/*# sourceMappingURL=webhook-events.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WebhookEventsComponent, [{
    type: Component,
    args: [{ selector: "webhook-events", standalone: true, imports: [
      ClipboardModule,
      CommonModule,
      TranslocoModule,
      MatButtonModule,
      MatIconModule,
      MatPaginatorModule,
      MatProgressSpinnerModule,
      MatSnackBarModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="events-shell">
        <div class="events-pane list-pane">
            <div class="segmented" role="tablist">
                <button
                    type="button"
                    role="tab"
                    class="seg-btn"
                    [class.active]="filterSelected === undefined"
                    (click)="selectFilter(undefined)"
                >
                    {{ t('webhooks.details.all') }}
                </button>
                <button
                    type="button"
                    role="tab"
                    class="seg-btn"
                    [class.active]="filterSelected === 'success'"
                    (click)="selectFilter('success')"
                >
                    {{ t('webhooks.details.success') }}
                </button>
                <button
                    type="button"
                    role="tab"
                    class="seg-btn"
                    [class.active]="filterSelected === 'fail'"
                    (click)="selectFilter('fail')"
                >
                    {{ t('webhooks.details.failed') }}
                </button>
            </div>

            <div class="table-head">
                <span class="col-project">{{ t('webhooks.details.project_name') }}</span>
                <span class="col-type hide-sm">{{ t('webhooks.details.webhook_type') }}</span>
                <span class="col-telemetry hide-sm">{{ t('webhooks.events.delivery_col') }}</span>
                <span class="col-date hide-sm">{{ t('webhooks.events.sent') }}</span>
            </div>

            <div class="table-body-wrap">
                <div class="loading-overlay" *ngIf="searching">
                    <mat-progress-spinner diameter="36" mode="indeterminate"></mat-progress-spinner>
                </div>

                <button
                    type="button"
                    class="event-row"
                    *ngFor="let event of eventsData"
                    [class.selected]="eventSelected?._id === event._id"
                    (click)="selectedWebhookEvent(event)"
                >
                    <div class="col-project" [title]="event.projectFlow?.project?.name || returnProjectName(event.projectFlow) || '\u2014'">
                        <span
                            class="status-dot"
                            [class.ok]="event.response?.status === 'success'"
                            [class.fail]="event.response?.status === 'fail'"
                        ></span>
                        <span class="proj-name">
                            <ng-container *ngIf="event.projectFlow?.project?.name as n">{{ n }}</ng-container>
                            <ng-container *ngIf="!event.projectFlow?.project?.name">
                                {{ returnProjectName(event.projectFlow) || '\u2014' }}
                            </ng-container>
                        </span>
                    </div>
                    <span class="col-type hide-sm" [title]="event.type">{{ event.type }}</span>
                    <div class="col-telemetry hide-sm">
                        <span
                            *ngIf="event.response?.httpStatus != null"
                            class="t-badge"
                            [class.t-ok]="httpStatusClass(event.response.httpStatus) === 'ok'"
                            [class.t-fail]="httpStatusClass(event.response.httpStatus) === 'fail'"
                        >
                            {{ event.response.httpStatus }}
                        </span>
                        <span *ngIf="event.response?.latencyMs != null" class="t-badge t-neutral">
                            {{ event.response.latencyMs }} ms
                        </span>
                        <span
                            *ngIf="event.signed === true"
                            class="t-badge t-hmac"
                            [title]="t('webhooks.signing.hmac_signed')"
                        >
                            <mat-icon class="t-hmac-ic" svgIcon="heroicons_outline:shield-check"></mat-icon>
                            HMAC
                        </span>
                    </div>
                    <span class="col-date hide-sm muted-xs">{{ event.sentAt | date : 'short' }}</span>
                </button>

                <div class="empty-banner" *ngIf="!searching && !eventsData?.length">
                    {{ t('webhooks.details.not_events') }}
                </div>
            </div>

            <div
                *ngIf="paginatorData.length > paginatorData.pageSize || paginatorData.length > 0"
                class="flex flex-wrap items-center justify-end gap-3"
            >
                <label class="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
                    <select
                        class="rounded-lg border border-stone-200 bg-white px-2 py-1 text-sm text-stone-800 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200"
                        [value]="paginatorData.pageSize"
                        (change)="onPageSizeChange(+$any($event.target).value)"
                    >
                        @for (size of pageSizeOptions; track size) {
                            <option [value]="size">{{ size }}</option>
                        }
                    </select>
                </label>
                <mat-paginator
                    class="paginator"
                    (page)="onPaginatorEvent($event)"
                    [length]="paginatorData.length"
                    [pageIndex]="paginatorData.pageIndex"
                    [pageSize]="paginatorData.pageSize"
                    [hidePageSize]="true"
                ></mat-paginator>
            </div>
        </div>

        <div class="events-pane detail-pane">
            <ng-container *ngIf="eventSelected">
                <div class="detail-header">
                    <div class="detail-titles">
                        <span class="detail-project">{{ eventSelected.projectFlow?.project?.name || returnProjectName(eventSelected.projectFlow) || '\u2014' }}</span>
                        <span class="detail-type mono-xs">{{ eventSelected.type }}</span>
                    </div>
                    <button type="button" class="btn-resend" (click)="resend(eventSelected._id)">{{ t('webhooks.details.resend') }}</button>
                </div>

                <div class="event-id-strip" *ngIf="eventSelected.eventId">
                    <div class="event-id-meta">
                        <span class="event-id-label">X-Verifik-Event-Id</span>
                        <code class="event-id-val">{{ eventSelected.eventId }}</code>
                    </div>
                    <button
                        type="button"
                        class="btn-copy-sm"
                        (click)="copyToClipboard(eventSelected.eventId)"
                        [attr.aria-label]="t('webhooks.events.copy_event_id')"
                    >
                        <mat-icon svgIcon="heroicons_outline:clipboard-document"></mat-icon>
                    </button>
                </div>

                <div class="detail-section-head">
                    <h3 class="detail-section-title">{{ t('webhooks.details.response') }}</h3>
                    <button
                        type="button"
                        class="btn-copy"
                        mat-icon-button
                        [disabled]="!eventSelected.response"
                        (click)="copyToClipboard(eventSelected.response)"
                        [attr.aria-label]="t('webhooks.details.copy_response')"
                    >
                        <mat-icon svgIcon="heroicons_outline:clipboard-document" class="copy-ic"></mat-icon>
                    </button>
                </div>
                <div class="pill-row">
                    <span class="status-pill" [class.ok]="eventSelected.response?.status === 'success'" [class.fail]="eventSelected.response?.status === 'fail'">
                        <mat-icon class="pill-icon" [svgIcon]="eventSelected.response?.status === 'fail' ? 'heroicons_outline:x-circle' : 'heroicons_outline:check-circle'"></mat-icon>
                        {{ eventSelected.response?.status === 'success' ? t('webhooks.details.success') : t('webhooks.details.failed') }}
                    </span>

                    <span
                        *ngIf="eventSelected.response?.httpStatus != null"
                        class="status-pill mono-num"
                        [class.ok]="httpStatusClass(eventSelected.response.httpStatus) === 'ok'"
                        [class.fail]="httpStatusClass(eventSelected.response.httpStatus) === 'fail'"
                    >
                        HTTP {{ eventSelected.response.httpStatus }}
                    </span>

                    <span *ngIf="eventSelected.response?.latencyMs != null" class="status-pill mono-num">
                        <mat-icon class="pill-icon" svgIcon="heroicons_outline:clock"></mat-icon>
                        {{ eventSelected.response.latencyMs }} ms
                    </span>

                    <span *ngIf="eventSelected.signed === true" class="status-pill signed">
                        <mat-icon class="pill-icon" svgIcon="heroicons_outline:shield-check"></mat-icon>
                        {{ t('webhooks.signing.hmac_signed') }}
                    </span>

                    <span *ngIf="eventSelected.response?.errorCode" class="status-pill fail mono-num">
                        {{ eventSelected.response.errorCode }}
                    </span>
                </div>
                <pre *ngIf="eventSelected.response?.body" class="code-block">{{ eventSelected.response.body | json }}</pre>

                <div class="detail-section-head">
                    <h3 class="detail-section-title">{{ t('webhooks.details.request') }}</h3>
                    <button
                        type="button"
                        class="btn-copy"
                        mat-icon-button
                        [disabled]="!eventSelected.body"
                        (click)="copyToClipboard(eventSelected.body)"
                        [attr.aria-label]="t('webhooks.details.copy_request')"
                    >
                        <mat-icon svgIcon="heroicons_outline:clipboard-document" class="copy-ic"></mat-icon>
                    </button>
                </div>
                <pre class="code-block">{{ eventSelected.body | json }}</pre>
            </ng-container>

            <div class="detail-empty" *ngIf="!eventSelected">
                {{ t('webhooks.details.select_event') }}
            </div>
        </div>
    </div>
</ng-container>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-monitor/webhooks/webhook-events.component.scss */\n:host {\n  display: block;\n  min-width: 0;\n  overflow: hidden;\n}\n.events-shell {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 0;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 14px;\n  overflow: hidden;\n  background: #fff;\n  min-height: 420px;\n  width: 100%;\n  box-sizing: border-box;\n}\n@media (min-width: 960px) {\n  .events-shell {\n    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);\n  }\n}\n.events-pane {\n  min-height: 320px;\n}\n.list-pane {\n  border-bottom: 1px solid rgb(243, 244, 246);\n  display: flex;\n  flex-direction: column;\n}\n@media (min-width: 960px) {\n  .list-pane {\n    border-bottom: none;\n    border-right: 1px solid rgb(243, 244, 246);\n  }\n}\n.segmented {\n  display: flex;\n  padding: 0.65rem 0.75rem;\n  gap: 0.35rem;\n  background: rgb(249, 250, 251);\n  border-bottom: 1px solid rgb(243, 244, 246);\n}\n.seg-btn {\n  flex: 1;\n  border: 1px solid transparent;\n  background: transparent;\n  border-radius: 10px;\n  padding: 0.45rem 0.5rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: rgb(107, 114, 128);\n  cursor: pointer;\n  transition:\n    background 0.15s ease,\n    color 0.15s ease,\n    border-color 0.15s ease;\n}\n.seg-btn:hover {\n  color: rgb(17, 24, 39);\n  background: rgb(243, 244, 246);\n}\n.seg-btn.active {\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border-color: rgb(229, 231, 235);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n}\n@media (max-width: 639px) {\n  .table-head {\n    display: none;\n  }\n  .event-row {\n    grid-template-columns: 1fr !important;\n  }\n}\n.table-head {\n  display: grid;\n  grid-template-columns: 1fr 1fr 140px 92px;\n  gap: 0.5rem;\n  padding: 0.5rem 0.85rem;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: rgb(156, 163, 175);\n  border-bottom: 1px solid rgb(243, 244, 246);\n}\n.table-body-wrap {\n  position: relative;\n  flex: 1;\n  overflow-y: auto;\n  max-height: 440px;\n}\n.loading-overlay {\n  position: absolute;\n  inset: 0;\n  background: rgba(255, 255, 255, 0.72);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2;\n}\n.event-row {\n  width: 100%;\n  display: grid;\n  grid-template-columns: 1fr 1fr 140px 92px;\n  gap: 0.5rem;\n  align-items: center;\n  padding: 0.55rem 0.85rem;\n  border: none;\n  border-bottom: 1px solid rgb(249, 250, 251);\n  background: #fff;\n  text-align: left;\n  cursor: pointer;\n  transition: background 0.12s ease;\n}\n.event-row:hover {\n  background: rgb(249, 250, 251);\n}\n.event-row.selected {\n  background: rgb(239, 246, 255);\n}\n.col-project {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n}\n.status-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 999px;\n  flex-shrink: 0;\n  background: rgb(209, 213, 219);\n}\n.status-dot.ok {\n  background: rgb(34, 197, 94);\n}\n.status-dot.fail {\n  background: rgb(239, 68, 68);\n}\n.proj-name {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(17, 24, 39);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.col-type {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.73rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  min-width: 0;\n}\n.col-telemetry {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.25rem;\n  min-width: 0;\n}\n.t-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.18rem;\n  padding: 0.12rem 0.38rem;\n  border-radius: 6px;\n  font-size: 0.65rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  line-height: 1.3;\n  border: 1px solid rgb(226, 232, 240);\n  background: rgb(248, 250, 252);\n  color: rgb(71, 85, 105);\n}\n.t-ok {\n  background: rgb(240, 253, 244);\n  border-color: rgb(187, 247, 208);\n  color: rgb(22, 101, 52);\n}\n.t-fail {\n  background: rgb(254, 242, 242);\n  border-color: rgb(254, 202, 202);\n  color: rgb(185, 28, 28);\n}\n.t-neutral {\n  font-weight: 600;\n}\n.t-hmac {\n  background: rgb(239, 246, 255);\n  border-color: rgb(191, 219, 254);\n  color: rgb(29, 78, 216);\n}\n.t-hmac-ic {\n  width: 11px;\n  height: 11px;\n  font-size: 11px;\n}\n.mono-xs {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.75rem;\n}\n.mono-num {\n  font-variant-numeric: tabular-nums;\n}\n.muted-xs {\n  font-size: 0.72rem;\n  color: rgb(107, 114, 128);\n}\n.hide-sm {\n  display: none;\n}\n@media (min-width: 640px) {\n  .hide-sm {\n    display: block;\n  }\n  .col-telemetry.hide-sm {\n    display: flex;\n  }\n  .table-head,\n  .event-row {\n    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr) 150px 88px;\n  }\n}\n.empty-banner {\n  margin: 1.5rem;\n  padding: 0.75rem 1rem;\n  border-radius: 12px;\n  background: rgb(248, 250, 252);\n  border: 1px dashed rgb(203, 213, 225);\n  color: rgb(100, 116, 139);\n  font-size: 0.8125rem;\n  font-weight: 500;\n  text-align: center;\n}\n.paginator {\n  border-top: 1px solid rgb(243, 244, 246);\n  background: rgb(249, 250, 251);\n}\n.detail-pane {\n  padding: 1rem 1.1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  background: rgb(252, 252, 252);\n}\n.detail-empty {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(156, 163, 175);\n  font-size: 0.875rem;\n  font-weight: 500;\n  padding: 2rem;\n  text-align: center;\n}\n.detail-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.detail-titles {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n  min-width: 0;\n}\n.detail-project {\n  font-weight: 650;\n  font-size: 0.9375rem;\n  color: rgb(17, 24, 39);\n}\n.detail-type {\n  color: rgb(107, 114, 128);\n  word-break: break-all;\n}\n.btn-resend {\n  flex-shrink: 0;\n  border: none;\n  border-radius: 10px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.45rem 0.85rem;\n  cursor: pointer;\n}\n.btn-resend:hover {\n  background: rgb(29, 78, 216);\n}\n.event-id-strip {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  padding: 0.48rem 0.65rem;\n  border-radius: 10px;\n  border: 1px solid rgb(226, 232, 240);\n  background: rgb(248, 250, 252);\n}\n.event-id-meta {\n  display: flex;\n  flex-direction: column;\n  gap: 0.1rem;\n  min-width: 0;\n}\n.event-id-label {\n  font-size: 0.625rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: rgb(100, 116, 139);\n}\n.event-id-val {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.72rem;\n  color: rgb(30, 41, 59);\n  word-break: break-all;\n}\n.btn-copy-sm {\n  border: 1px solid rgb(226, 232, 240);\n  background: #fff;\n  color: rgb(71, 85, 105);\n  border-radius: 8px;\n  width: 30px;\n  height: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.btn-copy-sm:hover {\n  border-color: rgb(147, 197, 253);\n  color: rgb(37, 99, 235);\n}\n.btn-copy-sm mat-icon {\n  width: 15px;\n  height: 15px;\n  font-size: 15px;\n}\n.detail-section-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  margin: 0.25rem 0 0;\n}\n.detail-section-head .detail-section-title {\n  margin: 0;\n}\n.detail-section-title {\n  margin: 0.25rem 0 0;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: rgb(107, 114, 128);\n}\n.btn-copy {\n  flex-shrink: 0;\n  width: 36px;\n  height: 36px;\n  color: rgb(107, 114, 128);\n}\n.btn-copy:hover:not(:disabled) {\n  color: rgb(37, 99, 235);\n}\n.copy-ic {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n}\n.pill-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.status-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.3rem 0.6rem;\n  border-radius: 999px;\n  font-size: 0.72rem;\n  font-weight: 600;\n  border: 1px solid rgb(229, 231, 235);\n  background: #fff;\n  color: rgb(51, 65, 85);\n}\n.status-pill.ok {\n  border-color: rgb(187, 247, 208);\n  background: rgb(240, 253, 244);\n  color: rgb(22, 101, 52);\n}\n.status-pill.fail {\n  border-color: rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(185, 28, 28);\n}\n.status-pill.signed {\n  border-color: rgb(191, 219, 254);\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n}\n.pill-icon {\n  width: 15px;\n  height: 15px;\n  font-size: 15px;\n}\n.code-block {\n  margin: 0;\n  padding: 0.75rem;\n  border-radius: 12px;\n  border: 1px solid rgb(229, 231, 235);\n  background: rgb(17, 24, 39);\n  color: rgb(243, 244, 246);\n  font-size: 0.7rem;\n  line-height: 1.45;\n  overflow: auto;\n  max-height: 220px;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n:host-context(.dark) .events-shell {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n:host-context(.dark) .list-pane {\n  border-bottom-color: rgb(51, 65, 85);\n}\n@media (min-width: 960px) {\n  :host-context(.dark) .list-pane {\n    border-right-color: rgb(51, 65, 85);\n  }\n}\n:host-context(.dark) .segmented {\n  background: rgb(15, 23, 42);\n  border-bottom-color: rgb(51, 65, 85);\n}\n:host-context(.dark) .seg-btn {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .seg-btn:hover {\n  color: rgb(248, 250, 252);\n  background: rgb(51, 65, 85);\n}\n:host-context(.dark) .seg-btn.active {\n  background: rgb(30, 41, 59);\n  color: rgb(248, 250, 252);\n  border-color: rgb(71, 85, 105);\n  box-shadow: none;\n}\n:host-context(.dark) .table-head {\n  color: rgb(148, 163, 184);\n  border-bottom-color: rgb(51, 65, 85);\n}\n:host-context(.dark) .loading-overlay {\n  background: rgba(15, 23, 42, 0.75);\n}\n:host-context(.dark) .event-row {\n  border-bottom-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n:host-context(.dark) .event-row:hover {\n  background: rgb(51, 65, 85);\n}\n:host-context(.dark) .event-row.selected {\n  background: rgba(37, 99, 235, 0.2);\n}\n:host-context(.dark) .proj-name {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .muted-xs {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .t-badge {\n  background: rgba(148, 163, 184, 0.14);\n  border-color: rgb(71, 85, 105);\n  color: rgb(203, 213, 225);\n}\n:host-context(.dark) .t-ok {\n  background: rgba(34, 197, 94, 0.16);\n  border-color: rgba(74, 222, 128, 0.4);\n  color: rgb(187, 247, 208);\n}\n:host-context(.dark) .t-fail {\n  background: rgba(248, 113, 113, 0.14);\n  border-color: rgba(248, 113, 113, 0.4);\n  color: rgb(254, 202, 202);\n}\n:host-context(.dark) .t-hmac {\n  background: rgba(37, 99, 235, 0.24);\n  border-color: rgba(96, 165, 250, 0.45);\n  color: rgb(191, 219, 254);\n}\n:host-context(.dark) .empty-banner {\n  background: rgba(30, 41, 59, 0.5);\n  color: rgb(148, 163, 184);\n  border: 1px dashed rgb(51, 65, 85);\n}\n:host-context(.dark) .paginator {\n  border-top-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n:host-context(.dark) .detail-pane {\n  background: rgb(15, 23, 42);\n}\n:host-context(.dark) .detail-empty {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .detail-project {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .detail-type {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .btn-resend {\n  background: rgb(59, 130, 246);\n  color: rgb(255, 255, 255) !important;\n}\n:host-context(.dark) .btn-resend:hover {\n  background: rgb(37, 99, 235);\n}\n:host-context(.dark) .event-id-strip {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n:host-context(.dark) .event-id-label {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .event-id-val {\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .btn-copy-sm {\n  border-color: rgb(71, 85, 105);\n  background: rgb(15, 23, 42);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .btn-copy-sm:hover {\n  border-color: rgba(96, 165, 250, 0.5);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .detail-section-title {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .btn-copy {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .btn-copy:hover:not(:disabled) {\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .status-pill {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .status-pill.ok {\n  border-color: rgba(74, 222, 128, 0.45);\n  background: rgba(34, 197, 94, 0.14);\n  color: rgb(187, 247, 208);\n}\n:host-context(.dark) .status-pill.fail {\n  border-color: rgba(248, 113, 113, 0.45);\n  background: rgba(248, 113, 113, 0.12);\n  color: rgb(254, 202, 202);\n}\n:host-context(.dark) .status-pill.signed {\n  border-color: rgba(96, 165, 250, 0.45);\n  background: rgba(37, 99, 235, 0.22);\n  color: rgb(191, 219, 254);\n}\n:host-context(.dark) .code-block {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n  color: rgb(226, 232, 240);\n}\n/*# sourceMappingURL=webhook-events.component.css.map */\n'] }]
  }], null, { webhookId: [{
    type: Input
  }], appRegistrationId: [{
    type: Input
  }], initialEvents: [{
    type: Input
  }], initialPaginator: [{
    type: Input
  }], projectFlowFilter: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WebhookEventsComponent, { className: "WebhookEventsComponent", filePath: "src/app/modules/smart-monitor/webhooks/webhook-events.component.ts", lineNumber: 41 });
})();

export {
  WebhookEventsComponent
};
//# sourceMappingURL=chunk-TLMN5JMP.js.map
