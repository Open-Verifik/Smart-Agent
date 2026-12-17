import {
  SUPPORT_TICKET_TOPIC_OPTIONS,
  SupportTicketApiPickerComponent,
  SupportTicketService,
  resolveSmartCheckApiDisplayLabel,
  resolveSupportTicketEndpointPrefill,
  supportTicketPriorityBadgeClass,
  supportTicketPriorityDotClass,
  supportTicketStatusBadgeClass,
  supportTicketStatusDotClass,
  ticketCategoryUsesApiPicker,
  ticketSubjectSubtitle
} from "./chunk-EENX6PVO.js";
import {
  SafeHtmlDirective,
  SupportRagService,
  formatSupportMarkdown
} from "./chunk-HYZYFQTO.js";
import {
  AttachmentService
} from "./chunk-ORV4REKF.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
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
  TranslocoModule,
  TranslocoPipe,
  TranslocoService,
  takeUntilDestroyed
} from "./chunk-6OLU52GS.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import "./chunk-YO7LGWMX.js";
import {
  Component,
  DatePipe,
  DestroyRef,
  NgClass,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdeclareLet,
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
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/support-tickets/support-center-page/support-center-page.component.ts
var _c0 = () => ["all", "open", "closed"];
var _c1 = () => [];
var _forTrack0 = ($index, $item) => $item._id;
var _forTrack1 = ($index, $item) => $item.id;
var _forTrack2 = ($index, $item) => $item.code;
var _forTrack3 = ($index, $item) => $item.route;
function SupportCenterPageComponent_Conditional_27_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_27_For_9_Template_button_click_0_listener() {
      const f_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.ticketFilter.set(f_r4));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.ticketFilter() === f_r4 ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900" : "border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "supportHub.tickets.filters." + f_r4), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275element(1, "mat-progress-spinner", 30);
    \u0275\u0275elementEnd();
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "supportHub.tickets.emptyTitle"), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_15_For_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275element(1, "span", 37);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ticket_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r1.priorityBadgeClass(ticket_r6.priority));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.priorityDotClass(ticket_r6.priority));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ticket_r6.priority);
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_15_For_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const rowSubject_r7 = \u0275\u0275readContextLet(12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", rowSubject_r7, " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_15_For_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const rowApi_r8 = \u0275\u0275readContextLet(14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", rowApi_r8, " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_15_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_27_Conditional_15_For_1_Template_button_click_0_listener() {
      const ticket_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectTicket(ticket_r6));
    });
    \u0275\u0275elementStart(1, "div", 33)(2, "span", 34);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 35);
    \u0275\u0275template(5, SupportCenterPageComponent_Conditional_27_Conditional_15_For_1_Conditional_5_Template, 4, 3, "span", 36);
    \u0275\u0275elementStart(6, "span", 36);
    \u0275\u0275element(7, "span", 37);
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "div", 38);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275declareLet(12);
    \u0275\u0275template(13, SupportCenterPageComponent_Conditional_27_Conditional_15_For_1_Conditional_13_Template, 2, 1, "div", 39);
    \u0275\u0275declareLet(14);
    \u0275\u0275elementStart(15, "div", 40)(16, "div", 41)(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, SupportCenterPageComponent_Conditional_27_Conditional_15_For_1_Conditional_20_Template, 2, 1, "span", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 43);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const ticket_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ((tmp_12_0 = ctx_r1.selectedTicket()) == null ? null : tmp_12_0._id) === ticket_r6._id ? "border-l-2 border-l-zinc-900 bg-zinc-100/75 dark:border-l-zinc-100 dark:bg-zinc-800/75" : "border-l-2 border-l-transparent");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" #", ticket_r6.number, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ticket_r6.priority === "critical" || ticket_r6.priority === "high" ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.statusBadgeClass(ticket_r6.status));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.statusDotClass(ticket_r6.status));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ticket_r6.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ticket_r6.title, " ");
    \u0275\u0275advance();
    const rowSubject_r9 = \u0275\u0275storeLet(ctx_r1.ticketRowSubject(ticket_r6));
    \u0275\u0275advance();
    \u0275\u0275conditional(rowSubject_r9 ? 13 : -1);
    \u0275\u0275advance();
    const rowApi_r10 = \u0275\u0275storeLet(ctx_r1.apiDisplayLabelForTicket(ticket_r6));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 13, "supportTickets.quickChat.categories." + ticket_r6.category));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(rowApi_r10 ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(23, 15, ticket_r6.updatedAt, "shortDate"));
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, SupportCenterPageComponent_Conditional_27_Conditional_15_For_1_Template, 24, 18, "button", 31, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.filteredTickets());
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_17_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_27_Conditional_17_For_6_Template_button_click_0_listener() {
      const topic_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectNewCategory(topic_r13.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const topic_r13 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r1.newCategory() === topic_r13.id ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900" : "border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, topic_r13.labelKey), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_17_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 61);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "supportTickets.quickChat.newTicket.apiRequired"), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_17_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 47)(1, "div")(2, "app-support-ticket-api-picker", 60);
    \u0275\u0275listener("valueChange", function SupportCenterPageComponent_Conditional_27_Conditional_17_Conditional_7_Template_app_support_ticket_api_picker_valueChange_2_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onNewApiChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, SupportCenterPageComponent_Conditional_27_Conditional_17_Conditional_7_Conditional_3_Template, 3, 3, "p", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 48);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275listener("ngModelChange", function SupportCenterPageComponent_Conditional_27_Conditional_17_Conditional_7_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.newSubject.set($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("required", ctx_r1.newCategory() === "smartCheck")("value", ctx_r1.newApi());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.newCategory() === "smartCheck" && !ctx_r1.newApi() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.newSubject())("placeholder", \u0275\u0275pipeBind1(5, 5, "supportTickets.quickChat.newTicket.ticketSubject"));
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_17_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.newError(), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "h2", 44);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 45);
    \u0275\u0275repeaterCreate(5, SupportCenterPageComponent_Conditional_27_Conditional_17_For_6_Template, 3, 4, "button", 46, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SupportCenterPageComponent_Conditional_27_Conditional_17_Conditional_7_Template, 6, 7, "div", 47);
    \u0275\u0275elementStart(8, "input", 48);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275listener("ngModelChange", function SupportCenterPageComponent_Conditional_27_Conditional_17_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.newTitle.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 49);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_27_Conditional_17_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.newUrgent.set(!ctx_r1.newUrgent()));
    });
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 50);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "textarea", 51);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275listener("ngModelChange", function SupportCenterPageComponent_Conditional_27_Conditional_17_Template_textarea_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.newMessage.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, SupportCenterPageComponent_Conditional_27_Conditional_17_Conditional_19_Template, 2, 1, "div", 52);
    \u0275\u0275elementStart(20, "div", 53)(21, "label", 54)(22, "input", 55);
    \u0275\u0275listener("change", function SupportCenterPageComponent_Conditional_27_Conditional_17_Template_input_change_22_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onFileUpload($event, "create"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(23, "mat-icon", 56);
    \u0275\u0275elementStart(24, "span", 57);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 58);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_27_Conditional_17_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.submitNewTicket());
    });
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 15, "supportHub.tickets.newTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.topicOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.showNewApiPicker() ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.newTitle())("placeholder", \u0275\u0275pipeBind1(9, 17, "supportHub.tickets.subjectPlaceholder"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.newUrgent() ? "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300" : "border-zinc-200/90 bg-zinc-50 text-zinc-700 hover:bg-zinc-100/80 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:bg-zinc-800/70");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 19, "supportHub.tickets.urgentToggle"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.newUrgent() ? "bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200" : "bg-zinc-200/80 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 21, ctx_r1.newUrgent() ? "supportHub.on" : "supportHub.off"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.newMessage())("placeholder", \u0275\u0275pipeBind1(18, 23, "supportHub.tickets.messagePlaceholder"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.newError() ? 19 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(26, 25, "supportHub.tickets.attachFile"), " (", ctx_r1.newAttachments().length, ")");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.newMessage().trim() || ctx_r1.newBusy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(29, 27, "supportHub.ask.send"), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275element(1, "mat-icon", 73);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const activeApiLabel_r15 = \u0275\u0275readContextLet(12);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(activeApiLabel_r15);
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 72);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const activeSubject_r16 = \u0275\u0275readContextLet(13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(activeSubject_r16);
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66);
    \u0275\u0275template(1, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_14_Conditional_1_Template, 4, 1, "span", 71)(2, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_14_Conditional_2_Template, 2, 1, "span", 72);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const activeApiLabel_r15 = \u0275\u0275readContextLet(12);
    const activeSubject_r16 = \u0275\u0275readContextLet(13);
    \u0275\u0275advance();
    \u0275\u0275conditional(activeApiLabel_r15 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(activeSubject_r16 ? 2 : -1);
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 74);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.escalateSelected());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.escalating());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "supportHub.tickets.escalateUrgent"), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_16_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "supportHub.tickets.urgentSlaActive"), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_16_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "date");
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const ticket_r18 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(1, 2, "supportHub.tickets.slaDue"), " ", \u0275\u0275pipeBind2(2, 4, ticket_r18.firstResponseDueAt, "short"), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_16_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "supportHub.tickets.standardSla"), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 35);
    \u0275\u0275element(2, "mat-icon", 75);
    \u0275\u0275elementStart(3, "span", 57);
    \u0275\u0275template(4, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_16_Conditional_4_Template, 2, 3)(5, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_16_Conditional_5_Template, 3, 7)(6, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_16_Conditional_6_Template, 2, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 36);
    \u0275\u0275element(8, "span", 37);
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ticket_r18 = \u0275\u0275readContextLet(0);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ticket_r18.priority === "critical" ? "border-rose-200/90 bg-rose-50/90 text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/35 dark:text-rose-200" : "border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white text-zinc-700 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-zinc-200");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ticket_r18.priority === "critical" ? "text-rose-600 dark:text-rose-400" : "text-indigo-600 dark:text-indigo-400");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ticket_r18.priority === "critical" ? 4 : ticket_r18.firstResponseDueAt ? 5 : 6);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.priorityBadgeClass(ticket_r18.priority || "normal"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.priorityDotClass(ticket_r18.priority || "normal"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ticket_r18.priority || "normal");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275element(1, "mat-progress-spinner", 30);
    \u0275\u0275elementEnd();
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_19_For_1_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 82);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_19_For_1_Conditional_7_For_2_Template_button_click_0_listener() {
      const att_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.downloadAttachment(att_r20));
    });
    \u0275\u0275element(1, "mat-icon", 83);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const att_r20 = ctx.$implicit;
    const thread_r21 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r1.isSupportReply(thread_r21) ? "border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700" : "border-white/20 bg-white/10 text-white hover:bg-white/20 dark:border-zinc-900/15 dark:bg-zinc-900/10 dark:text-zinc-900 dark:hover:bg-zinc-900/15");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(att_r20.name);
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_19_For_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80);
    \u0275\u0275repeaterCreate(1, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_19_For_1_Conditional_7_For_2_Template, 4, 2, "button", 81, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const thread_r21 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.getPopulatedAttachments(thread_r21));
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_19_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76)(1, "span", 77);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 78);
    \u0275\u0275element(6, "div", 79);
    \u0275\u0275template(7, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_19_For_1_Conditional_7_Template, 3, 0, "div", 80);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const thread_r21 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r1.isSupportReply(thread_r21) ? "items-start" : "items-end");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(3, 6, ctx_r1.isSupportReply(thread_r21) ? "supportHub.tickets.supportTeam" : "supportHub.tickets.you"), " \xB7 ", \u0275\u0275pipeBind2(4, 8, thread_r21.createdAt, "short"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.isSupportReply(thread_r21) ? "border border-zinc-200/85 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100" : "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900");
    \u0275\u0275advance();
    \u0275\u0275property("appSafeHtml", thread_r21.message);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.getPopulatedAttachments(thread_r21).length > 0 ? 7 : -1);
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_19_For_1_Template, 8, 11, "div", 76, _forTrack0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ticket_r18 = \u0275\u0275readContextLet(0);
    \u0275\u0275repeater(ticket_r18.threads || \u0275\u0275pureFunction0(0, _c1));
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 70)(1, "label", 84)(2, "input", 55);
    \u0275\u0275listener("change", function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_20_Template_input_change_2_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onFileUpload($event, "reply"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "mat-icon", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "textarea", 85);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275listener("ngModelChange", function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_20_Template_textarea_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.replyDraft.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 86);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_20_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.sendReply());
    });
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.replyDraft())("placeholder", \u0275\u0275pipeBind1(5, 4, "supportHub.tickets.replyPlaceholder"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.replyDraft().trim() && ctx_r1.replyAttachments().length === 0 || ctx_r1.replyBusy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 6, "supportHub.ask.send"), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 62)(2, "div", 63)(3, "div", 64)(4, "span", 34);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2", 65);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 36);
    \u0275\u0275element(9, "span", 37);
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275declareLet(12)(13);
    \u0275\u0275template(14, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_14_Template, 3, 2, "div", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_15_Template, 3, 4, "button", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_16_Template, 11, 6, "div", 68);
    \u0275\u0275elementStart(17, "div", 69);
    \u0275\u0275template(18, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_18_Template, 2, 0, "div", 24)(19, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_19_Template, 2, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, SupportCenterPageComponent_Conditional_27_Conditional_18_Conditional_20_Template, 9, 8, "div", 70);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    const ticket_r23 = \u0275\u0275storeLet(ctx_r1.selectedTicket());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("#", ticket_r23.number, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ticket_r23.title, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.statusBadgeClass(ticket_r23.status));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.statusDotClass(ticket_r23.status));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ticket_r23.status);
    \u0275\u0275advance();
    const activeApiLabel_r24 = \u0275\u0275storeLet(ctx_r1.apiDisplayLabelForTicket(ticket_r23));
    \u0275\u0275advance();
    const activeSubject_r25 = \u0275\u0275storeLet(ctx_r1.ticketRowSubject(ticket_r23));
    \u0275\u0275advance();
    \u0275\u0275conditional(activeApiLabel_r24 || activeSubject_r25 ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isTicketOpen(ticket_r23) && ticket_r23.priority !== "critical" ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isTicketOpen(ticket_r23) ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.detailLoading() ? 18 : 19);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isTicketOpen(ticket_r23) ? 20 : -1);
  }
}
function SupportCenterPageComponent_Conditional_27_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 87);
    \u0275\u0275element(2, "mat-icon", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 89);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "supportHub.tickets.emptyBody"), " ");
  }
}
function SupportCenterPageComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "aside", 15)(2, "div", 16)(3, "div", 17);
    \u0275\u0275element(4, "mat-icon", 18);
    \u0275\u0275elementStart(5, "input", 19);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275listener("ngModelChange", function SupportCenterPageComponent_Conditional_27_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.ticketSearch.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 20);
    \u0275\u0275repeaterCreate(8, SupportCenterPageComponent_Conditional_27_For_9_Template, 3, 4, "button", 21, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(10, "span", 22);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 23);
    \u0275\u0275template(13, SupportCenterPageComponent_Conditional_27_Conditional_13_Template, 2, 0, "div", 24)(14, SupportCenterPageComponent_Conditional_27_Conditional_14_Template, 3, 3, "div", 25)(15, SupportCenterPageComponent_Conditional_27_Conditional_15_Template, 2, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "section", 26);
    \u0275\u0275template(17, SupportCenterPageComponent_Conditional_27_Conditional_17_Template, 30, 29, "div", 27)(18, SupportCenterPageComponent_Conditional_27_Conditional_18_Template, 21, 13)(19, SupportCenterPageComponent_Conditional_27_Conditional_19_Template, 6, 3, "div", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r1.ticketSearch())("placeholder", \u0275\u0275pipeBind1(6, 5, "supportHub.tickets.searchPlaceholder"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(7, _c0));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.filteredTickets().length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.ticketsLoading() ? 13 : ctx_r1.filteredTickets().length === 0 ? 14 : 15);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.composing() ? 17 : ctx_r1.selectedTicket() ? 18 : 19);
  }
}
function SupportCenterPageComponent_Conditional_28_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 91)(1, "div", 96)(2, "span", 97);
    \u0275\u0275element(3, "mat-icon", 98);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 3)(5, "h2", 99);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 100);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 2, "supportHub.ask.welcomeTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 4, "supportHub.ask.welcomeBody"), " ");
  }
}
function SupportCenterPageComponent_Conditional_28_For_4_Conditional_3_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 107);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", plan_r28.highlights.join(" \xB7 "), " ");
  }
}
function SupportCenterPageComponent_Conditional_28_For_4_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 105);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_28_For_4_Conditional_3_For_2_Template_button_click_0_listener() {
      const plan_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.navigateToRoute(plan_r28.route));
    });
    \u0275\u0275elementStart(1, "div", 63)(2, "div", 106);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SupportCenterPageComponent_Conditional_28_For_4_Conditional_3_For_2_Conditional_4_Template, 2, 1, "div", 107);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 108);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const plan_r28 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(plan_r28.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(plan_r28.highlights.length > 0 ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r1.formatUsd(plan_r28.priceUsd), "/", plan_r28.intervalLabel, " ");
  }
}
function SupportCenterPageComponent_Conditional_28_For_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 101);
    \u0275\u0275repeaterCreate(1, SupportCenterPageComponent_Conditional_28_For_4_Conditional_3_For_2_Template, 7, 4, "button", 104, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const msg_r29 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(msg_r29.livePlans);
  }
}
function SupportCenterPageComponent_Conditional_28_For_4_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 110);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_28_For_4_Conditional_4_For_2_Template_button_click_0_listener() {
      const action_r31 = \u0275\u0275restoreView(_r30).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.navigateToRoute(action_r31.route));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const action_r31 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", action_r31.label, " \u2192 ");
  }
}
function SupportCenterPageComponent_Conditional_28_For_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 102);
    \u0275\u0275repeaterCreate(1, SupportCenterPageComponent_Conditional_28_For_4_Conditional_4_For_2_Template, 2, 1, "button", 109, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const msg_r29 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(msg_r29.quickActions);
  }
}
function SupportCenterPageComponent_Conditional_28_For_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 111);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_28_For_4_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r32);
      const msg_r29 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.handoffFromAsk(msg_r29));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "supportHub.ask.handoffTicket"), " ");
  }
}
function SupportCenterPageComponent_Conditional_28_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92)(1, "div", 78);
    \u0275\u0275element(2, "div", 79);
    \u0275\u0275template(3, SupportCenterPageComponent_Conditional_28_For_4_Conditional_3_Template, 3, 0, "div", 101)(4, SupportCenterPageComponent_Conditional_28_For_4_Conditional_4_Template, 3, 0, "div", 102);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, SupportCenterPageComponent_Conditional_28_For_4_Conditional_5_Template, 3, 3, "button", 103);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const msg_r29 = ctx.$implicit;
    \u0275\u0275property("ngClass", msg_r29.role === "user" ? "items-end" : "items-start");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", msg_r29.role === "user" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white text-zinc-900 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-zinc-100");
    \u0275\u0275advance();
    \u0275\u0275property("appSafeHtml", msg_r29.html);
    \u0275\u0275advance();
    \u0275\u0275conditional(msg_r29.livePlans && msg_r29.livePlans.length > 0 ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(msg_r29.quickActions && msg_r29.quickActions.length > 0 ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(msg_r29.role === "assistant" ? 5 : -1);
  }
}
function SupportCenterPageComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 90);
    \u0275\u0275template(2, SupportCenterPageComponent_Conditional_28_Conditional_2_Template, 11, 6, "div", 91);
    \u0275\u0275repeaterCreate(3, SupportCenterPageComponent_Conditional_28_For_4_Template, 6, 6, "div", 92, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 93)(6, "input", 94);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275listener("ngModelChange", function SupportCenterPageComponent_Conditional_28_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.askInput.set($event));
    })("keydown.enter", function SupportCenterPageComponent_Conditional_28_Template_input_keydown_enter_6_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitAsk());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 95);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_28_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitAsk());
    });
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.askMessages().length === 0 ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.askMessages());
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r1.askInput())("placeholder", \u0275\u0275pipeBind1(7, 5, "supportHub.ask.placeholder"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.askInput().trim() || ctx_r1.askBusy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 7, "supportHub.ask.send"), " ");
  }
}
function SupportCenterPageComponent_Conditional_29_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 116);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_29_For_10_Template_button_click_0_listener() {
      const cat_r35 = \u0275\u0275restoreView(_r34).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectKbCategory(cat_r35.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r35 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.kbSelectedCategory() === cat_r35.id ? "bg-zinc-900 text-white lg:border-zinc-900 lg:bg-transparent lg:font-semibold lg:text-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:lg:border-zinc-100 dark:lg:bg-transparent dark:lg:text-zinc-100" : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 lg:border-transparent lg:hover:bg-transparent dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:lg:hover:bg-transparent");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r35.label, " ");
  }
}
function SupportCenterPageComponent_Conditional_29_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 127);
    \u0275\u0275element(1, "mat-progress-spinner", 30);
    \u0275\u0275elementEnd();
  }
}
function SupportCenterPageComponent_Conditional_29_Conditional_26_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 133);
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 139);
    \u0275\u0275text(3, "API Playground");
    \u0275\u0275elementEnd();
  }
}
function SupportCenterPageComponent_Conditional_29_Conditional_26_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 130);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_29_Conditional_26_For_2_Template_button_click_0_listener() {
      const article_r37 = \u0275\u0275restoreView(_r36).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openGuideDetail(article_r37.id));
    });
    \u0275\u0275elementStart(1, "div", 63)(2, "div", 131)(3, "span", 132);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 133);
    \u0275\u0275text(6, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 57);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SupportCenterPageComponent_Conditional_29_Conditional_26_For_2_Conditional_10_Template, 4, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "h3", 134);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 135);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "span", 136)(16, "span", 137);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "mat-icon", 138);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const article_r37 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.categoryLabelFor(article_r37.category), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", article_r37.readTimeMinutes || 2, " ", \u0275\u0275pipeBind1(9, 7, "supportHub.guideDetail.minRead"), "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(article_r37.hasInteractiveApi ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", article_r37.title, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", article_r37.summary, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 9, "supportHub.guideDetail.readMore"));
  }
}
function SupportCenterPageComponent_Conditional_29_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 128);
    \u0275\u0275repeaterCreate(1, SupportCenterPageComponent_Conditional_29_Conditional_26_For_2_Template, 20, 11, "button", 129, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.kbArticles());
  }
}
function SupportCenterPageComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "aside", 112)(2, "div", 113)(3, "div", 114);
    \u0275\u0275text(4, " Categories ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "nav", 115)(6, "button", 116);
    \u0275\u0275listener("click", function SupportCenterPageComponent_Conditional_29_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectKbCategory("all"));
    });
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(9, SupportCenterPageComponent_Conditional_29_For_10_Template, 2, 2, "button", 117, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 118)(12, "div", 119);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "a", 120);
    \u0275\u0275text(16, " support@mg.verifik.co ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "div", 121)(18, "div", 122)(19, "div", 123);
    \u0275\u0275element(20, "mat-icon", 124);
    \u0275\u0275elementStart(21, "input", 125);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275listener("ngModelChange", function SupportCenterPageComponent_Conditional_29_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r33);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.kbSearch.set($event);
      return \u0275\u0275resetView(ctx_r1.loadKb());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "span", 126);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(25, SupportCenterPageComponent_Conditional_29_Conditional_25_Template, 2, 0, "div", 127)(26, SupportCenterPageComponent_Conditional_29_Conditional_26_Template, 3, 0, "div", 128);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", ctx_r1.kbSelectedCategory() === "all" ? "bg-zinc-900 text-white lg:border-zinc-900 lg:bg-transparent lg:font-semibold lg:text-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:lg:border-zinc-100 dark:lg:bg-transparent dark:lg:text-zinc-100" : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 lg:border-transparent lg:hover:bg-transparent dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:lg:hover:bg-transparent");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 7, "supportHub.tickets.filters.all"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.kbCategories());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 9, "supportHub.help.directEmail"));
    \u0275\u0275advance(8);
    \u0275\u0275property("ngModel", ctx_r1.kbSearch())("placeholder", \u0275\u0275pipeBind1(22, 11, "supportHub.help.searchPlaceholder"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.kbArticles().length, " guides ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.kbLoading() ? 25 : 26);
  }
}
var SupportCenterPageComponent = class _SupportCenterPageComponent {
  constructor() {
    this._destroyRef = inject(DestroyRef);
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._transloco = inject(TranslocoService);
    this._ragApi = inject(SupportRagService);
    this._ticketsApi = inject(SupportTicketService);
    this._attachments = inject(AttachmentService);
    this.activeSection = signal("tickets");
    this.askMessages = signal([]);
    this.askInput = signal("");
    this.askBusy = signal(false);
    this.kbCategories = signal([]);
    this.kbSelectedCategory = signal("all");
    this.kbArticles = signal([]);
    this.kbSearch = signal("");
    this.kbLoading = signal(false);
    this.expandedKbId = signal(null);
    this.tickets = signal([]);
    this.ticketsLoading = signal(false);
    this.ticketFilter = signal("all");
    this.ticketSearch = signal("");
    this.selectedTicket = signal(null);
    this.detailLoading = signal(false);
    this.replyDraft = signal("");
    this.replyBusy = signal(false);
    this.replyAttachments = signal([]);
    this.replyUploading = signal(false);
    this.escalating = signal(false);
    this.composing = signal(false);
    this.newCategory = signal("other");
    this.newApi = signal("");
    this.newSubject = signal("");
    this.newTitle = signal("");
    this.newMessage = signal("");
    this.newUrgent = signal(false);
    this.newAttachments = signal([]);
    this.newBusy = signal(false);
    this.newError = signal(null);
    this.showNewApiPicker = computed(() => ticketCategoryUsesApiPicker(this.newCategory()));
    this.topicOptions = SUPPORT_TICKET_TOPIC_OPTIONS;
    this.filteredTickets = computed(() => {
      const list = this.tickets();
      const f = this.ticketFilter();
      const q = this.ticketSearch().trim().toLowerCase();
      return list.filter((t) => {
        if (f === "open" && !["pending", "progress"].includes(t.status))
          return false;
        if (f === "closed" && ["pending", "progress"].includes(t.status))
          return false;
        if (!q)
          return true;
        return String(t.number).includes(q) || (t.title || "").toLowerCase().includes(q) || (t.subject || "").toLowerCase().includes(q) || (t.category || "").toLowerCase().includes(q) || this.apiDisplayLabelForTicket(t).toLowerCase().includes(q);
      });
    });
  }
  ngOnInit() {
    this.loadTickets();
    this.loadKb();
    this._route.paramMap.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
      const ticketId = params.get("ticketId");
      if (ticketId) {
        this.activeSection.set("tickets");
        this.composing.set(false);
        this._loadTicketById(ticketId);
      }
    });
    this._route.queryParamMap.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((qp) => {
      const section = qp.get("section");
      if (section === "kb" || section === "ask" || section === "tickets") {
        this.activeSection.set(section);
      }
      const prefillQ = qp.get("q");
      if (prefillQ && section === "ask") {
        this.askInput.set(prefillQ);
        this.submitAsk();
      }
      if (qp.get("new") === "1") {
        const paramApi = qp.get("api") || "";
        const paramCat = qp.get("category");
        this.startNewTicket({
          category: paramCat || (paramApi ? "smartCheck" : "other"),
          api: paramApi,
          subject: qp.get("subject") || "",
          title: qp.get("title") || ""
        });
      }
    });
  }
  loadTickets() {
    this.ticketsLoading.set(true);
    this._ticketsApi.getSupportTickets({ page: 1, limit: 50, sortBy: "updatedAt", sortOrder: "desc" }).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (res) => {
        const list = Array.isArray(res?.data) ? res.data : [];
        this.tickets.set(list);
        this.ticketsLoading.set(false);
        if (!this.selectedTicket() && !this.composing() && list.length > 0 && !this._route.snapshot.paramMap.get("ticketId")) {
          this.selectTicket(list[0]);
        }
      },
      error: () => {
        this.ticketsLoading.set(false);
      }
    });
  }
  selectTicket(ticket) {
    this.composing.set(false);
    this.selectedTicket.set(ticket);
    this._router.navigate(["/support", ticket._id], { replaceUrl: true });
    this._loadTicketById(ticket._id);
  }
  startNewTicket(prefill) {
    const nextCategory = prefill?.category || "other";
    this.activeSection.set("tickets");
    this.selectedTicket.set(null);
    this.composing.set(true);
    this.newCategory.set(nextCategory);
    this.newApi.set(ticketCategoryUsesApiPicker(nextCategory) ? resolveSupportTicketEndpointPrefill(null, prefill?.api) : "");
    this.newSubject.set(prefill?.subject || "");
    this.newTitle.set(prefill?.title || "");
    this.newMessage.set(prefill?.message || "");
    this.newUrgent.set(Boolean(prefill?.urgent));
    this.newAttachments.set([]);
    this.newError.set(null);
  }
  selectNewCategory(cat) {
    this.newCategory.set(cat);
    if (!ticketCategoryUsesApiPicker(cat)) {
      this.newApi.set("");
      this.newSubject.set("");
    }
    this.newError.set(null);
  }
  onNewApiChange(api) {
    this.newApi.set((api || "").trim());
    if (this.newApi()) {
      this.newError.set(null);
    }
  }
  apiDisplayLabelForTicket(ticket) {
    const lang = this._transloco.getActiveLang();
    const tr = this._transloco.getTranslation(lang);
    return resolveSmartCheckApiDisplayLabel(tr, ticket?.api);
  }
  ticketRowSubject(ticket) {
    return ticketSubjectSubtitle(ticket);
  }
  submitNewTicket() {
    const text = this.newMessage().trim();
    if (!text || this.newBusy())
      return;
    const category = this.newCategory();
    const selectedApi = this.newApi().trim();
    if (category === "smartCheck" && !selectedApi) {
      this.newError.set(this._transloco.translate("supportTickets.quickChat.newTicket.apiRequired"));
      return;
    }
    const title = this.newTitle().trim() || text.split("\n")[0].trim().slice(0, 80);
    const trimmedSubject = this.newSubject().trim();
    const safeHtml = text.split("\n").filter(Boolean).map((line) => `<p>${line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>`).join("");
    this.newBusy.set(true);
    this.newError.set(null);
    this._ticketsApi.createSupportTicket(__spreadProps(__spreadValues(__spreadValues({
      title,
      category,
      priority: this.newUrgent() ? "critical" : "normal",
      originApp: "smart_agent"
    }, ticketCategoryUsesApiPicker(category) && selectedApi ? { api: selectedApi } : {}), ticketCategoryUsesApiPicker(category) && trimmedSubject ? { subject: trimmedSubject } : {}), {
      threads: [{ message: safeHtml, attachments: this.newAttachments().map((a) => a._id) }]
    })).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (res) => {
        this.newBusy.set(false);
        this.composing.set(false);
        this.newApi.set("");
        this.newSubject.set("");
        this.newTitle.set("");
        this.newMessage.set("");
        this.newUrgent.set(false);
        this.newAttachments.set([]);
        this.loadTickets();
        if (res?.data?._id)
          this.selectTicket(res.data);
      },
      error: () => {
        this.newBusy.set(false);
        this.newError.set(this._transloco.translate("supportHub.tickets.createError"));
      }
    });
  }
  sendReply() {
    const ticket = this.selectedTicket();
    const text = this.replyDraft().trim();
    if (!ticket?._id || !text && this.replyAttachments().length === 0 || this.replyBusy())
      return;
    const safeHtml = text ? text.split("\n").map((line) => `<p>${line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>`).join("") : "<p>Attachment</p>";
    this.replyBusy.set(true);
    this._ticketsApi.createThread(ticket._id, {
      message: safeHtml,
      attachments: this.replyAttachments().map((a) => a._id)
    }).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (res) => {
        this.replyBusy.set(false);
        this.replyDraft.set("");
        this.replyAttachments.set([]);
        if (res?.data) {
          this.selectedTicket.update((cur) => cur ? __spreadProps(__spreadValues({}, cur), { threads: [...cur.threads || [], res.data] }) : cur);
        }
      },
      error: () => {
        this.replyBusy.set(false);
      }
    });
  }
  escalateSelected() {
    const ticket = this.selectedTicket();
    if (!ticket?._id || this.escalating() || ticket.priority === "critical")
      return;
    this.escalating.set(true);
    this._ticketsApi.escalateTicket(ticket._id, "Escalated to Urgent (1h SLA) from Smart Agent Support Center").pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (res) => {
        this.escalating.set(false);
        if (res?.data) {
          this.selectedTicket.set(res.data);
          this.tickets.update((list) => list.map((t) => t._id === res.data._id ? __spreadValues(__spreadValues({}, t), res.data) : t));
        }
      },
      error: () => {
        this.escalating.set(false);
      }
    });
  }
  submitAsk() {
    const q = this.askInput().trim();
    if (!q || this.askBusy())
      return;
    this.askMessages.update((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: q, html: formatSupportMarkdown(q) }
    ]);
    this.askInput.set("");
    this.askBusy.set(true);
    this._ragApi.askAssistant({ query: q, lang: this._transloco.getActiveLang() || "en", routePath: "/support" }).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (res) => {
        this.askMessages.update((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: res.answer,
            html: formatSupportMarkdown(res.answer),
            liveEndpoints: res.liveEndpoints,
            livePlans: res.livePlans || [],
            quickActions: res.quickActions,
            suggestedCategory: res.suggestedCategory,
            suggestUrgent: res.suggestUrgent
          }
        ]);
        this.askBusy.set(false);
      },
      error: () => {
        this.askBusy.set(false);
      }
    });
  }
  loadKb() {
    this.kbLoading.set(true);
    const cat = this.kbSelectedCategory();
    this._ragApi.getKnowledgeBase({
      query: this.kbSearch().trim() || void 0,
      category: cat === "all" ? void 0 : cat,
      lang: this._transloco.getActiveLang() || "en",
      limit: 30
    }).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (res) => {
        this.kbCategories.set(res.categories || []);
        this.kbArticles.set(res.articles || []);
        this.kbLoading.set(false);
      },
      error: () => {
        this.kbLoading.set(false);
      }
    });
  }
  selectKbCategory(categoryId) {
    this.kbSelectedCategory.set(categoryId);
    this.loadKb();
  }
  openGuideDetail(articleId) {
    this._router.navigate(["/support/guides", articleId]);
  }
  categoryLabelFor(categoryId) {
    return this.kbCategories().find((c) => c.id === categoryId)?.label || categoryId;
  }
  formatUsd(amount) {
    const n = Number(amount ?? 0);
    if (!Number.isFinite(n))
      return "$0";
    return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
  }
  handoffFromAsk(msg) {
    const lastUser = [...this.askMessages()].reverse().find((m) => m.role === "user");
    const matchedApi = resolveSupportTicketEndpointPrefill(msg.liveEndpoints);
    const category = matchedApi ? msg.suggestedCategory === "integration" ? "integration" : "smartCheck" : msg.suggestedCategory || "other";
    this.startNewTicket({
      title: (lastUser?.text || "").slice(0, 90),
      message: lastUser?.text || msg.text,
      category,
      api: matchedApi,
      urgent: msg.suggestUrgent
    });
  }
  formatMarkdown(text) {
    return formatSupportMarkdown(text);
  }
  navigateToRoute(route) {
    this._router.navigateByUrl(route);
  }
  onFileUpload(event, mode) {
    const input = event.target;
    const files = input?.files ? Array.from(input.files) : [];
    if (!files.length)
      return;
    if (mode === "reply")
      this.replyUploading.set(true);
    let left = files.length;
    for (const file of files.slice(0, 5)) {
      this._attachments.uploadAttachment(file, { source: "support-ticket" }).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
        next: (res) => {
          if (res?.data) {
            if (mode === "create")
              this.newAttachments.update((l) => [...l, res.data]);
            else
              this.replyAttachments.update((l) => [...l, res.data]);
          }
        },
        complete: () => {
          left -= 1;
          if (left <= 0 && mode === "reply")
            this.replyUploading.set(false);
        },
        error: () => {
          left -= 1;
          if (left <= 0 && mode === "reply")
            this.replyUploading.set(false);
        }
      });
    }
    input.value = "";
  }
  downloadAttachment(att) {
    return __async(this, null, function* () {
      if (!att || typeof att === "string")
        return;
      yield this._attachments.downloadAttachmentFromUrl(att);
    });
  }
  getPopulatedAttachments(thread) {
    if (!Array.isArray(thread?.attachments))
      return [];
    return thread.attachments.filter((a) => typeof a === "object" && a !== null && "_id" in a);
  }
  isSupportReply(thread) {
    return Boolean(thread?.superAdmin);
  }
  isTicketOpen(ticket) {
    return ticket.status === "pending" || ticket.status === "progress";
  }
  statusBadgeClass(status) {
    return supportTicketStatusBadgeClass(status);
  }
  statusDotClass(status) {
    return supportTicketStatusDotClass(status);
  }
  priorityBadgeClass(priority) {
    return supportTicketPriorityBadgeClass(priority);
  }
  priorityDotClass(priority) {
    return supportTicketPriorityDotClass(priority);
  }
  _loadTicketById(id) {
    this.detailLoading.set(true);
    this._ticketsApi.getSupportTicket(id).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (res) => {
        if (res?.data)
          this.selectedTicket.set(res.data);
        this.detailLoading.set(false);
      },
      error: () => {
        this.detailLoading.set(false);
      }
    });
  }
  static {
    this.\u0275fac = function SupportCenterPageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SupportCenterPageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SupportCenterPageComponent, selectors: [["app-support-center-page"]], decls: 30, vars: 27, consts: [[1, "flex", "min-h-full", "w-full", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-wrap", "items-center", "justify-between", "gap-4", "px-4", "py-5", "sm:px-6", "lg:px-8"], [1, "min-w-0"], [1, "text-2xl", "font-bold", "tracking-tight", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-1", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], ["role", "tablist", "aria-label", "Support center sections", 1, "inline-flex", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-100/80", "p-1", "dark:border-zinc-800", "dark:bg-zinc-900"], ["type", "button", "role", "tab", 1, "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:focus-visible:ring-zinc-100/30", 3, "click", "ngClass"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/40", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100/40", 3, "click"], ["svgIcon", "heroicons_outline:plus", 1, "icon-size-4", "!text-white", "dark:!text-zinc-900"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-1", "flex-col", "gap-5", "px-4", "py-6", "sm:px-6", "lg:px-8"], [1, "grid", "min-h-[34rem]", "flex-1", "grid-cols-1", "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/90", "lg:grid-cols-12"], [1, "flex", "min-h-[34rem]", "flex-1", "flex-col", "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "grid", "grid-cols-1", "gap-8", "lg:grid-cols-12"], [1, "flex", "flex-col", "border-b", "border-zinc-200/80", "dark:border-zinc-800", "lg:col-span-4", "lg:border-b-0", "lg:border-r"], [1, "space-y-2.5", "border-b", "border-zinc-200/80", "bg-zinc-50/60", "p-3.5", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "relative"], ["svgIcon", "heroicons_outline:magnifying-glass", 1, "icon-size-4", "pointer-events-none", "absolute", "left-3", "top-1/2", "-translate-y-1/2", "text-zinc-400", "dark:text-zinc-500"], ["type", "search", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "py-2", "pl-9", "pr-3", "text-xs", "text-zinc-900", "placeholder:text-zinc-400", "transition", "focus:border-zinc-400", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-500", "dark:focus:ring-zinc-100/10", 3, "ngModelChange", "ngModel", "placeholder"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], ["type", "button", 1, "rounded-full", "border", "px-2.5", "py-1", "text-[11px]", "font-semibold", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:focus-visible:ring-zinc-100/30", 3, "ngClass"], [1, "ml-auto", "text-[11px]", "font-medium", "tabular-nums", "text-zinc-400", "dark:text-zinc-500"], [1, "flex-1", "divide-y", "divide-zinc-100", "overflow-y-auto", "dark:divide-zinc-800/80"], [1, "flex", "justify-center", "py-10"], [1, "p-6", "text-center", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-col", "lg:col-span-8"], [1, "flex", "flex-1", "flex-col", "gap-4", "p-5", "sm:p-6"], [1, "flex", "flex-1", "flex-col", "items-center", "justify-center", "p-10", "text-center"], ["type", "button", 1, "rounded-full", "border", "px-2.5", "py-1", "text-[11px]", "font-semibold", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:focus-visible:ring-zinc-100/30", 3, "click", "ngClass"], ["diameter", "24", "mode", "indeterminate"], ["type", "button", 1, "block", "w-full", "px-4", "py-3.5", "text-left", "transition", "hover:bg-zinc-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-inset", "focus-visible:ring-zinc-900/30", "dark:hover:bg-zinc-800/60", "dark:focus-visible:ring-zinc-100/30", 3, "ngClass"], ["type", "button", 1, "block", "w-full", "px-4", "py-3.5", "text-left", "transition", "hover:bg-zinc-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-inset", "focus-visible:ring-zinc-900/30", "dark:hover:bg-zinc-800/60", "dark:focus-visible:ring-zinc-100/30", 3, "click", "ngClass"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "font-mono", "text-xs", "font-semibold", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "items-center", "gap-1.5"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", 3, "ngClass"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], [1, "mt-1", "truncate", "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "truncate", "text-xs", "text-zinc-600", "dark:text-zinc-300"], [1, "mt-2", "flex", "flex-wrap", "items-center", "justify-between", "gap-1.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "min-w-0", "flex-wrap", "items-center", "gap-1.5"], [1, "max-w-[200px]", "truncate", "rounded-md", "bg-indigo-50", "px-1.5", "py-px", "font-mono", "text-[11px]", "font-medium", "text-indigo-700", "ring-1", "ring-inset", "ring-indigo-200/70", "dark:bg-indigo-950/50", "dark:text-indigo-300", "dark:ring-indigo-800/60"], [1, "shrink-0", "tabular-nums"], [1, "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-zinc-100"], [1, "flex", "flex-wrap", "gap-2"], ["type", "button", 1, "rounded-full", "border", "px-3", "py-1.5", "text-xs", "font-semibold", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:focus-visible:ring-zinc-100/30", 3, "ngClass"], ["data-testid", "support-page-api-picker-section", 1, "space-y-3"], ["type", "text", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-2.5", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "transition", "focus:border-zinc-400", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-500", "dark:focus:ring-zinc-100/10", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", 1, "flex", "items-center", "justify-between", "rounded-xl", "border", "px-4", "py-2.5", "text-xs", "font-semibold", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:focus-visible:ring-zinc-100/30", 3, "click", "ngClass"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-2", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], ["rows", "6", 1, "w-full", "flex-1", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "p-3.5", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "transition", "focus:border-zinc-400", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-500", "dark:focus:ring-zinc-100/10", 3, "ngModelChange", "ngModel", "placeholder"], ["role", "alert", 1, "rounded-xl", "border", "border-rose-200/90", "bg-rose-50", "px-3.5", "py-2.5", "text-xs", "font-medium", "text-rose-700", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-300"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "inline-flex", "cursor-pointer", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-2", "text-xs", "font-semibold", "text-zinc-700", "shadow-sm", "transition", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800"], ["type", "file", "multiple", "", 1, "sr-only", 3, "change"], ["svgIcon", "heroicons_outline:paper-clip", 1, "icon-size-4"], [1, "tabular-nums"], ["type", "button", 1, "inline-flex", "items-center", "justify-center", "rounded-xl", "bg-zinc-900", "px-5", "py-2", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/40", "disabled:opacity-45", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100/40", 3, "click", "disabled"], ["type", "button", 1, "rounded-full", "border", "px-3", "py-1.5", "text-xs", "font-semibold", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:focus-visible:ring-zinc-100/30", 3, "click", "ngClass"], [3, "valueChange", "required", "value"], [1, "mt-1.5", "text-xs", "font-medium", "text-indigo-700", "dark:text-indigo-300"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-b", "border-zinc-200/80", "px-5", "py-4", "dark:border-zinc-800"], [1, "min-w-0", "flex-1"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "truncate", "text-base", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-1.5", "flex", "flex-wrap", "items-center", "gap-2", "text-xs"], ["type", "button", "data-testid", "support-escalate-btn", 1, "shrink-0", "rounded-full", "border", "border-rose-300", "bg-rose-50", "px-3", "py-1", "text-xs", "font-semibold", "text-rose-700", "transition", "hover:bg-rose-100", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-rose-500/40", "disabled:opacity-50", "dark:border-rose-800", "dark:bg-rose-950/40", "dark:text-rose-300", "dark:hover:bg-rose-950/70", 3, "disabled"], ["data-testid", "support-sla-bar", 1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "border-b", "px-5", "py-2.5", "text-xs", "font-medium", 3, "ngClass"], [1, "flex-1", "space-y-3.5", "overflow-y-auto", "bg-[#FAFAFA]/60", "p-5", "dark:bg-zinc-950/40"], [1, "flex", "items-end", "gap-2", "border-t", "border-zinc-200/80", "bg-white", "p-4", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "bg-indigo-50", "px-2", "py-0.5", "font-mono", "font-medium", "text-indigo-700", "ring-1", "ring-inset", "ring-indigo-200/80", "dark:bg-indigo-950/50", "dark:text-indigo-300", "dark:ring-indigo-800/60"], [1, "text-zinc-600", "dark:text-zinc-300"], ["svgIcon", "heroicons_outline:code-bracket", 1, "icon-size-3.5", "shrink-0"], ["type", "button", "data-testid", "support-escalate-btn", 1, "shrink-0", "rounded-full", "border", "border-rose-300", "bg-rose-50", "px-3", "py-1", "text-xs", "font-semibold", "text-rose-700", "transition", "hover:bg-rose-100", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-rose-500/40", "disabled:opacity-50", "dark:border-rose-800", "dark:bg-rose-950/40", "dark:text-rose-300", "dark:hover:bg-rose-950/70", 3, "click", "disabled"], ["svgIcon", "heroicons_outline:clock", 1, "icon-size-4", 3, "ngClass"], [1, "flex", "flex-col", "gap-1", 3, "ngClass"], [1, "px-1", "text-[11px]", "tabular-nums", "text-zinc-400", "dark:text-zinc-500"], [1, "max-w-2xl", "rounded-2xl", "px-4", "py-3", "text-sm", "leading-relaxed", "shadow-sm", 3, "ngClass"], [3, "appSafeHtml"], [1, "mt-2.5", "flex", "flex-wrap", "gap-2"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "px-2.5", "py-1", "text-xs", "font-medium", "shadow-sm", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:focus-visible:ring-zinc-100/30", 3, "ngClass"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "px-2.5", "py-1", "text-xs", "font-medium", "shadow-sm", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:focus-visible:ring-zinc-100/30", 3, "click", "ngClass"], ["svgIcon", "heroicons_outline:paper-clip", 1, "icon-size-3.5"], [1, "inline-flex", "h-10", "w-10", "shrink-0", "cursor-pointer", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "transition", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-300", "dark:hover:bg-zinc-800"], ["rows", "2", 1, "flex-1", "resize-none", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "px-3.5", "py-2", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "transition", "focus:border-zinc-400", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-500", "dark:focus:bg-zinc-900", "dark:focus:ring-zinc-100/10", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", 1, "inline-flex", "h-10", "items-center", "justify-center", "rounded-xl", "bg-zinc-900", "px-4", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/40", "disabled:opacity-45", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100/40", 3, "click", "disabled"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/85", "bg-zinc-50", "text-zinc-400", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-500"], ["svgIcon", "heroicons_outline:chat-bubble-left-right", 1, "icon-size-6"], [1, "mt-3", "text-sm", "font-medium", "text-zinc-600", "dark:text-zinc-300"], [1, "flex-1", "space-y-4", "overflow-y-auto", "p-6"], [1, "mx-auto", "max-w-2xl", "rounded-2xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-5", "shadow-sm", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], [1, "flex", "flex-col", "gap-2", 3, "ngClass"], [1, "flex", "items-center", "gap-2", "border-t", "border-zinc-200/80", "bg-white", "p-4", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["type", "text", 1, "flex-1", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "px-4", "py-2.5", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "transition", "focus:border-zinc-400", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-500", "dark:focus:bg-zinc-900", "dark:focus:ring-zinc-100/10", 3, "ngModelChange", "keydown.enter", "ngModel", "placeholder"], ["type", "button", 1, "rounded-xl", "bg-zinc-900", "px-5", "py-2.5", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/40", "disabled:opacity-45", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100/40", 3, "click", "disabled"], [1, "flex", "items-start", "gap-3"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-zinc-900", "text-white", "dark:bg-zinc-100", "dark:text-zinc-900"], ["svgIcon", "heroicons_outline:sparkles", 1, "icon-size-5", "!text-white", "dark:!text-zinc-900"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-1", "text-xs", "leading-relaxed", "text-zinc-600", "dark:text-zinc-300"], [1, "mt-3", "divide-y", "divide-zinc-200/80", "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "dark:divide-zinc-800", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "mt-3", "flex", "flex-wrap", "gap-2"], ["type", "button", 1, "text-xs", "font-semibold", "text-indigo-600", "transition", "hover:underline", "dark:text-indigo-400"], ["type", "button", 1, "flex", "w-full", "items-start", "justify-between", "gap-3", "px-3.5", "py-2.5", "text-left", "transition", "hover:bg-zinc-50", "dark:hover:bg-zinc-800/70"], ["type", "button", 1, "flex", "w-full", "items-start", "justify-between", "gap-3", "px-3.5", "py-2.5", "text-left", "transition", "hover:bg-zinc-50", "dark:hover:bg-zinc-800/70", 3, "click"], [1, "text-xs", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "line-clamp-1", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], [1, "shrink-0", "font-mono", "text-xs", "font-semibold", "tabular-nums", "text-emerald-700", "dark:text-emerald-300"], ["type", "button", 1, "rounded-lg", "border", "border-indigo-200/80", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-indigo-700", "shadow-sm", "transition", "hover:bg-indigo-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-indigo-500/40", "dark:border-indigo-800/60", "dark:bg-zinc-900", "dark:text-indigo-300", "dark:hover:bg-indigo-950/60"], ["type", "button", 1, "rounded-lg", "border", "border-indigo-200/80", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-indigo-700", "shadow-sm", "transition", "hover:bg-indigo-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-indigo-500/40", "dark:border-indigo-800/60", "dark:bg-zinc-900", "dark:text-indigo-300", "dark:hover:bg-indigo-950/60", 3, "click"], ["type", "button", 1, "text-xs", "font-semibold", "text-indigo-600", "transition", "hover:underline", "dark:text-indigo-400", 3, "click"], [1, "lg:col-span-3"], [1, "lg:sticky", "lg:top-6"], [1, "mb-2", "hidden", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "lg:block", "dark:text-zinc-400"], ["aria-label", "Guide categories", 1, "flex", "gap-1", "overflow-x-auto", "pb-2", "lg:flex-col", "lg:gap-0.5", "lg:overflow-visible", "lg:border-l", "lg:border-zinc-200", "lg:pb-0", "dark:lg:border-zinc-800"], ["type", "button", 1, "shrink-0", "rounded-lg", "px-3", "py-1.5", "text-left", "text-xs", "font-medium", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "lg:-ml-px", "lg:rounded-none", "lg:border-l-2", "lg:py-2", "dark:focus-visible:ring-zinc-100/30", 3, "click", "ngClass"], ["type", "button", 1, "shrink-0", "rounded-lg", "px-3", "py-1.5", "text-left", "text-xs", "font-medium", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "lg:-ml-px", "lg:rounded-none", "lg:border-l-2", "lg:py-2", "dark:focus-visible:ring-zinc-100/30", 3, "ngClass"], [1, "mt-6", "hidden", "border-t", "border-zinc-200/80", "pt-4", "text-xs", "text-zinc-500", "lg:block", "dark:border-zinc-800", "dark:text-zinc-400"], [1, "font-medium", "text-zinc-700", "dark:text-zinc-300"], ["href", "mailto:support@mg.verifik.co", 1, "mt-1", "inline-block", "font-mono", "text-xs", "text-indigo-600", "hover:underline", "dark:text-indigo-400"], [1, "min-w-0", "lg:col-span-9"], [1, "mb-5", "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "relative", "w-full", "max-w-lg"], ["svgIcon", "heroicons_outline:magnifying-glass", 1, "icon-size-4", "pointer-events-none", "absolute", "left-3.5", "top-1/2", "-translate-y-1/2", "text-zinc-400", "dark:text-zinc-500"], ["type", "search", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "py-2", "pl-10", "pr-3.5", "text-sm", "text-zinc-900", "shadow-sm", "placeholder:text-zinc-400", "transition", "focus:border-zinc-400", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-600", "dark:focus:ring-zinc-100/10", 3, "ngModelChange", "ngModel", "placeholder"], [1, "text-xs", "font-medium", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "justify-center", "py-12"], [1, "divide-y", "divide-zinc-200/80", "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-sm", "dark:divide-zinc-800", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["type", "button", "data-testid", "support-guide-card", 1, "group", "flex", "w-full", "items-start", "justify-between", "gap-4", "px-4", "py-4", "text-left", "transition", "hover:bg-zinc-50/90", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-inset", "focus-visible:ring-zinc-900/30", "sm:px-5", "dark:hover:bg-zinc-800/60", "dark:focus-visible:ring-zinc-100/30"], ["type", "button", "data-testid", "support-guide-card", 1, "group", "flex", "w-full", "items-start", "justify-between", "gap-4", "px-4", "py-4", "text-left", "transition", "hover:bg-zinc-50/90", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-inset", "focus-visible:ring-zinc-900/30", "sm:px-5", "dark:hover:bg-zinc-800/60", "dark:focus-visible:ring-zinc-100/30", 3, "click"], [1, "flex", "flex-wrap", "items-center", "gap-x-2", "gap-y-0.5", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], [1, "font-semibold", "text-indigo-600", "dark:text-indigo-400"], ["aria-hidden", "true"], [1, "mt-1", "text-sm", "font-semibold", "text-zinc-900", "transition", "group-hover:text-indigo-600", "sm:text-[15px]", "dark:text-zinc-100", "dark:group-hover:text-indigo-400"], [1, "mt-1", "line-clamp-2", "text-xs", "leading-relaxed", "text-zinc-600", "dark:text-zinc-400"], ["data-testid", "guide-read-more-btn", 1, "mt-1", "inline-flex", "shrink-0", "items-center", "gap-1", "text-xs", "font-medium", "text-zinc-400", "transition", "group-hover:text-zinc-900", "dark:group-hover:text-zinc-100"], [1, "hidden", "sm:inline"], ["svgIcon", "heroicons_outline:chevron-right", 1, "icon-size-4", "transition-transform", "group-hover:translate-x-0.5"], [1, "rounded", "bg-zinc-100", "px-1.5", "py-px", "font-mono", "text-[10px]", "font-medium", "text-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"]], template: function SupportCenterPageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "div", 3)(4, "h1", 4);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 5);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "button", 8);
        \u0275\u0275listener("click", function SupportCenterPageComponent_Template_button_click_12_listener() {
          return ctx.activeSection.set("tickets");
        });
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "button", 8);
        \u0275\u0275listener("click", function SupportCenterPageComponent_Template_button_click_15_listener() {
          return ctx.activeSection.set("ask");
        });
        \u0275\u0275text(16);
        \u0275\u0275pipe(17, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "button", 8);
        \u0275\u0275listener("click", function SupportCenterPageComponent_Template_button_click_18_listener() {
          return ctx.activeSection.set("kb");
        });
        \u0275\u0275text(19);
        \u0275\u0275pipe(20, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "button", 9);
        \u0275\u0275listener("click", function SupportCenterPageComponent_Template_button_click_21_listener() {
          return ctx.startNewTicket();
        });
        \u0275\u0275element(22, "mat-icon", 10);
        \u0275\u0275elementStart(23, "span");
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "transloco");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(26, "div", 11);
        \u0275\u0275template(27, SupportCenterPageComponent_Conditional_27_Template, 20, 8, "div", 12)(28, SupportCenterPageComponent_Conditional_28_Template, 11, 9, "div", 13)(29, SupportCenterPageComponent_Conditional_29_Template, 27, 13, "div", 14);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 15, "supportHub.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 17, "supportHub.subtitle"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("ngClass", ctx.activeSection() === "tickets" ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100");
        \u0275\u0275attribute("aria-selected", ctx.activeSection() === "tickets");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 19, "supportHub.tabs.tickets"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.activeSection() === "ask" ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100");
        \u0275\u0275attribute("aria-selected", ctx.activeSection() === "ask");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 21, "supportHub.tabs.ask"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.activeSection() === "kb" ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100");
        \u0275\u0275attribute("aria-selected", ctx.activeSection() === "kb");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 23, "supportHub.tabs.help"), " ");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 25, "supportHub.tickets.newTitle"));
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.activeSection() === "tickets" ? 27 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeSection() === "ask" ? 28 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeSection() === "kb" ? 29 : -1);
      }
    }, dependencies: [
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      NgClass,
      DatePipe,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      TranslocoModule,
      TranslocoPipe,
      SafeHtmlDirective,
      SupportTicketApiPickerComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SupportCenterPageComponent, [{
    type: Component,
    args: [{ selector: "app-support-center-page", standalone: true, imports: [
      FormsModule,
      NgClass,
      DatePipe,
      MatIconModule,
      MatProgressSpinnerModule,
      TranslocoModule,
      SafeHtmlDirective,
      SupportTicketApiPickerComponent
    ], template: `<div class="flex min-h-full w-full flex-col bg-[#FAFAFA] dark:bg-zinc-950">
    <!-- Full-Bleed Monochrome Top Header -->
    <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div class="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
            <div class="min-w-0">
                <h1 class="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {{ 'supportHub.title' | transloco }}
                </h1>
                <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {{ 'supportHub.subtitle' | transloco }}
                </p>
            </div>

            <div class="flex flex-wrap items-center gap-2.5">
                <div
                    role="tablist"
                    aria-label="Support center sections"
                    class="inline-flex rounded-xl border border-zinc-200/85 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900"
                >
                    <button
                        type="button"
                        role="tab"
                        [attr.aria-selected]="activeSection() === 'tickets'"
                        class="rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:focus-visible:ring-zinc-100/30"
                        [ngClass]="
                            activeSection() === 'tickets'
                                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100'
                                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                        "
                        (click)="activeSection.set('tickets')"
                    >
                        {{ 'supportHub.tabs.tickets' | transloco }}
                    </button>
                    <button
                        type="button"
                        role="tab"
                        [attr.aria-selected]="activeSection() === 'ask'"
                        class="rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:focus-visible:ring-zinc-100/30"
                        [ngClass]="
                            activeSection() === 'ask'
                                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100'
                                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                        "
                        (click)="activeSection.set('ask')"
                    >
                        {{ 'supportHub.tabs.ask' | transloco }}
                    </button>
                    <button
                        type="button"
                        role="tab"
                        [attr.aria-selected]="activeSection() === 'kb'"
                        class="rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:focus-visible:ring-zinc-100/30"
                        [ngClass]="
                            activeSection() === 'kb'
                                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100'
                                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                        "
                        (click)="activeSection.set('kb')"
                    >
                        {{ 'supportHub.tabs.help' | transloco }}
                    </button>
                </div>

                <button
                    type="button"
                    class="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100/40"
                    (click)="startNewTicket()"
                >
                    <mat-icon
                        class="icon-size-4 !text-white dark:!text-zinc-900"
                        svgIcon="heroicons_outline:plus"
                    ></mat-icon>
                    <span>{{ 'supportHub.tickets.newTitle' | transloco }}</span>
                </button>
            </div>
        </div>
    </header>

    <div class="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
        <!-- SECTION 1: MASTER-DETAIL CHAT TICKETS -->
        @if (activeSection() === 'tickets') {
            <div class="grid min-h-[34rem] flex-1 grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 lg:grid-cols-12">
                <!-- Left Rail: Ticket Conversations -->
                <aside class="flex flex-col border-b border-zinc-200/80 dark:border-zinc-800 lg:col-span-4 lg:border-b-0 lg:border-r">
                    <div class="space-y-2.5 border-b border-zinc-200/80 bg-zinc-50/60 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/40">
                        <div class="relative">
                            <mat-icon
                                class="icon-size-4 pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500"
                                svgIcon="heroicons_outline:magnifying-glass"
                            ></mat-icon>
                            <input
                                type="search"
                                class="w-full rounded-xl border border-zinc-200/90 bg-white py-2 pl-9 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 transition focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:ring-zinc-100/10"
                                [ngModel]="ticketSearch()"
                                (ngModelChange)="ticketSearch.set($event)"
                                [placeholder]="'supportHub.tickets.searchPlaceholder' | transloco"
                            />
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5">
                            @for (f of ['all', 'open', 'closed']; track f) {
                                <button
                                    type="button"
                                    class="rounded-full border px-2.5 py-1 text-[11px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:focus-visible:ring-zinc-100/30"
                                    [ngClass]="
                                        ticketFilter() === f
                                            ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                                            : 'border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100'
                                    "
                                    (click)="ticketFilter.set($any(f))"
                                >
                                    {{ ('supportHub.tickets.filters.' + f) | transloco }}
                                </button>
                            }
                            <span class="ml-auto text-[11px] font-medium tabular-nums text-zinc-400 dark:text-zinc-500">
                                {{ filteredTickets().length }}
                            </span>
                        </div>
                    </div>

                    <div class="flex-1 divide-y divide-zinc-100 overflow-y-auto dark:divide-zinc-800/80">
                        @if (ticketsLoading()) {
                            <div class="flex justify-center py-10">
                                <mat-progress-spinner diameter="24" mode="indeterminate"></mat-progress-spinner>
                            </div>
                        } @else if (filteredTickets().length === 0) {
                            <div class="p-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
                                {{ 'supportHub.tickets.emptyTitle' | transloco }}
                            </div>
                        } @else {
                            @for (ticket of filteredTickets(); track ticket._id) {
                                <button
                                    type="button"
                                    class="block w-full px-4 py-3.5 text-left transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-900/30 dark:hover:bg-zinc-800/60 dark:focus-visible:ring-zinc-100/30"
                                    [ngClass]="
                                        selectedTicket()?._id === ticket._id
                                            ? 'border-l-2 border-l-zinc-900 bg-zinc-100/75 dark:border-l-zinc-100 dark:bg-zinc-800/75'
                                            : 'border-l-2 border-l-transparent'
                                    "
                                    (click)="selectTicket(ticket)"
                                >
                                    <div class="flex items-center justify-between gap-2">
                                        <span class="font-mono text-xs font-semibold tabular-nums text-zinc-500 dark:text-zinc-400">
                                            #{{ ticket.number }}
                                        </span>
                                        <div class="flex items-center gap-1.5">
                                            @if (ticket.priority === 'critical' || ticket.priority === 'high') {
                                                <span
                                                    class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                                                    [ngClass]="priorityBadgeClass(ticket.priority)"
                                                >
                                                    <span
                                                        class="h-1.5 w-1.5 rounded-full"
                                                        [ngClass]="priorityDotClass(ticket.priority)"
                                                        aria-hidden="true"
                                                    ></span>
                                                    <span>{{ ticket.priority }}</span>
                                                </span>
                                            }
                                            <span
                                                class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                                                [ngClass]="statusBadgeClass(ticket.status)"
                                            >
                                                <span
                                                    class="h-1.5 w-1.5 rounded-full"
                                                    [ngClass]="statusDotClass(ticket.status)"
                                                    aria-hidden="true"
                                                ></span>
                                                <span>{{ ticket.status }}</span>
                                            </span>
                                        </div>
                                    </div>
                                    <div class="mt-1 truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                        {{ ticket.title }}
                                    </div>
                                    @let rowSubject = ticketRowSubject(ticket);
                                    @if (rowSubject) {
                                        <div class="mt-0.5 truncate text-xs text-zinc-600 dark:text-zinc-300">
                                            {{ rowSubject }}
                                        </div>
                                    }
                                    @let rowApi = apiDisplayLabelForTicket(ticket);
                                    <div class="mt-2 flex flex-wrap items-center justify-between gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                                        <div class="flex min-w-0 flex-wrap items-center gap-1.5">
                                            <span>{{ ('supportTickets.quickChat.categories.' + ticket.category) | transloco }}</span>
                                            @if (rowApi) {
                                                <span class="max-w-[200px] truncate rounded-md bg-indigo-50 px-1.5 py-px font-mono text-[11px] font-medium text-indigo-700 ring-1 ring-inset ring-indigo-200/70 dark:bg-indigo-950/50 dark:text-indigo-300 dark:ring-indigo-800/60">
                                                    {{ rowApi }}
                                                </span>
                                            }
                                        </div>
                                        <span class="shrink-0 tabular-nums">{{ ticket.updatedAt | date: 'shortDate' }}</span>
                                    </div>
                                </button>
                            }
                        }
                    </div>
                </aside>

                <!-- Right Pane: Inline Composer OR Active Chat Thread -->
                <section class="flex flex-col lg:col-span-8">
                    @if (composing()) {
                        <div class="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                            <h2 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                                {{ 'supportHub.tickets.newTitle' | transloco }}
                            </h2>
                            <div class="flex flex-wrap gap-2">
                                @for (topic of topicOptions; track topic.id) {
                                    <button
                                        type="button"
                                        class="rounded-full border px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:focus-visible:ring-zinc-100/30"
                                        [ngClass]="
                                            newCategory() === topic.id
                                                ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                                                : 'border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100'
                                        "
                                        (click)="selectNewCategory(topic.id)"
                                    >
                                        {{ topic.labelKey | transloco }}
                                    </button>
                                }
                            </div>

                            @if (showNewApiPicker()) {
                                <div class="space-y-3" data-testid="support-page-api-picker-section">
                                    <div>
                                        <app-support-ticket-api-picker
                                            [required]="newCategory() === 'smartCheck'"
                                            [value]="newApi()"
                                            (valueChange)="onNewApiChange($event)"
                                        ></app-support-ticket-api-picker>
                                        @if (newCategory() === 'smartCheck' && !newApi()) {
                                            <p class="mt-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-300">
                                                {{ 'supportTickets.quickChat.newTicket.apiRequired' | transloco }}
                                            </p>
                                        }
                                    </div>

                                    <input
                                        type="text"
                                        class="w-full rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:ring-zinc-100/10"
                                        [ngModel]="newSubject()"
                                        (ngModelChange)="newSubject.set($event)"
                                        [placeholder]="'supportTickets.quickChat.newTicket.ticketSubject' | transloco"
                                    />
                                </div>
                            }

                            <input
                                type="text"
                                class="w-full rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:ring-zinc-100/10"
                                [ngModel]="newTitle()"
                                (ngModelChange)="newTitle.set($event)"
                                [placeholder]="'supportHub.tickets.subjectPlaceholder' | transloco"
                            />

                            <button
                                type="button"
                                class="flex items-center justify-between rounded-xl border px-4 py-2.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:focus-visible:ring-zinc-100/30"
                                [ngClass]="
                                    newUrgent()
                                        ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300'
                                        : 'border-zinc-200/90 bg-zinc-50 text-zinc-700 hover:bg-zinc-100/80 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:bg-zinc-800/70'
                                "
                                (click)="newUrgent.set(!newUrgent())"
                            >
                                <span>{{ 'supportHub.tickets.urgentToggle' | transloco }}</span>
                                <span
                                    class="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold"
                                    [ngClass]="
                                        newUrgent()
                                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200'
                                            : 'bg-zinc-200/80 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                                    "
                                >
                                    {{ (newUrgent() ? 'supportHub.on' : 'supportHub.off') | transloco }}
                                </span>
                            </button>

                            <textarea
                                rows="6"
                                class="w-full flex-1 rounded-xl border border-zinc-200/90 bg-white p-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:ring-zinc-100/10"
                                [ngModel]="newMessage()"
                                (ngModelChange)="newMessage.set($event)"
                                [placeholder]="'supportHub.tickets.messagePlaceholder' | transloco"
                            ></textarea>

                            @if (newError()) {
                                <div
                                    role="alert"
                                    class="rounded-xl border border-rose-200/90 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
                                >
                                    {{ newError() }}
                                </div>
                            }

                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <label class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-sm transition hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800">
                                    <input type="file" class="sr-only" multiple (change)="onFileUpload($event, 'create')" />
                                    <mat-icon class="icon-size-4" svgIcon="heroicons_outline:paper-clip"></mat-icon>
                                    <span class="tabular-nums">{{ 'supportHub.tickets.attachFile' | transloco }} ({{ newAttachments().length }})</span>
                                </label>

                                <button
                                    type="button"
                                    class="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 disabled:opacity-45 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100/40"
                                    [disabled]="!newMessage().trim() || newBusy()"
                                    (click)="submitNewTicket()"
                                >
                                    {{ 'supportHub.ask.send' | transloco }}
                                </button>
                            </div>
                        </div>
                    } @else if (selectedTicket()) {
                        @let ticket = selectedTicket()!;
                        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 px-5 py-4 dark:border-zinc-800">
                            <div class="min-w-0 flex-1">
                                <div class="flex flex-wrap items-center gap-2">
                                    <span class="font-mono text-xs font-semibold tabular-nums text-zinc-500 dark:text-zinc-400">#{{ ticket.number }}</span>
                                    <h2 class="truncate text-base font-semibold text-zinc-900 dark:text-zinc-100">
                                        {{ ticket.title }}
                                    </h2>
                                    <span
                                        class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                                        [ngClass]="statusBadgeClass(ticket.status)"
                                    >
                                        <span
                                            class="h-1.5 w-1.5 rounded-full"
                                            [ngClass]="statusDotClass(ticket.status)"
                                            aria-hidden="true"
                                        ></span>
                                        <span>{{ ticket.status }}</span>
                                    </span>
                                </div>
                                @let activeApiLabel = apiDisplayLabelForTicket(ticket);
                                @let activeSubject = ticketRowSubject(ticket);
                                @if (activeApiLabel || activeSubject) {
                                    <div class="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                                        @if (activeApiLabel) {
                                            <span class="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-0.5 font-mono font-medium text-indigo-700 ring-1 ring-inset ring-indigo-200/80 dark:bg-indigo-950/50 dark:text-indigo-300 dark:ring-indigo-800/60">
                                                <mat-icon class="icon-size-3.5 shrink-0" svgIcon="heroicons_outline:code-bracket"></mat-icon>
                                                <span>{{ activeApiLabel }}</span>
                                            </span>
                                        }
                                        @if (activeSubject) {
                                            <span class="text-zinc-600 dark:text-zinc-300">{{ activeSubject }}</span>
                                        }
                                    </div>
                                }
                            </div>

                            @if (isTicketOpen(ticket) && ticket.priority !== 'critical') {
                                <button
                                    type="button"
                                    class="shrink-0 rounded-full border border-rose-300 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40 disabled:opacity-50 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950/70"
                                    [disabled]="escalating()"
                                    (click)="escalateSelected()"
                                    data-testid="support-escalate-btn"
                                >
                                    {{ 'supportHub.tickets.escalateUrgent' | transloco }}
                                </button>
                            }
                        </div>

                        @if (isTicketOpen(ticket)) {
                            <div
                                class="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-2.5 text-xs font-medium"
                                [ngClass]="
                                    ticket.priority === 'critical'
                                        ? 'border-rose-200/90 bg-rose-50/90 text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/35 dark:text-rose-200'
                                        : 'border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white text-zinc-700 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-zinc-200'
                                "
                                data-testid="support-sla-bar"
                            >
                                <div class="flex items-center gap-1.5">
                                    <mat-icon
                                        class="icon-size-4"
                                        [ngClass]="
                                            ticket.priority === 'critical'
                                                ? 'text-rose-600 dark:text-rose-400'
                                                : 'text-indigo-600 dark:text-indigo-400'
                                        "
                                        svgIcon="heroicons_outline:clock"
                                    ></mat-icon>
                                    <span class="tabular-nums">
                                        @if (ticket.priority === 'critical') {
                                            {{ 'supportHub.tickets.urgentSlaActive' | transloco }}
                                        } @else if (ticket.firstResponseDueAt) {
                                            {{ 'supportHub.tickets.slaDue' | transloco }} {{ ticket.firstResponseDueAt | date: 'short' }}
                                        } @else {
                                            {{ 'supportHub.tickets.standardSla' | transloco }}
                                        }
                                    </span>
                                </div>
                                <span
                                    class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                                    [ngClass]="priorityBadgeClass(ticket.priority || 'normal')"
                                >
                                    <span
                                        class="h-1.5 w-1.5 rounded-full"
                                        [ngClass]="priorityDotClass(ticket.priority || 'normal')"
                                        aria-hidden="true"
                                    ></span>
                                    <span>{{ ticket.priority || 'normal' }}</span>
                                </span>
                            </div>
                        }

                        <div class="flex-1 space-y-3.5 overflow-y-auto bg-[#FAFAFA]/60 p-5 dark:bg-zinc-950/40">
                            @if (detailLoading()) {
                                <div class="flex justify-center py-10">
                                    <mat-progress-spinner diameter="24" mode="indeterminate"></mat-progress-spinner>
                                </div>
                            } @else {
                                @for (thread of ticket.threads || []; track thread._id) {
                                    <div
                                        class="flex flex-col gap-1"
                                        [ngClass]="isSupportReply(thread) ? 'items-start' : 'items-end'"
                                    >
                                        <span class="px-1 text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500">
                                            {{
                                                (isSupportReply(thread)
                                                    ? 'supportHub.tickets.supportTeam'
                                                    : 'supportHub.tickets.you') | transloco
                                            }}
                                            \xB7 {{ thread.createdAt | date: 'short' }}
                                        </span>
                                        <div
                                            class="max-w-2xl rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm"
                                            [ngClass]="
                                                isSupportReply(thread)
                                                    ? 'border border-zinc-200/85 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100'
                                                    : 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                            "
                                        >
                                            <div [appSafeHtml]="thread.message"></div>

                                            @if (getPopulatedAttachments(thread).length > 0) {
                                                <div class="mt-2.5 flex flex-wrap gap-2">
                                                    @for (att of getPopulatedAttachments(thread); track att._id) {
                                                        <button
                                                            type="button"
                                                            class="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:focus-visible:ring-zinc-100/30"
                                                            [ngClass]="
                                                                isSupportReply(thread)
                                                                    ? 'border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700'
                                                                    : 'border-white/20 bg-white/10 text-white hover:bg-white/20 dark:border-zinc-900/15 dark:bg-zinc-900/10 dark:text-zinc-900 dark:hover:bg-zinc-900/15'
                                                            "
                                                            (click)="downloadAttachment(att)"
                                                        >
                                                            <mat-icon class="icon-size-3.5" svgIcon="heroicons_outline:paper-clip"></mat-icon>
                                                            <span>{{ att.name }}</span>
                                                        </button>
                                                    }
                                                </div>
                                            }
                                        </div>
                                    </div>
                                }
                            }
                        </div>

                        @if (isTicketOpen(ticket)) {
                            <div class="flex items-end gap-2 border-t border-zinc-200/80 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/90">
                                <label class="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800">
                                    <input type="file" class="sr-only" multiple (change)="onFileUpload($event, 'reply')" />
                                    <mat-icon class="icon-size-4" svgIcon="heroicons_outline:paper-clip"></mat-icon>
                                </label>
                                <textarea
                                    rows="2"
                                    class="flex-1 resize-none rounded-xl border border-zinc-200/90 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:bg-zinc-900 dark:focus:ring-zinc-100/10"
                                    [ngModel]="replyDraft()"
                                    (ngModelChange)="replyDraft.set($event)"
                                    [placeholder]="'supportHub.tickets.replyPlaceholder' | transloco"
                                ></textarea>
                                <button
                                    type="button"
                                    class="inline-flex h-10 items-center justify-center rounded-xl bg-zinc-900 px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 disabled:opacity-45 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100/40"
                                    [disabled]="(!replyDraft().trim() && replyAttachments().length === 0) || replyBusy()"
                                    (click)="sendReply()"
                                >
                                    {{ 'supportHub.ask.send' | transloco }}
                                </button>
                            </div>
                        }
                    } @else {
                        <div class="flex flex-1 flex-col items-center justify-center p-10 text-center">
                            <div class="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200/85 bg-zinc-50 text-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-500">
                                <mat-icon class="icon-size-6" svgIcon="heroicons_outline:chat-bubble-left-right"></mat-icon>
                            </div>
                            <p class="mt-3 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                                {{ 'supportHub.tickets.emptyBody' | transloco }}
                            </p>
                        </div>
                    }
                </section>
            </div>
        }

        <!-- SECTION 2: FULL-PAGE MINI-RAG ASSISTANT -->
        @if (activeSection() === 'ask') {
            <div class="flex min-h-[34rem] flex-1 flex-col overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90">
                <div class="flex-1 space-y-4 overflow-y-auto p-6">
                    @if (askMessages().length === 0) {
                        <div class="mx-auto max-w-2xl rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-5 shadow-sm dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900">
                            <div class="flex items-start gap-3">
                                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
                                    <mat-icon
                                        class="icon-size-5 !text-white dark:!text-zinc-900"
                                        svgIcon="heroicons_outline:sparkles"
                                    ></mat-icon>
                                </span>
                                <div class="min-w-0">
                                    <h2 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                        {{ 'supportHub.ask.welcomeTitle' | transloco }}
                                    </h2>
                                    <p class="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                                        {{ 'supportHub.ask.welcomeBody' | transloco }}
                                    </p>
                                </div>
                            </div>
                        </div>
                    }

                    @for (msg of askMessages(); track msg.id) {
                        <div class="flex flex-col gap-2" [ngClass]="msg.role === 'user' ? 'items-end' : 'items-start'">
                            <div
                                class="max-w-2xl rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm"
                                [ngClass]="
                                    msg.role === 'user'
                                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                        : 'border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white text-zinc-900 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-zinc-100'
                                "
                            >
                                <div [appSafeHtml]="msg.html"></div>

                                @if (msg.livePlans && msg.livePlans.length > 0) {
                                    <div class="mt-3 divide-y divide-zinc-200/80 overflow-hidden rounded-xl border border-zinc-200/85 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
                                        @for (plan of msg.livePlans; track plan.code) {
                                            <button
                                                type="button"
                                                class="flex w-full items-start justify-between gap-3 px-3.5 py-2.5 text-left transition hover:bg-zinc-50 dark:hover:bg-zinc-800/70"
                                                (click)="navigateToRoute(plan.route)"
                                            >
                                                <div class="min-w-0 flex-1">
                                                    <div class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{{ plan.name }}</div>
                                                    @if (plan.highlights.length > 0) {
                                                        <div class="mt-0.5 line-clamp-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                                                            {{ plan.highlights.join(' \xB7 ') }}
                                                        </div>
                                                    }
                                                </div>
                                                <span class="shrink-0 font-mono text-xs font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                                                    {{ formatUsd(plan.priceUsd) }}/{{ plan.intervalLabel }}
                                                </span>
                                            </button>
                                        }
                                    </div>
                                }

                                @if (msg.quickActions && msg.quickActions.length > 0) {
                                    <div class="mt-3 flex flex-wrap gap-2">
                                        @for (action of msg.quickActions; track action.route) {
                                            <button
                                                type="button"
                                                class="rounded-lg border border-indigo-200/80 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 dark:border-indigo-800/60 dark:bg-zinc-900 dark:text-indigo-300 dark:hover:bg-indigo-950/60"
                                                (click)="navigateToRoute(action.route)"
                                            >
                                                {{ action.label }} \u2192
                                            </button>
                                        }
                                    </div>
                                }
                            </div>
                            @if (msg.role === 'assistant') {
                                <button
                                    type="button"
                                    class="text-xs font-semibold text-indigo-600 transition hover:underline dark:text-indigo-400"
                                    (click)="handoffFromAsk(msg)"
                                >
                                    {{ 'supportHub.ask.handoffTicket' | transloco }}
                                </button>
                            }
                        </div>
                    }
                </div>

                <div class="flex items-center gap-2 border-t border-zinc-200/80 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/90">
                    <input
                        type="text"
                        class="flex-1 rounded-xl border border-zinc-200/90 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:bg-zinc-900 dark:focus:ring-zinc-100/10"
                        [ngModel]="askInput()"
                        (ngModelChange)="askInput.set($event)"
                        (keydown.enter)="submitAsk()"
                        [placeholder]="'supportHub.ask.placeholder' | transloco"
                    />
                    <button
                        type="button"
                        class="rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 disabled:opacity-45 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100/40"
                        [disabled]="!askInput().trim() || askBusy()"
                        (click)="submitAsk()"
                    >
                        {{ 'supportHub.ask.send' | transloco }}
                    </button>
                </div>
            </div>
        }

        <!-- SECTION 3: DEVELOPER DOCS KNOWLEDGE BASE -->
        @if (activeSection() === 'kb') {
            <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <!-- Left Sticky Category Rail (Single-row horizontal scroll on mobile) -->
                <aside class="lg:col-span-3">
                    <div class="lg:sticky lg:top-6">
                        <div class="mb-2 hidden text-[11px] font-semibold uppercase tracking-wider text-zinc-500 lg:block dark:text-zinc-400">
                            Categories
                        </div>
                        <nav aria-label="Guide categories" class="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:border-l lg:border-zinc-200 lg:pb-0 dark:lg:border-zinc-800">
                            <button
                                type="button"
                                class="shrink-0 rounded-lg px-3 py-1.5 text-left text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 lg:-ml-px lg:rounded-none lg:border-l-2 lg:py-2 dark:focus-visible:ring-zinc-100/30"
                                [ngClass]="
                                    kbSelectedCategory() === 'all'
                                        ? 'bg-zinc-900 text-white lg:border-zinc-900 lg:bg-transparent lg:font-semibold lg:text-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:lg:border-zinc-100 dark:lg:bg-transparent dark:lg:text-zinc-100'
                                        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 lg:border-transparent lg:hover:bg-transparent dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:lg:hover:bg-transparent'
                                "
                                (click)="selectKbCategory('all')"
                            >
                                {{ 'supportHub.tickets.filters.all' | transloco }}
                            </button>
                            @for (cat of kbCategories(); track cat.id) {
                                <button
                                    type="button"
                                    class="shrink-0 rounded-lg px-3 py-1.5 text-left text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 lg:-ml-px lg:rounded-none lg:border-l-2 lg:py-2 dark:focus-visible:ring-zinc-100/30"
                                    [ngClass]="
                                        kbSelectedCategory() === cat.id
                                            ? 'bg-zinc-900 text-white lg:border-zinc-900 lg:bg-transparent lg:font-semibold lg:text-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:lg:border-zinc-100 dark:lg:bg-transparent dark:lg:text-zinc-100'
                                            : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 lg:border-transparent lg:hover:bg-transparent dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:lg:hover:bg-transparent'
                                    "
                                    (click)="selectKbCategory(cat.id)"
                                >
                                    {{ cat.label }}
                                </button>
                            }
                        </nav>

                        <div class="mt-6 hidden border-t border-zinc-200/80 pt-4 text-xs text-zinc-500 lg:block dark:border-zinc-800 dark:text-zinc-400">
                            <div class="font-medium text-zinc-700 dark:text-zinc-300">{{ 'supportHub.help.directEmail' | transloco }}</div>
                            <a href="mailto:support@mg.verifik.co" class="mt-1 inline-block font-mono text-xs text-indigo-600 hover:underline dark:text-indigo-400">
                                support&#64;mg.verifik.co
                            </a>
                        </div>
                    </div>
                </aside>

                <!-- Main Editorial Guide Directory -->
                <div class="min-w-0 lg:col-span-9">
                    <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div class="relative w-full max-w-lg">
                            <mat-icon
                                class="icon-size-4 pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500"
                                svgIcon="heroicons_outline:magnifying-glass"
                            ></mat-icon>
                            <input
                                type="search"
                                class="w-full rounded-xl border border-zinc-200/90 bg-white py-2 pl-10 pr-3.5 text-sm text-zinc-900 shadow-sm placeholder:text-zinc-400 transition focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600 dark:focus:ring-zinc-100/10"
                                [ngModel]="kbSearch()"
                                (ngModelChange)="kbSearch.set($event); loadKb()"
                                [placeholder]="'supportHub.help.searchPlaceholder' | transloco"
                            />
                        </div>
                        <span class="text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                            {{ kbArticles().length }} guides
                        </span>
                    </div>

                    @if (kbLoading()) {
                        <div class="flex justify-center py-12">
                            <mat-progress-spinner diameter="24" mode="indeterminate"></mat-progress-spinner>
                        </div>
                    } @else {
                        <div class="divide-y divide-zinc-200/80 overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-sm dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/90">
                            @for (article of kbArticles(); track article.id) {
                                <button
                                    type="button"
                                    class="group flex w-full items-start justify-between gap-4 px-4 py-4 text-left transition hover:bg-zinc-50/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-900/30 sm:px-5 dark:hover:bg-zinc-800/60 dark:focus-visible:ring-zinc-100/30"
                                    (click)="openGuideDetail(article.id)"
                                    data-testid="support-guide-card"
                                >
                                    <div class="min-w-0 flex-1">
                                        <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                                            <span class="font-semibold text-indigo-600 dark:text-indigo-400">
                                                {{ categoryLabelFor(article.category) }}
                                            </span>
                                            <span aria-hidden="true">\xB7</span>
                                            <span class="tabular-nums">{{ article.readTimeMinutes || 2 }} {{ 'supportHub.guideDetail.minRead' | transloco }}</span>
                                            @if (article.hasInteractiveApi) {
                                                <span aria-hidden="true">\xB7</span>
                                                <span class="rounded bg-zinc-100 px-1.5 py-px font-mono text-[10px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">API Playground</span>
                                            }
                                        </div>

                                        <h3 class="mt-1 text-sm font-semibold text-zinc-900 transition group-hover:text-indigo-600 sm:text-[15px] dark:text-zinc-100 dark:group-hover:text-indigo-400">
                                            {{ article.title }}
                                        </h3>
                                        <p class="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                            {{ article.summary }}
                                        </p>
                                    </div>

                                    <span
                                        class="mt-1 inline-flex shrink-0 items-center gap-1 text-xs font-medium text-zinc-400 transition group-hover:text-zinc-900 dark:group-hover:text-zinc-100"
                                        data-testid="guide-read-more-btn"
                                    >
                                        <span class="hidden sm:inline">{{ 'supportHub.guideDetail.readMore' | transloco }}</span>
                                        <mat-icon class="icon-size-4 transition-transform group-hover:translate-x-0.5" svgIcon="heroicons_outline:chevron-right"></mat-icon>
                                    </span>
                                </button>
                            }
                        </div>
                    }
                </div>
            </div>
        }
    </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SupportCenterPageComponent, { className: "SupportCenterPageComponent", filePath: "src/app/modules/support-tickets/support-center-page/support-center-page.component.ts", lineNumber: 70 });
})();
export {
  SupportCenterPageComponent
};
//# sourceMappingURL=chunk-LLX5UNJL.js.map
