import {
  WEBHOOK_EVENT_FAMILY_PATTERNS,
  WEBHOOK_INDIVIDUAL_EVENT_OPTIONS,
  WEBHOOK_SAMPLE_EVENT_TYPES,
  WebhooksService
} from "./chunk-KZWFFBJQ.js";
import {
  FuseSplashScreenService
} from "./chunk-RVACQQFN.js";
import {
  DateTime
} from "./chunk-KEGR3TMU.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UEDUUJ4L.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import {
  MatSnackBar
} from "./chunk-HO2MG2BD.js";
import {
  MAT_DIALOG_DATA,
  MatDialogClose,
  MatDialogModule,
  MatDialogRef
} from "./chunk-VI4P22AJ.js";
import {
  MatButtonModule
} from "./chunk-ZL5LUXBN.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-XSG62WKF.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService
} from "./chunk-QWSFT3VT.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  DecimalPipe,
  Inject,
  Input,
  JsonPipe,
  NgForOf,
  NgIf,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-QFOMXKRG.js";

// src/app/modules/smart-monitor/webhooks/dialogs/new-webhook-dialog.component.ts
var _c0 = () => ({ standalone: true });
var _c1 = (a0) => ({ count: a0 });
function NewWebhookDialogComponent_ng_container_0_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("webhooks.new.name_required"), " ");
  }
}
function NewWebhookDialogComponent_ng_container_0_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("webhooks.new.name_too_long"), " ");
  }
}
function NewWebhookDialogComponent_ng_container_0_option_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sampleType_r4 = ctx.$implicit;
    \u0275\u0275property("value", sampleType_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", sampleType_r4, " ");
  }
}
function NewWebhookDialogComponent_ng_container_0_span_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("webhooks.new.test_webhook"));
  }
}
function NewWebhookDialogComponent_ng_container_0_span_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275element(1, "mat-progress-spinner", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("webhooks.new.testing"), " ");
  }
}
function NewWebhookDialogComponent_ng_container_0_span_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("webhooks.new.url_description"));
  }
}
function NewWebhookDialogComponent_ng_container_0_span_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("webhooks.new.url_format"));
  }
}
function NewWebhookDialogComponent_ng_container_0_div_24_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" HTTP ", ctx_r2.testResult.statusCode, " ");
  }
}
function NewWebhookDialogComponent_ng_container_0_div_24_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.testResult.latencyMs, " ms ");
  }
}
function NewWebhookDialogComponent_ng_container_0_div_24_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275element(1, "mat-icon", 45);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("webhooks.signing.hmac_signed"), " ");
  }
}
function NewWebhookDialogComponent_ng_container_0_div_24_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.testResult.errorCode, " ");
  }
}
function NewWebhookDialogComponent_ng_container_0_div_24_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.testResult.message);
  }
}
function NewWebhookDialogComponent_ng_container_0_div_24_pre_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 48);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "json");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r2.testResult.body));
  }
}
function NewWebhookDialogComponent_ng_container_0_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275element(1, "mat-icon", 34);
    \u0275\u0275elementStart(2, "div", 35)(3, "div", 36);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 37);
    \u0275\u0275template(6, NewWebhookDialogComponent_ng_container_0_div_24_span_6_Template, 2, 1, "span", 38)(7, NewWebhookDialogComponent_ng_container_0_div_24_span_7_Template, 2, 1, "span", 38)(8, NewWebhookDialogComponent_ng_container_0_div_24_span_8_Template, 3, 1, "span", 39)(9, NewWebhookDialogComponent_ng_container_0_div_24_span_9_Template, 2, 1, "span", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, NewWebhookDialogComponent_ng_container_0_div_24_div_10_Template, 2, 1, "div", 41)(11, NewWebhookDialogComponent_ng_container_0_div_24_pre_11_Template, 3, 3, "pre", 42);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("test-ok", ctx_r2.testResult.status === "success" || ctx_r2.testResult.reachable === true)("test-fail", ctx_r2.testResult.status === "fail" || ctx_r2.testResult.reachable === false);
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", ctx_r2.testResult.status === "success" || ctx_r2.testResult.reachable === true ? "heroicons_outline:check-circle" : "heroicons_outline:x-circle");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.testResult.status === "success" || ctx_r2.testResult.reachable === true ? t_r2("webhooks.new.test_success_message") : t_r2("webhooks.new.test_failed_message"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.testResult.statusCode != null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.testResult.latencyMs != null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.testResult.signed === true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.testResult.errorCode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.testResult.message);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.testResult.body);
  }
}
function NewWebhookDialogComponent_ng_container_0_span_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("webhooks.new.description_required"), " ");
  }
}
function NewWebhookDialogComponent_ng_container_0_span_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("webhooks.events_filter.all_hint"), " ");
  }
}
function NewWebhookDialogComponent_ng_container_0_div_42_button_5_mat_icon_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 57);
  }
}
function NewWebhookDialogComponent_ng_container_0_div_42_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function NewWebhookDialogComponent_ng_container_0_div_42_button_5_Template_button_click_0_listener() {
      const pattern_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.toggleEventPattern(pattern_r6));
    });
    \u0275\u0275template(1, NewWebhookDialogComponent_ng_container_0_div_42_button_5_mat_icon_1_Template, 1, 0, "mat-icon", 56);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pattern_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected", ctx_r2.isEventSelected(pattern_r6));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isEventSelected(pattern_r6));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pattern_r6);
  }
}
function NewWebhookDialogComponent_ng_container_0_div_42_button_10_mat_icon_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 57);
  }
}
function NewWebhookDialogComponent_ng_container_0_div_42_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function NewWebhookDialogComponent_ng_container_0_div_42_button_10_Template_button_click_0_listener() {
      const eventName_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.toggleEventPattern(eventName_r8));
    });
    \u0275\u0275template(1, NewWebhookDialogComponent_ng_container_0_div_42_button_10_mat_icon_1_Template, 1, 0, "mat-icon", 56);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const eventName_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected", ctx_r2.isEventSelected(eventName_r8));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isEventSelected(eventName_r8));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(eventName_r8);
  }
}
function NewWebhookDialogComponent_ng_container_0_div_42_div_11_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function NewWebhookDialogComponent_ng_container_0_div_42_div_11_button_4_Template_button_click_0_listener() {
      const customEvent_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.toggleEventPattern(customEvent_r10));
    });
    \u0275\u0275element(1, "mat-icon", 57);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const customEvent_r10 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(customEvent_r10);
  }
}
function NewWebhookDialogComponent_ng_container_0_div_42_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "span", 51);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 52);
    \u0275\u0275template(4, NewWebhookDialogComponent_ng_container_0_div_42_div_11_button_4_Template, 4, 1, "button", 58);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("webhooks.events_filter.custom_label"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.extraCustomEvents);
  }
}
function NewWebhookDialogComponent_ng_container_0_div_42_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("webhooks.events_filter.select_at_least_one"), " ");
  }
}
function NewWebhookDialogComponent_ng_container_0_div_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "div", 50)(2, "span", 51);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 52);
    \u0275\u0275template(5, NewWebhookDialogComponent_ng_container_0_div_42_button_5_Template, 4, 4, "button", 53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 50)(7, "span", 51);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 52);
    \u0275\u0275template(10, NewWebhookDialogComponent_ng_container_0_div_42_button_10_Template, 4, 4, "button", 53);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, NewWebhookDialogComponent_ng_container_0_div_42_div_11_Template, 5, 2, "div", 54)(12, NewWebhookDialogComponent_ng_container_0_div_42_span_12_Template, 2, 1, "span", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("webhooks.events_filter.groups_label"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.eventFamilyPatterns);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("webhooks.events_filter.individual_label"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.individualEventOptions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.extraCustomEvents.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isEventsSelectionInvalid);
  }
}
function NewWebhookDialogComponent_ng_container_0_span_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("webhooks.timeout.invalid"), " ");
  }
}
function NewWebhookDialogComponent_ng_container_0_button_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 60);
    \u0275\u0275listener("click", function NewWebhookDialogComponent_ng_container_0_button_52_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.delete());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("webhooks.new.delete"));
  }
}
function NewWebhookDialogComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "h2", 2);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "form", 3)(5, "div", 4)(6, "label", 5);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 6);
    \u0275\u0275template(9, NewWebhookDialogComponent_ng_container_0_span_9_Template, 2, 1, "span", 7)(10, NewWebhookDialogComponent_ng_container_0_span_10_Template, 2, 1, "span", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 4)(12, "div", 8)(13, "label", 5);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 9)(16, "select", 10);
    \u0275\u0275twoWayListener("ngModelChange", function NewWebhookDialogComponent_ng_container_0_Template_select_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.testEventType, $event) || (ctx_r2.testEventType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(17, NewWebhookDialogComponent_ng_container_0_option_17_Template, 2, 2, "option", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 12);
    \u0275\u0275listener("click", function NewWebhookDialogComponent_ng_container_0_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.testWebhook());
    });
    \u0275\u0275template(19, NewWebhookDialogComponent_ng_container_0_span_19_Template, 2, 1, "span", 13)(20, NewWebhookDialogComponent_ng_container_0_span_20_Template, 3, 1, "span", 14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "input", 15);
    \u0275\u0275listener("input", function NewWebhookDialogComponent_ng_container_0_Template_input_input_21_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.validateURL($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, NewWebhookDialogComponent_ng_container_0_span_22_Template, 2, 1, "span", 16)(23, NewWebhookDialogComponent_ng_container_0_span_23_Template, 2, 1, "span", 7)(24, NewWebhookDialogComponent_ng_container_0_div_24_Template, 12, 12, "div", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 4)(26, "label", 5);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275element(28, "textarea", 18);
    \u0275\u0275template(29, NewWebhookDialogComponent_ng_container_0_span_29_Template, 2, 1, "span", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 4)(31, "div", 8)(32, "label", 5);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 19);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 20)(37, "button", 21);
    \u0275\u0275listener("click", function NewWebhookDialogComponent_ng_container_0_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setEventsMode("all"));
    });
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "button", 21);
    \u0275\u0275listener("click", function NewWebhookDialogComponent_ng_container_0_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setEventsMode("custom"));
    });
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(41, NewWebhookDialogComponent_ng_container_0_span_41_Template, 2, 1, "span", 16)(42, NewWebhookDialogComponent_ng_container_0_div_42_Template, 13, 6, "div", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "div", 4)(44, "div", 8)(45, "label", 5);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span", 19);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(49, "input", 23);
    \u0275\u0275template(50, NewWebhookDialogComponent_ng_container_0_span_50_Template, 2, 1, "span", 7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 24);
    \u0275\u0275template(52, NewWebhookDialogComponent_ng_container_0_button_52_Template, 2, 1, "button", 25);
    \u0275\u0275element(53, "span", 26);
    \u0275\u0275elementStart(54, "button", 27);
    \u0275\u0275text(55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "button", 28);
    \u0275\u0275listener("click", function NewWebhookDialogComponent_ng_container_0_Template_button_click_56_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.data ? ctx_r2.update() : ctx_r2.create());
    });
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_13_0;
    let tmp_16_0;
    let tmp_17_0;
    let tmp_18_0;
    let tmp_21_0;
    let tmp_22_0;
    let tmp_33_0;
    let tmp_34_0;
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.data ? t_r2("webhooks.new.edit_title") : t_r2("webhooks.new.title"));
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.fieldsForm);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("webhooks.new.name"));
    \u0275\u0275advance();
    \u0275\u0275classProp("field-input-invalid", ((tmp_5_0 = ctx_r2.fieldsForm.get("name")) == null ? null : tmp_5_0.invalid) && ((tmp_5_0 = ctx_r2.fieldsForm.get("name")) == null ? null : tmp_5_0.touched));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_6_0 = ctx_r2.fieldsForm.get("name")) == null ? null : tmp_6_0.hasError("required")) && ((tmp_6_0 = ctx_r2.fieldsForm.get("name")) == null ? null : tmp_6_0.touched));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_7_0 = ctx_r2.fieldsForm.get("name")) == null ? null : tmp_7_0.hasError("maxlength")) && ((tmp_7_0 = ctx_r2.fieldsForm.get("name")) == null ? null : tmp_7_0.touched));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("webhooks.new.url"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.testEventType);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(43, _c0));
    \u0275\u0275attribute("aria-label", t_r2("webhooks.test.event_type_label"));
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.sampleEventTypes);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.testingWebhook || !((tmp_13_0 = ctx_r2.fieldsForm.get("url")) == null ? null : tmp_13_0.value) || ((tmp_13_0 = ctx_r2.fieldsForm.get("url")) == null ? null : tmp_13_0.invalid) || ctx_r2.urlError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.testingWebhook);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.testingWebhook);
    \u0275\u0275advance();
    \u0275\u0275classProp("field-input-invalid", (((tmp_16_0 = ctx_r2.fieldsForm.get("url")) == null ? null : tmp_16_0.invalid) || ctx_r2.urlError) && ((tmp_16_0 = ctx_r2.fieldsForm.get("url")) == null ? null : tmp_16_0.touched));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !((tmp_17_0 = ctx_r2.fieldsForm.get("url")) == null ? null : tmp_17_0.touched) || !ctx_r2.urlError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_18_0 = ctx_r2.fieldsForm.get("url")) == null ? null : tmp_18_0.touched) && ctx_r2.urlError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.testResult);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("webhooks.new.description1"));
    \u0275\u0275advance();
    \u0275\u0275classProp("field-input-invalid", ((tmp_21_0 = ctx_r2.fieldsForm.get("description")) == null ? null : tmp_21_0.invalid) && ((tmp_21_0 = ctx_r2.fieldsForm.get("description")) == null ? null : tmp_21_0.touched));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_22_0 = ctx_r2.fieldsForm.get("description")) == null ? null : tmp_22_0.hasError("required")) && ((tmp_22_0 = ctx_r2.fieldsForm.get("description")) == null ? null : tmp_22_0.touched));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("webhooks.events_filter.label"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.eventsMode === "all" ? t_r2("webhooks.events_filter.all_events") : t_r2("webhooks.events_filter.selected_count", \u0275\u0275pureFunction1(44, _c1, ctx_r2.selectedEvents.length)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r2.eventsMode === "all");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("webhooks.events_filter.all_events"), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r2.eventsMode === "custom");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("webhooks.events_filter.specific_events"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.eventsMode === "all");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.eventsMode === "custom");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("webhooks.timeout.label"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("webhooks.timeout.range_hint"));
    \u0275\u0275advance();
    \u0275\u0275classProp("field-input-invalid", ((tmp_33_0 = ctx_r2.fieldsForm.get("timeoutMs")) == null ? null : tmp_33_0.invalid) && ((tmp_33_0 = ctx_r2.fieldsForm.get("timeoutMs")) == null ? null : tmp_33_0.touched));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_34_0 = ctx_r2.fieldsForm.get("timeoutMs")) == null ? null : tmp_34_0.invalid) && ((tmp_34_0 = ctx_r2.fieldsForm.get("timeoutMs")) == null ? null : tmp_34_0.touched));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.data);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("webhooks.new.cancel"));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.fieldsForm.invalid || ctx_r2.isEventsSelectionInvalid);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2(ctx_r2.data ? "webhooks.new.update" : "webhooks.new.create"), " ");
  }
}
var NewWebhookDialogComponent = class _NewWebhookDialogComponent {
  constructor(data) {
    this.data = data;
    this._fb = inject(FormBuilder);
    this._service = inject(WebhooksService);
    this._splash = inject(FuseSplashScreenService);
    this._snack = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._dialogRef = inject(MatDialogRef);
    this.eventFamilyPatterns = WEBHOOK_EVENT_FAMILY_PATTERNS;
    this.individualEventOptions = WEBHOOK_INDIVIDUAL_EVENT_OPTIONS;
    this.sampleEventTypes = WEBHOOK_SAMPLE_EVENT_TYPES;
    this.urlError = false;
    this.testingWebhook = false;
    this.testEventType = "health_check";
    this.testResult = null;
    this.eventsMode = "all";
    this.selectedEvents = [];
    this.fieldsForm = this._fb.group({
      name: ["", [Validators.required, Validators.maxLength(40)]],
      url: ["", [Validators.required]],
      description: ["", [Validators.required, Validators.maxLength(400)]],
      timeoutMs: [1e4, [Validators.min(2e3), Validators.max(15e3)]],
      isActive: [true]
    });
    if (this.data) {
      this.fieldsForm.patchValue({
        name: this.data["name"] ?? "",
        url: this.data["url"] ?? "",
        description: this.data["description"] ?? "",
        timeoutMs: typeof this.data["timeoutMs"] === "number" && !Number.isNaN(this.data["timeoutMs"]) ? this.data["timeoutMs"] : 1e4,
        isActive: this.data["isActive"] ?? true
      });
      const existingEvents = Array.isArray(this.data["events"]) ? this.data["events"].filter((e) => typeof e === "string" && e.trim().length > 0) : [];
      if (existingEvents.length > 0) {
        this.eventsMode = "custom";
        this.selectedEvents = [...new Set(existingEvents)];
      }
    }
  }
  ngOnInit() {
  }
  get extraCustomEvents() {
    const known = /* @__PURE__ */ new Set([...this.eventFamilyPatterns, ...this.individualEventOptions]);
    return this.selectedEvents.filter((eventName) => !known.has(eventName));
  }
  get isEventsSelectionInvalid() {
    return this.eventsMode === "custom" && this.selectedEvents.length === 0;
  }
  setEventsMode(mode) {
    this.eventsMode = mode;
    if (mode === "all") {
      this.selectedEvents = [];
    }
  }
  isEventSelected(pattern) {
    return this.selectedEvents.includes(pattern);
  }
  toggleEventPattern(pattern) {
    if (this.selectedEvents.includes(pattern)) {
      this.selectedEvents = this.selectedEvents.filter((item) => item !== pattern);
    } else {
      this.selectedEvents = [...this.selectedEvents, pattern];
    }
  }
  _buildPayload() {
    const raw = this.fieldsForm.value;
    const parsedTimeout = Number(raw.timeoutMs);
    const timeoutMs = Number.isFinite(parsedTimeout) && parsedTimeout >= 2e3 && parsedTimeout <= 15e3 ? Math.round(parsedTimeout) : 1e4;
    return {
      name: raw.name,
      url: raw.url,
      description: raw.description,
      isActive: raw.isActive,
      events: this.eventsMode === "custom" ? [...this.selectedEvents] : [],
      timeoutMs
    };
  }
  _toast(msg, isError) {
    this._snack.open(msg, void 0, {
      duration: 3e3,
      panelClass: isError ? ["bg-red-900", "text-white"] : ["bg-gray-900", "text-white"]
    });
  }
  create() {
    this.urlError = false;
    if (!this.validateLastURL(this.fieldsForm.value.url)) {
      this.urlError = true;
      return;
    }
    if (this.isEventsSelectionInvalid) {
      return;
    }
    this._splash.show();
    const body = this._buildPayload();
    this._service.create(body).subscribe({
      next: (response) => {
        this._splash.hide();
        this._toast(this._transloco.translate("webhooks.messages.saved"), false);
        const savedWebhook = response?.data ?? null;
        const signingSecret = typeof savedWebhook?.["signingSecret"] === "string" ? savedWebhook["signingSecret"] : null;
        const payload = {
          refreshList: true,
          savedWebhook,
          signingSecret
        };
        this._dialogRef.close(payload);
      },
      error: () => {
        this._splash.hide();
        this._toast(this._transloco.translate("webhooks.messages.request_failed"), true);
      }
    });
  }
  validateURL(ev) {
    const input = ev.target;
    const url = input.value;
    if (!url?.length) {
      this.urlError = false;
      return;
    }
    this.urlError = !/^https?:\/\//.test(url);
  }
  validateLastURL(url) {
    if (!url?.length)
      return false;
    return /^https?:\/\//.test(url);
  }
  update() {
    if (this.isEventsSelectionInvalid) {
      return;
    }
    this._splash.show();
    const body = this._buildPayload();
    const id = this.data?.["_id"];
    this._service.update(id, body).subscribe({
      next: (response) => {
        this._splash.hide();
        const payload = {
          refreshList: true,
          savedWebhook: response?.data ?? null
        };
        this._dialogRef.close(payload);
      },
      error: () => {
        this._splash.hide();
        this._toast(this._transloco.translate("webhooks.messages.request_failed"), true);
      }
    });
  }
  delete() {
    const id = this.data?.["_id"];
    this._splash.show();
    this._service.delete(id).subscribe({
      next: () => {
        this._splash.hide();
        this._dialogRef.close({ deleted: true });
      },
      error: () => {
        this._splash.hide();
        this._toast(this._transloco.translate("webhooks.messages.request_failed"), true);
      }
    });
  }
  testWebhook() {
    const url = this.fieldsForm.get("url")?.value;
    if (!url) {
      this._toast(this._transloco.translate("webhooks.new.url_required_for_test"), true);
      return;
    }
    if (!this.validateLastURL(url)) {
      this.urlError = true;
      this._toast(this._transloco.translate("webhooks.new.invalid_url"), true);
      return;
    }
    this.testingWebhook = true;
    this.testResult = null;
    const webhookId = typeof this.data?.["_id"] === "string" ? this.data["_id"] : void 0;
    const testParams = webhookId ? { webhookId, url, type: this.testEventType } : { url, type: this.testEventType };
    this._service.test(testParams).subscribe({
      next: (response) => {
        this.testingWebhook = false;
        this.testResult = response.data;
        if (response.data?.status === "success" || response.data?.reachable === true) {
          this._toast(this._transloco.translate("webhooks.new.test_success"), false);
        } else {
          this._toast(this._transloco.translate("webhooks.new.test_failed"), true);
        }
      },
      error: (error) => {
        this.testingWebhook = false;
        this.testResult = {
          status: "fail",
          reachable: false,
          message: error.error?.message || this._transloco.translate("webhooks.new.test_error")
        };
        this._toast(this._transloco.translate("webhooks.new.test_error"), true);
      }
    });
  }
  static {
    this.\u0275fac = function NewWebhookDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NewWebhookDialogComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NewWebhookDialogComponent, selectors: [["new-webhook-dialog"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "dialog-shell"], [1, "dialog-title"], [1, "form-stack", 3, "formGroup"], [1, "field"], [1, "field-label"], ["type", "text", "formControlName", "name", 1, "field-input"], ["class", "field-error", 4, "ngIf"], [1, "field-row-label"], [1, "test-inline-controls"], [1, "test-type-select", 3, "ngModelChange", "ngModel", "ngModelOptions"], [3, "value", 4, "ngFor", "ngForOf"], ["type", "button", 1, "text-link", 3, "click", "disabled"], [4, "ngIf"], ["class", "inline-flex items-center gap-2", 4, "ngIf"], ["type", "url", "formControlName", "url", 1, "field-input", 3, "input"], ["class", "field-hint", 4, "ngIf"], ["class", "test-result", 3, "test-ok", "test-fail", 4, "ngIf"], ["formControlName", "description", "rows", "3", 1, "field-textarea"], [1, "field-hint"], ["role", "radiogroup", 1, "mode-segmented"], ["type", "button", 1, "mode-btn", 3, "click"], ["class", "events-picker", 4, "ngIf"], ["type", "number", "formControlName", "timeoutMs", "min", "2000", "max", "15000", "step", "500", 1, "field-input", "field-input-sm"], [1, "dialog-actions"], ["type", "button", "class", "btn-danger-ghost", 3, "click", 4, "ngIf"], [1, "flex-1"], ["type", "button", "mat-dialog-close", "", 1, "btn-secondary"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], [1, "field-error"], [3, "value"], [1, "inline-flex", "items-center", "gap-2"], ["diameter", "14", "mode", "indeterminate"], [1, "test-result"], [1, "test-icon", 3, "svgIcon"], [1, "test-body"], [1, "test-msg"], [1, "test-badges"], ["class", "test-badge", 4, "ngIf"], ["class", "test-badge test-badge-signed", 4, "ngIf"], ["class", "test-badge test-badge-err", 4, "ngIf"], ["class", "test-meta", 4, "ngIf"], ["class", "test-json", 4, "ngIf"], [1, "test-badge"], [1, "test-badge", "test-badge-signed"], ["svgIcon", "heroicons_outline:shield-check", 1, "test-badge-ic"], [1, "test-badge", "test-badge-err"], [1, "test-meta"], [1, "test-json"], [1, "events-picker"], [1, "picker-group"], [1, "picker-group-label"], [1, "pattern-chips"], ["type", "button", "class", "pattern-chip", 3, "selected", "click", 4, "ngFor", "ngForOf"], ["class", "picker-group", 4, "ngIf"], ["type", "button", 1, "pattern-chip", 3, "click"], ["class", "pattern-check", "svgIcon", "heroicons_outline:check", 4, "ngIf"], ["svgIcon", "heroicons_outline:check", 1, "pattern-check"], ["type", "button", "class", "pattern-chip selected", 3, "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "pattern-chip", "selected", 3, "click"], ["type", "button", 1, "btn-danger-ghost", 3, "click"]], template: function NewWebhookDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, NewWebhookDialogComponent_ng_container_0_Template, 58, 46, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      NgForOf,
      NgIf,
      JsonPipe,
      FormsModule,
      \u0275NgNoValidate,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      NumberValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      MinValidator,
      MaxValidator,
      NgModel,
      ReactiveFormsModule,
      FormGroupDirective,
      FormControlName,
      TranslocoModule,
      TranslocoDirective,
      MatDialogModule,
      MatDialogClose,
      MatButtonModule,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner
    ], styles: ['@charset "UTF-8";\n\n\n\n.dialog-shell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.15rem;\n  min-width: min(100vw - 2rem, 520px);\n  max-height: 82vh;\n  overflow-y: auto;\n  padding: 0.25rem;\n}\n.dialog-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.375rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n}\n.form-stack[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.1rem;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.field-row-label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.field-label[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(55, 65, 81);\n}\n.field-input[_ngcontent-%COMP%], \n.field-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  border-radius: 10px;\n  border: 1px solid rgb(229, 231, 235);\n  background: rgb(249, 250, 251);\n  padding: 0.65rem 0.85rem;\n  font-size: 0.875rem;\n  color: rgb(17, 24, 39);\n  outline: none;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.field-input-sm[_ngcontent-%COMP%] {\n  max-width: 180px;\n  font-variant-numeric: tabular-nums;\n}\n.field-input[_ngcontent-%COMP%]:focus, \n.field-textarea[_ngcontent-%COMP%]:focus {\n  border-color: rgb(59, 130, 246);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);\n  background: #fff;\n}\n.field-input-invalid[_ngcontent-%COMP%] {\n  border-color: rgb(248, 113, 113);\n}\n.field-hint[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n}\n.field-error[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(220, 38, 38);\n}\n.test-inline-controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n}\n.test-type-select[_ngcontent-%COMP%] {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 8px;\n  background: rgb(249, 250, 251);\n  color: rgb(55, 65, 81);\n  font-size: 0.72rem;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  padding: 0.25rem 0.45rem;\n  max-width: 210px;\n}\n.text-link[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: rgb(37, 99, 235);\n  cursor: pointer;\n  padding: 0.25rem 0.45rem;\n  border-radius: 6px;\n}\n.text-link[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(239, 246, 255);\n}\n.text-link[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.test-result[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.65rem;\n  margin-top: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 10px;\n  border: 1px solid rgb(229, 231, 235);\n}\n.test-ok[_ngcontent-%COMP%] {\n  background: rgb(240, 253, 244);\n  border-color: rgb(187, 247, 208);\n}\n.test-fail[_ngcontent-%COMP%] {\n  background: rgb(254, 242, 242);\n  border-color: rgb(254, 202, 202);\n}\n.test-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 22px;\n  height: 22px;\n  font-size: 22px;\n}\n.test-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.test-msg[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  font-weight: 600;\n}\n.test-badges[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n  margin-top: 0.35rem;\n}\n.test-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  padding: 0.15rem 0.45rem;\n  border-radius: 999px;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  background: rgba(15, 23, 42, 0.06);\n  color: rgb(51, 65, 85);\n}\n.test-badge-signed[_ngcontent-%COMP%] {\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n  border: 1px solid rgb(191, 219, 254);\n}\n.test-badge-err[_ngcontent-%COMP%] {\n  background: rgb(254, 226, 226);\n  color: rgb(185, 28, 28);\n}\n.test-badge-ic[_ngcontent-%COMP%] {\n  width: 13px;\n  height: 13px;\n  font-size: 13px;\n}\n.test-meta[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(75, 85, 99);\n  margin-top: 0.3rem;\n}\n.test-json[_ngcontent-%COMP%] {\n  margin: 0.5rem 0 0;\n  padding: 0.5rem;\n  border-radius: 8px;\n  background: #fff;\n  font-size: 0.7rem;\n  max-height: 8rem;\n  overflow: auto;\n}\n.mode-segmented[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 0.35rem;\n  padding: 0.25rem;\n  border-radius: 10px;\n  background: rgb(245, 245, 244);\n  border: 1px solid rgb(231, 229, 228);\n}\n.mode-btn[_ngcontent-%COMP%] {\n  border: 1px solid transparent;\n  background: transparent;\n  border-radius: 8px;\n  padding: 0.45rem 0.65rem;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: rgb(87, 83, 78);\n  cursor: pointer;\n  transition:\n    background 0.15s ease,\n    color 0.15s ease,\n    border-color 0.15s ease;\n}\n.mode-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(28, 25, 23);\n}\n.mode-btn.active[_ngcontent-%COMP%] {\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border-color: rgb(214, 211, 209);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n}\n.events-picker[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  padding: 0.75rem;\n  border-radius: 12px;\n  border: 1px solid rgb(231, 229, 228);\n  background: rgb(250, 250, 249);\n}\n.picker-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.picker-group-label[_ngcontent-%COMP%] {\n  font-size: 0.6875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: rgb(120, 113, 108);\n}\n.pattern-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n}\n.pattern-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  padding: 0.32rem 0.6rem;\n  border-radius: 8px;\n  border: 1px solid rgb(214, 211, 209);\n  background: #fff;\n  color: rgb(68, 64, 60);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.71rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    color 0.15s ease;\n}\n.pattern-chip[_ngcontent-%COMP%]:hover {\n  border-color: rgb(148, 163, 184);\n  background: rgb(248, 250, 252);\n}\n.pattern-chip.selected[_ngcontent-%COMP%] {\n  border-color: rgb(37, 99, 235);\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n  font-weight: 600;\n}\n.pattern-check[_ngcontent-%COMP%] {\n  width: 13px;\n  height: 13px;\n  font-size: 13px;\n}\n.dialog-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  padding-top: 1rem;\n  margin-top: 0.25rem;\n  border-top: 1px solid rgb(243, 244, 246);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  border-radius: 10px;\n  border: 1px solid rgb(229, 231, 235);\n  background: #fff;\n  padding: 0.55rem 1rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: rgb(55, 65, 81);\n  cursor: pointer;\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  background: rgb(249, 250, 251);\n}\n.btn-primary[_ngcontent-%COMP%] {\n  border-radius: 10px;\n  border: none;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  padding: 0.55rem 1.1rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);\n}\n.btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(29, 78, 216);\n}\n.btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.btn-danger-ghost[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  color: rgb(220, 38, 38);\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 0.5rem 0.25rem;\n  margin-right: auto;\n}\n.btn-danger-ghost[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.dark[_nghost-%COMP%]   .dialog-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .dialog-title[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .field-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-label[_ngcontent-%COMP%] {\n  color: rgb(203, 213, 225);\n}\n.dark[_nghost-%COMP%]   .field-input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-input[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .field-textarea[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-textarea[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .field-input[_ngcontent-%COMP%]::placeholder, .dark   [_nghost-%COMP%]   .field-input[_ngcontent-%COMP%]::placeholder, \n.dark[_nghost-%COMP%]   .field-textarea[_ngcontent-%COMP%]::placeholder, .dark   [_nghost-%COMP%]   .field-textarea[_ngcontent-%COMP%]::placeholder {\n  color: rgb(100, 116, 139);\n}\n.dark[_nghost-%COMP%]   .field-input[_ngcontent-%COMP%]:focus, .dark   [_nghost-%COMP%]   .field-input[_ngcontent-%COMP%]:focus, \n.dark[_nghost-%COMP%]   .field-textarea[_ngcontent-%COMP%]:focus, .dark   [_nghost-%COMP%]   .field-textarea[_ngcontent-%COMP%]:focus {\n  border-color: rgb(96, 165, 250);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.35);\n  background: rgb(30, 41, 59);\n}\n.dark[_nghost-%COMP%]   .field-input-invalid[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-input-invalid[_ngcontent-%COMP%] {\n  border-color: rgb(248, 113, 113);\n}\n.dark[_nghost-%COMP%]   .field-hint[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-hint[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .field-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-error[_ngcontent-%COMP%] {\n  color: rgb(252, 165, 165);\n}\n.dark[_nghost-%COMP%]   .test-type-select[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-type-select[_ngcontent-%COMP%] {\n  border-color: rgb(71, 85, 105);\n  background: rgb(15, 23, 42);\n  color: rgb(226, 232, 240);\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .text-link[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .text-link[_ngcontent-%COMP%] {\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .text-link[_ngcontent-%COMP%]:hover:not(:disabled), .dark   [_nghost-%COMP%]   .text-link[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgba(37, 99, 235, 0.22);\n}\n.dark[_nghost-%COMP%]   .test-result[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-result[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n.dark[_nghost-%COMP%]   .test-ok[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-ok[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.12);\n  border-color: rgba(74, 222, 128, 0.35);\n}\n.dark[_nghost-%COMP%]   .test-ok[_ngcontent-%COMP%]   .test-msg[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-ok[_ngcontent-%COMP%]   .test-msg[_ngcontent-%COMP%] {\n  color: rgb(187, 247, 208);\n}\n.dark[_nghost-%COMP%]   .test-ok[_ngcontent-%COMP%]   .test-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-ok[_ngcontent-%COMP%]   .test-icon[_ngcontent-%COMP%] {\n  color: rgb(74, 222, 128);\n}\n.dark[_nghost-%COMP%]   .test-fail[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-fail[_ngcontent-%COMP%] {\n  background: rgba(248, 113, 113, 0.08);\n  border-color: rgba(248, 113, 113, 0.35);\n}\n.dark[_nghost-%COMP%]   .test-fail[_ngcontent-%COMP%]   .test-msg[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-fail[_ngcontent-%COMP%]   .test-msg[_ngcontent-%COMP%] {\n  color: rgb(254, 202, 202);\n}\n.dark[_nghost-%COMP%]   .test-fail[_ngcontent-%COMP%]   .test-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-fail[_ngcontent-%COMP%]   .test-icon[_ngcontent-%COMP%] {\n  color: rgb(248, 113, 113);\n}\n.dark[_nghost-%COMP%]   .test-badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-badge[_ngcontent-%COMP%] {\n  background: rgba(148, 163, 184, 0.16);\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .test-badge-signed[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-badge-signed[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.22);\n  color: rgb(191, 219, 254);\n  border-color: rgba(96, 165, 250, 0.45);\n}\n.dark[_nghost-%COMP%]   .test-badge-err[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-badge-err[_ngcontent-%COMP%] {\n  background: rgba(248, 113, 113, 0.18);\n  color: rgb(254, 202, 202);\n}\n.dark[_nghost-%COMP%]   .test-meta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-meta[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .test-json[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-json[_ngcontent-%COMP%] {\n  background: rgb(15, 23, 42);\n  color: rgb(226, 232, 240);\n  border: 1px solid rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .mode-segmented[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .mode-segmented[_ngcontent-%COMP%] {\n  background: rgb(15, 23, 42);\n  border-color: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .mode-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .mode-btn[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .mode-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .mode-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .mode-btn.active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .mode-btn.active[_ngcontent-%COMP%] {\n  background: rgb(30, 41, 59);\n  color: rgb(248, 250, 252);\n  border-color: rgb(71, 85, 105);\n  box-shadow: none;\n}\n.dark[_nghost-%COMP%]   .events-picker[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .events-picker[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .picker-group-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .picker-group-label[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .pattern-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pattern-chip[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n  color: rgb(203, 213, 225);\n}\n.dark[_nghost-%COMP%]   .pattern-chip[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .pattern-chip[_ngcontent-%COMP%]:hover {\n  border-color: rgb(100, 116, 139);\n  background: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .pattern-chip.selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pattern-chip.selected[_ngcontent-%COMP%] {\n  border-color: rgba(96, 165, 250, 0.65);\n  background: rgba(37, 99, 235, 0.24);\n  color: rgb(191, 219, 254);\n}\n.dark[_nghost-%COMP%]   .dialog-actions[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .dialog-actions[_ngcontent-%COMP%] {\n  border-top-color: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .btn-primary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: rgb(59, 130, 246);\n  color: rgb(255, 255, 255) !important;\n}\n.dark[_nghost-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover:not(:disabled), .dark   [_nghost-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(37, 99, 235);\n}\n.dark[_nghost-%COMP%]   .btn-primary[_ngcontent-%COMP%]:disabled, .dark   [_nghost-%COMP%]   .btn-primary[_ngcontent-%COMP%]:disabled {\n  color: rgb(255, 255, 255) !important;\n}\n.dark[_nghost-%COMP%]   .btn-danger-ghost[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-danger-ghost[_ngcontent-%COMP%] {\n  color: rgb(252, 165, 165);\n}\n/*# sourceMappingURL=new-webhook-dialog.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NewWebhookDialogComponent, [{
    type: Component,
    args: [{ selector: "new-webhook-dialog", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      TranslocoModule,
      MatDialogModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: `<ng-container *transloco="let t">
    <div class="dialog-shell">
        <h2 class="dialog-title">{{ data ? t('webhooks.new.edit_title') : t('webhooks.new.title') }}</h2>

        <form [formGroup]="fieldsForm" class="form-stack">
            <div class="field">
                <label class="field-label">{{ t('webhooks.new.name') }}</label>
                <input
                    type="text"
                    formControlName="name"
                    class="field-input"
                    [class.field-input-invalid]="fieldsForm.get('name')?.invalid && fieldsForm.get('name')?.touched"
                />
                <span class="field-error" *ngIf="fieldsForm.get('name')?.hasError('required') && fieldsForm.get('name')?.touched">
                    {{ t('webhooks.new.name_required') }}
                </span>
                <span class="field-error" *ngIf="fieldsForm.get('name')?.hasError('maxlength') && fieldsForm.get('name')?.touched">
                    {{ t('webhooks.new.name_too_long') }}
                </span>
            </div>

            <div class="field">
                <div class="field-row-label">
                    <label class="field-label">{{ t('webhooks.new.url') }}</label>
                    <div class="test-inline-controls">
                        <select
                            class="test-type-select"
                            [(ngModel)]="testEventType"
                            [ngModelOptions]="{ standalone: true }"
                            [attr.aria-label]="t('webhooks.test.event_type_label')"
                        >
                            <option *ngFor="let sampleType of sampleEventTypes" [value]="sampleType">
                                {{ sampleType }}
                            </option>
                        </select>
                        <button
                            type="button"
                            class="text-link"
                            (click)="testWebhook()"
                            [disabled]="testingWebhook || !fieldsForm.get('url')?.value || fieldsForm.get('url')?.invalid || urlError"
                        >
                            <span *ngIf="!testingWebhook">{{ t('webhooks.new.test_webhook') }}</span>
                            <span *ngIf="testingWebhook" class="inline-flex items-center gap-2">
                                <mat-progress-spinner diameter="14" mode="indeterminate"></mat-progress-spinner>
                                {{ t('webhooks.new.testing') }}
                            </span>
                        </button>
                    </div>
                </div>
                <input
                    type="url"
                    formControlName="url"
                    (input)="validateURL($event)"
                    class="field-input"
                    [class.field-input-invalid]="
                        (fieldsForm.get('url')?.invalid || urlError) && fieldsForm.get('url')?.touched
                    "
                />
                <span class="field-hint" *ngIf="!fieldsForm.get('url')?.touched || !urlError">{{ t('webhooks.new.url_description') }}</span>
                <span class="field-error" *ngIf="fieldsForm.get('url')?.touched && urlError">{{ t('webhooks.new.url_format') }}</span>

                <div
                    *ngIf="testResult"
                    class="test-result"
                    [class.test-ok]="testResult.status === 'success' || testResult.reachable === true"
                    [class.test-fail]="testResult.status === 'fail' || testResult.reachable === false"
                >
                    <mat-icon
                        class="test-icon"
                        [svgIcon]="
                            testResult.status === 'success' || testResult.reachable === true
                                ? 'heroicons_outline:check-circle'
                                : 'heroicons_outline:x-circle'
                        "
                    ></mat-icon>
                    <div class="test-body">
                        <div class="test-msg">
                            {{
                                testResult.status === 'success' || testResult.reachable === true
                                    ? t('webhooks.new.test_success_message')
                                    : t('webhooks.new.test_failed_message')
                            }}
                        </div>
                        <div class="test-badges">
                            <span *ngIf="testResult.statusCode != null" class="test-badge">
                                HTTP {{ testResult.statusCode }}
                            </span>
                            <span *ngIf="testResult.latencyMs != null" class="test-badge">
                                {{ testResult.latencyMs }} ms
                            </span>
                            <span *ngIf="testResult.signed === true" class="test-badge test-badge-signed">
                                <mat-icon class="test-badge-ic" svgIcon="heroicons_outline:shield-check"></mat-icon>
                                {{ t('webhooks.signing.hmac_signed') }}
                            </span>
                            <span *ngIf="testResult.errorCode" class="test-badge test-badge-err">
                                {{ testResult.errorCode }}
                            </span>
                        </div>
                        <div class="test-meta" *ngIf="testResult.message">{{ testResult.message }}</div>
                        <pre *ngIf="testResult.body" class="test-json">{{ testResult.body | json }}</pre>
                    </div>
                </div>
            </div>

            <div class="field">
                <label class="field-label">{{ t('webhooks.new.description1') }}</label>
                <textarea
                    formControlName="description"
                    rows="3"
                    class="field-textarea"
                    [class.field-input-invalid]="fieldsForm.get('description')?.invalid && fieldsForm.get('description')?.touched"
                ></textarea>
                <span class="field-error" *ngIf="fieldsForm.get('description')?.hasError('required') && fieldsForm.get('description')?.touched">
                    {{ t('webhooks.new.description_required') }}
                </span>
            </div>

            <div class="field">
                <div class="field-row-label">
                    <label class="field-label">{{ t('webhooks.events_filter.label') }}</label>
                    <span class="field-hint">
                        {{
                            eventsMode === 'all'
                                ? t('webhooks.events_filter.all_events')
                                : t('webhooks.events_filter.selected_count', { count: selectedEvents.length })
                        }}
                    </span>
                </div>

                <div class="mode-segmented" role="radiogroup">
                    <button
                        type="button"
                        class="mode-btn"
                        [class.active]="eventsMode === 'all'"
                        (click)="setEventsMode('all')"
                    >
                        {{ t('webhooks.events_filter.all_events') }}
                    </button>
                    <button
                        type="button"
                        class="mode-btn"
                        [class.active]="eventsMode === 'custom'"
                        (click)="setEventsMode('custom')"
                    >
                        {{ t('webhooks.events_filter.specific_events') }}
                    </button>
                </div>

                <span class="field-hint" *ngIf="eventsMode === 'all'">
                    {{ t('webhooks.events_filter.all_hint') }}
                </span>

                <div class="events-picker" *ngIf="eventsMode === 'custom'">
                    <div class="picker-group">
                        <span class="picker-group-label">{{ t('webhooks.events_filter.groups_label') }}</span>
                        <div class="pattern-chips">
                            <button
                                *ngFor="let pattern of eventFamilyPatterns"
                                type="button"
                                class="pattern-chip"
                                [class.selected]="isEventSelected(pattern)"
                                (click)="toggleEventPattern(pattern)"
                            >
                                <mat-icon
                                    *ngIf="isEventSelected(pattern)"
                                    class="pattern-check"
                                    svgIcon="heroicons_outline:check"
                                ></mat-icon>
                                <span>{{ pattern }}</span>
                            </button>
                        </div>
                    </div>

                    <div class="picker-group">
                        <span class="picker-group-label">{{ t('webhooks.events_filter.individual_label') }}</span>
                        <div class="pattern-chips">
                            <button
                                *ngFor="let eventName of individualEventOptions"
                                type="button"
                                class="pattern-chip"
                                [class.selected]="isEventSelected(eventName)"
                                (click)="toggleEventPattern(eventName)"
                            >
                                <mat-icon
                                    *ngIf="isEventSelected(eventName)"
                                    class="pattern-check"
                                    svgIcon="heroicons_outline:check"
                                ></mat-icon>
                                <span>{{ eventName }}</span>
                            </button>
                        </div>
                    </div>

                    <div class="picker-group" *ngIf="extraCustomEvents.length">
                        <span class="picker-group-label">{{ t('webhooks.events_filter.custom_label') }}</span>
                        <div class="pattern-chips">
                            <button
                                *ngFor="let customEvent of extraCustomEvents"
                                type="button"
                                class="pattern-chip selected"
                                (click)="toggleEventPattern(customEvent)"
                            >
                                <mat-icon class="pattern-check" svgIcon="heroicons_outline:check"></mat-icon>
                                <span>{{ customEvent }}</span>
                            </button>
                        </div>
                    </div>

                    <span class="field-error" *ngIf="isEventsSelectionInvalid">
                        {{ t('webhooks.events_filter.select_at_least_one') }}
                    </span>
                </div>
            </div>

            <div class="field">
                <div class="field-row-label">
                    <label class="field-label">{{ t('webhooks.timeout.label') }}</label>
                    <span class="field-hint">{{ t('webhooks.timeout.range_hint') }}</span>
                </div>
                <input
                    type="number"
                    formControlName="timeoutMs"
                    min="2000"
                    max="15000"
                    step="500"
                    class="field-input field-input-sm"
                    [class.field-input-invalid]="fieldsForm.get('timeoutMs')?.invalid && fieldsForm.get('timeoutMs')?.touched"
                />
                <span class="field-error" *ngIf="fieldsForm.get('timeoutMs')?.invalid && fieldsForm.get('timeoutMs')?.touched">
                    {{ t('webhooks.timeout.invalid') }}
                </span>
            </div>
        </form>

        <div class="dialog-actions">
            <button *ngIf="data" type="button" class="btn-danger-ghost" (click)="delete()">{{ t('webhooks.new.delete') }}</button>
            <span class="flex-1"></span>
            <button type="button" mat-dialog-close class="btn-secondary">{{ t('webhooks.new.cancel') }}</button>
            <button
                type="button"
                class="btn-primary"
                [disabled]="fieldsForm.invalid || isEventsSelectionInvalid"
                (click)="data ? update() : create()"
            >
                {{ t(data ? 'webhooks.new.update' : 'webhooks.new.create') }}
            </button>
        </div>
    </div>
</ng-container>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-monitor/webhooks/dialogs/new-webhook-dialog.component.scss */\n.dialog-shell {\n  display: flex;\n  flex-direction: column;\n  gap: 1.15rem;\n  min-width: min(100vw - 2rem, 520px);\n  max-height: 82vh;\n  overflow-y: auto;\n  padding: 0.25rem;\n}\n.dialog-title {\n  margin: 0;\n  font-size: 1.375rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n}\n.form-stack {\n  display: flex;\n  flex-direction: column;\n  gap: 1.1rem;\n}\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.field-row-label {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.field-label {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(55, 65, 81);\n}\n.field-input,\n.field-textarea {\n  width: 100%;\n  border-radius: 10px;\n  border: 1px solid rgb(229, 231, 235);\n  background: rgb(249, 250, 251);\n  padding: 0.65rem 0.85rem;\n  font-size: 0.875rem;\n  color: rgb(17, 24, 39);\n  outline: none;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.field-input-sm {\n  max-width: 180px;\n  font-variant-numeric: tabular-nums;\n}\n.field-input:focus,\n.field-textarea:focus {\n  border-color: rgb(59, 130, 246);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);\n  background: #fff;\n}\n.field-input-invalid {\n  border-color: rgb(248, 113, 113);\n}\n.field-hint {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n}\n.field-error {\n  font-size: 0.75rem;\n  color: rgb(220, 38, 38);\n}\n.test-inline-controls {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n}\n.test-type-select {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 8px;\n  background: rgb(249, 250, 251);\n  color: rgb(55, 65, 81);\n  font-size: 0.72rem;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  padding: 0.25rem 0.45rem;\n  max-width: 210px;\n}\n.text-link {\n  border: none;\n  background: none;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: rgb(37, 99, 235);\n  cursor: pointer;\n  padding: 0.25rem 0.45rem;\n  border-radius: 6px;\n}\n.text-link:hover:not(:disabled) {\n  background: rgb(239, 246, 255);\n}\n.text-link:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.test-result {\n  display: flex;\n  gap: 0.65rem;\n  margin-top: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 10px;\n  border: 1px solid rgb(229, 231, 235);\n}\n.test-ok {\n  background: rgb(240, 253, 244);\n  border-color: rgb(187, 247, 208);\n}\n.test-fail {\n  background: rgb(254, 242, 242);\n  border-color: rgb(254, 202, 202);\n}\n.test-icon {\n  flex-shrink: 0;\n  width: 22px;\n  height: 22px;\n  font-size: 22px;\n}\n.test-body {\n  flex: 1;\n  min-width: 0;\n}\n.test-msg {\n  font-size: 0.8125rem;\n  font-weight: 600;\n}\n.test-badges {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n  margin-top: 0.35rem;\n}\n.test-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  padding: 0.15rem 0.45rem;\n  border-radius: 999px;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  background: rgba(15, 23, 42, 0.06);\n  color: rgb(51, 65, 85);\n}\n.test-badge-signed {\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n  border: 1px solid rgb(191, 219, 254);\n}\n.test-badge-err {\n  background: rgb(254, 226, 226);\n  color: rgb(185, 28, 28);\n}\n.test-badge-ic {\n  width: 13px;\n  height: 13px;\n  font-size: 13px;\n}\n.test-meta {\n  font-size: 0.75rem;\n  color: rgb(75, 85, 99);\n  margin-top: 0.3rem;\n}\n.test-json {\n  margin: 0.5rem 0 0;\n  padding: 0.5rem;\n  border-radius: 8px;\n  background: #fff;\n  font-size: 0.7rem;\n  max-height: 8rem;\n  overflow: auto;\n}\n.mode-segmented {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 0.35rem;\n  padding: 0.25rem;\n  border-radius: 10px;\n  background: rgb(245, 245, 244);\n  border: 1px solid rgb(231, 229, 228);\n}\n.mode-btn {\n  border: 1px solid transparent;\n  background: transparent;\n  border-radius: 8px;\n  padding: 0.45rem 0.65rem;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: rgb(87, 83, 78);\n  cursor: pointer;\n  transition:\n    background 0.15s ease,\n    color 0.15s ease,\n    border-color 0.15s ease;\n}\n.mode-btn:hover {\n  color: rgb(28, 25, 23);\n}\n.mode-btn.active {\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border-color: rgb(214, 211, 209);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n}\n.events-picker {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  padding: 0.75rem;\n  border-radius: 12px;\n  border: 1px solid rgb(231, 229, 228);\n  background: rgb(250, 250, 249);\n}\n.picker-group {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.picker-group-label {\n  font-size: 0.6875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: rgb(120, 113, 108);\n}\n.pattern-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n}\n.pattern-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  padding: 0.32rem 0.6rem;\n  border-radius: 8px;\n  border: 1px solid rgb(214, 211, 209);\n  background: #fff;\n  color: rgb(68, 64, 60);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.71rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    color 0.15s ease;\n}\n.pattern-chip:hover {\n  border-color: rgb(148, 163, 184);\n  background: rgb(248, 250, 252);\n}\n.pattern-chip.selected {\n  border-color: rgb(37, 99, 235);\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n  font-weight: 600;\n}\n.pattern-check {\n  width: 13px;\n  height: 13px;\n  font-size: 13px;\n}\n.dialog-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  padding-top: 1rem;\n  margin-top: 0.25rem;\n  border-top: 1px solid rgb(243, 244, 246);\n}\n.btn-secondary {\n  border-radius: 10px;\n  border: 1px solid rgb(229, 231, 235);\n  background: #fff;\n  padding: 0.55rem 1rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: rgb(55, 65, 81);\n  cursor: pointer;\n}\n.btn-secondary:hover {\n  background: rgb(249, 250, 251);\n}\n.btn-primary {\n  border-radius: 10px;\n  border: none;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  padding: 0.55rem 1.1rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);\n}\n.btn-primary:hover:not(:disabled) {\n  background: rgb(29, 78, 216);\n}\n.btn-primary:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.btn-danger-ghost {\n  border: none;\n  background: none;\n  color: rgb(220, 38, 38);\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 0.5rem 0.25rem;\n  margin-right: auto;\n}\n.btn-danger-ghost:hover {\n  text-decoration: underline;\n}\n:host-context(.dark) .dialog-title {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .field-label {\n  color: rgb(203, 213, 225);\n}\n:host-context(.dark) .field-input,\n:host-context(.dark) .field-textarea {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .field-input::placeholder,\n:host-context(.dark) .field-textarea::placeholder {\n  color: rgb(100, 116, 139);\n}\n:host-context(.dark) .field-input:focus,\n:host-context(.dark) .field-textarea:focus {\n  border-color: rgb(96, 165, 250);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.35);\n  background: rgb(30, 41, 59);\n}\n:host-context(.dark) .field-input-invalid {\n  border-color: rgb(248, 113, 113);\n}\n:host-context(.dark) .field-hint {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .field-error {\n  color: rgb(252, 165, 165);\n}\n:host-context(.dark) .test-type-select {\n  border-color: rgb(71, 85, 105);\n  background: rgb(15, 23, 42);\n  color: rgb(226, 232, 240);\n  color-scheme: dark;\n}\n:host-context(.dark) .text-link {\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .text-link:hover:not(:disabled) {\n  background: rgba(37, 99, 235, 0.22);\n}\n:host-context(.dark) .test-result {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n:host-context(.dark) .test-ok {\n  background: rgba(34, 197, 94, 0.12);\n  border-color: rgba(74, 222, 128, 0.35);\n}\n:host-context(.dark) .test-ok .test-msg {\n  color: rgb(187, 247, 208);\n}\n:host-context(.dark) .test-ok .test-icon {\n  color: rgb(74, 222, 128);\n}\n:host-context(.dark) .test-fail {\n  background: rgba(248, 113, 113, 0.08);\n  border-color: rgba(248, 113, 113, 0.35);\n}\n:host-context(.dark) .test-fail .test-msg {\n  color: rgb(254, 202, 202);\n}\n:host-context(.dark) .test-fail .test-icon {\n  color: rgb(248, 113, 113);\n}\n:host-context(.dark) .test-badge {\n  background: rgba(148, 163, 184, 0.16);\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .test-badge-signed {\n  background: rgba(37, 99, 235, 0.22);\n  color: rgb(191, 219, 254);\n  border-color: rgba(96, 165, 250, 0.45);\n}\n:host-context(.dark) .test-badge-err {\n  background: rgba(248, 113, 113, 0.18);\n  color: rgb(254, 202, 202);\n}\n:host-context(.dark) .test-meta {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .test-json {\n  background: rgb(15, 23, 42);\n  color: rgb(226, 232, 240);\n  border: 1px solid rgb(51, 65, 85);\n}\n:host-context(.dark) .mode-segmented {\n  background: rgb(15, 23, 42);\n  border-color: rgb(51, 65, 85);\n}\n:host-context(.dark) .mode-btn {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .mode-btn:hover {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .mode-btn.active {\n  background: rgb(30, 41, 59);\n  color: rgb(248, 250, 252);\n  border-color: rgb(71, 85, 105);\n  box-shadow: none;\n}\n:host-context(.dark) .events-picker {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n:host-context(.dark) .picker-group-label {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .pattern-chip {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n  color: rgb(203, 213, 225);\n}\n:host-context(.dark) .pattern-chip:hover {\n  border-color: rgb(100, 116, 139);\n  background: rgb(51, 65, 85);\n}\n:host-context(.dark) .pattern-chip.selected {\n  border-color: rgba(96, 165, 250, 0.65);\n  background: rgba(37, 99, 235, 0.24);\n  color: rgb(191, 219, 254);\n}\n:host-context(.dark) .dialog-actions {\n  border-top-color: rgb(51, 65, 85);\n}\n:host-context(.dark) .btn-secondary {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .btn-secondary:hover {\n  background: rgb(51, 65, 85);\n}\n:host-context(.dark) .btn-primary {\n  background: rgb(59, 130, 246);\n  color: rgb(255, 255, 255) !important;\n}\n:host-context(.dark) .btn-primary:hover:not(:disabled) {\n  background: rgb(37, 99, 235);\n}\n:host-context(.dark) .btn-primary:disabled {\n  color: rgb(255, 255, 255) !important;\n}\n:host-context(.dark) .btn-danger-ghost {\n  color: rgb(252, 165, 165);\n}\n/*# sourceMappingURL=new-webhook-dialog.component.css.map */\n'] }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NewWebhookDialogComponent, { className: "NewWebhookDialogComponent", filePath: "src/app/modules/smart-monitor/webhooks/dialogs/new-webhook-dialog.component.ts", lineNumber: 44 });
})();

// src/app/modules/smart-monitor/webhooks/webhook-stats-bars.component.ts
function WebhookStatsBarsComponent_ng_container_0_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 8);
    \u0275\u0275element(2, "div", 9)(3, "div", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 11);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275attribute("title", b_r1.day + ": +" + b_r1.success + " / -" + b_r1.failed);
    \u0275\u0275advance();
    \u0275\u0275styleProp("height", b_r1.failedPct, "%");
    \u0275\u0275advance();
    \u0275\u0275styleProp("height", b_r1.successPct, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(b_r1.label);
  }
}
function WebhookStatsBarsComponent_ng_container_0_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275template(1, WebhookStatsBarsComponent_ng_container_0_div_7_div_1_Template, 6, 6, "div", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.bars);
  }
}
function WebhookStatsBarsComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "span", 2);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 3);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, WebhookStatsBarsComponent_ng_container_0_div_7_Template, 2, 1, "div", 4);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.days === 7 ? t_r3("webhooks.graph.lastWeek") : t_r3("webhooks.graph.balance"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind2(6, 4, ctx_r1.errorRate, "1.0-1"), "% ", t_r3("webhooks.graph.errorRate"), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.bars.length);
  }
}
var WebhookStatsBarsComponent = class _WebhookStatsBarsComponent {
  constructor() {
    this.statistics = null;
    this.days = 7;
    this.lastDays = [];
    this.bars = [];
    this.errorRate = 0;
  }
  ngOnChanges() {
    this.rebuild();
  }
  rebuild() {
    this.lastDays = [];
    for (let i = this.days - 1; i >= 0; i--) {
      this.lastDays.push(DateTime.now().minus({ days: i }).toFormat("yyyy-MM-dd"));
    }
    let totalOk = 0;
    let totalFail = 0;
    let max = 1;
    const raw = this.lastDays.map((day) => {
      const d = this.statistics?.[day];
      const success = d?.success ?? 0;
      const failed = d?.failed ?? 0;
      totalOk += success;
      totalFail += failed;
      const sum = success + failed;
      if (sum > max)
        max = sum;
      return { day, success, failed, sum };
    });
    this.errorRate = totalOk + totalFail > 0 ? totalFail / (totalOk + totalFail) * 100 : 0;
    this.bars = raw.map((r) => ({
      day: r.day,
      success: r.success,
      failed: r.failed,
      successPct: max ? r.success / max * 100 : 0,
      failedPct: max ? r.failed / max * 100 : 0,
      label: DateTime.fromISO(r.day).toFormat("LLL d")
    }));
  }
  static {
    this.\u0275fac = function WebhookStatsBarsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WebhookStatsBarsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WebhookStatsBarsComponent, selectors: [["webhook-stats-bars"]], inputs: { statistics: "statistics", days: "days" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "stats-head"], [1, "stats-title"], [1, "stats-rate"], ["class", "bars-row", 4, "ngIf"], [1, "bars-row"], ["class", "bar-col", 4, "ngFor", "ngForOf"], [1, "bar-col"], [1, "bar-stack"], [1, "seg", "fail"], [1, "seg", "ok"], [1, "bar-label"]], template: function WebhookStatsBarsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, WebhookStatsBarsComponent_ng_container_0_Template, 8, 7, "ng-container", 0);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, DecimalPipe, TranslocoModule, TranslocoDirective], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n  overflow: hidden;\n}\n.stats-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  margin-bottom: 0.75rem;\n}\n.stats-title[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: rgb(17, 24, 39);\n}\n.stats-rate[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n}\n.bars-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 2px;\n  height: 120px;\n  padding-top: 0.25rem;\n  overflow: hidden;\n}\n.bar-col[_ngcontent-%COMP%] {\n  flex: 1 1 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.25rem;\n  min-width: 0;\n  overflow: hidden;\n}\n.bar-stack[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 28px;\n  height: 88px;\n  display: flex;\n  flex-direction: column-reverse;\n  justify-content: flex-start;\n  gap: 2px;\n  border-radius: 8px;\n  overflow: hidden;\n  background: rgb(243, 244, 246);\n}\n.seg[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 0;\n  border-radius: 4px;\n  transition: height 0.2s ease;\n}\n.seg.ok[_ngcontent-%COMP%] {\n  background: rgb(59, 130, 246);\n}\n.seg.fail[_ngcontent-%COMP%] {\n  background: rgb(248, 113, 113);\n}\n.bar-label[_ngcontent-%COMP%] {\n  font-size: 0.5625rem;\n  color: rgb(156, 163, 175);\n  text-transform: uppercase;\n  letter-spacing: 0.02em;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n.dark[_nghost-%COMP%]   .stats-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .stats-title[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .stats-rate[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .stats-rate[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .bar-stack[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .bar-stack[_ngcontent-%COMP%] {\n  background: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .seg.ok[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .seg.ok[_ngcontent-%COMP%] {\n  background: rgb(96, 165, 250);\n}\n.dark[_nghost-%COMP%]   .seg.fail[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .seg.fail[_ngcontent-%COMP%] {\n  background: rgb(248, 113, 113);\n}\n.dark[_nghost-%COMP%]   .bar-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .bar-label[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n/*# sourceMappingURL=webhook-stats-bars.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WebhookStatsBarsComponent, [{
    type: Component,
    args: [{ selector: "webhook-stats-bars", standalone: true, imports: [CommonModule, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="stats-head">
        <span class="stats-title">{{ days === 7 ? t('webhooks.graph.lastWeek') : t('webhooks.graph.balance') }}</span>
        <span class="stats-rate">{{ errorRate | number : '1.0-1' }}% {{ t('webhooks.graph.errorRate') }}</span>
    </div>
    <div class="bars-row" *ngIf="bars.length">
        <div class="bar-col" *ngFor="let b of bars">
            <div class="bar-stack" [attr.title]="b.day + ': +' + b.success + ' / -' + b.failed">
                <div class="seg fail" [style.height.%]="b.failedPct"></div>
                <div class="seg ok" [style.height.%]="b.successPct"></div>
            </div>
            <span class="bar-label">{{ b.label }}</span>
        </div>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-monitor/webhooks/webhook-stats-bars.component.scss */\n:host {\n  display: block;\n  min-width: 0;\n  overflow: hidden;\n}\n.stats-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  margin-bottom: 0.75rem;\n}\n.stats-title {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: rgb(17, 24, 39);\n}\n.stats-rate {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n}\n.bars-row {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 2px;\n  height: 120px;\n  padding-top: 0.25rem;\n  overflow: hidden;\n}\n.bar-col {\n  flex: 1 1 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.25rem;\n  min-width: 0;\n  overflow: hidden;\n}\n.bar-stack {\n  width: 100%;\n  max-width: 28px;\n  height: 88px;\n  display: flex;\n  flex-direction: column-reverse;\n  justify-content: flex-start;\n  gap: 2px;\n  border-radius: 8px;\n  overflow: hidden;\n  background: rgb(243, 244, 246);\n}\n.seg {\n  width: 100%;\n  min-height: 0;\n  border-radius: 4px;\n  transition: height 0.2s ease;\n}\n.seg.ok {\n  background: rgb(59, 130, 246);\n}\n.seg.fail {\n  background: rgb(248, 113, 113);\n}\n.bar-label {\n  font-size: 0.5625rem;\n  color: rgb(156, 163, 175);\n  text-transform: uppercase;\n  letter-spacing: 0.02em;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n:host-context(.dark) .stats-title {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .stats-rate {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .bar-stack {\n  background: rgb(51, 65, 85);\n}\n:host-context(.dark) .seg.ok {\n  background: rgb(96, 165, 250);\n}\n:host-context(.dark) .seg.fail {\n  background: rgb(248, 113, 113);\n}\n:host-context(.dark) .bar-label {\n  color: rgb(148, 163, 184);\n}\n/*# sourceMappingURL=webhook-stats-bars.component.css.map */\n"] }]
  }], null, { statistics: [{
    type: Input
  }], days: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WebhookStatsBarsComponent, { className: "WebhookStatsBarsComponent", filePath: "src/app/modules/smart-monitor/webhooks/webhook-stats-bars.component.ts", lineNumber: 15 });
})();

export {
  NewWebhookDialogComponent,
  WebhookStatsBarsComponent
};
//# sourceMappingURL=chunk-3TQIHCHI.js.map
