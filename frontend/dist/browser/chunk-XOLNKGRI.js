import {
  SmartBatchService
} from "./chunk-HGMRFP5S.js";
import {
  autoFilledFieldsForStep,
  dependenciesAskedOfTheUser,
  extractRequiredFieldsFromConfig,
  getStepCompatibilityViews,
  stripInlineMarkdown
} from "./chunk-7E6UL4CI.js";
import "./chunk-G5UUZJ6Q.js";
import {
  MatInputModule
} from "./chunk-BMRKNOZU.js";
import "./chunk-H7FI7BE5.js";
import {
  MatSelectModule
} from "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import {
  MatFormFieldModule
} from "./chunk-CF4IDGAL.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  RequiredValidator,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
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
  TranslocoService,
  takeUntilDestroyed
} from "./chunk-6OLU52GS.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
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
  DestroyRef,
  ElementRef,
  NgClass,
  NgForOf,
  NgIf,
  NgTemplateOutlet,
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
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-H6CGBOPK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-batch/quick-validate/quick-validate.component.ts
var _c0 = (a0) => ["/smart-batch", a0];
var _c1 = (a0, a1) => ["/smart-batch", a0, "batch", a1];
var _c2 = () => ({ tab: "templates" });
var _c3 = () => [];
var _c4 = (a0, a1) => ({ whenField: a0, values: a1 });
var _c5 = (a0) => ({ sequence: a0 });
var _c6 = (a0) => ({ field: a0 });
var _c7 = (a0) => ({ values: a0 });
var _forTrack0 = ($index, $item) => $item.field;
var _forTrack1 = ($index, $item) => $item.sequence;
function QuickValidateComponent_ng_container_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "mat-icon", 9);
    \u0275\u0275elementStart(3, "a", 21);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c0, ctx_r2.configId()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("smartBatchLanding.title"));
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(6, _c1, ctx_r2.configId(), ctx_r2.batchId()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.pageSubtitle());
  }
}
function QuickValidateComponent_ng_container_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "mat-icon", 9);
    \u0275\u0275elementStart(3, "a", 21);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("smartBatchLanding.title"));
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(3, _c0, ctx_r2.configId()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.pageSubtitle());
  }
}
function QuickValidateComponent_ng_container_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(2, _c2));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("smartBatchLanding.title"));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", t_r2("batchProcessing.addOneRecordDesc"), " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.pageSubtitle(), " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275element(1, "mat-spinner", 23);
    \u0275\u0275elementStart(2, "p", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBatchLanding.loadingConfigurations"), " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("id", field_r6.field + "-hint");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx, " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r8 = ctx.$implicit;
    \u0275\u0275property("value", opt_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r8);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 48)(1, "span", 49)(2, "mat-icon", 50);
    \u0275\u0275text(3, "error_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r6 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("id", field_r6.field + "-error");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.fieldErrorMessage(field_r6));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Conditional_0_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 58)(1, "mat-icon", 59);
    \u0275\u0275text(2, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span")(4, "span", 60);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r9 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(7).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(view_r9.stepName);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2014 ", t_r2("smartBatchSystemPresets.stepWillRun"), "");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 51)(1, "summary", 53)(2, "span", 54)(3, "mat-icon", 55);
    \u0275\u0275text(4, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "mat-icon", 56);
    \u0275\u0275text(8, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "ul", 57);
    \u0275\u0275repeaterCreate(10, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Conditional_0_For_11_Template, 7, 2, "li", 58, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(7);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.allCompatibleLabel());
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.stepCompatibilityViews());
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Conditional_1_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 64)(1, "mat-icon", 62);
    \u0275\u0275text(2, "skip_next");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span")(4, "span", 60);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r10 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(7).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(view_r10.stepName);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" \u2014 ", t_r2("smartBatchSystemPresets.stepWillSkip"), ": ", ctx_r2.stepSkipReason(view_r10), " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Conditional_1_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 69)(1, "mat-icon", 70);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 71)(4, "span", 60);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r11 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(7).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", view_r11.compatible ? "text-emerald-600 dark:text-emerald-400" : "text-indigo-600 dark:text-indigo-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(view_r11.compatible ? "check_circle" : "skip_next");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", view_r11.compatible ? "text-zinc-700 dark:text-zinc-300" : "text-indigo-900 dark:text-indigo-100");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(view_r11.stepName);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2014 ", view_r11.compatible ? t_r2("smartBatchSystemPresets.stepWillRun") : t_r2("smartBatchSystemPresets.stepWillSkip"), " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "p", 61)(2, "mat-icon", 62);
    \u0275\u0275text(3, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "ul", 63);
    \u0275\u0275repeaterCreate(7, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Conditional_1_For_8_Template, 7, 3, "li", 64, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "details", 65)(10, "summary", 66)(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-icon", 67);
    \u0275\u0275text(14, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "ul", 68);
    \u0275\u0275repeaterCreate(16, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Conditional_1_For_17_Template, 7, 5, "li", 69, _forTrack1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(7);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.someSkippedLabel());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.incompatibleStepViews());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.viewAllStepsLabel());
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.stepCompatibilityViews());
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Conditional_0_Template, 12, 1, "details", 51)(1, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Conditional_1_Template, 18, 2, "div", 52);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275conditional(ctx_r2.incompatibleStepViews().length === 0 ? 0 : 1);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 45);
    \u0275\u0275listener("blur", function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Template_select_blur_0_listener() {
      \u0275\u0275restoreView(_r7);
      const field_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onFieldBlur(field_r6));
    })("change", function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Template_select_change_0_listener() {
      \u0275\u0275restoreView(_r7);
      const field_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onFieldBlur(field_r6));
    });
    \u0275\u0275elementStart(1, "option", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_For_4_Template, 2, 2, "option", 47, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_5_Template, 6, 2, "p", 48)(6, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Conditional_6_Template, 2, 1);
  }
  if (rf & 2) {
    const field_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("qv-user-invalid", ctx_r2.showFieldError(field_r6.field));
    \u0275\u0275property("id", field_r6.field)("name", field_r6.field)("formControlName", field_r6.field)("required", field_r6.required);
    \u0275\u0275attribute("aria-invalid", ctx_r2.showFieldError(field_r6.field) ? "true" : "false")("aria-describedby", ctx_r2.fieldDescribedBy(field_r6));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.selectPlaceholder());
    \u0275\u0275advance();
    \u0275\u0275repeater(field_r6.enumValues);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.showFieldError(field_r6.field) ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r6.field === "documentType" && ctx_r2.showStepCompatibility() ? 6 : -1);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 48)(1, "span", 49)(2, "mat-icon", 50);
    \u0275\u0275text(3, "error_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r6 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("id", field_r6.field + "-error");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.fieldErrorMessage(field_r6));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 72);
    \u0275\u0275listener("blur", function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_6_Template_input_blur_0_listener() {
      \u0275\u0275restoreView(_r12);
      const field_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onFieldBlur(field_r6));
    })("input", function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_6_Template_input_input_0_listener() {
      \u0275\u0275restoreView(_r12);
      const field_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onFieldInput(field_r6));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(1, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_6_Conditional_1_Template, 6, 2, "p", 48);
  }
  if (rf & 2) {
    const ctx_r12 = \u0275\u0275nextContext();
    const field_r6 = ctx_r12.$implicit;
    const \u0275$index_113_r14 = ctx_r12.$index;
    const \u0275$count_113_r15 = ctx_r12.$count;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("qv-user-invalid", ctx_r2.showFieldError(field_r6.field));
    \u0275\u0275property("id", field_r6.field)("name", field_r6.field)("formControlName", field_r6.field)("required", field_r6.required)("placeholder", ctx_r2.fieldPlaceholder(field_r6));
    \u0275\u0275attribute("enterkeyhint", \u0275$index_113_r14 === \u0275$count_113_r15 - 1 ? "done" : "next")("aria-invalid", ctx_r2.showFieldError(field_r6.field) ? "true" : "false")("aria-describedby", ctx_r2.fieldDescribedBy(field_r6));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.showFieldError(field_r6.field) ? 1 : -1);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "label", 42);
    \u0275\u0275text(2);
    \u0275\u0275template(3, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_3_Template, 2, 0, "span", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_4_Template, 2, 2, "span", 44)(5, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_5_Template, 7, 11)(6, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Conditional_6_Template, 2, 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_18_0;
    const field_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("for", field_r6.field);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.fieldLabel(field_r6), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r6.required ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_18_0 = ctx_r2.fieldHint(field_r6)) ? 4 : -1, tmp_18_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((field_r6.enumValues == null ? null : field_r6.enumValues.length) ? 5 : 6);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 41);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 38);
    \u0275\u0275listener("ngSubmit", function QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.submit());
    });
    \u0275\u0275repeaterCreate(1, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_For_2_Template, 7, 5, "div", 39, _forTrack0);
    \u0275\u0275elementStart(3, "button", 40);
    \u0275\u0275template(4, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_Conditional_4_Template, 1, 0, "mat-spinner", 41);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r2.form);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.requiredFields());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.isSubmitting());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isSubmitting() ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartBatchSystemPresets.runValidation"));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_mat_icon_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 91);
    \u0275\u0275text(1, "priority_high");
    \u0275\u0275elementEnd();
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_mat_icon_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 91);
    \u0275\u0275text(1, "rule_folder");
    \u0275\u0275elementEnd();
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_mat_icon_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 91);
    \u0275\u0275text(1, "remove");
    \u0275\u0275elementEnd();
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 92);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("createBatch.required"));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 93);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("createBatch.fieldConditional"));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 94);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("createBatch.optional"));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 95);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2022 ", t_r2("createBatch.options"), " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 96);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r16 = \u0275\u0275nextContext().field;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.cleanDescription(field_r16.description), " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_p_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 97);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_8_0;
    const field_r16 = \u0275\u0275nextContext().field;
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("createBatch.fieldConditionalDetail", \u0275\u0275pureFunction2(2, _c4, (tmp_8_0 = field_r16.requiredWhen == null ? null : field_r16.requiredWhen.field) !== null && tmp_8_0 !== void 0 ? tmp_8_0 : "", ((field_r16.requiredWhen == null ? null : field_r16.requiredWhen.in) || \u0275\u0275pureFunction0(1, _c3)).join(", "))), " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_div_15_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 100);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const val_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", val_r17, " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 98);
    \u0275\u0275template(1, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_div_15_span_1_Template, 2, 1, "span", 99);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r16 = \u0275\u0275nextContext().field;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", field_r16.enumValues);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79)(1, "div", 80);
    \u0275\u0275template(2, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_mat_icon_2_Template, 2, 0, "mat-icon", 81)(3, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_mat_icon_3_Template, 2, 0, "mat-icon", 81)(4, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_mat_icon_4_Template, 2, 0, "mat-icon", 81);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 15)(6, "div", 82)(7, "code", 83);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_span_9_Template, 2, 1, "span", 84)(10, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_span_10_Template, 2, 1, "span", 85)(11, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_span_11_Template, 2, 1, "span", 86)(12, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_span_12_Template, 2, 1, "span", 87);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_p_13_Template, 2, 1, "p", 88)(14, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_p_14_Template, 2, 5, "p", 89)(15, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_div_15_Template, 2, 1, "div", 90);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r16 = ctx.field;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", field_r16.required ? "border-rose-200/90 dark:border-rose-900/60" : ctx_r2.fieldHasConditionalRule(field_r16) ? "border-blue-200/90 dark:border-blue-900/60" : "border-zinc-200 dark:border-zinc-800");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", field_r16.required ? "bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400" : ctx_r2.fieldHasConditionalRule(field_r16) ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300" : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", field_r16.required);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !field_r16.required && ctx_r2.fieldHasConditionalRule(field_r16));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !field_r16.required && !ctx_r2.fieldHasConditionalRule(field_r16));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(field_r16.field);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", field_r16.required);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !field_r16.required && ctx_r2.fieldHasConditionalRule(field_r16));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !field_r16.required && !ctx_r2.fieldHasConditionalRule(field_r16));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", field_r16.enumValues == null ? null : field_r16.enumValues.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", field_r16.description);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.fieldHasConditionalRule(field_r16) && !field_r16.required);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", field_r16.enumValues == null ? null : field_r16.enumValues.length);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r18.field);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 113)(1, "mat-icon", 114);
    \u0275\u0275text(2, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 115);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const af_r19 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(af_r19.field);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xB7 ", ctx_r2.autoFilledShortLabel(), "");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_code_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 116);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const view_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(view_r20.code);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_ng_container_11_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_ng_container_11_ng_container_1_Template, 1, 0, "ng-container", 126);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const field_r21 = ctx.$implicit;
    \u0275\u0275nextContext(3);
    const expectedFieldCard_r22 = \u0275\u0275reference(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", expectedFieldCard_r22)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c6, field_r21));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_p_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 127);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const values_r23 = ctx.ngIf;
    const t_r2 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("createBatch.dateOfBirthConditionalHint", \u0275\u0275pureFunction1(1, _c7, values_r23)), " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_ng_container_17_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_ng_container_17_ng_container_1_Template, 1, 0, "ng-container", 126);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const field_r24 = ctx.$implicit;
    \u0275\u0275nextContext(3);
    const expectedFieldCard_r22 = \u0275\u0275reference(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", expectedFieldCard_r22)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c6, field_r24));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 117)(2, "mat-icon", 118);
    \u0275\u0275text(3, "alt_route");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 119);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 120)(7, "div", 121)(8, "h6", 122);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 123);
    \u0275\u0275template(11, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_ng_container_11_Template, 2, 4, "ng-container", 124);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 121)(13, "h6", 122);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_p_15_Template, 2, 3, "p", 125);
    \u0275\u0275elementStart(16, "div", 123);
    \u0275\u0275template(17, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_ng_container_17_Template, 2, 4, "ng-container", 124);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const xor_r25 = ctx.ngIf;
    const t_r2 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("createBatch.endpointXorRule"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2("createBatch.searchModeOptionFullName"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", xor_r25.nameFields);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("createBatch.searchModeOptionDocument"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", xor_r25.dobWhenValues);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", xor_r25.documentFields);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 128);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("createBatch.endpointNoFieldsRequired"), " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_1_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 134)(1, "mat-icon", 55);
    \u0275\u0275text(2, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 15)(4, "code", 135);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 136);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const af_r26 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(8);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(af_r26.field);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.autoFilledBadgeText(af_r26), " ");
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h6", 131);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 132);
    \u0275\u0275template(4, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_1_div_4_Template, 8, 2, "div", 133);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r20 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.autoFilledLabel(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", view_r20.autoFilledFields);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_2_ng_container_4_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_2_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_2_ng_container_4_ng_container_1_Template, 1, 0, "ng-container", 126);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const field_r27 = ctx.$implicit;
    \u0275\u0275nextContext(5);
    const expectedFieldCard_r22 = \u0275\u0275reference(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", expectedFieldCard_r22)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c6, field_r27));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h6", 137);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 123);
    \u0275\u0275template(4, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_2_ng_container_4_Template, 2, 4, "ng-container", 124);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r20 = \u0275\u0275nextContext(3).$implicit;
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("createBatch.endpointRequiredFieldsLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", view_r20.requiredFields);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_3_ng_container_4_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_3_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_3_ng_container_4_ng_container_1_Template, 1, 0, "ng-container", 126);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const field_r28 = ctx.$implicit;
    \u0275\u0275nextContext(5);
    const expectedFieldCard_r22 = \u0275\u0275reference(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", expectedFieldCard_r22)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c6, field_r28));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h6", 137);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 123);
    \u0275\u0275template(4, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_3_ng_container_4_Template, 2, 4, "ng-container", 124);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r20 = \u0275\u0275nextContext(3).$implicit;
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("createBatch.endpointConditionalFieldsLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", view_r20.conditionalFields);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_4_ng_container_4_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_4_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_4_ng_container_4_ng_container_1_Template, 1, 0, "ng-container", 126);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const field_r29 = ctx.$implicit;
    \u0275\u0275nextContext(5);
    const expectedFieldCard_r22 = \u0275\u0275reference(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", expectedFieldCard_r22)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c6, field_r29));
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h6", 137);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 123);
    \u0275\u0275template(4, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_4_ng_container_4_Template, 2, 4, "ng-container", 124);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r20 = \u0275\u0275nextContext(3).$implicit;
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("createBatch.endpointOptionalFieldsLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", view_r20.optionalFields);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 129);
    \u0275\u0275template(1, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_1_Template, 5, 2, "div", 130)(2, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_2_Template, 5, 2, "div", 130)(3, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_3_Template, 5, 2, "div", 130)(4, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_div_4_Template, 5, 2, "div", 130);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const view_r20 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", view_r20.autoFilledFields.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", view_r20.requiredFields.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", view_r20.conditionalFields.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", view_r20.optionalFields.length > 0);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_container_0_Template, 3, 1, "ng-container", 111)(1, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_ng_template_1_Template, 5, 4, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const nonEmptyFlat_r30 = \u0275\u0275reference(2);
    const view_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngIf", view_r20.requiredFields.length === 0 && view_r20.conditionalFields.length === 0 && view_r20.optionalFields.length === 0 && view_r20.autoFilledFields.length === 0)("ngIfElse", nonEmptyFlat_r30);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 101)(1, "summary", 102)(2, "div", 15)(3, "div", 82)(4, "span", 103);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h5", 104);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 105);
    \u0275\u0275template(9, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_span_9_Template, 2, 1, "span", 106)(10, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_span_10_Template, 7, 2, "span", 107);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "mat-icon", 108);
    \u0275\u0275text(12, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 109);
    \u0275\u0275template(14, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_code_14_Template, 2, 1, "code", 110)(15, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_container_15_Template, 18, 6, "ng-container", 111)(16, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_ng_template_16_Template, 3, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r20 = ctx.$implicit;
    const flatLayout_r31 = \u0275\u0275reference(17);
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("open", ctx_r2.endpointFieldsViews().length <= 4 ? "" : null);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("createBatch.endpointStepLabel", \u0275\u0275pureFunction1(8, _c5, view_r20.sequence)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", view_r20.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", view_r20.requiredFields);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", view_r20.autoFilledFields);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", view_r20.code);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", view_r20.xor)("ngIfElse", flatLayout_r31);
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275template(1, QuickValidateComponent_ng_container_0_Conditional_28_div_20_ng_template_1_Template, 16, 13, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(3, "div")(4, "h4", 74);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 75)(7, "mat-icon", 76);
    \u0275\u0275text(8, "auto_awesome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 77);
    \u0275\u0275template(12, QuickValidateComponent_ng_container_0_Conditional_28_div_20_details_12_Template, 18, 10, "details", 78);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("createBatch.expectedFieldsHeading"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.pipelineSummaryText());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.endpointFieldsViews());
  }
}
function QuickValidateComponent_ng_container_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "button", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 27);
    \u0275\u0275listener("click", function QuickValidateComponent_ng_container_0_Conditional_28_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToBatchUpload());
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 28)(6, "div", 29)(7, "div", 30)(8, "div", 31)(9, "div", 32)(10, "mat-icon");
    \u0275\u0275text(11, "edit_document");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div")(13, "h2", 33);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 34);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 35);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, QuickValidateComponent_ng_container_0_Conditional_28_Conditional_19_Template, 7, 4, "form", 36);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(20, QuickValidateComponent_ng_container_0_Conditional_28_div_20_Template, 13, 3, "div", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBatchSystemPresets.singleRecordTab"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBatchSystemPresets.batchUploadTab"), " ");
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBatchSystemPresets.inputDetailsTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBatchSystemPresets.inputDetailsDesc"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.errorAnnouncement(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.form ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.endpointFieldsViews().length > 0);
  }
}
function QuickValidateComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 4)(2, "header", 5)(3, "div", 6)(4, "div", 7)(5, "a", 8);
    \u0275\u0275text(6, "Verifik");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "mat-icon", 9);
    \u0275\u0275template(8, QuickValidateComponent_ng_container_0_Conditional_8_Template, 5, 9)(9, QuickValidateComponent_ng_container_0_Conditional_9_Template, 5, 5)(10, QuickValidateComponent_ng_container_0_Conditional_10_Template, 2, 3, "a", 10);
    \u0275\u0275element(11, "mat-icon", 9);
    \u0275\u0275elementStart(12, "span", 11);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 12)(15, "div", 13)(16, "button", 14);
    \u0275\u0275listener("click", function QuickValidateComponent_ng_container_0_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.goBack());
    });
    \u0275\u0275elementStart(17, "mat-icon");
    \u0275\u0275text(18, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 15)(20, "h1", 16);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p", 17);
    \u0275\u0275template(23, QuickValidateComponent_ng_container_0_Conditional_23_Template, 1, 1)(24, QuickValidateComponent_ng_container_0_Conditional_24_Template, 1, 1);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(25, "main", 18)(26, "div", 19);
    \u0275\u0275template(27, QuickValidateComponent_ng_container_0_Conditional_27_Template, 4, 1, "div", 20)(28, QuickValidateComponent_ng_container_0_Conditional_28_Template, 21, 7);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r2.isAppendMode() ? 8 : ctx_r2.from() === "dashboard" ? 9 : 10);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2(ctx_r2.pageTitleKey()));
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r2("smartBatchSystemPresets.back"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2(ctx_r2.pageTitleKey()), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isAppendMode() ? 23 : 24);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.isLoading() ? 27 : 28);
  }
}
var KNOWN_FIELD_LABELS = {
  documentType: { en: "Document type", es: "Tipo de documento" },
  documentNumber: { en: "Document number", es: "N\xFAmero de documento" },
  plate: { en: "License plate", es: "Placa del veh\xEDculo" },
  vin: { en: "VIN / Chassis number", es: "VIN / N\xFAmero de chasis" },
  fullName: { en: "Full name", es: "Nombre completo" },
  firstSurname: { en: "First surname", es: "Primer apellido" },
  date: { en: "Expedition date (DD/MM/YYYY)", es: "Fecha de expedici\xF3n (DD/MM/AAAA)" },
  dateOfBirth: { en: "Date of birth", es: "Fecha de nacimiento" },
  expirationDate: { en: "Expiration date", es: "Fecha de expiraci\xF3n" },
  city: { en: "City", es: "Ciudad" }
};
var KNOWN_FIELD_PLACEHOLDERS = {
  documentNumber: { en: "e.g. 1032386359", es: "Ej. 1032386359" },
  plate: { en: "e.g. ABC123", es: "Ej. ABC123" },
  vin: { en: "e.g. JM8KE2W72J0420517", es: "Ej. JM8KE2W72J0420517" },
  fullName: { en: "e.g. Juan P\xE9rez G\xF3mez", es: "Ej. Juan P\xE9rez G\xF3mez" },
  date: { en: "DD/MM/YYYY", es: "DD/MM/AAAA" }
};
var QuickValidateComponent = class _QuickValidateComponent {
  constructor() {
    this._smartBatchService = inject(SmartBatchService);
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._formBuilder = inject(FormBuilder);
    this._snackBar = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._destroyRef = inject(DestroyRef);
    this._host = inject(ElementRef);
    this.configId = signal("");
    this.batchId = signal(null);
    this.configuration = signal(null);
    this.batch = signal(null);
    this.isLoading = signal(true);
    this.isSubmitting = signal(false);
    this.submitAttempted = signal(false);
    this.errorAnnouncement = signal("");
    this.from = signal(null);
    this.documentTypeValue = signal("");
    this._announceTimer = null;
    this.isAppendMode = computed(() => !!this.batchId());
    this.requiredFields = computed(() => {
      const preferredOrder = ["documentType", "documentNumber", "plate", "vin"];
      return [...extractRequiredFieldsFromConfig(this.configuration())].sort((a, b) => {
        if (a.required !== b.required)
          return a.required ? -1 : 1;
        const ia = preferredOrder.indexOf(a.field);
        const ib = preferredOrder.indexOf(b.field);
        if (ia !== -1 || ib !== -1) {
          if (ia === -1)
            return 1;
          if (ib === -1)
            return -1;
          return ia - ib;
        }
        return a.field.localeCompare(b.field);
      });
    });
    this.hasDocumentTypeField = computed(() => this.requiredFields().some((field) => field.field === "documentType"));
    this.stepCompatibilityViews = computed(() => {
      const documentType = this.documentTypeValue().trim();
      if (!documentType)
        return [];
      const formValues = this.form?.value ?? {};
      return getStepCompatibilityViews(this.configuration(), __spreadProps(__spreadValues({}, formValues), {
        documentType
      }));
    });
    this.showStepCompatibility = computed(() => this.hasDocumentTypeField() && this.stepCompatibilityViews().length > 0);
    this.incompatibleStepViews = computed(() => this.stepCompatibilityViews().filter((view) => !view.compatible));
    this.compatibleStepCount = computed(() => this.stepCompatibilityViews().filter((view) => view.compatible).length);
    this.autoFilledParamCount = computed(() => this.endpointFieldsViews().reduce((sum, view) => sum + view.autoFilledFields.length, 0));
    this.pageTitleKey = computed(() => this.isAppendMode() ? "batchProcessing.addOneRecordTitle" : "smartBatchSystemPresets.quickValidateTitle");
    this.pageSubtitle = computed(() => {
      if (this.isAppendMode()) {
        return this.batch()?.name ?? this.configuration()?.name ?? "";
      }
      return this.configuration()?.name ?? "";
    });
    this.endpointFieldsViews = computed(() => {
      const config = this.configuration();
      if (!config || !config.steps)
        return [];
      return [...config.steps].filter((step) => step.enabled !== false).sort((a, b) => a.sequence - b.sequence).map((step) => this.buildEndpointFieldsView(step));
    });
  }
  ngOnDestroy() {
    if (this._announceTimer) {
      clearTimeout(this._announceTimer);
      this._announceTimer = null;
    }
  }
  ngOnInit() {
    this._route.params.subscribe((params) => {
      const id = params["configId"];
      const batchId = params["batchId"] ?? null;
      this.configId.set(id);
      this.batchId.set(batchId);
      this._loadConfiguration(id);
      if (batchId) {
        this._loadBatch(batchId);
      } else {
        this.batch.set(null);
      }
    });
    this._route.queryParams.subscribe((queryParams) => {
      this.from.set(queryParams["from"] ?? null);
    });
  }
  _loadConfiguration(id) {
    this.isLoading.set(true);
    this._smartBatchService.getConfiguration(id).subscribe({
      next: (res) => {
        this.configuration.set(res.data);
        this._buildForm(this.requiredFields());
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }
  _loadBatch(id) {
    this._smartBatchService.getSmartBatch(id).subscribe({
      next: (res) => {
        this.batch.set(res.data);
      }
    });
  }
  _buildForm(fields) {
    const group = {};
    fields.forEach((field) => {
      const validators = field.required ? [Validators.required] : [];
      group[field.field] = ["", validators];
    });
    this.form = this._formBuilder.group(group);
    this.submitAttempted.set(false);
    this.errorAnnouncement.set("");
    this.documentTypeValue.set("");
    const documentTypeControl = this.form.get("documentType");
    if (documentTypeControl) {
      documentTypeControl.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((value) => {
        this.documentTypeValue.set(value != null ? String(value) : "");
      });
    }
  }
  goToBatchUpload() {
    if (this.isAppendMode()) {
      this._router.navigate([
        "/smart-batch",
        this.configId(),
        "batch",
        this.batchId(),
        "inputs"
      ]);
      return;
    }
    this._router.navigate(["/smart-batch", this.configId(), "batch", "new"]);
  }
  goBack() {
    if (this.isAppendMode()) {
      this._router.navigate(["/smart-batch", this.configId(), "batch", this.batchId()]);
      return;
    }
    if (this.from() === "dashboard") {
      this._router.navigate(["/smart-batch", this.configId()]);
      return;
    }
    this._router.navigate(["/smart-batch/workspace"], { queryParams: { tab: "templates" } });
  }
  submit() {
    if (!this.form || !this.configId() || this.isSubmitting()) {
      return;
    }
    if (this.form.invalid) {
      this.submitAttempted.set(true);
      this.form.markAllAsTouched();
      this._focusFirstInvalidControl();
      return;
    }
    this.isSubmitting.set(true);
    const row = {};
    for (const [key, value] of Object.entries(this.form.value || {})) {
      row[key] = typeof value === "string" ? value.trim() : value;
    }
    if (this.isAppendMode()) {
      this._submitAppend(row);
      return;
    }
    this._submitNewBatch(row);
  }
  showFieldError(fieldName) {
    const control = this.form?.get(fieldName);
    if (!control)
      return false;
    return control.invalid && (control.touched || this.submitAttempted());
  }
  onFieldBlur(field) {
    const control = this.form?.get(field.field);
    if (!control)
      return;
    control.markAsTouched();
    if (control.invalid) {
      this._announceFieldError(field);
    } else {
      this._clearErrorAnnouncement();
    }
  }
  onFieldInput(field) {
    const control = this.form?.get(field.field);
    if (control?.valid) {
      this._clearErrorAnnouncement();
    }
  }
  fieldDescribedBy(field) {
    const ids = [];
    if (this.fieldHint(field)) {
      ids.push(`${field.field}-hint`);
    }
    if (this.showFieldError(field.field)) {
      ids.push(`${field.field}-error`);
    }
    return ids.length ? ids.join(" ") : null;
  }
  fieldErrorMessage(field) {
    const isEs = this._isSpanish();
    const label = this.fieldLabel(field);
    if (field.enumValues?.length) {
      return isEs ? `Selecciona una opci\xF3n para ${label}.` : `Please select an option for ${label}.`;
    }
    return isEs ? `Ingresa ${label.toLowerCase()} para continuar.` : `Please enter ${label.toLowerCase()} to continue.`;
  }
  selectPlaceholder() {
    return this._isSpanish() ? "Selecciona una opci\xF3n..." : "Select an option...";
  }
  fieldPlaceholder(field) {
    const preset = KNOWN_FIELD_PLACEHOLDERS[field.field];
    if (preset)
      return this._isSpanish() ? preset.es : preset.en;
    return field.field;
  }
  fieldLabel(field) {
    const known = KNOWN_FIELD_LABELS[field.field];
    if (known)
      return this._isSpanish() ? known.es : known.en;
    const cleaned = stripInlineMarkdown(field.description);
    if (cleaned && cleaned.length <= 54)
      return cleaned.replace(/\.$/, "");
    return field.field;
  }
  fieldHint(field) {
    const cleaned = stripInlineMarkdown(field.description);
    if (!cleaned)
      return "";
    const label = this.fieldLabel(field);
    if (cleaned.replace(/\.$/, "").toLowerCase() === label.toLowerCase())
      return "";
    return cleaned;
  }
  cleanDescription(text) {
    return stripInlineMarkdown(text);
  }
  pipelineSummaryText() {
    const steps = this.endpointFieldsViews().length;
    const userFields = this.requiredFields().length;
    const autoFilled = this.autoFilledParamCount();
    if (this._isSpanish()) {
      if (autoFilled > 0) {
        return `${steps} consultas \xB7 Solo ingresas ${userFields} ${userFields === 1 ? "campo" : "campos"} \u2014 ${autoFilled} par\xE1metros se completan autom\xE1ticamente desde pasos previos.`;
      }
      return `${steps} consultas \xB7 Ingresas ${userFields} ${userFields === 1 ? "campo" : "campos"}.`;
    }
    if (autoFilled > 0) {
      return `${steps} checks \xB7 You enter ${userFields} ${userFields === 1 ? "field" : "fields"} \u2014 ${autoFilled} downstream parameters are auto-filled automatically.`;
    }
    return `${steps} checks \xB7 You enter ${userFields} ${userFields === 1 ? "field" : "fields"}.`;
  }
  autoFilledLabel() {
    return this._isSpanish() ? "Completado autom\xE1ticamente" : "Auto-filled automatically";
  }
  autoFilledShortLabel() {
    return this._isSpanish() ? "Autom\xE1tico" : "Auto-filled";
  }
  allCompatibleLabel() {
    const count = this.compatibleStepCount();
    const docType = this.documentTypeValue();
    return this._isSpanish() ? `Los ${count} pasos son compatibles con ${docType}` : `All ${count} steps will run with ${docType}`;
  }
  someSkippedLabel() {
    const skipped = this.incompatibleStepViews().length;
    const ok = this.compatibleStepCount();
    const docType = this.documentTypeValue();
    return this._isSpanish() ? `${ok} pasos se ejecutar\xE1n y ${skipped} se omitir\xE1n con ${docType}` : `${ok} steps will run and ${skipped} will be skipped with ${docType}`;
  }
  viewAllStepsLabel() {
    return this._isSpanish() ? "Ver detalle por paso" : "View per-step details";
  }
  autoFilledBadgeText(item) {
    const isEs = this._isSpanish();
    if (item.source === "default") {
      return isEs ? `Predeterminado: ${item.defaultValue}` : `Default: ${item.defaultValue}`;
    }
    const steps = item.fromSteps ?? [];
    if (steps.length === 1) {
      return isEs ? `Autom\xE1tico desde Paso ${steps[0]}` : `Auto-filled from Step ${steps[0]}`;
    }
    if (steps.length > 1) {
      return isEs ? `Autom\xE1tico desde Paso ${steps[0]} (respaldo Paso ${steps.slice(1).join(", ")})` : `Auto-filled from Step ${steps[0]} (fallback Step ${steps.slice(1).join(", ")})`;
    }
    return isEs ? "Autom\xE1tico desde paso anterior" : "Auto-filled from prior step";
  }
  _isSpanish() {
    return (this._transloco.getActiveLang() || "en").toLowerCase().startsWith("es");
  }
  _focusFirstInvalidControl() {
    const firstInvalid = this.requiredFields().find((field) => this.form?.get(field.field)?.invalid);
    if (!firstInvalid)
      return;
    const el = this._host.nativeElement.querySelector(`#${CSS.escape(firstInvalid.field)}`);
    el?.focus();
  }
  _announceFieldError(field) {
    this._clearErrorAnnouncement();
    const message = `${this.fieldLabel(field)}: ${this.fieldErrorMessage(field)}`;
    this._announceTimer = setTimeout(() => {
      this.errorAnnouncement.set(message);
    }, 450);
  }
  _clearErrorAnnouncement() {
    if (this._announceTimer) {
      clearTimeout(this._announceTimer);
      this._announceTimer = null;
    }
    if (this.errorAnnouncement()) {
      this.errorAnnouncement.set("");
    }
  }
  _submitAppend(row) {
    const batchId = this.batchId();
    if (!batchId) {
      this.isSubmitting.set(false);
      return;
    }
    const priorTotalRows = this.batch()?.totalRows ?? 0;
    this._smartBatchService.appendSmartBatchRows(batchId, [row]).subscribe({
      next: () => {
        this._router.navigate(["/smart-batch", this.configId(), "batch", batchId], {
          queryParams: { autostart: "1", rowIndex: String(priorTotalRows) }
        });
      },
      error: () => {
        this.isSubmitting.set(false);
        this._snackBar.open(this._transloco.translate("batchProcessing.appendFailed"), void 0, { duration: 4e3 });
      }
    });
  }
  _submitNewBatch(row) {
    const configName = this.configuration()?.name ?? "Quick validation";
    this._smartBatchService.createSmartBatch({
      batchConfiguration: this.configId(),
      name: `${configName} \u2014 ${(/* @__PURE__ */ new Date()).toISOString().slice(0, 16)}`,
      rows: [row]
    }).subscribe({
      next: (res) => {
        const batchId = res.data._id;
        if (!batchId) {
          this.isSubmitting.set(false);
          return;
        }
        this._router.navigate(["/smart-batch", this.configId(), "batch", batchId], {
          queryParams: { autostart: "1", reportOnComplete: "1", rowIndex: "0" }
        });
      },
      error: () => {
        this.isSubmitting.set(false);
      }
    });
  }
  stepSkipReason(view) {
    const reason = view.skipReason;
    if (!reason)
      return "";
    return this._transloco.translate("smartBatchSystemPresets.skipReasonDocumentType", {
      documentType: reason.value,
      stepName: view.stepName,
      allowedValues: reason.allowedValues.join(", ")
    });
  }
  normalizeDependencyGroup(d) {
    if (d.dependencyGroup == null)
      return null;
    const s = String(d.dependencyGroup).trim();
    return s.length ? s : null;
  }
  buildEndpointFieldsView(step) {
    const feature = step.appFeature;
    const fields = dependenciesAskedOfTheUser(step, this.configuration()).map((dep) => ({
      field: dep.field,
      required: Boolean(dep.required),
      stepName: feature?.name || "Unknown Step",
      stepSequence: step.sequence,
      enumValues: dep.enum || void 0,
      type: dep.type || "string",
      description: dep.description,
      dependencyGroup: dep.dependencyGroup,
      requiredWhen: dep.requiredWhen,
      dateFormat: dep.dateFormat
    }));
    const xor = this.computeXorFieldGroups(fields);
    const autoFilledFields = autoFilledFieldsForStep(step, this.configuration());
    const baseView = {
      sequence: step.sequence,
      name: feature?.name || "Unknown Step",
      code: feature?.code || "",
      enabled: step.enabled !== false,
      autoFilledFields
    };
    if (xor) {
      return __spreadProps(__spreadValues({}, baseView), {
        xor,
        requiredFields: [],
        conditionalFields: [],
        optionalFields: []
      });
    }
    const requiredFields = fields.filter((f) => f.required).sort((a, b) => a.field.localeCompare(b.field));
    const conditionalFields = fields.filter((f) => !f.required && this.fieldHasConditionalRule(f)).sort((a, b) => a.field.localeCompare(b.field));
    const optionalFields = fields.filter((f) => !f.required && !this.fieldHasConditionalRule(f)).sort((a, b) => a.field.localeCompare(b.field));
    return __spreadProps(__spreadValues({}, baseView), {
      xor: null,
      requiredFields,
      conditionalFields,
      optionalFields
    });
  }
  computeXorFieldGroups(fields) {
    const minimal = fields.map((f) => ({
      field: f.field,
      dependencyGroup: f.dependencyGroup,
      requiredWhen: f.requiredWhen
    }));
    const xor = this.buildXorGroupMetadata(minimal);
    if (!xor)
      return null;
    const { docGroupIds, nameGroupIds } = xor;
    const nameFields = fields.filter((f) => {
      const g = this.normalizeDependencyGroup(f);
      return g !== null && nameGroupIds.has(g);
    }).sort((a, b) => a.field.localeCompare(b.field));
    const docOrder = ["documentType", "documentNumber", "dateOfBirth", "expirationDate"];
    const docFields = fields.filter((f) => {
      const g = this.normalizeDependencyGroup(f);
      return g !== null && docGroupIds.has(g);
    });
    const documentFields = [...docFields].sort((a, b) => {
      const ia = docOrder.indexOf(a.field);
      const ib = docOrder.indexOf(b.field);
      if (ia === -1 && ib === -1)
        return a.field.localeCompare(b.field);
      if (ia === -1)
        return 1;
      if (ib === -1)
        return -1;
      return ia - ib;
    });
    const dob = documentFields.find((d) => d.field === "dateOfBirth" && d.requiredWhen?.in?.length);
    const dobWhenValues = dob?.requiredWhen?.in?.join(", ") ?? null;
    if (nameFields.length === 0 || documentFields.length === 0)
      return null;
    return { nameFields, documentFields, dobWhenValues };
  }
  buildXorGroupMetadata(deps) {
    const grouped = /* @__PURE__ */ new Map();
    for (const d of deps) {
      const g = this.normalizeDependencyGroup(d);
      if (g === null)
        continue;
      if (!grouped.has(g))
        grouped.set(g, []);
      grouped.get(g).push(d);
    }
    if (grouped.size < 2)
      return null;
    const docGroupIds = /* @__PURE__ */ new Set();
    const nameGroupIds = /* @__PURE__ */ new Set();
    for (const [gid, list] of grouped) {
      if (list.some((x) => x.field === "documentType" || x.field === "documentNumber")) {
        docGroupIds.add(gid);
      }
      if (list.some((x) => x.field === "fullName")) {
        nameGroupIds.add(gid);
      }
    }
    if (docGroupIds.size === 0 || nameGroupIds.size === 0)
      return null;
    return { docGroupIds, nameGroupIds };
  }
  fieldHasConditionalRule(field) {
    const w = field.requiredWhen;
    return Boolean(w?.field && Array.isArray(w.in) && w.in.length > 0);
  }
  static {
    this.\u0275fac = function QuickValidateComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuickValidateComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QuickValidateComponent, selectors: [["quick-validate"]], decls: 1, vars: 0, consts: [["expectedFieldCard", ""], ["flatLayout", ""], ["nonEmptyFlat", ""], [4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white/95", "px-5", "py-4", "backdrop-blur-sm", "dark:border-zinc-800", "dark:bg-zinc-950/95", "md:px-8"], [1, "flex", "w-full", "flex-col", "gap-4"], [1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/home", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], ["svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-2", "text-stone-400"], ["routerLink", "/smart-batch/workspace", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300", 3, "queryParams"], [1, "cursor-default", "text-stone-600", "dark:text-stone-300"], [1, "flex", "min-w-0", "flex-1", "flex-col", "gap-5"], [1, "flex", "items-start", "gap-3"], ["type", "button", 1, "sb-back-btn", 3, "click"], [1, "min-w-0", "flex-1"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-stone-950", "dark:text-white", "md:text-3xl"], [1, "mt-2", "text-sm", "leading-6", "text-stone-500", "dark:text-stone-400", "md:text-base"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-8", "md:px-8", "md:py-10"], [1, "mx-auto", "w-full", "max-w-6xl"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-2xl", "border", "border-dashed", "border-stone-200", "py-20", "text-center", "dark:border-gray-800"], [1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300", 3, "routerLink"], ["routerLink", "/smart-batch/workspace", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], ["diameter", "40"], [1, "mt-4", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "mb-6", "inline-flex", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/80", "p-1", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["type", "button", 1, "rounded-lg", "bg-zinc-900", "px-4", "py-1.5", "text-sm", "font-semibold", "text-white", "dark:bg-zinc-100", "dark:text-zinc-900"], ["type", "button", 1, "rounded-lg", "px-4", "py-1.5", "text-sm", "font-medium", "text-zinc-600", "transition", "hover:bg-white", "dark:text-zinc-300", "dark:hover:bg-zinc-800", 3, "click"], [1, "grid", "grid-cols-1", "gap-8", "lg:grid-cols-12"], [1, "lg:col-span-7"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900/70", "md:p-6"], [1, "mb-6", "flex", "items-start", "gap-3"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "text-stone-700", "dark:border-gray-800", "dark:bg-gray-950", "dark:text-stone-200"], ["id", "qv-input-heading", 1, "text-base", "font-semibold", "text-stone-950", "dark:text-white"], [1, "mt-1", "text-sm", "text-stone-500", "dark:text-stone-400"], ["aria-live", "polite", "aria-atomic", "true", 1, "sr-only"], ["novalidate", "", "aria-labelledby", "qv-input-heading", 1, "flex", "flex-col", "gap-5", 3, "formGroup"], ["class", "lg:col-span-5", 4, "ngIf"], ["novalidate", "", "aria-labelledby", "qv-input-heading", 1, "flex", "flex-col", "gap-5", 3, "ngSubmit", "formGroup"], [1, "flex", "flex-col", "gap-1.5"], ["type", "submit", 1, "mt-2", "inline-flex", "min-h-12", "w-full", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-900", "px-4", "text-sm", "font-semibold", "text-white", "transition", "hover:bg-zinc-800", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:outline-zinc-100", 3, "disabled"], ["diameter", "18"], [1, "block", "text-sm", "font-medium", "text-stone-800", "dark:text-stone-200", 3, "for"], ["aria-hidden", "true", 1, "ml-0.5", "text-red-600", "dark:text-red-400"], [1, "block", "text-xs", "leading-relaxed", "text-stone-500", "dark:text-stone-400", 3, "id"], [1, "qv-control", "min-h-12", "w-full", "rounded-xl", "border", "border-stone-300", "bg-white", "px-4", "py-3", "text-base", "text-stone-950", "transition", "focus:border-stone-950", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-white", "sm:text-sm", 3, "blur", "change", "id", "name", "formControlName", "required"], ["value", "", "disabled", ""], [3, "value"], [1, "flex", "items-center", "gap-1.5", "text-xs", "font-medium", "text-red-600", "dark:text-red-400", 3, "id"], ["role", "img", "aria-label", "Error", 1, "inline-flex", "shrink-0"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "qv-step-card", "mt-1.5", "rounded-xl", "border", "border-emerald-200/80", "bg-emerald-50/70", "px-3.5", "py-2.5", "dark:border-emerald-900/50", "dark:bg-emerald-950/20"], [1, "mt-1.5", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-3", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], [1, "flex", "cursor-pointer", "items-center", "justify-between", "gap-2", "text-xs", "font-medium", "text-emerald-900", "dark:text-emerald-200"], [1, "flex", "items-center", "gap-2"], [1, "!h-4", "!w-4", "shrink-0", "text-emerald-600", "dark:text-emerald-400"], [1, "qv-chevron", "!h-4", "!w-4", "shrink-0", "text-emerald-700", "transition-transform", "dark:text-emerald-300"], [1, "mt-2.5", "space-y-1.5", "border-t", "border-emerald-200/70", "pt-2.5", "dark:border-emerald-900/40"], [1, "flex", "items-start", "gap-2", "text-xs", "leading-relaxed", "text-emerald-900/90", "dark:text-emerald-200"], [1, "!h-3.5", "!w-3.5", "shrink-0", "translate-y-0.5", "text-emerald-600", "dark:text-emerald-400"], [1, "font-medium"], [1, "mb-2", "flex", "items-center", "gap-1.5", "text-xs", "font-semibold", "text-indigo-950", "dark:text-indigo-100"], [1, "!h-4", "!w-4", "shrink-0", "text-indigo-600", "dark:text-indigo-400"], [1, "space-y-1.5"], [1, "flex", "items-start", "gap-2", "text-xs", "leading-relaxed", "text-indigo-900", "dark:text-indigo-200"], [1, "qv-step-card", "mt-2.5", "border-t", "border-indigo-200/70", "pt-2", "dark:border-indigo-900/50"], [1, "flex", "cursor-pointer", "items-center", "justify-between", "text-[11px]", "font-medium", "text-indigo-800", "dark:text-indigo-300"], [1, "qv-chevron", "!h-4", "!w-4", "transition-transform"], [1, "mt-2", "space-y-1.5"], [1, "flex", "items-start", "gap-2", "text-xs", "leading-relaxed"], [1, "!h-3.5", "!w-3.5", "shrink-0", "translate-y-0.5", 3, "ngClass"], [3, "ngClass"], ["type", "text", "autocomplete", "off", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 1, "qv-control", "min-h-12", "w-full", "rounded-xl", "border", "border-stone-300", "bg-white", "px-4", "py-3", "text-base", "text-stone-950", "transition", "placeholder:text-stone-400", "focus:border-stone-950", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:placeholder:text-stone-500", "dark:focus:border-white", "sm:text-sm", 3, "blur", "input", "id", "name", "formControlName", "required", "placeholder"], [1, "lg:col-span-5"], [1, "mb-2", "text-sm", "font-semibold", "uppercase", "tracking-wider", "text-stone-700", "dark:text-stone-300"], [1, "mb-4", "flex", "items-start", "gap-2.5", "rounded-xl", "border", "border-emerald-200/80", "bg-emerald-50/70", "px-3.5", "py-2.5", "text-xs", "leading-relaxed", "text-emerald-950", "dark:border-emerald-900/50", "dark:bg-emerald-950/20", "dark:text-emerald-200"], [1, "!h-4", "!w-4", "shrink-0", "translate-y-0.5", "text-emerald-600", "dark:text-emerald-400"], [1, "space-y-2.5"], ["class", "qv-step-card rounded-2xl border border-stone-200/90 bg-white dark:border-gray-800 dark:bg-gray-900/70", 4, "ngFor", "ngForOf"], [1, "flex", "items-start", "gap-3", "rounded-xl", "border", "bg-white", "p-3", "dark:bg-zinc-900/80", 3, "ngClass"], [1, "flex", "h-6", "w-6", "shrink-0", "items-center", "justify-center", "rounded-full", "text-xs", "font-bold", 3, "ngClass"], ["class", "icon-size-4", 4, "ngIf"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "rounded", "bg-zinc-100", "px-1.5", "py-0.5", "text-sm", "font-medium", "text-zinc-900", "dark:bg-zinc-800", "dark:text-white"], ["class", "text-[10px] font-bold uppercase text-rose-600 dark:text-rose-400", 4, "ngIf"], ["class", "text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300", 4, "ngIf"], ["class", "text-[10px] font-medium uppercase text-zinc-400", 4, "ngIf"], ["class", "text-[10px] font-medium uppercase text-indigo-600 dark:text-indigo-400", 4, "ngIf"], ["class", "mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400", 4, "ngIf"], ["class", "mt-1.5 text-xs leading-relaxed text-blue-800 dark:text-blue-200", 4, "ngIf"], ["class", "mt-2 flex flex-wrap gap-1", 4, "ngIf"], [1, "icon-size-4"], [1, "text-[10px]", "font-bold", "uppercase", "text-rose-600", "dark:text-rose-400"], [1, "text-[10px]", "font-bold", "uppercase", "text-blue-700", "dark:text-blue-300"], [1, "text-[10px]", "font-medium", "uppercase", "text-zinc-400"], [1, "text-[10px]", "font-medium", "uppercase", "text-indigo-600", "dark:text-indigo-400"], [1, "mt-1", "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-1.5", "text-xs", "leading-relaxed", "text-blue-800", "dark:text-blue-200"], [1, "mt-2", "flex", "flex-wrap", "gap-1"], ["class", "rounded border border-indigo-200/80 bg-indigo-50/70 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/40 dark:text-indigo-300", 4, "ngFor", "ngForOf"], [1, "rounded", "border", "border-indigo-200/80", "bg-indigo-50/70", "px-1.5", "py-0.5", "text-[10px]", "font-medium", "text-indigo-700", "dark:border-indigo-800/60", "dark:bg-indigo-950/40", "dark:text-indigo-300"], [1, "qv-step-card", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "dark:border-gray-800", "dark:bg-gray-900/70"], [1, "flex", "cursor-pointer", "items-center", "justify-between", "gap-2", "p-3.5", "select-none"], [1, "rounded", "bg-stone-200", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-200"], [1, "text-xs", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-2", "flex", "flex-wrap", "items-center", "gap-1.5"], ["class", "rounded-md border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10px] text-stone-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200", 4, "ngFor", "ngForOf"], ["class", "inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300", 4, "ngFor", "ngForOf"], [1, "qv-chevron", "!h-5", "!w-5", "shrink-0", "text-stone-400", "transition-transform"], [1, "border-t", "border-stone-100", "px-4", "pb-4", "pt-3", "dark:border-gray-800/80"], ["class", "mb-3 inline-block rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-stone-600 dark:bg-gray-800 dark:text-stone-300", 4, "ngIf"], [4, "ngIf", "ngIfElse"], [1, "rounded-md", "border", "border-stone-200", "bg-stone-50", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "text-stone-700", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "border", "border-emerald-200", "bg-emerald-50", "px-1.5", "py-0.5", "text-[10px]", "font-medium", "text-emerald-800", "dark:border-emerald-900/60", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "!h-3", "!w-3", "!text-[12px]"], [1, "font-mono"], [1, "mb-3", "inline-block", "rounded", "bg-stone-100", "px-1.5", "py-0.5", "text-[10px]", "font-medium", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-300"], [1, "mb-3", "flex", "items-start", "gap-2", "rounded-xl", "border", "border-indigo-200", "bg-indigo-50/80", "p-3", "dark:border-indigo-800/50", "dark:bg-indigo-950/30"], [1, "icon-size-4", "shrink-0", "text-indigo-600", "dark:text-indigo-300"], [1, "text-[11px]", "leading-relaxed", "text-indigo-900", "dark:text-indigo-100"], [1, "grid", "grid-cols-1", "gap-4"], [1, "rounded-xl", "border", "border-stone-200/90", "bg-stone-50/50", "p-3", "dark:border-gray-800", "dark:bg-gray-900/40"], [1, "mb-3", "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-stone-700", "dark:text-stone-300"], [1, "grid", "grid-cols-1", "gap-3"], [4, "ngFor", "ngForOf"], ["class", "mb-3 text-[11px] leading-relaxed text-stone-600 dark:text-stone-400", 4, "ngIf"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "mb-3", "text-[11px]", "leading-relaxed", "text-stone-600", "dark:text-stone-400"], [1, "text-[11px]", "text-stone-500", "dark:text-stone-400"], [1, "space-y-4"], [4, "ngIf"], [1, "mb-2", "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-emerald-700", "dark:text-emerald-400"], [1, "grid", "grid-cols-1", "gap-2"], ["class", "flex items-center gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3 py-2 dark:border-emerald-900/50 dark:bg-emerald-950/20", 4, "ngFor", "ngForOf"], [1, "flex", "items-center", "gap-2.5", "rounded-xl", "border", "border-emerald-200/80", "bg-emerald-50/70", "px-3", "py-2", "dark:border-emerald-900/50", "dark:bg-emerald-950/20"], [1, "rounded", "bg-white/80", "px-1.5", "py-0.5", "text-xs", "font-medium", "text-emerald-950", "dark:bg-gray-900", "dark:text-emerald-200"], [1, "mt-0.5", "text-[11px]", "text-emerald-800", "dark:text-emerald-300"], [1, "mb-2", "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-stone-700", "dark:text-stone-300"]], template: function QuickValidateComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, QuickValidateComponent_ng_container_0_Template, 29, 6, "ng-container", 3);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      NgTemplateOutlet,
      RouterModule,
      RouterLink,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      MatButtonModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      TranslocoDirective,
      TranslocoModule
    ], styles: ["\n\n.qv-control[_ngcontent-%COMP%]:is(:user-invalid, .qv-user-invalid) {\n  border-color: #dc2626;\n  background-color: rgba(254, 242, 242, 0.55);\n}\n.dark[_nghost-%COMP%]   .qv-control[_ngcontent-%COMP%]:is(:user-invalid, .qv-user-invalid), .dark   [_nghost-%COMP%]   .qv-control[_ngcontent-%COMP%]:is(:user-invalid, .qv-user-invalid) {\n  border-color: #f87171;\n  background-color: rgba(127, 29, 29, 0.18);\n}\n.qv-control[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #1c1917;\n  outline-offset: 2px;\n}\n.dark[_nghost-%COMP%]   .qv-control[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .qv-control[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #f5f5f4;\n}\ndetails.qv-step-card[_ngcontent-%COMP%]    > summary[_ngcontent-%COMP%] {\n  list-style: none;\n}\ndetails.qv-step-card[_ngcontent-%COMP%]    > summary[_ngcontent-%COMP%]::-webkit-details-marker {\n  display: none;\n}\ndetails.qv-step-card[open][_ngcontent-%COMP%]   .qv-chevron[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n/*# sourceMappingURL=quick-validate.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuickValidateComponent, [{
    type: Component,
    args: [{ selector: "quick-validate", standalone: true, imports: [
      CommonModule,
      RouterModule,
      ReactiveFormsModule,
      MatButtonModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      TranslocoDirective,
      TranslocoModule
    ], template: `<ng-container *transloco="let t">
    <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
        <header
            class="border-b border-zinc-200/80 bg-white/95 px-5 py-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/95 md:px-8"
        >
            <div class="flex w-full flex-col gap-4">
                <div
                    class="flex flex-wrap items-center text-xs font-medium leading-none text-stone-500 dark:text-stone-400"
                >
                    <a
                        routerLink="/home"
                        class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"
                        >Verifik</a
                    >
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    @if (isAppendMode()) {
                        <a
                            [routerLink]="['/smart-batch', configId()]"
                            class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"
                            >{{ t('smartBatchLanding.title') }}</a
                        >
                        <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                        <a
                            [routerLink]="['/smart-batch', configId(), 'batch', batchId()]"
                            class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"
                            >{{ pageSubtitle() }}</a
                        >
                    } @else if (from() === 'dashboard') {
                        <a
                            routerLink="/smart-batch/workspace"
                            class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"
                            >{{ t('smartBatchLanding.title') }}</a
                        >
                        <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                        <a
                            [routerLink]="['/smart-batch', configId()]"
                            class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"
                            >{{ pageSubtitle() }}</a
                        >
                    } @else {
                        <a
                            routerLink="/smart-batch/workspace"
                            [queryParams]="{ tab: 'templates' }"
                            class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"
                            >{{ t('smartBatchLanding.title') }}</a
                        >
                    }
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <span class="cursor-default text-stone-600 dark:text-stone-300">{{
                        t(pageTitleKey())
                    }}</span>
                </div>

                <div class="flex min-w-0 flex-1 flex-col gap-5">
                <div class="flex items-start gap-3">
                    <button
                        type="button"
                        (click)="goBack()"
                        class="sb-back-btn"
                        [attr.aria-label]="t('smartBatchSystemPresets.back')"
                    >
                        <mat-icon>arrow_back</mat-icon>
                    </button>
                    <div class="min-w-0 flex-1">
                        <h1 class="text-2xl font-semibold tracking-tight text-stone-950 dark:text-white md:text-3xl">
                            {{ t(pageTitleKey()) }}
                        </h1>
                        <p class="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400 md:text-base">
                            @if (isAppendMode()) {
                                {{ t('batchProcessing.addOneRecordDesc') }}
                            } @else {
                                {{ pageSubtitle() }}
                            }
                        </p>
                    </div>
                </div>
                </div>
            </div>
        </header>

        <main class="flex flex-auto flex-col px-5 py-8 md:px-8 md:py-10">
            <div class="mx-auto w-full max-w-6xl">
                @if (isLoading()) {
                    <div
                        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-200 py-20 text-center dark:border-gray-800"
                    >
                        <mat-spinner diameter="40"></mat-spinner>
                        <p class="mt-4 text-sm text-stone-500 dark:text-stone-400">
                            {{ t('smartBatchLanding.loadingConfigurations') }}
                        </p>
                    </div>
                } @else {
                    <div
                        class="mb-6 inline-flex rounded-xl border border-zinc-200/85 bg-zinc-50/80 p-1 dark:border-zinc-800 dark:bg-zinc-900/90"
                    >
                        <button
                            type="button"
                            class="rounded-lg bg-zinc-900 px-4 py-1.5 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
                        >
                            {{ t('smartBatchSystemPresets.singleRecordTab') }}
                        </button>
                        <button
                            type="button"
                            (click)="goToBatchUpload()"
                            class="rounded-lg px-4 py-1.5 text-sm font-medium text-zinc-600 transition hover:bg-white dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                            {{ t('smartBatchSystemPresets.batchUploadTab') }}
                        </button>
                    </div>

                    <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <!-- Left Column: Input Details Form -->
                        <div class="lg:col-span-7">
                            <div
                                class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900/70 md:p-6"
                            >
                                <div class="mb-6 flex items-start gap-3">
                                    <div
                                        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-700 dark:border-gray-800 dark:bg-gray-950 dark:text-stone-200"
                                    >
                                        <mat-icon>edit_document</mat-icon>
                                    </div>
                                    <div>
                                        <h2
                                            id="qv-input-heading"
                                            class="text-base font-semibold text-stone-950 dark:text-white"
                                        >
                                            {{ t('smartBatchSystemPresets.inputDetailsTitle') }}
                                        </h2>
                                        <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">
                                            {{ t('smartBatchSystemPresets.inputDetailsDesc') }}
                                        </p>
                                    </div>
                                </div>

                                <!-- Single polite live region for blur/change validation feedback (modern-web-guidance: accessible-error-announcement) -->
                                <div class="sr-only" aria-live="polite" aria-atomic="true">
                                    {{ errorAnnouncement() }}
                                </div>

                                @if (form) {
                                    <form
                                        [formGroup]="form"
                                        (ngSubmit)="submit()"
                                        novalidate
                                        aria-labelledby="qv-input-heading"
                                        class="flex flex-col gap-5"
                                    >
                                        @for (field of requiredFields(); track field.field; let last = $last) {
                                            <div class="flex flex-col gap-1.5">
                                                <label
                                                    class="block text-sm font-medium text-stone-800 dark:text-stone-200"
                                                    [for]="field.field"
                                                >
                                                    {{ fieldLabel(field) }}
                                                    @if (field.required) {
                                                        <span class="ml-0.5 text-red-600 dark:text-red-400" aria-hidden="true">*</span>
                                                    }
                                                </label>
                                                @if (fieldHint(field); as hint) {
                                                    <span
                                                        [id]="field.field + '-hint'"
                                                        class="block text-xs leading-relaxed text-stone-500 dark:text-stone-400"
                                                    >
                                                        {{ hint }}
                                                    </span>
                                                }
                                                @if (field.enumValues?.length) {
                                                    <select
                                                        [id]="field.field"
                                                        [name]="field.field"
                                                        [formControlName]="field.field"
                                                        [required]="field.required"
                                                        [attr.aria-invalid]="showFieldError(field.field) ? 'true' : 'false'"
                                                        [attr.aria-describedby]="fieldDescribedBy(field)"
                                                        [class.qv-user-invalid]="showFieldError(field.field)"
                                                        (blur)="onFieldBlur(field)"
                                                        (change)="onFieldBlur(field)"
                                                        class="qv-control min-h-12 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base text-stone-950 transition focus:border-stone-950 dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-white sm:text-sm"
                                                    >
                                                        <option value="" disabled>{{ selectPlaceholder() }}</option>
                                                        @for (opt of field.enumValues; track opt) {
                                                            <option [value]="opt">{{ opt }}</option>
                                                        }
                                                    </select>
                                                    @if (showFieldError(field.field)) {
                                                        <p
                                                            [id]="field.field + '-error'"
                                                            class="flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                                                        >
                                                            <span role="img" aria-label="Error" class="inline-flex shrink-0">
                                                                <mat-icon class="!h-4 !w-4 !text-[16px]">error_outline</mat-icon>
                                                            </span>
                                                            <span>{{ fieldErrorMessage(field) }}</span>
                                                        </p>
                                                    }
                                                    @if (field.field === 'documentType' && showStepCompatibility()) {
                                                        @if (incompatibleStepViews().length === 0) {
                                                            <details
                                                                class="qv-step-card mt-1.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2.5 dark:border-emerald-900/50 dark:bg-emerald-950/20"
                                                            >
                                                                <summary class="flex cursor-pointer items-center justify-between gap-2 text-xs font-medium text-emerald-900 dark:text-emerald-200">
                                                                    <span class="flex items-center gap-2">
                                                                        <mat-icon class="!h-4 !w-4 shrink-0 text-emerald-600 dark:text-emerald-400">check_circle</mat-icon>
                                                                        <span>{{ allCompatibleLabel() }}</span>
                                                                    </span>
                                                                    <mat-icon class="qv-chevron !h-4 !w-4 shrink-0 text-emerald-700 transition-transform dark:text-emerald-300">expand_more</mat-icon>
                                                                </summary>
                                                                <ul class="mt-2.5 space-y-1.5 border-t border-emerald-200/70 pt-2.5 dark:border-emerald-900/40">
                                                                    @for (view of stepCompatibilityViews(); track view.sequence) {
                                                                        <li class="flex items-start gap-2 text-xs leading-relaxed text-emerald-900/90 dark:text-emerald-200">
                                                                            <mat-icon class="!h-3.5 !w-3.5 shrink-0 translate-y-0.5 text-emerald-600 dark:text-emerald-400">check</mat-icon>
                                                                            <span><span class="font-medium">{{ view.stepName }}</span> \u2014 {{ t('smartBatchSystemPresets.stepWillRun') }}</span>
                                                                        </li>
                                                                    }
                                                                </ul>
                                                            </details>
                                                        } @else {
                                                            <div
                                                                class="mt-1.5 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-3 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
                                                            >
                                                                <p class="mb-2 flex items-center gap-1.5 text-xs font-semibold text-indigo-950 dark:text-indigo-100">
                                                                    <mat-icon class="!h-4 !w-4 shrink-0 text-indigo-600 dark:text-indigo-400">info</mat-icon>
                                                                    <span>{{ someSkippedLabel() }}</span>
                                                                </p>
                                                                <ul class="space-y-1.5">
                                                                    @for (view of incompatibleStepViews(); track view.sequence) {
                                                                        <li class="flex items-start gap-2 text-xs leading-relaxed text-indigo-900 dark:text-indigo-200">
                                                                            <mat-icon class="!h-4 !w-4 shrink-0 text-indigo-600 dark:text-indigo-400">skip_next</mat-icon>
                                                                            <span>
                                                                                <span class="font-medium">{{ view.stepName }}</span> \u2014 {{ t('smartBatchSystemPresets.stepWillSkip') }}: {{ stepSkipReason(view) }}
                                                                            </span>
                                                                        </li>
                                                                    }
                                                                </ul>
                                                                <details class="qv-step-card mt-2.5 border-t border-indigo-200/70 pt-2 dark:border-indigo-900/50">
                                                                    <summary class="flex cursor-pointer items-center justify-between text-[11px] font-medium text-indigo-800 dark:text-indigo-300">
                                                                        <span>{{ viewAllStepsLabel() }}</span>
                                                                        <mat-icon class="qv-chevron !h-4 !w-4 transition-transform">expand_more</mat-icon>
                                                                    </summary>
                                                                    <ul class="mt-2 space-y-1.5">
                                                                        @for (view of stepCompatibilityViews(); track view.sequence) {
                                                                            <li class="flex items-start gap-2 text-xs leading-relaxed">
                                                                                <mat-icon
                                                                                    class="!h-3.5 !w-3.5 shrink-0 translate-y-0.5"
                                                                                    [ngClass]="view.compatible ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'"
                                                                                >{{ view.compatible ? 'check_circle' : 'skip_next' }}</mat-icon>
                                                                                <span [ngClass]="view.compatible ? 'text-zinc-700 dark:text-zinc-300' : 'text-indigo-900 dark:text-indigo-100'">
                                                                                    <span class="font-medium">{{ view.stepName }}</span> \u2014 {{ view.compatible ? t('smartBatchSystemPresets.stepWillRun') : t('smartBatchSystemPresets.stepWillSkip') }}
                                                                                </span>
                                                                            </li>
                                                                        }
                                                                    </ul>
                                                                </details>
                                                            </div>
                                                        }
                                                    }
                                                } @else {
                                                    <input
                                                        type="text"
                                                        [id]="field.field"
                                                        [name]="field.field"
                                                        [formControlName]="field.field"
                                                        [required]="field.required"
                                                        autocomplete="off"
                                                        autocorrect="off"
                                                        autocapitalize="none"
                                                        spellcheck="false"
                                                        [attr.enterkeyhint]="last ? 'done' : 'next'"
                                                        [attr.aria-invalid]="showFieldError(field.field) ? 'true' : 'false'"
                                                        [attr.aria-describedby]="fieldDescribedBy(field)"
                                                        [class.qv-user-invalid]="showFieldError(field.field)"
                                                        (blur)="onFieldBlur(field)"
                                                        (input)="onFieldInput(field)"
                                                        class="qv-control min-h-12 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base text-stone-950 transition placeholder:text-stone-400 focus:border-stone-950 dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:placeholder:text-stone-500 dark:focus:border-white sm:text-sm"
                                                        [placeholder]="fieldPlaceholder(field)"
                                                    />
                                                    @if (showFieldError(field.field)) {
                                                        <p
                                                            [id]="field.field + '-error'"
                                                            class="flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                                                        >
                                                            <span role="img" aria-label="Error" class="inline-flex shrink-0">
                                                                <mat-icon class="!h-4 !w-4 !text-[16px]">error_outline</mat-icon>
                                                            </span>
                                                            <span>{{ fieldErrorMessage(field) }}</span>
                                                        </p>
                                                    }
                                                }
                                            </div>
                                        }

                                        <button
                                            type="submit"
                                            class="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:outline-zinc-100"
                                            [disabled]="isSubmitting()"
                                        >
                                            @if (isSubmitting()) {
                                                <mat-spinner diameter="18"></mat-spinner>
                                            }
                                            <span>{{ t('smartBatchSystemPresets.runValidation') }}</span>
                                        </button>
                                    </form>
                                }
                            </div>
                        </div>

                        <!-- Right Column: Expected fields / steps helper -->
                        <div class="lg:col-span-5" *ngIf="endpointFieldsViews().length > 0">
                            <!-- Expected field cards: shared template (flat grid or XOR grouped layout) -->
                            <ng-template #expectedFieldCard let-field="field">
                                <div
                                    class="flex items-start gap-3 rounded-xl border bg-white p-3 dark:bg-zinc-900/80"
                                    [ngClass]="
                                        field.required
                                            ? 'border-rose-200/90 dark:border-rose-900/60'
                                            : fieldHasConditionalRule(field)
                                              ? 'border-blue-200/90 dark:border-blue-900/60'
                                              : 'border-zinc-200 dark:border-zinc-800'
                                    "
                                >
                                    <div
                                        class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                                        [ngClass]="
                                            field.required
                                                ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400'
                                                : fieldHasConditionalRule(field)
                                                  ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                                                  : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                                        "
                                    >
                                        <mat-icon *ngIf="field.required" class="icon-size-4"
                                            >priority_high</mat-icon
                                        >
                                        <mat-icon
                                            *ngIf="!field.required && fieldHasConditionalRule(field)"
                                            class="icon-size-4"
                                            >rule_folder</mat-icon
                                        >
                                        <mat-icon
                                            *ngIf="!field.required && !fieldHasConditionalRule(field)"
                                            class="icon-size-4"
                                            >remove</mat-icon
                                        >
                                    </div>
                                    <div class="min-w-0 flex-1">
                                        <div class="flex flex-wrap items-center gap-2">
                                            <code
                                                class="rounded bg-zinc-100 px-1.5 py-0.5 text-sm font-medium text-zinc-900 dark:bg-zinc-800 dark:text-white"
                                                >{{ field.field }}</code
                                            >
                                            <span
                                                *ngIf="field.required"
                                                class="text-[10px] font-bold uppercase text-rose-600 dark:text-rose-400"
                                                >{{ t('createBatch.required') }}</span
                                            >
                                            <span
                                                *ngIf="
                                                    !field.required && fieldHasConditionalRule(field)
                                                "
                                                class="text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300"
                                                >{{ t('createBatch.fieldConditional') }}</span
                                            >
                                            <span
                                                *ngIf="
                                                    !field.required && !fieldHasConditionalRule(field)
                                                "
                                                class="text-[10px] font-medium uppercase text-zinc-400"
                                                >{{ t('createBatch.optional') }}</span
                                            >
                                            <span
                                                *ngIf="field.enumValues?.length"
                                                class="text-[10px] font-medium uppercase text-indigo-600 dark:text-indigo-400"
                                            >
                                                \u2022 {{ t('createBatch.options') }}
                                            </span>
                                        </div>
                                        <p
                                            *ngIf="field.description"
                                            class="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400"
                                        >
                                            {{ cleanDescription(field.description) }}
                                        </p>
                                        <p
                                            *ngIf="
                                                fieldHasConditionalRule(field) && !field.required
                                            "
                                            class="mt-1.5 text-xs leading-relaxed text-blue-800 dark:text-blue-200"
                                        >
                                            {{
                                                t('createBatch.fieldConditionalDetail', {
                                                    whenField: field.requiredWhen?.field ?? '',
                                                    values: (field.requiredWhen?.in || []).join(', ')
                                                })
                                            }}
                                        </p>
                                        <div
                                            *ngIf="field.enumValues?.length"
                                            class="mt-2 flex flex-wrap gap-1"
                                        >
                                            <span
                                                *ngFor="let val of field.enumValues"
                                                class="rounded border border-indigo-200/80 bg-indigo-50/70 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/40 dark:text-indigo-300"
                                            >
                                                {{ val }}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </ng-template>

                            <div>
                                <h4
                                    class="mb-2 text-sm font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300"
                                >
                                    {{ t('createBatch.expectedFieldsHeading') }}
                                </h4>
                                <div
                                    class="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-950 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-200"
                                >
                                    <mat-icon class="!h-4 !w-4 shrink-0 translate-y-0.5 text-emerald-600 dark:text-emerald-400">auto_awesome</mat-icon>
                                    <span>{{ pipelineSummaryText() }}</span>
                                </div>

                                <div class="space-y-2.5">
                                    <details
                                        *ngFor="let view of endpointFieldsViews()"
                                        class="qv-step-card rounded-2xl border border-stone-200/90 bg-white dark:border-gray-800 dark:bg-gray-900/70"
                                        [attr.open]="endpointFieldsViews().length <= 4 ? '' : null"
                                    >
                                        <summary class="flex cursor-pointer items-center justify-between gap-2 p-3.5 select-none">
                                            <div class="min-w-0 flex-1">
                                                <div class="flex flex-wrap items-center gap-2">
                                                    <span
                                                        class="rounded bg-stone-200 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-stone-700 dark:bg-gray-800 dark:text-stone-200"
                                                    >
                                                        {{
                                                            t('createBatch.endpointStepLabel', { sequence: view.sequence })
                                                        }}
                                                    </span>
                                                    <h5 class="text-xs font-semibold text-stone-900 dark:text-white">
                                                        {{ view.name }}
                                                    </h5>
                                                </div>
                                                <div class="mt-2 flex flex-wrap items-center gap-1.5">
                                                    <span
                                                        *ngFor="let f of view.requiredFields"
                                                        class="rounded-md border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10px] text-stone-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200"
                                                    >{{ f.field }}</span>
                                                    <span
                                                        *ngFor="let af of view.autoFilledFields"
                                                        class="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                                                    >
                                                        <mat-icon class="!h-3 !w-3 !text-[12px]">bolt</mat-icon>
                                                        <code class="font-mono">{{ af.field }}</code>
                                                        <span>\xB7 {{ autoFilledShortLabel() }}</span>
                                                    </span>
                                                </div>
                                            </div>
                                            <mat-icon class="qv-chevron !h-5 !w-5 shrink-0 text-stone-400 transition-transform">expand_more</mat-icon>
                                        </summary>

                                        <div class="border-t border-stone-100 px-4 pb-4 pt-3 dark:border-gray-800/80">
                                        <code
                                            *ngIf="view.code"
                                            class="mb-3 inline-block rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-stone-600 dark:bg-gray-800 dark:text-stone-300"
                                            >{{ view.code }}</code
                                        >

                                        <ng-container *ngIf="view.xor as xor; else flatLayout">
                                            <div
                                                class="mb-3 flex items-start gap-2 rounded-xl border border-indigo-200 bg-indigo-50/80 p-3 dark:border-indigo-800/50 dark:bg-indigo-950/30"
                                            >
                                                <mat-icon
                                                    class="icon-size-4 shrink-0 text-indigo-600 dark:text-indigo-300"
                                                    >alt_route</mat-icon
                                                >
                                                <p class="text-[11px] leading-relaxed text-indigo-900 dark:text-indigo-100">
                                                    {{ t('createBatch.endpointXorRule') }}
                                                </p>
                                            </div>
                                            <div class="grid grid-cols-1 gap-4">
                                                <div
                                                    class="rounded-xl border border-stone-200/90 bg-stone-50/50 p-3 dark:border-gray-800 dark:bg-gray-900/40"
                                                >
                                                    <h6
                                                        class="mb-3 text-[10px] font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300"
                                                    >
                                                        {{ t('createBatch.searchModeOptionFullName') }}
                                                    </h6>
                                                    <div class="grid grid-cols-1 gap-3">
                                                        <ng-container
                                                            *ngFor="let field of xor.nameFields"
                                                        >
                                                            <ng-container
                                                                *ngTemplateOutlet="
                                                                    expectedFieldCard;
                                                                    context: { field: field }
                                                                "
                                                            ></ng-container>
                                                        </ng-container>
                                                    </div>
                                                </div>
                                                <div
                                                    class="rounded-xl border border-stone-200/90 bg-stone-50/50 p-3 dark:border-gray-800 dark:bg-gray-900/40"
                                                >
                                                    <h6
                                                        class="mb-3 text-[10px] font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300"
                                                    >
                                                        {{ t('createBatch.searchModeOptionDocument') }}
                                                    </h6>
                                                    <p
                                                        *ngIf="xor.dobWhenValues as values"
                                                        class="mb-3 text-[11px] leading-relaxed text-stone-600 dark:text-stone-400"
                                                    >
                                                        {{
                                                            t('createBatch.dateOfBirthConditionalHint', { values: values })
                                                        }}
                                                    </p>
                                                    <div class="grid grid-cols-1 gap-3">
                                                        <ng-container
                                                            *ngFor="let field of xor.documentFields"
                                                        >
                                                            <ng-container
                                                                *ngTemplateOutlet="
                                                                    expectedFieldCard;
                                                                    context: { field: field }
                                                                "
                                                            ></ng-container>
                                                        </ng-container>
                                                    </div>
                                                </div>
                                            </div>
                                        </ng-container>

                                        <ng-template #flatLayout>
                                            <ng-container
                                                *ngIf="
                                                    view.requiredFields.length === 0 &&
                                                        view.conditionalFields.length === 0 &&
                                                        view.optionalFields.length === 0 &&
                                                        view.autoFilledFields.length === 0;
                                                    else nonEmptyFlat
                                                "
                                            >
                                                <p class="text-[11px] text-stone-500 dark:text-stone-400">
                                                    {{ t('createBatch.endpointNoFieldsRequired') }}
                                                </p>
                                            </ng-container>
                                            <ng-template #nonEmptyFlat>
                                                <div class="space-y-4">
                                                    <div *ngIf="view.autoFilledFields.length > 0">
                                                        <h6
                                                            class="mb-2 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400"
                                                        >
                                                            {{ autoFilledLabel() }}
                                                        </h6>
                                                        <div class="grid grid-cols-1 gap-2">
                                                            <div
                                                                *ngFor="let af of view.autoFilledFields"
                                                                class="flex items-center gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3 py-2 dark:border-emerald-900/50 dark:bg-emerald-950/20"
                                                            >
                                                                <mat-icon class="!h-4 !w-4 shrink-0 text-emerald-600 dark:text-emerald-400">bolt</mat-icon>
                                                                <div class="min-w-0 flex-1">
                                                                    <code class="rounded bg-white/80 px-1.5 py-0.5 text-xs font-medium text-emerald-950 dark:bg-gray-900 dark:text-emerald-200">{{ af.field }}</code>
                                                                    <p class="mt-0.5 text-[11px] text-emerald-800 dark:text-emerald-300">
                                                                        {{ autoFilledBadgeText(af) }}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div *ngIf="view.requiredFields.length > 0">
                                                        <h6
                                                            class="mb-2 text-[10px] font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300"
                                                        >
                                                            {{ t('createBatch.endpointRequiredFieldsLabel') }}
                                                        </h6>
                                                        <div class="grid grid-cols-1 gap-3">
                                                            <ng-container
                                                                *ngFor="let field of view.requiredFields"
                                                            >
                                                                <ng-container
                                                                    *ngTemplateOutlet="
                                                                        expectedFieldCard;
                                                                        context: { field: field }
                                                                    "
                                                                ></ng-container>
                                                            </ng-container>
                                                        </div>
                                                    </div>
                                                    <div *ngIf="view.conditionalFields.length > 0">
                                                        <h6
                                                            class="mb-2 text-[10px] font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300"
                                                        >
                                                            {{ t('createBatch.endpointConditionalFieldsLabel') }}
                                                        </h6>
                                                        <div class="grid grid-cols-1 gap-3">
                                                            <ng-container
                                                                *ngFor="
                                                                    let field of view.conditionalFields
                                                                "
                                                            >
                                                                <ng-container
                                                                    *ngTemplateOutlet="
                                                                        expectedFieldCard;
                                                                        context: { field: field }
                                                                    "
                                                                ></ng-container>
                                                            </ng-container>
                                                        </div>
                                                    </div>
                                                    <div *ngIf="view.optionalFields.length > 0">
                                                        <h6
                                                            class="mb-2 text-[10px] font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300"
                                                        >
                                                            {{ t('createBatch.endpointOptionalFieldsLabel') }}
                                                        </h6>
                                                        <div class="grid grid-cols-1 gap-3">
                                                            <ng-container
                                                                *ngFor="let field of view.optionalFields"
                                                            >
                                                                <ng-container
                                                                    *ngTemplateOutlet="
                                                                        expectedFieldCard;
                                                                        context: { field: field }
                                                                    "
                                                                ></ng-container>
                                                            </ng-container>
                                                        </div>
                                                    </div>
                                                </div>
                                            </ng-template>
                                        </ng-template>
                                        </div>
                                    </details>
                                </div>
                            </div>
                        </div>
                    </div>
                }
            </div>
        </main>
    </div>
</ng-container>
`, styles: ["/* angular:styles/component:scss;319b8391a04a06556ce851b6df1f2f4cf39fb28deff09a0c13fbe61e456826c0;/private/tmp/verifik-sync-dev/frontend/src/app/modules/smart-batch/quick-validate/quick-validate.component.ts */\n.qv-control:is(:user-invalid, .qv-user-invalid) {\n  border-color: #dc2626;\n  background-color: rgba(254, 242, 242, 0.55);\n}\n:host-context(.dark) .qv-control:is(:user-invalid, .qv-user-invalid) {\n  border-color: #f87171;\n  background-color: rgba(127, 29, 29, 0.18);\n}\n.qv-control:focus-visible {\n  outline: 2px solid #1c1917;\n  outline-offset: 2px;\n}\n:host-context(.dark) .qv-control:focus-visible {\n  outline-color: #f5f5f4;\n}\ndetails.qv-step-card > summary {\n  list-style: none;\n}\ndetails.qv-step-card > summary::-webkit-details-marker {\n  display: none;\n}\ndetails.qv-step-card[open] .qv-chevron {\n  transform: rotate(180deg);\n}\n/*# sourceMappingURL=quick-validate.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QuickValidateComponent, { className: "QuickValidateComponent", filePath: "src/app/modules/smart-batch/quick-validate/quick-validate.component.ts", lineNumber: 136 });
})();
export {
  QuickValidateComponent
};
//# sourceMappingURL=chunk-XOLNKGRI.js.map
