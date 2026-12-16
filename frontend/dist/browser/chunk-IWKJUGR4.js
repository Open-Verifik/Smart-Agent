import {
  CreditsService,
  clearPlateReportDraft,
  clearSavedPlateReport,
  readPlateReportDraft,
  readSavedPlateReport,
  writePlateReportDraft,
  writeSavedPlateReport
} from "./chunk-MDYKMJ4I.js";
import {
  SmartFleetService,
  savedReportsOf
} from "./chunk-4NOKPMFU.js";
import {
  SubscriptionService
} from "./chunk-J43M4WP5.js";
import {
  VerifikApiService
} from "./chunk-EY3WLGAT.js";
import {
  defaultSystemKey
} from "./chunk-SSVHLWZB.js";
import "./chunk-PX27GE2O.js";
import {
  BatchBrowserRunnerService
} from "./chunk-ECUW5IWT.js";
import {
  SmartReportService
} from "./chunk-PYCM5CCH.js";
import {
  SmartBatchService
} from "./chunk-TYSKQOZA.js";
import {
  prepareStepsForRun
} from "./chunk-I54WP5TG.js";
import "./chunk-G5UUZJ6Q.js";
import {
  CountryService
} from "./chunk-RA3CX753.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-LW5VPDEG.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import {
  PaymentService
} from "./chunk-ZGJZPJFV.js";
import {
  AuthService
} from "./chunk-YVHMLHMU.js";
import {
  UserService
} from "./chunk-DWI6MM5S.js";
import {
  SessionService
} from "./chunk-4RMNSJRL.js";
import "./chunk-Y3TYLV2M.js";
import "./chunk-3TKOBACE.js";
import "./chunk-M3252ONK.js";
import {
  MatDialog
} from "./chunk-Q6MQA5OI.js";
import "./chunk-RIXASSWT.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-MRSOK62J.js";
import "./chunk-MKGZMPVI.js";
import "./chunk-M4TWH46J.js";
import "./chunk-VQSFOSSA.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-2WYJ6R7E.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService
} from "./chunk-MTVFKSFA.js";
import {
  ActivatedRoute,
  Router,
  RouterModule
} from "./chunk-6EMV4K5Y.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  CommonModule,
  Component,
  DestroyRef,
  Title,
  computed,
  effect,
  firstValueFrom,
  inject,
  setClassMetadata,
  signal,
  take,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-ZLFIHVQ6.js";
import {
  __async,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/plate-report/plate-report.validation.ts
var normalizePlate = (value) => value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
var isValidPlate = (value) => /^[A-Z0-9]{5,7}$/.test(value) && /[A-Z]/.test(value) && /\d/.test(value);
var normalizePersonName = (value) => value.trim().replace(/\s+/g, " ").slice(0, 80);
var isValidPersonName = (value) => value.trim().length >= 2 && new RegExp("\\p{L}", "u").test(value);
var isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
var isValidPhoneDigits = (value) => {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
};
var nationalPhone = (phone, dialCode) => {
  let digits = phone.replace(/\D/g, "");
  const prefix = dialCode.replace(/\D/g, "");
  if (prefix && digits.startsWith(prefix) && digits.length > prefix.length + 6) {
    digits = digits.slice(prefix.length);
  }
  return digits;
};

// src/app/modules/plate-report/plate-report.component.ts
var _c0 = (a0) => ({ total: a0 });
var _c1 = (a0) => ({ email: a0 });
var _forTrack0 = ($index, $item) => $item.index;
var _forTrack1 = ($index, $item) => $item.countryCode;
var _forTrack2 = ($index, $item) => $item.id;
var _forTrack3 = ($index, $item) => $item.code;
function PlateReportComponent_ng_container_0_For_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
function PlateReportComponent_ng_container_0_For_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const step_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", step_r1.index + 1, " ");
  }
}
function PlateReportComponent_ng_container_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 14)(1, "span", 15);
    \u0275\u0275template(2, PlateReportComponent_ng_container_0_For_4_Conditional_2_Template, 2, 0, "mat-icon")(3, PlateReportComponent_ng_container_0_For_4_Conditional_3_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 16);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r1 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("is-current", ctx_r2.flowStep() === step_r1.index)("is-done", ctx_r2.flowStep() > step_r1.index);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.flowStep() > step_r1.index ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2(step_r1.labelKey));
  }
}
function PlateReportComponent_ng_container_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.brandTitle);
  }
}
function PlateReportComponent_ng_container_0_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 19);
  }
}
function PlateReportComponent_ng_container_0_Conditional_14_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const boldState_r4 = \u0275\u0275nextContext();
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.boldReturnIcon(boldState_r4));
  }
}
function PlateReportComponent_ng_container_0_Conditional_14_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 28);
  }
}
function PlateReportComponent_ng_container_0_Conditional_14_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function PlateReportComponent_ng_container_0_Conditional_14_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.continueAfterPayment());
    });
    \u0275\u0275template(1, PlateReportComponent_ng_container_0_Conditional_14_Conditional_8_Conditional_1_Template, 1, 0, "mat-spinner", 28);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.busy());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.busy() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("plateReport.bold.return.continue"), " ");
  }
}
function PlateReportComponent_ng_container_0_Conditional_14_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function PlateReportComponent_ng_container_0_Conditional_14_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.checkPayment());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.busy() || !ctx_r2.orderIdForCheck());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("plateReport.bold.return.check"), " ");
  }
}
function PlateReportComponent_ng_container_0_Conditional_14_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function PlateReportComponent_ng_container_0_Conditional_14_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.dismissBoldReturnNotice());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("plateReport.bold.return.dismiss"), " ");
  }
}
function PlateReportComponent_ng_container_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "span", 18);
    \u0275\u0275template(2, PlateReportComponent_ng_container_0_Conditional_14_Conditional_2_Template, 1, 0, "mat-spinner", 19)(3, PlateReportComponent_ng_container_0_Conditional_14_Conditional_3_Template, 2, 1, "mat-icon", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 21)(5, "p", 22);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 23);
    \u0275\u0275template(8, PlateReportComponent_ng_container_0_Conditional_14_Conditional_8_Template, 3, 3, "button", 24)(9, PlateReportComponent_ng_container_0_Conditional_14_Conditional_9_Template, 2, 2, "button", 25)(10, PlateReportComponent_ng_container_0_Conditional_14_Conditional_10_Template, 2, 1, "button", 26);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const boldState_r4 = ctx;
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("plate-report__bold-banner--confirming", boldState_r4 === "confirming")("plate-report__bold-banner--approved", boldState_r4 === "approved")("plate-report__bold-banner--pending", boldState_r4 === "pending")("plate-report__bold-banner--failed", boldState_r4 === "failed")("plate-report__bold-banner--neutral", boldState_r4 === "abandoned" || boldState_r4 === "unknown");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(boldState_r4 === "confirming" ? 2 : 3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.bold.return." + boldState_r4));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(boldState_r4 === "approved" || ctx_r2.reportPaid() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(boldState_r4 === "pending" || boldState_r4 === "unknown" ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(boldState_r4 !== "confirming" ? 10 : -1);
  }
}
function PlateReportComponent_ng_container_0_Conditional_16_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33)(1, "mat-icon", 53);
    \u0275\u0275text(2, "how_to_reg");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.signedIn"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_16_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34)(1, "mat-icon", 53);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.paymentApprovedNeedPlate"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_16_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35)(1, "mat-icon", 53);
    \u0275\u0275text(2, "schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.pendingNotice"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_16_For_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r9 = ctx.$implicit;
    \u0275\u0275property("value", country_r9.countryCode);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", country_r9.name, " (", country_r9.dialCode, ") ");
  }
}
function PlateReportComponent_ng_container_0_Conditional_16_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2(ctx));
  }
}
function PlateReportComponent_ng_container_0_Conditional_16_Conditional_47_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.errorDetail());
  }
}
function PlateReportComponent_ng_container_0_Conditional_16_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
    \u0275\u0275text(1);
    \u0275\u0275template(2, PlateReportComponent_ng_container_0_Conditional_16_Conditional_47_Conditional_2_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2(ctx), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.errorDetail() ? 2 : -1);
  }
}
function PlateReportComponent_ng_container_0_Conditional_16_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 19);
  }
}
function PlateReportComponent_ng_container_0_Conditional_16_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 53);
    \u0275\u0275text(1, "arrow_forward");
    \u0275\u0275elementEnd();
  }
}
function PlateReportComponent_ng_container_0_Conditional_16_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 55);
    \u0275\u0275listener("click", function PlateReportComponent_ng_container_0_Conditional_16_Conditional_53_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.signIn());
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.needsSignIn() ? t_r2("plateReport.signInHint") : t_r2("plateReport.haveAccount"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.busy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("plateReport.signIn"), " ");
  }
}
function PlateReportComponent_ng_container_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "p", 31);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 32)(4, "li")(5, "mat-icon");
    \u0275\u0275text(6, "badge");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "li")(9, "mat-icon");
    \u0275\u0275text(10, "gavel");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "li")(13, "mat-icon");
    \u0275\u0275text(14, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, PlateReportComponent_ng_container_0_Conditional_16_Conditional_16_Template, 5, 1, "p", 33)(17, PlateReportComponent_ng_container_0_Conditional_16_Conditional_17_Template, 5, 1, "p", 34)(18, PlateReportComponent_ng_container_0_Conditional_16_Conditional_18_Template, 5, 1, "p", 35);
    \u0275\u0275elementStart(19, "form", 36);
    \u0275\u0275listener("ngSubmit", function PlateReportComponent_ng_container_0_Conditional_16_Template_form_ngSubmit_19_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.submitForm());
    });
    \u0275\u0275elementStart(20, "label", 37)(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 38)(24, "span", 39);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "input", 40);
    \u0275\u0275listener("ngModelChange", function PlateReportComponent_ng_container_0_Conditional_16_Template_input_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.plate.set($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 41)(28, "span", 42);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 43)(31, "label", 44)(32, "span", 45);
    \u0275\u0275text(33);
    \u0275\u0275elementStart(34, "mat-icon");
    \u0275\u0275text(35, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "select", 46);
    \u0275\u0275listener("ngModelChange", function PlateReportComponent_ng_container_0_Conditional_16_Template_select_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.countryCode.set($event));
    });
    \u0275\u0275repeaterCreate(37, PlateReportComponent_ng_container_0_Conditional_16_For_38_Template, 2, 3, "option", 47, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "input", 48);
    \u0275\u0275listener("ngModelChange", function PlateReportComponent_ng_container_0_Conditional_16_Template_input_ngModelChange_39_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.phone.set($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "label", 49)(41, "span");
    \u0275\u0275text(42);
    \u0275\u0275elementStart(43, "small");
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "input", 50);
    \u0275\u0275listener("ngModelChange", function PlateReportComponent_ng_container_0_Conditional_16_Template_input_ngModelChange_45_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.personName.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(46, PlateReportComponent_ng_container_0_Conditional_16_Conditional_46_Template, 2, 1, "p", 51)(47, PlateReportComponent_ng_container_0_Conditional_16_Conditional_47_Template, 3, 2, "p", 51);
    \u0275\u0275elementStart(48, "button", 52);
    \u0275\u0275template(49, PlateReportComponent_ng_container_0_Conditional_16_Conditional_49_Template, 1, 0, "mat-spinner", 19);
    \u0275\u0275elementStart(50, "span");
    \u0275\u0275text(51);
    \u0275\u0275elementEnd();
    \u0275\u0275template(52, PlateReportComponent_ng_container_0_Conditional_16_Conditional_52_Template, 2, 0, "mat-icon", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275template(53, PlateReportComponent_ng_container_0_Conditional_16_Conditional_53_Template, 4, 3, "p", 54);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_33_0;
    let tmp_34_0;
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("plateReport.subtitle"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("plateReport.perkVehicle"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.perkFines"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.perkSoat"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.signedIn() ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.reportPaid() && !ctx_r2.plate().trim() ? 17 : ctx_r2.pendingNotice() && !ctx_r2.boldReturnState() ? 18 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-invalid", ctx_r2.fieldError() === "plateReport.plateInvalid");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("plateReport.plate"));
    \u0275\u0275advance();
    \u0275\u0275classProp("is-co", ctx_r2.countryCode() === "co");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.selectedCountry().countryCode);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.plate())("placeholder", t_r2("plateReport.platePlaceholder"))("disabled", ctx_r2.busy());
    \u0275\u0275advance();
    \u0275\u0275classProp("is-invalid", ctx_r2.fieldError() === "plateReport.phoneInvalid");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("plateReport.phone"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.selectedCountry().dialCode, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r2.countryCode())("disabled", ctx_r2.busy());
    \u0275\u0275attribute("aria-label", t_r2("plateReport.country"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.countries);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.phone())("placeholder", t_r2("plateReport.phonePlaceholder"))("disabled", ctx_r2.busy());
    \u0275\u0275attribute("aria-labelledby", "plate-phone-label");
    \u0275\u0275advance();
    \u0275\u0275classProp("is-invalid", ctx_r2.fieldError() === "plateReport.nameInvalid");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", t_r2("plateReport.name"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", t_r2("plateReport.optional"), ")");
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.personName())("placeholder", t_r2("plateReport.namePlaceholder"))("disabled", ctx_r2.busy());
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_33_0 = ctx_r2.fieldError()) ? 46 : -1, tmp_33_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_34_0 = ctx_r2.errorKey()) ? 47 : -1, tmp_34_0);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.busy());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.busy() ? 49 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.reportPaid() ? t_r2("plateReport.continueToReady") : ctx_r2.pendingNotice() ? t_r2("plateReport.continuePending") : t_r2("plateReport.continue"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.busy() ? 52 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.signedIn() ? 53 : -1);
  }
}
function PlateReportComponent_ng_container_0_Conditional_17_Conditional_9_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
function PlateReportComponent_ng_container_0_Conditional_17_Conditional_9_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 62);
  }
}
function PlateReportComponent_ng_container_0_Conditional_17_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 60)(1, "span", 61);
    \u0275\u0275template(2, PlateReportComponent_ng_container_0_Conditional_17_Conditional_9_For_2_Conditional_2_Template, 2, 0, "mat-icon")(3, PlateReportComponent_ng_container_0_Conditional_17_Conditional_9_For_2_Conditional_3_Template, 1, 0, "span", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("is-done", ctx_r2.timelineState(item_r11.id) === "done")("is-current", ctx_r2.timelineState(item_r11.id) === "current");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.timelineState(item_r11.id) === "done" ? 2 : ctx_r2.timelineState(item_r11.id) === "current" ? 3 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2(item_r11.labelKey));
  }
}
function PlateReportComponent_ng_container_0_Conditional_17_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ol", 58);
    \u0275\u0275repeaterCreate(1, PlateReportComponent_ng_container_0_Conditional_17_Conditional_9_For_2_Template, 6, 6, "li", 59, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.reportTimeline);
  }
}
function PlateReportComponent_ng_container_0_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 56);
    \u0275\u0275element(2, "span", 57);
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "directions_car");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h2");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 31);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, PlateReportComponent_ng_container_0_Conditional_17_Conditional_9_Template, 3, 0, "ol", 58);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r2("plateReport.workingTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2(ctx_r2.statusKey()));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.showReportTimeline() ? 9 : -1);
  }
}
function PlateReportComponent_ng_container_0_Conditional_18_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.totalLabel());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("plateReport.currencyCop"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_18_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 66);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("addCredits.purchaseDialog.bold.quoteLoading"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_18_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 72);
    \u0275\u0275listener("click", function PlateReportComponent_ng_container_0_Conditional_18_For_16_Template_button_click_0_listener() {
      const option_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selectCurrency(option_r14));
    });
    \u0275\u0275elementStart(1, "span", 73);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 74)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "span", 75);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r14 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("is-active", ctx_r2.currency() === option_r14.code);
    \u0275\u0275property("disabled", option_r14.disabled || ctx_r2.busy());
    \u0275\u0275attribute("aria-checked", ctx_r2.currency() === option_r14.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r14.code);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2(option_r14.labelKey));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2(option_r14.methodsKey));
  }
}
function PlateReportComponent_ng_container_0_Conditional_18_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("plateReport.fxUnavailable"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_18_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33)(1, "mat-icon", 53);
    \u0275\u0275text(2, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("addCredits.purchaseDialog.bold.firstPurchasePseNote"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_18_Conditional_19_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const key_r15 = \u0275\u0275nextContext();
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2(key_r15));
  }
}
function PlateReportComponent_ng_container_0_Conditional_18_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PlateReportComponent_ng_container_0_Conditional_18_Conditional_19_Conditional_0_Template, 2, 1, "p", 51);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(!ctx_r2.boldReturnState() ? 0 : -1);
  }
}
function PlateReportComponent_ng_container_0_Conditional_18_Conditional_20_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 19);
  }
}
function PlateReportComponent_ng_container_0_Conditional_18_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 76);
    \u0275\u0275listener("click", function PlateReportComponent_ng_container_0_Conditional_18_Conditional_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.pay());
    });
    \u0275\u0275template(1, PlateReportComponent_ng_container_0_Conditional_18_Conditional_20_Conditional_1_Template, 1, 0, "mat-spinner", 19);
    \u0275\u0275elementStart(2, "mat-icon", 53);
    \u0275\u0275text(3, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r2.canPay());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.busy() ? 1 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.totalLabel() ? t_r2("plateReport.payAmount", \u0275\u0275pureFunction1(3, _c0, ctx_r2.totalLabel())) : t_r2("plateReport.pay"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "h2");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 63)(6, "div", 64)(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 65);
    \u0275\u0275template(12, PlateReportComponent_ng_container_0_Conditional_18_Conditional_12_Template, 4, 2)(13, PlateReportComponent_ng_container_0_Conditional_18_Conditional_13_Template, 2, 1, "span", 66);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 67);
    \u0275\u0275repeaterCreate(15, PlateReportComponent_ng_container_0_Conditional_18_For_16_Template, 9, 7, "button", 68, _forTrack3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, PlateReportComponent_ng_container_0_Conditional_18_Conditional_17_Template, 2, 1, "p", 51)(18, PlateReportComponent_ng_container_0_Conditional_18_Conditional_18_Template, 5, 1, "p", 33)(19, PlateReportComponent_ng_container_0_Conditional_18_Conditional_19_Template, 1, 1)(20, PlateReportComponent_ng_container_0_Conditional_18_Conditional_20_Template, 6, 5, "button", 69);
    \u0275\u0275elementStart(21, "button", 70);
    \u0275\u0275listener("click", function PlateReportComponent_ng_container_0_Conditional_18_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.backToForm());
    });
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "p", 71)(24, "mat-icon", 53);
    \u0275\u0275text(25, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "p", 71);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("plateReport.paymentTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("plateReport.paymentBody"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.plate"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.plate() || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.totalLabel() ? 12 : ctx_r2.quoteLoading() ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", t_r2("plateReport.currencyLabel"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.currencyOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.fxUnavailable() ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.pseOnly() ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_12_0 = ctx_r2.errorKey()) ? 19 : -1, tmp_12_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canShowPayButton() ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.busy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("plateReport.editData"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("plateReport.paymentHint"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("plateReport.bold.embeddedHint"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_19_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.plate());
  }
}
function PlateReportComponent_ng_container_0_Conditional_19_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33)(1, "mat-icon", 53);
    \u0275\u0275text(2, "history");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.reused"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_19_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34)(1, "mat-icon", 53);
    \u0275\u0275text(2, "bookmark_added");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.savedNotice"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_19_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35)(1, "mat-icon", 53);
    \u0275\u0275text(2, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.partial"));
  }
}
function PlateReportComponent_ng_container_0_Conditional_19_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34)(1, "mat-icon", 53);
    \u0275\u0275text(2, "mark_email_read");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.emailSent", \u0275\u0275pureFunction1(1, _c1, ctx_r2.deliveryEmail())));
  }
}
function PlateReportComponent_ng_container_0_Conditional_19_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2(ctx));
  }
}
function PlateReportComponent_ng_container_0_Conditional_19_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 19);
  }
}
function PlateReportComponent_ng_container_0_Conditional_19_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 53);
    \u0275\u0275text(1, "mail");
    \u0275\u0275elementEnd();
  }
}
function PlateReportComponent_ng_container_0_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 77)(2, "mat-icon");
    \u0275\u0275text(3, "check");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 31);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, PlateReportComponent_ng_container_0_Conditional_19_Conditional_8_Template, 2, 1, "p", 78)(9, PlateReportComponent_ng_container_0_Conditional_19_Conditional_9_Template, 5, 1, "p", 33)(10, PlateReportComponent_ng_container_0_Conditional_19_Conditional_10_Template, 5, 1, "p", 34)(11, PlateReportComponent_ng_container_0_Conditional_19_Conditional_11_Template, 5, 1, "p", 35)(12, PlateReportComponent_ng_container_0_Conditional_19_Conditional_12_Template, 5, 3, "p", 34)(13, PlateReportComponent_ng_container_0_Conditional_19_Conditional_13_Template, 2, 1, "p", 51);
    \u0275\u0275elementStart(14, "button", 79);
    \u0275\u0275listener("click", function PlateReportComponent_ng_container_0_Conditional_19_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.download());
    });
    \u0275\u0275elementStart(15, "mat-icon", 53);
    \u0275\u0275text(16, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 80)(20, "label", 41)(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 81);
    \u0275\u0275listener("ngModelChange", function PlateReportComponent_ng_container_0_Conditional_19_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.contact.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "button", 82);
    \u0275\u0275listener("click", function PlateReportComponent_ng_container_0_Conditional_19_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.sendEmail());
    });
    \u0275\u0275template(25, PlateReportComponent_ng_container_0_Conditional_19_Conditional_25_Template, 1, 0, "mat-spinner", 19)(26, PlateReportComponent_ng_container_0_Conditional_19_Conditional_26_Template, 2, 0, "mat-icon", 53);
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "button", 83);
    \u0275\u0275listener("click", function PlateReportComponent_ng_container_0_Conditional_19_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.reset());
    });
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_9_0;
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("plateReport.readyTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("plateReport.readyBody"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.plate() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.reusedReport() ? 9 : ctx_r2.savedOnAccount() ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.partial() ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.emailSent() ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_9_0 = ctx_r2.errorKey()) ? 13 : -1, tmp_9_0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("plateReport.download"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("plateReport.sendEmailTo"));
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.contact())("placeholder", t_r2("plateReport.emailPlaceholder"))("disabled", ctx_r2.busy());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.busy() || !ctx_r2.deliveryEmail());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.busy() ? 25 : 26);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("plateReport.sendEmail"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("plateReport.newReport"));
  }
}
function PlateReportComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "section", 1)(2, "ol", 2);
    \u0275\u0275repeaterCreate(3, PlateReportComponent_ng_container_0_For_4_Template, 6, 6, "li", 3, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 4)(6, "header", 5)(7, "span", 6)(8, "mat-icon");
    \u0275\u0275text(9, "directions_car");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 7);
    \u0275\u0275template(11, PlateReportComponent_ng_container_0_Conditional_11_Template, 2, 1, "p", 8);
    \u0275\u0275elementStart(12, "h1");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(14, PlateReportComponent_ng_container_0_Conditional_14_Template, 11, 15, "div", 9);
    \u0275\u0275elementStart(15, "div", 10);
    \u0275\u0275template(16, PlateReportComponent_ng_container_0_Conditional_16_Template, 54, 40, "div", 11)(17, PlateReportComponent_ng_container_0_Conditional_17_Template, 10, 3, "div", 12)(18, PlateReportComponent_ng_container_0_Conditional_18_Template, 30, 14, "div", 11)(19, PlateReportComponent_ng_container_0_Conditional_19_Template, 31, 16, "div", 13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_7_0;
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("--step", ctx_r2.flowStep());
    \u0275\u0275attribute("aria-label", t_r2("plateReport.stepsLabel"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.flowSteps);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r2.brandTitle ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("plateReport.title"));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_7_0 = ctx_r2.showBoldBanner() && ctx_r2.boldReturnState()) ? 14 : -1, tmp_7_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.phase() === "form" ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.phase() === "working" ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.phase() === "payment" ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.phase() === "ready" ? 19 : -1);
  }
}
var VEHICLE_PRESET = defaultSystemKey("vehicle", "co");
var POLL_MS = 2500;
var POLL_LIMIT_MS = 4 * 60 * 1e3;
var REPORT_PRODUCT = "plate_report";
var BOLD_CONFIRM_ATTEMPTS = 5;
var BOLD_CONFIRM_ATTEMPTS_APPROVED_HINT = 18;
var BOLD_CONFIRM_RETRY_MS = 3e3;
var POST_PAYMENT_CREDIT_ATTEMPTS = 10;
var POST_PAYMENT_CREDIT_RETRY_MS = 2500;
var BOLD_RETURN_PATHS = ["/reporte-placa", "/informe-vehicular"];
var BOLD_EMBEDDED_POLL_MS = 4e3;
var BOLD_EMBEDDED_POLL_MAX = 90;
var CURRENCY_OPTIONS = [
  {
    code: "COP",
    labelKey: "plateReport.currencyCop",
    methodsKey: "addCredits.purchaseDialog.bold.methodsCop",
    disabled: false
  },
  {
    code: "USD",
    labelKey: "plateReport.currencyUsd",
    methodsKey: "plateReport.currencyUsdSoon",
    disabled: true
  }
];
var FLOW_STEPS = [
  { index: 0, labelKey: "plateReport.stepData" },
  { index: 1, labelKey: "plateReport.stepPay" },
  { index: 2, labelKey: "plateReport.stepReport" }
];
var REPORT_TIMELINE = [
  { id: "clone", labelKey: "plateReport.timelinePrepare" },
  { id: "run", labelKey: "plateReport.timelineSources" },
  { id: "pdf", labelKey: "plateReport.timelinePdf" }
];
var PlateReportComponent = class _PlateReportComponent {
  constructor() {
    this._auth = inject(AuthService);
    this._verifik = inject(VerifikApiService);
    this._session = inject(SessionService);
    this._users = inject(UserService);
    this._countries = inject(CountryService);
    this._batches = inject(SmartBatchService);
    this._reports = inject(SmartReportService);
    this._fleet = inject(SmartFleetService);
    this._dialog = inject(MatDialog);
    this._runner = inject(BatchBrowserRunnerService);
    this._credits = inject(CreditsService);
    this._payment = inject(PaymentService);
    this._billing = inject(SubscriptionService);
    this._router = inject(Router);
    this._route = inject(ActivatedRoute);
    this._transloco = inject(TranslocoService);
    this._title = inject(Title);
    this.brandTitle = environment.plateReportBrandTitle ?? "";
    this._left = false;
    this._configId = "";
    this._batchId = "";
    this._templateId = "";
    this._reportId = "";
    this._pdfBase64 = "";
    this._engine = "puppeteer";
    this._paid = false;
    this.countries = this._countries.countryDialCodes;
    this.signedIn = signal(false);
    this.phase = signal("form");
    this.workingStep = signal("clone");
    this.busy = signal(false);
    this.channel = signal("email");
    this.plate = signal("");
    this.personName = signal("");
    this.phone = signal("");
    this.contact = signal("");
    this.countryCode = signal("co");
    this.fieldError = signal(null);
    this.errorKey = signal(null);
    this.errorDetail = signal("");
    this.estimate = signal(null);
    this.partial = signal(false);
    this.emailSent = signal(false);
    this.pendingNotice = signal(false);
    this.reusedReport = signal(false);
    this.savedOnAccount = signal(false);
    this.needsSignIn = signal(false);
    this.currencyOptions = CURRENCY_OPTIONS;
    this.flowSteps = FLOW_STEPS;
    this.reportTimeline = REPORT_TIMELINE;
    this.currency = signal("COP");
    this.quote = signal(null);
    this.quoteLoading = signal(false);
    this.fxUnavailable = signal(false);
    this.policy = signal(null);
    this.pseOnly = computed(() => this.policy()?.restricted === true);
    this.awaitingOrder = signal(false);
    this.reportPaid = signal(false);
    this.boldReturnState = signal(null);
    this.totalLabel = computed(() => {
      const quote = this.quote();
      if (!quote || quote.currency !== "COP")
        return "";
      return `${new Intl.NumberFormat("es-CO").format(quote.total)} COP`;
    });
    this.flowStep = computed(() => {
      const phase = this.phase();
      const step = this.workingStep();
      if (phase === "ready")
        return 2;
      if (phase === "payment")
        return 1;
      if (phase === "working") {
        if (step === "account")
          return 0;
        if (step === "payment")
          return 1;
        return 2;
      }
      return 0;
    });
    this.showReportTimeline = computed(() => {
      const step = this.workingStep();
      return this.phase() === "working" && (step === "clone" || step === "run" || step === "pdf");
    });
    this._orderId = "";
    this._boldReturnHandled = false;
    this._boldCheckoutPolls = 0;
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => {
      this._left = true;
      this._stopBoldCheckoutWatch();
    });
    effect(() => {
      if (this.phase() === "payment")
        untracked(() => void this._loadPaymentInfo());
    });
  }
  selectCurrency(option) {
    if (option.disabled || this.busy())
      return;
    this.currency.set(option.code);
  }
  _loadPaymentInfo() {
    return __async(this, null, function* () {
      this.fxUnavailable.set(false);
      this.quoteLoading.set(true);
      try {
        const policy = yield firstValueFrom(this._payment.getPurchasePolicy());
        this.policy.set(policy.data ?? null);
      } catch {
        this.policy.set(null);
      }
      try {
        const quote = yield firstValueFrom(this._payment.getBoldProductQuote(REPORT_PRODUCT));
        this.quote.set(quote.data ?? null);
      } catch (error) {
        this.quote.set(null);
        if (this._errorMessage(error).includes("bold_fx_unavailable"))
          this.fxUnavailable.set(true);
      } finally {
        this.quoteLoading.set(false);
      }
    });
  }
  ngOnInit() {
    this._title.setTitle(this._transloco.translate("plateReport.title"));
    this.signedIn.set(this._session.isTokenValid());
    const draft = readPlateReportDraft();
    if (draft) {
      this.plate.set(draft.plate);
      if (draft.name)
        this.personName.set(draft.name);
      this.channel.set(draft.channel);
      if (draft.phone) {
        this.phone.set(draft.phone);
        this.contact.set(draft.channel === "email" ? draft.contact : "");
      } else if (draft.channel === "phone") {
        this.phone.set(draft.contact);
      } else {
        this.contact.set(draft.contact);
      }
      if (draft.countryCode)
        this.countryCode.set(draft.countryCode);
      this._configId = draft.configId ?? "";
      this._batchId = draft.batchId ?? "";
      this._templateId = draft.templateId ?? "";
      this._paid = draft.paid ?? false;
      this.reportPaid.set(this._paid);
      this.pendingNotice.set(Boolean(draft.batchId));
      if (draft.boldOrderId)
        this._orderId = draft.boldOrderId;
    }
    const resume = this._route.snapshot.queryParamMap.get("continuar") === "1";
    const handleBoldReturnFromQuery = (params) => {
      const boldReturn = this._readBoldReturnQuery(params);
      if (boldReturn) {
        void this._handleBoldReturn(boldReturn.orderId, boldReturn.txHint);
      }
    };
    handleBoldReturnFromQuery(this._route.snapshot.queryParamMap);
    this._route.queryParamMap.pipe(take(1)).subscribe((params) => handleBoldReturnFromQuery(params));
    if (this._boldReturnHandled) {
    } else if (resume && this.signedIn()) {
      void this.continueAfterPayment();
    } else if (this.signedIn() && (this._paid || draft?.resume === "after-payment")) {
      if (this._paid) {
        void this.continueAfterPayment();
      } else if (this._orderId) {
        this.phase.set("payment");
        this.awaitingOrder.set(true);
        this.boldReturnState.set("pending");
      } else {
        void this._reconcileOpenPaymentAndContinue();
      }
    }
  }
  /**
   * Bold sends the customer back with `bold-order-id`. Credits are granted by Bold's webhook or by the
   * confirm call, whichever comes first, so the order is asked about a few times before giving up.
   */
  dismissBoldReturnNotice() {
    this.boldReturnState.set(null);
    this.errorKey.set(null);
  }
  boldReturnIcon(state) {
    if (state === "confirming")
      return "hourglass_top";
    if (state === "approved")
      return "check_circle";
    if (state === "pending")
      return "schedule";
    if (state === "abandoned")
      return "remove_shopping_cart";
    if (state === "unknown")
      return "help_outline";
    return "error_outline";
  }
  /** Keeps Bold return URLs on the same public path the customer opened (aliases share one flow). */
  _boldReturnPath() {
    const path = this._router.url.split("?")[0];
    const match = BOLD_RETURN_PATHS.find((prefix) => path === prefix || path.startsWith(`${prefix}/`));
    return match ?? BOLD_RETURN_PATHS[0];
  }
  /**
   * Bold appends `bold-order-id` and often `bold-tx-status=approved` on the return URL
   * (see redirectionUrl in checkout config).
   */
  _readBoldReturnQuery(params) {
    if (this._boldReturnHandled)
      return null;
    const orderId = params.get("bold-order-id")?.trim();
    if (!orderId)
      return null;
    this._boldReturnHandled = true;
    const txHint = this._parseBoldTxStatus(params.get("bold-tx-status"));
    this._orderId = orderId;
    this._remember("after-payment");
    void this._router.navigate([this._boldReturnPath()], { replaceUrl: true, queryParams: {} });
    return { orderId, txHint };
  }
  _startBoldCheckoutWatch(orderId) {
    this._stopBoldCheckoutWatch();
    this._boldCheckoutPolls = 0;
    this._boldCheckoutWatchTimer = setInterval(() => {
      void this._pollBoldCheckoutOnce(orderId);
    }, BOLD_EMBEDDED_POLL_MS);
  }
  _stopBoldCheckoutWatch() {
    if (this._boldCheckoutWatchTimer) {
      clearInterval(this._boldCheckoutWatchTimer);
      this._boldCheckoutWatchTimer = void 0;
    }
    this._boldCheckoutPolls = 0;
  }
  /** Detects approval while the embedded «Completaste el pago» screen is still open. */
  _pollBoldCheckoutOnce(orderId) {
    return __async(this, null, function* () {
      if (this._left || this.busy())
        return;
      if (this.phase() === "ready") {
        this._stopBoldCheckoutWatch();
        return;
      }
      if (this._boldCheckoutPolls >= BOLD_EMBEDDED_POLL_MAX) {
        this._stopBoldCheckoutWatch();
        return;
      }
      this._boldCheckoutPolls += 1;
      const state = yield this._confirmBoldOrder(orderId, "approved");
      if (state === "approved") {
        yield this._handleBoldReturn(orderId, "approved");
      }
    });
  }
  _parseBoldTxStatus(raw) {
    if (!raw)
      return null;
    const value = raw.trim().toLowerCase();
    if (value === "approved" || value === "success" || value === "paid")
      return "approved";
    if (value === "pending" || value === "processing")
      return "pending";
    if (value === "failed" || value === "rejected" || value === "declined")
      return "failed";
    return null;
  }
  _handleBoldReturn(orderId, txHint = null) {
    return __async(this, null, function* () {
      if (this.busy())
        return;
      this._stopBoldCheckoutWatch();
      this._orderId = orderId;
      this.awaitingOrder.set(false);
      this.errorKey.set(null);
      this.boldReturnState.set("confirming");
      this.workingStep.set("payment");
      this.phase.set("working");
      this.busy.set(true);
      this._remember("after-payment");
      try {
        let state = yield this._confirmBoldOrder(orderId, txHint);
        if (this._left)
          return;
        if (state === "pending" && txHint === "approved") {
          yield this._waitForCreditsAfterPayment();
          state = yield this._confirmBoldOrder(orderId, txHint);
        }
        if (state === "approved" || state === "pending" && txHint === "approved") {
          yield this._finishApprovedPayment(state === "pending");
          return;
        }
        if (state === "pending") {
          this.awaitingOrder.set(true);
          this.boldReturnState.set("pending");
          this._remember();
          void this._pollBoldOrderUntilSettled(orderId, txHint);
        } else {
          this._orderId = "";
          this.boldReturnState.set(state);
        }
        this.phase.set("payment");
      } catch (error) {
        console.error("[PlateReport] could not finish after the payment", error);
        if (txHint === "approved") {
          yield this._finishApprovedPayment(true);
          return;
        }
        this.boldReturnState.set("unknown");
        this._showError("plateReport.genericError", error);
        this.phase.set("payment");
      } finally {
        this.busy.set(false);
      }
    });
  }
  /** Credits granted; generate the PDF or ask for the plate if the draft was lost. */
  _finishApprovedPayment(syncPending = false) {
    return __async(this, null, function* () {
      this._orderId = "";
      this._paid = true;
      this.reportPaid.set(true);
      this.boldReturnState.set(syncPending ? "pending" : "approved");
      this._remember();
      try {
        yield firstValueFrom(this._auth.refreshSession());
      } catch {
      }
      this._credits.refreshBalance();
      if (!normalizePlate(this.plate())) {
        this.phase.set("form");
        this.pendingNotice.set(true);
        this.boldReturnState.set("approved");
        return;
      }
      yield this.startReport();
    });
  }
  /** Whether the primary «Pagar» button should show (not while a settled/pending Bold trip is active). */
  canShowPayButton() {
    if (this.reportPaid())
      return false;
    const banner = this.boldReturnState();
    if (!banner)
      return true;
    return banner === "failed" || banner === "abandoned";
  }
  orderIdForCheck() {
    return Boolean(this._orderId);
  }
  /** Hide the banner while the report runs; keep it for payment confirmation and checkout. */
  showBoldBanner() {
    const state = this.boldReturnState();
    if (!state)
      return false;
    if (this.phase() === "working" && this.workingStep() !== "payment")
      return false;
    return true;
  }
  /** Asks again for a payment that was still settling (PSE debits can take a few minutes). */
  checkPayment() {
    return __async(this, null, function* () {
      if (this.busy() || !this._orderId)
        return;
      yield this._handleBoldReturn(this._orderId, null);
    });
  }
  _confirmBoldOrder(orderId, txHint = null) {
    return __async(this, null, function* () {
      const maxAttempts = txHint === "approved" ? BOLD_CONFIRM_ATTEMPTS_APPROVED_HINT : BOLD_CONFIRM_ATTEMPTS;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        let state;
        try {
          const response = yield firstValueFrom(this._payment.confirmBoldPurchase(orderId));
          state = this._boldStateFromConfirm(response.data);
        } catch (error) {
          console.error("[PlateReport] could not confirm the Bold order", error);
          return "unknown";
        }
        if (state !== "pending" || attempt === maxAttempts)
          return state;
        yield this._sleep(BOLD_CONFIRM_RETRY_MS);
        if (this._left)
          return state;
      }
      return "pending";
    });
  }
  /** An order written off for never being paid also reads as `failed`, so that flag is checked first. */
  _boldStateFromConfirm(data) {
    if (data?.abandoned)
      return "abandoned";
    const status = data?.transaction?.status;
    if (status === "approved" || status === "failed" || status === "pending")
      return status;
    return "unknown";
  }
  selectedCountry() {
    return this.countries.find((country) => country.countryCode === this.countryCode()) ?? this.countries[0];
  }
  submitForm() {
    return __async(this, null, function* () {
      if (this.busy())
        return;
      this.fieldError.set(null);
      this.errorKey.set(null);
      this.needsSignIn.set(false);
      const personName = normalizePersonName(this.personName());
      this.personName.set(personName);
      if (personName && !isValidPersonName(personName)) {
        this.fieldError.set("plateReport.nameInvalid");
        return;
      }
      const plate = normalizePlate(this.plate());
      this.plate.set(plate);
      if (!isValidPlate(plate)) {
        this.fieldError.set("plateReport.plateInvalid");
        return;
      }
      const country = this.selectedCountry();
      const rawPhone = this.phone().trim();
      const phone = nationalPhone(rawPhone, country.dialCode);
      this.phone.set(phone);
      if (!isValidPhoneDigits(phone)) {
        this.fieldError.set("plateReport.phoneInvalid");
        return;
      }
      this.channel.set("phone");
      this._remember();
      if (this._paid) {
        yield this.startReport();
      } else {
        yield this._prepareAndShowPayment();
      }
    });
  }
  _prepareAndShowPayment() {
    return __async(this, null, function* () {
      this.phase.set("working");
      this.busy.set(true);
      this.errorKey.set(null);
      try {
        yield this._ensureBasicAccount();
        if (yield this._reuseSavedReport())
          return;
        this.phase.set("payment");
      } catch (error) {
        if (this._handleAccountError(error))
          return;
        this._showError("plateReport.genericError", error);
        this.phase.set("form");
      } finally {
        this.busy.set(false);
      }
    });
  }
  /**
   * Turns the account errors the API returns into something the client can act on.
   * Returns true when the error was an account error and the form is shown again.
   */
  _handleAccountError(error) {
    const message = this._errorMessage(error).toLowerCase();
    const show = (key, signIn = false) => {
      this.errorKey.set(key);
      this.errorDetail.set("");
      this.needsSignIn.set(signIn);
      this.phase.set("form");
      return true;
    };
    if (message.includes("is_registered_already"))
      return show("plateReport.accountExists", true);
    if (message.includes("onboarding_flow_not_published") || message.includes("project_not_found") || message.includes("projectflow_not_found") || message.includes("clientsmartenrollplan_not_found")) {
      return show("plateReport.accountUnavailable");
    }
    if (message.includes("endpoints_not_in_account")) {
      const codes = message.split("endpoints_not_in_account").pop()?.trim() ?? "";
      this.errorKey.set("plateReport.endpointsNotInAccount");
      this.errorDetail.set(codes);
      this.needsSignIn.set(false);
      this.phase.set("form");
      return true;
    }
    if (message === "account" || message === "project_not_allowed")
      return show("plateReport.accountFailed");
    if (message === "signupform_validation_not_passed")
      return show("plateReport.verificationRequired");
    return false;
  }
  /** For people who already have a Verifik account: sign in, then continue with the same data. */
  signIn() {
    return __async(this, null, function* () {
      if (this.busy())
        return;
      const { AuthModalComponent } = yield import("./chunk-NLOOWXOQ.js");
      this._dialog.open(AuthModalComponent, { panelClass: "auth-modal-dialog", width: "400px", maxWidth: "100vw" }).afterClosed().subscribe(() => {
        this.signedIn.set(this._session.isTokenValid());
        if (!this.signedIn())
          return;
        this.needsSignIn.set(false);
        this.errorKey.set(null);
        void this.submitForm();
      });
    });
  }
  statusKey() {
    const step = this.workingStep();
    if (step === "account")
      return "plateReport.workingAccount";
    if (step === "payment")
      return "plateReport.workingPayment";
    if (step === "run")
      return "plateReport.workingRun";
    if (step === "pdf")
      return "plateReport.workingPdf";
    return "plateReport.workingClone";
  }
  timelineState(id) {
    const order = ["clone", "run", "pdf"];
    const current = order.indexOf(this.workingStep());
    const index = order.indexOf(id);
    if (current < 0 || index > current)
      return "wait";
    if (index < current)
      return "done";
    return "current";
  }
  /** Returns to the data step without clearing what the customer already typed. */
  backToForm() {
    if (this.busy())
      return;
    this.errorKey.set(null);
    this.errorDetail.set("");
    this.phase.set("form");
  }
  /** Pesos are the only enabled currency, so the order is always made in COP. */
  canPay() {
    return !this.busy() && this.currency() === "COP" && !this.fxUnavailable();
  }
  /**
   * Opens the Bold order for the report, charged in pesos at the API's fixed price. A first purchase from a
   * Colombian account comes back as a hosted PSE link to navigate to; any other order opens Bold's modal.
   * Either way Bold returns to this page with `bold-order-id`, handled in {@link _handleBoldReturn}.
   */
  pay() {
    return __async(this, null, function* () {
      if (!this.canPay())
        return;
      this.busy.set(true);
      this.errorKey.set(null);
      this.errorDetail.set("");
      this._remember("after-payment");
      try {
        const response = yield firstValueFrom(this._payment.createBoldCheckout({
          product: REPORT_PRODUCT,
          currency: "COP",
          origin: "smart_agent",
          returnPath: this._boldReturnPath()
        }));
        const returnPath = this._boldReturnPath();
        let config = this._payment.alignBoldReturnUrl(response.data, returnPath);
        this._orderId = config.orderId;
        this._remember("after-payment");
        if (config.mode === "redirect") {
          config = this._payment.alignBoldReturnUrl(config, returnPath);
          this._payment.redirectToBoldCheckout(config);
          return;
        }
        yield this._payment.loadBoldCheckoutScript();
        this._payment.openBoldCheckout(config);
        this._startBoldCheckoutWatch(config.orderId);
      } catch (error) {
        console.error("[PlateReport] could not open the Bold checkout", error);
        this.errorKey.set(this._paymentErrorKey(error));
        this.errorDetail.set("");
      } finally {
        this.busy.set(false);
      }
    });
  }
  /** Maps the API's purchase errors to text that makes sense for a single-report payment. */
  _paymentErrorKey(error) {
    const message = this._errorMessage(error);
    if (message.includes("bold_fx_unavailable")) {
      this.fxUnavailable.set(true);
      return "plateReport.fxUnavailable";
    }
    if (message.includes("first_purchase_requires_pse"))
      return "addCredits.purchaseDialog.errors.firstPurchaseRequiresPse";
    if (message.includes("duplicate_credit_purchase"))
      return "plateReport.paymentDuplicate";
    if (message.includes("must be at least") || message.includes("credit_purchase_invalid_amount")) {
      return "plateReport.paymentAmount";
    }
    if (message.includes("bold_not_configured") || message.includes("bold_voucher_lookup_failed") || message.includes("bold_payment_link") || message.includes("bold_checkout")) {
      return "plateReport.paymentUnavailable";
    }
    return "plateReport.paymentFailedToOpen";
  }
  continueFromDraft() {
    return __async(this, null, function* () {
      yield this.continueAfterPayment();
    });
  }
  /**
   * After a successful payment (or when returning from credits with a saved draft), run the batch
   * and land on the download / email screen.
   */
  continueAfterPayment() {
    return __async(this, null, function* () {
      if (this.busy())
        return;
      if (!this._session.isTokenValid()) {
        this.phase.set("form");
        return;
      }
      if (this._paid) {
        yield this.startReport();
        return;
      }
      if (this._orderId) {
        yield this._handleBoldReturn(this._orderId);
        return;
      }
      const settled = yield this._reconcileOpenPaymentAndContinue();
      if (!settled && this._batchId) {
        yield this.startReport();
      }
    });
  }
  _reconcileOpenPaymentAndContinue() {
    return __async(this, null, function* () {
      try {
        const response = yield firstValueFrom(this._payment.reconcileBoldOrders());
        const orders = response.data?.orders ?? [];
        const approved = orders.find((order) => order.state === "approved");
        if (!approved?.orderId)
          return false;
        yield this._handleBoldReturn(approved.orderId, "approved");
        return true;
      } catch (error) {
        console.error("[PlateReport] could not reconcile Bold orders", error);
        return false;
      }
    });
  }
  _pollBoldOrderUntilSettled(orderId, txHint = null) {
    return __async(this, null, function* () {
      const maxAttempts = txHint === "approved" ? BOLD_CONFIRM_ATTEMPTS_APPROVED_HINT : BOLD_CONFIRM_ATTEMPTS;
      for (let attempt = 2; attempt <= maxAttempts; attempt++) {
        yield this._sleep(BOLD_CONFIRM_RETRY_MS);
        if (this._left || this.phase() === "ready" || !this.awaitingOrder())
          return;
        const state = yield this._confirmBoldOrder(orderId, txHint);
        if (state === "approved") {
          this.awaitingOrder.set(false);
          yield this._finishApprovedPayment(false);
          return;
        }
        if (state !== "pending") {
          this.boldReturnState.set(state);
          return;
        }
      }
      if (txHint === "approved" || this._paid) {
        yield this._finishApprovedPayment(true);
      }
    });
  }
  download() {
    return __async(this, null, function* () {
      if (!this._pdfBase64)
        return;
      const blob = this._pdfBlob(this._pdfBase64);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `reporte-${this.plate() || "vehiculo"}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    });
  }
  sendEmail() {
    return __async(this, null, function* () {
      if (this.busy() || !this._reportId)
        return;
      const email = this.deliveryEmail();
      if (!email) {
        this.fieldError.set("plateReport.emailInvalid");
        return;
      }
      this.fieldError.set(null);
      this.busy.set(true);
      this.emailSent.set(false);
      try {
        const language = this._transloco.getActiveLang().startsWith("es") ? "es" : "en";
        const response = yield firstValueFrom(this._reports.sendReportEmail(this._reportId, __spreadValues({
          recipients: [email],
          language,
          rowIndex: 0,
          subject: `Reporte vehicular ${this.plate()}`
        }, this._pdfBase64 ? { pdfBase64: this._pdfBase64 } : {})));
        this.emailSent.set(Boolean(response.success));
        if (!response.success)
          this.errorKey.set("plateReport.emailFailed");
      } catch (error) {
        this._showError("plateReport.emailFailed", error);
      } finally {
        this.busy.set(false);
      }
    });
  }
  reset() {
    clearPlateReportDraft();
    this.plate.set("");
    this.personName.set("");
    this.phone.set("");
    this.contact.set("");
    this._configId = "";
    this._batchId = "";
    this._templateId = "";
    this._reportId = "";
    this._pdfBase64 = "";
    this.estimate.set(null);
    this.partial.set(false);
    this.emailSent.set(false);
    this.pendingNotice.set(false);
    this.reusedReport.set(false);
    this.savedOnAccount.set(false);
    this.needsSignIn.set(false);
    this.reportPaid.set(false);
    this.awaitingOrder.set(false);
    this.boldReturnState.set(null);
    this._paid = false;
    this._orderId = "";
    this.errorKey.set(null);
    this.fieldError.set(null);
    this.phase.set("form");
  }
  deliveryEmail() {
    const email = this.contact().trim();
    return isValidEmail(email) ? email : "";
  }
  startReport() {
    return __async(this, null, function* () {
      if (this._left)
        return;
      if (this.boldReturnState() === "approved") {
        this.boldReturnState.set("confirming");
      }
      this.phase.set("working");
      this.busy.set(true);
      this.errorKey.set(null);
      this.errorDetail.set("");
      this.pendingNotice.set(false);
      try {
        yield this._ensureBasicAccount();
        if (!this._configId || !this._templateId) {
          this.workingStep.set("clone");
          const cloned = yield firstValueFrom(this._batches.cloneSystemPreset(VEHICLE_PRESET));
          this._configId = cloned.data.batchConfiguration._id ?? cloned.data.batchConfiguration.id ?? "";
          this._templateId = environment.plateReportTemplateId || cloned.data.template?._id || "";
          this._engine = cloned.data.template?.pdfEngine === "pdfkit" ? "pdfkit" : "puppeteer";
          if (!this._configId)
            throw new Error("missing config");
        }
        if (!this._batchId) {
          const created = yield firstValueFrom(this._batches.createSmartBatch({
            batchConfiguration: this._configId,
            name: `Reporte ${this.plate()}`,
            rows: [{ plate: this.plate() }]
          }));
          this._batchId = created.data._id ?? "";
          if (!this._batchId)
            throw new Error("missing batch");
        }
        this._remember();
        const existing = yield firstValueFrom(this._batches.getSmartBatch(this._batchId));
        if (this._isTerminal(existing.data.status) && this._hasUsableRow(existing.data)) {
          yield this._publish(existing.data);
          return;
        }
        this.workingStep.set("run");
        let quote = yield firstValueFrom(this._batches.getBatchEstimate(this._batchId));
        this.estimate.set(quote.data);
        if (!quote.data.sufficientCredits && existing.data.status !== "processing") {
          if (this._paid) {
            const creditsReady = yield this._waitForCreditsAfterPayment();
            if (creditsReady) {
              quote = yield firstValueFrom(this._batches.getBatchEstimate(this._batchId));
              this.estimate.set(quote.data);
            }
          }
          if (!quote.data.sufficientCredits) {
            this._remember("after-payment");
            this.reportPaid.set(this._paid);
            if (this._paid) {
              this.boldReturnState.set("approved");
            }
            this.phase.set("payment");
            return;
          }
        }
        if (!this._isTerminal(existing.data.status)) {
          if (existing.data.status !== "processing") {
            yield firstValueFrom(this._batches.startSmartBatch(this._batchId));
          }
          const finished = yield this._waitUntilDone();
          if (!this._hasUsableRow(finished)) {
            this.errorKey.set("plateReport.failed");
            this.phase.set("form");
            return;
          }
          yield this._publish(finished);
          return;
        }
        this.errorKey.set("plateReport.failed");
        this.phase.set("form");
      } catch (error) {
        if (this._handleAccountError(error))
          return;
        const code = this._errorCode(error);
        if (code === "insufficient_credits" || /credit/i.test(this._errorMessage(error))) {
          this._remember("after-payment");
          this.reportPaid.set(this._paid);
          if (this._paid) {
            this.boldReturnState.set("approved");
          }
          this.phase.set("payment");
          return;
        }
        this._showError("plateReport.genericError", error);
        this.phase.set("form");
      } finally {
        this.busy.set(false);
      }
    });
  }
  _waitUntilDone() {
    return __async(this, null, function* () {
      const started = Date.now();
      let last = null;
      const config = yield this._configuration();
      const runInBrowser = config?.executor === "browser";
      while (!this._left && Date.now() - started < POLL_LIMIT_MS) {
        const progress = yield firstValueFrom(this._batches.getBatchProgress(this._batchId));
        if (runInBrowser && progress.data.status === "processing" && !this._runner.running()) {
          const current = yield firstValueFrom(this._batches.getSmartBatch(this._batchId));
          yield this._runner.runBatch(current.data, prepareStepsForRun(config?.steps ?? [], config), () => void 0);
        }
        const loaded = yield firstValueFrom(this._batches.getSmartBatch(this._batchId));
        last = loaded.data;
        if (this._isTerminal(last.status))
          return last;
        yield this._sleep(POLL_MS);
      }
      if (last && this._isTerminal(last.status))
        return last;
      throw new Error("timeout");
    });
  }
  _publish(batch) {
    return __async(this, null, function* () {
      this.workingStep.set("pdf");
      this.partial.set((batch.partialRows ?? 0) > 0 || batch.rows?.some((row) => row.status === "partial") === true);
      const templateId = yield this._resolveTemplateId();
      const report = yield firstValueFrom(this._reports.createReport({
        template: templateId,
        smartBatch: this._batchId,
        name: `Reporte ${this.plate()}`
      }));
      this._reportId = report._id ?? "";
      const generated = yield firstValueFrom(this._reports.generateReport(this._reportId, {
        engine: this._engine,
        rowIndex: 0
      }));
      this._pdfBase64 = generated.pdf?.buffer ?? "";
      if (!this._pdfBase64 && this._reportId) {
        const blob = yield firstValueFrom(this._reports.downloadReport(this._reportId, 0));
        this._pdfBase64 = yield this._blobToBase64(blob);
      }
      if (!this._pdfBase64)
        throw new Error("pdf");
      yield this._saveGeneratedReport(this._reportId);
      this.reusedReport.set(false);
      clearPlateReportDraft();
      this.boldReturnState.set(null);
      this.phase.set("ready");
    });
  }
  /**
   * Stores the report on the account's vehicle (same place Smart Fleet reads from) and keeps a local copy
   * of the reference. A failure here never blocks the PDF the client already paid for.
   */
  _saveGeneratedReport(reportId) {
    return __async(this, null, function* () {
      const plate = this.plate();
      this.savedOnAccount.set(false);
      if (!plate || !reportId)
        return;
      const entry = { reportId, rowIndex: 0, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
      writeSavedPlateReport(__spreadValues({ plate }, entry));
      try {
        const asset = (yield this._findVehicle(plate)) ?? (yield this._createVehicle(plate));
        if (!asset?._id)
          return;
        yield firstValueFrom(this._fleet.saveAssetReport(asset, entry));
        this.savedOnAccount.set(true);
      } catch (error) {
        console.error("[PlateReport] could not save the report on the account", error);
      }
    });
  }
  /** Returns true when a previously generated report for this plate was loaded. */
  _reuseSavedReport() {
    return __async(this, null, function* () {
      const plate = this.plate();
      if (!plate || !this._session.isTokenValid())
        return false;
      this.workingStep.set("pdf");
      let saved = null;
      try {
        const asset = yield this._findVehicle(plate);
        saved = (asset ? savedReportsOf(asset)[0] : null) ?? readSavedPlateReport(plate);
      } catch (error) {
        console.error("[PlateReport] could not look for a saved report", error);
        saved = readSavedPlateReport(plate);
      }
      if (!saved)
        return false;
      try {
        const blob = yield firstValueFrom(this._reports.downloadReport(saved.reportId, saved.rowIndex));
        const base64 = yield this._blobToBase64(blob);
        if (!base64)
          throw new Error("pdf");
        this._reportId = saved.reportId;
        this._pdfBase64 = base64;
        this.reusedReport.set(true);
        this.savedOnAccount.set(true);
        clearPlateReportDraft();
        this.phase.set("ready");
        return true;
      } catch (error) {
        console.error("[PlateReport] saved report could not be loaded", error);
        clearSavedPlateReport(plate);
        return false;
      }
    });
  }
  _findVehicle(plate) {
    return __async(this, null, function* () {
      const response = yield firstValueFrom(this._fleet.findAssets({ search: plate, perPage: 20 }));
      return (response.data ?? []).find((asset) => normalizePlate(asset.plate ?? "") === plate) ?? null;
    });
  }
  _createVehicle(plate) {
    return __async(this, null, function* () {
      const vehicle = { country: "co", type: "vehicle", plate, isActive: false };
      return (yield firstValueFrom(this._fleet.createAsset(vehicle))).data ?? null;
    });
  }
  _resolveTemplateId() {
    return __async(this, null, function* () {
      if (this._templateId)
        return this._templateId;
      if (environment.plateReportTemplateId) {
        this._templateId = environment.plateReportTemplateId;
        return this._templateId;
      }
      const config = yield this._configuration();
      const preferred = config?.preferredReportTemplate;
      const preferredId = typeof preferred === "string" ? preferred : preferred?._id;
      if (preferredId) {
        this._templateId = preferredId;
        return preferredId;
      }
      const templates = yield firstValueFrom(this._reports.getTemplates(this._configId));
      const template = templates[0];
      if (!template?._id)
        throw new Error("missing template");
      this._templateId = template._id;
      this._engine = template.pdfEngine === "pdfkit" ? "pdfkit" : "puppeteer";
      return template._id;
    });
  }
  _configuration() {
    return __async(this, null, function* () {
      if (!this._configId)
        return null;
      const response = yield firstValueFrom(this._batches.getConfiguration(this._configId));
      return response.data;
    });
  }
  /**
   * Uses the current session (a Verifik account or one created here earlier), or creates a basic account
   * in the report project from the phone and name. The basic account has no verification code step.
   *
   * An existing session is never edited: its profile belongs to the account, not to this form.
   */
  _ensureBasicAccount() {
    return __async(this, null, function* () {
      if (this._session.isTokenValid()) {
        this.signedIn.set(true);
        return;
      }
      this.workingStep.set("account");
      const country = this.selectedCountry();
      const rawPhone = this.phone().trim();
      const phone = rawPhone ? nationalPhone(rawPhone, country.dialCode) : "";
      const email = this.contact().trim();
      const registrationPayload = __spreadValues(__spreadValues({
        projectFlow: yield this._onboardingFlowId(),
        // The project flow requires a name; the form keeps it optional, so fall back to the phone.
        fullName: this.personName() || `Cliente ${phone || this.plate()}`
      }, email ? { email } : {}), phone ? { phone, countryCode: country.dialCode } : {});
      const created = yield firstValueFrom(this._verifik.createAppRegistration(environment.plateReportProjectId, registrationPayload));
      const data = created?.data ?? created;
      const registrationToken = data?.token || data?.accessToken;
      const registrationId = data?.appRegistration?._id || data?.appRegistration?.id;
      if (!registrationToken || !registrationId)
        throw new Error("account");
      const synced = yield firstValueFrom(this._verifik.syncAppRegistration(registrationToken, registrationId, {
        step: "skipKYC",
        status: "COMPLETED_WITHOUT_KYC"
      }));
      const completedToken = synced?.data?.token || synced?.token;
      if (!completedToken)
        throw new Error("account");
      const login = yield firstValueFrom(this._auth.simulateProjectLogin(completedToken, "onboarding"));
      const sessionToken = login?.data?.accessToken || login?.accessToken || completedToken;
      this._auth.accessToken = sessionToken;
      try {
        yield firstValueFrom(this._users.get());
      } catch {
      }
      this.signedIn.set(this._session.isTokenValid());
    });
  }
  /** App registration only accepts the onboarding flow, not the login flow. */
  _onboardingFlowId() {
    return __async(this, null, function* () {
      try {
        const project = yield firstValueFrom(this._verifik.getProject(environment.plateReportProjectId));
        const flows = project?.data?.projectFlows ?? project?.projectFlows ?? [];
        const onboarding = flows.find((flow) => flow.type === "onboarding" && flow.status === "active");
        if (onboarding?._id)
          return onboarding._id;
      } catch {
      }
      return environment.plateReportFlowId;
    });
  }
  _waitForCreditsAfterPayment() {
    return __async(this, null, function* () {
      for (let attempt = 1; attempt <= POST_PAYMENT_CREDIT_ATTEMPTS; attempt++) {
        try {
          yield firstValueFrom(this._auth.refreshSession());
        } catch {
        }
        this._credits.refreshBalance();
        if (this._batchId) {
          const quote = yield firstValueFrom(this._batches.getBatchEstimate(this._batchId));
          if (quote.data.sufficientCredits)
            return true;
        }
        if (attempt < POST_PAYMENT_CREDIT_ATTEMPTS)
          yield this._sleep(POST_PAYMENT_CREDIT_RETRY_MS);
        if (this._left)
          return false;
      }
      return false;
    });
  }
  _remember(resume) {
    writePlateReportDraft({
      plate: this.plate(),
      name: this.personName(),
      channel: this.channel(),
      contact: this.contact().trim(),
      phone: this.phone().trim(),
      countryCode: this.countryCode(),
      configId: this._configId || void 0,
      batchId: this._batchId || void 0,
      templateId: this._templateId || void 0,
      paid: this._paid,
      boldOrderId: this._orderId || void 0,
      resume
    });
  }
  _hasUsableRow(batch) {
    return (batch.rows ?? []).some((row) => row.status === "completed" || row.status === "partial" || row.results && Object.keys(row.results).length > 0);
  }
  _isTerminal(status) {
    return status === "completed" || status === "failed" || status === "cancelled";
  }
  _showError(key, error) {
    if (this._errorMessage(error) === "timeout") {
      this.errorKey.set("plateReport.timeout");
      this.errorDetail.set("");
      return;
    }
    this.errorKey.set(key);
    this.errorDetail.set(this._errorMessage(error));
  }
  _errorMessage(error) {
    const body = error?.error;
    return body?.message || error?.message || "";
  }
  _errorCode(error) {
    return error?.error?.code ?? "";
  }
  _pdfBlob(buffer) {
    const binary = atob(buffer);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index++)
      bytes[index] = binary.charCodeAt(index);
    return new Blob([bytes], { type: "application/pdf" });
  }
  _blobToBase64(blob) {
    return __async(this, null, function* () {
      const dataUrl = yield new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result ?? ""));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
      });
      const comma = dataUrl.indexOf(",");
      return comma >= 0 ? dataUrl.slice(comma + 1) : "";
    });
  }
  _sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  static {
    this.\u0275fac = function PlateReportComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PlateReportComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlateReportComponent, selectors: [["plate-report"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "plate-report"], [1, "steps"], [1, "steps__item", 3, "is-current", "is-done"], [1, "plate-report__card"], [1, "hero"], ["aria-hidden", "true", 1, "hero__mark"], [1, "hero__copy"], [1, "plate-report__kicker"], ["role", "status", 1, "plate-report__bold-banner", 3, "plate-report__bold-banner--confirming", "plate-report__bold-banner--approved", "plate-report__bold-banner--pending", "plate-report__bold-banner--failed", "plate-report__bold-banner--neutral"], [1, "stage"], [1, "phase"], ["role", "status", 1, "phase", "plate-report__status"], [1, "phase", "ready"], [1, "steps__item"], ["aria-hidden", "true", 1, "steps__dot"], [1, "steps__label"], ["role", "status", 1, "plate-report__bold-banner"], ["aria-hidden", "true", 1, "plate-report__bold-mark"], ["diameter", "18"], [1, "plate-report__bold-icon"], [1, "plate-report__bold-copy"], [1, "plate-report__bold-text"], [1, "plate-report__bold-actions"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "plate-report__bold-btn", 3, "disabled"], ["mat-stroked-button", "", "type", "button", 1, "plate-report__bold-btn", 3, "disabled"], ["mat-button", "", "type", "button", 1, "plate-report__bold-btn", "plate-report__bold-btn--quiet"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "plate-report__bold-btn", 3, "click", "disabled"], ["diameter", "16"], ["mat-stroked-button", "", "type", "button", 1, "plate-report__bold-btn", 3, "click", "disabled"], ["mat-button", "", "type", "button", 1, "plate-report__bold-btn", "plate-report__bold-btn--quiet", 3, "click"], [1, "plate-report__lead"], ["aria-hidden", "true", 1, "perks"], [1, "plate-report__note"], [1, "plate-report__note", "plate-report__note--ok"], [1, "plate-report__note", "plate-report__note--resume"], [3, "ngSubmit"], [1, "plate-report__field", "plate-report__field--plate"], [1, "plate"], [1, "plate__tag"], ["name", "plate", "autocomplete", "off", "autocapitalize", "characters", "required", "", 3, "ngModelChange", "ngModel", "placeholder", "disabled"], [1, "plate-report__field"], ["id", "plate-phone-label"], [1, "combo"], [1, "combo__country"], ["aria-hidden", "true", 1, "combo__current"], ["name", "country", 3, "ngModelChange", "ngModel", "disabled"], [3, "value"], ["name", "phone", "type", "tel", "inputmode", "tel", "autocomplete", "tel", "required", "", 3, "ngModelChange", "ngModel", "placeholder", "disabled"], [1, "plate-report__field", "plate-report__field--quiet"], ["name", "name", "autocomplete", "name", 3, "ngModelChange", "ngModel", "placeholder", "disabled"], ["role", "alert", 1, "plate-report__error"], ["mat-flat-button", "", "color", "primary", "type", "submit", 1, "plate-report__submit", 3, "disabled"], ["aria-hidden", "true"], [1, "plate-report__signin"], ["mat-button", "", "color", "primary", "type", "button", 3, "click", "disabled"], ["aria-hidden", "true", 1, "orbit"], [1, "orbit__ring"], [1, "timeline"], [1, "timeline__item", 3, "is-done", "is-current"], [1, "timeline__item"], ["aria-hidden", "true", 1, "timeline__dot"], [1, "timeline__pulse"], [1, "summary"], [1, "summary__plate"], [1, "summary__price"], [1, "summary__loading"], ["role", "radiogroup", 1, "plate-report__currency"], ["type", "button", "role", "radio", 1, "plate-report__currency-option", 3, "is-active", "disabled"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "plate-report__submit", 3, "disabled"], ["mat-button", "", "type", "button", 1, "plate-report__back", 3, "click", "disabled"], [1, "plate-report__hint"], ["type", "button", "role", "radio", 1, "plate-report__currency-option", 3, "click", "disabled"], [1, "plate-report__currency-code"], [1, "plate-report__currency-text"], ["aria-hidden", "true", 1, "radio"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "plate-report__submit", 3, "click", "disabled"], ["aria-hidden", "true", 1, "success"], [1, "ready__plate"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "plate-report__submit", 3, "click"], [1, "email-box"], ["type", "email", "inputmode", "email", "autocomplete", "email", 3, "ngModelChange", "ngModel", "placeholder", "disabled"], ["mat-stroked-button", "", "type", "button", 1, "plate-report__submit", "plate-report__submit--quiet", 3, "click", "disabled"], ["mat-button", "", "type", "button", 1, "plate-report__back", 3, "click"]], template: function PlateReportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, PlateReportComponent_ng_container_0_Template, 20, 10, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      \u0275NgNoValidate,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      NgModel,
      NgForm,
      RouterModule,
      MatButtonModule,
      MatButton,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      TranslocoModule,
      TranslocoDirective
    ], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n  min-height: 100dvh;\n  color: rgb(15, 23, 42);\n  background:\n    radial-gradient(\n      720px 320px at 50% -8%,\n      rgba(37, 99, 235, 0.16),\n      transparent 60%),\n    linear-gradient(\n      180deg,\n      rgb(248, 250, 252) 0%,\n      rgb(241, 245, 249) 100%);\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color: rgb(226, 232, 240);\n  background:\n    radial-gradient(\n      720px 320px at 50% -8%,\n      rgba(59, 130, 246, 0.22),\n      transparent 60%),\n    linear-gradient(\n      180deg,\n      rgb(15, 23, 42) 0%,\n      rgb(2, 6, 23) 100%);\n}\n.plate-report[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  width: 100%;\n  max-width: 34rem;\n  margin: 0 auto;\n  padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right)) max(3rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));\n}\n.steps[_ngcontent-%COMP%] {\n  --step: 0;\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  margin: 0 0 1rem;\n  padding: 0;\n  list-style: none;\n}\n.steps[_ngcontent-%COMP%]::before, \n.steps[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 0.95rem;\n  left: 16%;\n  height: 2px;\n  border-radius: 999px;\n}\n.steps[_ngcontent-%COMP%]::before {\n  right: 16%;\n  background: rgba(148, 163, 184, 0.45);\n}\n.steps[_ngcontent-%COMP%]::after {\n  width: calc(68% * var(--step) / 2);\n  background: rgb(37, 99, 235);\n  transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.steps__item[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.4rem;\n  color: rgb(100, 116, 139);\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.steps__dot[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.9rem;\n  height: 1.9rem;\n  border-radius: 999px;\n  border: 2px solid rgb(203, 213, 225);\n  background: #fff;\n  color: rgb(100, 116, 139);\n  font-size: 0.8rem;\n  transition:\n    background 0.3s ease,\n    border-color 0.3s ease,\n    color 0.3s ease,\n    transform 0.3s ease;\n}\n.steps__dot[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.steps__item.is-current[_ngcontent-%COMP%]   .steps__dot[_ngcontent-%COMP%], \n.steps__item.is-done[_ngcontent-%COMP%]   .steps__dot[_ngcontent-%COMP%] {\n  border-color: rgb(37, 99, 235);\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.steps__item.is-current[_ngcontent-%COMP%]   .steps__dot[_ngcontent-%COMP%] {\n  transform: scale(1.08);\n  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.16);\n}\n.steps__item.is-current[_ngcontent-%COMP%], \n.steps__item.is-done[_ngcontent-%COMP%] {\n  color: rgb(30, 64, 175);\n}\n.plate-report__card[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid rgba(15, 23, 42, 0.06);\n  border-radius: 1.5rem;\n  padding: 1.35rem 1.2rem 1.5rem;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 22px 50px rgba(15, 23, 42, 0.07);\n}\n.hero[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  margin-bottom: 0.35rem;\n}\n.hero__mark[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.75rem;\n  height: 2.75rem;\n  flex-shrink: 0;\n  border-radius: 0.9rem;\n  background:\n    linear-gradient(\n      160deg,\n      rgb(37, 99, 235),\n      rgb(29, 78, 216));\n  color: #fff;\n  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.28);\n}\n.hero__mark[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.45rem;\n  height: 1.45rem;\n  font-size: 1.45rem;\n}\n.plate-report__kicker[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.7rem;\n  font-weight: 750;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: rgb(37, 99, 235);\n}\nh1[_ngcontent-%COMP%], \nh2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.55rem;\n  line-height: 1.15;\n  font-weight: 680;\n  letter-spacing: -0.02em;\n}\nh2[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n}\n.plate-report__lead[_ngcontent-%COMP%] {\n  margin: 0.7rem 0 1rem;\n  color: rgb(71, 85, 105);\n  line-height: 1.5;\n}\n.perks[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  margin: 0 0 1.1rem;\n  padding: 0;\n  list-style: none;\n}\n.perks[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  padding: 0.3rem 0.6rem 0.3rem 0.4rem;\n  border-radius: 999px;\n  background: rgb(241, 245, 249);\n  color: rgb(51, 65, 85);\n  font-size: 0.75rem;\n  font-weight: 650;\n}\n.perks[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n  color: rgb(37, 99, 235);\n}\n.stage[_ngcontent-%COMP%]    > .phase[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_rise 0.42s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.plate-report__note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  margin: 0 0 0.85rem;\n  padding: 0.7rem 0.8rem;\n  border-radius: 0.85rem;\n  background: rgb(239, 246, 255);\n  color: rgb(30, 64, 175);\n  line-height: 1.45;\n  font-size: 0.88rem;\n}\n.plate-report__note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.15rem;\n  height: 1.15rem;\n  margin-top: 0.05rem;\n  font-size: 1.15rem;\n  flex-shrink: 0;\n}\n.plate-report__note--resume[_ngcontent-%COMP%] {\n  background: rgb(255, 251, 235);\n  color: rgb(146, 64, 14);\n}\n.plate-report__note--ok[_ngcontent-%COMP%] {\n  background: rgb(236, 253, 245);\n  color: rgb(6, 78, 59);\n}\n.plate-report__bold-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n  margin: 0.85rem 0 1rem;\n  padding: 0.85rem 0.9rem;\n  border-radius: 1rem;\n  border: 1px solid transparent;\n  line-height: 1.45;\n  animation: _ngcontent-%COMP%_rise 0.35s ease;\n}\n.plate-report__bold-mark[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2rem;\n  height: 2rem;\n  flex-shrink: 0;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.7);\n}\n.plate-report__bold-banner--confirming[_ngcontent-%COMP%], \n.plate-report__bold-banner--neutral[_ngcontent-%COMP%] {\n  border-color: rgb(226, 232, 240);\n  background: rgb(248, 250, 252);\n  color: rgb(51, 65, 85);\n}\n.plate-report__bold-banner--approved[_ngcontent-%COMP%] {\n  border-color: rgb(167, 243, 208);\n  background: rgb(236, 253, 245);\n  color: rgb(6, 78, 59);\n}\n.plate-report__bold-banner--pending[_ngcontent-%COMP%] {\n  border-color: rgb(253, 230, 138);\n  background: rgb(255, 251, 235);\n  color: rgb(146, 64, 14);\n}\n.plate-report__bold-banner--failed[_ngcontent-%COMP%] {\n  border-color: rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(153, 27, 27);\n}\n.plate-report__bold-icon[_ngcontent-%COMP%] {\n  width: 1.2rem;\n  height: 1.2rem;\n  font-size: 1.2rem;\n}\n.plate-report__bold-copy[_ngcontent-%COMP%] {\n  min-width: 0;\n  flex: 1;\n}\n.plate-report__bold-text[_ngcontent-%COMP%] {\n  margin: 0.15rem 0 0;\n  font-size: 0.875rem;\n}\n.plate-report__bold-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n  margin-top: 0.65rem;\n}\n.plate-report__bold-btn[_ngcontent-%COMP%] {\n  min-height: 2.25rem !important;\n  border-radius: 0.7rem !important;\n  font-size: 0.8125rem !important;\n}\n.plate-report__bold-btn--quiet[_ngcontent-%COMP%] {\n  opacity: 0.85;\n}\n.plate-report__field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n  margin-bottom: 0.95rem;\n  font-weight: 650;\n  font-size: 0.88rem;\n}\n.plate-report__field[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-weight: 550;\n  color: rgb(100, 116, 139);\n}\n.plate-report__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.plate-report__field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  min-height: 3rem;\n  border-radius: 0.9rem;\n  border: 1.5px solid rgb(226, 232, 240);\n  padding: 0 0.9rem;\n  font: inherit;\n  font-weight: 550;\n  background: #fff;\n  color: inherit;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.plate-report__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.plate-report__field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.14);\n}\n.plate-report__field.is-invalid[_ngcontent-%COMP%]   .plate[_ngcontent-%COMP%], \n.plate-report__field.is-invalid[_ngcontent-%COMP%]   .combo[_ngcontent-%COMP%], \n.plate-report__field.is-invalid[_ngcontent-%COMP%]    > input[_ngcontent-%COMP%] {\n  border-color: rgb(225, 29, 72);\n  box-shadow: 0 0 0 4px rgba(225, 29, 72, 0.12);\n}\n.plate[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: stretch;\n  min-height: 4.1rem;\n  overflow: hidden;\n  border: 2px solid rgb(30, 41, 59);\n  border-radius: 0.85rem;\n  background: #fff;\n  transition:\n    border-color 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.plate.is-co[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      180deg,\n      #ffe56a 0%,\n      #f5c400 100%);\n}\n.plate[_ngcontent-%COMP%]:focus-within {\n  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.16);\n  transform: translateY(-1px);\n}\n.plate__tag[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 3.15rem;\n  padding: 0 0.4rem;\n  background: rgb(30, 41, 59);\n  color: #fff;\n  font-size: 0.95rem;\n  font-weight: 750;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.plate[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  border: 0 !important;\n  box-shadow: none !important;\n  background: transparent !important;\n  text-align: center;\n  font-size: 1.55rem;\n  font-weight: 750;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n}\n.plate[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  box-shadow: none !important;\n}\n.plate-report__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, \n.combo[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(148, 163, 184);\n}\n.plate[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: rgba(15, 23, 42, 0.38);\n}\n.combo[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 3.15rem;\n  overflow: hidden;\n  border: 1.5px solid rgb(226, 232, 240);\n  border-radius: 0.9rem;\n  background: #fff;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.combo[_ngcontent-%COMP%]:focus-within {\n  border-color: rgb(37, 99, 235);\n  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.14);\n}\n.combo__country[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  flex: 0 0 5.6rem;\n  border-right: 1px solid rgb(226, 232, 240);\n  background: rgb(248, 250, 252);\n}\n.combo__current[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.05rem;\n  padding-left: 0.85rem;\n  font-weight: 750;\n  letter-spacing: 0.01em;\n  pointer-events: none;\n}\n.combo__current[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: rgb(100, 116, 139);\n}\n.combo__country[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  opacity: 0;\n  cursor: pointer;\n  border: 0;\n}\n.combo[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  border: 0;\n  border-radius: 0;\n  box-shadow: none;\n  background: transparent;\n}\n.combo[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.combo[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  box-shadow: none;\n}\n.plate-report__submit[_ngcontent-%COMP%] {\n  display: inline-flex !important;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  width: 100%;\n  min-height: 3.15rem;\n  margin-top: 0.25rem;\n  border-radius: 0.95rem !important;\n  font-weight: 680;\n  letter-spacing: 0.01em;\n  transition: transform 0.18s ease, box-shadow 0.18s ease !important;\n}\n.plate-report__submit[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n}\n.plate-report__submit[_ngcontent-%COMP%]:not(:disabled):hover {\n  transform: translateY(-1px);\n  box-shadow: 0 10px 22px rgba(37, 99, 235, 0.28);\n}\n.plate-report__submit--quiet[_ngcontent-%COMP%]:not(:disabled):hover {\n  box-shadow: none;\n}\n.plate-report__signin[_ngcontent-%COMP%], \n.plate-report__back[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.15rem;\n  width: 100%;\n  margin: 0.7rem 0 0;\n  color: rgb(71, 85, 105);\n  font-size: 0.88rem;\n}\n.plate-report__back[_ngcontent-%COMP%] {\n  min-height: 2.4rem;\n}\n.plate-report__currency[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.55rem;\n  margin-bottom: 0.95rem;\n}\n.plate-report__currency-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  min-height: 3.7rem;\n  padding: 0.65rem 0.85rem;\n  border-radius: 1rem;\n  border: 1.5px solid rgb(226, 232, 240);\n  background: #fff;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.plate-report__currency-option[_ngcontent-%COMP%]:not(:disabled):hover {\n  transform: translateY(-1px);\n}\n.plate-report__currency-option.is-active[_ngcontent-%COMP%] {\n  border-color: rgb(37, 99, 235);\n  background: rgb(239, 246, 255);\n  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);\n}\n.plate-report__currency-option[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.plate-report__currency-code[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 3.1rem;\n  height: 2.05rem;\n  border-radius: 0.55rem;\n  background: rgb(241, 245, 249);\n  color: rgb(15, 23, 42);\n  font-size: 0.82rem;\n  font-weight: 750;\n}\n.plate-report__currency-option.is-active[_ngcontent-%COMP%]   .plate-report__currency-code[_ngcontent-%COMP%] {\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.plate-report__currency-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n}\n.plate-report__currency-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: rgb(100, 116, 139);\n  font-size: 0.78rem;\n}\n.radio[_ngcontent-%COMP%] {\n  width: 1.05rem;\n  height: 1.05rem;\n  flex-shrink: 0;\n  border: 2px solid rgb(203, 213, 225);\n  border-radius: 999px;\n  background: #fff;\n}\n.plate-report__currency-option.is-active[_ngcontent-%COMP%]   .radio[_ngcontent-%COMP%] {\n  border-color: rgb(37, 99, 235);\n  box-shadow: inset 0 0 0 3px #fff;\n  background: rgb(37, 99, 235);\n}\n.summary[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  margin: 0 0 1rem;\n  padding: 0.9rem 1rem;\n  border-radius: 1rem;\n  background: rgb(248, 250, 252);\n  border: 1px solid rgb(226, 232, 240);\n}\n.summary__plate[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], \n.summary__price[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  color: rgb(100, 116, 139);\n  font-size: 0.75rem;\n  font-weight: 650;\n}\n.summary__plate[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.1rem;\n  font-size: 1.25rem;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.summary__price[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.summary__price[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  letter-spacing: -0.02em;\n}\n.summary__loading[_ngcontent-%COMP%] {\n  color: rgb(100, 116, 139);\n  font-size: 0.85rem;\n}\n.plate-report__hint[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.4rem;\n  margin: 0.7rem 0 0;\n  font-size: 0.78rem;\n  line-height: 1.45;\n  color: rgb(100, 116, 139);\n}\n.plate-report__hint[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.95rem;\n  height: 0.95rem;\n  margin-top: 0.05rem;\n  font-size: 0.95rem;\n  flex-shrink: 0;\n}\n.plate-report__error[_ngcontent-%COMP%] {\n  margin: 0 0 0.8rem;\n  padding: 0.65rem 0.75rem;\n  border-radius: 0.75rem;\n  background: rgb(255, 241, 242);\n  color: rgb(190, 18, 60);\n  line-height: 1.4;\n  animation: _ngcontent-%COMP%_shake 0.4s ease;\n}\n.plate-report__error[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.2rem;\n  font-size: 0.85rem;\n}\n.plate-report__status[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 0.75rem 0 0.4rem;\n  text-align: center;\n}\n.plate-report__status[_ngcontent-%COMP%]   .plate-report__lead[_ngcontent-%COMP%] {\n  margin-top: 0.35rem;\n}\n.orbit[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  place-items: center;\n  width: 4.6rem;\n  height: 4.6rem;\n  margin-bottom: 0.85rem;\n  color: rgb(37, 99, 235);\n}\n.orbit__ring[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  border-radius: 999px;\n  border: 3px solid rgba(37, 99, 235, 0.16);\n  border-top-color: rgb(37, 99, 235);\n  animation: _ngcontent-%COMP%_spin 0.9s linear infinite;\n}\n.orbit[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.7rem;\n  height: 1.7rem;\n  font-size: 1.7rem;\n  animation: _ngcontent-%COMP%_pulse 1.6s ease-in-out infinite;\n}\n.timeline[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.4rem;\n  width: 100%;\n  margin: 0.4rem 0 0;\n  padding: 0;\n  list-style: none;\n}\n.timeline__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.4rem;\n  color: rgb(148, 163, 184);\n  font-size: 0.78rem;\n  font-weight: 650;\n  animation: _ngcontent-%COMP%_rise 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n.timeline__item[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.08s;\n}\n.timeline__item[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.16s;\n}\n.timeline__dot[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border-radius: 999px;\n  border: 2px solid rgb(203, 213, 225);\n  background: #fff;\n}\n.timeline__dot[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.85rem;\n  height: 0.85rem;\n  font-size: 0.85rem;\n}\n.timeline__item.is-done[_ngcontent-%COMP%], \n.timeline__item.is-current[_ngcontent-%COMP%] {\n  color: rgb(30, 64, 175);\n}\n.timeline__item.is-done[_ngcontent-%COMP%]   .timeline__dot[_ngcontent-%COMP%], \n.timeline__item.is-current[_ngcontent-%COMP%]   .timeline__dot[_ngcontent-%COMP%] {\n  border-color: rgb(37, 99, 235);\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.timeline__pulse[_ngcontent-%COMP%] {\n  width: 0.4rem;\n  height: 0.4rem;\n  border-radius: 999px;\n  background: #fff;\n  animation: _ngcontent-%COMP%_pulse 1.1s ease-in-out infinite;\n}\n.ready[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n}\n.ready[_ngcontent-%COMP%]   .plate-report__lead[_ngcontent-%COMP%], \n.ready[_ngcontent-%COMP%]   .plate-report__note[_ngcontent-%COMP%], \n.ready[_ngcontent-%COMP%]   .plate-report__error[_ngcontent-%COMP%], \n.ready[_ngcontent-%COMP%]   .plate-report__submit[_ngcontent-%COMP%], \n.ready[_ngcontent-%COMP%]   .email-box[_ngcontent-%COMP%] {\n  width: 100%;\n  text-align: left;\n}\n.ready[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.ready[_ngcontent-%COMP%]   .plate-report__lead[_ngcontent-%COMP%], \n.ready__plate[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.success[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 4rem;\n  height: 4rem;\n  margin-bottom: 0.8rem;\n  border-radius: 999px;\n  background: rgb(16, 185, 129);\n  color: #fff;\n  box-shadow: 0 12px 28px rgba(16, 185, 129, 0.32);\n  animation: _ngcontent-%COMP%_pop 0.5s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.success[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 2rem;\n  height: 2rem;\n  font-size: 2rem;\n}\n.ready__plate[_ngcontent-%COMP%] {\n  margin: -0.35rem 0 1rem;\n  padding: 0.35rem 0.85rem;\n  border-radius: 0.6rem;\n  background:\n    linear-gradient(\n      180deg,\n      #ffe56a 0%,\n      #f5c400 100%);\n  color: rgb(15, 23, 42);\n  font-size: 1.15rem;\n  font-weight: 750;\n  letter-spacing: 0.16em;\n}\n.email-box[_ngcontent-%COMP%] {\n  margin-top: 1.1rem;\n  padding: 0.95rem 0.9rem 1rem;\n  border-radius: 1rem;\n  background: rgb(248, 250, 252);\n  border: 1px solid rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .plate-report__card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__card[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .combo[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .combo[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .plate-report__currency-option[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__currency-option[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .steps__dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .steps__dot[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .timeline__dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .timeline__dot[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .plate-report__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .plate-report__field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background: rgb(15, 23, 42);\n  border-color: rgba(148, 163, 184, 0.28);\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .plate-report__lead[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__lead[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .plate-report__hint[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__hint[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .steps__item[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .steps__item[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .plate-report__signin[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__signin[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .plate-report__currency-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__currency-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .summary__plate[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .summary__plate[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .summary__price[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .summary__price[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .steps__item.is-current[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .steps__item.is-current[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .steps__item.is-done[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .steps__item.is-done[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .timeline__item.is-current[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .timeline__item.is-current[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .timeline__item.is-done[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .timeline__item.is-done[_ngcontent-%COMP%] {\n  color: rgb(191, 219, 254);\n}\n.dark[_nghost-%COMP%]   .perks[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .perks[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .summary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .summary[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .email-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .email-box[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .combo__country[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .combo__country[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .plate-report__currency-code[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__currency-code[_ngcontent-%COMP%] {\n  background: rgba(30, 41, 59, 0.85);\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .plate-report__note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__note[_ngcontent-%COMP%] {\n  background: rgba(30, 58, 138, 0.35);\n  color: rgb(191, 219, 254);\n}\n.dark[_nghost-%COMP%]   .plate-report__note--resume[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__note--resume[_ngcontent-%COMP%] {\n  background: rgba(120, 53, 15, 0.4);\n  color: rgb(253, 230, 138);\n}\n.dark[_nghost-%COMP%]   .plate-report__note--ok[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__note--ok[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .plate-report__bold-banner--approved[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__bold-banner--approved[_ngcontent-%COMP%] {\n  background: rgba(6, 78, 59, 0.4);\n  color: rgb(167, 243, 208);\n  border-color: rgb(6, 95, 70);\n}\n.dark[_nghost-%COMP%]   .plate-report__bold-banner--confirming[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__bold-banner--confirming[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .plate-report__bold-banner--neutral[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__bold-banner--neutral[_ngcontent-%COMP%] {\n  border-color: rgb(71, 85, 105);\n  background: rgba(30, 41, 59, 0.7);\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .plate-report__bold-banner--pending[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__bold-banner--pending[_ngcontent-%COMP%] {\n  border-color: rgb(180, 83, 9);\n  background: rgba(120, 53, 15, 0.4);\n  color: rgb(253, 230, 138);\n}\n.dark[_nghost-%COMP%]   .plate-report__bold-banner--failed[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__bold-banner--failed[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .plate-report__error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__error[_ngcontent-%COMP%] {\n  border-color: rgb(185, 28, 28);\n  background: rgba(127, 29, 29, 0.4);\n  color: rgb(254, 202, 202);\n}\n.dark[_nghost-%COMP%]   .plate-report__currency-option.is-active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__currency-option.is-active[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.2);\n}\n.dark[_nghost-%COMP%]   .plate.is-co[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate.is-co[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .ready__plate[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .ready__plate[_ngcontent-%COMP%] {\n  color: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .plate-report__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, .dark   [_nghost-%COMP%]   .plate-report__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, \n.dark[_nghost-%COMP%]   .combo[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, .dark   [_nghost-%COMP%]   .combo[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: rgba(226, 232, 240, 0.38);\n}\n.dark[_nghost-%COMP%]   .plate-report__bold-mark[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .plate-report__bold-mark[_ngcontent-%COMP%] {\n  background: rgba(15, 23, 42, 0.45);\n}\n@keyframes _ngcontent-%COMP%_rise {\n  from {\n    opacity: 0;\n    transform: translateY(12px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    transform: scale(1);\n    opacity: 1;\n  }\n  50% {\n    transform: scale(0.86);\n    opacity: 0.7;\n  }\n}\n@keyframes _ngcontent-%COMP%_pop {\n  0% {\n    opacity: 0;\n    transform: scale(0.55);\n  }\n  70% {\n    transform: scale(1.08);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_shake {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  25% {\n    transform: translateX(-3px);\n  }\n  75% {\n    transform: translateX(3px);\n  }\n}\n@media (max-width: 479px) {\n  .steps__label[_ngcontent-%COMP%] {\n    font-size: 0.62rem;\n    line-height: 1.15;\n    max-width: 5.5rem;\n    text-align: center;\n  }\n  h1[_ngcontent-%COMP%] {\n    font-size: 1.35rem;\n  }\n  .plate-report__card[_ngcontent-%COMP%] {\n    padding: 1.1rem 1rem 1.25rem;\n    border-radius: 1.15rem;\n  }\n  .combo__country[_ngcontent-%COMP%] {\n    flex: 0 0 4.75rem;\n  }\n  .plate-report__currency-option[_ngcontent-%COMP%] {\n    padding: 0.65rem 0.75rem;\n  }\n  .email-box[_ngcontent-%COMP%] {\n    gap: 0.65rem;\n  }\n  .orbit[_ngcontent-%COMP%] {\n    transform: scale(0.92);\n    transform-origin: center top;\n  }\n}\n@media (min-width: 720px) {\n  .plate-report[_ngcontent-%COMP%] {\n    padding-top: 2.25rem;\n  }\n  .plate-report__card[_ngcontent-%COMP%] {\n    padding: 1.7rem 1.6rem 1.7rem;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .stage[_ngcontent-%COMP%]    > .phase[_ngcontent-%COMP%], \n   .steps[_ngcontent-%COMP%]::after, \n   .steps__dot[_ngcontent-%COMP%], \n   .orbit__ring[_ngcontent-%COMP%], \n   .orbit[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n   .timeline__item[_ngcontent-%COMP%], \n   .timeline__pulse[_ngcontent-%COMP%], \n   .success[_ngcontent-%COMP%], \n   .plate-report__error[_ngcontent-%COMP%], \n   .plate-report__submit[_ngcontent-%COMP%], \n   .plate-report__bold-banner[_ngcontent-%COMP%] {\n    animation: none;\n    transition: none;\n  }\n}\n/*# sourceMappingURL=plate-report.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlateReportComponent, [{
    type: Component,
    args: [{ selector: "plate-report", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      TranslocoModule
    ], template: `<ng-container *transloco="let t">
    <section class="plate-report">
        <ol class="steps" [attr.aria-label]="t('plateReport.stepsLabel')" [style.--step]="flowStep()">
            @for (step of flowSteps; track step.index) {
                <li
                    class="steps__item"
                    [class.is-current]="flowStep() === step.index"
                    [class.is-done]="flowStep() > step.index"
                >
                    <span class="steps__dot" aria-hidden="true">
                        @if (flowStep() > step.index) {
                            <mat-icon>check</mat-icon>
                        } @else {
                            {{ step.index + 1 }}
                        }
                    </span>
                    <span class="steps__label">{{ t(step.labelKey) }}</span>
                </li>
            }
        </ol>

        <div class="plate-report__card">
            <header class="hero">
                <span class="hero__mark" aria-hidden="true">
                    <mat-icon>directions_car</mat-icon>
                </span>
                <div class="hero__copy">
                    @if (brandTitle) {
                        <p class="plate-report__kicker">{{ brandTitle }}</p>
                    }
                    <h1>{{ t('plateReport.title') }}</h1>
                </div>
            </header>

            @if (showBoldBanner() && boldReturnState(); as boldState) {
                <div
                    class="plate-report__bold-banner"
                    [class.plate-report__bold-banner--confirming]="boldState === 'confirming'"
                    [class.plate-report__bold-banner--approved]="boldState === 'approved'"
                    [class.plate-report__bold-banner--pending]="boldState === 'pending'"
                    [class.plate-report__bold-banner--failed]="boldState === 'failed'"
                    [class.plate-report__bold-banner--neutral]="
                        boldState === 'abandoned' || boldState === 'unknown'
                    "
                    role="status"
                >
                    <span class="plate-report__bold-mark" aria-hidden="true">
                        @if (boldState === 'confirming') {
                            <mat-spinner diameter="18"></mat-spinner>
                        } @else {
                            <mat-icon class="plate-report__bold-icon">{{ boldReturnIcon(boldState) }}</mat-icon>
                        }
                    </span>
                    <div class="plate-report__bold-copy">
                        <p class="plate-report__bold-text">{{ t('plateReport.bold.return.' + boldState) }}</p>
                        <div class="plate-report__bold-actions">
                            @if (boldState === 'approved' || reportPaid()) {
                                <button
                                    mat-flat-button
                                    color="primary"
                                    type="button"
                                    class="plate-report__bold-btn"
                                    (click)="continueAfterPayment()"
                                    [disabled]="busy()"
                                >
                                    @if (busy()) {
                                        <mat-spinner diameter="16"></mat-spinner>
                                    }
                                    {{ t('plateReport.bold.return.continue') }}
                                </button>
                            }
                            @if (boldState === 'pending' || boldState === 'unknown') {
                                <button
                                    mat-stroked-button
                                    type="button"
                                    class="plate-report__bold-btn"
                                    (click)="checkPayment()"
                                    [disabled]="busy() || !orderIdForCheck()"
                                >
                                    {{ t('plateReport.bold.return.check') }}
                                </button>
                            }
                            @if (boldState !== 'confirming') {
                                <button
                                    mat-button
                                    type="button"
                                    class="plate-report__bold-btn plate-report__bold-btn--quiet"
                                    (click)="dismissBoldReturnNotice()"
                                >
                                    {{ t('plateReport.bold.return.dismiss') }}
                                </button>
                            }
                        </div>
                    </div>
                </div>
            }

            <div class="stage">
                @if (phase() === 'form') {
                    <div class="phase">
                        <p class="plate-report__lead">{{ t('plateReport.subtitle') }}</p>

                        <ul class="perks" aria-hidden="true">
                            <li><mat-icon>badge</mat-icon>{{ t('plateReport.perkVehicle') }}</li>
                            <li><mat-icon>gavel</mat-icon>{{ t('plateReport.perkFines') }}</li>
                            <li><mat-icon>verified_user</mat-icon>{{ t('plateReport.perkSoat') }}</li>
                        </ul>

                        @if (signedIn()) {
                            <p class="plate-report__note">
                                <mat-icon aria-hidden="true">how_to_reg</mat-icon>
                                <span>{{ t('plateReport.signedIn') }}</span>
                            </p>
                        }
                        @if (reportPaid() && !plate().trim()) {
                            <p class="plate-report__note plate-report__note--ok">
                                <mat-icon aria-hidden="true">check_circle</mat-icon>
                                <span>{{ t('plateReport.paymentApprovedNeedPlate') }}</span>
                            </p>
                        } @else if (pendingNotice() && !boldReturnState()) {
                            <p class="plate-report__note plate-report__note--resume">
                                <mat-icon aria-hidden="true">schedule</mat-icon>
                                <span>{{ t('plateReport.pendingNotice') }}</span>
                            </p>
                        }

                        <form (ngSubmit)="submitForm()">
                            <label
                                class="plate-report__field plate-report__field--plate"
                                [class.is-invalid]="fieldError() === 'plateReport.plateInvalid'"
                            >
                                <span>{{ t('plateReport.plate') }}</span>
                                <span class="plate" [class.is-co]="countryCode() === 'co'">
                                    <span class="plate__tag">{{ selectedCountry().countryCode }}</span>
                                    <input
                                        [ngModel]="plate()"
                                        (ngModelChange)="plate.set($event)"
                                        name="plate"
                                        autocomplete="off"
                                        autocapitalize="characters"
                                        [placeholder]="t('plateReport.platePlaceholder')"
                                        [disabled]="busy()"
                                        required
                                    />
                                </span>
                            </label>

                            <div class="plate-report__field" [class.is-invalid]="fieldError() === 'plateReport.phoneInvalid'">
                                <span id="plate-phone-label">{{ t('plateReport.phone') }}</span>
                                <div class="combo">
                                    <label class="combo__country">
                                        <span class="combo__current" aria-hidden="true">
                                            {{ selectedCountry().dialCode }}
                                            <mat-icon>expand_more</mat-icon>
                                        </span>
                                        <select
                                            [ngModel]="countryCode()"
                                            (ngModelChange)="countryCode.set($event)"
                                            name="country"
                                            [attr.aria-label]="t('plateReport.country')"
                                            [disabled]="busy()"
                                        >
                                            @for (country of countries; track country.countryCode) {
                                                <option [value]="country.countryCode">
                                                    {{ country.name }} ({{ country.dialCode }})
                                                </option>
                                            }
                                        </select>
                                    </label>
                                    <input
                                        [ngModel]="phone()"
                                        (ngModelChange)="phone.set($event)"
                                        name="phone"
                                        type="tel"
                                        inputmode="tel"
                                        autocomplete="tel"
                                        [attr.aria-labelledby]="'plate-phone-label'"
                                        [placeholder]="t('plateReport.phonePlaceholder')"
                                        [disabled]="busy()"
                                        required
                                    />
                                </div>
                            </div>

                            <label
                                class="plate-report__field plate-report__field--quiet"
                                [class.is-invalid]="fieldError() === 'plateReport.nameInvalid'"
                            >
                                <span>{{ t('plateReport.name') }} <small>({{ t('plateReport.optional') }})</small></span>
                                <input
                                    [ngModel]="personName()"
                                    (ngModelChange)="personName.set($event)"
                                    name="name"
                                    autocomplete="name"
                                    [placeholder]="t('plateReport.namePlaceholder')"
                                    [disabled]="busy()"
                                />
                            </label>

                            @if (fieldError(); as key) {
                                <p class="plate-report__error" role="alert">{{ t(key) }}</p>
                            }
                            @if (errorKey(); as key) {
                                <p class="plate-report__error" role="alert">
                                    {{ t(key) }}
                                    @if (errorDetail()) {
                                        <span>{{ errorDetail() }}</span>
                                    }
                                </p>
                            }

                            <button mat-flat-button color="primary" type="submit" class="plate-report__submit" [disabled]="busy()">
                                @if (busy()) {
                                    <mat-spinner diameter="18"></mat-spinner>
                                }
                                <span>
                                    {{
                                        reportPaid()
                                            ? t('plateReport.continueToReady')
                                            : pendingNotice()
                                              ? t('plateReport.continuePending')
                                              : t('plateReport.continue')
                                    }}
                                </span>
                                @if (!busy()) {
                                    <mat-icon aria-hidden="true">arrow_forward</mat-icon>
                                }
                            </button>

                            @if (!signedIn()) {
                                <p class="plate-report__signin">
                                    {{ needsSignIn() ? t('plateReport.signInHint') : t('plateReport.haveAccount') }}
                                    <button mat-button color="primary" type="button" (click)="signIn()" [disabled]="busy()">
                                        {{ t('plateReport.signIn') }}
                                    </button>
                                </p>
                            }
                        </form>
                    </div>
                }

                @if (phase() === 'working') {
                    <div class="phase plate-report__status" role="status">
                        <div class="orbit" aria-hidden="true">
                            <span class="orbit__ring"></span>
                            <mat-icon>directions_car</mat-icon>
                        </div>
                        <h2>{{ t('plateReport.workingTitle') }}</h2>
                        <p class="plate-report__lead">{{ t(statusKey()) }}</p>

                        @if (showReportTimeline()) {
                            <ol class="timeline">
                                @for (item of reportTimeline; track item.id) {
                                    <li class="timeline__item" [class.is-done]="timelineState(item.id) === 'done'" [class.is-current]="timelineState(item.id) === 'current'">
                                        <span class="timeline__dot" aria-hidden="true">
                                            @if (timelineState(item.id) === 'done') {
                                                <mat-icon>check</mat-icon>
                                            } @else if (timelineState(item.id) === 'current') {
                                                <span class="timeline__pulse"></span>
                                            }
                                        </span>
                                        <span>{{ t(item.labelKey) }}</span>
                                    </li>
                                }
                            </ol>
                        }
                    </div>
                }

                @if (phase() === 'payment') {
                    <div class="phase">
                        <h2>{{ t('plateReport.paymentTitle') }}</h2>
                        <p class="plate-report__lead">{{ t('plateReport.paymentBody') }}</p>

                        <div class="summary">
                            <div class="summary__plate">
                                <span>{{ t('plateReport.plate') }}</span>
                                <strong>{{ plate() || '\u2014' }}</strong>
                            </div>
                            <div class="summary__price">
                                @if (totalLabel()) {
                                    <strong>{{ totalLabel() }}</strong>
                                    <span>{{ t('plateReport.currencyCop') }}</span>
                                } @else if (quoteLoading()) {
                                    <span class="summary__loading">{{ t('addCredits.purchaseDialog.bold.quoteLoading') }}</span>
                                }
                            </div>
                        </div>

                        <div class="plate-report__currency" role="radiogroup" [attr.aria-label]="t('plateReport.currencyLabel')">
                            @for (option of currencyOptions; track option.code) {
                                <button
                                    type="button"
                                    role="radio"
                                    class="plate-report__currency-option"
                                    [class.is-active]="currency() === option.code"
                                    [attr.aria-checked]="currency() === option.code"
                                    [disabled]="option.disabled || busy()"
                                    (click)="selectCurrency(option)"
                                >
                                    <span class="plate-report__currency-code">{{ option.code }}</span>
                                    <span class="plate-report__currency-text">
                                        <strong>{{ t(option.labelKey) }}</strong>
                                        <small>{{ t(option.methodsKey) }}</small>
                                    </span>
                                    <span class="radio" aria-hidden="true"></span>
                                </button>
                            }
                        </div>

                        @if (fxUnavailable()) {
                            <p class="plate-report__error" role="alert">{{ t('plateReport.fxUnavailable') }}</p>
                        }

                        @if (pseOnly()) {
                            <p class="plate-report__note">
                                <mat-icon aria-hidden="true">info</mat-icon>
                                <span>{{ t('addCredits.purchaseDialog.bold.firstPurchasePseNote') }}</span>
                            </p>
                        }

                        @if (errorKey(); as key) {
                            @if (!boldReturnState()) {
                                <p class="plate-report__error" role="alert">{{ t(key) }}</p>
                            }
                        }

                        @if (canShowPayButton()) {
                            <button mat-flat-button color="primary" type="button" class="plate-report__submit" (click)="pay()" [disabled]="!canPay()">
                                @if (busy()) {
                                    <mat-spinner diameter="18"></mat-spinner>
                                }
                                <mat-icon aria-hidden="true">lock</mat-icon>
                                <span>{{ totalLabel() ? t('plateReport.payAmount', { total: totalLabel() }) : t('plateReport.pay') }}</span>
                            </button>
                        }

                        <button mat-button type="button" class="plate-report__back" (click)="backToForm()" [disabled]="busy()">
                            {{ t('plateReport.editData') }}
                        </button>

                        <p class="plate-report__hint">
                            <mat-icon aria-hidden="true">lock</mat-icon>
                            <span>{{ t('plateReport.paymentHint') }}</span>
                        </p>
                        <p class="plate-report__hint">{{ t('plateReport.bold.embeddedHint') }}</p>
                    </div>
                }

                @if (phase() === 'ready') {
                    <div class="phase ready">
                        <div class="success" aria-hidden="true">
                            <mat-icon>check</mat-icon>
                        </div>
                        <h2>{{ t('plateReport.readyTitle') }}</h2>
                        <p class="plate-report__lead">{{ t('plateReport.readyBody') }}</p>
                        @if (plate()) {
                            <p class="ready__plate">{{ plate() }}</p>
                        }

                        @if (reusedReport()) {
                            <p class="plate-report__note">
                                <mat-icon aria-hidden="true">history</mat-icon>
                                <span>{{ t('plateReport.reused') }}</span>
                            </p>
                        } @else if (savedOnAccount()) {
                            <p class="plate-report__note plate-report__note--ok">
                                <mat-icon aria-hidden="true">bookmark_added</mat-icon>
                                <span>{{ t('plateReport.savedNotice') }}</span>
                            </p>
                        }
                        @if (partial()) {
                            <p class="plate-report__note plate-report__note--resume">
                                <mat-icon aria-hidden="true">info</mat-icon>
                                <span>{{ t('plateReport.partial') }}</span>
                            </p>
                        }
                        @if (emailSent()) {
                            <p class="plate-report__note plate-report__note--ok">
                                <mat-icon aria-hidden="true">mark_email_read</mat-icon>
                                <span>{{ t('plateReport.emailSent', { email: deliveryEmail() }) }}</span>
                            </p>
                        }
                        @if (errorKey(); as key) {
                            <p class="plate-report__error" role="alert">{{ t(key) }}</p>
                        }

                        <button mat-flat-button color="primary" type="button" class="plate-report__submit" (click)="download()">
                            <mat-icon aria-hidden="true">download</mat-icon>
                            <span>{{ t('plateReport.download') }}</span>
                        </button>

                        <div class="email-box">
                            <label class="plate-report__field">
                                <span>{{ t('plateReport.sendEmailTo') }}</span>
                                <input
                                    [ngModel]="contact()"
                                    (ngModelChange)="contact.set($event)"
                                    type="email"
                                    inputmode="email"
                                    autocomplete="email"
                                    [placeholder]="t('plateReport.emailPlaceholder')"
                                    [disabled]="busy()"
                                />
                            </label>
                            <button mat-stroked-button type="button" class="plate-report__submit plate-report__submit--quiet" (click)="sendEmail()" [disabled]="busy() || !deliveryEmail()">
                                @if (busy()) {
                                    <mat-spinner diameter="18"></mat-spinner>
                                } @else {
                                    <mat-icon aria-hidden="true">mail</mat-icon>
                                }
                                <span>{{ t('plateReport.sendEmail') }}</span>
                            </button>
                        </div>

                        <button mat-button type="button" class="plate-report__back" (click)="reset()">{{ t('plateReport.newReport') }}</button>
                    </div>
                }
            </div>
        </div>
    </section>
</ng-container>
`, styles: ['/* src/app/modules/plate-report/plate-report.component.scss */\n:host {\n  display: block;\n  min-height: 100vh;\n  min-height: 100dvh;\n  color: rgb(15, 23, 42);\n  background:\n    radial-gradient(\n      720px 320px at 50% -8%,\n      rgba(37, 99, 235, 0.16),\n      transparent 60%),\n    linear-gradient(\n      180deg,\n      rgb(248, 250, 252) 0%,\n      rgb(241, 245, 249) 100%);\n}\n:host-context(.dark) {\n  color: rgb(226, 232, 240);\n  background:\n    radial-gradient(\n      720px 320px at 50% -8%,\n      rgba(59, 130, 246, 0.22),\n      transparent 60%),\n    linear-gradient(\n      180deg,\n      rgb(15, 23, 42) 0%,\n      rgb(2, 6, 23) 100%);\n}\n.plate-report {\n  box-sizing: border-box;\n  width: 100%;\n  max-width: 34rem;\n  margin: 0 auto;\n  padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right)) max(3rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));\n}\n.steps {\n  --step: 0;\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  margin: 0 0 1rem;\n  padding: 0;\n  list-style: none;\n}\n.steps::before,\n.steps::after {\n  content: "";\n  position: absolute;\n  top: 0.95rem;\n  left: 16%;\n  height: 2px;\n  border-radius: 999px;\n}\n.steps::before {\n  right: 16%;\n  background: rgba(148, 163, 184, 0.45);\n}\n.steps::after {\n  width: calc(68% * var(--step) / 2);\n  background: rgb(37, 99, 235);\n  transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.steps__item {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.4rem;\n  color: rgb(100, 116, 139);\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.steps__dot {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.9rem;\n  height: 1.9rem;\n  border-radius: 999px;\n  border: 2px solid rgb(203, 213, 225);\n  background: #fff;\n  color: rgb(100, 116, 139);\n  font-size: 0.8rem;\n  transition:\n    background 0.3s ease,\n    border-color 0.3s ease,\n    color 0.3s ease,\n    transform 0.3s ease;\n}\n.steps__dot mat-icon {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.steps__item.is-current .steps__dot,\n.steps__item.is-done .steps__dot {\n  border-color: rgb(37, 99, 235);\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.steps__item.is-current .steps__dot {\n  transform: scale(1.08);\n  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.16);\n}\n.steps__item.is-current,\n.steps__item.is-done {\n  color: rgb(30, 64, 175);\n}\n.plate-report__card {\n  background: #fff;\n  border: 1px solid rgba(15, 23, 42, 0.06);\n  border-radius: 1.5rem;\n  padding: 1.35rem 1.2rem 1.5rem;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 22px 50px rgba(15, 23, 42, 0.07);\n}\n.hero {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  margin-bottom: 0.35rem;\n}\n.hero__mark {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.75rem;\n  height: 2.75rem;\n  flex-shrink: 0;\n  border-radius: 0.9rem;\n  background:\n    linear-gradient(\n      160deg,\n      rgb(37, 99, 235),\n      rgb(29, 78, 216));\n  color: #fff;\n  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.28);\n}\n.hero__mark mat-icon {\n  width: 1.45rem;\n  height: 1.45rem;\n  font-size: 1.45rem;\n}\n.plate-report__kicker {\n  margin: 0;\n  font-size: 0.7rem;\n  font-weight: 750;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: rgb(37, 99, 235);\n}\nh1,\nh2 {\n  margin: 0;\n  font-size: 1.55rem;\n  line-height: 1.15;\n  font-weight: 680;\n  letter-spacing: -0.02em;\n}\nh2 {\n  font-size: 1.3rem;\n}\n.plate-report__lead {\n  margin: 0.7rem 0 1rem;\n  color: rgb(71, 85, 105);\n  line-height: 1.5;\n}\n.perks {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  margin: 0 0 1.1rem;\n  padding: 0;\n  list-style: none;\n}\n.perks li {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  padding: 0.3rem 0.6rem 0.3rem 0.4rem;\n  border-radius: 999px;\n  background: rgb(241, 245, 249);\n  color: rgb(51, 65, 85);\n  font-size: 0.75rem;\n  font-weight: 650;\n}\n.perks mat-icon {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n  color: rgb(37, 99, 235);\n}\n.stage > .phase {\n  animation: rise 0.42s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.plate-report__note {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  margin: 0 0 0.85rem;\n  padding: 0.7rem 0.8rem;\n  border-radius: 0.85rem;\n  background: rgb(239, 246, 255);\n  color: rgb(30, 64, 175);\n  line-height: 1.45;\n  font-size: 0.88rem;\n}\n.plate-report__note mat-icon {\n  width: 1.15rem;\n  height: 1.15rem;\n  margin-top: 0.05rem;\n  font-size: 1.15rem;\n  flex-shrink: 0;\n}\n.plate-report__note--resume {\n  background: rgb(255, 251, 235);\n  color: rgb(146, 64, 14);\n}\n.plate-report__note--ok {\n  background: rgb(236, 253, 245);\n  color: rgb(6, 78, 59);\n}\n.plate-report__bold-banner {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n  margin: 0.85rem 0 1rem;\n  padding: 0.85rem 0.9rem;\n  border-radius: 1rem;\n  border: 1px solid transparent;\n  line-height: 1.45;\n  animation: rise 0.35s ease;\n}\n.plate-report__bold-mark {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2rem;\n  height: 2rem;\n  flex-shrink: 0;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.7);\n}\n.plate-report__bold-banner--confirming,\n.plate-report__bold-banner--neutral {\n  border-color: rgb(226, 232, 240);\n  background: rgb(248, 250, 252);\n  color: rgb(51, 65, 85);\n}\n.plate-report__bold-banner--approved {\n  border-color: rgb(167, 243, 208);\n  background: rgb(236, 253, 245);\n  color: rgb(6, 78, 59);\n}\n.plate-report__bold-banner--pending {\n  border-color: rgb(253, 230, 138);\n  background: rgb(255, 251, 235);\n  color: rgb(146, 64, 14);\n}\n.plate-report__bold-banner--failed {\n  border-color: rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(153, 27, 27);\n}\n.plate-report__bold-icon {\n  width: 1.2rem;\n  height: 1.2rem;\n  font-size: 1.2rem;\n}\n.plate-report__bold-copy {\n  min-width: 0;\n  flex: 1;\n}\n.plate-report__bold-text {\n  margin: 0.15rem 0 0;\n  font-size: 0.875rem;\n}\n.plate-report__bold-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n  margin-top: 0.65rem;\n}\n.plate-report__bold-btn {\n  min-height: 2.25rem !important;\n  border-radius: 0.7rem !important;\n  font-size: 0.8125rem !important;\n}\n.plate-report__bold-btn--quiet {\n  opacity: 0.85;\n}\n.plate-report__field {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n  margin-bottom: 0.95rem;\n  font-weight: 650;\n  font-size: 0.88rem;\n}\n.plate-report__field small {\n  font-weight: 550;\n  color: rgb(100, 116, 139);\n}\n.plate-report__field input,\n.plate-report__field select {\n  min-height: 3rem;\n  border-radius: 0.9rem;\n  border: 1.5px solid rgb(226, 232, 240);\n  padding: 0 0.9rem;\n  font: inherit;\n  font-weight: 550;\n  background: #fff;\n  color: inherit;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.plate-report__field input:focus,\n.plate-report__field select:focus {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.14);\n}\n.plate-report__field.is-invalid .plate,\n.plate-report__field.is-invalid .combo,\n.plate-report__field.is-invalid > input {\n  border-color: rgb(225, 29, 72);\n  box-shadow: 0 0 0 4px rgba(225, 29, 72, 0.12);\n}\n.plate {\n  display: flex;\n  align-items: stretch;\n  min-height: 4.1rem;\n  overflow: hidden;\n  border: 2px solid rgb(30, 41, 59);\n  border-radius: 0.85rem;\n  background: #fff;\n  transition:\n    border-color 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.plate.is-co {\n  background:\n    linear-gradient(\n      180deg,\n      #ffe56a 0%,\n      #f5c400 100%);\n}\n.plate:focus-within {\n  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.16);\n  transform: translateY(-1px);\n}\n.plate__tag {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 3.15rem;\n  padding: 0 0.4rem;\n  background: rgb(30, 41, 59);\n  color: #fff;\n  font-size: 0.95rem;\n  font-weight: 750;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.plate input {\n  flex: 1;\n  min-width: 0;\n  border: 0 !important;\n  box-shadow: none !important;\n  background: transparent !important;\n  text-align: center;\n  font-size: 1.55rem;\n  font-weight: 750;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n}\n.plate input:focus {\n  box-shadow: none !important;\n}\n.plate-report__field input::placeholder,\n.combo input::placeholder {\n  color: rgb(148, 163, 184);\n}\n.plate input::placeholder {\n  color: rgba(15, 23, 42, 0.38);\n}\n.combo {\n  display: flex;\n  min-height: 3.15rem;\n  overflow: hidden;\n  border: 1.5px solid rgb(226, 232, 240);\n  border-radius: 0.9rem;\n  background: #fff;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.combo:focus-within {\n  border-color: rgb(37, 99, 235);\n  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.14);\n}\n.combo__country {\n  position: relative;\n  display: flex;\n  align-items: center;\n  flex: 0 0 5.6rem;\n  border-right: 1px solid rgb(226, 232, 240);\n  background: rgb(248, 250, 252);\n}\n.combo__current {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.05rem;\n  padding-left: 0.85rem;\n  font-weight: 750;\n  letter-spacing: 0.01em;\n  pointer-events: none;\n}\n.combo__current mat-icon {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: rgb(100, 116, 139);\n}\n.combo__country select {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  opacity: 0;\n  cursor: pointer;\n  border: 0;\n}\n.combo input {\n  flex: 1;\n  min-width: 0;\n  border: 0;\n  border-radius: 0;\n  box-shadow: none;\n  background: transparent;\n}\n.combo select:focus,\n.combo input:focus {\n  box-shadow: none;\n}\n.plate-report__submit {\n  display: inline-flex !important;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  width: 100%;\n  min-height: 3.15rem;\n  margin-top: 0.25rem;\n  border-radius: 0.95rem !important;\n  font-weight: 680;\n  letter-spacing: 0.01em;\n  transition: transform 0.18s ease, box-shadow 0.18s ease !important;\n}\n.plate-report__submit mat-icon {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n}\n.plate-report__submit:not(:disabled):hover {\n  transform: translateY(-1px);\n  box-shadow: 0 10px 22px rgba(37, 99, 235, 0.28);\n}\n.plate-report__submit--quiet:not(:disabled):hover {\n  box-shadow: none;\n}\n.plate-report__signin,\n.plate-report__back {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.15rem;\n  width: 100%;\n  margin: 0.7rem 0 0;\n  color: rgb(71, 85, 105);\n  font-size: 0.88rem;\n}\n.plate-report__back {\n  min-height: 2.4rem;\n}\n.plate-report__currency {\n  display: grid;\n  gap: 0.55rem;\n  margin-bottom: 0.95rem;\n}\n.plate-report__currency-option {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  min-height: 3.7rem;\n  padding: 0.65rem 0.85rem;\n  border-radius: 1rem;\n  border: 1.5px solid rgb(226, 232, 240);\n  background: #fff;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.plate-report__currency-option:not(:disabled):hover {\n  transform: translateY(-1px);\n}\n.plate-report__currency-option.is-active {\n  border-color: rgb(37, 99, 235);\n  background: rgb(239, 246, 255);\n  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);\n}\n.plate-report__currency-option:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.plate-report__currency-code {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 3.1rem;\n  height: 2.05rem;\n  border-radius: 0.55rem;\n  background: rgb(241, 245, 249);\n  color: rgb(15, 23, 42);\n  font-size: 0.82rem;\n  font-weight: 750;\n}\n.plate-report__currency-option.is-active .plate-report__currency-code {\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.plate-report__currency-text {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n}\n.plate-report__currency-text small {\n  color: rgb(100, 116, 139);\n  font-size: 0.78rem;\n}\n.radio {\n  width: 1.05rem;\n  height: 1.05rem;\n  flex-shrink: 0;\n  border: 2px solid rgb(203, 213, 225);\n  border-radius: 999px;\n  background: #fff;\n}\n.plate-report__currency-option.is-active .radio {\n  border-color: rgb(37, 99, 235);\n  box-shadow: inset 0 0 0 3px #fff;\n  background: rgb(37, 99, 235);\n}\n.summary {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  margin: 0 0 1rem;\n  padding: 0.9rem 1rem;\n  border-radius: 1rem;\n  background: rgb(248, 250, 252);\n  border: 1px solid rgb(226, 232, 240);\n}\n.summary__plate span,\n.summary__price span {\n  display: block;\n  color: rgb(100, 116, 139);\n  font-size: 0.75rem;\n  font-weight: 650;\n}\n.summary__plate strong {\n  display: block;\n  margin-top: 0.1rem;\n  font-size: 1.25rem;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.summary__price {\n  text-align: right;\n}\n.summary__price strong {\n  font-size: 1.15rem;\n  letter-spacing: -0.02em;\n}\n.summary__loading {\n  color: rgb(100, 116, 139);\n  font-size: 0.85rem;\n}\n.plate-report__hint {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.4rem;\n  margin: 0.7rem 0 0;\n  font-size: 0.78rem;\n  line-height: 1.45;\n  color: rgb(100, 116, 139);\n}\n.plate-report__hint mat-icon {\n  width: 0.95rem;\n  height: 0.95rem;\n  margin-top: 0.05rem;\n  font-size: 0.95rem;\n  flex-shrink: 0;\n}\n.plate-report__error {\n  margin: 0 0 0.8rem;\n  padding: 0.65rem 0.75rem;\n  border-radius: 0.75rem;\n  background: rgb(255, 241, 242);\n  color: rgb(190, 18, 60);\n  line-height: 1.4;\n  animation: shake 0.4s ease;\n}\n.plate-report__error span {\n  display: block;\n  margin-top: 0.2rem;\n  font-size: 0.85rem;\n}\n.plate-report__status {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 0.75rem 0 0.4rem;\n  text-align: center;\n}\n.plate-report__status .plate-report__lead {\n  margin-top: 0.35rem;\n}\n.orbit {\n  position: relative;\n  display: grid;\n  place-items: center;\n  width: 4.6rem;\n  height: 4.6rem;\n  margin-bottom: 0.85rem;\n  color: rgb(37, 99, 235);\n}\n.orbit__ring {\n  position: absolute;\n  inset: 0;\n  border-radius: 999px;\n  border: 3px solid rgba(37, 99, 235, 0.16);\n  border-top-color: rgb(37, 99, 235);\n  animation: spin 0.9s linear infinite;\n}\n.orbit mat-icon {\n  width: 1.7rem;\n  height: 1.7rem;\n  font-size: 1.7rem;\n  animation: pulse 1.6s ease-in-out infinite;\n}\n.timeline {\n  display: flex;\n  gap: 0.4rem;\n  width: 100%;\n  margin: 0.4rem 0 0;\n  padding: 0;\n  list-style: none;\n}\n.timeline__item {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.4rem;\n  color: rgb(148, 163, 184);\n  font-size: 0.78rem;\n  font-weight: 650;\n  animation: rise 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n.timeline__item:nth-child(2) {\n  animation-delay: 0.08s;\n}\n.timeline__item:nth-child(3) {\n  animation-delay: 0.16s;\n}\n.timeline__dot {\n  display: grid;\n  place-items: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border-radius: 999px;\n  border: 2px solid rgb(203, 213, 225);\n  background: #fff;\n}\n.timeline__dot mat-icon {\n  width: 0.85rem;\n  height: 0.85rem;\n  font-size: 0.85rem;\n}\n.timeline__item.is-done,\n.timeline__item.is-current {\n  color: rgb(30, 64, 175);\n}\n.timeline__item.is-done .timeline__dot,\n.timeline__item.is-current .timeline__dot {\n  border-color: rgb(37, 99, 235);\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.timeline__pulse {\n  width: 0.4rem;\n  height: 0.4rem;\n  border-radius: 999px;\n  background: #fff;\n  animation: pulse 1.1s ease-in-out infinite;\n}\n.ready {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n}\n.ready .plate-report__lead,\n.ready .plate-report__note,\n.ready .plate-report__error,\n.ready .plate-report__submit,\n.ready .email-box {\n  width: 100%;\n  text-align: left;\n}\n.ready h2,\n.ready .plate-report__lead,\n.ready__plate {\n  text-align: center;\n}\n.success {\n  display: grid;\n  place-items: center;\n  width: 4rem;\n  height: 4rem;\n  margin-bottom: 0.8rem;\n  border-radius: 999px;\n  background: rgb(16, 185, 129);\n  color: #fff;\n  box-shadow: 0 12px 28px rgba(16, 185, 129, 0.32);\n  animation: pop 0.5s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.success mat-icon {\n  width: 2rem;\n  height: 2rem;\n  font-size: 2rem;\n}\n.ready__plate {\n  margin: -0.35rem 0 1rem;\n  padding: 0.35rem 0.85rem;\n  border-radius: 0.6rem;\n  background:\n    linear-gradient(\n      180deg,\n      #ffe56a 0%,\n      #f5c400 100%);\n  color: rgb(15, 23, 42);\n  font-size: 1.15rem;\n  font-weight: 750;\n  letter-spacing: 0.16em;\n}\n.email-box {\n  margin-top: 1.1rem;\n  padding: 0.95rem 0.9rem 1rem;\n  border-radius: 1rem;\n  background: rgb(248, 250, 252);\n  border: 1px solid rgb(226, 232, 240);\n}\n:host-context(.dark) .plate-report__card,\n:host-context(.dark) .combo,\n:host-context(.dark) .plate-report__currency-option,\n:host-context(.dark) .steps__dot,\n:host-context(.dark) .timeline__dot,\n:host-context(.dark) .plate-report__field input,\n:host-context(.dark) .plate-report__field select {\n  background: rgb(15, 23, 42);\n  border-color: rgba(148, 163, 184, 0.28);\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .plate-report__lead,\n:host-context(.dark) .plate-report__hint,\n:host-context(.dark) .steps__item,\n:host-context(.dark) .plate-report__signin,\n:host-context(.dark) .plate-report__currency-text small,\n:host-context(.dark) .summary__plate span,\n:host-context(.dark) .summary__price span {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .steps__item.is-current,\n:host-context(.dark) .steps__item.is-done,\n:host-context(.dark) .timeline__item.is-current,\n:host-context(.dark) .timeline__item.is-done {\n  color: rgb(191, 219, 254);\n}\n:host-context(.dark) .perks li,\n:host-context(.dark) .summary,\n:host-context(.dark) .email-box,\n:host-context(.dark) .combo__country,\n:host-context(.dark) .plate-report__currency-code {\n  background: rgba(30, 41, 59, 0.85);\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .plate-report__note {\n  background: rgba(30, 58, 138, 0.35);\n  color: rgb(191, 219, 254);\n}\n:host-context(.dark) .plate-report__note--resume {\n  background: rgba(120, 53, 15, 0.4);\n  color: rgb(253, 230, 138);\n}\n:host-context(.dark) .plate-report__note--ok,\n:host-context(.dark) .plate-report__bold-banner--approved {\n  background: rgba(6, 78, 59, 0.4);\n  color: rgb(167, 243, 208);\n  border-color: rgb(6, 95, 70);\n}\n:host-context(.dark) .plate-report__bold-banner--confirming,\n:host-context(.dark) .plate-report__bold-banner--neutral {\n  border-color: rgb(71, 85, 105);\n  background: rgba(30, 41, 59, 0.7);\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .plate-report__bold-banner--pending {\n  border-color: rgb(180, 83, 9);\n  background: rgba(120, 53, 15, 0.4);\n  color: rgb(253, 230, 138);\n}\n:host-context(.dark) .plate-report__bold-banner--failed,\n:host-context(.dark) .plate-report__error {\n  border-color: rgb(185, 28, 28);\n  background: rgba(127, 29, 29, 0.4);\n  color: rgb(254, 202, 202);\n}\n:host-context(.dark) .plate-report__currency-option.is-active {\n  background: rgba(37, 99, 235, 0.2);\n}\n:host-context(.dark) .plate.is-co,\n:host-context(.dark) .ready__plate {\n  color: rgb(15, 23, 42);\n}\n:host-context(.dark) .plate-report__field input::placeholder,\n:host-context(.dark) .combo input::placeholder {\n  color: rgba(226, 232, 240, 0.38);\n}\n:host-context(.dark) .plate-report__bold-mark {\n  background: rgba(15, 23, 42, 0.45);\n}\n@keyframes rise {\n  from {\n    opacity: 0;\n    transform: translateY(12px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes pulse {\n  0%, 100% {\n    transform: scale(1);\n    opacity: 1;\n  }\n  50% {\n    transform: scale(0.86);\n    opacity: 0.7;\n  }\n}\n@keyframes pop {\n  0% {\n    opacity: 0;\n    transform: scale(0.55);\n  }\n  70% {\n    transform: scale(1.08);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes shake {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  25% {\n    transform: translateX(-3px);\n  }\n  75% {\n    transform: translateX(3px);\n  }\n}\n@media (max-width: 479px) {\n  .steps__label {\n    font-size: 0.62rem;\n    line-height: 1.15;\n    max-width: 5.5rem;\n    text-align: center;\n  }\n  h1 {\n    font-size: 1.35rem;\n  }\n  .plate-report__card {\n    padding: 1.1rem 1rem 1.25rem;\n    border-radius: 1.15rem;\n  }\n  .combo__country {\n    flex: 0 0 4.75rem;\n  }\n  .plate-report__currency-option {\n    padding: 0.65rem 0.75rem;\n  }\n  .email-box {\n    gap: 0.65rem;\n  }\n  .orbit {\n    transform: scale(0.92);\n    transform-origin: center top;\n  }\n}\n@media (min-width: 720px) {\n  .plate-report {\n    padding-top: 2.25rem;\n  }\n  .plate-report__card {\n    padding: 1.7rem 1.6rem 1.7rem;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .stage > .phase,\n  .steps::after,\n  .steps__dot,\n  .orbit__ring,\n  .orbit mat-icon,\n  .timeline__item,\n  .timeline__pulse,\n  .success,\n  .plate-report__error,\n  .plate-report__submit,\n  .plate-report__bold-banner {\n    animation: none;\n    transition: none;\n  }\n}\n/*# sourceMappingURL=plate-report.component.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlateReportComponent, { className: "PlateReportComponent", filePath: "src/app/modules/plate-report/plate-report.component.ts", lineNumber: 144 });
})();
export {
  PlateReportComponent
};
//# sourceMappingURL=chunk-IWKJUGR4.js.map
