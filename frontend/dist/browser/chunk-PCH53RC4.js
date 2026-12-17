import {
  SmartLinkLivePreviewComponent
} from "./chunk-QDLG2RDT.js";
import {
  SMART_LINK_STYLE_DEFAULTS,
  SmartLinksService
} from "./chunk-OBBI2TV7.js";
import {
  ADDRESS_PATTERN,
  CITY_NAME_PATTERN,
  PERSON_NAME_PATTERN,
  PROJECT_NAME_PREFIXES,
  STRICT_URL_PATTERN,
  SetupUserInterfaceComponent,
  luminanceOkForWhiteText,
  randomAddressLine,
  randomChoice,
  randomChoiceCity,
  randomDigits,
  randomPersonName,
  randomPostalCode,
  randomTokenHex,
  slugFromToken
} from "./chunk-M5B2ALYI.js";
import {
  SetupBasicSetupComponent
} from "./chunk-42Q5DM7N.js";
import "./chunk-YXUCLLMN.js";
import "./chunk-UQNS6UTV.js";
import {
  AuthRequiredGateService
} from "./chunk-SJGNYDR4.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-B7ZHSHY5.js";
import "./chunk-ORV4REKF.js";
import "./chunk-RRK5XOQ3.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-PVNAGTAY.js";
import "./chunk-KEYNDOVH.js";
import "./chunk-KYSZ2X3I.js";
import "./chunk-CZGV5BIJ.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-BMRKNOZU.js";
import {
  CountryService
} from "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import {
  MatError,
  MatFormField,
  MatFormFieldModule,
  MatHint,
  MatLabel,
  MatPrefix
} from "./chunk-CF4IDGAL.js";
import {
  DefaultValueAccessor,
  FormArray,
  FormBuilder,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  FormGroupName,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators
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
  ActivatedRoute,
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
  MatButtonModule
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
  Subject,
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
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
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

// src/app/modules/smart-links/setup/smart-link-setup.component.ts
var _c0 = (a0) => ["/smart-links/projects", a0];
var _c1 = (a0, a1) => ({ current: a0, total: a1 });
var _c2 = (a0, a1, a2) => ({ "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900": a0, "text-zinc-600 dark:text-zinc-300": a1, "hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white": a2 });
var _c3 = (a0, a1) => ({ "bg-white/20 text-white dark:bg-zinc-900/15 dark:text-zinc-900": a0, "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400": a1 });
var _c4 = () => ({ number: 1 });
var _c5 = () => ({ number: 2 });
var _c6 = () => ({ number: 3 });
var _c7 = () => ({ product: "SmartAccess" });
var _c8 = () => ({ product: "SmartEnroll" });
var _forTrack0 = ($index, $item) => $item._id;
function SmartLinkSetupComponent_ng_container_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-icon", 6);
    \u0275\u0275text(3, "chevron_right");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c0, ctx_r1.projectId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (ctx_r1.form == null ? null : ctx_r1.form.value == null ? null : ctx_r1.form.value["name"]) || ctx_r1.projectId, " ");
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.setup.subtitle"), " ");
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openLiveSmartLink());
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-icon", 25);
    \u0275\u0275text(4, "open_in_new");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r1.canNavigate);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.openLive"));
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_26_For_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 34);
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_26_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const \u0275$index_67_r6 = \u0275\u0275nextContext().$index;
    \u0275\u0275textInterpolate1(" ", \u0275$index_67_r6 + 1, " ");
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_26_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_26_For_3_Template_button_click_0_listener() {
      const \u0275$index_67_r6 = \u0275\u0275restoreView(_r5).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.navigateToStep(\u0275$index_67_r6));
    });
    \u0275\u0275elementStart(1, "span", 33);
    \u0275\u0275template(2, SmartLinkSetupComponent_ng_container_0_Conditional_26_For_3_Conditional_2_Template, 2, 0, "mat-icon", 34)(3, SmartLinkSetupComponent_ng_container_0_Conditional_26_For_3_Conditional_3_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const titleKey_r7 = ctx.$implicit;
    const \u0275$index_67_r6 = ctx.$index;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r1.canNavigate)("ngClass", \u0275\u0275pureFunction3(6, _c2, ctx_r1.stepIndex === \u0275$index_67_r6, ctx_r1.stepIndex !== \u0275$index_67_r6, ctx_r1.stepIndex !== \u0275$index_67_r6 && ctx_r1.canNavigate));
    \u0275\u0275attribute("aria-current", ctx_r1.stepIndex === \u0275$index_67_r6 ? "step" : null);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(10, _c3, ctx_r1.stepIndex === \u0275$index_67_r6, ctx_r1.stepIndex !== \u0275$index_67_r6));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isFormValidForStep(\u0275$index_67_r6) && (\u0275$index_67_r6 === 0 || ctx_r1.hasFlowId || ctx_r1.isFormValidForStep(0)) ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(titleKey_r7), " ");
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nav", 17)(1, "div", 26);
    \u0275\u0275repeaterCreate(2, SmartLinkSetupComponent_ng_container_0_Conditional_26_For_3_Template, 5, 13, "button", 27, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 28)(5, "div", 29);
    \u0275\u0275element(6, "div", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 31);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.stepTitles());
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("width", (ctx_r1.stepIndex + 1) / ctx_r1.stepsLength * 100, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.steps.steps_count", \u0275\u0275pureFunction2(3, _c1, ctx_r1.stepIndex + 1, ctx_r1.stepsLength)), " ");
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saveError(), " ");
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275element(1, "mat-progress-spinner", 35);
    \u0275\u0275elementEnd();
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 46)(1, "span", 48);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 49);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_2_Conditional_0_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.fillDevSampleWizard());
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.setup.devQuickFillHint"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.canNavigate);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.setup.devQuickFill"), " ");
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_2_Conditional_0_Template, 5, 3, "div", 46);
    \u0275\u0275element(1, "setup-basic-setup", 47);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r1.devQuickFillEnabled && ctx_r1.projectId === "new" ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("form", ctx_r1.form)("loading", ctx_r1.loading())("saving", ctx_r1.saving());
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_For_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 84)(2, "div", 85)(3, "div", 86)(4, "div", 87)(5, "mat-icon");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div")(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "mat-slide-toggle", 90);
    \u0275\u0275listener("change", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_For_41_Template_mat_slide_toggle_change_12_listener($event) {
      const idType_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toggleIdentifier(idType_r12, $event.checked));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const idType_r12 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const active_r13 = ctx_r1.isIdentifierEnabled(idType_r12);
    \u0275\u0275advance();
    \u0275\u0275classProp("channel-card--active", active_r13);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.identifierIcon(idType_r12));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.identifiers." + idType_r12 + ".label"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.identifiers." + idType_r12 + ".hint"));
    \u0275\u0275advance();
    \u0275\u0275property("checked", active_r13)("disabled", active_r13 && ctx_r1.allowedIdentifiersList.length <= 1);
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_For_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 75);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r14 = ctx.$implicit;
    \u0275\u0275property("value", item_r14._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r14.name);
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 76)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "open_in_new");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.createInProduct", \u0275\u0275pureFunction0(1, _c7)));
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_For_74_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const item_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" (", item_r15.modeLabel, ")");
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_For_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 75);
    \u0275\u0275text(1);
    \u0275\u0275template(2, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_For_74_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r15 = ctx.$implicit;
    \u0275\u0275property("value", item_r15._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r15.name, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r15.modeLabel ? 2 : -1);
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 78)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "open_in_new");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.createInProduct", \u0275\u0275pureFunction0(1, _c8)));
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_76_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 91)(1, "mat-icon");
    \u0275\u0275text(2, "info_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 93)(4, "strong", 94);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 82);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 95)(9, "a", 96)(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-icon");
    \u0275\u0275text(13, "open_in_new");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "a", 97)(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-icon");
    \u0275\u0275text(18, "open_in_new");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.setup.step1.noEnginesWarningTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.setup.step1.noEnginesWarningBody"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.createInProduct", \u0275\u0275pureFunction0(4, _c7)));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.createInProduct", \u0275\u0275pureFunction0(5, _c8)));
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_76_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92)(1, "mat-icon");
    \u0275\u0275text(2, "info_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 98)(4, "strong", 94);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 82);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.setup.step1.autoResolveBannerTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.setup.step1.autoResolveBannerBody"), " ");
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_76_Conditional_0_Template, 19, 6, "div", 91)(1, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_76_Conditional_1_Template, 8, 2, "div", 92);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r1.enginesLoaded() && ctx_r1.hasNoEngineFlows ? 0 : 1);
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_112_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.reverifyFaceDaysRangeError"));
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_112_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 84)(1, "div", 85)(2, "div", 86)(3, "div", 87)(4, "mat-icon");
    \u0275\u0275text(5, "badge");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(11, "mat-slide-toggle", 99);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "mat-form-field", 100)(13, "mat-label");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "input", 101);
    \u0275\u0275elementStart(16, "mat-hint");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_112_Conditional_18_Template, 2, 1, "mat-error");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_10_0;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("channel-card--active", (tmp_5_0 = ctx_r1.form.get("projectFlow.routing.stepUpPolicy.requireFreshDocOnExpiry")) == null ? null : tmp_5_0.value);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.requireFreshDoc"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.requireFreshDocHint"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.reverifyFaceDays"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.reverifyFaceDaysHint"));
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_10_0 = ctx_r1.form.get("projectFlow.routing.stepUpPolicy.reverifyFaceAfterDays")) == null ? null : tmp_10_0.invalid) ? 18 : -1);
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_113_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89)(1, "mat-icon", 102);
    \u0275\u0275text(2, "info_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.stepUpDisabledHint"));
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "div", 50)(2, "div", 51)(3, "mat-icon");
    \u0275\u0275text(4, "fingerprint");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 52)(6, "div", 53)(7, "h2");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "ol", 54)(12, "li", 55)(13, "div", 56);
    \u0275\u0275text(14, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "section", 57)(16, "header", 58)(17, "div")(18, "span", 59);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "h3");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "span", 60);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 61)(27, "div", 62)(28, "mat-form-field", 63)(29, "mat-label");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 64);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "input", 65);
    \u0275\u0275listener("input", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Template_input_input_33_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onSlugEdited());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "button", 66);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Template_button_click_34_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.suggestSlugFromName());
    });
    \u0275\u0275elementStart(35, "mat-icon");
    \u0275\u0275text(36, "auto_fix_high");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span");
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(39, "div", 67);
    \u0275\u0275repeaterCreate(40, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_For_41_Template, 13, 7, "div", 68, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(42, "li", 69)(43, "div", 56);
    \u0275\u0275text(44, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "section", 70)(46, "header", 58)(47, "div")(48, "span", 59);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "h3");
    \u0275\u0275text(51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "p");
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(54, "div", 61)(55, "div", 71)(56, "div", 72)(57, "mat-form-field", 73)(58, "mat-label");
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "mat-select", 74)(61, "mat-option", 75);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(63, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_For_64_Template, 2, 2, "mat-option", 75, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(65, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_65_Template, 5, 2, "a", 76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "div", 72)(67, "mat-form-field", 73)(68, "mat-label");
    \u0275\u0275text(69);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "mat-select", 77)(71, "mat-option", 75);
    \u0275\u0275text(72);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(73, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_For_74_Template, 3, 3, "mat-option", 75, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(75, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_75_Template, 5, 2, "a", 78);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(76, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_76_Template, 2, 1);
    \u0275\u0275elementStart(77, "div", 79)(78, "mat-icon");
    \u0275\u0275text(79, "auto_awesome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "div", 80)(81, "strong", 81);
    \u0275\u0275text(82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "span", 82);
    \u0275\u0275text(84);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(85, "li", 69)(86, "div", 56);
    \u0275\u0275text(87, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "section", 83)(89, "header", 58)(90, "div")(91, "span", 59);
    \u0275\u0275text(92);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "h3");
    \u0275\u0275text(94);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(95, "p");
    \u0275\u0275text(96);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(97, "span", 60);
    \u0275\u0275text(98);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(99, "div", 61)(100, "div", 84)(101, "div", 85)(102, "div", 86)(103, "div", 87)(104, "mat-icon");
    \u0275\u0275text(105, "security");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(106, "div")(107, "strong");
    \u0275\u0275text(108);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(109, "span");
    \u0275\u0275text(110);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(111, "mat-slide-toggle", 88);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(112, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_112_Template, 19, 7)(113, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Conditional_113_Template, 5, 1, "div", 89);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.journeyTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.journeySubtitle"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(33, _c4)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.identifiersStageTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.identifiersStageSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r1.allowedIdentifiersList.length, " ", t_r3("smartLinks.setup.step1.identifiersCountSuffix"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step0.slugLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.accessSlugPrefix);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step0.autoSlug"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.identifierOptions);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(34, _c5)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.subtitle"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.accessFlowLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275property("value", null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.autoResolve"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.engines().smartAccess);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.engines().smartAccess.length ? 65 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.enrollFlowLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275property("value", null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.autoResolve"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.engines().smartEnroll);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.engines().smartEnroll.length ? 75 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isAutoResolveAll ? 76 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.autoRuleTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.autoRuleBody"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(35, _c6)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.stepUpTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.stepUpSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.stepUpEnabled ? t_r3("smartAccessProjects.list.active") : t_r3("smartLinks.setup.step2.stepUpStatusOff"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("channel-card--active", ctx_r1.stepUpEnabled);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.stepUpEnabled"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.stepUpEnabledHint"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.stepUpEnabled ? 112 : 113);
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_For_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 123);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_For_25_Template_button_click_0_listener() {
      const cm_r18 = \u0275\u0275restoreView(_r17).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.selectCompletionMode(cm_r18));
    });
    \u0275\u0275elementStart(1, "div", 124)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const cm_r18 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("requirement-card--checked", ctx_r1.completionModeValue === cm_r18);
    \u0275\u0275attribute("aria-checked", ctx_r1.completionModeValue === cm_r18);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.completionModes." + cm_r18));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.completionDesc_" + cm_r18));
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Conditional_27_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79)(1, "mat-icon");
    \u0275\u0275text(2, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6, "?sessionCode=slc_...&shortCode=...");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", (tmp_6_0 = ctx_r1.form.get("projectFlow.completion.redirectUrl")) == null ? null : tmp_6_0.value, "");
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-form-field", 106)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 125);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Conditional_27_Conditional_4_Template, 7, 1, "div", 79);
  }
  if (rf & 2) {
    let tmp_6_0;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.redirectUrl"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_6_0 = ctx_r1.form.get("projectFlow.completion.redirectUrl")) == null ? null : tmp_6_0.value) ? 4 : -1);
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-form-field", 106)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 126);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.postMessageOrigins"));
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-form-field", 106)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "textarea", 127);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 84)(5, "div", 85)(6, "div", 86)(7, "div", 87)(8, "mat-icon");
    \u0275\u0275text(9, "picture_as_pdf");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div")(11, "strong");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(15, "mat-slide-toggle", 128);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.receiptMessage"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("channel-card--active", (tmp_6_0 = ctx_r1.form.get("projectFlow.completion.allowPdfDownload")) == null ? null : tmp_6_0.value);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.allowPdf"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.allowPdfHint"));
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_For_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 75);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const wh_r19 = ctx.$implicit;
    \u0275\u0275property("value", wh_r19._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(wh_r19.name || wh_r19.url || wh_r19._id);
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 113)(1, "div", 129)(2, "mat-icon");
    \u0275\u0275text(3, "notifications_none");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "a", 130);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.noWebhooks"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.setup.step3.manageWebhooks"), " ");
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "div", 50)(2, "div", 51)(3, "mat-icon");
    \u0275\u0275text(4, "webhook");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div")(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "ol", 54)(11, "li", 103)(12, "div", 56);
    \u0275\u0275text(13, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "section", 57)(15, "header", 58)(16, "div")(17, "span", 59);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "h3");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 104);
    \u0275\u0275repeaterCreate(24, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_For_25_Template, 6, 5, "button", 105, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 61);
    \u0275\u0275template(27, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Conditional_27_Template, 5, 2)(28, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Conditional_28_Template, 4, 1, "mat-form-field", 106)(29, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Conditional_29_Template, 16, 5);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "li", 55)(31, "div", 56);
    \u0275\u0275text(32, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "section", 57)(34, "header", 58)(35, "div")(36, "span", 59);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "h3");
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "p");
    \u0275\u0275text(41);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(42, "div", 61)(43, "div", 107)(44, "mat-form-field", 108)(45, "mat-label");
    \u0275\u0275text(46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "mat-select", 109)(48, "mat-option", 75);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(50, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_For_51_Template, 2, 2, "mat-option", 75, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 110)(53, "button", 111);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Template_button_click_53_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.reloadWebhooks());
    });
    \u0275\u0275elementStart(54, "mat-icon");
    \u0275\u0275text(55, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "span");
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "a", 112)(59, "mat-icon");
    \u0275\u0275text(60, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "span");
    \u0275\u0275text(62);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(63, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Conditional_63_Template, 8, 2, "div", 113);
    \u0275\u0275elementStart(64, "div", 114)(65, "div", 84)(66, "div", 85)(67, "div", 86)(68, "div", 87)(69, "mat-icon");
    \u0275\u0275text(70, "verified_user");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(71, "div")(72, "strong");
    \u0275\u0275text(73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "span");
    \u0275\u0275text(75);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(76, "mat-slide-toggle", 115);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(77, "div", 116)(78, "mat-form-field", 106)(79, "mat-label");
    \u0275\u0275text(80);
    \u0275\u0275elementEnd();
    \u0275\u0275element(81, "input", 117);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "mat-form-field", 106)(83, "mat-label");
    \u0275\u0275text(84);
    \u0275\u0275elementEnd();
    \u0275\u0275element(85, "input", 118);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(86, "li", 55)(87, "div", 56);
    \u0275\u0275text(88, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "section", 57)(90, "header", 58)(91, "div")(92, "span", 59);
    \u0275\u0275text(93);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "h3");
    \u0275\u0275text(95);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "p");
    \u0275\u0275text(97);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(98, "div", 61)(99, "div", 53)(100, "div", 119)(101, "button", 120);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Template_button_click_101_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.kitTab.set("prompt"));
    });
    \u0275\u0275text(102);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(103, "button", 120);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Template_button_click_103_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.kitTab.set("mcp"));
    });
    \u0275\u0275text(104);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(105, "button", 120);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Template_button_click_105_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.kitTab.set("embed"));
    });
    \u0275\u0275text(106);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(107, "button", 120);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Template_button_click_107_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.kitTab.set("curl"));
    });
    \u0275\u0275text(108);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(109, "button", 121);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Template_button_click_109_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyKitSnippet());
    });
    \u0275\u0275elementStart(110, "mat-icon");
    \u0275\u0275text(111);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(112, "span");
    \u0275\u0275text(113);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(114, "div", 122)(115, "pre")(116, "code");
    \u0275\u0275text(117);
    \u0275\u0275elementEnd()()()()()()()();
  }
  if (rf & 2) {
    let tmp_24_0;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.subtitle"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(42, _c4)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step0.completionLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.completionSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.completionOptions);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.completionModeValue === "redirect" ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.completionModeValue === "postMessage" ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.completionModeValue === "receipt" ? 29 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(43, _c5)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.webhookTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.webhookSubtitle"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.webhookLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275property("value", null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step1.none"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.webhookList);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.webhooksRefreshing());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartLinks.actions.refresh"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step3.manageWebhooks"));
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.webhookList.length && !ctx_r1.webhooksRefreshing() ? 63 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("channel-card--active", (tmp_24_0 = ctx_r1.form.get("projectFlow.security.requireSignedSession")) == null ? null : tmp_24_0.value);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.requireSigned"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.requireSignedHint"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.ttlMinutes"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.maxUses"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(44, _c6)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.kit.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.kit.subtitle"));
    \u0275\u0275advance(4);
    \u0275\u0275classProp("gateway-tile-active", ctx_r1.kitTab() === "prompt");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.kit.tabPrompt"), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("gateway-tile-active", ctx_r1.kitTab() === "mcp");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.kit.tabMcp"), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("gateway-tile-active", ctx_r1.kitTab() === "embed");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.kit.tabEmbed"), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("gateway-tile-active", ctx_r1.kitTab() === "curl");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.kit.tabCurl"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.copiedKit() ? "check" : "content_copy");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copiedKit() ? t_r3("smartLinks.actions.copied") : t_r3("smartLinks.kit.copyBtn"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.activeKitSnippet);
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "setup-user-interface", 38);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("form", ctx_r1.form)("loading", ctx_r1.loading())("saving", ctx_r1.saving())("showFlowOrder", false);
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 43);
  }
}
function SmartLinkSetupComponent_ng_container_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 36);
    \u0275\u0275template(2, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_2_Template, 2, 4)(3, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_3_Template, 114, 36, "div", 37)(4, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_4_Template, 118, 45, "div", 37)(5, SmartLinkSetupComponent_ng_container_0_Conditional_31_Case_5_Template, 1, 4, "setup-user-interface", 38);
    \u0275\u0275elementStart(6, "div", 39)(7, "button", 40);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.previousStep());
    });
    \u0275\u0275elementStart(8, "mat-icon", 41);
    \u0275\u0275text(9, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 42);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Conditional_31_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.nextStep());
    });
    \u0275\u0275template(13, SmartLinkSetupComponent_ng_container_0_Conditional_31_Conditional_13_Template, 1, 0, "mat-spinner", 43);
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(16, "aside", 44);
    \u0275\u0275element(17, "smart-link-live-preview", 45);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r1.stepIndex) === 0 ? 2 : tmp_4_0 === 1 ? 3 : tmp_4_0 === 2 ? 4 : tmp_4_0 === 3 ? 5 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r1.canNavigate);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartLinks.actions.back"));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.canNavigate);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.saving() ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.stepIndex < ctx_r1.stepsLength - 1 ? t_r3("smartLinks.actions.next") : t_r3("smartLinks.setup.finish"));
    \u0275\u0275advance(2);
    \u0275\u0275property("form", ctx_r1.form)("project", ctx_r1.project)("branding", ctx_r1.brandingValue());
  }
}
function SmartLinkSetupComponent_ng_container_0_Template(rf, ctx) {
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
    \u0275\u0275template(13, SmartLinkSetupComponent_ng_container_0_Conditional_13_Template, 4, 4);
    \u0275\u0275elementStart(14, "span", 8);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 9)(17, "div", 10)(18, "button", 11);
    \u0275\u0275listener("click", function SmartLinkSetupComponent_ng_container_0_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.returnToProjects());
    });
    \u0275\u0275elementStart(19, "mat-icon", 12);
    \u0275\u0275text(20, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 13)(22, "h1", 14);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, SmartLinkSetupComponent_ng_container_0_Conditional_24_Template, 2, 1, "p", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(25, SmartLinkSetupComponent_ng_container_0_Conditional_25_Template, 5, 2, "button", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, SmartLinkSetupComponent_ng_container_0_Conditional_26_Template, 9, 6, "nav", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "main", 18)(28, "div", 19);
    \u0275\u0275template(29, SmartLinkSetupComponent_ng_container_0_Conditional_29_Template, 2, 1, "div", 20)(30, SmartLinkSetupComponent_ng_container_0_Conditional_30_Template, 2, 0, "div", 21)(31, SmartLinkSetupComponent_ng_container_0_Conditional_31_Template, 18, 10, "div", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.list.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.projectId !== "new" ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.setup.breadcrumbSetup"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r3("smartLinks.actions.backToList"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.projectId === "new" ? t_r3("smartLinks.setup.newTitle") : (ctx_r1.form == null ? null : ctx_r1.form.value == null ? null : ctx_r1.form.value["name"]) || t_r3("smartLinks.setup.editTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.projectId === "new" ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.projectId !== "new" ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form ? 26 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.saveError() ? 29 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 30 : ctx_r1.form ? 31 : -1);
  }
}
var BASIC_KEYS = [
  "name",
  "allowedCountries",
  "contactEmail",
  "defaultLanguage",
  "privacyUrl",
  "termsAndConditionsUrl",
  "dataProtection.name",
  "dataProtection.email",
  "dataProtection.address",
  "dataProtection.city",
  "dataProtection.country",
  "dataProtection.postalCode"
];
var IDENTIFIER_OPTIONS = ["email", "phone"];
var COMPLETION_OPTIONS = ["receipt", "redirect", "postMessage"];
var HTTPS_REDIRECT_URL_PATTERN = /^https:\/\/[^\s/$.?#].[^\s]*$/i;
var requiredHttpsUrlValidator = (control) => {
  const raw = `${control?.value ?? ""}`.trim();
  if (!raw)
    return { required: true };
  return STRICT_URL_PATTERN.test(raw) && HTTPS_REDIRECT_URL_PATTERN.test(raw) ? null : { httpsUrl: true };
};
var optionalHttpsUrlValidator = (control) => {
  const raw = `${control?.value ?? ""}`.trim();
  if (!raw)
    return null;
  return STRICT_URL_PATTERN.test(raw) && HTTPS_REDIRECT_URL_PATTERN.test(raw) ? null : { httpsUrl: true };
};
var SmartLinkSetupComponent = class _SmartLinkSetupComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._fb = inject(FormBuilder);
    this._service = inject(SmartLinksService);
    this._clipboard = inject(Clipboard);
    this._snack = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._cdr = inject(ChangeDetectorRef);
    this._countryService = inject(CountryService);
    this._authGate = inject(AuthRequiredGateService);
    this._unsub$ = new Subject();
    this._loadedId = null;
    this._slugManuallyEdited = false;
    this.devQuickFillEnabled = !environment.production;
    this.identifierOptions = IDENTIFIER_OPTIONS;
    this.completionOptions = COMPLETION_OPTIONS;
    this.stepTitles = signal([
      "smartLinks.setup.steps.s0",
      "smartLinks.setup.steps.s1",
      "smartLinks.setup.steps.s2",
      "smartLinks.setup.steps.s3"
    ]);
    this.project = this._service.createDefaultDraft();
    this.projectId = "new";
    this.stepIndex = 0;
    this.loading = signal(true);
    this.saving = signal(false);
    this.saveError = signal(null);
    this.kitTab = signal("prompt");
    this.copiedKit = signal(false);
    this.webhooksRefreshing = signal(false);
    this.webhookList = [];
    this.enginesLoaded = signal(false);
    this.engines = signal({
      smartEnroll: [],
      smartBusiness: [],
      humanAuthn: [],
      smartAccess: []
    });
    this.isFormValidForStep = (idx) => {
      if (!this.form)
        return false;
      if (idx === 0) {
        return BASIC_KEYS.every((key) => !this.form.get(key)?.invalid);
      }
      if (idx === 1) {
        const slugCtrl = this.form.get("projectFlow.slug");
        const ids = this.form.get("projectFlow.routing.allowedIdentifiers")?.value;
        const reverifyCtrl = this.form.get("projectFlow.routing.stepUpPolicy.reverifyFaceAfterDays");
        const stepUpValid = !this.stepUpEnabled || !reverifyCtrl?.invalid;
        return !slugCtrl?.invalid && Array.isArray(ids) && ids.length > 0 && stepUpValid;
      }
      if (idx === 2) {
        const limitsValid = !this.form.get("projectFlow.security.defaultTokenTtlMinutes")?.invalid && !this.form.get("projectFlow.security.defaultMaxUses")?.invalid;
        if (!limitsValid)
          return false;
        if (this.completionModeValue === "redirect") {
          const urlCtrl = this.form.get("projectFlow.completion.redirectUrl");
          return Boolean(`${urlCtrl?.value ?? ""}`.trim()) && !urlCtrl?.invalid;
        }
        return true;
      }
      if (idx === 3) {
        return !this.form.get("branding")?.invalid;
      }
      return false;
    };
  }
  get stepsLength() {
    return this.stepTitles().length;
  }
  get canNavigate() {
    return !this.loading() && !this.saving();
  }
  get hasFlowId() {
    const fid = `${this.form?.get("projectFlow._id")?.value ?? ""}`.trim();
    return Boolean(fid) || this.projectId !== "new";
  }
  get accessSlugPrefix() {
    const stripped = this._service.accessBaseUrl.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
    return `${stripped}/l/`;
  }
  get publicHandleUrl() {
    const slug = `${this.form?.get("projectFlow.slug")?.value ?? ""}`.trim();
    const fallbackId = this.projectId !== "new" ? this.projectId : "";
    return `${this._service.accessBaseUrl}/l/${slug || fallbackId || "your-slug"}`;
  }
  get isAutoResolveAll() {
    const lp = this.form?.get("projectFlow.routing.linkedProjects")?.value;
    return !lp?.smartAccessProject && !lp?.smartEnrollProject && !lp?.humanAuthnProject;
  }
  get hasNoEngineFlows() {
    const e = this.engines();
    return (e.smartAccess?.length || 0) === 0 && (e.smartEnroll?.length || 0) === 0;
  }
  get stepUpEnabled() {
    return Boolean(this.form?.get("projectFlow.routing.stepUpPolicy.enabled")?.value);
  }
  get allowedIdentifiersList() {
    const list = this.form?.get("projectFlow.routing.allowedIdentifiers")?.value;
    return Array.isArray(list) && list.length > 0 ? list : ["email", "phone"];
  }
  get completionModeValue() {
    return this.form?.get("projectFlow.completion.mode")?.value || "receipt";
  }
  get activeKitSnippet() {
    const snapshot = this.form ? this._buildPayload("active") : this.project;
    switch (this.kitTab()) {
      case "prompt":
        return this._service.buildAiPromptKit(snapshot);
      case "mcp":
        return this._service.buildMcpSnippet(snapshot);
      case "embed":
        return this._service.buildEmbedSnippet(snapshot);
      case "curl":
        return this._service.buildCurlSnippet(snapshot);
    }
  }
  ngOnInit() {
    if (this._hasAuthToken()) {
      this._loadReferenceData();
    }
    this._route.params.pipe(takeUntil(this._unsub$)).subscribe((params) => {
      const rawId = params["projectId"] || "new";
      const parsedStep = Math.max(0, Math.min(3, Number(params["step"] ?? "0") || 0));
      this.projectId = rawId;
      this.stepIndex = parsedStep;
      if (rawId !== this._loadedId) {
        this._loadedId = rawId;
        if (rawId !== "new") {
          this._loadExisting(rawId);
        } else {
          const draft = this._service.createDefaultDraft();
          draft.contactEmail = "";
          draft.privacyUrl = "";
          draft.termsAndConditionsUrl = "";
          draft.dataProtection = {
            name: "",
            email: "",
            address: "",
            address2: "",
            city: "",
            country: "",
            postalCode: ""
          };
          this.project = draft;
          this._initForm();
          this.loading.set(false);
        }
      }
      this._cdr.markForCheck();
    });
  }
  ngOnDestroy() {
    this._unsub$.next();
    this._unsub$.complete();
  }
  brandingValue() {
    return this.form?.get("branding")?.value || SMART_LINK_STYLE_DEFAULTS.a;
  }
  navigateToStep(idx) {
    if (!this.canNavigate)
      return;
    const clamped = Math.max(0, Math.min(3, idx));
    const commands = this.projectId && this.projectId !== "new" ? ["/smart-links/projects", this.projectId, "setup", clamped] : ["/smart-links/projects", "new", "setup", clamped];
    void this._router.navigate(commands);
  }
  previousStep() {
    if (this.stepIndex === 0) {
      this.returnToProjects();
      return;
    }
    this.navigateToStep(this.stepIndex - 1);
  }
  nextStep() {
    if (!this.form || this.saving())
      return;
    if (!this.isFormValidForStep(this.stepIndex)) {
      this._markCurrentStepTouched(this.stepIndex);
      this._snack.open(this._t("smartLinks.setup.completeRequired"), this._t("close"), { duration: 3e3 });
      this._cdr.markForCheck();
      return;
    }
    const isLast = this.stepIndex >= this.stepsLength - 1;
    if (isLast) {
      this.saveAndFinish();
      return;
    }
    if (this._hasAuthToken() && (this.projectId === "new" || this.form.dirty)) {
      this._persistAndNavigate(this.stepIndex + 1, false);
    } else {
      this.navigateToStep(this.stepIndex + 1);
    }
  }
  saveAndFinish() {
    if (!this.form || this.saving())
      return;
    if (!this._hasAuthToken()) {
      this._authGate.runWithAuthOrDialog({
        onAuthenticated: () => {
          this._loadReferenceData();
          this._persistAndNavigate(this.stepIndex, true);
        },
        panelClass: "auth-required-dialog"
      });
      return;
    }
    this._persistAndNavigate(this.stepIndex, true);
  }
  returnToProjects() {
    void this._router.navigate(["/smart-links/projects"]);
  }
  openLiveSmartLink() {
    if (this.projectId === "new" || typeof window === "undefined")
      return;
    window.open(this.publicHandleUrl, "_blank", "noopener,noreferrer");
  }
  isIdentifierEnabled(id) {
    return this.allowedIdentifiersList.includes(id);
  }
  toggleIdentifier(id, enabled) {
    const ctrl = this.form.get("projectFlow.routing.allowedIdentifiers");
    if (!ctrl)
      return;
    const current = [...Array.isArray(ctrl.value) ? ctrl.value : []];
    const idx = current.indexOf(id);
    if (enabled && idx === -1) {
      current.push(id);
    } else if (!enabled && idx >= 0) {
      if (current.length <= 1)
        return;
      current.splice(idx, 1);
    }
    ctrl.setValue(current);
    ctrl.markAsDirty();
    this._cdr.markForCheck();
  }
  identifierIcon(id) {
    return id === "phone" ? "smartphone" : "mail_outline";
  }
  suggestSlugFromName() {
    const name = `${this.form?.get("name")?.value ?? ""}`.trim();
    const slug = this._slugify(name) || `hub-${randomTokenHex(3)}`;
    this._slugManuallyEdited = false;
    this.form.get("projectFlow.slug")?.setValue(slug);
    this.form.get("projectFlow.slug")?.markAsDirty();
    this._cdr.markForCheck();
  }
  onSlugEdited() {
    this._slugManuallyEdited = true;
  }
  selectCompletionMode(mode) {
    const group = this.form.get("projectFlow.completion");
    if (!group)
      return;
    group.get("mode")?.setValue(mode);
    group.get("mode")?.markAsDirty();
    const redirectCtrl = group.get("redirectUrl");
    if (redirectCtrl) {
      redirectCtrl.setValidators(mode === "redirect" ? [requiredHttpsUrlValidator] : [optionalHttpsUrlValidator]);
      redirectCtrl.updateValueAndValidity({ emitEvent: false });
    }
    this._cdr.markForCheck();
  }
  reloadWebhooks() {
    this.webhooksRefreshing.set(true);
    this._service.listWebhooks().subscribe({
      next: (rows) => {
        this.webhookList = rows;
        this.webhooksRefreshing.set(false);
        this._cdr.markForCheck();
      },
      error: () => {
        this.webhooksRefreshing.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  copyKitSnippet() {
    this._clipboard.copy(this.activeKitSnippet);
    this.copiedKit.set(true);
    setTimeout(() => {
      this.copiedKit.set(false);
      this._cdr.markForCheck();
    }, 2e3);
  }
  fillDevSampleWizard() {
    if (!this.devQuickFillEnabled || this.projectId !== "new" || !this.form)
      return;
    if (this.loading() || this.saving())
      return;
    const pool = this._countryService.ipCountries.map((c) => c.country).filter((c) => c !== "All");
    const token = randomTokenHex(4);
    const slugSuffix = slugFromToken(token).slice(0, 8);
    const sampleName = `${randomChoice(PROJECT_NAME_PREFIXES)} SmartLink ${slugSuffix}`;
    const sampleSlug = this._slugify(sampleName);
    const btn = SMART_LINK_STYLE_DEFAULTS.a.buttonColor;
    const btnText = luminanceOkForWhiteText(btn) ? "#ffffff" : "#163300";
    this._slugManuallyEdited = true;
    this.form.patchValue({
      name: sampleName,
      allowedCountries: ["All"],
      contactEmail: `compliance.${slugSuffix}@example.com`,
      defaultLanguage: "en",
      privacyUrl: `https://example.com/privacy-${slugSuffix}`,
      termsAndConditionsUrl: `https://example.com/terms-${slugSuffix}`,
      dataProtection: {
        name: randomPersonName(),
        email: `dpo.${slugSuffix}@example.com`,
        address: randomAddressLine(),
        address2: `Suite ${100 + Number(randomDigits(2))}`,
        city: randomChoiceCity(),
        country: pool.length ? randomChoice(pool) : "United States",
        postalCode: randomPostalCode()
      },
      branding: __spreadProps(__spreadValues({}, SMART_LINK_STYLE_DEFAULTS.a), {
        buttonColor: btn,
        buttonTextColor: btnText
      }),
      projectFlow: {
        slug: sampleSlug
      }
    });
    this._markControlTreeState(this.form, "dirty");
    this._markControlTreeState(this.form, "touched");
    this.form.updateValueAndValidity({ emitEvent: false });
    this._snack.open(this._t("smartLinks.setup.devQuickFillApplied"), this._t("close"), { duration: 3e3 });
    this._cdr.markForCheck();
  }
  _hasAuthToken() {
    return typeof localStorage !== "undefined" && Boolean(localStorage.getItem("accessToken"));
  }
  _loadReferenceData() {
    this.enginesLoaded.set(false);
    this._service.listCandidateEngineProjects().subscribe({
      next: (grouped) => {
        this.engines.set(grouped);
        this.enginesLoaded.set(true);
        this._cdr.markForCheck();
      },
      error: () => {
        this.enginesLoaded.set(true);
        this._cdr.markForCheck();
      }
    });
    this.reloadWebhooks();
  }
  _loadExisting(id) {
    this.loading.set(true);
    this._service.getSmartLinkProject(id).subscribe({
      next: (proj) => {
        this.project = proj ?? this._service.createDefaultDraft();
        this._initForm();
        this.loading.set(false);
        this._cdr.markForCheck();
      },
      error: () => {
        this._snack.open(this._t("smartLinks.setup.saveError"), this._t("close"), { duration: 3e3 });
        this.project = this._service.createDefaultDraft();
        this._initForm();
        this.loading.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  _initForm() {
    const base = this._service.createDefaultDraft();
    const p = this.project || base;
    const baseFlow = base.projectFlows[0];
    const existingFlow = this._service.extractSmartLinkFlow(p) || baseFlow;
    const routing = existingFlow.routing || baseFlow.routing;
    const linked = routing.linkedProjects || baseFlow.routing.linkedProjects;
    const stepUp = routing.stepUpPolicy || baseFlow.routing.stepUpPolicy;
    const completion = existingFlow.completion || baseFlow.completion;
    const security = existingFlow.security || baseFlow.security;
    const integrations = existingFlow.integrations || baseFlow.integrations || {};
    const onboardingSettings = existingFlow.onboardingSettings || baseFlow.onboardingSettings;
    const styleId = onboardingSettings.verifyStyle || "a";
    const stylePreset = SMART_LINK_STYLE_DEFAULTS[styleId] || SMART_LINK_STYLE_DEFAULTS.a;
    const branding = __spreadValues(__spreadValues({}, stylePreset), p.branding || {});
    const dp = p.dataProtection || base.dataProtection;
    const identifiers = Array.isArray(routing.allowedIdentifiers) && routing.allowedIdentifiers.length ? routing.allowedIdentifiers : ["email", "phone"];
    this._slugManuallyEdited = Boolean(existingFlow.slug);
    this.form = this._fb.group({
      name: [p.name || "", [Validators.required, Validators.maxLength(60)]],
      allowedCountries: [p.allowedCountries?.length ? p.allowedCountries : ["All"], Validators.required],
      contactEmail: [
        p.contactEmail || "",
        [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]
      ],
      defaultLanguage: [p.defaultLanguage || "en", Validators.required],
      privacyUrl: [p.privacyUrl || "", [Validators.required, Validators.pattern(STRICT_URL_PATTERN)]],
      termsAndConditionsUrl: [
        p.termsAndConditionsUrl || "",
        [Validators.required, Validators.pattern(STRICT_URL_PATTERN)]
      ],
      target: [p.target || "personal"],
      version: [p.version ?? 3],
      branding: this._fb.group({
        logo: [branding.logo || ""],
        image: [branding.image || ""],
        titleColor: [branding.titleColor || stylePreset.titleColor, Validators.required],
        textColor: [branding.textColor || stylePreset.textColor, Validators.required],
        buttonColor: [branding.buttonColor || stylePreset.buttonColor, Validators.required],
        buttonTextColor: [branding.buttonTextColor || stylePreset.buttonTextColor, Validators.required],
        backgroundColor: [branding.backgroundColor || stylePreset.backgroundColor, Validators.required],
        imageBackgroundColor: [
          branding.imageBackgroundColor || stylePreset.imageBackgroundColor || "#ffffff",
          Validators.required
        ]
      }),
      dataProtection: this._fb.group({
        name: [dp.name || "", [Validators.required, Validators.pattern(PERSON_NAME_PATTERN)]],
        email: [
          dp.email || "",
          [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]
        ],
        address: [dp.address || "", [Validators.required, Validators.pattern(ADDRESS_PATTERN)]],
        address2: [dp.address2 || ""],
        city: [dp.city || "", [Validators.required, Validators.pattern(CITY_NAME_PATTERN)]],
        country: [dp.country || "", Validators.required],
        postalCode: [
          dp.postalCode || "",
          [Validators.required, Validators.pattern(/^[A-Za-z0-9\s\-]{3,12}$/)]
        ]
      }),
      projectFlow: this._fb.group({
        _id: [existingFlow._id || ""],
        type: ["smartlink"],
        target: ["personal"],
        status: [existingFlow.status || "active"],
        version: [existingFlow.version ?? 3],
        slug: [existingFlow.slug || "", [Validators.pattern(/^[a-z0-9-]{0,64}$/)]],
        routing: this._fb.group({
          allowedIdentifiers: [identifiers],
          supportedModes: [routing.supportedModes?.length ? routing.supportedModes : ["personal", "access"]],
          defaultMode: ["personal"],
          autoDetectExisting: [true],
          allowPasskeys: [routing.allowPasskeys ?? true],
          linkedProjects: this._fb.group({
            smartEnrollProject: [linked.smartEnrollProject ?? linked.humanAuthnProject ?? null],
            smartBusinessProject: [linked.smartBusinessProject ?? null],
            humanAuthnProject: [linked.humanAuthnProject ?? null],
            smartAccessProject: [linked.smartAccessProject ?? null]
          }),
          stepUpPolicy: this._fb.group({
            enabled: [Boolean(stepUp.enabled)],
            requireFreshDocOnExpiry: [stepUp.requireFreshDocOnExpiry ?? true],
            reverifyFaceAfterDays: [
              stepUp.reverifyFaceAfterDays ?? 90,
              [Validators.min(1), Validators.max(3650)]
            ],
            kybRecertifyAfterDays: [stepUp.kybRecertifyAfterDays ?? 365]
          })
        }),
        completion: this._fb.group({
          mode: [completion.mode || "receipt"],
          redirectUrl: [
            completion.redirectUrl || "",
            completion.mode === "redirect" ? [requiredHttpsUrlValidator] : [optionalHttpsUrlValidator]
          ],
          allowedPostMessageOriginsText: [(completion.allowedPostMessageOrigins || []).join(", ")],
          receiptMessage: [completion.receiptMessage || baseFlow.completion.receiptMessage],
          allowPdfDownload: [completion.allowPdfDownload ?? true]
        }),
        security: this._fb.group({
          requireSignedSession: [Boolean(security.requireSignedSession)],
          defaultTokenTtlMinutes: [
            security.defaultTokenTtlMinutes ?? 60,
            [Validators.min(5), Validators.max(10080)]
          ],
          defaultMaxUses: [security.defaultMaxUses ?? 1, [Validators.min(0), Validators.max(1e3)]]
        }),
        integrations: this._fb.group({
          redirectUrl: [integrations.redirectUrl || completion.redirectUrl || ""],
          webhook: [integrations.webhook ?? null]
        }),
        onboardingSettings: this._fb.group({
          enrollmentClient: [onboardingSettings.enrollmentClient || "v2"],
          verifyStyle: [onboardingSettings.verifyStyle || "a"],
          flowOrder: [onboardingSettings.flowOrder === "consent_first" ? "consent_first" : ""]
        })
      })
    });
    this.form.get("name")?.valueChanges.pipe(takeUntil(this._unsub$)).subscribe((val) => {
      if (!this._slugManuallyEdited && this.projectId === "new") {
        this.form.get("projectFlow.slug")?.setValue(this._slugify(`${val ?? ""}`), { emitEvent: false });
      }
      this._cdr.markForCheck();
    });
    this.form.valueChanges.pipe(takeUntil(this._unsub$)).subscribe(() => this._cdr.markForCheck());
  }
  _buildPayload(forceStatus) {
    const raw = this.form.getRawValue();
    const pf = raw["projectFlow"] || {};
    const completion = pf["completion"] || {};
    const originsText = `${completion["allowedPostMessageOriginsText"] ?? ""}`;
    const origins = originsText.split(/[\n,]/).map((s) => s.trim()).filter(Boolean);
    const redirectUrl = `${completion["redirectUrl"] ?? ""}`.trim();
    const rawFlowOrder = `${pf["onboardingSettings"]?.["flowOrder"] ?? ""}`.trim();
    const rawRouting = pf["routing"] || {};
    const rawLinked = rawRouting["linkedProjects"] || {};
    const selectedEnrollId = rawLinked["smartEnrollProject"] || null;
    const selectedOption = selectedEnrollId ? this.engines().smartEnroll.find((item) => item._id === selectedEnrollId) : void 0;
    const isLegacyHumanAuthn = selectedOption?.flowType === "humanAuthn" || !selectedOption && selectedEnrollId && selectedEnrollId === rawLinked["humanAuthnProject"];
    const normalizedLinkedProjects = __spreadProps(__spreadValues({}, rawLinked), {
      smartEnrollProject: isLegacyHumanAuthn ? null : selectedEnrollId,
      humanAuthnProject: isLegacyHumanAuthn ? selectedEnrollId : null
    });
    const rawStepUp = rawRouting["stepUpPolicy"] || {};
    const rawReverify = rawStepUp["reverifyFaceAfterDays"];
    const parsedReverify = rawReverify === null || rawReverify === void 0 || rawReverify === "" ? null : Number(rawReverify);
    return __spreadProps(__spreadValues({}, this.project?._id ? { _id: this.project._id } : {}), {
      name: `${raw["name"] ?? ""}`.trim(),
      target: "personal",
      status: forceStatus || this.project?.status || "active",
      version: 3,
      contactEmail: `${raw["contactEmail"] ?? ""}`.trim(),
      defaultLanguage: raw["defaultLanguage"] || "en",
      privacyUrl: `${raw["privacyUrl"] ?? ""}`.trim(),
      termsAndConditionsUrl: `${raw["termsAndConditionsUrl"] ?? ""}`.trim(),
      allowedCountries: raw["allowedCountries"]?.length ? raw["allowedCountries"] : ["All"],
      dataProtection: raw["dataProtection"],
      branding: raw["branding"],
      projectFlows: [
        __spreadProps(__spreadValues({}, pf["_id"] ? { _id: pf["_id"] } : {}), {
          type: "smartlink",
          target: "personal",
          status: forceStatus || pf["status"] || "active",
          version: 3,
          slug: `${pf["slug"] ?? ""}`.trim(),
          routing: __spreadProps(__spreadValues({}, rawRouting), {
            linkedProjects: normalizedLinkedProjects,
            stepUpPolicy: {
              enabled: Boolean(rawStepUp["enabled"]),
              requireFreshDocOnExpiry: Boolean(rawStepUp["requireFreshDocOnExpiry"]),
              reverifyFaceAfterDays: parsedReverify !== null && Number.isFinite(parsedReverify) ? parsedReverify : null,
              kybRecertifyAfterDays: Number(rawStepUp["kybRecertifyAfterDays"]) || 365
            }
          }),
          completion: {
            mode: completion["mode"] || "receipt",
            redirectUrl,
            allowedPostMessageOrigins: origins,
            receiptMessage: `${completion["receiptMessage"] ?? ""}`.trim(),
            allowPdfDownload: Boolean(completion["allowPdfDownload"])
          },
          security: {
            allowedCountries: raw["allowedCountries"]?.length ? raw["allowedCountries"] : ["All"],
            requireSignedSession: Boolean(pf["security"]?.["requireSignedSession"]),
            defaultTokenTtlMinutes: Number(pf["security"]?.["defaultTokenTtlMinutes"]) || 60,
            defaultMaxUses: Number(pf["security"]?.["defaultMaxUses"] ?? 1)
          },
          integrations: {
            redirectUrl: completion["mode"] === "redirect" ? redirectUrl : "",
            webhook: pf["integrations"]?.["webhook"] || null
          },
          onboardingSettings: {
            enrollmentClient: pf["onboardingSettings"]?.["enrollmentClient"] || "v2",
            verifyStyle: pf["onboardingSettings"]?.["verifyStyle"] || "a",
            flowOrder: rawFlowOrder === "consent_first" ? "consent_first" : "contact_first"
          }
        })
      ]
    });
  }
  _persistAndNavigate(targetStep, finishToDetail) {
    this.saving.set(true);
    this.saveError.set(null);
    const payload = this._buildPayload(finishToDetail ? "active" : void 0);
    const existingId = this.projectId !== "new" ? this.projectId : "";
    const req$ = existingId ? this._service.updateSmartLinkProject(existingId, payload) : this._service.createSmartLinkProject(payload);
    req$.subscribe({
      next: (saved) => {
        this.saving.set(false);
        if (saved) {
          const flow = this._service.extractSmartLinkFlow(saved);
          const flowId = this._service.extractSmartLinkFlowId(saved);
          if (flowId) {
            this.form.get("projectFlow._id")?.setValue(flowId, { emitEvent: false });
          }
          const fallbackFlow = payload.projectFlows?.[0] || this._service.createDefaultDraft().projectFlows[0];
          this.project = flow ? saved : __spreadProps(__spreadValues({}, saved), {
            projectFlows: [
              __spreadValues(__spreadValues({}, fallbackFlow), flowId ? { _id: flowId } : {})
            ]
          });
          if (saved._id) {
            this.projectId = saved._id;
            this._loadedId = saved._id;
          }
        }
        this.form.markAsPristine();
        const id = saved?._id || existingId;
        if (finishToDetail) {
          this._snack.open(this._t("smartLinks.setup.savedToast"), this._t("close"), { duration: 2500 });
          if (id) {
            void this._router.navigate(["/smart-links/projects", id]);
          }
        } else if (id) {
          void this._router.navigate(["/smart-links/projects", id, "setup", targetStep]);
        }
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.saving.set(false);
        const rawMsg = `${err?.error?.message || ""}`;
        const isDuplicate = err?.status === 409 || /E11000|duplicate/i.test(rawMsg);
        const msg = isDuplicate ? this._t("smartLinks.setup.duplicateNameError") : rawMsg || this._t("smartLinks.setup.saveError");
        this.saveError.set(msg);
        this._snack.open(msg, this._t("close"), { duration: 4e3 });
        this._cdr.markForCheck();
      }
    });
  }
  _markCurrentStepTouched(step) {
    if (step === 0) {
      BASIC_KEYS.forEach((key) => {
        const ctrl = this.form.get(key);
        if (ctrl)
          this._markControlTreeState(ctrl, "touched");
      });
      return;
    }
    this._markControlTreeState(this.form.get("projectFlow") || this.form, "touched");
  }
  _markControlTreeState(control, state) {
    if (state === "dirty") {
      control.markAsDirty({ onlySelf: true });
    } else {
      control.markAsTouched({ onlySelf: true });
    }
    if (control instanceof FormGroup) {
      Object.values(control.controls).forEach((child) => this._markControlTreeState(child, state));
    } else if (control instanceof FormArray) {
      control.controls.forEach((child) => this._markControlTreeState(child, state));
    }
  }
  _slugify(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
  }
  _t(key) {
    return this._transloco.translate(key) || key;
  }
  static {
    this.\u0275fac = function SmartLinkSetupComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartLinkSetupComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartLinkSetupComponent, selectors: [["smart-link-setup"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "flex", "w-full", "max-w-6xl", "flex-col", "gap-5", "px-5", "py-5", "md:px-8", "md:py-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-hidden", "true", 1, "!mx-1.5", "!h-4", "!w-4", "!text-[16px]", "text-zinc-400"], ["routerLink", "/smart-links/projects", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-current", "page", 1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["type", "button", 1, "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "shadow-xs", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click"], [1, "!h-[18px]", "!w-[18px]", "!text-[18px]"], [1, "min-w-0"], [1, "m-0", "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], [1, "mt-0.5", "mb-0", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[38px]", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "disabled"], ["aria-label", "Progress", 1, "flex", "w-full", "flex-col", "items-stretch", "gap-3", "sm:flex-row", "sm:items-center", "sm:justify-between"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-7", "md:px-8", "md:py-9"], [1, "mx-auto", "w-full", "max-w-7xl", "2xl:max-w-[1600px]"], [1, "mb-6", "rounded-2xl", "border", "border-rose-200/90", "bg-rose-50/90", "px-4", "py-3", "text-sm", "text-rose-800", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "flex", "justify-center", "py-16"], [1, "grid", "grid-cols-1", "gap-6", "xl:grid-cols-[minmax(0,1fr)_minmax(0,420px)]", "2xl:grid-cols-[minmax(0,1fr)_minmax(0,760px)]"], [1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white", 3, "routerLink"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[38px]", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "flex", "min-w-0", "w-full", "flex-wrap", "items-center", "gap-1.5", "sm:w-auto", "sm:flex-1", "sm:flex-nowrap", "sm:overflow-x-auto"], ["type", "button", 1, "flex", "shrink-0", "items-center", "gap-1.5", "whitespace-nowrap", "rounded-xl", "px-3", "py-1.5", "text-xs", "font-semibold", "tracking-tight", "transition-colors", 3, "disabled", "ngClass"], [1, "flex", "shrink-0", "items-center", "justify-between", "gap-3", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-3", "py-1.5", "text-xs", "font-medium", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "sm:justify-start"], [1, "relative", "h-1.5", "flex-1", "overflow-hidden", "rounded-full", "bg-zinc-200", "dark:bg-zinc-800", "sm:w-32", "sm:flex-none"], [1, "absolute", "left-0", "top-0", "h-full", "bg-zinc-900", "transition-all", "duration-300", "dark:bg-zinc-100"], [1, "shrink-0", "whitespace-nowrap", "tabular-nums"], ["type", "button", 1, "flex", "shrink-0", "items-center", "gap-1.5", "whitespace-nowrap", "rounded-xl", "px-3", "py-1.5", "text-xs", "font-semibold", "tracking-tight", "transition-colors", 3, "click", "disabled", "ngClass"], [1, "grid", "h-5", "w-5", "place-items-center", "rounded-full", "text-[10px]", "font-bold", "tabular-nums", 3, "ngClass"], [1, "!h-3", "!w-3", "!text-base"], ["diameter", "40", "mode", "indeterminate"], [1, "flex", "flex-col", "gap-6", 3, "formGroup"], ["formGroupName", "projectFlow", 1, "integrations-journey"], [3, "form", "loading", "saving", "showFlowOrder"], [1, "flex", "items-center", "justify-between", "gap-3", "pt-2"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[40px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "py-2", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click", "disabled"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[40px]", "min-w-32", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-900", "px-5", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], ["diameter", "16", 1, "inline-block"], [1, "xl:sticky", "xl:top-6", "xl:self-start", "xl:max-h-[calc(100dvh-3rem)]"], [3, "form", "project", "branding"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-4", "py-3", "text-sm", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], [3, "form", "loading", "saving"], [1, "text-indigo-950", "dark:text-indigo-100"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[34px]", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-indigo-200", "bg-white", "px-3.5", "text-xs", "font-semibold", "text-indigo-800", "transition-colors", "hover:bg-indigo-50", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-indigo-800/70", "dark:bg-zinc-900", "dark:text-indigo-200", "dark:hover:bg-indigo-950/60", 3, "click", "disabled"], [1, "integrations-intro"], [1, "integrations-intro__icon"], [1, "flex-1", "min-w-0"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "integrations-timeline"], [1, "integrations-stage"], [1, "integrations-stage__marker"], [1, "integrations-panel"], [1, "integrations-panel__header"], [1, "integrations-panel__eyebrow"], [1, "integrations-panel__status"], [1, "panel-body"], [1, "slug-row"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "min-w-0", "sm:flex-1"], ["matTextPrefix", "", 1, "text-zinc-500", "dark:text-zinc-400"], ["matInput", "", "formControlName", "slug", "placeholder", "verify-me", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "input"], ["type", "button", 1, "action-btn", 3, "click"], [1, "channels-grid"], [1, "channel-card", 3, "channel-card--active"], ["formGroupName", "routing", 1, "integrations-stage"], ["formGroupName", "linkedProjects", 1, "integrations-panel"], [1, "engines-grid"], [1, "engine-select-card"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full"], ["formControlName", "smartAccessProject"], [3, "value"], ["routerLink", "/smart-access/projects", 1, "engine-helper-link"], ["formControlName", "smartEnrollProject"], ["routerLink", "/smart-enroll/projects", 1, "engine-helper-link"], [1, "url-preview-card"], [1, "space-y-1"], [1, "block", "font-sans", "text-xs"], [1, "block"], ["formGroupName", "stepUpPolicy", 1, "integrations-panel"], [1, "channel-card"], [1, "channel-card__top"], [1, "channel-card__meta"], [1, "channel-card__icon"], ["color", "primary", "formControlName", "enabled"], [1, "disabled-stage"], ["color", "primary", 3, "change", "checked", "disabled"], ["role", "alert", 1, "auto-resolve-warning"], [1, "auto-resolve-banner"], [1, "min-w-0", "flex-1", "space-y-2"], [1, "block", "font-sans", "text-xs", "font-semibold"], [1, "flex", "flex-wrap", "gap-3", "pt-0.5"], ["routerLink", "/smart-access/projects", 1, "auto-resolve-warning__link"], ["routerLink", "/smart-enroll/projects", 1, "auto-resolve-warning__link"], [1, "min-w-0", "flex-1", "space-y-1"], ["color", "primary", "formControlName", "requireFreshDocOnExpiry"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "sm:max-w-xs"], ["matInput", "", "type", "number", "min", "1", "max", "3650", "formControlName", "reverifyFaceAfterDays"], [1, "shrink-0"], ["formGroupName", "completion", 1, "integrations-stage"], ["role", "radiogroup", 1, "requirement-options", "requirement-options--three"], ["type", "button", "role", "radio", 1, "requirement-card", 3, "requirement-card--checked"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["formGroupName", "integrations", 1, "webhook-row"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "webhook-field"], ["formControlName", "webhook"], [1, "webhook-actions"], ["type", "button", 1, "action-btn", 3, "click", "disabled"], ["routerLink", "/developer/webhooks", 1, "action-btn"], [1, "empty-webhook-banner"], ["formGroupName", "security", 1, "space-y-3", "pt-2"], ["color", "primary", "formControlName", "requireSignedSession"], [1, "field-grid-2"], ["matInput", "", "type", "number", "min", "5", "max", "10080", "formControlName", "defaultTokenTtlMinutes"], ["matInput", "", "type", "number", "min", "0", "max", "1000", "formControlName", "defaultMaxUses"], [1, "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "gateway-tile", 3, "click"], ["type", "button", 1, "action-btn", "action-btn--primary", 3, "click"], [1, "code-card", "code-card--dark"], ["type", "button", "role", "radio", 1, "requirement-card", 3, "click"], [1, "requirement-option"], ["matInput", "", "type", "url", "formControlName", "redirectUrl", "placeholder", "https://app.company.com/verified", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false"], ["matInput", "", "formControlName", "allowedPostMessageOriginsText", "placeholder", "https://app.company.com, https://portal.company.com", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false"], ["matInput", "", "rows", "2", "formControlName", "receiptMessage"], ["color", "primary", "formControlName", "allowPdfDownload"], [1, "empty-webhook-banner__text"], ["routerLink", "/developer/webhooks", 1, "empty-webhook-banner__cta"]], template: function SmartLinkSetupComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartLinkSetupComponent_ng_container_0_Template, 32, 10, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      ReactiveFormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      MinValidator,
      MaxValidator,
      FormGroupDirective,
      FormControlName,
      FormGroupName,
      ClipboardModule,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatHint,
      MatError,
      MatPrefix,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatInput,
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
      SetupBasicSetupComponent,
      SetupUserInterfaceComponent,
      SmartLinkLivePreviewComponent
    ], styles: ['\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback), .dark   [_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n.dark[_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #fb7185;\n}\n[_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .card-create-cta[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .record-stepper-btn[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n    min-height: 44px;\n  }\n  button[mat-icon-button][_ngcontent-%COMP%] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.icon-size-4[_ngcontent-%COMP%] {\n  font-size: 1rem !important;\n  width: 1rem !important;\n  height: 1rem !important;\n}\n.integrations-journey[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.integrations-intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  border-radius: 1rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.integrations-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #18181b;\n  font-size: 1.075rem;\n  font-weight: 600;\n  letter-spacing: -0.015em;\n  line-height: 1.35;\n}\n.integrations-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #71717a;\n  font-size: 0.85rem;\n  line-height: 1.45;\n}\n.integrations-intro__icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.8rem;\n  background: #18181b;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.integrations-intro__icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #ffffff !important;\n}\n.integrations-timeline[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.integrations-stage[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.integrations-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e4e4e7;\n}\n.integrations-stage__marker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d4d4d8;\n  background: #18181b;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  z-index: 1;\n}\n.integrations-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  border-radius: 1rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  overflow: hidden;\n}\n.integrations-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.integrations-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #18181b;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.integrations-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #71717a;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.integrations-panel__eyebrow[_ngcontent-%COMP%] {\n  display: inline-block;\n  color: #71717a;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.integrations-panel__status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.3rem 0.75rem;\n  border: 1px solid #e4e4e7;\n  border-radius: 999px;\n  background: #fafafa;\n  color: #27272a;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.slug-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n}\n.channels-grid[_ngcontent-%COMP%], \n.engines-grid[_ngcontent-%COMP%], \n.field-grid-2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.85rem;\n}\n.engine-select-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.engine-helper-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: #2563eb;\n  text-decoration: none;\n}\n.engine-helper-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.engine-helper-link[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.channel-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding: 0.95rem 1.1rem;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.9rem;\n  background: #fafafa;\n  transition: border-color 140ms ease, background-color 140ms ease;\n}\n.channel-card--active[_ngcontent-%COMP%] {\n  border-color: #d4d4d8;\n  background: #ffffff;\n}\n.channel-card__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.channel-card__meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.channel-card__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #18181b;\n  font-size: 0.88rem;\n  font-weight: 600;\n  line-height: 1.3;\n}\n.channel-card__meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.15rem;\n  color: #71717a;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.channel-card__icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.15rem;\n  height: 2.15rem;\n  border-radius: 0.7rem;\n  background: #18181b;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.channel-card__icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.1rem;\n  height: 1.1rem;\n  font-size: 1.1rem;\n  color: #ffffff !important;\n}\n.requirement-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 0;\n}\n.requirement-options--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.requirement-card[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  padding: 0.95rem 1rem;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.9rem;\n  background: #fafafa;\n  cursor: pointer;\n  text-align: left;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-card[_ngcontent-%COMP%]:hover {\n  border-color: #a1a1aa;\n  background: #f4f4f5;\n}\n.requirement-card[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n}\n.requirement-card--checked[_ngcontent-%COMP%] {\n  border-color: #18181b;\n  background: #f4f4f5;\n  box-shadow: inset 0 0 0 1px #18181b;\n}\n.requirement-option[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  min-height: 3.1rem;\n}\n.requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #18181b;\n  font-size: 0.85rem;\n  font-weight: 600;\n  line-height: 1.3;\n}\n.requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #71717a;\n  font-size: 0.75rem;\n  line-height: 1.35;\n}\n.gateway-tile[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 0.75rem;\n  border: 1px solid #e4e4e7;\n  background: #fafafa;\n  padding: 0.45rem 0.85rem;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #52525b;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.gateway-tile[_ngcontent-%COMP%]:hover {\n  border-color: #a1a1aa;\n  background: #f4f4f5;\n  color: #18181b;\n}\n.gateway-tile-active[_ngcontent-%COMP%] {\n  border-color: #18181b;\n  background: #18181b;\n  color: #ffffff;\n}\n.gateway-tile-active[_ngcontent-%COMP%]:hover {\n  background: #27272a;\n  border-color: #27272a;\n  color: #ffffff;\n}\n.disabled-stage[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  padding: 0.95rem 1rem;\n  border: 1px dashed #d4d4d8;\n  border-radius: 0.9rem;\n  background: #fafafa;\n  color: #71717a;\n  font-size: 0.84rem;\n}\n.url-preview-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.65rem;\n  padding: 0.85rem 1rem;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.9rem;\n  background: #fafafa;\n  color: #52525b;\n  font-size: 0.78rem;\n  line-height: 1.45;\n  word-break: break-all;\n}\n.url-preview-card[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.1rem;\n  height: 1.1rem;\n  font-size: 1.1rem;\n  color: #71717a;\n  flex-shrink: 0;\n  margin-top: 0.1rem;\n}\n.url-preview-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  color: #18181b;\n}\n.auto-resolve-banner[_ngcontent-%COMP%], \n.auto-resolve-warning[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.7rem;\n  padding: 0.9rem 1rem;\n  border-radius: 0.9rem;\n  font-size: 0.8rem;\n  line-height: 1.45;\n}\n.auto-resolve-banner[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%], \n.auto-resolve-warning[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n  flex-shrink: 0;\n  margin-top: 0.1rem;\n}\n.auto-resolve-banner[_ngcontent-%COMP%] {\n  border: 1px solid rgba(191, 219, 254, 0.9);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(239, 246, 255, 0.85) 0%,\n      #ffffff 100%);\n  color: #1e3a8a;\n}\n.auto-resolve-banner[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #2563eb;\n}\n.auto-resolve-warning[_ngcontent-%COMP%] {\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(238, 242, 255, 0.9) 0%,\n      rgba(239, 246, 255, 0.75) 55%,\n      #ffffff 100%);\n  color: #312e81;\n}\n.auto-resolve-warning[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #4f46e5;\n}\n.auto-resolve-warning__link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  font-size: 0.76rem;\n  font-weight: 600;\n  color: #3730a3;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n.auto-resolve-warning__link[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.webhook-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n}\n.webhook-field[_ngcontent-%COMP%] {\n  min-width: 16rem;\n  flex: 1;\n}\n.webhook-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.6rem;\n}\n.action-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  height: 2.85rem;\n  padding: 0 1rem;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.75rem;\n  background: #ffffff;\n  color: #18181b;\n  font-size: 0.8rem;\n  font-weight: 600;\n  text-decoration: none;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.action-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #fafafa;\n  border-color: #d4d4d8;\n}\n.action-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.action-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n}\n.action-btn--primary[_ngcontent-%COMP%] {\n  border-color: #18181b;\n  background: #18181b;\n  color: #ffffff;\n}\n.action-btn--primary[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #ffffff !important;\n}\n.action-btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #27272a;\n  border-color: #27272a;\n}\n.empty-webhook-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.85rem 1rem;\n  border: 1px dashed #d4d4d8;\n  border-radius: 0.9rem;\n  background: #fafafa;\n  color: #71717a;\n  font-size: 0.82rem;\n}\n.empty-webhook-banner__text[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n}\n.empty-webhook-banner__text[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.1rem;\n  height: 1.1rem;\n  font-size: 1.1rem;\n  color: #71717a;\n  flex-shrink: 0;\n}\n.empty-webhook-banner__cta[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.38rem 0.75rem;\n  border: 1px solid #d4d4d8;\n  border-radius: 0.75rem;\n  background: #ffffff;\n  color: #18181b;\n  font-size: 0.76rem;\n  font-weight: 600;\n  text-decoration: none;\n  white-space: nowrap;\n}\n.empty-webhook-banner__cta[_ngcontent-%COMP%]:hover {\n  background: #f4f4f5;\n  border-color: #a1a1aa;\n}\n.code-card--dark[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 1rem 1.15rem;\n  border: 1px solid #27272a;\n  border-radius: 0.9rem;\n  background: #09090b;\n  color: #e4e4e7;\n  color-scheme: dark;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.78rem;\n  line-height: 1.55;\n  overflow-x: auto;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .integrations-intro[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .integrations-intro[_ngcontent-%COMP%] {\n  border-color: #27272a;\n  background: rgba(24, 24, 27, 0.9);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .integrations-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .integrations-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .integrations-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .integrations-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .integrations-intro__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .integrations-intro__icon[_ngcontent-%COMP%] {\n  border: 1px solid #3f3f46;\n  background: #f4f4f5;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .integrations-intro__icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .integrations-intro__icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #18181b !important;\n}\n.dark[_nghost-%COMP%]   .integrations-stage[_ngcontent-%COMP%]:not(:last-child)::before, .dark   [_nghost-%COMP%]   .integrations-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  background: #27272a;\n}\n.dark[_nghost-%COMP%]   .integrations-stage__marker[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .integrations-stage__marker[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: #f4f4f5;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .integrations-panel[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .integrations-panel[_ngcontent-%COMP%] {\n  border-color: #27272a;\n  background: rgba(24, 24, 27, 0.9);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .integrations-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .integrations-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .integrations-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .integrations-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .integrations-panel__eyebrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .integrations-panel__eyebrow[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .integrations-panel__status[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .integrations-panel__status[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: #27272a;\n  color: #e4e4e7;\n}\n.dark[_nghost-%COMP%]   .channel-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .channel-card[_ngcontent-%COMP%] {\n  border-color: #27272a;\n  background: rgba(9, 9, 11, 0.65);\n}\n.dark[_nghost-%COMP%]   .channel-card--active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .channel-card--active[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: #18181b;\n}\n.dark[_nghost-%COMP%]   .channel-card__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .channel-card__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .channel-card__meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .channel-card__meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .channel-card__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .channel-card__icon[_ngcontent-%COMP%] {\n  background: #f4f4f5;\n  border: 1px solid #e4e4e7;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .channel-card__icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .channel-card__icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #18181b !important;\n}\n.dark[_nghost-%COMP%]   .requirement-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-card[_ngcontent-%COMP%] {\n  border-color: #27272a;\n  background: rgba(9, 9, 11, 0.7);\n}\n.dark[_nghost-%COMP%]   .requirement-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .requirement-card[_ngcontent-%COMP%]:hover {\n  border-color: #52525b;\n  background: #27272a;\n}\n.dark[_nghost-%COMP%]   .requirement-card--checked[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-card--checked[_ngcontent-%COMP%] {\n  border-color: #f4f4f5;\n  background: #27272a;\n  box-shadow: inset 0 0 0 1px #f4f4f5;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .gateway-tile[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .gateway-tile[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: #18181b;\n  color: #d4d4d8;\n}\n.dark[_nghost-%COMP%]   .gateway-tile[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .gateway-tile[_ngcontent-%COMP%]:hover {\n  background: #27272a;\n  border-color: #52525b;\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .gateway-tile-active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .gateway-tile-active[_ngcontent-%COMP%] {\n  border-color: #f4f4f5;\n  background: #f4f4f5;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .gateway-tile-active[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .gateway-tile-active[_ngcontent-%COMP%]:hover {\n  background: #ffffff;\n  border-color: #ffffff;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .disabled-stage[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .disabled-stage[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .url-preview-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .url-preview-card[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .empty-webhook-banner[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-webhook-banner[_ngcontent-%COMP%] {\n  border-color: #27272a;\n  background: rgba(9, 9, 11, 0.65);\n  color: #d4d4d8;\n}\n.dark[_nghost-%COMP%]   .disabled-stage[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .disabled-stage[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .url-preview-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .url-preview-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .empty-webhook-banner[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-webhook-banner[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .action-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: #18181b;\n  color: #f4f4f5;\n}\n.dark[_nghost-%COMP%]   .action-btn[_ngcontent-%COMP%]:hover:not(:disabled), .dark   [_nghost-%COMP%]   .action-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #27272a;\n  border-color: #52525b;\n}\n.dark[_nghost-%COMP%]   .action-btn--primary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .action-btn--primary[_ngcontent-%COMP%] {\n  border-color: #f4f4f5;\n  background: #f4f4f5;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .action-btn--primary[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .action-btn--primary[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #18181b !important;\n}\n.dark[_nghost-%COMP%]   .action-btn--primary[_ngcontent-%COMP%]:hover:not(:disabled), .dark   [_nghost-%COMP%]   .action-btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #ffffff;\n  border-color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .empty-webhook-banner__cta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-webhook-banner__cta[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: #18181b;\n  color: #f4f4f5;\n}\n.dark[_nghost-%COMP%]   .empty-webhook-banner__cta[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .empty-webhook-banner__cta[_ngcontent-%COMP%]:hover {\n  background: #27272a;\n  border-color: #52525b;\n}\n.dark[_nghost-%COMP%]   .engine-helper-link[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .engine-helper-link[_ngcontent-%COMP%] {\n  color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .auto-resolve-banner[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .auto-resolve-banner[_ngcontent-%COMP%] {\n  border-color: rgba(30, 64, 175, 0.6);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(23, 37, 84, 0.5) 0%,\n      #0f172a 55%,\n      #18181b 100%);\n  color: #dbeafe;\n}\n.dark[_nghost-%COMP%]   .auto-resolve-banner[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .auto-resolve-banner[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .auto-resolve-warning[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .auto-resolve-warning[_ngcontent-%COMP%] {\n  border-color: rgba(49, 46, 129, 0.6);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(30, 27, 75, 0.5) 0%,\n      #0f172a 55%,\n      #18181b 100%);\n  color: #e0e7ff;\n}\n.dark[_nghost-%COMP%]   .auto-resolve-warning[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .auto-resolve-warning[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #818cf8;\n}\n.dark[_nghost-%COMP%]   .auto-resolve-warning__link[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .auto-resolve-warning__link[_ngcontent-%COMP%] {\n  color: #a5b4fc;\n}\n@media (max-width: 768px) {\n  .integrations-stage[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .integrations-stage[_ngcontent-%COMP%]::before {\n    display: none;\n  }\n  .integrations-stage__marker[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .integrations-panel__header[_ngcontent-%COMP%], \n   .empty-webhook-banner[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .channels-grid[_ngcontent-%COMP%], \n   .engines-grid[_ngcontent-%COMP%], \n   .field-grid-2[_ngcontent-%COMP%], \n   .requirement-options[_ngcontent-%COMP%], \n   .requirement-options--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 639px) {\n  .slug-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .slug-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n    width: 100%;\n    min-width: 0;\n  }\n  .slug-row[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=smart-link-setup.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartLinkSetupComponent, [{
    type: Component,
    args: [{ selector: "smart-link-setup", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      ClipboardModule,
      RouterModule,
      MatButtonModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatSlideToggleModule,
      MatSnackBarModule,
      TranslocoModule,
      SetupBasicSetupComponent,
      SetupUserInterfaceComponent,
      SmartLinkLivePreviewComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
        <!-- Unified Monochrome Command Header -->
        <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <div class="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 py-5 md:px-8 md:py-6">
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
                    @if (projectId !== 'new') {
                        <a
                            [routerLink]="['/smart-links/projects', projectId]"
                            class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                        >
                            {{ form?.value?.['name'] || projectId }}
                        </a>
                        <mat-icon class="!mx-1.5 !h-4 !w-4 !text-[16px] text-zinc-400" aria-hidden="true">chevron_right</mat-icon>
                    }
                    <span class="font-semibold text-zinc-900 dark:text-white" aria-current="page">
                        {{ t('smartLinks.setup.breadcrumbSetup') }}
                    </span>
                </nav>

                <div class="flex flex-wrap items-center justify-between gap-3">
                    <div class="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            (click)="returnToProjects()"
                            class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 shadow-xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                            [attr.aria-label]="t('smartLinks.actions.backToList')"
                        >
                            <mat-icon class="!h-[18px] !w-[18px] !text-[18px]">arrow_back</mat-icon>
                        </button>
                        <div class="min-w-0">
                            <h1 class="m-0 text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">
                                {{ projectId === 'new' ? t('smartLinks.setup.newTitle') : (form?.value?.['name'] || t('smartLinks.setup.editTitle')) }}
                            </h1>
                            @if (projectId === 'new') {
                                <p class="mt-0.5 mb-0 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                                    {{ t('smartLinks.setup.subtitle') }}
                                </p>
                            }
                        </div>
                    </div>

                    @if (projectId !== 'new') {
                        <button
                            type="button"
                            class="sl-btn-primary inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                            [disabled]="!canNavigate"
                            (click)="openLiveSmartLink()"
                        >
                            <span>{{ t('smartLinks.setup.openLive') }}</span>
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">open_in_new</mat-icon>
                        </button>
                    }
                </div>

                @if (form) {
                    <!-- 4-step progress bar -->
                    <nav aria-label="Progress" class="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div class="flex min-w-0 w-full flex-wrap items-center gap-1.5 sm:w-auto sm:flex-1 sm:flex-nowrap sm:overflow-x-auto">
                            @for (titleKey of stepTitles(); track titleKey; let i = $index) {
                                <button
                                    type="button"
                                    [disabled]="!canNavigate"
                                    [attr.aria-current]="stepIndex === i ? 'step' : null"
                                    (click)="navigateToStep(i)"
                                    [ngClass]="{
                                        'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900': stepIndex === i,
                                        'text-zinc-600 dark:text-zinc-300': stepIndex !== i,
                                        'hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white': stepIndex !== i && canNavigate
                                    }"
                                    class="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold tracking-tight transition-colors"
                                >
                                    <span
                                        [ngClass]="{
                                            'bg-white/20 text-white dark:bg-zinc-900/15 dark:text-zinc-900': stepIndex === i,
                                            'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400': stepIndex !== i
                                        }"
                                        class="grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold tabular-nums"
                                    >
                                        @if (isFormValidForStep(i) && (i === 0 || hasFlowId || isFormValidForStep(0))) {
                                            <mat-icon class="!h-3 !w-3 !text-base">check</mat-icon>
                                        } @else {
                                            {{ i + 1 }}
                                        }
                                    </span>
                                    {{ t(titleKey) }}
                                </button>
                            }
                        </div>

                        <div
                            class="flex shrink-0 items-center justify-between gap-3 rounded-full border border-zinc-200/90 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 sm:justify-start"
                        >
                            <div class="relative h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800 sm:w-32 sm:flex-none">
                                <div
                                    class="absolute left-0 top-0 h-full bg-zinc-900 transition-all duration-300 dark:bg-zinc-100"
                                    [style.width.%]="((stepIndex + 1) / stepsLength) * 100"
                                ></div>
                            </div>
                            <span class="shrink-0 whitespace-nowrap tabular-nums">
                                {{ t('smartEnrollProjects.setup.steps.steps_count', { current: stepIndex + 1, total: stepsLength }) }}
                            </span>
                        </div>
                    </nav>
                }
            </div>
        </header>

        <main class="flex flex-auto flex-col px-5 py-7 md:px-8 md:py-9">
            <div class="mx-auto w-full max-w-7xl 2xl:max-w-[1600px]">
                @if (saveError()) {
                    <div
                        class="mb-6 rounded-2xl border border-rose-200/90 bg-rose-50/90 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                    >
                        {{ saveError() }}
                    </div>
                }

                @if (loading()) {
                    <div class="flex justify-center py-16">
                        <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
                    </div>
                } @else if (form) {
                    <div class="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,420px)] 2xl:grid-cols-[minmax(0,1fr)_minmax(0,760px)]">
                        <div class="flex flex-col gap-6" [formGroup]="form">
                            @switch (stepIndex) {
                                <!-- STEP 0: Shared Basic Setup component (100% synced with SmartEnroll & SmartAccess) -->
                                @case (0) {
                                    @if (devQuickFillEnabled && projectId === 'new') {
                                        <div
                                            class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-3 text-sm dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
                                        >
                                            <span class="text-indigo-950 dark:text-indigo-100">
                                                {{ t('smartLinks.setup.devQuickFillHint') }}
                                            </span>
                                            <button
                                                type="button"
                                                class="sl-btn-secondary inline-flex min-h-[34px] shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-white px-3.5 text-xs font-semibold text-indigo-800 transition-colors hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-indigo-800/70 dark:bg-zinc-900 dark:text-indigo-200 dark:hover:bg-indigo-950/60"
                                                [disabled]="!canNavigate"
                                                (click)="fillDevSampleWizard()"
                                            >
                                                {{ t('smartLinks.setup.devQuickFill') }}
                                            </button>
                                        </div>
                                    }
                                    <setup-basic-setup
                                        [form]="form"
                                        [loading]="loading()"
                                        [saving]="saving()"
                                    ></setup-basic-setup>
                                }

                                <!-- STEP 1: Identity Lookup & Linked Verification Flows -->
                                @case (1) {
                                    <div class="integrations-journey" formGroupName="projectFlow">
                                        <div class="integrations-intro">
                                            <div class="integrations-intro__icon">
                                                <mat-icon>fingerprint</mat-icon>
                                            </div>
                                            <div class="flex-1 min-w-0">
                                                <div class="flex flex-wrap items-center justify-between gap-2">
                                                    <h2>{{ t('smartLinks.setup.step1.journeyTitle') }}</h2>
                                                </div>
                                                <p>{{ t('smartLinks.setup.step1.journeySubtitle') }}</p>
                                            </div>
                                        </div>

                                        <ol class="integrations-timeline">
                                            <!-- Stage 1: Public URL & Accepted Identifiers (Email / Phone) -->
                                            <li class="integrations-stage">
                                                <div class="integrations-stage__marker">1</div>
                                                <section class="integrations-panel">
                                                    <header class="integrations-panel__header">
                                                        <div>
                                                            <span class="integrations-panel__eyebrow">
                                                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 1 }) }}
                                                            </span>
                                                            <h3>{{ t('smartLinks.setup.step1.identifiersStageTitle') }}</h3>
                                                            <p>{{ t('smartLinks.setup.step1.identifiersStageSubtitle') }}</p>
                                                        </div>
                                                        <span class="integrations-panel__status">
                                                            {{ allowedIdentifiersList.length }} {{ t('smartLinks.setup.step1.identifiersCountSuffix') }}
                                                        </span>
                                                    </header>

                                                    <div class="panel-body">
                                                        <div class="slug-row">
                                                            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full min-w-0 sm:flex-1">
                                                                <mat-label>{{ t('smartLinks.setup.step0.slugLabel') }}</mat-label>
                                                                <span matTextPrefix class="text-zinc-500 dark:text-zinc-400">{{ accessSlugPrefix }}</span>
                                                                <input
                                                                    matInput
                                                                    formControlName="slug"
                                                                    placeholder="verify-me"
                                                                    autocorrect="off"
                                                                    autocapitalize="none"
                                                                    spellcheck="false"
                                                                    (input)="onSlugEdited()"
                                                                />
                                                            </mat-form-field>
                                                            <button type="button" class="action-btn" (click)="suggestSlugFromName()">
                                                                <mat-icon>auto_fix_high</mat-icon>
                                                                <span>{{ t('smartLinks.setup.step0.autoSlug') }}</span>
                                                            </button>
                                                        </div>

                                                        <div class="channels-grid">
                                                            @for (idType of identifierOptions; track idType) {
                                                                @let active = isIdentifierEnabled(idType);
                                                                <div class="channel-card" [class.channel-card--active]="active">
                                                                    <div class="channel-card__top">
                                                                        <div class="channel-card__meta">
                                                                            <div class="channel-card__icon">
                                                                                <mat-icon>{{ identifierIcon(idType) }}</mat-icon>
                                                                            </div>
                                                                            <div>
                                                                                <strong>{{ t('smartLinks.identifiers.' + idType + '.label') }}</strong>
                                                                                <span>{{ t('smartLinks.identifiers.' + idType + '.hint') }}</span>
                                                                            </div>
                                                                        </div>
                                                                        <mat-slide-toggle
                                                                            color="primary"
                                                                            [checked]="active"
                                                                            [disabled]="active && allowedIdentifiersList.length <= 1"
                                                                            (change)="toggleIdentifier(idType, $event.checked)"
                                                                        ></mat-slide-toggle>
                                                                    </div>
                                                                </div>
                                                            }
                                                        </div>
                                                    </div>
                                                </section>
                                            </li>

                                            <!-- Stage 2: Automatic Routing (SmartAccess for Face Liveness + SmartEnroll for New / Document) -->
                                            <li class="integrations-stage" formGroupName="routing">
                                                <div class="integrations-stage__marker">2</div>
                                                <section class="integrations-panel" formGroupName="linkedProjects">
                                                    <header class="integrations-panel__header">
                                                        <div>
                                                            <span class="integrations-panel__eyebrow">
                                                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 2 }) }}
                                                            </span>
                                                            <h3>{{ t('smartLinks.setup.step1.title') }}</h3>
                                                            <p>{{ t('smartLinks.setup.step1.subtitle') }}</p>
                                                        </div>
                                                    </header>

                                                    <div class="panel-body">
                                                        <div class="engines-grid">
                                                            <div class="engine-select-card">
                                                                <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                                                                    <mat-label>{{ t('smartLinks.setup.step1.accessFlowLabel') }}</mat-label>
                                                                    <mat-select formControlName="smartAccessProject">
                                                                        <mat-option [value]="null">{{ t('smartLinks.setup.step1.autoResolve') }}</mat-option>
                                                                        @for (item of engines().smartAccess; track item._id) {
                                                                            <mat-option [value]="item._id">{{ item.name }}</mat-option>
                                                                        }
                                                                    </mat-select>
                                                                </mat-form-field>
                                                                @if (!engines().smartAccess.length) {
                                                                    <a routerLink="/smart-access/projects" class="engine-helper-link">
                                                                        <span>{{ t('smartLinks.setup.step1.createInProduct', { product: 'SmartAccess' }) }}</span>
                                                                        <mat-icon>open_in_new</mat-icon>
                                                                    </a>
                                                                }
                                                            </div>

                                                            <div class="engine-select-card">
                                                                <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                                                                    <mat-label>{{ t('smartLinks.setup.step1.enrollFlowLabel') }}</mat-label>
                                                                    <mat-select formControlName="smartEnrollProject">
                                                                        <mat-option [value]="null">{{ t('smartLinks.setup.step1.autoResolve') }}</mat-option>
                                                                        @for (item of engines().smartEnroll; track item._id) {
                                                                            <mat-option [value]="item._id">
                                                                                {{ item.name }}@if (item.modeLabel) { ({{ item.modeLabel }})}
                                                                            </mat-option>
                                                                        }
                                                                    </mat-select>
                                                                </mat-form-field>
                                                                @if (!engines().smartEnroll.length) {
                                                                    <a routerLink="/smart-enroll/projects" class="engine-helper-link">
                                                                        <span>{{ t('smartLinks.setup.step1.createInProduct', { product: 'SmartEnroll' }) }}</span>
                                                                        <mat-icon>open_in_new</mat-icon>
                                                                    </a>
                                                                }
                                                            </div>
                                                        </div>

                                                        @if (isAutoResolveAll) {
                                                            @if (enginesLoaded() && hasNoEngineFlows) {
                                                                <div class="auto-resolve-warning" role="alert">
                                                                    <mat-icon>info_outline</mat-icon>
                                                                    <div class="min-w-0 flex-1 space-y-2">
                                                                        <strong class="block font-sans text-xs font-semibold">
                                                                            {{ t('smartLinks.setup.step1.noEnginesWarningTitle') }}
                                                                        </strong>
                                                                        <span class="block">
                                                                            {{ t('smartLinks.setup.step1.noEnginesWarningBody') }}
                                                                        </span>
                                                                        <div class="flex flex-wrap gap-3 pt-0.5">
                                                                            <a routerLink="/smart-access/projects" class="auto-resolve-warning__link">
                                                                                <span>{{ t('smartLinks.setup.step1.createInProduct', { product: 'SmartAccess' }) }}</span>
                                                                                <mat-icon>open_in_new</mat-icon>
                                                                            </a>
                                                                            <a routerLink="/smart-enroll/projects" class="auto-resolve-warning__link">
                                                                                <span>{{ t('smartLinks.setup.step1.createInProduct', { product: 'SmartEnroll' }) }}</span>
                                                                                <mat-icon>open_in_new</mat-icon>
                                                                            </a>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            } @else {
                                                                <div class="auto-resolve-banner">
                                                                    <mat-icon>info_outline</mat-icon>
                                                                    <div class="min-w-0 flex-1 space-y-1">
                                                                        <strong class="block font-sans text-xs font-semibold">
                                                                            {{ t('smartLinks.setup.step1.autoResolveBannerTitle') }}
                                                                        </strong>
                                                                        <span class="block">
                                                                            {{ t('smartLinks.setup.step1.autoResolveBannerBody') }}
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            }
                                                        }

                                                        <!-- How SmartLink routes automatically -->
                                                        <div class="url-preview-card">
                                                            <mat-icon>auto_awesome</mat-icon>
                                                            <div class="space-y-1">
                                                                <strong class="block font-sans text-xs">{{ t('smartLinks.setup.step1.autoRuleTitle') }}</strong>
                                                                <span class="block">{{ t('smartLinks.setup.step1.autoRuleBody') }}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </section>
                                            </li>

                                            <!-- Stage 3: Step-Up Re-Verification Policy -->
                                            <li class="integrations-stage" formGroupName="routing">
                                                <div class="integrations-stage__marker">3</div>
                                                <section class="integrations-panel" formGroupName="stepUpPolicy">
                                                    <header class="integrations-panel__header">
                                                        <div>
                                                            <span class="integrations-panel__eyebrow">
                                                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 3 }) }}
                                                            </span>
                                                            <h3>{{ t('smartLinks.setup.step2.stepUpTitle') }}</h3>
                                                            <p>{{ t('smartLinks.setup.step2.stepUpSubtitle') }}</p>
                                                        </div>
                                                        <span class="integrations-panel__status">
                                                            {{
                                                                stepUpEnabled
                                                                    ? t('smartAccessProjects.list.active')
                                                                    : t('smartLinks.setup.step2.stepUpStatusOff')
                                                            }}
                                                        </span>
                                                    </header>

                                                    <div class="panel-body">
                                                        <div class="channel-card" [class.channel-card--active]="stepUpEnabled">
                                                            <div class="channel-card__top">
                                                                <div class="channel-card__meta">
                                                                    <div class="channel-card__icon">
                                                                        <mat-icon>security</mat-icon>
                                                                    </div>
                                                                    <div>
                                                                        <strong>{{ t('smartLinks.setup.step2.stepUpEnabled') }}</strong>
                                                                        <span>{{ t('smartLinks.setup.step2.stepUpEnabledHint') }}</span>
                                                                    </div>
                                                                </div>
                                                                <mat-slide-toggle color="primary" formControlName="enabled"></mat-slide-toggle>
                                                            </div>
                                                        </div>

                                                        @if (stepUpEnabled) {
                                                            <div
                                                                class="channel-card"
                                                                [class.channel-card--active]="form.get('projectFlow.routing.stepUpPolicy.requireFreshDocOnExpiry')?.value"
                                                            >
                                                                <div class="channel-card__top">
                                                                    <div class="channel-card__meta">
                                                                        <div class="channel-card__icon">
                                                                            <mat-icon>badge</mat-icon>
                                                                        </div>
                                                                        <div>
                                                                            <strong>{{ t('smartLinks.setup.step2.requireFreshDoc') }}</strong>
                                                                            <span>{{ t('smartLinks.setup.step2.requireFreshDocHint') }}</span>
                                                                        </div>
                                                                    </div>
                                                                    <mat-slide-toggle color="primary" formControlName="requireFreshDocOnExpiry"></mat-slide-toggle>
                                                                </div>
                                                            </div>

                                                            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full sm:max-w-xs">
                                                                <mat-label>{{ t('smartLinks.setup.step2.reverifyFaceDays') }}</mat-label>
                                                                <input
                                                                    matInput
                                                                    type="number"
                                                                    min="1"
                                                                    max="3650"
                                                                    formControlName="reverifyFaceAfterDays"
                                                                />
                                                                <mat-hint>{{ t('smartLinks.setup.step2.reverifyFaceDaysHint') }}</mat-hint>
                                                                @if (form.get('projectFlow.routing.stepUpPolicy.reverifyFaceAfterDays')?.invalid) {
                                                                    <mat-error>{{ t('smartLinks.setup.step2.reverifyFaceDaysRangeError') }}</mat-error>
                                                                }
                                                            </mat-form-field>
                                                        } @else {
                                                            <div class="disabled-stage">
                                                                <mat-icon class="shrink-0">info_outline</mat-icon>
                                                                <span>{{ t('smartLinks.setup.step2.stepUpDisabledHint') }}</span>
                                                            </div>
                                                        }
                                                    </div>
                                                </section>
                                            </li>
                                        </ol>
                                    </div>
                                }

                                <!-- STEP 2: Completion Handoff, Webhooks, Link Limits & AI Agent Kit -->
                                @case (2) {
                                    <div class="integrations-journey" formGroupName="projectFlow">
                                        <div class="integrations-intro">
                                            <div class="integrations-intro__icon">
                                                <mat-icon>webhook</mat-icon>
                                            </div>
                                            <div>
                                                <h2>{{ t('smartLinks.setup.step3.title') }}</h2>
                                                <p>{{ t('smartLinks.setup.step3.subtitle') }}</p>
                                            </div>
                                        </div>

                                        <ol class="integrations-timeline">
                                            <!-- Stage 1: Completion Handoff -->
                                            <li class="integrations-stage" formGroupName="completion">
                                                <div class="integrations-stage__marker">1</div>
                                                <section class="integrations-panel">
                                                    <header class="integrations-panel__header">
                                                        <div>
                                                            <span class="integrations-panel__eyebrow">
                                                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 1 }) }}
                                                            </span>
                                                            <h3>{{ t('smartLinks.setup.step0.completionLabel') }}</h3>
                                                            <p>{{ t('smartLinks.setup.step3.completionSubtitle') }}</p>
                                                        </div>
                                                    </header>

                                                    <div class="requirement-options requirement-options--three" role="radiogroup">
                                                        @for (cm of completionOptions; track cm) {
                                                            <button
                                                                type="button"
                                                                role="radio"
                                                                [attr.aria-checked]="completionModeValue === cm"
                                                                class="requirement-card"
                                                                [class.requirement-card--checked]="completionModeValue === cm"
                                                                (click)="selectCompletionMode(cm)"
                                                            >
                                                                <div class="requirement-option">
                                                                    <strong>{{ t('smartLinks.completionModes.' + cm) }}</strong>
                                                                    <small>{{ t('smartLinks.setup.step3.completionDesc_' + cm) }}</small>
                                                                </div>
                                                            </button>
                                                        }
                                                    </div>

                                                    <div class="panel-body">
                                                        @if (completionModeValue === 'redirect') {
                                                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                                                <mat-label>{{ t('smartLinks.setup.step3.redirectUrl') }}</mat-label>
                                                                <input
                                                                    matInput
                                                                    type="url"
                                                                    formControlName="redirectUrl"
                                                                    placeholder="https://app.company.com/verified"
                                                                    autocorrect="off"
                                                                    autocapitalize="none"
                                                                    spellcheck="false"
                                                                />
                                                            </mat-form-field>
                                                            @if (form.get('projectFlow.completion.redirectUrl')?.value) {
                                                                <div class="url-preview-card">
                                                                    <mat-icon>link</mat-icon>
                                                                    <span>
                                                                        {{ form.get('projectFlow.completion.redirectUrl')?.value }}<strong>?sessionCode=slc_...&amp;shortCode=...</strong>
                                                                    </span>
                                                                </div>
                                                            }
                                                        }

                                                        @if (completionModeValue === 'postMessage') {
                                                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                                                <mat-label>{{ t('smartLinks.setup.step3.postMessageOrigins') }}</mat-label>
                                                                <input
                                                                    matInput
                                                                    formControlName="allowedPostMessageOriginsText"
                                                                    placeholder="https://app.company.com, https://portal.company.com"
                                                                    autocorrect="off"
                                                                    autocapitalize="none"
                                                                    spellcheck="false"
                                                                />
                                                            </mat-form-field>
                                                        }

                                                        @if (completionModeValue === 'receipt') {
                                                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                                                <mat-label>{{ t('smartLinks.setup.step3.receiptMessage') }}</mat-label>
                                                                <textarea matInput rows="2" formControlName="receiptMessage"></textarea>
                                                            </mat-form-field>
                                                            <div class="channel-card" [class.channel-card--active]="form.get('projectFlow.completion.allowPdfDownload')?.value">
                                                                <div class="channel-card__top">
                                                                    <div class="channel-card__meta">
                                                                        <div class="channel-card__icon">
                                                                            <mat-icon>picture_as_pdf</mat-icon>
                                                                        </div>
                                                                        <div>
                                                                            <strong>{{ t('smartLinks.setup.step3.allowPdf') }}</strong>
                                                                            <span>{{ t('smartLinks.setup.step3.allowPdfHint') }}</span>
                                                                        </div>
                                                                    </div>
                                                                    <mat-slide-toggle color="primary" formControlName="allowPdfDownload"></mat-slide-toggle>
                                                                </div>
                                                            </div>
                                                        }
                                                    </div>
                                                </section>
                                            </li>

                                            <!-- Stage 2: Webhook & Default Link Limits -->
                                            <li class="integrations-stage">
                                                <div class="integrations-stage__marker">2</div>
                                                <section class="integrations-panel">
                                                    <header class="integrations-panel__header">
                                                        <div>
                                                            <span class="integrations-panel__eyebrow">
                                                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 2 }) }}
                                                            </span>
                                                            <h3>{{ t('smartLinks.setup.step3.webhookTitle') }}</h3>
                                                            <p>{{ t('smartLinks.setup.step3.webhookSubtitle') }}</p>
                                                        </div>
                                                    </header>

                                                    <div class="panel-body">
                                                        <div class="webhook-row" formGroupName="integrations">
                                                            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="webhook-field">
                                                                <mat-label>{{ t('smartLinks.setup.step3.webhookLabel') }}</mat-label>
                                                                <mat-select formControlName="webhook">
                                                                    <mat-option [value]="null">{{ t('smartLinks.setup.step1.none') }}</mat-option>
                                                                    @for (wh of webhookList; track wh._id) {
                                                                        <mat-option [value]="wh._id">{{ wh.name || wh.url || wh._id }}</mat-option>
                                                                    }
                                                                </mat-select>
                                                            </mat-form-field>

                                                            <div class="webhook-actions">
                                                                <button
                                                                    type="button"
                                                                    class="action-btn"
                                                                    [disabled]="webhooksRefreshing()"
                                                                    (click)="reloadWebhooks()"
                                                                >
                                                                    <mat-icon>refresh</mat-icon>
                                                                    <span>{{ t('smartLinks.actions.refresh') }}</span>
                                                                </button>
                                                                <a routerLink="/developer/webhooks" class="action-btn">
                                                                    <mat-icon>open_in_new</mat-icon>
                                                                    <span>{{ t('smartLinks.setup.step3.manageWebhooks') }}</span>
                                                                </a>
                                                            </div>
                                                        </div>

                                                        @if (!webhookList.length && !webhooksRefreshing()) {
                                                            <div class="empty-webhook-banner">
                                                                <div class="empty-webhook-banner__text">
                                                                    <mat-icon>notifications_none</mat-icon>
                                                                    <span>{{ t('smartLinks.setup.step3.noWebhooks') }}</span>
                                                                </div>
                                                                <a routerLink="/developer/webhooks" class="empty-webhook-banner__cta">
                                                                    {{ t('smartLinks.setup.step3.manageWebhooks') }}
                                                                </a>
                                                            </div>
                                                        }

                                                        <div formGroupName="security" class="space-y-3 pt-2">
                                                            <div class="channel-card" [class.channel-card--active]="form.get('projectFlow.security.requireSignedSession')?.value">
                                                                <div class="channel-card__top">
                                                                    <div class="channel-card__meta">
                                                                        <div class="channel-card__icon">
                                                                            <mat-icon>verified_user</mat-icon>
                                                                        </div>
                                                                        <div>
                                                                            <strong>{{ t('smartLinks.setup.step2.requireSigned') }}</strong>
                                                                            <span>{{ t('smartLinks.setup.step2.requireSignedHint') }}</span>
                                                                        </div>
                                                                    </div>
                                                                    <mat-slide-toggle color="primary" formControlName="requireSignedSession"></mat-slide-toggle>
                                                                </div>
                                                            </div>

                                                            <div class="field-grid-2">
                                                                <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                                                    <mat-label>{{ t('smartLinks.setup.step2.ttlMinutes') }}</mat-label>
                                                                    <input matInput type="number" min="5" max="10080" formControlName="defaultTokenTtlMinutes" />
                                                                </mat-form-field>
                                                                <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                                                    <mat-label>{{ t('smartLinks.setup.step2.maxUses') }}</mat-label>
                                                                    <input matInput type="number" min="0" max="1000" formControlName="defaultMaxUses" />
                                                                </mat-form-field>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </section>
                                            </li>

                                            <!-- Stage 3: Ready-to-ship Developer & AI Agent Kit -->
                                            <li class="integrations-stage">
                                                <div class="integrations-stage__marker">3</div>
                                                <section class="integrations-panel">
                                                    <header class="integrations-panel__header">
                                                        <div>
                                                            <span class="integrations-panel__eyebrow">
                                                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 3 }) }}
                                                            </span>
                                                            <h3>{{ t('smartLinks.kit.title') }}</h3>
                                                            <p>{{ t('smartLinks.kit.subtitle') }}</p>
                                                        </div>
                                                    </header>

                                                    <div class="panel-body">
                                                        <div class="flex flex-wrap items-center justify-between gap-2">
                                                            <div class="flex flex-wrap gap-1.5">
                                                                <button
                                                                    type="button"
                                                                    class="gateway-tile"
                                                                    [class.gateway-tile-active]="kitTab() === 'prompt'"
                                                                    (click)="kitTab.set('prompt')"
                                                                >
                                                                    {{ t('smartLinks.kit.tabPrompt') }}
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    class="gateway-tile"
                                                                    [class.gateway-tile-active]="kitTab() === 'mcp'"
                                                                    (click)="kitTab.set('mcp')"
                                                                >
                                                                    {{ t('smartLinks.kit.tabMcp') }}
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    class="gateway-tile"
                                                                    [class.gateway-tile-active]="kitTab() === 'embed'"
                                                                    (click)="kitTab.set('embed')"
                                                                >
                                                                    {{ t('smartLinks.kit.tabEmbed') }}
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    class="gateway-tile"
                                                                    [class.gateway-tile-active]="kitTab() === 'curl'"
                                                                    (click)="kitTab.set('curl')"
                                                                >
                                                                    {{ t('smartLinks.kit.tabCurl') }}
                                                                </button>
                                                            </div>

                                                            <button type="button" class="action-btn action-btn--primary" (click)="copyKitSnippet()">
                                                                <mat-icon>{{ copiedKit() ? 'check' : 'content_copy' }}</mat-icon>
                                                                <span>{{ copiedKit() ? t('smartLinks.actions.copied') : t('smartLinks.kit.copyBtn') }}</span>
                                                            </button>
                                                        </div>

                                                        <div class="code-card code-card--dark">
                                                            <pre><code>{{ activeKitSnippet }}</code></pre>
                                                        </div>
                                                    </div>
                                                </section>
                                            </li>
                                        </ol>
                                    </div>
                                }

                                <!-- STEP 3: Shared User Interface Styles A-F, Dropzones & Swatches -->
                                @case (3) {
                                    <setup-user-interface
                                        [form]="form"
                                        [loading]="loading()"
                                        [saving]="saving()"
                                        [showFlowOrder]="false"
                                    ></setup-user-interface>
                                }
                            }

                            <!-- Bottom Wizard Bar -->
                            <div class="flex items-center justify-between gap-3 pt-2">
                                <button
                                    type="button"
                                    (click)="previousStep()"
                                    [disabled]="!canNavigate"
                                    class="sl-btn-secondary inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]">arrow_back</mat-icon>
                                    <span>{{ t('smartLinks.actions.back') }}</span>
                                </button>
                                <button
                                    type="button"
                                    (click)="nextStep()"
                                    [disabled]="!canNavigate"
                                    class="sl-btn-primary inline-flex min-h-[40px] min-w-32 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                >
                                    @if (saving()) {
                                        <mat-spinner diameter="16" class="inline-block"></mat-spinner>
                                    }
                                    <span>{{ stepIndex < stepsLength - 1 ? t('smartLinks.actions.next') : t('smartLinks.setup.finish') }}</span>
                                </button>
                            </div>
                        </div>

                        <!-- Sticky Live Preview Pane matching SmartAccess & SmartEnroll -->
                        <aside class="xl:sticky xl:top-6 xl:self-start xl:max-h-[calc(100dvh-3rem)]">
                            <smart-link-live-preview
                                [form]="form"
                                [project]="project"
                                [branding]="brandingValue()"
                            ></smart-link-live-preview>
                        </aside>
                    </div>
                }
            </div>
        </main>
    </div>
</ng-container>
`, styles: ['/* src/app/modules/smart-links/setup/smart-link-setup.component.scss */\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .overflow-auto, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n:host-context(.dark) .mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #fb7185;\n}\n:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .card-create-cta, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .record-stepper-btn, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n    min-height: 44px;\n  }\n  button[mat-icon-button] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n:host {\n  display: block;\n}\n.icon-size-4 {\n  font-size: 1rem !important;\n  width: 1rem !important;\n  height: 1rem !important;\n}\n.integrations-journey {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.integrations-intro {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  border-radius: 1rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.integrations-intro h2 {\n  margin: 0;\n  color: #18181b;\n  font-size: 1.075rem;\n  font-weight: 600;\n  letter-spacing: -0.015em;\n  line-height: 1.35;\n}\n.integrations-intro p {\n  margin: 0.25rem 0 0;\n  color: #71717a;\n  font-size: 0.85rem;\n  line-height: 1.45;\n}\n.integrations-intro__icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.8rem;\n  background: #18181b;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.integrations-intro__icon mat-icon {\n  color: #ffffff !important;\n}\n.integrations-timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.integrations-stage {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.integrations-stage:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e4e4e7;\n}\n.integrations-stage__marker {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d4d4d8;\n  background: #18181b;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  z-index: 1;\n}\n.integrations-panel {\n  min-width: 0;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  border-radius: 1rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  overflow: hidden;\n}\n.integrations-panel__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.integrations-panel__header h3 {\n  margin: 0.2rem 0 0;\n  color: #18181b;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.integrations-panel__header p {\n  margin: 0.25rem 0 0;\n  color: #71717a;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.integrations-panel__eyebrow {\n  display: inline-block;\n  color: #71717a;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.integrations-panel__status {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.3rem 0.75rem;\n  border: 1px solid #e4e4e7;\n  border-radius: 999px;\n  background: #fafafa;\n  color: #27272a;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.slug-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n}\n.channels-grid,\n.engines-grid,\n.field-grid-2 {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.85rem;\n}\n.engine-select-card {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.engine-helper-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: #2563eb;\n  text-decoration: none;\n}\n.engine-helper-link:hover {\n  text-decoration: underline;\n}\n.engine-helper-link mat-icon {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.channel-card {\n  display: flex;\n  flex-direction: column;\n  padding: 0.95rem 1.1rem;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.9rem;\n  background: #fafafa;\n  transition: border-color 140ms ease, background-color 140ms ease;\n}\n.channel-card--active {\n  border-color: #d4d4d8;\n  background: #ffffff;\n}\n.channel-card__top {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.channel-card__meta {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.channel-card__meta strong {\n  display: block;\n  color: #18181b;\n  font-size: 0.88rem;\n  font-weight: 600;\n  line-height: 1.3;\n}\n.channel-card__meta span {\n  display: block;\n  margin-top: 0.15rem;\n  color: #71717a;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.channel-card__icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.15rem;\n  height: 2.15rem;\n  border-radius: 0.7rem;\n  background: #18181b;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.channel-card__icon mat-icon {\n  width: 1.1rem;\n  height: 1.1rem;\n  font-size: 1.1rem;\n  color: #ffffff !important;\n}\n.requirement-options {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 0;\n}\n.requirement-options--three {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.requirement-card {\n  display: flex;\n  width: 100%;\n  padding: 0.95rem 1rem;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.9rem;\n  background: #fafafa;\n  cursor: pointer;\n  text-align: left;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-card:hover {\n  border-color: #a1a1aa;\n  background: #f4f4f5;\n}\n.requirement-card:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n}\n.requirement-card--checked {\n  border-color: #18181b;\n  background: #f4f4f5;\n  box-shadow: inset 0 0 0 1px #18181b;\n}\n.requirement-option {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  min-height: 3.1rem;\n}\n.requirement-option strong {\n  color: #18181b;\n  font-size: 0.85rem;\n  font-weight: 600;\n  line-height: 1.3;\n}\n.requirement-option small {\n  color: #71717a;\n  font-size: 0.75rem;\n  line-height: 1.35;\n}\n.gateway-tile {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 0.75rem;\n  border: 1px solid #e4e4e7;\n  background: #fafafa;\n  padding: 0.45rem 0.85rem;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #52525b;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.gateway-tile:hover {\n  border-color: #a1a1aa;\n  background: #f4f4f5;\n  color: #18181b;\n}\n.gateway-tile-active {\n  border-color: #18181b;\n  background: #18181b;\n  color: #ffffff;\n}\n.gateway-tile-active:hover {\n  background: #27272a;\n  border-color: #27272a;\n  color: #ffffff;\n}\n.disabled-stage {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  padding: 0.95rem 1rem;\n  border: 1px dashed #d4d4d8;\n  border-radius: 0.9rem;\n  background: #fafafa;\n  color: #71717a;\n  font-size: 0.84rem;\n}\n.url-preview-card {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.65rem;\n  padding: 0.85rem 1rem;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.9rem;\n  background: #fafafa;\n  color: #52525b;\n  font-size: 0.78rem;\n  line-height: 1.45;\n  word-break: break-all;\n}\n.url-preview-card mat-icon {\n  width: 1.1rem;\n  height: 1.1rem;\n  font-size: 1.1rem;\n  color: #71717a;\n  flex-shrink: 0;\n  margin-top: 0.1rem;\n}\n.url-preview-card strong {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  color: #18181b;\n}\n.auto-resolve-banner,\n.auto-resolve-warning {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.7rem;\n  padding: 0.9rem 1rem;\n  border-radius: 0.9rem;\n  font-size: 0.8rem;\n  line-height: 1.45;\n}\n.auto-resolve-banner > mat-icon,\n.auto-resolve-warning > mat-icon {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n  flex-shrink: 0;\n  margin-top: 0.1rem;\n}\n.auto-resolve-banner {\n  border: 1px solid rgba(191, 219, 254, 0.9);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(239, 246, 255, 0.85) 0%,\n      #ffffff 100%);\n  color: #1e3a8a;\n}\n.auto-resolve-banner > mat-icon {\n  color: #2563eb;\n}\n.auto-resolve-warning {\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(238, 242, 255, 0.9) 0%,\n      rgba(239, 246, 255, 0.75) 55%,\n      #ffffff 100%);\n  color: #312e81;\n}\n.auto-resolve-warning > mat-icon {\n  color: #4f46e5;\n}\n.auto-resolve-warning__link {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  font-size: 0.76rem;\n  font-weight: 600;\n  color: #3730a3;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n.auto-resolve-warning__link mat-icon {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.webhook-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n}\n.webhook-field {\n  min-width: 16rem;\n  flex: 1;\n}\n.webhook-actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.6rem;\n}\n.action-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  height: 2.85rem;\n  padding: 0 1rem;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.75rem;\n  background: #ffffff;\n  color: #18181b;\n  font-size: 0.8rem;\n  font-weight: 600;\n  text-decoration: none;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.action-btn:hover:not(:disabled) {\n  background: #fafafa;\n  border-color: #d4d4d8;\n}\n.action-btn:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.action-btn mat-icon {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n}\n.action-btn--primary {\n  border-color: #18181b;\n  background: #18181b;\n  color: #ffffff;\n}\n.action-btn--primary mat-icon {\n  color: #ffffff !important;\n}\n.action-btn--primary:hover:not(:disabled) {\n  background: #27272a;\n  border-color: #27272a;\n}\n.empty-webhook-banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.85rem 1rem;\n  border: 1px dashed #d4d4d8;\n  border-radius: 0.9rem;\n  background: #fafafa;\n  color: #71717a;\n  font-size: 0.82rem;\n}\n.empty-webhook-banner__text {\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n}\n.empty-webhook-banner__text mat-icon {\n  width: 1.1rem;\n  height: 1.1rem;\n  font-size: 1.1rem;\n  color: #71717a;\n  flex-shrink: 0;\n}\n.empty-webhook-banner__cta {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.38rem 0.75rem;\n  border: 1px solid #d4d4d8;\n  border-radius: 0.75rem;\n  background: #ffffff;\n  color: #18181b;\n  font-size: 0.76rem;\n  font-weight: 600;\n  text-decoration: none;\n  white-space: nowrap;\n}\n.empty-webhook-banner__cta:hover {\n  background: #f4f4f5;\n  border-color: #a1a1aa;\n}\n.code-card--dark pre {\n  margin: 0;\n  padding: 1rem 1.15rem;\n  border: 1px solid #27272a;\n  border-radius: 0.9rem;\n  background: #09090b;\n  color: #e4e4e7;\n  color-scheme: dark;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.78rem;\n  line-height: 1.55;\n  overflow-x: auto;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .integrations-intro {\n  border-color: #27272a;\n  background: rgba(24, 24, 27, 0.9);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .integrations-intro h2 {\n  color: #fafafa;\n}\n:host-context(.dark) .integrations-intro p {\n  color: #a1a1aa;\n}\n:host-context(.dark) .integrations-intro__icon {\n  border: 1px solid #3f3f46;\n  background: #f4f4f5;\n  color: #18181b;\n}\n:host-context(.dark) .integrations-intro__icon mat-icon {\n  color: #18181b !important;\n}\n:host-context(.dark) .integrations-stage:not(:last-child)::before {\n  background: #27272a;\n}\n:host-context(.dark) .integrations-stage__marker {\n  border-color: #3f3f46;\n  background: #f4f4f5;\n  color: #18181b;\n}\n:host-context(.dark) .integrations-panel {\n  border-color: #27272a;\n  background: rgba(24, 24, 27, 0.9);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .integrations-panel__header h3 {\n  color: #fafafa;\n}\n:host-context(.dark) .integrations-panel__header p {\n  color: #a1a1aa;\n}\n:host-context(.dark) .integrations-panel__eyebrow {\n  color: #a1a1aa;\n}\n:host-context(.dark) .integrations-panel__status {\n  border-color: #3f3f46;\n  background: #27272a;\n  color: #e4e4e7;\n}\n:host-context(.dark) .channel-card {\n  border-color: #27272a;\n  background: rgba(9, 9, 11, 0.65);\n}\n:host-context(.dark) .channel-card--active {\n  border-color: #3f3f46;\n  background: #18181b;\n}\n:host-context(.dark) .channel-card__meta strong {\n  color: #fafafa;\n}\n:host-context(.dark) .channel-card__meta span {\n  color: #a1a1aa;\n}\n:host-context(.dark) .channel-card__icon {\n  background: #f4f4f5;\n  border: 1px solid #e4e4e7;\n  color: #18181b;\n}\n:host-context(.dark) .channel-card__icon mat-icon {\n  color: #18181b !important;\n}\n:host-context(.dark) .requirement-card {\n  border-color: #27272a;\n  background: rgba(9, 9, 11, 0.7);\n}\n:host-context(.dark) .requirement-card:hover {\n  border-color: #52525b;\n  background: #27272a;\n}\n:host-context(.dark) .requirement-card--checked {\n  border-color: #f4f4f5;\n  background: #27272a;\n  box-shadow: inset 0 0 0 1px #f4f4f5;\n}\n:host-context(.dark) .requirement-option strong {\n  color: #fafafa;\n}\n:host-context(.dark) .requirement-option small {\n  color: #a1a1aa;\n}\n:host-context(.dark) .gateway-tile {\n  border-color: #3f3f46;\n  background: #18181b;\n  color: #d4d4d8;\n}\n:host-context(.dark) .gateway-tile:hover {\n  background: #27272a;\n  border-color: #52525b;\n  color: #ffffff;\n}\n:host-context(.dark) .gateway-tile-active {\n  border-color: #f4f4f5;\n  background: #f4f4f5;\n  color: #18181b;\n}\n:host-context(.dark) .gateway-tile-active:hover {\n  background: #ffffff;\n  border-color: #ffffff;\n  color: #18181b;\n}\n:host-context(.dark) .disabled-stage,\n:host-context(.dark) .url-preview-card,\n:host-context(.dark) .empty-webhook-banner {\n  border-color: #27272a;\n  background: rgba(9, 9, 11, 0.65);\n  color: #d4d4d8;\n}\n:host-context(.dark) .disabled-stage strong,\n:host-context(.dark) .url-preview-card strong,\n:host-context(.dark) .empty-webhook-banner strong {\n  color: #fafafa;\n}\n:host-context(.dark) .action-btn {\n  border-color: #3f3f46;\n  background: #18181b;\n  color: #f4f4f5;\n}\n:host-context(.dark) .action-btn:hover:not(:disabled) {\n  background: #27272a;\n  border-color: #52525b;\n}\n:host-context(.dark) .action-btn--primary {\n  border-color: #f4f4f5;\n  background: #f4f4f5;\n  color: #18181b;\n}\n:host-context(.dark) .action-btn--primary mat-icon {\n  color: #18181b !important;\n}\n:host-context(.dark) .action-btn--primary:hover:not(:disabled) {\n  background: #ffffff;\n  border-color: #ffffff;\n}\n:host-context(.dark) .empty-webhook-banner__cta {\n  border-color: #3f3f46;\n  background: #18181b;\n  color: #f4f4f5;\n}\n:host-context(.dark) .empty-webhook-banner__cta:hover {\n  background: #27272a;\n  border-color: #52525b;\n}\n:host-context(.dark) .engine-helper-link {\n  color: #93c5fd;\n}\n:host-context(.dark) .auto-resolve-banner {\n  border-color: rgba(30, 64, 175, 0.6);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(23, 37, 84, 0.5) 0%,\n      #0f172a 55%,\n      #18181b 100%);\n  color: #dbeafe;\n}\n:host-context(.dark) .auto-resolve-banner > mat-icon {\n  color: #60a5fa;\n}\n:host-context(.dark) .auto-resolve-warning {\n  border-color: rgba(49, 46, 129, 0.6);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(30, 27, 75, 0.5) 0%,\n      #0f172a 55%,\n      #18181b 100%);\n  color: #e0e7ff;\n}\n:host-context(.dark) .auto-resolve-warning > mat-icon {\n  color: #818cf8;\n}\n:host-context(.dark) .auto-resolve-warning__link {\n  color: #a5b4fc;\n}\n@media (max-width: 768px) {\n  .integrations-stage {\n    grid-template-columns: 1fr;\n  }\n  .integrations-stage::before {\n    display: none;\n  }\n  .integrations-stage__marker {\n    display: none;\n  }\n  .integrations-panel__header,\n  .empty-webhook-banner {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .channels-grid,\n  .engines-grid,\n  .field-grid-2,\n  .requirement-options,\n  .requirement-options--three {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 639px) {\n  .slug-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .slug-row mat-form-field {\n    width: 100%;\n    min-width: 0;\n  }\n  .slug-row .action-btn {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=smart-link-setup.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartLinkSetupComponent, { className: "SmartLinkSetupComponent", filePath: "src/app/modules/smart-links/setup/smart-link-setup.component.ts", lineNumber: 124 });
})();
export {
  SmartLinkSetupComponent
};
//# sourceMappingURL=chunk-PCH53RC4.js.map
