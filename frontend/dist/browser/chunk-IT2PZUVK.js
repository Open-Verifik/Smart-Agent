import {
  BillingRequiredDialogComponent
} from "./chunk-XTKITAIH.js";
import {
  VerifikDocsLinkComponent
} from "./chunk-4UDVPEZS.js";
import {
  AuthRequiredGateService
} from "./chunk-SJGNYDR4.js";
import {
  SubscriptionService
} from "./chunk-WWSFZUN2.js";
import {
  extractClientSettingsPayload,
  invoiceBillingDetailsComplete
} from "./chunk-RVJA5PAN.js";
import "./chunk-DCUT7NRX.js";
import "./chunk-PMNUIYE2.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-PZPRJNYO.js";
import "./chunk-KYSZ2X3I.js";
import "./chunk-CZGV5BIJ.js";
import "./chunk-BMRKNOZU.js";
import "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
import {
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-HJZ4SAGZ.js";
import "./chunk-3ID7RUMT.js";
import "./chunk-LQZIFUC2.js";
import "./chunk-ZHPFQEO4.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-HBAA5N5A.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import "./chunk-PGNMFAPX.js";
import {
  UserService
} from "./chunk-26JZGUXI.js";
import "./chunk-P3KVGDMC.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import {
  isSafeHttpsUrl
} from "./chunk-M3252ONK.js";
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
import "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  DatePipe,
  DecimalPipe,
  EventEmitter,
  Input,
  LowerCasePipe,
  NgClass,
  NgForOf,
  NgIf,
  Output,
  Subject,
  ViewChild,
  ViewEncapsulation,
  catchError,
  forkJoin,
  of,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-H6CGBOPK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/subscription-plans/subscription-plan-benefits.util.ts
var applyApiRequestDiscountToBasePrice = (basePrice, change) => {
  const d = change;
  const discount = d?.discount ?? 0;
  if (!discount) {
    return basePrice;
  }
  if (d.type === "amount") {
    return Math.max(0, basePrice - discount);
  }
  return Math.max(0, basePrice * (1 - discount / 100));
};
var isMeaningfulPriceChangeRow = (change) => {
  if (!(change.group || change.baseCategory)) {
    return true;
  }
  const key = change.group || change.baseCategory;
  if (key !== "apiRequest") {
    return true;
  }
  const hasPositiveDiscount = change.discount != null && change.discount !== void 0 && Number(change.discount) > 0;
  const hasPositivePrice = change.price != null && Number(change.price) > 0;
  return hasPositiveDiscount || hasPositivePrice;
};
var planHasApiRequestDiscount = (plan) => {
  if (!plan?.changesInPrices?.length) {
    return false;
  }
  return plan.changesInPrices.some((c) => c.group === "apiRequest" && (c.discount != null && Number(c.discount) > 0 || c.price != null && Number(c.price) > 0));
};
var hasOtherPlanWithApiDiscount = (allPlans, excludePlanId) => {
  if (!allPlans?.length || !excludePlanId) {
    return false;
  }
  return allPlans.some((p) => p._id && p._id !== excludePlanId && planHasApiRequestDiscount(p));
};
var formatBenefitRowsFromChanges = (changes) => {
  return (changes || []).map((change) => {
    if (!isMeaningfulPriceChangeRow(change)) {
      return null;
    }
    if (change.group || change.baseCategory) {
      const key = change.group || change.baseCategory || "";
      let value = null;
      if (change.discount !== void 0 && change.discount !== null) {
        value = change.type === "amount" ? `$${Number(change.discount).toFixed(2)} off` : `${change.discount}% off`;
      } else if (change.price && change.price > 0) {
        value = `$${change.price}`;
      }
      return { key, value };
    }
    if (change.addOn) {
      const value = change.count !== void 0 && change.count !== null ? change.count : change.active ? "Included" : null;
      return {
        key: change.addOn,
        value
      };
    }
    return null;
  }).filter((row) => Boolean(row));
};

// src/app/modules/subscription-plans/plan-change-dialog/plan-change-dialog.component.ts
var _c0 = (a0) => ({ requests: a0 });
var _c1 = (a0, a1, a2) => ({ amount: a0, interval: a1, plan: a2 });
var _c2 = (a0) => ({ multiplier: a0 });
var _c3 = (a0, a1, a2) => ({ payUsd: a0, receiveUsd: a1, multiplier: a2 });
var _c4 = (a0, a1) => ({ multiplier: a0, payUsd: a1 });
function PlanChangeDialogComponent_div_0_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.interval) === "year" ? \u0275\u0275pipeBind1(2, 1, "subscriptionPlans.yearly") : \u0275\u0275pipeBind1(3, 3, "subscriptionPlans.monthly"), " ");
  }
}
function PlanChangeDialogComponent_div_0_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "mat-icon", 31);
    \u0275\u0275text(2, "savings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "subscriptionPlans.dialog.twoMonthsFree"));
  }
}
function PlanChangeDialogComponent_div_0_div_19_ng_container_1_div_1_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const benefit_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(benefit_r3.value);
  }
}
function PlanChangeDialogComponent_div_0_div_19_ng_container_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "mat-icon", 38);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, PlanChangeDialogComponent_div_0_div_19_ng_container_1_div_1_span_6_Template, 2, 1, "span", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const benefit_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "pricing." + benefit_r3.key));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", benefit_r3.value);
  }
}
function PlanChangeDialogComponent_div_0_div_19_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, PlanChangeDialogComponent_div_0_div_19_ng_container_1_div_1_Template, 7, 4, "div", 36);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const benefit_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", benefit_r3.key !== "OCR");
  }
}
function PlanChangeDialogComponent_div_0_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275template(1, PlanChangeDialogComponent_div_0_div_19_ng_container_1_Template, 2, 1, "ng-container", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.benefits);
  }
}
function PlanChangeDialogComponent_div_0_div_20_button_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function PlanChangeDialogComponent_div_0_div_20_button_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onCompareDiscountedPlans());
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-icon", 5);
    \u0275\u0275text(5, "arrow_forward");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "subscriptionPlans.dialog.compareDiscountedPlansShort"));
  }
}
function PlanChangeDialogComponent_div_0_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "p", 42);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 43)(5, "div", 37)(6, "mat-icon", 38);
    \u0275\u0275text(7, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 37)(12, "mat-icon", 38);
    \u0275\u0275text(13, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(17, PlanChangeDialogComponent_div_0_div_20_button_17_Template, 6, 3, "button", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "subscriptionPlans.dialog.includedFallback"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 6, "subscriptionPlans.dialog.includedFallbackBullet1"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 8, "subscriptionPlans.dialog.includedFallbackBullet2"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasBetterDiscountOptions);
  }
}
function PlanChangeDialogComponent_div_0_ng_container_26_p_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "number");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", \u0275\u0275pipeBind1(2, 3, "subscriptionPlans.dialog.monthlyEquivalent"), ": $", \u0275\u0275pipeBind2(3, 5, ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.amountByMonth, "1.2-2"), "/", \u0275\u0275pipeBind1(4, 8, "subscriptionPlans.interval.month"), " ");
  }
}
function PlanChangeDialogComponent_div_0_ng_container_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 46)(2, "span", 47);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 48);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "number");
    \u0275\u0275elementStart(8, "span", 49);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(11, PlanChangeDialogComponent_div_0_ng_container_26_p_11_Template, 5, 10, "p", 50);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.name, " ", \u0275\u0275pipeBind1(4, 5, "subscriptionPlans.dialog.planLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("$", \u0275\u0275pipeBind2(7, 7, ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.amountByMonth, "1.0-0"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("/", \u0275\u0275pipeBind1(10, 10, "subscriptionPlans.interval.month"), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.interval) === "year");
  }
}
function PlanChangeDialogComponent_div_0_ng_template_27_p_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 62);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 4, "subscriptionPlans.card.includes", \u0275\u0275pureFunction1(7, _c0, \u0275\u0275pipeBind2(2, 1, ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.includedRequests, "1.0-0"))), " ");
  }
}
function PlanChangeDialogComponent_div_0_ng_template_27_p_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 63);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "subscriptionPlans.card.lowestForVolume"), " ");
  }
}
function PlanChangeDialogComponent_div_0_ng_template_27_p_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 64);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 6, "subscriptionPlans.card.deltaVsBest", \u0275\u0275pureFunction3(9, _c1, \u0275\u0275pipeBind2(2, 1, ctx_r1.costDeltaVsBest, "1.0-0"), \u0275\u0275pipeBind1(3, 4, "subscriptionPlans.interval.month"), ctx_r1.recommendedPlanName)), " ");
  }
}
function PlanChangeDialogComponent_div_0_ng_template_27_p_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 65);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "subscriptionPlans.billedAnnually"), " ");
  }
}
function PlanChangeDialogComponent_div_0_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 53)(4, "span", 54);
    \u0275\u0275text(5, "$");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 55);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 56);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "p", 51);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementStart(15, "span", 57);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, PlanChangeDialogComponent_div_0_ng_template_27_p_20_Template, 4, 9, "p", 58)(21, PlanChangeDialogComponent_div_0_ng_template_27_p_21_Template, 3, 3, "p", 59)(22, PlanChangeDialogComponent_div_0_ng_template_27_p_22_Template, 5, 13, "p", 60)(23, PlanChangeDialogComponent_div_0_ng_template_27_p_23_Template, 3, 3, "p", 61);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 11, "subscriptionPlans.requestSlider.estimatedTotal"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 13, ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.estimatedTotal, "1.0-0"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("/", \u0275\u0275pipeBind1(11, 16, "subscriptionPlans.interval.month"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ~", ctx_r1.formatNumber(ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.requestsPerMonth), " ", \u0275\u0275pipeBind1(14, 18, "subscriptionPlans.requestSlider.requests"), " \xB7 ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("$", \u0275\u0275pipeBind2(17, 20, ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.effectiveCostPerReq, "1.2-4"), "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 23, "subscriptionPlans.requestSlider.perRequest"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.includedRequests);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.recommendedPlanName && ctx_r1.recommendedPlanName === (ctx_r1.newPlan == null ? null : ctx_r1.newPlan.name));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.costDeltaVsBest > 0 && ctx_r1.recommendedPlanName);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.interval) === "year");
  }
}
function PlanChangeDialogComponent_div_0_p_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 66);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "subscriptionPlans.dialog.usageNote"), " ");
  }
}
function PlanChangeDialogComponent_div_0_div_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67)(1, "div", 68)(2, "div", 69)(3, "mat-icon", 5);
    \u0275\u0275text(4, "local_offer");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 70)(6, "p", 71);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 72);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 73);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(8, 3, "subscriptionPlans.dialog.bringBack.badge", \u0275\u0275pureFunction1(12, _c2, ctx_r1.bringBackMultiplier)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(11, 6, "subscriptionPlans.dialog.bringBack.payReceive", \u0275\u0275pureFunction3(14, _c3, ctx_r1.bringBackPayUsd, ctx_r1.bringBackReceiveUsd, ctx_r1.bringBackMultiplier)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(14, 9, "subscriptionPlans.dialog.bringBack.note", \u0275\u0275pureFunction2(18, _c4, ctx_r1.bringBackMultiplier, ctx_r1.bringBackPayUsd)), " ");
  }
}
function PlanChangeDialogComponent_div_0_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74)(1, "div", 75)(2, "span", 76);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 77);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "mat-icon", 78);
    \u0275\u0275text(8, "arrow_forward");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 79)(10, "span", 76);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 77);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, "subscriptionPlans.dialog.from"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((ctx_r1.currentPlan == null ? null : ctx_r1.currentPlan.name) || "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 6, "subscriptionPlans.dialog.to"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.name);
  }
}
function PlanChangeDialogComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275listener("click", function PlanChangeDialogComponent_div_0_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onBackdropClick($event));
    });
    \u0275\u0275elementStart(1, "div", 3)(2, "button", 4);
    \u0275\u0275listener("click", function PlanChangeDialogComponent_div_0_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275elementStart(3, "mat-icon", 5);
    \u0275\u0275text(4, "close");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 6)(6, "div", 7)(7, "div", 8)(8, "h2", 9);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, PlanChangeDialogComponent_div_0_span_10_Template, 4, 5, "span", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 11);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, PlanChangeDialogComponent_div_0_div_14_Template, 6, 3, "div", 12);
    \u0275\u0275elementStart(15, "div", 13)(16, "h3", 14);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, PlanChangeDialogComponent_div_0_div_19_Template, 2, 1, "div", 15)(20, PlanChangeDialogComponent_div_0_div_20_Template, 18, 10, "div", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 17)(22, "h3", 14);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 18);
    \u0275\u0275template(26, PlanChangeDialogComponent_div_0_ng_container_26_Template, 12, 12, "ng-container", 19)(27, PlanChangeDialogComponent_div_0_ng_template_27_Template, 24, 25, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275template(29, PlanChangeDialogComponent_div_0_p_29_Template, 3, 3, "p", 20)(30, PlanChangeDialogComponent_div_0_div_30_Template, 15, 21, "div", 21);
    \u0275\u0275elementStart(31, "div", 22)(32, "div")(33, "span", 23);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 24);
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div")(40, "span", 23);
    \u0275\u0275text(41);
    \u0275\u0275pipe(42, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span", 24);
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(46, PlanChangeDialogComponent_div_0_div_46_Template, 15, 8, "div", 25);
    \u0275\u0275elementStart(47, "p", 26);
    \u0275\u0275text(48);
    \u0275\u0275pipe(49, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "div", 27)(51, "button", 28);
    \u0275\u0275listener("click", function PlanChangeDialogComponent_div_0_Template_button_click_51_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275text(52);
    \u0275\u0275pipe(53, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "button", 29);
    \u0275\u0275listener("click", function PlanChangeDialogComponent_div_0_Template_button_click_54_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onConfirm());
    });
    \u0275\u0275text(55);
    \u0275\u0275pipe(56, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "div", 30)(58, "mat-icon", 31);
    \u0275\u0275text(59, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "span");
    \u0275\u0275text(61);
    \u0275\u0275pipe(62, "transloco");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const dialogUsageHero_r5 = \u0275\u0275reference(28);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.name, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.interval);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 21, ctx_r1.reviewPlanTranslocoKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.interval) === "year");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 23, "subscriptionPlans.dialog.whatsIncluded"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasMeaningfulBenefits);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.hasMeaningfulBenefits);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 25, "subscriptionPlans.dialog.orderSummary"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !(ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.showUsageEstimateSummary))("ngIfElse", dialogUsageHero_r5);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.showUsageEstimateSummary);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showBringBackPromo);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 27, "subscriptionPlans.dialog.starts"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(38, 29, ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.startDate, "mediumDate"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(42, 32, "subscriptionPlans.dialog.renews"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(45, 34, ctx_r1.formattedPlan == null ? null : ctx_r1.formattedPlan.endDate, "mediumDate"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.currentPlan);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(49, 37, "subscriptionPlans.dialog.cancelNote"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(53, 39, "subscriptionPlans.dialog.cancel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(56, 41, ctx_r1.confirmActionTranslocoKey), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(62, 43, "subscriptionPlans.dialog.secureTransaction"));
  }
}
var PlanChangeDialogComponent = class _PlanChangeDialogComponent {
  constructor() {
    this.currentPlan = null;
    this.newPlan = null;
    this.allPlans = null;
    this.isOpen = false;
    this.requestsPerMonth = 0;
    this.bringBackOffer = null;
    this.costDeltaVsBest = 0;
    this.recommendedPlanName = null;
    this.confirm = new EventEmitter();
    this.cancel = new EventEmitter();
    this.comparePlans = new EventEmitter();
    this.formattedPlan = null;
    this.BASE_REQUEST_PRICE = 0.3;
  }
  ngOnInit() {
    this._formatPlan();
  }
  ngOnChanges() {
    if (this.newPlan) {
      this._formatPlan();
    }
  }
  get hasMeaningfulBenefits() {
    return (this.formattedPlan?.benefits?.length ?? 0) > 0;
  }
  get showBringBackPromo() {
    return Boolean(this.bringBackOffer?.eligible && this._isBringBackPromoPlan(this.newPlan));
  }
  get bringBackMultiplier() {
    return this.bringBackOffer?.multiplier || 2;
  }
  /**
   * Amount charged on the first invoice (usage estimate when present, else plan base).
   */
  get bringBackPayUsd() {
    const total = Number(this.formattedPlan?.estimatedTotal);
    if (Number.isFinite(total) && total > 0) {
      return Math.round(total);
    }
    const monthly = Number(this.formattedPlan?.amountByMonth);
    if (Number.isFinite(monthly) && monthly > 0) {
      return Math.round(monthly);
    }
    return Math.round(Number(this.newPlan?.amount) || 0);
  }
  get bringBackReceiveUsd() {
    return Math.round(this.bringBackPayUsd * this.bringBackMultiplier);
  }
  get hasBetterDiscountOptions() {
    return hasOtherPlanWithApiDiscount(this.allPlans, this.newPlan?._id);
  }
  /**
   * Drives copy for first-time subscribe vs upgrade vs downgrade vs same-tier/interval change.
   */
  get subscriptionDialogContext() {
    if (!this.currentPlan) {
      return "first";
    }
    const cur = this.currentPlan.subscriptionPlan?.amount ?? 0;
    const next = this.newPlan?.amount ?? 0;
    if (next < cur) {
      return "downgrade";
    }
    if (next > cur) {
      return "upgrade";
    }
    return "planChange";
  }
  get reviewPlanTranslocoKey() {
    const map = {
      first: "subscriptionPlans.dialog.reviewPlanFirst",
      upgrade: "subscriptionPlans.dialog.reviewPlanUpgrade",
      downgrade: "subscriptionPlans.dialog.reviewPlanDowngrade",
      planChange: "subscriptionPlans.dialog.reviewPlanPlanChange"
    };
    return map[this.subscriptionDialogContext];
  }
  get confirmActionTranslocoKey() {
    const map = {
      first: "subscriptionPlans.dialog.confirmSubscribe",
      upgrade: "subscriptionPlans.dialog.confirmUpgrade",
      downgrade: "subscriptionPlans.dialog.confirmDowngrade",
      planChange: "subscriptionPlans.dialog.confirmPlanChange"
    };
    return map[this.subscriptionDialogContext];
  }
  onCompareDiscountedPlans() {
    this.comparePlans.emit();
  }
  formatNumber(value) {
    if (value >= 1e3) {
      return (value / 1e3).toFixed(value % 1e3 === 0 ? 0 : 1) + "k";
    }
    return value.toString();
  }
  _formatPlan() {
    if (!this.newPlan)
      return;
    const now = /* @__PURE__ */ new Date();
    const intervalMonths = this.newPlan.interval === "year" ? 12 : 1;
    const endDate = new Date(now);
    endDate.setMonth(endDate.getMonth() + this.newPlan.intervalCount * intervalMonths);
    const d = this.newPlan.discount;
    const discount = d?.discount ?? 0;
    let effectiveCostPerReq = this.BASE_REQUEST_PRICE;
    if (discount) {
      if (d.type === "amount") {
        effectiveCostPerReq = Math.max(0, this.BASE_REQUEST_PRICE - discount);
      } else {
        effectiveCostPerReq = Math.max(0, this.BASE_REQUEST_PRICE * (1 - discount / 100));
      }
    }
    const baseMonthly = this.newPlan.interval === "year" ? this.newPlan.amount / (this.newPlan.intervalCount * 12) : this.newPlan.amount || 0;
    const includedRequests = effectiveCostPerReq > 0 ? Math.floor(baseMonthly / effectiveCostPerReq) : Infinity;
    const extraRequests = Math.max(0, this.requestsPerMonth - includedRequests);
    const requestAddOn = extraRequests * effectiveCostPerReq;
    this.formattedPlan = __spreadProps(__spreadValues({}, this.newPlan), {
      startDate: now,
      endDate,
      amountByMonth: baseMonthly,
      effectiveCostPerReq,
      includedRequests: Number.isFinite(includedRequests) ? includedRequests : null,
      requestsPerMonth: this.requestsPerMonth,
      requestAddOn,
      estimatedTotal: baseMonthly + requestAddOn,
      hasUsageAddon: this.requestsPerMonth > 0 && requestAddOn > 0,
      showUsageEstimateSummary: this.requestsPerMonth > 0,
      benefits: formatBenefitRowsFromChanges(this.newPlan.changesInPrices || [])
    });
  }
  onConfirm() {
    this.confirm.emit();
  }
  onCancel() {
    this.cancel.emit();
  }
  onBackdropClick(event) {
    if (event.target.classList.contains("dialog-backdrop")) {
      this.onCancel();
    }
  }
  _isBringBackPromoPlan(plan) {
    if (!plan) {
      return false;
    }
    const name = (plan.name || "").toLowerCase();
    return /\bbasic\b/.test(name) || name.includes("b\xE1sico") || /\bplus\b/.test(name) || /\bbusiness\b/.test(name) || name.includes("empresarial") || /\bsmart\s*basic\b/.test(name) || /\bsmart\s*plus\b/.test(name) || /\bsmart\s*business\b/.test(name);
  }
  static {
    this.\u0275fac = function PlanChangeDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PlanChangeDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlanChangeDialogComponent, selectors: [["plan-change-dialog"]], inputs: { currentPlan: "currentPlan", newPlan: "newPlan", allPlans: "allPlans", isOpen: "isOpen", requestsPerMonth: "requestsPerMonth", bringBackOffer: "bringBackOffer", costDeltaVsBest: "costDeltaVsBest", recommendedPlanName: "recommendedPlanName" }, outputs: { confirm: "confirm", cancel: "cancel", comparePlans: "comparePlans" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 1, consts: [["dialogUsageHero", ""], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "plan-change-dialog-title", "class", "dialog-backdrop fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm", 3, "click", 4, "ngIf"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "plan-change-dialog-title", 1, "dialog-backdrop", "fixed", "inset-0", "z-50", "flex", "items-center", "justify-center", "bg-zinc-950/60", "p-4", "backdrop-blur-sm", 3, "click"], [1, "relative", "max-h-[92dvh]", "w-full", "max-w-3xl", "overflow-y-auto", "overscroll-contain", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xl", "dark:border-zinc-800", "dark:bg-zinc-900"], ["type", "button", "aria-label", "Close dialog", 1, "absolute", "top-4", "right-4", "z-10", "inline-flex", "h-9", "w-9", "items-center", "justify-center", "rounded-lg", "text-zinc-500", "transition", "hover:bg-zinc-100", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-100", "dark:focus-visible:ring-zinc-100", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-base"], [1, "grid", "grid-cols-1", "md:grid-cols-[1.05fr_1fr]"], [1, "border-b", "border-zinc-200/85", "p-6", "md:border-b-0", "md:border-r", "dark:border-zinc-800"], [1, "flex", "flex-wrap", "items-center", "gap-2.5", "pr-8"], ["id", "plan-change-dialog-title", 1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], ["class", "inline-flex rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300", 4, "ngIf"], [1, "mt-2", "text-sm", "text-zinc-500", "dark:text-zinc-400"], ["class", "mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300", 4, "ngIf"], [1, "mt-6"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-zinc-500", "dark:text-zinc-400"], ["class", "mt-3 space-y-2.5", 4, "ngIf"], ["class", "mt-3", 4, "ngIf"], [1, "bg-zinc-50/75", "p-6", "dark:bg-zinc-950/60"], [1, "mt-4"], [4, "ngIf", "ngIfElse"], ["class", "mt-3 text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], ["class", "mt-4 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-3.5 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900", 4, "ngIf"], [1, "mt-5", "grid", "grid-cols-2", "gap-2", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-3", "dark:border-zinc-800", "dark:bg-zinc-900/80"], [1, "block", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-1", "block", "text-xs", "font-medium", "tabular-nums", "text-zinc-900", "dark:text-white"], ["class", "mt-4 flex items-center justify-between gap-3 rounded-xl border border-zinc-200/85 bg-white p-3 text-xs dark:border-zinc-800 dark:bg-zinc-900/80", 4, "ngIf"], [1, "mt-4", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5", "flex", "gap-2"], ["type", "button", 1, "inline-flex", "min-h-11", "flex-1", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-sm", "font-medium", "text-zinc-700", "transition", "hover:bg-zinc-50", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-11", "flex-1", "items-center", "justify-center", "rounded-xl", "bg-zinc-900", "px-4", "text-sm", "font-semibold", "text-white", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "click"], [1, "mt-4", "flex", "items-center", "gap-2", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "inline-flex", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "mt-4", "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-emerald-200/90", "bg-emerald-50", "px-3", "py-1", "text-xs", "font-semibold", "text-emerald-700", "dark:border-emerald-900/70", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "mt-3", "space-y-2.5"], [4, "ngFor", "ngForOf"], ["class", "flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-200", 4, "ngIf"], [1, "flex", "items-start", "gap-2", "text-sm", "text-zinc-700", "dark:text-zinc-200"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "shrink-0", "!text-base", "text-emerald-600", "dark:text-emerald-400"], ["class", "ml-auto font-medium tabular-nums text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "ml-auto", "font-medium", "tabular-nums", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3"], [1, "text-sm", "leading-6", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "space-y-2"], ["type", "button", "class", "mt-4 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-white dark:focus-visible:ring-zinc-100", 3, "click", 4, "ngIf"], ["type", "button", 1, "mt-4", "inline-flex", "items-center", "gap-1.5", "rounded-lg", "text-sm", "font-semibold", "text-zinc-900", "underline-offset-4", "hover:underline", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-white", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "flex", "items-baseline", "justify-between", "gap-2"], [1, "text-sm", "text-zinc-700", "dark:text-zinc-200"], [1, "text-2xl", "font-bold", "tabular-nums", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "ml-0.5", "text-xs", "font-medium", "text-zinc-500", "dark:text-zinc-400"], ["class", "mt-2 text-xs tabular-nums text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "mt-2", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "block", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-2", "flex", "items-baseline", "gap-1"], [1, "text-lg", "font-semibold", "text-zinc-700", "dark:text-zinc-200"], [1, "text-4xl", "font-bold", "tabular-nums", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "font-semibold", "text-zinc-900", "dark:text-zinc-100"], ["class", "mt-1 text-xs tabular-nums text-zinc-500 dark:text-zinc-400", 4, "ngIf"], ["class", "mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400", 4, "ngIf"], ["class", "mt-2 text-xs font-medium tabular-nums text-indigo-700 dark:text-indigo-300", 4, "ngIf"], ["class", "mt-2 text-xs italic text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "mt-1", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-2", "text-xs", "font-semibold", "text-emerald-700", "dark:text-emerald-400"], [1, "mt-2", "text-xs", "font-medium", "tabular-nums", "text-indigo-700", "dark:text-indigo-300"], [1, "mt-2", "text-xs", "italic", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-4", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-3.5", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], [1, "flex", "items-start", "gap-2.5"], [1, "mt-0.5", "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-indigo-200/80", "bg-indigo-100/80", "text-indigo-700", "dark:border-indigo-800/70", "dark:bg-indigo-950/70", "dark:text-indigo-300"], [1, "min-w-0", "space-y-1.5"], [1, "inline-flex", "rounded-full", "border", "border-indigo-200/90", "bg-white/80", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-indigo-800", "dark:border-indigo-800/70", "dark:bg-indigo-950/70", "dark:text-indigo-200"], [1, "text-sm", "font-semibold", "tabular-nums", "leading-snug", "text-zinc-900", "dark:text-white"], [1, "text-xs", "leading-relaxed", "text-zinc-600", "dark:text-zinc-300"], [1, "mt-4", "flex", "items-center", "justify-between", "gap-3", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-3", "text-xs", "dark:border-zinc-800", "dark:bg-zinc-900/80"], [1, "flex", "flex-col"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-0.5", "text-sm", "font-medium", "text-zinc-900", "dark:text-white"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-base", "text-zinc-400", "dark:text-zinc-500"], [1, "flex", "flex-col", "text-right"]], template: function PlanChangeDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, PlanChangeDialogComponent_div_0_Template, 63, 45, "div", 1);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", ctx.isOpen);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, DecimalPipe, DatePipe, TranslocoModule, TranslocoPipe, MatIconModule, MatIcon], styles: ["\n\n/*# sourceMappingURL=plan-change-dialog.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlanChangeDialogComponent, [{
    type: Component,
    args: [{ selector: "plan-change-dialog", standalone: true, imports: [CommonModule, TranslocoModule, MatIconModule], template: `<div
    *ngIf="isOpen"
    role="dialog"
    aria-modal="true"
    aria-labelledby="plan-change-dialog-title"
    class="dialog-backdrop fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
    (click)="onBackdropClick($event)"
>
    <div
        class="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-zinc-200/85 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
    >
        <button
            type="button"
            aria-label="Close dialog"
            class="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-100"
            (click)="onCancel()"
        >
            <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">close</mat-icon>
        </button>

        <div class="grid grid-cols-1 md:grid-cols-[1.05fr_1fr]">
            <!-- LEFT: Plan Details -->
            <div
                class="border-b border-zinc-200/85 p-6 md:border-b-0 md:border-r dark:border-zinc-800"
            >
                <div class="flex flex-wrap items-center gap-2.5 pr-8">
                    <h2
                        id="plan-change-dialog-title"
                        class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white"
                    >
                        {{ formattedPlan?.name }}
                    </h2>
                    <span
                        *ngIf="formattedPlan?.interval"
                        class="inline-flex rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                        {{
                            formattedPlan?.interval === 'year'
                                ? ('subscriptionPlans.yearly' | transloco)
                                : ('subscriptionPlans.monthly' | transloco)
                        }}
                    </span>
                </div>

                <p class="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                    {{ reviewPlanTranslocoKey | transloco }}
                </p>

                <div
                    *ngIf="formattedPlan?.interval === 'year'"
                    class="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300"
                >
                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">savings</mat-icon>
                    <span>{{ 'subscriptionPlans.dialog.twoMonthsFree' | transloco }}</span>
                </div>

                <div class="mt-6">
                    <h3
                        class="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                    >
                        {{ 'subscriptionPlans.dialog.whatsIncluded' | transloco }}
                    </h3>

                    <div class="mt-3 space-y-2.5" *ngIf="hasMeaningfulBenefits">
                        <ng-container *ngFor="let benefit of formattedPlan?.benefits">
                            <div
                                *ngIf="benefit.key !== 'OCR'"
                                class="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-200"
                            >
                                <mat-icon
                                    class="!h-4 !w-4 shrink-0 !text-base text-emerald-600 dark:text-emerald-400"
                                    aria-hidden="true"
                                    >check_circle</mat-icon
                                >
                                <span>{{ 'pricing.' + benefit.key | transloco }}</span>
                                <span
                                    *ngIf="benefit.value"
                                    class="ml-auto font-medium tabular-nums text-xs text-zinc-500 dark:text-zinc-400"
                                    >{{ benefit.value }}</span
                                >
                            </div>
                        </ng-container>
                    </div>

                    <div *ngIf="!hasMeaningfulBenefits" class="mt-3">
                        <p class="text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                            {{ 'subscriptionPlans.dialog.includedFallback' | transloco }}
                        </p>
                        <div class="mt-3 space-y-2">
                            <div
                                class="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-200"
                            >
                                <mat-icon
                                    class="!h-4 !w-4 shrink-0 !text-base text-emerald-600 dark:text-emerald-400"
                                    aria-hidden="true"
                                    >check_circle</mat-icon
                                >
                                <span>{{
                                    'subscriptionPlans.dialog.includedFallbackBullet1' | transloco
                                }}</span>
                            </div>
                            <div
                                class="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-200"
                            >
                                <mat-icon
                                    class="!h-4 !w-4 shrink-0 !text-base text-emerald-600 dark:text-emerald-400"
                                    aria-hidden="true"
                                    >check_circle</mat-icon
                                >
                                <span>{{
                                    'subscriptionPlans.dialog.includedFallbackBullet2' | transloco
                                }}</span>
                            </div>
                        </div>
                        <button
                            type="button"
                            *ngIf="hasBetterDiscountOptions"
                            class="mt-4 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-white dark:focus-visible:ring-zinc-100"
                            (click)="onCompareDiscountedPlans()"
                        >
                            <span>{{
                                'subscriptionPlans.dialog.compareDiscountedPlansShort' | transloco
                            }}</span>
                            <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">arrow_forward</mat-icon>
                        </button>
                    </div>
                </div>
            </div>

            <!-- RIGHT: Order Summary -->
            <div class="bg-zinc-50/75 p-6 dark:bg-zinc-950/60">
                <h3
                    class="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                >
                    {{ 'subscriptionPlans.dialog.orderSummary' | transloco }}
                </h3>

                <div class="mt-4">
                    <ng-container
                        *ngIf="!formattedPlan?.showUsageEstimateSummary; else dialogUsageHero"
                    >
                        <div class="flex items-baseline justify-between gap-2">
                            <span class="text-sm text-zinc-700 dark:text-zinc-200">
                                {{ formattedPlan?.name }}
                                {{ 'subscriptionPlans.dialog.planLabel' | transloco }}
                            </span>
                            <span
                                class="text-2xl font-bold tabular-nums tracking-tight text-zinc-900 dark:text-white"
                                >\${{ formattedPlan?.amountByMonth | number: '1.0-0'
                                }}<span
                                    class="ml-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400"
                                    >/{{ 'subscriptionPlans.interval.month' | transloco }}</span
                                ></span
                            >
                        </div>
                        <p
                            *ngIf="formattedPlan?.interval === 'year'"
                            class="mt-2 text-xs tabular-nums text-zinc-500 dark:text-zinc-400"
                        >
                            {{ 'subscriptionPlans.dialog.monthlyEquivalent' | transloco }}: \${{
                                formattedPlan?.amountByMonth | number: '1.2-2'
                            }}/{{ 'subscriptionPlans.interval.month' | transloco }}
                        </p>
                    </ng-container>
                    <ng-template #dialogUsageHero>
                        <span
                            class="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                        >
                            {{ 'subscriptionPlans.requestSlider.estimatedTotal' | transloco }}
                        </span>
                        <div class="mt-2 flex items-baseline gap-1">
                            <span class="text-lg font-semibold text-zinc-700 dark:text-zinc-200"
                                >$</span
                            >
                            <span
                                class="text-4xl font-bold tabular-nums tracking-tight text-zinc-900 dark:text-white"
                                >{{ formattedPlan?.estimatedTotal | number: '1.0-0' }}</span
                            >
                            <span class="text-sm text-zinc-500 dark:text-zinc-400"
                                >/{{ 'subscriptionPlans.interval.month' | transloco }}</span
                            >
                        </div>
                        <p class="mt-2 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                            ~{{ formatNumber(formattedPlan?.requestsPerMonth) }}
                            {{ 'subscriptionPlans.requestSlider.requests' | transloco }}
                            \xB7
                            <span class="font-semibold text-zinc-900 dark:text-zinc-100"
                                >\${{ formattedPlan?.effectiveCostPerReq | number: '1.2-4' }}</span
                            >
                            {{ 'subscriptionPlans.requestSlider.perRequest' | transloco }}
                        </p>
                        <p
                            *ngIf="formattedPlan?.includedRequests"
                            class="mt-1 text-xs tabular-nums text-zinc-500 dark:text-zinc-400"
                        >
                            {{
                                'subscriptionPlans.card.includes'
                                    | transloco
                                        : {
                                              requests:
                                                  (formattedPlan?.includedRequests
                                                  | number: '1.0-0'),
                                          }
                            }}
                        </p>
                        <p
                            *ngIf="recommendedPlanName && recommendedPlanName === newPlan?.name"
                            class="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400"
                        >
                            {{ 'subscriptionPlans.card.lowestForVolume' | transloco }}
                        </p>
                        <p
                            *ngIf="costDeltaVsBest > 0 && recommendedPlanName"
                            class="mt-2 text-xs font-medium tabular-nums text-indigo-700 dark:text-indigo-300"
                        >
                            {{
                                'subscriptionPlans.card.deltaVsBest'
                                    | transloco
                                        : {
                                              amount: (costDeltaVsBest | number: '1.0-0'),
                                              interval:
                                                  ('subscriptionPlans.interval.month' | transloco),
                                              plan: recommendedPlanName,
                                          }
                            }}
                        </p>
                        <p
                            *ngIf="formattedPlan?.interval === 'year'"
                            class="mt-2 text-xs italic text-zinc-500 dark:text-zinc-400"
                        >
                            {{ 'subscriptionPlans.billedAnnually' | transloco }}
                        </p>
                    </ng-template>
                </div>

                <p
                    *ngIf="formattedPlan?.showUsageEstimateSummary"
                    class="mt-3 text-xs text-zinc-500 dark:text-zinc-400"
                >
                    {{ 'subscriptionPlans.dialog.usageNote' | transloco }}
                </p>

                <!-- Bring-Back Promo Callout (Indigo/Blue Enterprise Gradient) -->
                <div
                    *ngIf="showBringBackPromo"
                    class="mt-4 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-3.5 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
                >
                    <div class="flex items-start gap-2.5">
                        <div
                            class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-100/80 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300"
                        >
                            <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">local_offer</mat-icon>
                        </div>
                        <div class="min-w-0 space-y-1.5">
                            <p
                                class="inline-flex rounded-full border border-indigo-200/90 bg-white/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-200"
                            >
                                {{
                                    'subscriptionPlans.dialog.bringBack.badge'
                                        | transloco: { multiplier: bringBackMultiplier }
                                }}
                            </p>
                            <p
                                class="text-sm font-semibold tabular-nums leading-snug text-zinc-900 dark:text-white"
                            >
                                {{
                                    'subscriptionPlans.dialog.bringBack.payReceive'
                                        | transloco
                                            : {
                                                  payUsd: bringBackPayUsd,
                                                  receiveUsd: bringBackReceiveUsd,
                                                  multiplier: bringBackMultiplier,
                                              }
                                }}
                            </p>
                            <p
                                class="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300"
                            >
                                {{
                                    'subscriptionPlans.dialog.bringBack.note'
                                        | transloco
                                            : {
                                                  multiplier: bringBackMultiplier,
                                                  payUsd: bringBackPayUsd,
                                              }
                                }}
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Dates -->
                <div
                    class="mt-5 grid grid-cols-2 gap-2 rounded-xl border border-zinc-200/85 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/80"
                >
                    <div>
                        <span
                            class="block text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                        >
                            {{ 'subscriptionPlans.dialog.starts' | transloco }}
                        </span>
                        <span class="mt-1 block text-xs font-medium tabular-nums text-zinc-900 dark:text-white">
                            {{ formattedPlan?.startDate | date: 'mediumDate' }}
                        </span>
                    </div>
                    <div>
                        <span
                            class="block text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                        >
                            {{ 'subscriptionPlans.dialog.renews' | transloco }}
                        </span>
                        <span class="mt-1 block text-xs font-medium tabular-nums text-zinc-900 dark:text-white">
                            {{ formattedPlan?.endDate | date: 'mediumDate' }}
                        </span>
                    </div>
                </div>

                <!-- Plan change indicator -->
                <div
                    *ngIf="currentPlan"
                    class="mt-4 flex items-center justify-between gap-3 rounded-xl border border-zinc-200/85 bg-white p-3 text-xs dark:border-zinc-800 dark:bg-zinc-900/80"
                >
                    <div class="flex flex-col">
                        <span
                            class="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                            >{{ 'subscriptionPlans.dialog.from' | transloco }}</span
                        >
                        <span class="mt-0.5 text-sm font-medium text-zinc-900 dark:text-white">{{
                            currentPlan?.name || ''
                        }}</span>
                    </div>
                    <mat-icon class="!h-4 !w-4 !text-base text-zinc-400 dark:text-zinc-500" aria-hidden="true">arrow_forward</mat-icon>
                    <div class="flex flex-col text-right">
                        <span
                            class="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                            >{{ 'subscriptionPlans.dialog.to' | transloco }}</span
                        >
                        <span class="mt-0.5 text-sm font-medium text-zinc-900 dark:text-white">{{
                            formattedPlan?.name
                        }}</span>
                    </div>
                </div>

                <p class="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                    {{ 'subscriptionPlans.dialog.cancelNote' | transloco }}
                </p>

                <div class="mt-5 flex gap-2">
                    <button
                        type="button"
                        class="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-4 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                        (click)="onCancel()"
                    >
                        {{ 'subscriptionPlans.dialog.cancel' | transloco }}
                    </button>
                    <button
                        type="button"
                        class="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                        (click)="onConfirm()"
                    >
                        {{ confirmActionTranslocoKey | transloco }}
                    </button>
                </div>

                <div
                    class="mt-4 flex items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400"
                >
                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">lock</mat-icon>
                    <span>{{ 'subscriptionPlans.dialog.secureTransaction' | transloco }}</span>
                </div>
            </div>
        </div>
    </div>
</div>
`, styles: ["/* src/app/modules/subscription-plans/plan-change-dialog/plan-change-dialog.component.scss */\n/*# sourceMappingURL=plan-change-dialog.component.css.map */\n"] }]
  }], null, { currentPlan: [{
    type: Input
  }], newPlan: [{
    type: Input
  }], allPlans: [{
    type: Input
  }], isOpen: [{
    type: Input
  }], requestsPerMonth: [{
    type: Input
  }], bringBackOffer: [{
    type: Input
  }], costDeltaVsBest: [{
    type: Input
  }], recommendedPlanName: [{
    type: Input
  }], confirm: [{
    type: Output
  }], cancel: [{
    type: Output
  }], comparePlans: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlanChangeDialogComponent, { className: "PlanChangeDialogComponent", filePath: "src/app/modules/subscription-plans/plan-change-dialog/plan-change-dialog.component.ts", lineNumber: 21 });
})();

// src/app/modules/subscription-plans/unified-pricing-matrix/unified-pricing-matrix.data.ts
var UNIFIED_PRICING_TABLES = {
  smartcheck: [
    {
      label: "Global SmartCheck API Discount (All 240+ Official Registries)",
      code: "group: apiRequest",
      badge: "Applied automatically",
      payg: "List price",
      basic: "\u2212$0.05 / req",
      plus: "\u2212$0.10 / req",
      business: "\u2212$0.15 / req",
      enterprise: "\u2212$0.20 / req"
    },
    {
      label: "Official Government ID & Citizen Lookups (51+ countries)",
      code: "identity_validation (e.g. CO C\xE9dula, MX CURP, PE DNI)",
      payg: "$0.300",
      basic: "$0.250",
      plus: "$0.200",
      business: "$0.150",
      enterprise: "$0.100"
    },
    {
      label: "Business & KYB Official Registry Lookups (RUES, SAT, etc.)",
      code: "business_validation",
      payg: "$0.300",
      basic: "$0.250",
      plus: "$0.200",
      business: "$0.150",
      enterprise: "$0.100"
    },
    {
      label: "Background & Criminal Record Checks",
      code: "background_check",
      payg: "$0.300",
      basic: "$0.250",
      plus: "$0.200",
      business: "$0.150",
      enterprise: "$0.100"
    },
    {
      label: "Vehicle, License Plate & Driver Lookups (RUNT, SIMIT, etc.)",
      code: "vehicle_validation",
      payg: "$0.300",
      basic: "$0.250",
      plus: "$0.200",
      business: "$0.150",
      enterprise: "$0.100"
    },
    {
      label: "Global AML / Sanctions & PEP Screening (OFAC, UN, Interpol)",
      code: "world_api_aml_screening",
      payg: "$0.120",
      basic: "$0.100",
      plus: "$0.080",
      business: "$0.060",
      enterprise: "$0.040"
    },
    {
      label: "Global Phone Number Lookup & Carrier Intelligence",
      code: "world_api_phone_lookup",
      payg: "$0.090",
      basic: "$0.080",
      plus: "$0.070",
      business: "$0.060",
      enterprise: "$0.050"
    },
    {
      label: "SmartBatch, SmartReports & SmartFleet Orchestration Fee",
      payg: "$0.00",
      basic: "$0.00",
      plus: "$0.00",
      business: "$0.00",
      enterprise: "$0.00"
    }
  ],
  smartfleet: [
    {
      label: "Global Plan API Discount (Applied Automatically \u2014 Zero Double-Billing)",
      code: "group: apiRequest",
      badge: "Same as SmartCheck",
      payg: "List price",
      basic: "\u2212$0.05 / req",
      plus: "\u2212$0.10 / req",
      business: "\u2212$0.15 / req",
      enterprise: "\u2212$0.20 / req"
    },
    {
      label: "SmartFleet Monitoring, Scheduling & Alerting Fee",
      badge: "Included",
      payg: "$0.00",
      basic: "$0.00",
      plus: "$0.00",
      business: "$0.00",
      enterprise: "$0.00"
    },
    {
      label: "Vehicle SOAT & RTM Complete Check (by Plate)",
      code: "colombia_api_vehicle_complete_by_plate",
      payg: "$0.400",
      basic: "$0.350",
      plus: "$0.300",
      business: "$0.250",
      enterprise: "$0.200"
    },
    {
      label: "Traffic Fines Check (by Plate or Driver Document)",
      code: "colombia_api_simit_plate",
      payg: "$0.300",
      basic: "$0.250",
      plus: "$0.200",
      business: "$0.150",
      enterprise: "$0.100"
    },
    {
      label: "Driver License Verification (Official Registry)",
      code: "colombia_api_driver",
      payg: "$0.600",
      basic: "$0.550",
      plus: "$0.500",
      business: "$0.450",
      enterprise: "$0.400"
    },
    {
      label: "Monitored Vehicles & Drivers Allowance",
      payg: "50 assets",
      basic: "100 assets",
      plus: "500 assets",
      business: "2,500 assets",
      enterprise: "10,000 assets"
    },
    {
      label: "Sandbox Mobility Lab (Simulated Fleet Monitoring)",
      payg: "$0.00",
      basic: "$0.00",
      plus: "$0.00",
      business: "$0.00",
      enterprise: "$0.00"
    }
  ],
  human: [
    {
      label: "HumanID Static Encrypt (No Liveness)",
      code: "human-ids",
      payg: "$0.080",
      basic: "$0.070",
      plus: "$0.070",
      business: "$0.070",
      enterprise: "$0.070"
    },
    {
      label: "HumanID One-Time Liveness",
      code: "human-id-liveness-one-time",
      payg: "$0.100",
      basic: "$0.095",
      plus: "$0.085",
      business: "$0.075",
      enterprise: "$0.070"
    },
    {
      label: "HumanID Active User w/ Liveness (Unlimited checks/mo \xB7 waives SmartAccess MAU)",
      code: "human-id-liveness-active-user",
      badge: "2+ checks/mo saves",
      payg: "$0.200/mo",
      basic: "$0.190/mo",
      plus: "$0.170/mo",
      business: "$0.150/mo",
      enterprise: "$0.140/mo"
    },
    {
      label: "HumanID Preview (Metadata Read)",
      code: "human-id-preview",
      payg: "$0.001",
      basic: "$0.001",
      plus: "$0.0005",
      business: "$0.0005",
      enterprise: "$0.0001"
    },
    {
      label: "Stateless Face Compare 1:1 (Selfie vs. ID \xB7 zero storage)",
      code: "face_recognition_compare",
      payg: "$0.030",
      basic: "$0.025",
      plus: "$0.020",
      business: "$0.015",
      enterprise: "$0.010"
    },
    {
      label: "Optional Face Storage (Settings opt-in \xB7 disabled by default)",
      code: "biometric_face_storage_gb",
      payg: "$10/GB/mo",
      basic: "$10/GB/mo",
      plus: "$10/GB/mo",
      business: "$10/GB/mo",
      enterprise: "$10/GB/mo"
    }
  ],
  liveness: [
    {
      label: "Document OCR \u2014 Scan Agent",
      code: "ocr_scan_agent",
      badge: "Recommended",
      payg: "$0.070",
      basic: "$0.060",
      plus: "$0.050",
      business: "$0.040",
      enterprise: "$0.025"
    },
    {
      label: "Document OCR \u2014 Scan Studio v3 (Specialized MRZ / PDF417)",
      code: "ocr_scan_studio",
      payg: "$0.200",
      basic: "$0.180",
      plus: "$0.160",
      business: "$0.140",
      enterprise: "$0.125"
    },
    {
      label: "Document Liveness (per enabled pipeline, 1\u20134)",
      code: "document-liveness",
      payg: "$0.240",
      basic: "$0.190",
      plus: "$0.140",
      business: "$0.090",
      enterprise: "$0.040"
    },
    {
      label: "AI Forensic Report (includeForensicReport)",
      payg: "Included",
      basic: "Included",
      plus: "Included",
      business: "Included",
      enterprise: "Included"
    },
    {
      label: "Quality / Blurry Image Retries (up to 3 free per session)",
      payg: "$0.00",
      basic: "$0.00",
      plus: "$0.00",
      business: "$0.00",
      enterprise: "$0.00"
    }
  ],
  enroll: [
    {
      label: "SmartEnroll Registration Base Session",
      code: "smart_enroll_unit",
      payg: "$0.00",
      basic: "$0.00",
      plus: "$0.00",
      business: "$0.00",
      enterprise: "$0.00"
    },
    {
      label: "Core KYC Stack (Scan Agent + HumanID Liveness + Face 1:1)",
      badge: "Best value",
      payg: "$0.200",
      basic: "$0.180",
      plus: "$0.155",
      business: "$0.130",
      enterprise: "$0.105"
    },
    {
      label: "Email OTP Verification",
      code: "communication_global_email_otp",
      payg: "$0.010",
      basic: "$0.008",
      plus: "$0.006",
      business: "$0.004",
      enterprise: "$0.002"
    },
    {
      label: "SMS OTP Delivery (Country-dynamic carrier rates \xB7 US from ~$0.015)",
      code: "communication_messaging_sms",
      payg: "Dynamic*",
      basic: "-10% mgn",
      plus: "-15% mgn",
      business: "-20% mgn",
      enterprise: "Pass-thru"
    },
    {
      label: "WhatsApp OTP Delivery (Country-dynamic Meta rates)",
      code: "communication_global_messaging_whatsapp",
      payg: "Dynamic*",
      basic: "-10% mgn",
      plus: "-15% mgn",
      business: "-20% mgn",
      enterprise: "Pass-thru"
    },
    {
      label: "Official Government ID Lookup (51+ countries)",
      payg: "$0.300",
      basic: "$0.250",
      plus: "$0.200",
      business: "$0.150",
      enterprise: "$0.100"
    },
    {
      label: "Global AML / Sanctions Screening",
      payg: "$0.120",
      basic: "$0.100",
      plus: "$0.080",
      business: "$0.060",
      enterprise: "$0.040"
    }
  ],
  access: [
    {
      label: "Free Monthly Active Users (MAU) Included",
      payg: "500 / mo",
      basic: "1,000 / mo",
      plus: "2,500 / mo",
      business: "5,000 / mo",
      enterprise: "10,000 / mo"
    },
    {
      label: "Active User (MAU) beyond free tier (waived if HumanID Active User)",
      code: "smart_access_mau",
      badge: "Zero double-billing",
      payg: "$0.020",
      basic: "$0.015",
      plus: "$0.012",
      business: "$0.009",
      enterprise: "$0.005"
    },
    {
      label: "Passkey / OIDC / Magic Link / TOTP Delivery",
      payg: "$0.00",
      basic: "$0.00",
      plus: "$0.00",
      business: "$0.00",
      enterprise: "$0.00"
    },
    {
      label: "Biometric Step-Up (HumanID One-Time Liveness)",
      code: "smart_access_biometric_step_up",
      payg: "$0.100",
      basic: "$0.095",
      plus: "$0.085",
      business: "$0.075",
      enterprise: "$0.070"
    },
    {
      label: "SMS / WhatsApp OTP Delivery (Country-dynamic)",
      payg: "Dynamic*",
      basic: "Dynamic*",
      plus: "Dynamic*",
      business: "Dynamic*",
      enterprise: "Dynamic*"
    },
    {
      label: "Sandbox Authentication Testing",
      payg: "$0.00",
      basic: "$0.00",
      plus: "$0.00",
      business: "$0.00",
      enterprise: "$0.00"
    }
  ]
};
function normalizeUnifiedPricingTab(focus) {
  const raw = String(focus || "").toLowerCase();
  if (raw.includes("fleet"))
    return "smartfleet";
  if (raw.includes("enroll") || raw.includes("business") || raw.includes("kyc"))
    return "enroll";
  if (raw.includes("access") || raw.includes("mau"))
    return "access";
  if (raw.includes("ocr") || raw.includes("scan") || raw.includes("liveness"))
    return "liveness";
  if (raw.includes("human") || raw.includes("bio") || raw.includes("zelf"))
    return "human";
  return "smartcheck";
}

// src/app/modules/subscription-plans/unified-pricing-matrix/unified-pricing-matrix.component.ts
function UnifiedPricingMatrixComponent_button_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function UnifiedPricingMatrixComponent_button_30_Template_button_click_0_listener() {
      const tab_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setTab(tab_r2.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.activeTab === tab_r2.id ? "bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:bg-white/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-white");
    \u0275\u0275attribute("aria-selected", ctx_r2.activeTab === tab_r2.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tab_r2.label, " ");
  }
}
function UnifiedPricingMatrixComponent_tr_48_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.badge, " ");
  }
}
function UnifiedPricingMatrixComponent_tr_48_code_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.code, " ");
  }
}
function UnifiedPricingMatrixComponent_tr_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 26)(1, "td", 27)(2, "div", 28)(3, "span", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, UnifiedPricingMatrixComponent_tr_48_span_5_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, UnifiedPricingMatrixComponent_tr_48_code_6_Template, 2, 1, "code", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 32);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 32);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 32);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 32);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 33);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", row_r4.label, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", row_r4.badge);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", row_r4.code);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.isFreeValue(row_r4.payg) ? "font-semibold text-emerald-700 dark:text-emerald-400" : "text-zinc-600 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.payg, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.isFreeValue(row_r4.basic) ? "font-semibold text-emerald-700 dark:text-emerald-400" : "text-zinc-600 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.basic, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.isFreeValue(row_r4.plus) ? "font-semibold text-emerald-700 dark:text-emerald-400" : "text-zinc-600 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.plus, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.isFreeValue(row_r4.business) ? "font-semibold text-emerald-700 dark:text-emerald-400" : "text-zinc-600 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.business, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.isFreeValue(row_r4.enterprise) ? "text-emerald-700 dark:text-emerald-400" : "text-zinc-900 dark:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.enterprise, " ");
  }
}
var UnifiedPricingMatrixComponent = class _UnifiedPricingMatrixComponent {
  constructor() {
    this.focus = null;
    this.activeTab = "smartcheck";
    this.tabs = [
      { id: "smartcheck", label: "SmartCheck" },
      { id: "smartfleet", label: "SmartFleet" },
      { id: "human", label: "HumanID & Liveness" },
      { id: "liveness", label: "OCR & Doc Liveness" },
      { id: "enroll", label: "SmartEnroll" },
      { id: "access", label: "SmartAccess" }
    ];
  }
  ngOnChanges(changes) {
    if (changes["focus"] && this.focus) {
      this.activeTab = normalizeUnifiedPricingTab(this.focus);
    }
  }
  get activeRows() {
    return UNIFIED_PRICING_TABLES[this.activeTab] || [];
  }
  setTab(tab) {
    this.activeTab = tab;
  }
  isFreeValue(val) {
    return val === "$0.00" || val === "Included";
  }
  static {
    this.\u0275fac = function UnifiedPricingMatrixComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UnifiedPricingMatrixComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UnifiedPricingMatrixComponent, selectors: [["app-unified-pricing-matrix"]], inputs: { focus: "focus" }, features: [\u0275\u0275NgOnChangesFeature], decls: 65, vars: 2, consts: [[1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "flex-col", "gap-4", "border-b", "border-zinc-200/80", "px-5", "py-5", "dark:border-zinc-800", "md:px-6"], [1, "space-y-1.5"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-3", "py-1", "text-[11px]", "font-semibold", "text-indigo-800", "dark:border-indigo-900/60", "dark:from-indigo-950/60", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-200"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-indigo-600", "dark:bg-indigo-400"], ["id", "unified-pricing-matrix-heading", 1, "text-lg", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "text-xs", "leading-5", "text-zinc-500", "dark:text-zinc-400"], [1, "font-medium", "text-zinc-800", "dark:text-zinc-200"], [1, "font-semibold", "tabular-nums", "text-emerald-700", "dark:text-emerald-400"], ["role", "tablist", "aria-label", "Product pricing categories", 1, "inline-flex", "w-fit", "max-w-full", "flex-nowrap", "items-center", "gap-1", "overflow-x-auto", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-100/80", "p-1", "dark:border-zinc-800", "dark:bg-zinc-950/70"], ["type", "button", "role", "tab", "class", "shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1 dark:focus-visible:ring-zinc-100", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["tabindex", "0", "role", "region", "aria-labelledby", "unified-pricing-matrix-heading", 1, "overflow-x-auto", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-inset", "focus-visible:ring-zinc-900", "dark:focus-visible:ring-zinc-100"], [1, "w-full", "min-w-[680px]", "border-collapse", "text-left", "text-xs"], [1, "sticky", "top-0", "z-10"], [1, "border-b", "border-zinc-200/85", "bg-zinc-50/95", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:border-zinc-800", "dark:bg-zinc-950/90", "dark:text-zinc-400"], ["scope", "col", 1, "px-5", "py-3"], ["scope", "col", 1, "px-3", "py-3", "font-mono"], ["scope", "col", 1, "px-4", "py-3", "font-mono", "text-zinc-900", "dark:text-zinc-100"], [1, "divide-y", "divide-zinc-200/70", "dark:divide-zinc-800/80"], ["class", "transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-t", "border-indigo-200/80", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-5", "py-3.5", "text-xs", "text-zinc-700", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-zinc-300", "md:px-6"], [1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "tabular-nums", "font-medium"], ["routerLink", "/settings/data-retention", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "px-1", "py-0.5", "font-semibold", "text-indigo-700", "underline-offset-4", "hover:underline", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-indigo-600", "dark:text-indigo-300"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-sm"], ["type", "button", "role", "tab", 1, "shrink-0", "whitespace-nowrap", "rounded-lg", "px-3.5", "py-1.5", "text-xs", "font-semibold", "transition-all", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-1", "dark:focus-visible:ring-zinc-100", 3, "click", "ngClass"], [1, "transition-colors", "hover:bg-zinc-50/80", "dark:hover:bg-zinc-800/40"], [1, "px-5", "py-3"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "font-medium", "text-zinc-900", "dark:text-zinc-100"], ["class", "rounded-full border border-indigo-200/90 bg-indigo-50/90 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-200", 4, "ngIf"], ["class", "mt-0.5 block font-mono text-[11px] text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "px-3", "py-3", "font-mono", "tabular-nums", 3, "ngClass"], [1, "px-4", "py-3", "font-mono", "font-semibold", "tabular-nums", 3, "ngClass"], [1, "rounded-full", "border", "border-indigo-200/90", "bg-indigo-50/90", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-indigo-700", "dark:border-indigo-800/70", "dark:bg-indigo-950/60", "dark:text-indigo-200"], [1, "mt-0.5", "block", "font-mono", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"]], template: function UnifiedPricingMatrixComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
        \u0275\u0275element(4, "span", 4);
        \u0275\u0275elementStart(5, "span");
        \u0275\u0275text(6, "One Global Subscription \xB7 Unified Credits \xB7 Zero Face Storage");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "h2", 5);
        \u0275\u0275text(8, " Unified Per-Item Credit Pricing ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "p", 6);
        \u0275\u0275text(10, " Your single Global Subscription unlocks volume credit rates across ");
        \u0275\u0275elementStart(11, "strong", 7);
        \u0275\u0275text(12, "SmartCheck");
        \u0275\u0275elementEnd();
        \u0275\u0275text(13, ", ");
        \u0275\u0275elementStart(14, "strong", 7);
        \u0275\u0275text(15, "SmartFleet");
        \u0275\u0275elementEnd();
        \u0275\u0275text(16, ", ");
        \u0275\u0275elementStart(17, "strong", 7);
        \u0275\u0275text(18, "SmartEnroll");
        \u0275\u0275elementEnd();
        \u0275\u0275text(19, ", ");
        \u0275\u0275elementStart(20, "strong", 7);
        \u0275\u0275text(21, "SmartAccess");
        \u0275\u0275elementEnd();
        \u0275\u0275text(22, ", and ");
        \u0275\u0275elementStart(23, "strong", 7);
        \u0275\u0275text(24, "HumanID");
        \u0275\u0275elementEnd();
        \u0275\u0275text(25, ". Top-up credits are valid for 12 months; Sandbox Mode is always ");
        \u0275\u0275elementStart(26, "span", 8);
        \u0275\u0275text(27, "$0.00");
        \u0275\u0275elementEnd();
        \u0275\u0275text(28, ". ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "div", 9);
        \u0275\u0275template(30, UnifiedPricingMatrixComponent_button_30_Template, 2, 3, "button", 10);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(31, "div", 11)(32, "table", 12)(33, "thead", 13)(34, "tr", 14)(35, "th", 15);
        \u0275\u0275text(36, "Billable Step / Feature");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "th", 16);
        \u0275\u0275text(38, "Pay-as-you-go");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "th", 16);
        \u0275\u0275text(40, "SmartBasic");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "th", 16);
        \u0275\u0275text(42, "SmartPlus");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "th", 16);
        \u0275\u0275text(44, "SmartBusiness");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "th", 17);
        \u0275\u0275text(46, "SmartEnterprise");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(47, "tbody", 18);
        \u0275\u0275template(48, UnifiedPricingMatrixComponent_tr_48_Template, 17, 13, "tr", 19);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(49, "div", 20)(50, "span")(51, "strong", 21);
        \u0275\u0275text(52, "Privacy-First Default:");
        \u0275\u0275elementEnd();
        \u0275\u0275text(53, " Face templates are never stored when using ");
        \u0275\u0275elementStart(54, "strong", 21);
        \u0275\u0275text(55, "HumanID");
        \u0275\u0275elementEnd();
        \u0275\u0275text(56, ". Need legacy 1:N face storage? Opt in anytime (");
        \u0275\u0275elementStart(57, "span", 22);
        \u0275\u0275text(58, "$10/GB/mo");
        \u0275\u0275elementEnd();
        \u0275\u0275text(59, ") under Settings. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(60, "a", 23)(61, "span");
        \u0275\u0275text(62, "Manage Biometric Storage");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(63, "mat-icon", 24);
        \u0275\u0275text(64, "arrow_forward");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(30);
        \u0275\u0275property("ngForOf", ctx.tabs);
        \u0275\u0275advance(18);
        \u0275\u0275property("ngForOf", ctx.activeRows);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, MatIconModule, MatIcon, RouterModule, RouterLink], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UnifiedPricingMatrixComponent, [{
    type: Component,
    args: [{ selector: "app-unified-pricing-matrix", standalone: true, imports: [CommonModule, MatIconModule, RouterModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section
    class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
>
    <!-- Header & Category Tabs -->
    <div
        class="flex flex-col gap-4 border-b border-zinc-200/80 px-5 py-5 dark:border-zinc-800 md:px-6"
    >
        <div class="space-y-1.5">
            <div
                class="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-3 py-1 text-[11px] font-semibold text-indigo-800 dark:border-indigo-900/60 dark:from-indigo-950/60 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-200"
            >
                <span class="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" aria-hidden="true"></span>
                <span>One Global Subscription \xB7 Unified Credits \xB7 Zero Face Storage</span>
            </div>
            <h2
                id="unified-pricing-matrix-heading"
                class="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white"
            >
                Unified Per-Item Credit Pricing
            </h2>
            <p class="text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                Your single Global Subscription unlocks volume credit rates across
                <strong class="font-medium text-zinc-800 dark:text-zinc-200">SmartCheck</strong>,
                <strong class="font-medium text-zinc-800 dark:text-zinc-200">SmartFleet</strong>,
                <strong class="font-medium text-zinc-800 dark:text-zinc-200">SmartEnroll</strong>,
                <strong class="font-medium text-zinc-800 dark:text-zinc-200">SmartAccess</strong>,
                and <strong class="font-medium text-zinc-800 dark:text-zinc-200">HumanID</strong>.
                Top-up credits are valid for 12 months; Sandbox Mode is always
                <span class="font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">$0.00</span>.
            </p>
        </div>

        <div
            role="tablist"
            aria-label="Product pricing categories"
            class="inline-flex w-fit max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-zinc-200/85 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-950/70"
        >
            <button
                *ngFor="let tab of tabs"
                type="button"
                role="tab"
                [attr.aria-selected]="activeTab === tab.id"
                (click)="setTab(tab.id)"
                class="shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1 dark:focus-visible:ring-zinc-100"
                [ngClass]="
                    activeTab === tab.id
                        ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-600 hover:bg-white/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-white'
                "
            >
                {{ tab.label }}
            </button>
        </div>
    </div>

    <!-- Per-Item Table -->
    <div
        tabindex="0"
        role="region"
        aria-labelledby="unified-pricing-matrix-heading"
        class="overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100"
    >
        <table class="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead class="sticky top-0 z-10">
                <tr
                    class="border-b border-zinc-200/85 bg-zinc-50/95 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/90 dark:text-zinc-400"
                >
                    <th scope="col" class="px-5 py-3">Billable Step / Feature</th>
                    <th scope="col" class="px-3 py-3 font-mono">Pay-as-you-go</th>
                    <th scope="col" class="px-3 py-3 font-mono">SmartBasic</th>
                    <th scope="col" class="px-3 py-3 font-mono">SmartPlus</th>
                    <th scope="col" class="px-3 py-3 font-mono">SmartBusiness</th>
                    <th scope="col" class="px-4 py-3 font-mono text-zinc-900 dark:text-zinc-100">SmartEnterprise</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-zinc-200/70 dark:divide-zinc-800/80">
                <tr
                    *ngFor="let row of activeRows"
                    class="transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
                >
                    <td class="px-5 py-3">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="font-medium text-zinc-900 dark:text-zinc-100">
                                {{ row.label }}
                            </span>
                            <span
                                *ngIf="row.badge"
                                class="rounded-full border border-indigo-200/90 bg-indigo-50/90 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-200"
                            >
                                {{ row.badge }}
                            </span>
                        </div>
                        <code
                            *ngIf="row.code"
                            class="mt-0.5 block font-mono text-[11px] text-zinc-500 dark:text-zinc-400"
                        >
                            {{ row.code }}
                        </code>
                    </td>
                    <td
                        class="px-3 py-3 font-mono tabular-nums"
                        [ngClass]="
                            isFreeValue(row.payg)
                                ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                                : 'text-zinc-600 dark:text-zinc-300'
                        "
                    >
                        {{ row.payg }}
                    </td>
                    <td
                        class="px-3 py-3 font-mono tabular-nums"
                        [ngClass]="
                            isFreeValue(row.basic)
                                ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                                : 'text-zinc-600 dark:text-zinc-300'
                        "
                    >
                        {{ row.basic }}
                    </td>
                    <td
                        class="px-3 py-3 font-mono tabular-nums"
                        [ngClass]="
                            isFreeValue(row.plus)
                                ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                                : 'text-zinc-600 dark:text-zinc-300'
                        "
                    >
                        {{ row.plus }}
                    </td>
                    <td
                        class="px-3 py-3 font-mono tabular-nums"
                        [ngClass]="
                            isFreeValue(row.business)
                                ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                                : 'text-zinc-600 dark:text-zinc-300'
                        "
                    >
                        {{ row.business }}
                    </td>
                    <td
                        class="px-4 py-3 font-mono font-semibold tabular-nums"
                        [ngClass]="
                            isFreeValue(row.enterprise)
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-zinc-900 dark:text-white'
                        "
                    >
                        {{ row.enterprise }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- Footer Note (Indigo/Blue Enterprise Callout) -->
    <div
        class="flex flex-wrap items-center justify-between gap-3 border-t border-indigo-200/80 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-5 py-3.5 text-xs text-zinc-700 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-zinc-300 md:px-6"
    >
        <span>
            <strong class="font-semibold text-zinc-900 dark:text-white">Privacy-First Default:</strong>
            Face templates are never stored when using
            <strong class="font-semibold text-zinc-900 dark:text-white">HumanID</strong>. Need legacy
            1:N face storage? Opt in anytime (<span class="tabular-nums font-medium">$10/GB/mo</span>)
            under Settings.
        </span>
        <a
            routerLink="/settings/data-retention"
            class="inline-flex items-center gap-1 rounded-lg px-1 py-0.5 font-semibold text-indigo-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-indigo-300"
        >
            <span>Manage Biometric Storage</span>
            <mat-icon class="!h-3.5 !w-3.5 !text-sm" aria-hidden="true">arrow_forward</mat-icon>
        </a>
    </div>
</section>
` }]
  }], null, { focus: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UnifiedPricingMatrixComponent, { className: "UnifiedPricingMatrixComponent", filePath: "src/app/modules/subscription-plans/unified-pricing-matrix/unified-pricing-matrix.component.ts", lineNumber: 19 });
})();

// src/app/modules/subscription-plans/subscription-plans.component.ts
var _c02 = ["plansExploreAnchor"];
var _c12 = (a0) => ({ multiplier: a0 });
var _c22 = (a0, a1) => ({ multiplier: a0, example: a1 });
var _c32 = (a0) => ({ expiresAt: a0 });
var _c42 = (a0, a1) => ({ months: a0, requests: a1 });
var _c5 = (a0, a1, a2) => ({ plan: a0, from: a1, to: a2 });
var _c6 = (a0, a1) => ({ requests: a0, unit: a1 });
var _c7 = (a0, a1, a2) => ({ amount: a0, interval: a1, plan: a2 });
var _c8 = (a0, a1, a2) => ({ requests: a0, unit: a1, plan: a2 });
var _c9 = (a0) => ({ plan: a0 });
var _c10 = (a0, a1, a2) => ({ "border-2 border-zinc-900 shadow-sm dark:border-zinc-100": a0, "border border-zinc-200/85 shadow-xs dark:border-zinc-800": a1, "is-current": a2 });
var _c11 = (a0, a1, a2) => ({ "mt-5": true, "cursor-default border border-emerald-200/90 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300": a0, "bg-zinc-900 text-white shadow-xs hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white": a1, "border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800": a2 });
var _c122 = (a0, a1) => ({ percent: a0, base: a1 });
var _c13 = (a0) => ({ requests: a0 });
function SubscriptionPlansComponent_ng_container_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "subscriptionPlans.title"));
  }
}
function SubscriptionPlansComponent_ng_container_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "subscriptionPlans.titleWithPlan"));
  }
}
function SubscriptionPlansComponent_span_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 50);
    \u0275\u0275element(1, "span", 51);
    \u0275\u0275text(2, " Sandbox \xB7 $0.00 ");
    \u0275\u0275elementEnd();
  }
}
function SubscriptionPlansComponent_ng_container_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "subscriptionPlans.subtitle"));
  }
}
function SubscriptionPlansComponent_ng_container_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "subscriptionPlans.subtitleWithPlan"));
  }
}
function SubscriptionPlansComponent_div_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 52)(1, "button", 53);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_div_27_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.changeInterval("month"));
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 54);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_div_27_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.changeInterval("year"));
    });
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 55);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.selectedInterval === "month" ? "bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r1.selectedInterval === "month");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 7, "subscriptionPlans.monthly"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.selectedInterval === "year" ? "bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r1.selectedInterval === "year");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 9, "subscriptionPlans.yearly"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 11, "subscriptionPlans.save20"));
  }
}
function SubscriptionPlansComponent_ng_container_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 56);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_28_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.manageBilling());
    });
    \u0275\u0275elementStart(2, "mat-icon", 57);
    \u0275\u0275text(3, "settings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 58);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_28_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.currentView === "current" ? ctx_r1.switchToExplore() : ctx_r1.switchToCurrent());
    });
    \u0275\u0275elementStart(8, "mat-icon", 32);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "subscriptionPlans.manageBilling"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.currentView === "current" ? "compare_arrows" : "arrow_back");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 5, ctx_r1.currentView === "current" ? "subscriptionPlans.changePlan" : "subscriptionPlans.backToCurrentPlan"), " ");
  }
}
function SubscriptionPlansComponent_section_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 59)(1, "div", 60)(2, "div", 61)(3, "div", 62)(4, "mat-icon", 63);
    \u0275\u0275text(5, "local_offer");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 64)(7, "p", 65);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "h2", 66);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 67);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 68);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 4, "subscriptionPlans.promo.bringBack.badge"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(12, 6, "subscriptionPlans.promo.bringBack.titleFirstMonth", \u0275\u0275pureFunction1(18, _c12, (ctx_r1.bringBackOffer == null ? null : ctx_r1.bringBackOffer.multiplier) || 2)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(15, 9, "subscriptionPlans.promo.bringBack.bodyFirstMonth", \u0275\u0275pureFunction2(20, _c22, (ctx_r1.bringBackOffer == null ? null : ctx_r1.bringBackOffer.multiplier) || 2, ctx_r1.bringBackPromoExampleCredits)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(19, 15, "subscriptionPlans.promo.bringBack.deadline", \u0275\u0275pureFunction1(23, _c32, \u0275\u0275pipeBind2(18, 12, ctx_r1.bringBackOffer == null ? null : ctx_r1.bringBackOffer.expiresAt, "medium") || "")), " ");
  }
}
function SubscriptionPlansComponent_section_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 69)(1, "div", 70)(2, "div", 71)(3, "div", 62)(4, "mat-icon", 63);
    \u0275\u0275text(5, "auto_awesome");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 64)(7, "span", 72);
    \u0275\u0275text(8, " What's New in Your Billing ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "h2", 66);
    \u0275\u0275text(10, " What's New: One Global Subscription & Lower Biometric Pricing ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 73);
    \u0275\u0275text(12, " One plan now unlocks discounts across SmartCheck, SmartFleet, SmartEnroll, SmartAccess, HumanID, and SmartBusiness \u2014 with zero separate per-product subscriptions. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 74)(14, "span", 75)(15, "mat-icon", 76);
    \u0275\u0275text(16, "savings");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17, " Lower HumanID (from $0.070) & Scan Agent OCR (from $0.025) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 77)(19, "mat-icon", 78);
    \u0275\u0275text(20, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275text(21, " Zero double-billing MAU waiver for HumanID Active Users ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 75)(23, "mat-icon", 79);
    \u0275\u0275text(24, "event_available");
    \u0275\u0275elementEnd();
    \u0275\u0275text(25, " Top-up credits valid for 12 months ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 75)(27, "mat-icon", 76);
    \u0275\u0275text(28, "shield");
    \u0275\u0275elementEnd();
    \u0275\u0275text(29, " 60-day face-storage grace for legacy accounts ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(30, "button", 80);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_section_32_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismissWhatsNewBillingCard());
    });
    \u0275\u0275elementStart(31, "mat-icon", 81);
    \u0275\u0275text(32, "close");
    \u0275\u0275elementEnd()()()();
  }
}
function SubscriptionPlansComponent_ng_container_33_p_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 97)(1, "span", 98);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "subscriptionPlans.statusActive"), " ");
  }
}
function SubscriptionPlansComponent_ng_container_33_p_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 97)(1, "span", 99);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "subscriptionPlans.statusCanceling"), " ");
  }
}
function SubscriptionPlansComponent_ng_container_33_section_42_ng_container_5_div_1_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 107);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const feature_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(feature_r5.value);
  }
}
function SubscriptionPlansComponent_ng_container_33_section_42_ng_container_5_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104)(1, "mat-icon", 105);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, SubscriptionPlansComponent_ng_container_33_section_42_ng_container_5_div_1_span_6_Template, 2, 1, "span", 106);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const feature_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "pricing." + feature_r5.key));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", feature_r5.value && !ctx_r1.isBoolean(feature_r5.value));
  }
}
function SubscriptionPlansComponent_ng_container_33_section_42_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, SubscriptionPlansComponent_ng_container_33_section_42_ng_container_5_div_1_Template, 7, 4, "div", 103);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const feature_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", feature_r5.key !== "OCR");
  }
}
function SubscriptionPlansComponent_ng_container_33_section_42_ng_container_6_div_1_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 107);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const feature_r6 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(feature_r6.value);
  }
}
function SubscriptionPlansComponent_ng_container_33_section_42_ng_container_6_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104)(1, "mat-icon", 105);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, SubscriptionPlansComponent_ng_container_33_section_42_ng_container_6_div_1_span_6_Template, 2, 1, "span", 106);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const feature_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "pricing." + feature_r6.key));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", feature_r6.value && !ctx_r1.isBoolean(feature_r6.value));
  }
}
function SubscriptionPlansComponent_ng_container_33_section_42_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, SubscriptionPlansComponent_ng_container_33_section_42_ng_container_6_div_1_Template, 7, 4, "div", 103);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const feature_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", feature_r6.key !== "OCR");
  }
}
function SubscriptionPlansComponent_ng_container_33_section_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 82)(1, "h3", 100);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 101);
    \u0275\u0275template(5, SubscriptionPlansComponent_ng_container_33_section_42_ng_container_5_Template, 2, 1, "ng-container", 102)(6, SubscriptionPlansComponent_ng_container_33_section_42_ng_container_6_Template, 2, 1, "ng-container", 102);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "subscriptionPlans.whatsIncluded"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.currentSubscription.subscriptionPlan.changesLeft);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.currentSubscription.subscriptionPlan.changesRight);
  }
}
function SubscriptionPlansComponent_ng_container_33_section_43_button_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 112);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_33_section_43_button_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.compareDiscountedPlansFromCurrentCard());
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-icon", 113);
    \u0275\u0275text(5, "arrow_forward");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "subscriptionPlans.dialog.compareDiscountedPlansShort"));
  }
}
function SubscriptionPlansComponent_ng_container_33_section_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 82)(1, "h3", 100);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 108);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 109)(8, "div", 110)(9, "mat-icon", 105);
    \u0275\u0275text(10, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 110)(15, "mat-icon", 105);
    \u0275\u0275text(16, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(20, SubscriptionPlansComponent_ng_container_33_section_43_button_20_Template, 6, 3, "button", 111);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, "subscriptionPlans.whatsIncluded"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 7, "subscriptionPlans.dialog.includedFallback"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 9, "subscriptionPlans.dialog.includedFallbackBullet1"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 11, "subscriptionPlans.dialog.includedFallbackBullet2"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasOtherPlansWithApiDiscountForCurrent);
  }
}
function SubscriptionPlansComponent_ng_container_33_section_44_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 118);
    \u0275\u0275element(1, "div", 119);
    \u0275\u0275elementEnd();
  }
}
function SubscriptionPlansComponent_ng_container_33_section_44_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 120);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "subscriptionPlans.apiBreakdown.empty"), " ");
  }
}
function SubscriptionPlansComponent_ng_container_33_section_44_div_6_option_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 134);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("value", c_r9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCountryDisplayName(c_r9), " ");
  }
}
function SubscriptionPlansComponent_ng_container_33_section_44_div_6_option_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 134);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("value", cat_r10);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCategoryDisplayName(cat_r10), " ");
  }
}
function SubscriptionPlansComponent_ng_container_33_section_44_div_6_ng_container_23_tr_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 137)(1, "td", 138);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const group_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCategoryDisplayName(group_r11.category), " ");
  }
}
function SubscriptionPlansComponent_ng_container_33_section_44_div_6_ng_container_23_tr_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 139);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_33_section_44_div_6_ng_container_23_tr_2_Template_tr_click_0_listener() {
      const feature_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openFeatureModal(feature_r13));
    });
    \u0275\u0275elementStart(1, "td", 140);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 141);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementStart(6, "span", 142);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const feature_r13 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getFeatureDisplayName(feature_r13), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 3, ctx_r1.getEffectivePriceForApi(feature_r13, ctx_r1.currentSubscription.subscriptionPlan), "1.2-4"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 6, "subscriptionPlans.credits"));
  }
}
function SubscriptionPlansComponent_ng_container_33_section_44_div_6_ng_container_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, SubscriptionPlansComponent_ng_container_33_section_44_div_6_ng_container_23_tr_1_Template, 3, 1, "tr", 135)(2, SubscriptionPlansComponent_ng_container_33_section_44_div_6_ng_container_23_tr_2_Template, 9, 8, "tr", 136);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const group_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", group_r11.category);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", group_r11.features)("ngForTrackBy", ctx_r1.trackByFeature);
  }
}
function SubscriptionPlansComponent_ng_container_33_section_44_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 121)(1, "div", 122)(2, "input", 123);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275listener("input", function SubscriptionPlansComponent_ng_container_33_section_44_div_6_Template_input_input_2_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.myListSearchQuery = $event.target.value);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 124);
    \u0275\u0275twoWayListener("ngModelChange", function SubscriptionPlansComponent_ng_container_33_section_44_div_6_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.myListCountryFilter, $event) || (ctx_r1.myListCountryFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(5, "option", 125);
    \u0275\u0275text(6, "All countries");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SubscriptionPlansComponent_ng_container_33_section_44_div_6_option_7_Template, 2, 2, "option", 126);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "select", 124);
    \u0275\u0275twoWayListener("ngModelChange", function SubscriptionPlansComponent_ng_container_33_section_44_div_6_Template_select_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.myListCategoryFilter, $event) || (ctx_r1.myListCategoryFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(9, "option", 125);
    \u0275\u0275text(10, "All categories");
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, SubscriptionPlansComponent_ng_container_33_section_44_div_6_option_11_Template, 2, 2, "option", 126);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 127)(13, "table", 128)(14, "thead", 129)(15, "tr")(16, "th", 130);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th", 131);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "tbody", 132);
    \u0275\u0275template(23, SubscriptionPlansComponent_ng_container_33_section_44_div_6_ng_container_23_Template, 3, 3, "ng-container", 133);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(3, 10, "subscriptionPlans.apiBreakdown.searchPlaceholder"))("value", ctx_r1.myListSearchQuery);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.myListCountryFilter);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.myListCountries);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.myListCategoryFilter);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.myListCategories);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 12, "subscriptionPlans.apiBreakdown.apiName"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (ctx_r1.currentSubscription == null ? null : ctx_r1.currentSubscription.subscriptionPlan == null ? null : ctx_r1.currentSubscription.subscriptionPlan.name) || \u0275\u0275pipeBind1(21, 14, "subscriptionPlans.credits"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.groupedMyListFeatures)("ngForTrackBy", ctx_r1.trackByGroup);
  }
}
function SubscriptionPlansComponent_ng_container_33_section_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 82)(1, "h3", 114);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SubscriptionPlansComponent_ng_container_33_section_44_div_4_Template, 2, 0, "div", 115)(5, SubscriptionPlansComponent_ng_container_33_section_44_p_5_Template, 3, 3, "p", 116)(6, SubscriptionPlansComponent_ng_container_33_section_44_div_6_Template, 24, 16, "div", 117);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "subscriptionPlans.yourApiPrices"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.loadingMyListFeatures);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingMyListFeatures && ctx_r1.filteredMyListFeatures.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingMyListFeatures && ctx_r1.myListFeatures.length > 0);
  }
}
function SubscriptionPlansComponent_ng_container_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "section", 82)(2, "div", 83)(3, "div", 84)(4, "div", 85)(5, "mat-icon", 63);
    \u0275\u0275text(6, "verified");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div")(8, "span", 86);
    \u0275\u0275element(9, "span", 51);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "h2", 87);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 88)(15, "span", 89);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 90);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(21, "div", 91)(22, "div", 92)(23, "span", 93);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "p", 94);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 92)(30, "span", 93);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "p", 94);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 92)(37, "span", 93);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(40, SubscriptionPlansComponent_ng_container_33_p_40_Template, 4, 3, "p", 95)(41, SubscriptionPlansComponent_ng_container_33_p_41_Template, 4, 3, "p", 95);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(42, SubscriptionPlansComponent_ng_container_33_section_42_Template, 7, 5, "section", 96)(43, SubscriptionPlansComponent_ng_container_33_section_43_Template, 21, 13, "section", 96)(44, SubscriptionPlansComponent_ng_container_33_section_44_Template, 7, 6, "section", 96);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 14, "subscriptionPlans.activePlan"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.currentSubscription.name, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("$", \u0275\u0275pipeBind2(17, 16, ctx_r1.currentSubscription.amount || ctx_r1.currentSubscription.subscriptionPlan.amount, "1.0-0"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" /", \u0275\u0275pipeBind1(20, 19, "subscriptionPlans.interval." + ctx_r1.currentSubscription.subscriptionPlan.interval), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 21, "subscriptionPlans.started"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(28, 23, ctx_r1.currentSubscription.startDate, "mediumDate"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(32, 26, "subscriptionPlans.renews"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(35, 28, ctx_r1.currentSubscription.endDate, "mediumDate"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(39, 31, "subscriptionPlans.status"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.currentSubscription.autoRenew);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.currentSubscription.autoRenew);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.currentSubscription && ctx_r1.currentPlanHasIncludedBenefits);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showCurrentPlanIncludedFallback);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.currentSubscription && (ctx_r1.myListFeatures.length > 0 || ctx_r1.loadingMyListFeatures));
  }
}
function SubscriptionPlansComponent_ng_container_34_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 146);
    \u0275\u0275element(1, "div", 147);
    \u0275\u0275elementEnd();
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_9_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 160);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_section_2_div_9_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.resetToUsageBaseline());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "subscriptionPlans.estimator.resetToUsage"), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 157)(1, "span", 158)(2, "mat-icon", 28);
    \u0275\u0275text(3, "insights");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SubscriptionPlansComponent_ng_container_34_section_2_div_9_button_7_Template, 3, 3, "button", 159);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 5, "subscriptionPlans.estimator.usageBaseline", \u0275\u0275pureFunction2(8, _c42, ctx_r1.usageBaselineMonths, \u0275\u0275pipeBind2(5, 2, ctx_r1.usageBaselinePerMonth, "1.0-0"))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !ctx_r1.isAtUsageBaseline);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 121)(1, "label", 161);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 162)(5, "input", 163);
    \u0275\u0275listener("input", function SubscriptionPlansComponent_ng_container_34_section_2_div_10_Template_input_input_5_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onRequestsInput($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 164);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 165)(10, "button", 166);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_section_2_div_10_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.stepRequests(-1));
    });
    \u0275\u0275elementStart(11, "mat-icon", 57);
    \u0275\u0275text(12, "remove");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(13, "span", 167);
    \u0275\u0275elementStart(14, "button", 168);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_section_2_div_10_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.stepRequests(1));
    });
    \u0275\u0275elementStart(15, "mat-icon", 57);
    \u0275\u0275text(16, "add");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "subscriptionPlans.estimator.requestsLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("max", ctx_r1.sliderMax)("value", ctx_r1.sliderValue);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 8, ctx_r1.selectedInterval === "year" ? "subscriptionPlans.requestSlider.requestsPerYear" : "subscriptionPlans.requestSlider.requests"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.sliderValue <= 0);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.sliderValue >= ctx_r1.sliderMax);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_11_div_20_option_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 134);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r19 = ctx.$implicit;
    \u0275\u0275property("value", plan_r19._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", plan_r19.name, " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_11_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 176)(1, "label", 177);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 178);
    \u0275\u0275listener("ngModelChange", function SubscriptionPlansComponent_ng_container_34_section_2_div_11_div_20_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onReferencePlanChange($event));
    });
    \u0275\u0275template(5, SubscriptionPlansComponent_ng_container_34_section_2_div_11_div_20_option_5_Template, 2, 2, "option", 126);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "subscriptionPlans.estimator.referenceLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.budgetReferencePlanId);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.visiblePlans);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 121)(1, "label", 169);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 162)(5, "span", 170);
    \u0275\u0275text(6, "$");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 171);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275listener("input", function SubscriptionPlansComponent_ng_container_34_section_2_div_11_Template_input_input_7_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onBudgetInput($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 164);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 172)(13, "button", 173);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_section_2_div_11_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.stepBudget(-1));
    });
    \u0275\u0275elementStart(14, "mat-icon", 57);
    \u0275\u0275text(15, "remove");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(16, "span", 167);
    \u0275\u0275elementStart(17, "button", 174);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_section_2_div_11_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.stepBudget(1));
    });
    \u0275\u0275elementStart(18, "mat-icon", 57);
    \u0275\u0275text(19, "add");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(20, SubscriptionPlansComponent_ng_container_34_section_2_div_11_div_20_Template, 6, 5, "div", 175);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_7_0;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "subscriptionPlans.estimator.budgetLabel"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 8, "subscriptionPlans.estimator.budgetPlaceholder"))("value", ctx_r1.targetMonthlyBudget);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" /", \u0275\u0275pipeBind1(11, 10, "subscriptionPlans.interval.month"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ((tmp_7_0 = ctx_r1.targetMonthlyBudget) !== null && tmp_7_0 !== void 0 ? tmp_7_0 : 0) <= 0);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r1.visiblePlans.length > 1);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_14_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 181);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_section_2_div_14_button_2_Template_button_click_0_listener() {
      const zone_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.selectZone(zone_r21));
    });
    \u0275\u0275elementStart(2, "span", 182);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const zone_r21 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r1.isActiveZone(zone_r21) ? "bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white")("matTooltip", \u0275\u0275pipeBind2(1, 4, "subscriptionPlans.zones.tooltip", \u0275\u0275pureFunction3(7, _c5, zone_r21.name, ctx_r1.formatNumber(ctx_r1.getZoneFromDisplay(zone_r21)), ctx_r1.formatNumber(ctx_r1.toDisplayVolume(zone_r21.to)))));
    \u0275\u0275attribute("aria-pressed", ctx_r1.isActiveZone(zone_r21));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(zone_r21.name);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 179);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275template(2, SubscriptionPlansComponent_ng_container_34_section_2_div_14_button_2_Template, 4, 11, "button", 180);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 3, "subscriptionPlans.zones.label"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.planZones)("ngForTrackBy", ctx_r1.trackByZone);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_20_ng_container_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const savings_r22 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 6, "subscriptionPlans.verdict.savesVs", \u0275\u0275pureFunction3(9, _c7, \u0275\u0275pipeBind2(2, 1, savings_r22, "1.0-0"), \u0275\u0275pipeBind1(3, 4, "subscriptionPlans.interval." + ctx_r1.selectedInterval), ctx_r1.runnerUpPlan == null ? null : ctx_r1.runnerUpPlan.name)), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_20_p_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 193);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const next_r23 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 6, "subscriptionPlans.verdict.headroom", \u0275\u0275pureFunction3(9, _c8, \u0275\u0275pipeBind2(2, 1, ctx_r1.toDisplayVolume(next_r23.from - 1), "1.0-0"), \u0275\u0275pipeBind1(3, 4, ctx_r1.selectedInterval === "year" ? "subscriptionPlans.requestSlider.requestsPerYear" : "subscriptionPlans.requestSlider.requests"), next_r23.name)), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_20_p_27_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 196);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const delta_r24 = ctx.ngIf;
    \u0275\u0275property("ngClass", delta_r24 > 0 ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" (", delta_r24 > 0 ? "+" : "", "$", \u0275\u0275pipeBind2(2, 3, delta_r24, "1.0-2"), ") ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_20_p_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 193);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "span", 194);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SubscriptionPlansComponent_ng_container_34_section_2_div_20_p_27_span_7_Template, 3, 6, "span", 195);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 4, "subscriptionPlans.estimator.closestFor", \u0275\u0275pureFunction1(12, _c9, ctx_r1.budgetReferencePlan.name)), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("$", \u0275\u0275pipeBind2(5, 7, ctx_r1.getBudgetAchievedTotal(), "1.0-0"), "/", \u0275\u0275pipeBind1(6, 10, "subscriptionPlans.interval.month"), "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.getBudgetDelta());
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 183)(1, "div", 184)(2, "div", 185)(3, "mat-icon", 186);
    \u0275\u0275text(4, "auto_awesome");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 187)(6, "span", 188);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 189)(10, "span", 190);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "number");
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementStart(16, "span", 190);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "number");
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 191);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "number");
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275text(24, ". ");
    \u0275\u0275template(25, SubscriptionPlansComponent_ng_container_34_section_2_div_20_ng_container_25_Template, 5, 13, "ng-container", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, SubscriptionPlansComponent_ng_container_34_section_2_div_20_p_26_Template, 5, 13, "p", 192)(27, SubscriptionPlansComponent_ng_container_34_section_2_div_20_p_27_Template, 8, 14, "p", 192);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const best_r25 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 10, "subscriptionPlans.verdict.label"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(best_r25.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(15, 17, "subscriptionPlans.verdict.fits", \u0275\u0275pureFunction2(30, _c6, \u0275\u0275pipeBind2(13, 12, ctx_r1.sliderValue, "1.0-0"), \u0275\u0275pipeBind1(14, 15, ctx_r1.selectedInterval === "year" ? "subscriptionPlans.requestSlider.requestsPerYear" : "subscriptionPlans.requestSlider.requests"))), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("$", \u0275\u0275pipeBind2(18, 20, ctx_r1.getDisplayEstimatedTotal(best_r25), "1.0-0"), "/", \u0275\u0275pipeBind1(19, 23, "subscriptionPlans.interval." + ctx_r1.selectedInterval), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("($", \u0275\u0275pipeBind2(22, 25, ctx_r1.getEffectiveCostPerRequest(best_r25), "1.2-4"), " ", \u0275\u0275pipeBind1(23, 28, "subscriptionPlans.requestSlider.perRequest"), ")");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.recommendedSavings);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.nextZone);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.estimatorMode === "budget" && ctx_r1.budgetReferencePlan);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 197)(1, "button", 198);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_section_2_div_21_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.showApiBreakdownView());
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 113);
    \u0275\u0275text(6, "arrow_forward");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "subscriptionPlans.apiBreakdown.button"));
  }
}
function SubscriptionPlansComponent_ng_container_34_section_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 82)(1, "div", 148)(2, "div", 149)(3, "button", 150);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_section_2_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setEstimatorMode("requests"));
    });
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 150);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_section_2_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setEstimatorMode("budget"));
    });
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, SubscriptionPlansComponent_ng_container_34_section_2_div_9_Template, 8, 11, "div", 151);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SubscriptionPlansComponent_ng_container_34_section_2_div_10_Template, 17, 10, "div", 117)(11, SubscriptionPlansComponent_ng_container_34_section_2_div_11_Template, 21, 12, "div", 117);
    \u0275\u0275elementStart(12, "div", 121)(13, "input", 152);
    \u0275\u0275listener("input", function SubscriptionPlansComponent_ng_container_34_section_2_Template_input_input_13_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSliderChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, SubscriptionPlansComponent_ng_container_34_section_2_div_14_Template, 3, 5, "div", 153);
    \u0275\u0275elementStart(15, "div", 154)(16, "span");
    \u0275\u0275text(17, "0");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(20, SubscriptionPlansComponent_ng_container_34_section_2_div_20_Template, 28, 33, "div", 155)(21, SubscriptionPlansComponent_ng_container_34_section_2_div_21_Template, 7, 3, "div", 156);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.estimatorMode === "requests" ? "bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white");
    \u0275\u0275attribute("aria-selected", ctx_r1.estimatorMode === "requests");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 18, "subscriptionPlans.estimator.modeRequests"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.estimatorMode === "budget" ? "bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white");
    \u0275\u0275attribute("aria-selected", ctx_r1.estimatorMode === "budget");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 20, "subscriptionPlans.estimator.modeBudget"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.usageBaselinePerMonth != null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.estimatorMode === "requests");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.estimatorMode === "budget");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("--slider-fill-pct", ctx_r1.sliderMax > 0 ? ctx_r1.sliderValue / ctx_r1.sliderMax * 100 : 0, "%");
    \u0275\u0275property("max", ctx_r1.sliderMax)("step", ctx_r1.sliderStep)("value", ctx_r1.sliderValue);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.planZones.length);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.formatNumber(ctx_r1.sliderMax));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.showApiBreakdown && ctx_r1.requestsPerMonth > 0 && ctx_r1.recommendedPlan);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.showApiBreakdown);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 118);
    \u0275\u0275element(1, "div", 119);
    \u0275\u0275elementEnd();
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_p_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 120);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "subscriptionPlans.apiBreakdown.empty"), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_div_13_option_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 134);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r29 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("value", c_r29);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCountryDisplayName(c_r29), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_div_13_option_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 134);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r30 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("value", cat_r30);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCategoryDisplayName(cat_r30), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_div_13_th_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 131);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r31 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", plan_r31.name, " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_div_13_ng_container_21_tr_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 137)(1, "td", 206);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const group_r32 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.apiBreakdownPlans.length + 1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCategoryDisplayName(group_r32.category), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_div_13_ng_container_21_tr_2_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 141);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r35 = ctx.$implicit;
    const feature_r34 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" $", ctx_r1.getCompareTablePriceForApi(feature_r34, plan_r35).toFixed(4), "/req ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_div_13_ng_container_21_tr_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 139);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_section_3_div_13_ng_container_21_tr_2_Template_tr_click_0_listener() {
      const feature_r34 = \u0275\u0275restoreView(_r33).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openFeatureModal(feature_r34));
    });
    \u0275\u0275elementStart(1, "td", 140);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, SubscriptionPlansComponent_ng_container_34_section_3_div_13_ng_container_21_tr_2_td_3_Template, 2, 1, "td", 207);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const feature_r34 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getFeatureDisplayName(feature_r34), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.apiBreakdownPlans)("ngForTrackBy", ctx_r1.trackByPlan);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_div_13_ng_container_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, SubscriptionPlansComponent_ng_container_34_section_3_div_13_ng_container_21_tr_1_Template, 3, 2, "tr", 135)(2, SubscriptionPlansComponent_ng_container_34_section_3_div_13_ng_container_21_tr_2_Template, 4, 3, "tr", 136);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const group_r32 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", group_r32.category);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", group_r32.features)("ngForTrackBy", ctx_r1.trackByFeature);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_div_13_div_22_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 194);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r36 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", plan_r36.name, " = $", \u0275\u0275pipeBind2(2, 2, ctx_r1.getDisplayEstimatedTotal(plan_r36), "1.0-0"), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_div_13_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 208)(1, "span", 209);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SubscriptionPlansComponent_ng_container_34_section_3_div_13_div_22_span_4_Template, 3, 5, "span", 210);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r1.formatNumber(ctx_r1.sliderValue), " ", \u0275\u0275pipeBind1(3, 4, ctx_r1.selectedInterval === "year" ? "subscriptionPlans.requestSlider.requestsPerYear" : "subscriptionPlans.requestSlider.requests"), ": ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.apiBreakdownPlans)("ngForTrackBy", ctx_r1.trackByPlan);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 121)(1, "div", 122)(2, "input", 201);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275listener("input", function SubscriptionPlansComponent_ng_container_34_section_3_div_13_Template_input_input_2_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.apiBreakdownSearchQuery = $event.target.value);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 202);
    \u0275\u0275twoWayListener("ngModelChange", function SubscriptionPlansComponent_ng_container_34_section_3_div_13_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.apiBreakdownCountryFilter, $event) || (ctx_r1.apiBreakdownCountryFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(5, "option", 125);
    \u0275\u0275text(6, "All countries");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SubscriptionPlansComponent_ng_container_34_section_3_div_13_option_7_Template, 2, 2, "option", 126);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "select", 202);
    \u0275\u0275twoWayListener("ngModelChange", function SubscriptionPlansComponent_ng_container_34_section_3_div_13_Template_select_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.apiBreakdownCategoryFilter, $event) || (ctx_r1.apiBreakdownCategoryFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(9, "option", 125);
    \u0275\u0275text(10, "All categories");
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, SubscriptionPlansComponent_ng_container_34_section_3_div_13_option_11_Template, 2, 2, "option", 126);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 203)(13, "table", 128)(14, "thead", 129)(15, "tr")(16, "th", 130);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, SubscriptionPlansComponent_ng_container_34_section_3_div_13_th_19_Template, 2, 1, "th", 204);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "tbody", 132);
    \u0275\u0275template(21, SubscriptionPlansComponent_ng_container_34_section_3_div_13_ng_container_21_Template, 3, 3, "ng-container", 133);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(22, SubscriptionPlansComponent_ng_container_34_section_3_div_13_div_22_Template, 5, 6, "div", 205);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(3, 12, "subscriptionPlans.apiBreakdown.searchPlaceholder"))("value", ctx_r1.apiBreakdownSearchQuery);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.apiBreakdownCountryFilter);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.apiBreakdownCountries);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.apiBreakdownCategoryFilter);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.apiBreakdownCategories);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 14, "subscriptionPlans.apiBreakdown.apiName"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.apiBreakdownPlans)("ngForTrackBy", ctx_r1.trackByPlan);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.groupedFilteredFeatures)("ngForTrackBy", ctx_r1.trackByGroup);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.requestsPerMonth > 0);
  }
}
function SubscriptionPlansComponent_ng_container_34_section_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 82)(1, "div", 26)(2, "h3", 199);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 200);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_section_3_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.hideApiBreakdownView());
    });
    \u0275\u0275elementStart(6, "mat-icon", 113);
    \u0275\u0275text(7, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(11, SubscriptionPlansComponent_ng_container_34_section_3_div_11_Template, 2, 0, "div", 115)(12, SubscriptionPlansComponent_ng_container_34_section_3_p_12_Template, 3, 3, "p", 116)(13, SubscriptionPlansComponent_ng_container_34_section_3_div_13_Template, 23, 16, "div", 117);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "subscriptionPlans.apiBreakdown.title"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 7, "subscriptionPlans.apiBreakdown.backToPlans"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.loadingFeatures);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingFeatures && ctx_r1.appFeatures.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingFeatures && ctx_r1.appFeatures.length > 0);
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 222);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "subscriptionPlans.card.recommended"), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 222);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "subscriptionPlans.currentPlan"), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 223);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "subscriptionPlans.promo.bringBack.planBadge", \u0275\u0275pureFunction1(4, _c12, (ctx_r1.bringBackOffer == null ? null : ctx_r1.bringBackOffer.multiplier) || 3)), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 224);
    \u0275\u0275pipe(1, "number");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const percent_r38 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind2(2, 5, "subscriptionPlans.card.rateDiscountHint", \u0275\u0275pureFunction2(8, _c122, percent_r38, \u0275\u0275pipeBind2(1, 2, ctx_r1.BASE_REQUEST_PRICE, "1.2-2"))));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u2212", percent_r38, "%");
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 225);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275pipe(3, "number");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275pipe(5, "lowercase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r39 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" $", \u0275\u0275pipeBind2(2, 3, plan_r39.amount, "1.0-0"), " \u2192 $", \u0275\u0275pipeBind2(3, 6, ctx_r1.bringBackFirstMonthCredits(plan_r39), "1.0-0"), " ", \u0275\u0275pipeBind1(5, 11, \u0275\u0275pipeBind1(4, 9, "subscriptionPlans.credits")), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 246);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r39 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" $", ctx_r1.getAmountByMonth(plan_r39), "/", \u0275\u0275pipeBind1(2, 3, "subscriptionPlans.interval.month"), " ", \u0275\u0275pipeBind1(3, 5, "subscriptionPlans.billedAnnually"), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const plan_r39 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" 100% converts to Unified Credits ($", \u0275\u0275pipeBind2(2, 1, ctx_r1.getBaseMonthlyAmount(plan_r39), "1.0-0"), "/mo) ");
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Pay-as-you-go Unified Credits ");
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_li_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 240)(1, "span", 247)(2, "mat-icon", 242);
    \u0275\u0275text(3, "check_circle");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 243);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const included_r40 = ctx.ngIf;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 4, "subscriptionPlans.card.includedRequests", \u0275\u0275pureFunction1(7, _c13, \u0275\u0275pipeBind2(6, 1, included_r40, "1.0-0"))));
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_p_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 248);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementStart(3, "strong", 194);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const blended_r41 = ctx.ngIf;
    const plan_r39 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" At ", \u0275\u0275pipeBind2(2, 4, ctx_r1.requestsPerMonth, "1.0-0"), " req/mo: est. ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("$", \u0275\u0275pipeBind2(5, 7, ctx_r1.getDisplayEstimatedTotal(plan_r39), "1.0-0"), "/", \u0275\u0275pipeBind1(6, 10, ctx_r1.selectedInterval === "year" ? "subscriptionPlans.interval.year" : "subscriptionPlans.interval.month"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" (~$", \u0275\u0275pipeBind2(8, 12, blended_r41, "1.2-3"), "/req blended) ");
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 226)(1, "div", 227)(2, "span", 228);
    \u0275\u0275text(3, "$");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 229);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 90);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_p_10_Template, 4, 7, "p", 230);
    \u0275\u0275elementStart(11, "p", 231)(12, "mat-icon", 28);
    \u0275\u0275text(13, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_ng_container_14_Template, 3, 4, "ng-container", 232)(15, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_ng_template_15_Template, 1, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 233)(18, "div")(19, "span", 234);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementStart(22, "mat-icon", 235);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275text(24, "info");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 236)(26, "span", 89);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 90);
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "p", 237);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "ul", 238);
    \u0275\u0275template(35, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_li_35_Template, 8, 9, "li", 239);
    \u0275\u0275elementStart(36, "li", 240)(37, "span", 241)(38, "mat-icon", 242);
    \u0275\u0275text(39, "face");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "span", 243)(41, "strong", 190);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd();
    \u0275\u0275text(43, " HumanID \xB7 ");
    \u0275\u0275elementStart(44, "strong", 190);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd();
    \u0275\u0275text(46, " Scan Agent OCR ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "li", 240)(48, "span", 244)(49, "mat-icon", 242);
    \u0275\u0275text(50, "groups");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "span", 243)(52, "strong", 190);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd();
    \u0275\u0275text(54, " SmartAccess / mo ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(55, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_p_55_Template, 9, 15, "p", 245);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const tier_r42 = ctx.ngIf;
    const paygCreditsPill_r43 = \u0275\u0275reference(16);
    const plan_r39 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 18, plan_r39.amount, "1.0-0"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("/", \u0275\u0275pipeBind1(9, 21, "subscriptionPlans.interval." + plan_r39.interval), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", plan_r39.interval === "year");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.getBaseMonthlyAmount(plan_r39) > 0)("ngIfElse", paygCreditsPill_r43);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.isRecommendedPlan(plan_r39) ? "border border-indigo-200/90 bg-gradient-to-br from-indigo-50/85 via-blue-50/50 to-white dark:border-indigo-900/60 dark:from-indigo-950/45 dark:via-slate-900/70 dark:to-zinc-900" : "border border-zinc-200/80 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-950/60");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.isRecommendedPlan(plan_r39) ? "text-indigo-700 dark:text-indigo-300" : "text-zinc-500 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 23, "subscriptionPlans.card.ratePerRequest"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(23, 25, "subscriptionPlans.card.pricePerRequestHint"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("$", \u0275\u0275pipeBind2(28, 27, ctx_r1.getEffectiveCostPerRequest(plan_r39), "1.2-3"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(31, 30, "subscriptionPlans.requestSlider.perRequest"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", tier_r42.smartCheckDiscountLabel, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isRecommendedPlan(plan_r39) ? "border-indigo-200/70 dark:border-indigo-900/50" : "border-zinc-200/80 dark:border-zinc-800");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getIncludedRequestsDisplay(plan_r39));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(tier_r42.humanIdPrice);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(tier_r42.scanAgentPrice);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(tier_r42.freeMauLabel);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.getBlendedCostWhenOverIncluded(plan_r39));
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "subscriptionPlans.currentPlan"), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_ng_container_14_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "subscriptionPlans.selectPlan"));
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_ng_container_14_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const plan_r39 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", plan_r39.isDowngrade ? \u0275\u0275pipeBind1(2, 1, "subscriptionPlans.downgrade") : \u0275\u0275pipeBind1(3, 3, "subscriptionPlans.upgrade"), " ");
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_ng_container_14_ng_container_1_Template, 3, 3, "ng-container", 16)(2, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_ng_container_14_ng_container_2_Template, 4, 5, "ng-container", 16);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.currentSubscription);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.currentSubscription);
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 212);
    \u0275\u0275template(2, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_span_2_Template, 3, 3, "span", 213)(3, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_span_3_Template, 3, 3, "span", 213)(4, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_span_4_Template, 3, 6, "span", 214);
    \u0275\u0275elementStart(5, "div", 215)(6, "div", 216)(7, "h3", 217);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_span_9_Template, 4, 11, "span", 218);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_p_10_Template, 6, 13, "p", 219);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_div_11_Template, 56, 32, "div", 220);
    \u0275\u0275elementStart(12, "button", 221);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_Template_button_click_12_listener() {
      const plan_r39 = \u0275\u0275restoreView(_r37).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.upgradePlan(plan_r39));
    });
    \u0275\u0275template(13, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_ng_container_13_Template, 3, 3, "ng-container", 16)(14, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_ng_container_14_Template, 3, 2, "ng-container", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const plan_r39 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(12, _c10, ctx_r1.isRecommendedPlan(plan_r39), !ctx_r1.isRecommendedPlan(plan_r39), plan_r39.code === (ctx_r1.currentSubscription == null ? null : ctx_r1.currentSubscription.subscriptionPlan == null ? null : ctx_r1.currentSubscription.subscriptionPlan.code)));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isRecommendedPlan(plan_r39));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isRecommendedPlan(plan_r39) && plan_r39.code === (ctx_r1.currentSubscription == null ? null : ctx_r1.currentSubscription.subscriptionPlan == null ? null : ctx_r1.currentSubscription.subscriptionPlan.code));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isBringBackPromoPlan(plan_r39));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", plan_r39.name, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getRateDiscountPercent(plan_r39));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isBringBackPromoPlan(plan_r39));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getTierHighlights(plan_r39));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(16, _c11, plan_r39.code === (ctx_r1.currentSubscription == null ? null : ctx_r1.currentSubscription.subscriptionPlan == null ? null : ctx_r1.currentSubscription.subscriptionPlan.code), plan_r39.code !== (ctx_r1.currentSubscription == null ? null : ctx_r1.currentSubscription.subscriptionPlan == null ? null : ctx_r1.currentSubscription.subscriptionPlan.code) && (ctx_r1.isPlanCompetitive(plan_r39) || ctx_r1.isRecommendedPlan(plan_r39)), plan_r39.code !== (ctx_r1.currentSubscription == null ? null : ctx_r1.currentSubscription.subscriptionPlan == null ? null : ctx_r1.currentSubscription.subscriptionPlan.code) && !(ctx_r1.isPlanCompetitive(plan_r39) || ctx_r1.isRecommendedPlan(plan_r39))))("disabled", plan_r39.code === (ctx_r1.currentSubscription == null ? null : ctx_r1.currentSubscription.subscriptionPlan == null ? null : ctx_r1.currentSubscription.subscriptionPlan.code));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", plan_r39.code === (ctx_r1.currentSubscription == null ? null : ctx_r1.currentSubscription.subscriptionPlan == null ? null : ctx_r1.currentSubscription.subscriptionPlan.code));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", plan_r39.code !== (ctx_r1.currentSubscription == null ? null : ctx_r1.currentSubscription.subscriptionPlan == null ? null : ctx_r1.currentSubscription.subscriptionPlan.code));
  }
}
function SubscriptionPlansComponent_ng_container_34_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 211, 0);
    \u0275\u0275template(2, SubscriptionPlansComponent_ng_container_34_div_4_ng_container_2_Template, 15, 20, "ng-container", 133);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.visiblePlans.length >= 5 ? "xl:grid-cols-5" : "xl:grid-cols-4");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.visiblePlans)("ngForTrackBy", ctx_r1.trackByPlan);
  }
}
function SubscriptionPlansComponent_ng_container_34_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r44 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 249)(1, "button", 250);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_ng_container_34_div_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r44);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.switchToCurrent());
    });
    \u0275\u0275elementStart(2, "mat-icon", 113);
    \u0275\u0275text(3, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 1, "subscriptionPlans.backToCurrentPlan"));
  }
}
function SubscriptionPlansComponent_ng_container_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, SubscriptionPlansComponent_ng_container_34_div_1_Template, 2, 0, "div", 143)(2, SubscriptionPlansComponent_ng_container_34_section_2_Template, 22, 22, "section", 96)(3, SubscriptionPlansComponent_ng_container_34_section_3_Template, 14, 9, "section", 96)(4, SubscriptionPlansComponent_ng_container_34_div_4_Template, 3, 3, "div", 144)(5, SubscriptionPlansComponent_ng_container_34_div_5_Template, 7, 3, "div", 145);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loadingPlans);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingPlans && ctx_r1.plans.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showApiBreakdown && !ctx_r1.loadingPlans);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingPlans && !ctx_r1.showApiBreakdown);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.currentSubscription);
  }
}
function SubscriptionPlansComponent_span_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 251);
    \u0275\u0275text(1, " Available Balance: ");
    \u0275\u0275elementStart(2, "span", 252);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("$", \u0275\u0275pipeBind2(4, 1, ctx_r1.userCredits, "1.2-2"), "");
  }
}
function SubscriptionPlansComponent_div_102_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 261);
    \u0275\u0275text(2, " Internal Code ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 269);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedFeatureForModal.code, " ");
  }
}
function SubscriptionPlansComponent_div_102_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 261);
    \u0275\u0275text(2, " Region ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 270);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCountryDisplayName(ctx_r1.selectedFeatureForModal.country) || ctx_r1.selectedFeatureForModal.country, " ");
  }
}
function SubscriptionPlansComponent_div_102_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 261);
    \u0275\u0275text(2, " Your Pricing ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 271)(4, "span", 272);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 273);
    \u0275\u0275text(8, " CREDITS ");
    \u0275\u0275elementStart(9, "span", 274);
    \u0275\u0275text(10, "/ request");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 1, ctx_r1.getEffectivePriceForApi(ctx_r1.selectedFeatureForModal, ctx_r1.currentSubscription.subscriptionPlan), "1.2-4"), " ");
  }
}
function SubscriptionPlansComponent_div_102_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 261);
    \u0275\u0275text(2, " Standard API Price ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 271)(4, "span", 272);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 273);
    \u0275\u0275text(8, " CREDITS ");
    \u0275\u0275elementStart(9, "span", 274);
    \u0275\u0275text(10, "/ request");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 1, (tmp_2_0 = ctx_r1.selectedFeatureForModal.price) !== null && tmp_2_0 !== void 0 ? tmp_2_0 : 0, "1.2-4"), " ");
  }
}
function SubscriptionPlansComponent_div_102_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 253);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_div_102_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeFeatureModal());
    });
    \u0275\u0275elementStart(1, "div", 254);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_div_102_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r45);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "button", 255);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_div_102_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeFeatureModal());
    });
    \u0275\u0275elementStart(3, "mat-icon", 113);
    \u0275\u0275text(4, "close");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 256)(6, "div", 257)(7, "mat-icon", 63);
    \u0275\u0275text(8, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div")(10, "h2", 258);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 259);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 260)(15, "div")(16, "span", 261);
    \u0275\u0275text(17, " Endpoint URL ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 262);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_div_102_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyUrlToClipboard(ctx_r1.selectedFeatureForModal.url));
    });
    \u0275\u0275elementStart(19, "span", 263);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "mat-icon", 264);
    \u0275\u0275text(22, "content_copy");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 265);
    \u0275\u0275template(24, SubscriptionPlansComponent_div_102_div_24_Template, 5, 1, "div", 16)(25, SubscriptionPlansComponent_div_102_div_25_Template, 5, 1, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, SubscriptionPlansComponent_div_102_div_26_Template, 11, 4, "div", 16)(27, SubscriptionPlansComponent_div_102_div_27_Template, 11, 4, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 266)(29, "button", 267);
    \u0275\u0275listener("click", function SubscriptionPlansComponent_div_102_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openPostmanForFeature(ctx_r1.selectedFeatureForModal));
    });
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31, "Open in Postman");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "mat-icon", 268);
    \u0275\u0275text(33, "arrow_forward");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getFeatureDisplayName(ctx_r1.selectedFeatureForModal), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCategoryDisplayName(ctx_r1.selectedFeatureForModal.baseCategory) || "API Endpoint", " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getFullEndpointUrl(ctx_r1.selectedFeatureForModal.url), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.selectedFeatureForModal.code);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedFeatureForModal.country);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.currentSubscription);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.currentSubscription);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.selectedFeatureForModal.code);
  }
}
var APP_FEATURES_CACHE_KEY = "smartAgent_appFeatures";
var WHATS_NEW_BILLING_DISMISSED_KEY = "verifik_whats_new_unified_billing_dismissed_v1";
var USAGE_BASELINE_MONTHS = 3;
function resolveUnifiedPlanTierHighlights(plan) {
  const key = `${plan?.code || ""} ${plan?.name || ""}`.toLowerCase();
  if (key.includes("enterprise")) {
    return {
      tierKey: "enterprise",
      smartCheckDiscountLabel: "\u2212$0.20/req SmartCheck",
      humanIdPrice: "$0.070",
      scanAgentPrice: "$0.025",
      freeMauLabel: "10k free MAU"
    };
  }
  if (key.includes("business")) {
    return {
      tierKey: "business",
      smartCheckDiscountLabel: "\u2212$0.15/req SmartCheck",
      humanIdPrice: "$0.075",
      scanAgentPrice: "$0.040",
      freeMauLabel: "5k free MAU"
    };
  }
  if (key.includes("plus")) {
    return {
      tierKey: "plus",
      smartCheckDiscountLabel: "\u2212$0.10/req SmartCheck",
      humanIdPrice: "$0.085",
      scanAgentPrice: "$0.050",
      freeMauLabel: "2.5k free MAU"
    };
  }
  if (key.includes("basic")) {
    return {
      tierKey: "basic",
      smartCheckDiscountLabel: "\u2212$0.05/req SmartCheck",
      humanIdPrice: "$0.095",
      scanAgentPrice: "$0.060",
      freeMauLabel: "1k free MAU"
    };
  }
  return {
    tierKey: "payg",
    smartCheckDiscountLabel: "List rate SmartCheck",
    humanIdPrice: "$0.100",
    scanAgentPrice: "$0.070",
    freeMauLabel: "500 free MAU"
  };
}
function computeBlendedCostWhenOverIncluded(requestsPerMonth, includedRequests, estimatedMonthlyTotal) {
  if (!Number.isFinite(requestsPerMonth) || requestsPerMonth <= 0)
    return null;
  if (!Number.isFinite(includedRequests) || requestsPerMonth <= includedRequests)
    return null;
  return estimatedMonthlyTotal / requestsPerMonth;
}
var PLAN_ZONE_SAMPLES = 400;
var SubscriptionPlansComponent = class _SubscriptionPlansComponent {
  constructor(_subscriptionService, _router, _route, _translocoService, _snackBar, _authGate, _userService) {
    this._subscriptionService = _subscriptionService;
    this._router = _router;
    this._route = _route;
    this._translocoService = _translocoService;
    this._snackBar = _snackBar;
    this._authGate = _authGate;
    this._userService = _userService;
    this._unsubscribeAll = new Subject();
    this.currentSubscription = null;
    this.plans = [];
    this.loadingPlans = false;
    this.currentView = "current";
    this.selectedInterval = "month";
    this.pricingFocus = null;
    this.isLoading = false;
    this.hasBillingSetup = false;
    this.hasPaymentMethod = false;
    this.userCredits = null;
    this.autoRechargeEnabled = false;
    this.sandboxModeEnabled = false;
    this.hasLegacyGraceWindow = false;
    this.showWhatsNewBillingCard = true;
    this.bringBackOffer = null;
    this.requestsPerMonth = 2e3;
    this.requestsPerYear = 24e3;
    this.BASE_REQUEST_PRICE = 0.3;
    this.PLAN_VISIBILITY_DOMINANCE_MARGIN_MIN_USD = 100;
    this.PLAN_VISIBILITY_DOMINANCE_MARGIN_FRACTION = 0.18;
    this.MONTHLY_SLIDER_MAX = 2e4;
    this.MONTHLY_SLIDER_STEP = 1;
    this.YEARLY_SLIDER_MAX = 5e5;
    this.YEARLY_SLIDER_STEP = 1;
    this.usageBaselinePerMonth = null;
    this.usageBaselineMonths = 0;
    this._volumeTouchedByUser = false;
    this._planZonesCache = null;
    this.estimatorMode = "requests";
    this.targetMonthlyBudget = null;
    this.budgetReferencePlanId = "";
    this.showPlanChangeDialog = false;
    this.showBillingRequiredModal = false;
    this.selectedPlanForChange = null;
    this.selectedPlanRequests = 0;
    this.selectedPlanCostDeltaVsBest = 0;
    this.selectedPlanRecommendedName = null;
    this.selectedFeatureForModal = null;
    this.servicesByCountry = {};
    this.countries = [];
    this.showApiBreakdown = false;
    this.appFeatures = [];
    this.loadingFeatures = false;
    this.apiBreakdownSearchQuery = "";
    this.apiBreakdownCountryFilter = "";
    this.apiBreakdownCategoryFilter = "";
    this.myListFeatures = [];
    this.loadingMyListFeatures = false;
    this.myListSearchQuery = "";
    this.myListCountryFilter = "";
    this.myListCategoryFilter = "";
    this._sessionConfirmHandled = false;
  }
  ngOnInit() {
    this.pricingFocus = this._route.snapshot.queryParamMap.get("focus");
    this.showWhatsNewBillingCard = !this._isWhatsNewDismissed();
    this._authGate.runWithAuthOrDialog({
      onAuthenticated: () => this._bootstrapSubscriptionPlansAfterAuth(),
      panelClass: "auth-required-dialog"
    });
  }
  dismissWhatsNewBillingCard() {
    this.showWhatsNewBillingCard = false;
    try {
      localStorage.setItem(WHATS_NEW_BILLING_DISMISSED_KEY, "1");
    } catch {
    }
  }
  _isWhatsNewDismissed() {
    try {
      return localStorage.getItem(WHATS_NEW_BILLING_DISMISSED_KEY) === "1";
    } catch {
      return false;
    }
  }
  _bootstrapSubscriptionPlansAfterAuth() {
    this._loadBringBackOffer();
    this._loadUsageBaseline();
    this._loadCurrentSubscription();
    this._checkBillingSetup();
    this._confirmSessionIfPresent();
  }
  _loadBringBackOffer() {
    this._userService.get().pipe(catchError((err) => {
      console.error("Failed to load session for bring-back offer:", err);
      return of(null);
    })).subscribe((user) => {
      const offer = user?.bringBackOffer;
      this.bringBackOffer = offer?.kind === "bring_back" && offer.eligible ? offer : null;
      const rawCredits = Number(user?.credits);
      this.userCredits = Number.isFinite(rawCredits) ? Math.round(rawCredits * 100) / 100 : null;
      this.sandboxModeEnabled = Boolean(user?.clientSettings?.sandboxMode ?? user?.settings?.sandboxMode ?? false);
    });
  }
  /**
   * Seeds the estimator with the client's real average monthly volume over the last
   * complete months that had traffic. Keeps the static default when there is no history
   * or the user already moved the estimator.
   */
  _loadUsageBaseline() {
    const months = this._lastCompleteMonths(USAGE_BASELINE_MONTHS);
    const years = Array.from(new Set(months.map((m) => m.year)));
    forkJoin(years.map((year) => this._subscriptionService.getMonthlyUsage(year).pipe(catchError(() => of([]))))).subscribe((responses) => {
      const rows = responses.flatMap((r) => Array.isArray(r) ? r : r?.data ?? []);
      const totals = months.map((m) => rows.find((row) => row._id?.year === m.year && row._id?.month === m.month)?.total ?? 0).filter((total) => total > 0);
      if (!totals.length)
        return;
      this.usageBaselinePerMonth = Math.round(totals.reduce((sum, total) => sum + total, 0) / totals.length);
      this.usageBaselineMonths = totals.length;
      if (!this._volumeTouchedByUser)
        this._applyUsageBaseline();
    });
  }
  /** Previous `count` calendar months (UTC), most recent first, excluding the current month. */
  _lastCompleteMonths(count) {
    const now = /* @__PURE__ */ new Date();
    return Array.from({ length: count }, (_, i) => {
      const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (i + 1), 1));
      return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
    });
  }
  _applyUsageBaseline() {
    if (this.usageBaselinePerMonth == null)
      return;
    this.requestsPerMonth = this.usageBaselinePerMonth;
    this.requestsPerYear = this.usageBaselinePerMonth * 12;
    this._syncBudgetFromRequests();
  }
  resetToUsageBaseline() {
    this._volumeTouchedByUser = false;
    this._applyUsageBaseline();
  }
  get isAtUsageBaseline() {
    return this.usageBaselinePerMonth != null && this.requestsPerMonth === this.usageBaselinePerMonth;
  }
  get showBringBackPromoBanner() {
    return Boolean(this.bringBackOffer?.eligible);
  }
  get bringBackPromoExampleCredits() {
    const multiplier = this.bringBackOffer?.multiplier || 2;
    return Math.round(400 * multiplier);
  }
  /**
   * Basic / Plus / Business (and common locale aliases) qualify for first-month promo badge.
   */
  isBringBackPromoPlan(plan) {
    if (!this.showBringBackPromoBanner) {
      return false;
    }
    const name = (plan.name || "").toLowerCase();
    return /\bbasic\b/.test(name) || name.includes("b\xE1sico") || /\bplus\b/.test(name) || /\bbusiness\b/.test(name) || name.includes("empresarial") || /\bsmart\s*basic\b/.test(name) || /\bsmart\s*plus\b/.test(name) || /\bsmart\s*business\b/.test(name);
  }
  bringBackFirstMonthCredits(plan) {
    const amount = Number(plan.amount) || 0;
    const multiplier = this.bringBackOffer?.multiplier || 2;
    return Math.round(amount * multiplier);
  }
  ngOnDestroy() {
    this._unsubscribeAll.next(null);
    this._unsubscribeAll.complete();
  }
  goToBillingDetails() {
    this.showBillingRequiredModal = false;
    this._router.navigate(["/settings", "billing-details"], {
      queryParams: { returnUrl: "/subscription-plans" }
    });
  }
  // View switching
  switchToExplore() {
    this.currentView = "explore";
    this._loadPlans();
  }
  switchToCurrent() {
    this.currentView = "current";
  }
  // Interval switching
  changeInterval(interval) {
    if (interval === "year" && this.selectedInterval === "month") {
      this.requestsPerYear = this.requestsPerMonth * 12;
    } else if (interval === "month" && this.selectedInterval === "year") {
      this.requestsPerMonth = Math.round(this.requestsPerYear / 12);
    }
    this.selectedInterval = interval;
    this._loadPlans();
  }
  // Actions
  upgradePlan(plan) {
    const best = this.requestsPerMonth > 0 ? this.recommendedPlan : null;
    this.selectedPlanRequests = this.getStripeCheckoutQuantityFromEstimator(plan);
    this.selectedPlanForChange = plan;
    this.selectedPlanRecommendedName = best?.name ?? null;
    this.selectedPlanCostDeltaVsBest = best && best._id !== plan._id ? Math.round(this.getEstimatedTotal(plan) - this.getEstimatedTotal(best)) : 0;
    this.showPlanChangeDialog = true;
  }
  confirmPlanChange() {
    if (!this.selectedPlanForChange)
      return;
    this.isLoading = true;
    this.showPlanChangeDialog = false;
    this._subscriptionService.changeMySubscription({
      id: this.selectedPlanForChange._id,
      requestsPerMonth: this.selectedPlanRequests
    }).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response?.data?.url && isSafeHttpsUrl(response.data.url)) {
          window.open(response.data.url, "_self");
        }
      },
      error: (error) => {
        console.error("Error changing subscription:", error);
        this.isLoading = false;
      }
    });
  }
  cancelPlanChange() {
    this.showPlanChangeDialog = false;
    this.selectedPlanForChange = null;
  }
  showApiBreakdownView() {
    this.showApiBreakdown = true;
    this._loadApiFeatures();
    if (this.plans.length === 0) {
      this._loadPlans();
    }
  }
  hideApiBreakdownView() {
    this.showApiBreakdown = false;
  }
  openPostmanForFeature(feature) {
    if (!feature?.code)
      return;
    const baseUrl = window.location.origin;
    const postmanUrl = `${baseUrl}/postman?code=${encodeURIComponent(feature.code)}`;
    window.open(postmanUrl, "_blank", "noopener,noreferrer");
  }
  showEndpointUrlToast(feature) {
    this.openFeatureModal(feature);
  }
  openFeatureModal(feature) {
    this.selectedFeatureForModal = feature;
  }
  closeFeatureModal() {
    this.selectedFeatureForModal = null;
  }
  getFullEndpointUrl(url) {
    if (!url)
      return "N/A";
    return url.startsWith("http") ? url : `${environment.apiUrl.replace(/\/$/, "")}/${url.replace(/^\//, "")}`;
  }
  copyUrlToClipboard(url) {
    const fullUrl = this.getFullEndpointUrl(url);
    if (!fullUrl || fullUrl === "N/A")
      return;
    navigator.clipboard.writeText(fullUrl).then(() => {
      this._snackBar.open("URL copied to clipboard!", void 0, { duration: 2e3 });
    }).catch((err) => {
      console.error("Failed to copy text: ", err);
    });
  }
  /**
   * Catalog / my-list base price per feature (smartCheck vs standard); no plan discount applied.
   */
  getCatalogBasePriceForApi(feature, plan) {
    const isSmartCheckPlan = Boolean(plan.isSmartcheck);
    return isSmartCheckPlan && feature.smartCheckPrice != null ? feature.smartCheckPrice : feature.price ?? 0;
  }
  getEffectivePriceForApi(feature, plan) {
    return this.getCatalogBasePriceForApi(feature, plan);
  }
  /**
   * Public catalog row × plan column: apply each plan's apiRequest discount from changesInPrices.
   */
  getCompareTablePriceForApi(feature, plan) {
    return applyApiRequestDiscountToBasePrice(this.getCatalogBasePriceForApi(feature, plan), plan.discount);
  }
  _loadApiFeatures() {
    const cached = typeof sessionStorage !== "undefined" && sessionStorage.getItem(APP_FEATURES_CACHE_KEY);
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.appFeatures = parsed.filter((f) => f.group === "apiRequest");
          return;
        }
      } catch {
      }
    }
    this.loadingFeatures = true;
    this._subscriptionService.getPublicAppFeatures().subscribe({
      next: (response) => {
        const raw = response?.data;
        const list = Array.isArray(raw) ? raw : raw?.docs ?? [];
        if (list.length > 0) {
          try {
            sessionStorage.setItem(APP_FEATURES_CACHE_KEY, JSON.stringify(list));
          } catch {
          }
        }
        this.appFeatures = list.filter((f) => f.group === "apiRequest");
        this.loadingFeatures = false;
      },
      error: (error) => {
        console.error("Error loading app features:", error);
        this.loadingFeatures = false;
      }
    });
  }
  manageBilling() {
    this._subscriptionService.createPortalSession().subscribe({
      next: (response) => {
        if (response?.data?.url && isSafeHttpsUrl(response.data.url)) {
          window.open(response.data.url, "_self");
        }
      },
      error: (error) => {
        console.error("Error creating portal session:", error);
      }
    });
  }
  cancelSubscription() {
    if (!this.currentSubscription)
      return;
    this._subscriptionService.cancelSubscription({ id: this.currentSubscription._id }).subscribe({
      next: () => {
        this._loadCurrentSubscription();
      },
      error: (error) => {
        console.error("Error canceling subscription:", error);
      }
    });
  }
  // Helpers
  getAmountByMonth(plan) {
    const amount = plan?.amount || plan?.amountByMonth;
    const intervalCount = plan?.intervalCount;
    const paymentsPerYear = 12 / intervalCount;
    return plan.interval === "month" ? amount.toFixed(2) : (plan?.amount / paymentsPerYear || plan?.amountByMonth * paymentsPerYear).toFixed(2);
  }
  getAmountByYear(plan) {
    const amount = plan?.amount || plan?.amountByMonth;
    const intervalCount = plan?.intervalCount;
    const paymentsPerYear = 12 / intervalCount;
    return plan.interval === "year" ? (plan?.amount || plan?.amountByMonth * paymentsPerYear).toFixed(2) : (amount * paymentsPerYear).toFixed(2);
  }
  isBoolean(value) {
    return value === true || value === false;
  }
  onSliderChange(event) {
    const value = Number(event.target.value);
    this._volumeTouchedByUser = true;
    this._setRequestsFromInterval(value);
    this._syncBudgetFromRequests();
  }
  /**
   * Direct numeric input for requests. Clamps to [0, sliderMax] and keeps
   * monthly/yearly buckets in sync. Triggered by both modes' inputs.
   */
  onRequestsInput(rawValue) {
    const parsed = Math.max(0, Math.min(this.sliderMax, Math.round(Number(rawValue) || 0)));
    this._volumeTouchedByUser = true;
    this._setRequestsFromInterval(parsed);
    this._syncBudgetFromRequests();
  }
  /**
   * Accessible +/- stepper for the volume input so native browser spinner boxes
   * are never needed (avoids white browser chrome in Dark Mode).
   */
  stepRequests(delta) {
    const current = Number(this.sliderValue) || 0;
    this.onRequestsInput(current + delta);
  }
  /**
   * User typed a target monthly $ amount: pick the plan + R that get closest
   * to that target, then set reference + `requestsPerMonth` (not a static ref plan).
   * Tie-break: same error => higher R (more API volume for the same spend).
   */
  onBudgetInput(rawValue) {
    const target = Math.max(0, Number(rawValue) || 0);
    this._volumeTouchedByUser = true;
    this.targetMonthlyBudget = target;
    this._autoPickReferenceAndRequestsForTarget(target);
  }
  /**
   * Accessible +/- stepper for the target monthly budget input.
   */
  stepBudget(delta) {
    const current = Number(this.targetMonthlyBudget) || 0;
    this.onBudgetInput(Math.max(0, current + delta));
  }
  onReferencePlanChange(planId) {
    this.budgetReferencePlanId = planId;
    if (this.estimatorMode === "budget" && this.targetMonthlyBudget != null) {
      const plan = this.plans.find((p) => p._id === planId);
      if (plan) {
        const r = this._findBestRForTargetPlan(plan, this.targetMonthlyBudget);
        this.requestsPerMonth = r;
        this.requestsPerYear = r * 12;
      }
    }
  }
  setEstimatorMode(mode) {
    this.estimatorMode = mode;
    if (mode === "budget") {
      const plan = this._getReferencePlan();
      this.targetMonthlyBudget = plan ? Math.round(this.getEstimatedTotal(plan)) : null;
    }
  }
  /**
   * Honest "closest achievable" copy: when the user types a target budget,
   * the discrete cost-per-request grid usually can't hit it exactly. Returns
   * the rounded delta (positive = over budget, negative = under).
   */
  getBudgetDelta() {
    if (this.estimatorMode !== "budget" || this.targetMonthlyBudget == null)
      return null;
    const plan = this._getReferencePlan();
    if (!plan)
      return null;
    const achieved = this.getEstimatedTotal(plan);
    return Math.round((achieved - this.targetMonthlyBudget) * 100) / 100;
  }
  /** Exact monthly total achievable for the budget reference plan. */
  getBudgetAchievedTotal() {
    const plan = this._getReferencePlan();
    return plan ? this.getEstimatedTotal(plan) : 0;
  }
  get budgetReferencePlan() {
    return this._getReferencePlan();
  }
  _setRequestsFromInterval(value) {
    if (this.selectedInterval === "year") {
      this.requestsPerYear = value;
      this.requestsPerMonth = Math.round(value / 12);
    } else {
      this.requestsPerMonth = value;
      this.requestsPerYear = value * 12;
    }
  }
  _syncBudgetFromRequests() {
    if (this.estimatorMode !== "budget")
      return;
    const plan = this._getReferencePlan();
    if (!plan)
      return;
    this.targetMonthlyBudget = Math.round(this.getEstimatedTotal(plan));
  }
  _getReferencePlan() {
    const candidates = this.plans.filter((p) => p._id);
    if (!candidates.length)
      return null;
    const byId = candidates.find((p) => p._id === this.budgetReferencePlanId);
    if (byId)
      return byId;
    const bestId = this.getBestValuePlanId();
    return candidates.find((p) => p._id === bestId) || candidates[0];
  }
  /**
   * Total monthly price for a plan at an explicit R (ignores `requestsPerMonth` on the component).
   */
  _getEstimatedTotalForR(plan, r) {
    const base = this.getBaseMonthlyAmount(plan);
    const inc = this.getIncludedRequests(plan);
    const ppr = this.getEffectiveCostPerRequest(plan);
    const useInc = isFinite(inc) ? inc : 0;
    const extra = Math.max(0, r - useInc);
    return base + extra * ppr;
  }
  /**
   * Integer R in [0, cap] that minimizes |f(R) - target| for this plan.
   * Ties: prefer larger R (more included usage / volume for the same error).
   */
  _findBestRForTargetPlan(plan, target) {
    const cap = this.monthlyVolumeMax;
    let bestR = 0;
    let bestErr = Infinity;
    for (let r = 0; r <= cap; r++) {
      const total = this._getEstimatedTotalForR(plan, r);
      const err = Math.abs(total - target);
      if (err < bestErr) {
        bestErr = err;
        bestR = r;
      } else if (err === bestErr && r > bestR) {
        bestR = r;
      }
    }
    return bestR;
  }
  /**
   * Among visible plans, pick the one that can get closest to `target` monthly
   * (using its own optimal R), then set `budgetReferencePlanId` and requests.
   * Tie on error: pick the pair with the larger R (e.g. $1000 → Business at ~6.7k
   * over Plus at 5k when both can hit the target exactly).
   */
  _autoPickReferenceAndRequestsForTarget(target) {
    const list = this.visiblePlans.filter((p) => p._id);
    if (!list.length)
      return;
    let bestPlan = null;
    let bestR = 0;
    let bestErr = Infinity;
    for (const plan of list) {
      const r = this._findBestRForTargetPlan(plan, target);
      const total = this._getEstimatedTotalForR(plan, r);
      const err = Math.abs(total - target);
      if (err < bestErr) {
        bestErr = err;
        bestR = r;
        bestPlan = plan;
      } else if (err === bestErr && r > bestR) {
        bestR = r;
        bestPlan = plan;
      }
    }
    if (bestPlan?._id) {
      this.budgetReferencePlanId = bestPlan._id;
      this.requestsPerMonth = bestR;
      this.requestsPerYear = bestR * 12;
    }
  }
  get sliderValue() {
    return this.selectedInterval === "year" ? this.requestsPerYear : this.requestsPerMonth;
  }
  get sliderMax() {
    return this.selectedInterval === "year" ? Math.max(this.YEARLY_SLIDER_MAX, this.monthlyVolumeMax * 12) : this.monthlyVolumeMax;
  }
  /** Monthly slider ceiling; grows so a high-volume client's real usage sits mid-track instead of clamped. */
  get monthlyVolumeMax() {
    const baseline = this.usageBaselinePerMonth ?? 0;
    const stretched = Math.ceil(baseline * 1.5 / 1e3) * 1e3;
    return Math.max(this.MONTHLY_SLIDER_MAX, stretched);
  }
  /** Monthly-equivalent span of the slider track, used to position plan zones. */
  get _zoneTrackMax() {
    return this.selectedInterval === "year" ? Math.round(this.sliderMax / 12) : this.sliderMax;
  }
  get sliderStep() {
    return this.selectedInterval === "year" ? this.YEARLY_SLIDER_STEP : this.MONTHLY_SLIDER_STEP;
  }
  /**
   * Contiguous monthly-volume ranges across the slider track where each plan is the
   * recommended one (same rules as `getBestValuePlanId`). Sampled, then each boundary
   * is refined by binary search so "good until" figures are exact.
   */
  get planZones() {
    const max = this._zoneTrackMax;
    const key = `${this.selectedInterval}|${max}|${this.currentSubscription?.subscriptionPlan?.code ?? ""}|${this.plans.map((p) => p._id).join(",")}`;
    if (this._planZonesCache?.key === key)
      return this._planZonesCache.zones;
    const zones = this._computePlanZones(max);
    this._planZonesCache = { key, zones };
    return zones;
  }
  _computePlanZones(max) {
    if (!this.visiblePlans.length || max <= 0)
      return [];
    const step = Math.max(1, Math.ceil(max / PLAN_ZONE_SAMPLES));
    const zones = [];
    let from = 1;
    let bestId = this._bestPlanIdAt(from);
    for (let r = from + step; r <= max + step - 1; r += step) {
      const probe = Math.min(r, max);
      const probeId = this._bestPlanIdAt(probe);
      if (probeId === bestId)
        continue;
      const boundary = this._firstVolumeWithDifferentBest(probe - step, probe, bestId);
      zones.push(this._toZone(bestId, from, boundary - 1));
      from = boundary;
      bestId = this._bestPlanIdAt(from);
    }
    zones.push(this._toZone(bestId, from, max));
    return zones.filter((zone) => zone.planId && zone.to >= zone.from);
  }
  /** Smallest R in (lo, hi] whose recommended plan is not `bestId`; assumes it differs at `hi`. */
  _firstVolumeWithDifferentBest(lo, hi, bestId) {
    let low = lo;
    let high = hi;
    while (high - low > 1) {
      const mid = Math.floor((low + high) / 2);
      if (this._bestPlanIdAt(mid) === bestId)
        low = mid;
      else
        high = mid;
    }
    return high;
  }
  _toZone(planId, from, to) {
    const plan = this.plans.find((p) => p._id === planId);
    return { planId, name: plan?.name ?? "", from, to };
  }
  /** Left offset and width of a zone on the slider track, in percent. */
  getZoneStyle(zone) {
    const max = this._zoneTrackMax || 1;
    const left = (zone.from - 1) / max * 100;
    const width = (zone.to - zone.from + 1) / max * 100;
    return { left: `${left}%`, width: `${width}%` };
  }
  getZoneFromDisplay(zone) {
    return zone.from <= 1 ? 0 : this.toDisplayVolume(zone.from);
  }
  showZoneLabel(zone) {
    return true;
  }
  isActiveZone(zone) {
    if (this.requestsPerMonth <= zone.to && (this.requestsPerMonth >= zone.from || this.requestsPerMonth === 0 && zone.from <= 1)) {
      return true;
    }
    return false;
  }
  /** Snap the estimator to the sweet spot volume of this zone's plan. */
  selectZone(zone) {
    this._volumeTouchedByUser = true;
    const targetPlan = this.plans.find((p) => p._id === zone.planId);
    let targetVolume = zone.from;
    if (targetPlan) {
      const included = this.getIncludedRequests(targetPlan);
      if (this._isStarterPlan(targetPlan)) {
        targetVolume = Number.isFinite(included) && included > 0 ? included : zone.to;
      } else if (Number.isFinite(included) && included >= zone.from && included <= zone.to) {
        targetVolume = included;
      }
    }
    this.requestsPerMonth = targetVolume;
    this.requestsPerYear = targetVolume * 12;
    this._syncBudgetFromRequests();
  }
  /** Volume in the slider's display unit (per month or per year). */
  toDisplayVolume(monthlyRequests) {
    return this.selectedInterval === "year" ? monthlyRequests * 12 : monthlyRequests;
  }
  get recommendedPlan() {
    const id = this.getBestValuePlanId();
    return this.plans.find((p) => p._id === id) ?? null;
  }
  /** Cheapest plan other than the recommended one at the current volume. */
  get runnerUpPlan() {
    const best = this.recommendedPlan;
    if (!best)
      return null;
    const others = this.visiblePlans.filter((p) => p._id !== best._id);
    if (!others.length)
      return null;
    return others.reduce((cheapest, plan) => this.getEstimatedTotal(plan) < this.getEstimatedTotal(cheapest) ? plan : cheapest);
  }
  /** Savings of the recommended plan vs the runner-up, in the display unit. Null when not positive. */
  get recommendedSavings() {
    const best = this.recommendedPlan;
    const runnerUp = this.runnerUpPlan;
    if (!best || !runnerUp)
      return null;
    const savings = this.getDisplayEstimatedTotal(runnerUp) - this.getDisplayEstimatedTotal(best);
    return savings >= 1 ? savings : null;
  }
  /** Zone after the one containing the current volume, i.e. what takes over once usage grows. */
  get nextZone() {
    const zones = this.planZones;
    const index = zones.findIndex((zone) => this.isActiveZone(zone));
    return index >= 0 && index < zones.length - 1 ? zones[index + 1] : null;
  }
  get activeZone() {
    return this.planZones.find((zone) => this.isActiveZone(zone)) ?? null;
  }
  /** Extra cost of a plan vs the recommended one at the current volume, in the display unit. */
  getCostDeltaVsBest(plan) {
    const best = this.recommendedPlan;
    if (!best || best._id === plan._id)
      return 0;
    return Math.round(this.getDisplayEstimatedTotal(plan) - this.getDisplayEstimatedTotal(best));
  }
  isRecommendedPlan(plan) {
    return Boolean(plan._id) && plan._id === this.getBestValuePlanId() && this.requestsPerMonth > 0;
  }
  /** Included requests per month for a plan, or null when the plan has no prepaid volume. */
  getIncludedRequestsDisplay(plan) {
    const included = this.getIncludedRequests(plan);
    return Number.isFinite(included) && included > 0 ? included : null;
  }
  getEffectiveCostPerRequest(plan) {
    return applyApiRequestDiscountToBasePrice(this.BASE_REQUEST_PRICE, plan.discount);
  }
  /**
   * UX-1: Returns unified v4 tier perks (SmartCheck discount, HumanID, Scan Agent, Free MAU).
   */
  getTierHighlights(plan) {
    return resolveUnifiedPlanTierHighlights(plan);
  }
  /**
   * UX-1: Returns blended $/req ONLY when the slider exceeds the plan's included credits;
   * otherwise null so higher tiers never appear more expensive per request at low volumes.
   */
  getBlendedCostWhenOverIncluded(plan) {
    return computeBlendedCostWhenOverIncluded(this.requestsPerMonth, this.getIncludedRequests(plan), this.getEstimatedTotal(plan));
  }
  /**
   * What each request really costs on this plan at the estimated volume (monthly total / requests).
   * Falls back to the plan rate when no volume is set.
   */
  getAverageCostPerRequest(plan) {
    if (this.requestsPerMonth <= 0)
      return this.getEffectiveCostPerRequest(plan);
    return this.getEstimatedTotal(plan) / this.requestsPerMonth;
  }
  /** Whole-percent discount of the plan rate vs the base request price. */
  getRateDiscountPercent(plan) {
    const percent = Math.round((1 - this.getEffectiveCostPerRequest(plan) / this.BASE_REQUEST_PRICE) * 100);
    return percent > 0 ? percent : 0;
  }
  getBaseMonthlyAmount(plan) {
    if (!plan.amount)
      return 0;
    return plan.interval === "year" ? plan.amount / 12 : plan.amount;
  }
  getIncludedRequests(plan) {
    const baseMonthly = this.getBaseMonthlyAmount(plan);
    const pricePerReq = this.getEffectiveCostPerRequest(plan);
    if (pricePerReq <= 0)
      return Infinity;
    return Math.floor(baseMonthly / pricePerReq);
  }
  /**
   * Maps estimator volume to Stripe checkout `requestsPerMonth` (line_items quantity).
   * When slider is at 0, uses prepaid volume aligned with the sticker base (~monthly_amount / discounted $/request), never zero.
   */
  getStripeCheckoutQuantityFromEstimator(plan) {
    if (this.requestsPerMonth > 0) {
      return Math.round(this.requestsPerMonth);
    }
    const included = this.getIncludedRequests(plan);
    if (Number.isFinite(included) && included >= 1) {
      return Math.round(included);
    }
    const lim = plan.limit;
    const fromLimit = typeof lim === "number" && Number.isFinite(lim) ? Math.round(lim) : 1;
    return Math.max(1, fromLimit);
  }
  getExtraRequests(plan) {
    return Math.max(0, this.requestsPerMonth - this.getIncludedRequests(plan));
  }
  getMonthlyRequestSpend(plan) {
    const extraRequests = this.getExtraRequests(plan);
    return extraRequests * this.getEffectiveCostPerRequest(plan);
  }
  getRequestAddOn(plan) {
    return this.getMonthlyRequestSpend(plan);
  }
  getEstimatedTotal(plan) {
    const base = this.getBaseMonthlyAmount(plan);
    return base + this.getRequestAddOn(plan);
  }
  getBestValuePlanId() {
    return this._bestPlanIdAt(this.requestsPerMonth);
  }
  /**
   * Recommended plan at monthly volume `r`: cheapest competitive plan.
   * Smart Starter covers up to its included quota (~163 requests). Above that, higher tiers with API
   * discounts take over (Smart Basic starting at 164 requests, Smart Plus, etc.).
   */
  _bestPlanIdAt(r) {
    const starterPlan = this.visiblePlans.find((p) => this._isStarterPlan(p));
    const starterCap = starterPlan ? this.getIncludedRequests(starterPlan) : 163;
    if (r <= starterCap && starterPlan) {
      return starterPlan._id;
    }
    const candidatesPool = this.visiblePlans.filter((p) => !this._isStarterPlan(p) && this._isPlanCompetitiveAt(p, r));
    const cheapest = (list) => list.reduce((best, plan) => this._getEstimatedTotalForR(plan, r) < this._getEstimatedTotalForR(best, r) ? plan : best)._id;
    if (candidatesPool.length) {
      return cheapest(candidatesPool);
    }
    const nonStarterPlans = this.visiblePlans.filter((p) => !this._isStarterPlan(p));
    return nonStarterPlans.length ? cheapest(nonStarterPlans) : cheapest(this.visiblePlans);
  }
  /**
   * Whether a plan is competitive at the user's current request volume.
   * Current subscription always counts as competitive; otherwise the plan must beat the dominance check
   * (no other tier is significantly cheaper at the same R) and not be a starter SKU beyond its capacity.
   */
  isPlanCompetitive(plan) {
    return this._isPlanCompetitiveAt(plan, this.requestsPerMonth);
  }
  _isPlanCompetitiveAt(plan, r) {
    const isCurrent = plan.code === this.currentSubscription?.subscriptionPlan?.code;
    if (isCurrent)
      return true;
    if (!plan._id)
      return false;
    if (this._isStarterPlan(plan) && r > this.getIncludedRequests(plan))
      return false;
    return !this._isDominatedCompetitivelyByAnyPlan(plan, r);
  }
  _dominanceMarginUsd(dominatorsTotal) {
    return Math.max(this.PLAN_VISIBILITY_DOMINANCE_MARGIN_MIN_USD, dominatorsTotal * this.PLAN_VISIBILITY_DOMINANCE_MARGIN_FRACTION);
  }
  _isDominatedCompetitivelyByAnyPlan(plan, r) {
    const paidPlans = this.plans.filter((p) => p._id);
    if (!paidPlans.length)
      return false;
    const planTotal = this._getEstimatedTotalForR(plan, r);
    for (const rival of paidPlans) {
      if (rival._id === plan._id)
        continue;
      if (this._isStarterPlan(rival))
        continue;
      const rivalTotal = this._getEstimatedTotalForR(rival, r);
      if (planTotal > rivalTotal + this._dominanceMarginUsd(rivalTotal))
        return true;
    }
    return false;
  }
  _isStarterPlan(plan) {
    return /starter/i.test(plan.name) || (plan.amount ?? 0) <= 49;
  }
  /** All paid plans, regardless of competitiveness. Dominated tiers render de-emphasized but selectable. */
  get visiblePlans() {
    return this.plans.filter((p) => p._id);
  }
  /** Plans shown in API breakdown table (Smart plans only) */
  get apiBreakdownPlans() {
    return this.visiblePlans.filter((p) => /smart/i.test(p.name));
  }
  /** Unique countries from app features for filter dropdown */
  get apiBreakdownCountries() {
    const set = /* @__PURE__ */ new Set();
    this.appFeatures.forEach((f) => {
      const c = f.country?.trim();
      if (c)
        set.add(c);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }
  /** Unique baseCategories from app features for filter dropdown */
  get apiBreakdownCategories() {
    const set = /* @__PURE__ */ new Set();
    this.appFeatures.forEach((f) => {
      const c = f.baseCategory?.trim();
      if (c)
        set.add(c);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }
  /** API features filtered by search, country, and category */
  get filteredAppFeatures() {
    let list = this.appFeatures;
    const q = (this.apiBreakdownSearchQuery || "").trim().toLowerCase();
    if (q) {
      list = list.filter((f) => {
        const displayName = this.getFeatureDisplayName(f).toLowerCase();
        const name = (f.name || "").toLowerCase();
        const code = (f.code || "").toLowerCase();
        const url = (f.url || "").toLowerCase();
        return displayName.includes(q) || name.includes(q) || code.includes(q) || url.includes(q);
      });
    }
    if (this.apiBreakdownCountryFilter) {
      list = list.filter((f) => (f.country || "").trim() === this.apiBreakdownCountryFilter);
    }
    if (this.apiBreakdownCategoryFilter) {
      list = list.filter((f) => (f.baseCategory || "").trim() === this.apiBreakdownCategoryFilter);
    }
    return list;
  }
  /** Filtered features grouped by baseCategory for display */
  get groupedFilteredFeatures() {
    const features = this.filteredAppFeatures;
    const map = /* @__PURE__ */ new Map();
    features.forEach((f) => {
      const cat = (f.baseCategory || "").trim() || "_uncategorized";
      if (!map.has(cat))
        map.set(cat, []);
      map.get(cat).push(f);
    });
    const categories = Array.from(map.keys()).sort((a, b) => {
      if (a === "_uncategorized")
        return 1;
      if (b === "_uncategorized")
        return -1;
      return a.localeCompare(b);
    });
    return categories.map((category) => ({
      category: category === "_uncategorized" ? "" : category,
      features: map.get(category)
    }));
  }
  /** Unique countries from my-list features for filter dropdown */
  get myListCountries() {
    const set = /* @__PURE__ */ new Set();
    this.myListFeatures.forEach((f) => {
      const c = f.country?.trim();
      if (c)
        set.add(c);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }
  /** Unique baseCategories from my-list features for filter dropdown */
  get myListCategories() {
    const set = /* @__PURE__ */ new Set();
    this.myListFeatures.forEach((f) => {
      const c = f.baseCategory?.trim();
      if (c)
        set.add(c);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }
  /** My-list features filtered by search, country, and category */
  get filteredMyListFeatures() {
    let list = this.myListFeatures;
    const q = (this.myListSearchQuery || "").trim().toLowerCase();
    if (q) {
      list = list.filter((f) => {
        const displayName = this.getFeatureDisplayName(f).toLowerCase();
        const name = (f.name || "").toLowerCase();
        const code = (f.code || "").toLowerCase();
        const url = (f.url || "").toLowerCase();
        return displayName.includes(q) || name.includes(q) || code.includes(q) || url.includes(q);
      });
    }
    if (this.myListCountryFilter) {
      list = list.filter((f) => (f.country || "").trim() === this.myListCountryFilter);
    }
    if (this.myListCategoryFilter) {
      list = list.filter((f) => (f.baseCategory || "").trim() === this.myListCategoryFilter);
    }
    return list;
  }
  /** My-list features grouped by baseCategory for current plan view */
  get groupedMyListFeatures() {
    const features = this.filteredMyListFeatures;
    const map = /* @__PURE__ */ new Map();
    features.forEach((f) => {
      const cat = (f.baseCategory || "").trim() || "_uncategorized";
      if (!map.has(cat))
        map.set(cat, []);
      map.get(cat).push(f);
    });
    const categories = Array.from(map.keys()).sort((a, b) => {
      if (a === "_uncategorized")
        return 1;
      if (b === "_uncategorized")
        return -1;
      return a.localeCompare(b);
    });
    return categories.map((category) => ({
      category: category === "_uncategorized" ? "" : category,
      features: map.get(category)
    }));
  }
  /** Add-on cost in the display unit (monthly or yearly) */
  getDisplayRequestAddOn(plan) {
    const monthlyAddOn = this.getRequestAddOn(plan);
    return this.selectedInterval === "year" ? monthlyAddOn * 12 : monthlyAddOn;
  }
  /** Estimated total in the display unit (monthly or yearly) */
  getDisplayEstimatedTotal(plan) {
    const monthlyTotal = this.getEstimatedTotal(plan);
    return this.selectedInterval === "year" ? monthlyTotal * 12 : monthlyTotal;
  }
  formatNumber(value) {
    if (value >= 1e3) {
      return (value / 1e3).toFixed(value % 1e3 === 0 ? 0 : 1) + "k";
    }
    return value.toString();
  }
  _loadCurrentSubscription() {
    this._subscriptionService.getMySubscription({
      where_active: true,
      findOne: 1
    }).subscribe({
      next: (response) => {
        if (response?.data) {
          this.currentSubscription = response.data;
          this._formatCurrentSubscription();
          this.currentView = "current";
          this._loadMyListFeatures();
          this._prefetchPlansIfNeededForDiscountCta();
        } else {
          this.currentView = "explore";
          this._loadPlans();
        }
      },
      error: (error) => {
        console.error("Error loading subscription:", error);
        this.currentView = "explore";
        this._loadPlans();
      }
    });
  }
  _loadMyListFeatures() {
    this.loadingMyListFeatures = true;
    this._subscriptionService.getMyListAppFeatures().subscribe({
      next: (response) => {
        const raw = response?.data;
        const list = Array.isArray(raw) ? raw : raw?.docs ?? [];
        this.myListFeatures = list.filter((f) => f.group === "apiRequest");
        this.loadingMyListFeatures = false;
      },
      error: (error) => {
        console.error("Error loading my-list features:", error);
        this.myListFeatures = [];
        this.loadingMyListFeatures = false;
      }
    });
  }
  _loadPlans() {
    if (this.loadingPlans)
      return;
    this.loadingPlans = true;
    this._subscriptionService.getPricingTableDisplay({ lang: this._getCurrentLang() }).subscribe({
      next: (response) => {
        const plans = response?.data?.plans ?? [];
        const filtered = plans.filter((p) => p.interval === this.selectedInterval);
        this._processPlans(filtered);
        this.loadingPlans = false;
      },
      error: (error) => {
        console.error("Error loading plans:", error);
        this.loadingPlans = false;
      }
    });
  }
  _getCurrentLang() {
    const lang = typeof navigator !== "undefined" && navigator.language || "en";
    return lang.startsWith("es") ? "es" : lang.startsWith("fr") ? "fr" : "en";
  }
  _processPlans(plans) {
    const processedPlans = [];
    const planIdMap = {};
    const currentAmount = this.currentSubscription?.subscriptionPlan?.amount || 0;
    plans.forEach((plan) => {
      const planWithDisplay = plan;
      if (planWithDisplay.displayName) {
        plan.name = planWithDisplay.displayName;
      }
      plan.discount = plan.changesInPrices?.find((change) => change.group === "apiRequest");
      plan.isDowngrade = this.currentSubscription ? (plan.amount || 0) < currentAmount : false;
      if (!(plan._id in planIdMap)) {
        processedPlans.push(plan);
        planIdMap[plan._id] = true;
      }
    });
    processedPlans.sort((a, b) => (a.amount || 0) - (b.amount || 0));
    this.plans = processedPlans;
    if (!this.budgetReferencePlanId || !this.plans.some((p) => p._id === this.budgetReferencePlanId)) {
      this.budgetReferencePlanId = this.getBestValuePlanId();
    }
  }
  _formatCurrentSubscription() {
    if (!this.currentSubscription)
      return;
    const subscription = this.currentSubscription.subscriptionPlan;
    const rows = formatBenefitRowsFromChanges(subscription.changesInPrices || []);
    const changes = rows.map((r) => ({
      key: r.key,
      value: r.value
    }));
    const middleIndex = Math.ceil(changes.length / 2);
    subscription.changesLeft = changes.slice(0, middleIndex);
    subscription.changesRight = changes.slice(middleIndex);
    this.currentSubscription.amountByMonth = (this.currentSubscription.amount || subscription.amount) / (subscription.intervalCount * 12);
    this.selectedInterval = subscription.interval;
  }
  _confirmSessionIfPresent() {
    const sessionId = this._route.snapshot.queryParamMap.get("session_id")?.trim();
    if (!sessionId || this._sessionConfirmHandled)
      return;
    this._sessionConfirmHandled = true;
    this._clearSessionIdFromUrl();
    this._subscriptionService.confirmCheckoutSession(sessionId).subscribe({
      next: () => {
        this._showSessionConfirmSuccessToast();
        this._loadCurrentSubscription();
      },
      error: (error) => {
        console.error("Error confirming checkout session:", error);
        this._handleSessionConfirmError(error);
      }
    });
  }
  _clearSessionIdFromUrl() {
    void this._router.navigate([], {
      queryParams: { session_id: null },
      queryParamsHandling: "merge",
      replaceUrl: true
    });
  }
  _showSessionConfirmSuccessToast() {
    this._snackBar.open(this._translocoService.translate("subscriptionPlans.sessionConfirmSuccess") || "Subscription activated successfully.", void 0, { duration: 5e3 });
  }
  _showSessionConfirmErrorToast() {
    this._snackBar.open(this._translocoService.translate("subscriptionPlans.sessionConfirmError") || "Could not confirm subscription. Please try again.", void 0, { duration: 5e3 });
  }
  _handleSessionConfirmError(error) {
    const isWrongAccount = this._isSessionClientMismatchError(error);
    this._subscriptionService.getMySubscription({ where_active: true, findOne: 1 }).subscribe({
      next: (response) => {
        if (response?.data) {
          this.currentSubscription = response.data;
          this._formatCurrentSubscription();
          this.currentView = "current";
          this._loadMyListFeatures();
          this._showSessionConfirmSuccessToast();
          return;
        }
        if (isWrongAccount) {
          this._showSessionConfirmWrongAccountToast();
          return;
        }
        this._showSessionConfirmErrorToast();
      },
      error: () => {
        if (isWrongAccount) {
          this._showSessionConfirmWrongAccountToast();
          return;
        }
        this._showSessionConfirmErrorToast();
      }
    });
  }
  _isSessionClientMismatchError(error) {
    const body = error?.error;
    return body?.message === "session_client_mismatch";
  }
  _showSessionConfirmWrongAccountToast() {
    this._snackBar.open(this._translocoService.translate("subscriptionPlans.sessionConfirmWrongAccount") || "This checkout belongs to a different account. Sign in with the account that started checkout, or start a new subscription.", void 0, { duration: 8e3 });
  }
  _checkBillingSetup() {
    this._subscriptionService.getBillingConfig({ findOne: true }).subscribe({
      next: (response) => {
        const cs = extractClientSettingsPayload(response);
        const inv = cs?.invoiceSettings;
        this.hasBillingSetup = invoiceBillingDetailsComplete(inv);
        const autoCharge = cs?.autoCharge;
        this.autoRechargeEnabled = Boolean(autoCharge?.hasAutoCharge);
        if (typeof cs?.sandboxMode === "boolean") {
          this.sandboxModeEnabled = cs.sandboxMode;
        }
        this.hasLegacyGraceWindow = Boolean(cs?.biometricStorageGraceEndsAt || cs?.billingVersion === "v1_legacy");
        if (!this.hasBillingSetup) {
          this.showBillingRequiredModal = true;
        }
      },
      error: (error) => {
        console.error("Error loading billing config:", error);
      }
    });
    this._subscriptionService.getCards({}).subscribe({
      next: (response) => {
        this.hasPaymentMethod = response?.data?.some((card) => card.isDefault) || false;
      },
      error: (error) => {
        console.error("Error loading cards:", error);
      }
    });
  }
  // TrackBy function for ngFor
  trackByPlan(index, plan) {
    return plan._id || plan.code || index.toString();
  }
  trackByZone(index, zone) {
    return `${zone.planId}-${zone.from}`;
  }
  trackByFeature(index, feature) {
    return feature._id || feature.code || index.toString();
  }
  trackByGroup(index, group) {
    return group.category || `group-${index}`;
  }
  getFeatureDisplayName(feature) {
    const key = `appFeatures.${feature.code}.title`;
    const translated = this._translocoService.translate(key);
    return translated !== key ? translated : feature.name;
  }
  getCategoryDisplayName(category) {
    if (!category)
      return "";
    const key = `pricing.categories.${category}`;
    const translated = this._translocoService.translate(key);
    return translated !== key ? translated : category.replace(/_/g, " ");
  }
  getCountryDisplayName(country) {
    if (!country)
      return "";
    if (country.toLowerCase() === "world")
      return "Global";
    return country;
  }
  get currentPlanHasIncludedBenefits() {
    const sp = this.currentSubscription?.subscriptionPlan;
    if (!sp)
      return false;
    return !!(sp.changesLeft?.length || sp.changesRight?.length);
  }
  get showCurrentPlanIncludedFallback() {
    return !!this.currentSubscription && !this.currentPlanHasIncludedBenefits;
  }
  get hasOtherPlansWithApiDiscountForCurrent() {
    return hasOtherPlanWithApiDiscount(this.plans, this.currentSubscription?.subscriptionPlan?._id);
  }
  compareDiscountedPlansFromDialog() {
    this.cancelPlanChange();
    this.switchToExplore();
    this._scrollPlansExploreIntoView();
  }
  compareDiscountedPlansFromCurrentCard() {
    this.switchToExplore();
    this._scrollPlansExploreIntoView();
  }
  _scrollPlansExploreIntoView() {
    setTimeout(() => {
      this.plansExploreAnchor?.nativeElement?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 280);
  }
  _prefetchPlansIfNeededForDiscountCta() {
    if (!this.currentSubscription?.subscriptionPlan)
      return;
    const sp = this.currentSubscription.subscriptionPlan;
    const hasRows = (sp.changesLeft?.length || 0) + (sp.changesRight?.length || 0) > 0;
    if (hasRows || this.plans.length > 0)
      return;
    this._loadPlans();
  }
  static {
    this.\u0275fac = function SubscriptionPlansComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SubscriptionPlansComponent)(\u0275\u0275directiveInject(SubscriptionService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(TranslocoService), \u0275\u0275directiveInject(MatSnackBar), \u0275\u0275directiveInject(AuthRequiredGateService), \u0275\u0275directiveInject(UserService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SubscriptionPlansComponent, selectors: [["subscription-plans"]], viewQuery: function SubscriptionPlansComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.plansExploreAnchor = _t.first);
      }
    }, decls: 103, vars: 29, consts: [["plansExploreAnchor", ""], ["paygCreditsPill", ""], [3, "goToBilling", "isOpen"], [3, "confirm", "cancel", "comparePlans", "isOpen", "currentPlan", "newPlan", "allPlans", "requestsPerMonth", "bringBackOffer", "costDeltaVsBest", "recommendedPlanName"], [1, "subscription-page", "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-4", "px-5", "py-5", "md:px-7", "md:py-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/home", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["svgIcon", "heroicons_solid:chevron-right", "aria-hidden", "true", 1, "icon-size-4", "mx-1.5", "text-zinc-400"], ["routerLink", "/add-credits", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-current", "page", 1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "flex", "flex-col", "gap-4", "lg:flex-row", "lg:items-center", "lg:justify-between"], [1, "min-w-0", "max-w-2xl"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], [4, "ngIf"], ["topic", "plansAndPricing"], ["class", "inline-flex items-center gap-1.5 rounded-full border border-indigo-200/90 bg-indigo-50/90 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-200", 4, "ngIf"], [1, "mt-1", "text-xs", "leading-5", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], ["role", "group", "aria-label", "Billing interval", "class", "inline-flex items-center rounded-xl border border-zinc-200/90 bg-zinc-100/90 p-1 text-xs font-semibold dark:border-zinc-700 dark:bg-zinc-900", 4, "ngIf"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-7", "md:px-7", "md:py-8"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-6"], ["class", "rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-5 py-5 shadow-xs dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 md:px-6", 4, "ngIf"], ["data-testid", "whats-new-billing-card", "class", "relative overflow-hidden rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-5 py-4 shadow-xs dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 md:px-6", 4, "ngIf"], ["data-testid", "unified-credits-explainer", 1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", "md:p-6"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-center", "sm:justify-between"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-indigo-200/90", "bg-indigo-50/90", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-indigo-800", "dark:border-indigo-900/60", "dark:bg-indigo-950/50", "dark:text-indigo-200"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "mt-1.5", "text-lg", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], ["class", "inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200", 4, "ngIf"], ["routerLink", "/add-credits", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "mt-4", "grid", "grid-cols-1", "gap-3.5", "sm:grid-cols-2", "lg:grid-cols-4"], [1, "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50/75", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "flex", "items-center", "gap-2", "text-zinc-900", "dark:text-white"], ["aria-hidden", "true", 1, "!h-5", "!w-5", "!text-[20px]", "text-indigo-600", "dark:text-indigo-400"], [1, "text-sm", "font-semibold"], [1, "mt-1.5", "text-xs", "leading-5", "text-zinc-600", "dark:text-zinc-400"], [1, "font-semibold", "text-zinc-800", "dark:text-zinc-200"], ["aria-hidden", "true", 1, "!h-5", "!w-5", "!text-[20px]", "text-blue-600", "dark:text-blue-400"], [1, "flex", "items-center", "justify-between", "gap-2", "text-zinc-900", "dark:text-white"], [1, "flex", "items-center", "gap-2"], ["aria-hidden", "true", 1, "!h-5", "!w-5", "!text-[20px]", "text-emerald-600", "dark:text-emerald-400"], [1, "rounded-full", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", 3, "ngClass"], ["routerLink", "/add-credits", 1, "font-semibold", "text-indigo-700", "underline-offset-4", "hover:underline", "dark:text-indigo-300"], [1, "rounded-full", "border", "border-emerald-200/80", "bg-emerald-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "tabular-nums", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/50", "dark:text-emerald-300"], [1, "font-semibold", "tabular-nums", "text-zinc-800", "dark:text-zinc-200"], [3, "focus"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "api-feature-modal-title", "class", "fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm", 3, "click", 4, "ngIf"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-indigo-200/90", "bg-indigo-50/90", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-indigo-800", "dark:border-indigo-800/70", "dark:bg-indigo-950/60", "dark:text-indigo-200"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-emerald-500"], ["role", "group", "aria-label", "Billing interval", 1, "inline-flex", "items-center", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-100/90", "p-1", "text-xs", "font-semibold", "dark:border-zinc-700", "dark:bg-zinc-900"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "justify-center", "rounded-lg", "px-3.5", "py-1.5", "transition-all", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-1", "dark:focus-visible:ring-zinc-100", 3, "click", "ngClass"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "justify-center", "gap-1.5", "rounded-lg", "px-3.5", "py-1.5", "transition-all", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-1", "dark:focus-visible:ring-zinc-100", 3, "click", "ngClass"], [1, "inline-flex", "rounded-full", "bg-emerald-600", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "tabular-nums", "text-white"], ["type", "button", 1, "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-950", 3, "click"], [1, "rounded-2xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-5", "py-5", "shadow-xs", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "md:px-6"], [1, "flex", "flex-col", "gap-4", "sm:flex-row", "sm:items-start", "sm:justify-between"], [1, "flex", "min-w-0", "flex-1", "items-start", "gap-3.5"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-indigo-200/80", "bg-indigo-100/80", "text-indigo-700", "dark:border-indigo-800/70", "dark:bg-indigo-950/70", "dark:text-indigo-300"], ["aria-hidden", "true"], [1, "min-w-0", "space-y-1.5"], [1, "inline-flex", "rounded-full", "border", "border-indigo-200/90", "bg-white/85", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-indigo-800", "dark:border-indigo-800/70", "dark:bg-indigo-950/70", "dark:text-indigo-200"], [1, "text-base", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "text-sm", "leading-relaxed", "tabular-nums", "text-zinc-700", "dark:text-zinc-300"], [1, "text-xs", "font-semibold", "tabular-nums", "text-indigo-800", "dark:text-indigo-200"], ["data-testid", "whats-new-billing-card", 1, "relative", "overflow-hidden", "rounded-2xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-5", "py-4", "shadow-xs", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "md:px-6"], [1, "flex", "items-start", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-start", "gap-3.5"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-indigo-200/90", "bg-white/85", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-indigo-800", "dark:border-indigo-800/70", "dark:bg-indigo-950/70", "dark:text-indigo-200"], [1, "text-sm", "leading-relaxed", "text-zinc-600", "dark:text-zinc-300"], [1, "flex", "flex-wrap", "gap-2", "pt-1", "text-xs", "font-medium", "text-zinc-700", "dark:text-zinc-200"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-indigo-200/80", "bg-white/90", "px-2.5", "py-1", "tabular-nums", "dark:border-indigo-800/60", "dark:bg-zinc-900/80"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-indigo-600", "dark:text-indigo-400"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-indigo-200/80", "bg-white/90", "px-2.5", "py-1", "dark:border-indigo-800/60", "dark:bg-zinc-900/80"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-emerald-600", "dark:text-emerald-400"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-blue-600", "dark:text-blue-400"], ["type", "button", "aria-label", "Dismiss billing update", 1, "inline-flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "text-zinc-500", "transition", "hover:bg-indigo-100/70", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-indigo-600", "dark:text-zinc-400", "dark:hover:bg-indigo-900/50", "dark:hover:text-white", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[18px]"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", "md:p-6"], [1, "flex", "flex-col", "gap-5", "md:flex-row", "md:items-start", "md:justify-between"], [1, "flex", "items-start", "gap-4"], [1, "flex", "h-11", "w-11", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-200"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-emerald-200/90", "bg-emerald-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-emerald-700", "dark:border-emerald-900/70", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "mt-2", "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-1", "flex", "items-baseline", "gap-1"], [1, "text-3xl", "font-bold", "tabular-nums", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-3", "md:max-w-md", "md:grid-cols-3"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/60", "p-3", "dark:border-zinc-800", "dark:bg-zinc-950/50"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-1", "text-sm", "font-medium", "tabular-nums", "text-zinc-900", "dark:text-white"], ["class", "mt-1 text-sm font-semibold", 4, "ngIf"], ["class", "rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 md:p-6", 4, "ngIf"], [1, "mt-1", "text-sm", "font-semibold"], [1, "text-emerald-600", "dark:text-emerald-400"], [1, "text-rose-600", "dark:text-rose-400"], [1, "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-4", "grid", "grid-cols-1", "gap-3", "md:grid-cols-2"], [4, "ngFor", "ngForOf"], ["class", "flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-200", 4, "ngIf"], [1, "flex", "items-center", "gap-2", "text-sm", "text-zinc-700", "dark:text-zinc-200"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "shrink-0", "!text-base", "text-emerald-600", "dark:text-emerald-400"], ["class", "ml-auto text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "ml-auto", "text-xs", "font-medium", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "text-sm", "leading-6", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-4", "space-y-2"], [1, "flex", "items-start", "gap-2", "text-sm", "text-zinc-700", "dark:text-zinc-200"], ["type", "button", "class", "mt-5 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-white dark:focus-visible:ring-zinc-100", 3, "click", 4, "ngIf"], ["type", "button", 1, "mt-5", "inline-flex", "items-center", "gap-1.5", "rounded-lg", "text-sm", "font-semibold", "text-zinc-900", "underline-offset-4", "hover:underline", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-white", "dark:focus-visible:ring-zinc-100", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-base"], ["id", "your-api-prices-heading", 1, "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], ["class", "mt-6 flex items-center justify-center py-10", 4, "ngIf"], ["class", "mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400", 4, "ngIf"], ["class", "mt-5", 4, "ngIf"], [1, "mt-6", "flex", "items-center", "justify-center", "py-10"], [1, "h-8", "w-8", "animate-spin", "rounded-full", "border-2", "border-zinc-200", "border-t-zinc-900", "dark:border-zinc-800", "dark:border-t-white"], [1, "mt-6", "text-center", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5"], [1, "flex", "flex-col", "gap-3", "md:flex-row", "md:items-center"], ["type", "text", 1, "min-h-10", "flex-1", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "focus:border-zinc-900", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", "dark:placeholder:text-zinc-400", "dark:focus:border-zinc-300", "dark:focus:ring-zinc-100/15", 3, "input", "placeholder", "value"], [1, "min-h-10", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", "dark:focus:border-zinc-400", "dark:[color-scheme:dark]", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["tabindex", "0", "role", "region", "aria-labelledby", "your-api-prices-heading", 1, "mt-4", "overflow-x-auto", "rounded-xl", "border", "border-zinc-200/85", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-800", "dark:focus-visible:ring-zinc-100"], [1, "min-w-full", "divide-y", "divide-zinc-200/85", "text-sm", "dark:divide-zinc-800"], [1, "sticky", "top-0", "z-10", "bg-zinc-50/95", "dark:bg-zinc-950/95"], ["scope", "col", 1, "px-4", "py-3", "text-left", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-zinc-500", "dark:text-zinc-400"], ["scope", "col", 1, "px-4", "py-3", "text-right", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-zinc-500", "dark:text-zinc-400"], [1, "divide-y", "divide-zinc-200/80", "bg-white", "dark:divide-zinc-800", "dark:bg-zinc-900/50"], [4, "ngFor", "ngForOf", "ngForTrackBy"], [3, "value"], ["class", "bg-zinc-50/80 dark:bg-zinc-950/70", 4, "ngIf"], ["class", "cursor-pointer transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50", 3, "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "bg-zinc-50/80", "dark:bg-zinc-950/70"], ["colspan", "2", 1, "px-4", "py-2", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-zinc-500", "dark:text-zinc-400"], [1, "cursor-pointer", "transition", "hover:bg-zinc-50", "dark:hover:bg-zinc-800/50", 3, "click"], [1, "px-4", "py-3", "text-zinc-900", "dark:text-zinc-100"], [1, "px-4", "py-3", "text-right", "font-medium", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "ml-1", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-zinc-500", "dark:text-zinc-400"], ["class", "flex items-center justify-center py-16", 4, "ngIf"], ["class", "grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3", 3, "ngClass", 4, "ngIf"], ["class", "flex justify-center pt-2", 4, "ngIf"], [1, "flex", "items-center", "justify-center", "py-16"], [1, "h-10", "w-10", "animate-spin", "rounded-full", "border-2", "border-zinc-200", "border-t-zinc-900", "dark:border-zinc-800", "dark:border-t-white"], [1, "flex", "flex-col", "gap-4", "sm:flex-row", "sm:items-center", "sm:justify-between"], ["role", "tablist", 1, "inline-flex", "w-fit", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-100/90", "p-1", "text-xs", "font-semibold", "dark:border-zinc-700", "dark:bg-zinc-950"], ["type", "button", "role", "tab", 1, "rounded-lg", "px-3.5", "py-1.5", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:focus-visible:ring-zinc-100", 3, "click", "ngClass"], ["class", "inline-flex flex-wrap items-center gap-2 text-xs", 4, "ngIf"], ["type", "range", "aria-label", "Estimated request volume", "min", "0", 1, "slider-input", "w-full", 3, "input", "max", "step", "value"], ["class", "mt-3 flex h-8 w-full gap-1 overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-100 p-0.5 dark:border-zinc-700 dark:bg-zinc-950", "role", "group", 4, "ngIf"], [1, "mt-1.5", "flex", "justify-between", "text-xs", "font-medium", "tabular-nums", "text-zinc-600", "dark:text-zinc-300"], ["class", "mt-5 mb-1 overflow-hidden rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white text-sm shadow-xs dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900", "aria-live", "polite", 4, "ngIf"], ["class", "mt-4 flex justify-end", 4, "ngIf"], [1, "inline-flex", "flex-wrap", "items-center", "gap-2", "text-xs"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-indigo-200/90", "bg-indigo-50/90", "px-2.5", "py-1", "font-medium", "tabular-nums", "text-indigo-800", "dark:border-indigo-700/70", "dark:bg-indigo-950/60", "dark:text-indigo-100"], ["type", "button", "class", "rounded-lg px-2 py-1 font-semibold text-indigo-700 underline decoration-indigo-400/70 underline-offset-4 transition-colors hover:bg-indigo-50 hover:text-indigo-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-indigo-200 dark:decoration-indigo-400/80 dark:hover:bg-indigo-950/70 dark:hover:text-white dark:focus-visible:ring-indigo-300", 3, "click", 4, "ngIf"], ["type", "button", 1, "rounded-lg", "px-2", "py-1", "font-semibold", "text-indigo-700", "underline", "decoration-indigo-400/70", "underline-offset-4", "transition-colors", "hover:bg-indigo-50", "hover:text-indigo-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-indigo-600", "dark:text-indigo-200", "dark:decoration-indigo-400/80", "dark:hover:bg-indigo-950/70", "dark:hover:text-white", "dark:focus-visible:ring-indigo-300", 3, "click"], ["for", "estimator-requests-input", 1, "block", "text-sm", "font-medium", "text-zinc-700", "dark:text-zinc-100"], [1, "mt-2", "flex", "items-center", "gap-2.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "py-2.5", "transition", "hover:border-zinc-300", "focus-within:border-zinc-900", "focus-within:ring-2", "focus-within:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:hover:border-zinc-600", "dark:focus-within:border-zinc-300", "dark:focus-within:ring-zinc-100/20"], ["id", "estimator-requests-input", "type", "number", "min", "0", "step", "1", "inputmode", "numeric", 1, "estimator-number-input", "w-full", "min-w-0", "bg-transparent", "text-2xl", "font-semibold", "tabular-nums", "tracking-tight", "text-zinc-900", "outline-none", "placeholder:text-zinc-400", "dark:text-zinc-50", "dark:placeholder:text-zinc-400", 3, "input", "max", "value"], [1, "shrink-0", "text-xs", "font-medium", "text-zinc-600", "dark:text-zinc-300"], ["role", "group", "aria-label", "Adjust request volume", 1, "ml-1", "inline-flex", "shrink-0", "items-center", "overflow-hidden", "rounded-lg", "border", "border-zinc-200", "bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900"], ["type", "button", "aria-label", "Decrease request volume", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "text-zinc-700", "transition-colors", "hover:bg-zinc-200/70", "hover:text-zinc-950", "focus-visible:z-10", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click", "disabled"], ["aria-hidden", "true", 1, "h-4", "w-px", "bg-zinc-200", "dark:bg-zinc-700"], ["type", "button", "aria-label", "Increase request volume", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "text-zinc-700", "transition-colors", "hover:bg-zinc-200/70", "hover:text-zinc-950", "focus-visible:z-10", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click", "disabled"], ["for", "estimator-budget-input", 1, "block", "text-sm", "font-medium", "text-zinc-700", "dark:text-zinc-100"], [1, "text-2xl", "font-semibold", "text-zinc-500", "dark:text-zinc-300"], ["id", "estimator-budget-input", "type", "number", "min", "0", "step", "1", "inputmode", "numeric", 1, "estimator-number-input", "w-full", "min-w-0", "bg-transparent", "text-2xl", "font-semibold", "tabular-nums", "tracking-tight", "text-zinc-900", "outline-none", "placeholder:text-zinc-400", "dark:text-zinc-50", "dark:placeholder:text-zinc-400", 3, "input", "placeholder", "value"], ["role", "group", "aria-label", "Adjust target monthly budget", 1, "ml-1", "inline-flex", "shrink-0", "items-center", "overflow-hidden", "rounded-lg", "border", "border-zinc-200", "bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900"], ["type", "button", "aria-label", "Decrease monthly budget", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "text-zinc-700", "transition-colors", "hover:bg-zinc-200/70", "hover:text-zinc-950", "focus-visible:z-10", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click", "disabled"], ["type", "button", "aria-label", "Increase monthly budget", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "text-zinc-700", "transition-colors", "hover:bg-zinc-200/70", "hover:text-zinc-950", "focus-visible:z-10", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click"], ["class", "mt-3 flex flex-wrap items-center gap-2", 4, "ngIf"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2"], ["for", "estimator-reference-plan", 1, "text-xs", "font-medium", "text-zinc-600", "dark:text-zinc-300"], ["id", "estimator-reference-plan", 1, "min-h-9", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", "dark:focus:border-zinc-300", "dark:[color-scheme:dark]", 3, "ngModelChange", "ngModel"], ["role", "group", 1, "mt-3", "flex", "h-8", "w-full", "gap-1", "overflow-hidden", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-100", "p-0.5", "dark:border-zinc-700", "dark:bg-zinc-950"], ["type", "button", "class", "flex h-full min-w-0 flex-1 items-center justify-center rounded-lg px-1.5 text-[10px] font-semibold uppercase tracking-wider transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 sm:text-[11px] dark:focus-visible:ring-zinc-100", 3, "ngClass", "matTooltip", "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["type", "button", 1, "flex", "h-full", "min-w-0", "flex-1", "items-center", "justify-center", "rounded-lg", "px-1.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "transition-all", "duration-150", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "sm:text-[11px]", "dark:focus-visible:ring-zinc-100", 3, "click", "ngClass", "matTooltip"], [1, "truncate"], ["aria-live", "polite", 1, "mt-5", "mb-1", "overflow-hidden", "rounded-2xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "text-sm", "shadow-xs", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], [1, "flex", "items-start", "gap-3.5", "p-4"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-zinc-900", "text-white", "shadow-xs", "dark:bg-zinc-100", "dark:text-zinc-900"], ["aria-hidden", "true", 1, "!h-5", "!w-5", "!text-xl", "!text-white", "dark:!text-zinc-900"], [1, "flex", "min-w-0", "flex-col", "gap-1.5"], [1, "inline-flex", "w-fit", "items-center", "rounded-full", "border", "border-indigo-200/90", "bg-white/85", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-indigo-800", "dark:border-indigo-800/70", "dark:bg-indigo-950/70", "dark:text-indigo-200"], [1, "leading-relaxed", "tabular-nums", "text-zinc-700", "dark:text-zinc-300"], [1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "text-zinc-500", "dark:text-zinc-400"], ["class", "text-xs leading-5 tabular-nums text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "text-xs", "leading-5", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "font-semibold", "text-zinc-900", "dark:text-zinc-100"], ["class", "ml-1 font-semibold", 3, "ngClass", 4, "ngIf"], [1, "ml-1", "font-semibold", 3, "ngClass"], [1, "mt-4", "flex", "justify-end"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "px-1", "py-0.5", "text-sm", "font-semibold", "text-zinc-900", "underline-offset-4", "hover:underline", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-white", "dark:focus-visible:ring-zinc-100", 3, "click"], ["id", "api-breakdown-heading", 1, "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "self-start", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition", "hover:bg-zinc-50", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100", 3, "click"], ["type", "text", 1, "min-h-10", "flex-1", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "focus:border-zinc-900", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", "dark:placeholder:text-zinc-400", "dark:focus:border-zinc-300", 3, "input", "placeholder", "value"], [1, "min-h-10", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", "dark:focus:border-zinc-400", "dark:[color-scheme:dark]", 3, "ngModelChange", "ngModel"], ["tabindex", "0", "role", "region", "aria-labelledby", "api-breakdown-heading", 1, "mt-4", "overflow-x-auto", "rounded-xl", "border", "border-zinc-200/85", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-800", "dark:focus-visible:ring-zinc-100"], ["scope", "col", "class", "px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs tabular-nums text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "px-4", "py-2", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-zinc-500", "dark:text-zinc-400"], ["class", "px-4 py-3 text-right font-medium tabular-nums text-zinc-900 dark:text-white", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "mt-4", "flex", "flex-wrap", "items-center", "gap-x-5", "gap-y-2", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "font-medium", "text-zinc-700", "dark:text-zinc-200"], ["class", "font-semibold text-zinc-900 dark:text-zinc-100", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "grid", "grid-cols-1", "gap-5", "pt-2", "sm:grid-cols-2", "lg:grid-cols-3", 3, "ngClass"], [1, "plan-card", "relative", "flex", "flex-col", "rounded-2xl", "bg-white", "p-6", "transition", "hover:shadow-md", "dark:bg-zinc-900/90", 3, "ngClass"], ["class", "absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-zinc-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900", 4, "ngIf"], ["class", "absolute -top-3 right-3 rounded-full border border-indigo-200/90 bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide tabular-nums text-indigo-800 shadow-xs dark:border-indigo-700/80 dark:bg-indigo-950 dark:text-indigo-200", 4, "ngIf"], [1, "mb-4"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "text-lg", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], ["class", "shrink-0 cursor-help rounded-full border border-emerald-200/80 bg-emerald-50 px-2 py-0.5 text-xs font-semibold tabular-nums text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300", "tabindex", "0", 3, "matTooltip", 4, "ngIf"], ["class", "mt-1 text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300", 4, "ngIf"], ["class", "plan-card-content mb-2", 4, "ngIf"], ["type", "button", 1, "mt-auto", "inline-flex", "min-h-11", "w-full", "items-center", "justify-center", "rounded-xl", "px-4", "text-sm", "font-semibold", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "click", "ngClass", "disabled"], [1, "absolute", "-top-3", "left-1/2", "-translate-x-1/2", "whitespace-nowrap", "rounded-full", "bg-zinc-900", "px-3", "py-1", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-white", "shadow-xs", "dark:bg-zinc-100", "dark:text-zinc-900"], [1, "absolute", "-top-3", "right-3", "rounded-full", "border", "border-indigo-200/90", "bg-indigo-50", "px-2.5", "py-1", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "tabular-nums", "text-indigo-800", "shadow-xs", "dark:border-indigo-700/80", "dark:bg-indigo-950", "dark:text-indigo-200"], ["tabindex", "0", 1, "shrink-0", "cursor-help", "rounded-full", "border", "border-emerald-200/80", "bg-emerald-50", "px-2", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/40", "dark:text-emerald-300", 3, "matTooltip"], [1, "mt-1", "text-xs", "font-semibold", "tabular-nums", "text-indigo-700", "dark:text-indigo-300"], [1, "plan-card-content", "mb-2"], [1, "flex", "items-baseline", "gap-1"], [1, "text-lg", "font-semibold", "text-zinc-600", "dark:text-zinc-300"], [1, "text-4xl", "font-bold", "tabular-nums", "tracking-tight", "text-zinc-900", "dark:text-white"], ["class", "mt-1.5 text-xs tabular-nums text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "mt-2.5", "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-emerald-200/90", "bg-emerald-50/90", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", "text-emerald-800", "dark:border-emerald-900/60", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [4, "ngIf", "ngIfElse"], [1, "mt-4", "overflow-hidden", "rounded-xl", "p-4", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1", "text-xs", "font-medium", 3, "ngClass"], ["tabindex", "0", 1, "!h-3.5", "!w-3.5", "cursor-help", "!text-[14px]", "opacity-75", 3, "matTooltip"], [1, "mt-1.5", "flex", "items-baseline", "gap-1"], [1, "mt-1", "text-xs", "font-semibold", "tabular-nums", "text-emerald-700", "dark:text-emerald-400"], [1, "mt-3", "space-y-2", "border-t", "pt-3", "text-xs", "text-zinc-700", "dark:text-zinc-300", 3, "ngClass"], ["class", "flex items-start gap-2", 4, "ngIf"], [1, "flex", "items-start", "gap-2"], [1, "flex", "h-4", "w-4", "shrink-0", "items-center", "justify-center", "text-blue-600", "dark:text-blue-400"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[15px]", "!leading-none"], [1, "leading-4", "tabular-nums"], [1, "flex", "h-4", "w-4", "shrink-0", "items-center", "justify-center", "text-indigo-600", "dark:text-indigo-400"], ["class", "mt-3 border-t border-dashed border-zinc-200/90 pt-2.5 text-[11px] leading-4 tabular-nums text-zinc-500 dark:border-zinc-700 dark:text-zinc-400", 4, "ngIf"], [1, "mt-1.5", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "h-4", "w-4", "shrink-0", "items-center", "justify-center", "text-emerald-600", "dark:text-emerald-400"], [1, "mt-3", "border-t", "border-dashed", "border-zinc-200/90", "pt-2.5", "text-[11px]", "leading-4", "tabular-nums", "text-zinc-500", "dark:border-zinc-700", "dark:text-zinc-400"], [1, "flex", "justify-center", "pt-2"], ["type", "button", 1, "inline-flex", "items-center", "gap-2", "rounded-xl", "px-3.5", "py-2", "text-sm", "font-medium", "text-zinc-600", "transition", "hover:bg-zinc-100", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-3", "py-1", "text-xs", "font-semibold", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-200"], [1, "tabular-nums", "text-indigo-700", "dark:text-indigo-300"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "api-feature-modal-title", 1, "fixed", "inset-0", "z-50", "flex", "items-center", "justify-center", "bg-zinc-950/60", "p-4", "backdrop-blur-sm", 3, "click"], [1, "relative", "w-full", "max-w-lg", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-6", "shadow-xl", "dark:border-zinc-800", "dark:bg-zinc-900", 3, "click"], ["type", "button", "aria-label", "Close modal", 1, "absolute", "top-4", "right-4", "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "text-zinc-500", "transition", "hover:bg-zinc-100", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "flex", "items-start", "gap-3", "pr-8"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-200"], ["id", "api-feature-modal-title", 1, "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-1", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5", "space-y-4"], [1, "block", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "mt-2", "flex", "w-full", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50", "px-3", "py-2", "text-left", "text-xs", "text-zinc-700", "transition", "hover:bg-zinc-100", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "truncate", "font-mono"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "shrink-0", "!text-base"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [1, "mt-6"], ["type", "button", 1, "inline-flex", "min-h-11", "w-full", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-900", "px-4", "text-sm", "font-semibold", "text-white", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "click", "disabled"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-base", "!text-white", "dark:!text-zinc-900"], [1, "mt-2", "inline-flex", "rounded-lg", "border", "border-zinc-200/85", "bg-zinc-50", "px-2.5", "py-1", "font-mono", "text-xs", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-200"], [1, "mt-2", "inline-flex", "rounded-lg", "border", "border-zinc-200/85", "bg-white", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-200"], [1, "mt-2", "flex", "items-baseline", "gap-2"], [1, "text-2xl", "font-bold", "tabular-nums", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-zinc-500", "dark:text-zinc-400"], [1, "font-normal", "normal-case", "text-zinc-500", "dark:text-zinc-400"]], template: function SubscriptionPlansComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "billing-required-dialog", 2);
        \u0275\u0275listener("goToBilling", function SubscriptionPlansComponent_Template_billing_required_dialog_goToBilling_0_listener() {
          return ctx.goToBillingDetails();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(1, "plan-change-dialog", 3);
        \u0275\u0275listener("confirm", function SubscriptionPlansComponent_Template_plan_change_dialog_confirm_1_listener() {
          return ctx.confirmPlanChange();
        })("cancel", function SubscriptionPlansComponent_Template_plan_change_dialog_cancel_1_listener() {
          return ctx.cancelPlanChange();
        })("comparePlans", function SubscriptionPlansComponent_Template_plan_change_dialog_comparePlans_1_listener() {
          return ctx.compareDiscountedPlansFromDialog();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(2, "div", 4)(3, "header", 5)(4, "div", 6)(5, "nav", 7)(6, "a", 8);
        \u0275\u0275text(7, " Verifik ");
        \u0275\u0275elementEnd();
        \u0275\u0275element(8, "mat-icon", 9);
        \u0275\u0275elementStart(9, "a", 10);
        \u0275\u0275text(10, " Billing ");
        \u0275\u0275elementEnd();
        \u0275\u0275element(11, "mat-icon", 9);
        \u0275\u0275elementStart(12, "span", 11);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 12)(16, "div", 13)(17, "div", 14)(18, "h1", 15);
        \u0275\u0275template(19, SubscriptionPlansComponent_ng_container_19_Template, 3, 3, "ng-container", 16)(20, SubscriptionPlansComponent_ng_container_20_Template, 3, 3, "ng-container", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275element(21, "verifik-docs-link", 17);
        \u0275\u0275template(22, SubscriptionPlansComponent_span_22_Template, 3, 0, "span", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "p", 19);
        \u0275\u0275template(24, SubscriptionPlansComponent_ng_container_24_Template, 3, 3, "ng-container", 16)(25, SubscriptionPlansComponent_ng_container_25_Template, 3, 3, "ng-container", 16);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "div", 14);
        \u0275\u0275template(27, SubscriptionPlansComponent_div_27_Template, 11, 13, "div", 20)(28, SubscriptionPlansComponent_ng_container_28_Template, 13, 7, "ng-container", 16);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(29, "main", 21)(30, "div", 22);
        \u0275\u0275template(31, SubscriptionPlansComponent_section_31_Template, 20, 25, "section", 23)(32, SubscriptionPlansComponent_section_32_Template, 33, 0, "section", 24)(33, SubscriptionPlansComponent_ng_container_33_Template, 45, 33, "ng-container", 16)(34, SubscriptionPlansComponent_ng_container_34_Template, 6, 5, "ng-container", 16);
        \u0275\u0275elementStart(35, "section", 25)(36, "div", 26)(37, "div")(38, "span", 27)(39, "mat-icon", 28);
        \u0275\u0275text(40, "account_balance_wallet");
        \u0275\u0275elementEnd();
        \u0275\u0275text(41, " Unified Wallet ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "h2", 29);
        \u0275\u0275text(43, " How Your Unified Credits Work ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(44, "div", 14);
        \u0275\u0275template(45, SubscriptionPlansComponent_span_45_Template, 5, 4, "span", 30);
        \u0275\u0275elementStart(46, "a", 31)(47, "mat-icon", 32);
        \u0275\u0275text(48, "autorenew");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "span");
        \u0275\u0275text(50);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(51, "div", 33)(52, "div", 34)(53, "div", 35)(54, "mat-icon", 36);
        \u0275\u0275text(55, "calendar_month");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "h3", 37);
        \u0275\u0275text(57, "Monthly Plan Credits");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(58, "p", 38);
        \u0275\u0275text(59, " 100% of your plan fee converts to credits. Monthly credits ");
        \u0275\u0275elementStart(60, "strong", 39);
        \u0275\u0275text(61, "burn first");
        \u0275\u0275elementEnd();
        \u0275\u0275text(62, " and refresh automatically every billing cycle. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(63, "div", 34)(64, "div", 35)(65, "mat-icon", 40);
        \u0275\u0275text(66, "event_available");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(67, "h3", 37);
        \u0275\u0275text(68, "Top-Up Credits (12 Months)");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(69, "p", 38);
        \u0275\u0275text(70, " Extra top-ups stay valid for ");
        \u0275\u0275elementStart(71, "strong", 39);
        \u0275\u0275text(72, "12 months");
        \u0275\u0275elementEnd();
        \u0275\u0275text(73, " and work across SmartCheck, SmartEnroll, SmartAccess, HumanID, and SmartBusiness. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(74, "div", 34)(75, "div", 41)(76, "div", 42)(77, "mat-icon", 43);
        \u0275\u0275text(78, "autorenew");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(79, "h3", 37);
        \u0275\u0275text(80, "Auto-Recharge");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(81, "span", 44);
        \u0275\u0275text(82);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(83, "p", 38);
        \u0275\u0275text(84, " Keeps live KYC & API flows running without interruption when balance dips. ");
        \u0275\u0275elementStart(85, "a", 45);
        \u0275\u0275text(86, "Configure in Wallet \u2192");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(87, "div", 34)(88, "div", 41)(89, "div", 42)(90, "mat-icon", 36);
        \u0275\u0275text(91, "science");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(92, "h3", 37);
        \u0275\u0275text(93, "Sandbox Mode");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(94, "span", 46);
        \u0275\u0275text(95, " $0.00 ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(96, "p", 38);
        \u0275\u0275text(97, " Sandbox Mode is always ");
        \u0275\u0275elementStart(98, "strong", 47);
        \u0275\u0275text(99, "$0.00");
        \u0275\u0275elementEnd();
        \u0275\u0275text(100, " \u2014 test every API endpoint, KYC flow, and biometric check before spending credits. ");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275element(101, "app-unified-pricing-matrix", 48);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(102, SubscriptionPlansComponent_div_102_Template, 34, 8, "div", 49);
      }
      if (rf & 2) {
        \u0275\u0275property("isOpen", ctx.showBillingRequiredModal);
        \u0275\u0275advance();
        \u0275\u0275property("isOpen", ctx.showPlanChangeDialog)("currentPlan", ctx.currentSubscription)("newPlan", ctx.selectedPlanForChange)("allPlans", ctx.plans)("requestsPerMonth", ctx.selectedPlanRequests)("bringBackOffer", ctx.bringBackOffer)("costDeltaVsBest", ctx.selectedPlanCostDeltaVsBest)("recommendedPlanName", ctx.selectedPlanRecommendedName);
        \u0275\u0275advance(12);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 27, "subscriptionPlans.badge"), " ");
        \u0275\u0275advance(6);
        \u0275\u0275property("ngIf", !ctx.currentSubscription);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.currentSubscription);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.sandboxModeEnabled);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", !ctx.currentSubscription);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.currentSubscription);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.currentView === "explore");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.currentSubscription);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.showBringBackPromoBanner);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showWhatsNewBillingCard);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.currentView === "current" && ctx.currentSubscription);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.currentView === "explore");
        \u0275\u0275advance(11);
        \u0275\u0275property("ngIf", ctx.userCredits !== null);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.autoRechargeEnabled ? "Manage Auto-Recharge & Top-Ups" : "Top Up or Enable Auto-Recharge");
        \u0275\u0275advance(31);
        \u0275\u0275property("ngClass", ctx.autoRechargeEnabled ? "border border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300" : "border border-zinc-200/90 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.autoRechargeEnabled ? "ON" : "OFF", " ");
        \u0275\u0275advance(19);
        \u0275\u0275property("focus", ctx.pricingFocus);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedFeatureForModal);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      LowerCasePipe,
      DecimalPipe,
      DatePipe,
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      SelectControlValueAccessor,
      NgControlStatus,
      NgModel,
      TranslocoModule,
      TranslocoPipe,
      RouterModule,
      RouterLink,
      MatIconModule,
      MatIcon,
      MatSnackBarModule,
      MatTooltipModule,
      MatTooltip,
      PlanChangeDialogComponent,
      BillingRequiredDialogComponent,
      UnifiedPricingMatrixComponent,
      VerifikDocsLinkComponent
    ], styles: ["/* src/app/modules/subscription-plans/subscription-plans.component.scss */\n.subscription-page {\n  color-scheme: light;\n}\n.dark .subscription-page {\n  color-scheme: dark;\n}\n.estimator-number-input {\n  color-scheme: light;\n  -moz-appearance: textfield;\n  appearance: textfield;\n}\n.estimator-number-input::-webkit-outer-spin-button,\n.estimator-number-input::-webkit-inner-spin-button {\n  -webkit-appearance: none;\n  appearance: none;\n  margin: 0;\n}\n.dark .estimator-number-input {\n  color-scheme: dark;\n}\n.slider-input {\n  appearance: none;\n  color-scheme: light;\n  height: 6px;\n  border-radius: 999px;\n  --slider-fill-pct: 0%;\n  --slider-fill-color: #18181b;\n  --slider-track-color: #d4d4d8;\n  background:\n    linear-gradient(\n      to right,\n      var(--slider-fill-color) var(--slider-fill-pct),\n      var(--slider-track-color) var(--slider-fill-pct));\n  outline: none;\n  cursor: pointer;\n}\n.slider-input::-webkit-slider-runnable-track {\n  height: 6px;\n  border-radius: 999px;\n  background: transparent;\n}\n.slider-input::-moz-range-track {\n  height: 6px;\n  border-radius: 999px;\n  background: var(--slider-track-color);\n}\n.slider-input::-moz-range-progress {\n  height: 6px;\n  border-radius: 999px;\n  background: var(--slider-fill-color);\n}\n.slider-input::-webkit-slider-thumb {\n  appearance: none;\n  margin-top: -6px;\n  width: 18px;\n  height: 18px;\n  border-radius: 999px;\n  background: #18181b;\n  border: 2px solid #ffffff;\n  cursor: pointer;\n  box-shadow: 0 1px 3px rgba(9, 9, 11, 0.28);\n  transition: transform 120ms ease, box-shadow 120ms ease;\n}\n.slider-input::-moz-range-thumb {\n  width: 18px;\n  height: 18px;\n  border-radius: 999px;\n  background: #18181b;\n  border: 2px solid #ffffff;\n  cursor: pointer;\n  box-shadow: 0 1px 3px rgba(9, 9, 11, 0.28);\n  transition: transform 120ms ease, box-shadow 120ms ease;\n}\n.slider-input:hover::-webkit-slider-thumb,\n.slider-input:hover::-moz-range-thumb {\n  transform: scale(1.06);\n}\n.slider-input:focus-visible::-webkit-slider-thumb {\n  transform: scale(1.06);\n  box-shadow: 0 0 0 3px rgba(24, 24, 27, 0.22);\n}\n.slider-input:focus-visible::-moz-range-thumb {\n  transform: scale(1.06);\n  box-shadow: 0 0 0 3px rgba(24, 24, 27, 0.22);\n}\n.dark .slider-input {\n  color-scheme: dark;\n  --slider-fill-color: #f4f4f5;\n  --slider-track-color: #52525b;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);\n}\n.dark .slider-input::-webkit-slider-thumb {\n  background: #fafafa;\n  border-color: #09090b;\n  box-shadow: 0 0 0 1px rgba(244, 244, 245, 0.35), 0 1px 4px rgba(0, 0, 0, 0.65);\n}\n.dark .slider-input::-moz-range-thumb {\n  background: #fafafa;\n  border-color: #09090b;\n  box-shadow: 0 0 0 1px rgba(244, 244, 245, 0.35), 0 1px 4px rgba(0, 0, 0, 0.65);\n}\n.dark .slider-input:focus-visible::-webkit-slider-thumb,\n.dark .slider-input:focus-visible::-moz-range-thumb {\n  box-shadow: 0 0 0 3px rgba(244, 244, 245, 0.32);\n}\n/*# sourceMappingURL=subscription-plans.component.css.map */\n"], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SubscriptionPlansComponent, [{
    type: Component,
    args: [{ selector: "subscription-plans", standalone: true, imports: [
      CommonModule,
      FormsModule,
      TranslocoModule,
      RouterModule,
      MatIconModule,
      MatSnackBarModule,
      MatTooltipModule,
      PlanChangeDialogComponent,
      BillingRequiredDialogComponent,
      UnifiedPricingMatrixComponent,
      VerifikDocsLinkComponent
    ], encapsulation: ViewEncapsulation.None, template: `<!-- Billing Required Dialog -->
<billing-required-dialog
    [isOpen]="showBillingRequiredModal"
    (goToBilling)="goToBillingDetails()"
></billing-required-dialog>

<!-- Plan Change Dialog -->
<plan-change-dialog
    [isOpen]="showPlanChangeDialog"
    [currentPlan]="currentSubscription"
    [newPlan]="selectedPlanForChange"
    [allPlans]="plans"
    [requestsPerMonth]="selectedPlanRequests"
    [bringBackOffer]="bringBackOffer"
    [costDeltaVsBest]="selectedPlanCostDeltaVsBest"
    [recommendedPlanName]="selectedPlanRecommendedName"
    (confirm)="confirmPlanChange()"
    (cancel)="cancelPlanChange()"
    (comparePlans)="compareDiscountedPlansFromDialog()"
>
</plan-change-dialog>

<div
    class="subscription-page flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950"
>
    <!-- Full-Bleed Monochrome Enterprise Header -->
    <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-5 md:px-7 md:py-6">
            <!-- Breadcrumb -->
            <nav
                aria-label="Breadcrumb"
                class="flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400"
            >
                <a
                    routerLink="/home"
                    class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                >
                    Verifik
                </a>
                <mat-icon
                    class="icon-size-4 mx-1.5 text-zinc-400"
                    svgIcon="heroicons_solid:chevron-right"
                    aria-hidden="true"
                ></mat-icon>
                <a
                    routerLink="/add-credits"
                    class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                >
                    Billing
                </a>
                <mat-icon
                    class="icon-size-4 mx-1.5 text-zinc-400"
                    svgIcon="heroicons_solid:chevron-right"
                    aria-hidden="true"
                ></mat-icon>
                <span class="font-semibold text-zinc-900 dark:text-white" aria-current="page">
                    {{ 'subscriptionPlans.badge' | transloco }}
                </span>
            </nav>

            <!-- Title + Contextual Docs + Interval Toggle / Actions -->
            <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div class="min-w-0 max-w-2xl">
                    <div class="flex flex-wrap items-center gap-2.5">
                        <h1
                            class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl"
                        >
                            <ng-container *ngIf="!currentSubscription">{{
                                'subscriptionPlans.title' | transloco
                            }}</ng-container>
                            <ng-container *ngIf="currentSubscription">{{
                                'subscriptionPlans.titleWithPlan' | transloco
                            }}</ng-container>
                        </h1>
                        <verifik-docs-link topic="plansAndPricing" />
                        <span
                            *ngIf="sandboxModeEnabled"
                            class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/90 bg-indigo-50/90 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-200"
                        >
                            <span
                                class="h-1.5 w-1.5 rounded-full bg-emerald-500"
                                aria-hidden="true"
                            ></span>
                            Sandbox \xB7 $0.00
                        </span>
                    </div>
                    <p
                        class="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400 sm:text-sm"
                    >
                        <ng-container *ngIf="!currentSubscription">{{
                            'subscriptionPlans.subtitle' | transloco
                        }}</ng-container>
                        <ng-container *ngIf="currentSubscription">{{
                            'subscriptionPlans.subtitleWithPlan' | transloco
                        }}</ng-container>
                    </p>
                </div>

                <!-- Right Toolbar: Interval Segmented Toggle & Plan Actions -->
                <div class="flex flex-wrap items-center gap-2.5">
                    <!-- Monthly | Yearly Obsidian Segmented Toggle (Explore view) -->
                    <div
                        *ngIf="currentView === 'explore'"
                        role="group"
                        aria-label="Billing interval"
                        class="inline-flex items-center rounded-xl border border-zinc-200/90 bg-zinc-100/90 p-1 text-xs font-semibold dark:border-zinc-700 dark:bg-zinc-900"
                    >
                        <button
                            type="button"
                            [attr.aria-pressed]="selectedInterval === 'month'"
                            class="inline-flex min-h-[32px] items-center justify-center rounded-lg px-3.5 py-1.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1 dark:focus-visible:ring-zinc-100"
                            [ngClass]="
                                selectedInterval === 'month'
                                    ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'
                            "
                            (click)="changeInterval('month')"
                        >
                            {{ 'subscriptionPlans.monthly' | transloco }}
                        </button>
                        <button
                            type="button"
                            [attr.aria-pressed]="selectedInterval === 'year'"
                            class="inline-flex min-h-[32px] items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1 dark:focus-visible:ring-zinc-100"
                            [ngClass]="
                                selectedInterval === 'year'
                                    ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'
                            "
                            (click)="changeInterval('year')"
                        >
                            <span>{{ 'subscriptionPlans.yearly' | transloco }}</span>
                            <span
                                class="inline-flex rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide tabular-nums text-white"
                                >{{ 'subscriptionPlans.save20' | transloco }}</span
                            >
                        </button>
                    </div>

                    <ng-container *ngIf="currentSubscription">
                        <button
                            type="button"
                            class="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                            (click)="manageBilling()"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">settings</mat-icon>
                            <span>{{ 'subscriptionPlans.manageBilling' | transloco }}</span>
                        </button>
                        <button
                            type="button"
                            class="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
                            (click)="currentView === 'current' ? switchToExplore() : switchToCurrent()"
                        >
                            <mat-icon
                                class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900"
                                aria-hidden="true"
                                >{{
                                    currentView === 'current' ? 'compare_arrows' : 'arrow_back'
                                }}</mat-icon
                            >
                            <span>
                                {{
                                    (currentView === 'current'
                                        ? 'subscriptionPlans.changePlan'
                                        : 'subscriptionPlans.backToCurrentPlan'
                                    ) | transloco
                                }}
                            </span>
                        </button>
                    </ng-container>
                </div>
            </div>
        </div>
    </header>

    <main class="flex flex-auto flex-col px-5 py-7 md:px-7 md:py-8">
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-6">
            <!-- Bring-Back Promo Banner (Indigo/Blue Enterprise Gradient) -->
            <section
                *ngIf="showBringBackPromoBanner"
                class="rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-5 py-5 shadow-xs dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 md:px-6"
            >
                <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div class="flex min-w-0 flex-1 items-start gap-3.5">
                        <div
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-100/80 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300"
                        >
                            <mat-icon aria-hidden="true">local_offer</mat-icon>
                        </div>
                        <div class="min-w-0 space-y-1.5">
                            <p
                                class="inline-flex rounded-full border border-indigo-200/90 bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-200"
                            >
                                {{ 'subscriptionPlans.promo.bringBack.badge' | transloco }}
                            </p>
                            <h2 class="text-base font-semibold text-zinc-900 dark:text-white">
                                {{
                                    'subscriptionPlans.promo.bringBack.titleFirstMonth'
                                        | transloco: { multiplier: bringBackOffer?.multiplier || 2 }
                                }}
                            </h2>
                            <p
                                class="text-sm leading-relaxed tabular-nums text-zinc-700 dark:text-zinc-300"
                            >
                                {{
                                    'subscriptionPlans.promo.bringBack.bodyFirstMonth'
                                        | transloco
                                            : {
                                                  multiplier: bringBackOffer?.multiplier || 2,
                                                  example: bringBackPromoExampleCredits,
                                              }
                                }}
                            </p>
                            <p class="text-xs font-semibold tabular-nums text-indigo-800 dark:text-indigo-200">
                                {{
                                    'subscriptionPlans.promo.bringBack.deadline'
                                        | transloco
                                            : {
                                                  expiresAt:
                                                      (bringBackOffer?.expiresAt
                                                          | date: 'medium') || '',
                                              }
                                }}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- UX-8: Dismissible "What's New: One Global Subscription & Lower Biometric Pricing" Card -->
            <section
                *ngIf="showWhatsNewBillingCard"
                data-testid="whats-new-billing-card"
                class="relative overflow-hidden rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-5 py-4 shadow-xs dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 md:px-6"
            >
                <div class="flex items-start justify-between gap-4">
                    <div class="flex min-w-0 items-start gap-3.5">
                        <div
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-100/80 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300"
                        >
                            <mat-icon aria-hidden="true">auto_awesome</mat-icon>
                        </div>
                        <div class="min-w-0 space-y-1.5">
                            <span
                                class="inline-flex items-center rounded-full border border-indigo-200/90 bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-200"
                            >
                                What's New in Your Billing
                            </span>
                            <h2 class="text-base font-semibold text-zinc-900 dark:text-white">
                                What's New: One Global Subscription &amp; Lower Biometric Pricing
                            </h2>
                            <p class="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                                One plan now unlocks discounts across SmartCheck, SmartFleet, SmartEnroll, SmartAccess, HumanID, and SmartBusiness \u2014 with zero separate per-product subscriptions.
                            </p>
                            <div class="flex flex-wrap gap-2 pt-1 text-xs font-medium text-zinc-700 dark:text-zinc-200">
                                <span class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white/90 px-2.5 py-1 tabular-nums dark:border-indigo-800/60 dark:bg-zinc-900/80">
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-indigo-600 dark:text-indigo-400" aria-hidden="true">savings</mat-icon>
                                    Lower HumanID (from $0.070) &amp; Scan Agent OCR (from $0.025)
                                </span>
                                <span class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white/90 px-2.5 py-1 dark:border-indigo-800/60 dark:bg-zinc-900/80">
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-emerald-600 dark:text-emerald-400" aria-hidden="true">verified</mat-icon>
                                    Zero double-billing MAU waiver for HumanID Active Users
                                </span>
                                <span class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white/90 px-2.5 py-1 tabular-nums dark:border-indigo-800/60 dark:bg-zinc-900/80">
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-blue-600 dark:text-blue-400" aria-hidden="true">event_available</mat-icon>
                                    Top-up credits valid for 12 months
                                </span>
                                <span class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white/90 px-2.5 py-1 tabular-nums dark:border-indigo-800/60 dark:bg-zinc-900/80">
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-indigo-600 dark:text-indigo-400" aria-hidden="true">shield</mat-icon>
                                    60-day face-storage grace for legacy accounts
                                </span>
                            </div>
                        </div>
                    </div>
                    <button
                        type="button"
                        class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-indigo-100/70 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-zinc-400 dark:hover:bg-indigo-900/50 dark:hover:text-white"
                        aria-label="Dismiss billing update"
                        (click)="dismissWhatsNewBillingCard()"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[18px]" aria-hidden="true">close</mat-icon>
                    </button>
                </div>
            </section>

            <!-- ================================================== -->
            <!-- CURRENT PLAN VIEW                                   -->
            <!-- ================================================== -->
            <ng-container *ngIf="currentView === 'current' && currentSubscription">
                <!-- Current Plan Card -->
                <section
                    class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 md:p-6"
                >
                    <div class="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                        <div class="flex items-start gap-4">
                            <div
                                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200/85 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                            >
                                <mat-icon aria-hidden="true">verified</mat-icon>
                            </div>
                            <div>
                                <span
                                    class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300"
                                >
                                    <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true"></span>
                                    {{ 'subscriptionPlans.activePlan' | transloco }}
                                </span>
                                <h2
                                    class="mt-2 text-xl font-semibold tracking-tight text-zinc-900 dark:text-white"
                                >
                                    {{ currentSubscription.name }}
                                </h2>
                                <div class="mt-1 flex items-baseline gap-1">
                                    <span
                                        class="text-3xl font-bold tabular-nums tracking-tight text-zinc-900 dark:text-white"
                                        >\${{
                                            currentSubscription.amount ||
                                                currentSubscription.subscriptionPlan.amount
                                                | number: '1.0-0'
                                        }}</span
                                    >
                                    <span class="text-sm text-zinc-500 dark:text-zinc-400">
                                        /{{
                                            'subscriptionPlans.interval.' +
                                                currentSubscription.subscriptionPlan.interval
                                                | transloco
                                        }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div
                            class="grid grid-cols-1 gap-3 sm:grid-cols-3 md:max-w-md md:grid-cols-3"
                        >
                            <div
                                class="rounded-xl border border-zinc-200/85 bg-zinc-50/60 p-3 dark:border-zinc-800 dark:bg-zinc-950/50"
                            >
                                <span
                                    class="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400"
                                >
                                    {{ 'subscriptionPlans.started' | transloco }}
                                </span>
                                <p class="mt-1 text-sm font-medium tabular-nums text-zinc-900 dark:text-white">
                                    {{ currentSubscription.startDate | date: 'mediumDate' }}
                                </p>
                            </div>
                            <div
                                class="rounded-xl border border-zinc-200/85 bg-zinc-50/60 p-3 dark:border-zinc-800 dark:bg-zinc-950/50"
                            >
                                <span
                                    class="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400"
                                >
                                    {{ 'subscriptionPlans.renews' | transloco }}
                                </span>
                                <p class="mt-1 text-sm font-medium tabular-nums text-zinc-900 dark:text-white">
                                    {{ currentSubscription.endDate | date: 'mediumDate' }}
                                </p>
                            </div>
                            <div
                                class="rounded-xl border border-zinc-200/85 bg-zinc-50/60 p-3 dark:border-zinc-800 dark:bg-zinc-950/50"
                            >
                                <span
                                    class="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400"
                                >
                                    {{ 'subscriptionPlans.status' | transloco }}
                                </span>
                                <p
                                    class="mt-1 text-sm font-semibold"
                                    *ngIf="currentSubscription.autoRenew"
                                >
                                    <span class="text-emerald-600 dark:text-emerald-400">
                                        {{ 'subscriptionPlans.statusActive' | transloco }}
                                    </span>
                                </p>
                                <p
                                    class="mt-1 text-sm font-semibold"
                                    *ngIf="!currentSubscription.autoRenew"
                                >
                                    <span class="text-rose-600 dark:text-rose-400">
                                        {{ 'subscriptionPlans.statusCanceling' | transloco }}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Features Card -->
                <section
                    *ngIf="currentSubscription && currentPlanHasIncludedBenefits"
                    class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 md:p-6"
                >
                    <h3 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                        {{ 'subscriptionPlans.whatsIncluded' | transloco }}
                    </h3>
                    <div class="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                        <ng-container
                            *ngFor="let feature of currentSubscription.subscriptionPlan.changesLeft"
                        >
                            <div
                                *ngIf="feature.key !== 'OCR'"
                                class="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-200"
                            >
                                <mat-icon
                                    class="!h-4 !w-4 shrink-0 !text-base text-emerald-600 dark:text-emerald-400"
                                    aria-hidden="true"
                                    >check_circle</mat-icon
                                >
                                <span>{{ 'pricing.' + feature.key | transloco }}</span>
                                <span
                                    class="ml-auto text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400"
                                    *ngIf="feature.value && !isBoolean(feature.value)"
                                    >{{ feature.value }}</span
                                >
                            </div>
                        </ng-container>
                        <ng-container
                            *ngFor="
                                let feature of currentSubscription.subscriptionPlan.changesRight
                            "
                        >
                            <div
                                *ngIf="feature.key !== 'OCR'"
                                class="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-200"
                            >
                                <mat-icon
                                    class="!h-4 !w-4 shrink-0 !text-base text-emerald-600 dark:text-emerald-400"
                                    aria-hidden="true"
                                    >check_circle</mat-icon
                                >
                                <span>{{ 'pricing.' + feature.key | transloco }}</span>
                                <span
                                    class="ml-auto text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400"
                                    *ngIf="feature.value && !isBoolean(feature.value)"
                                    >{{ feature.value }}</span
                                >
                            </div>
                        </ng-container>
                    </div>
                </section>

                <!-- What's included fallback -->
                <section
                    *ngIf="showCurrentPlanIncludedFallback"
                    class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 md:p-6"
                >
                    <h3 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                        {{ 'subscriptionPlans.whatsIncluded' | transloco }}
                    </h3>
                    <p class="mt-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                        {{ 'subscriptionPlans.dialog.includedFallback' | transloco }}
                    </p>
                    <div class="mt-4 space-y-2">
                        <div
                            class="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-200"
                        >
                            <mat-icon
                                class="!h-4 !w-4 shrink-0 !text-base text-emerald-600 dark:text-emerald-400"
                                aria-hidden="true"
                                >check_circle</mat-icon
                            >
                            <span>{{
                                'subscriptionPlans.dialog.includedFallbackBullet1' | transloco
                            }}</span>
                        </div>
                        <div
                            class="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-200"
                        >
                            <mat-icon
                                class="!h-4 !w-4 shrink-0 !text-base text-emerald-600 dark:text-emerald-400"
                                aria-hidden="true"
                                >check_circle</mat-icon
                            >
                            <span>{{
                                'subscriptionPlans.dialog.includedFallbackBullet2' | transloco
                            }}</span>
                        </div>
                    </div>
                    <button
                        type="button"
                        *ngIf="hasOtherPlansWithApiDiscountForCurrent"
                        class="mt-5 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-white dark:focus-visible:ring-zinc-100"
                        (click)="compareDiscountedPlansFromCurrentCard()"
                    >
                        <span>{{
                            'subscriptionPlans.dialog.compareDiscountedPlansShort' | transloco
                        }}</span>
                        <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">arrow_forward</mat-icon>
                    </button>
                </section>

                <!-- Your API prices -->
                <section
                    *ngIf="
                        currentSubscription && (myListFeatures.length > 0 || loadingMyListFeatures)
                    "
                    class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 md:p-6"
                >
                    <h3
                        id="your-api-prices-heading"
                        class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white"
                    >
                        {{ 'subscriptionPlans.yourApiPrices' | transloco }}
                    </h3>

                    <div
                        *ngIf="loadingMyListFeatures"
                        class="mt-6 flex items-center justify-center py-10"
                    >
                        <div
                            class="h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-zinc-900 dark:border-zinc-800 dark:border-t-white"
                        ></div>
                    </div>
                    <p
                        class="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400"
                        *ngIf="!loadingMyListFeatures && filteredMyListFeatures.length === 0"
                    >
                        {{ 'subscriptionPlans.apiBreakdown.empty' | transloco }}
                    </p>

                    <div *ngIf="!loadingMyListFeatures && myListFeatures.length > 0" class="mt-5">
                        <div class="flex flex-col gap-3 md:flex-row md:items-center">
                            <input
                                type="text"
                                class="min-h-10 flex-1 rounded-xl border border-zinc-200/90 bg-white px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-400 dark:focus:border-zinc-300 dark:focus:ring-zinc-100/15"
                                [placeholder]="
                                    'subscriptionPlans.apiBreakdown.searchPlaceholder' | transloco
                                "
                                [value]="myListSearchQuery"
                                (input)="myListSearchQuery = $any($event.target).value"
                            />
                            <select
                                class="min-h-10 rounded-xl border border-zinc-200/90 bg-white px-3 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-zinc-400 dark:[color-scheme:dark]"
                                [(ngModel)]="myListCountryFilter"
                            >
                                <option value="">All countries</option>
                                <option *ngFor="let c of myListCountries" [value]="c">
                                    {{ getCountryDisplayName(c) }}
                                </option>
                            </select>
                            <select
                                class="min-h-10 rounded-xl border border-zinc-200/90 bg-white px-3 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-zinc-400 dark:[color-scheme:dark]"
                                [(ngModel)]="myListCategoryFilter"
                            >
                                <option value="">All categories</option>
                                <option *ngFor="let cat of myListCategories" [value]="cat">
                                    {{ getCategoryDisplayName(cat) }}
                                </option>
                            </select>
                        </div>

                        <div
                            tabindex="0"
                            role="region"
                            aria-labelledby="your-api-prices-heading"
                            class="mt-4 overflow-x-auto rounded-xl border border-zinc-200/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:focus-visible:ring-zinc-100"
                        >
                            <table
                                class="min-w-full divide-y divide-zinc-200/85 text-sm dark:divide-zinc-800"
                            >
                                <thead class="sticky top-0 z-10 bg-zinc-50/95 dark:bg-zinc-950/95">
                                    <tr>
                                        <th
                                            scope="col"
                                            class="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                                        >
                                            {{
                                                'subscriptionPlans.apiBreakdown.apiName' | transloco
                                            }}
                                        </th>
                                        <th
                                            scope="col"
                                            class="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                                        >
                                            {{
                                                currentSubscription?.subscriptionPlan?.name ||
                                                    ('subscriptionPlans.credits' | transloco)
                                            }}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody
                                    class="divide-y divide-zinc-200/80 bg-white dark:divide-zinc-800 dark:bg-zinc-900/50"
                                >
                                    <ng-container
                                        *ngFor="
                                            let group of groupedMyListFeatures;
                                            trackBy: trackByGroup
                                        "
                                    >
                                        <tr
                                            *ngIf="group.category"
                                            class="bg-zinc-50/80 dark:bg-zinc-950/70"
                                        >
                                            <td
                                                class="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                                                colspan="2"
                                            >
                                                {{ getCategoryDisplayName(group.category) }}
                                            </td>
                                        </tr>
                                        <tr
                                            *ngFor="
                                                let feature of group.features;
                                                trackBy: trackByFeature
                                            "
                                            class="cursor-pointer transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                                            (click)="openFeatureModal(feature)"
                                        >
                                            <td
                                                class="px-4 py-3 text-zinc-900 dark:text-zinc-100"
                                            >
                                                {{ getFeatureDisplayName(feature) }}
                                            </td>
                                            <td
                                                class="px-4 py-3 text-right font-medium tabular-nums text-zinc-900 dark:text-white"
                                            >
                                                {{
                                                    getEffectivePriceForApi(
                                                        feature,
                                                        currentSubscription.subscriptionPlan
                                                    ) | number: '1.2-4'
                                                }}
                                                <span
                                                    class="ml-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                                                    >{{
                                                        'subscriptionPlans.credits' | transloco
                                                    }}</span
                                                >
                                            </td>
                                        </tr>
                                    </ng-container>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </ng-container>

            <!-- ================================================== -->
            <!-- EXPLORE PLANS VIEW                                  -->
            <!-- ================================================== -->
            <ng-container *ngIf="currentView === 'explore'">
                <!-- Loading -->
                <div *ngIf="loadingPlans" class="flex items-center justify-center py-16">
                    <div
                        class="h-10 w-10 animate-spin rounded-full border-2 border-zinc-200 border-t-zinc-900 dark:border-zinc-800 dark:border-t-white"
                    ></div>
                </div>

                <!-- Estimator Card -->
                <section
                    *ngIf="!loadingPlans && plans.length > 0"
                    class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 md:p-6"
                >
                    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div
                            class="inline-flex w-fit rounded-xl border border-zinc-200/90 bg-zinc-100/90 p-1 text-xs font-semibold dark:border-zinc-700 dark:bg-zinc-950"
                            role="tablist"
                        >
                            <button
                                type="button"
                                role="tab"
                                class="rounded-lg px-3.5 py-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100"
                                [attr.aria-selected]="estimatorMode === 'requests'"
                                [ngClass]="
                                    estimatorMode === 'requests'
                                        ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'
                                "
                                (click)="setEstimatorMode('requests')"
                            >
                                {{ 'subscriptionPlans.estimator.modeRequests' | transloco }}
                            </button>
                            <button
                                type="button"
                                role="tab"
                                class="rounded-lg px-3.5 py-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100"
                                [attr.aria-selected]="estimatorMode === 'budget'"
                                [ngClass]="
                                    estimatorMode === 'budget'
                                        ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'
                                "
                                (click)="setEstimatorMode('budget')"
                            >
                                {{ 'subscriptionPlans.estimator.modeBudget' | transloco }}
                            </button>
                        </div>

                        <!-- Real usage baseline -->
                        <div
                            *ngIf="usageBaselinePerMonth != null"
                            class="inline-flex flex-wrap items-center gap-2 text-xs"
                        >
                            <span
                                class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/90 bg-indigo-50/90 px-2.5 py-1 font-medium tabular-nums text-indigo-800 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-100"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">insights</mat-icon>
                                {{
                                    'subscriptionPlans.estimator.usageBaseline'
                                        | transloco
                                            : {
                                                  months: usageBaselineMonths,
                                                  requests:
                                                      (usageBaselinePerMonth | number: '1.0-0'),
                                              }
                                }}
                            </span>
                            <button
                                type="button"
                                *ngIf="!isAtUsageBaseline"
                                class="rounded-lg px-2 py-1 font-semibold text-indigo-700 underline decoration-indigo-400/70 underline-offset-4 transition-colors hover:bg-indigo-50 hover:text-indigo-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-indigo-200 dark:decoration-indigo-400/80 dark:hover:bg-indigo-950/70 dark:hover:text-white dark:focus-visible:ring-indigo-300"
                                (click)="resetToUsageBaseline()"
                            >
                                {{ 'subscriptionPlans.estimator.resetToUsage' | transloco }}
                            </button>
                        </div>
                    </div>

                    <!-- Requests mode -->
                    <div *ngIf="estimatorMode === 'requests'" class="mt-5">
                        <label
                            class="block text-sm font-medium text-zinc-700 dark:text-zinc-100"
                            for="estimator-requests-input"
                        >
                            {{ 'subscriptionPlans.estimator.requestsLabel' | transloco }}
                        </label>
                        <div
                            class="mt-2 flex items-center gap-2.5 rounded-xl border border-zinc-200/90 bg-white px-4 py-2.5 transition hover:border-zinc-300 focus-within:border-zinc-900 focus-within:ring-2 focus-within:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:hover:border-zinc-600 dark:focus-within:border-zinc-300 dark:focus-within:ring-zinc-100/20"
                        >
                            <input
                                id="estimator-requests-input"
                                type="number"
                                class="estimator-number-input w-full min-w-0 bg-transparent text-2xl font-semibold tabular-nums tracking-tight text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-50 dark:placeholder:text-zinc-400"
                                min="0"
                                [max]="sliderMax"
                                step="1"
                                inputmode="numeric"
                                [value]="sliderValue"
                                (input)="onRequestsInput($any($event.target).value)"
                            />
                            <span class="shrink-0 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                                {{
                                    (selectedInterval === 'year'
                                        ? 'subscriptionPlans.requestSlider.requestsPerYear'
                                        : 'subscriptionPlans.requestSlider.requests'
                                    ) | transloco
                                }}
                            </span>
                            <div
                                class="ml-1 inline-flex shrink-0 items-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900"
                                role="group"
                                aria-label="Adjust request volume"
                            >
                                <button
                                    type="button"
                                    class="inline-flex h-8 w-8 items-center justify-center text-zinc-700 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100"
                                    aria-label="Decrease request volume"
                                    [disabled]="sliderValue <= 0"
                                    (click)="stepRequests(-1)"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">remove</mat-icon>
                                </button>
                                <span
                                    class="h-4 w-px bg-zinc-200 dark:bg-zinc-700"
                                    aria-hidden="true"
                                ></span>
                                <button
                                    type="button"
                                    class="inline-flex h-8 w-8 items-center justify-center text-zinc-700 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100"
                                    aria-label="Increase request volume"
                                    [disabled]="sliderValue >= sliderMax"
                                    (click)="stepRequests(1)"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">add</mat-icon>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Budget mode -->
                    <div *ngIf="estimatorMode === 'budget'" class="mt-5">
                        <label
                            class="block text-sm font-medium text-zinc-700 dark:text-zinc-100"
                            for="estimator-budget-input"
                        >
                            {{ 'subscriptionPlans.estimator.budgetLabel' | transloco }}
                        </label>
                        <div
                            class="mt-2 flex items-center gap-2.5 rounded-xl border border-zinc-200/90 bg-white px-4 py-2.5 transition hover:border-zinc-300 focus-within:border-zinc-900 focus-within:ring-2 focus-within:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:hover:border-zinc-600 dark:focus-within:border-zinc-300 dark:focus-within:ring-zinc-100/20"
                        >
                            <span class="text-2xl font-semibold text-zinc-500 dark:text-zinc-300">$</span>
                            <input
                                id="estimator-budget-input"
                                type="number"
                                class="estimator-number-input w-full min-w-0 bg-transparent text-2xl font-semibold tabular-nums tracking-tight text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-50 dark:placeholder:text-zinc-400"
                                min="0"
                                step="1"
                                inputmode="numeric"
                                [placeholder]="
                                    'subscriptionPlans.estimator.budgetPlaceholder' | transloco
                                "
                                [value]="targetMonthlyBudget"
                                (input)="onBudgetInput($any($event.target).value)"
                            />
                            <span class="shrink-0 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                                /{{ 'subscriptionPlans.interval.month' | transloco }}
                            </span>
                            <div
                                class="ml-1 inline-flex shrink-0 items-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900"
                                role="group"
                                aria-label="Adjust target monthly budget"
                            >
                                <button
                                    type="button"
                                    class="inline-flex h-8 w-8 items-center justify-center text-zinc-700 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100"
                                    aria-label="Decrease monthly budget"
                                    [disabled]="(targetMonthlyBudget ?? 0) <= 0"
                                    (click)="stepBudget(-1)"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">remove</mat-icon>
                                </button>
                                <span
                                    class="h-4 w-px bg-zinc-200 dark:bg-zinc-700"
                                    aria-hidden="true"
                                ></span>
                                <button
                                    type="button"
                                    class="inline-flex h-8 w-8 items-center justify-center text-zinc-700 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100"
                                    aria-label="Increase monthly budget"
                                    (click)="stepBudget(1)"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">add</mat-icon>
                                </button>
                            </div>
                        </div>
                        <div
                            *ngIf="visiblePlans.length > 1"
                            class="mt-3 flex flex-wrap items-center gap-2"
                        >
                            <label
                                class="text-xs font-medium text-zinc-600 dark:text-zinc-300"
                                for="estimator-reference-plan"
                            >
                                {{ 'subscriptionPlans.estimator.referenceLabel' | transloco }}
                            </label>
                            <select
                                id="estimator-reference-plan"
                                class="min-h-9 rounded-lg border border-zinc-200/90 bg-white px-2.5 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-zinc-300 dark:[color-scheme:dark]"
                                [ngModel]="budgetReferencePlanId"
                                (ngModelChange)="onReferencePlanChange($event)"
                            >
                                <option *ngFor="let plan of visiblePlans" [value]="plan._id">
                                    {{ plan.name }}
                                </option>
                            </select>
                        </div>
                    </div>

                    <!-- Slider -->
                    <div class="mt-5">
                        <input
                            type="range"
                            class="slider-input w-full"
                            aria-label="Estimated request volume"
                            min="0"
                            [max]="sliderMax"
                            [step]="sliderStep"
                            [value]="sliderValue"
                            [style.--slider-fill-pct.%]="
                                sliderMax > 0 ? (sliderValue / sliderMax) * 100 : 0
                            "
                            (input)="onSliderChange($event)"
                        />
                        <!-- Plan zones: where each plan is the recommendation -->
                        <div
                            *ngIf="planZones.length"
                            class="mt-3 flex h-8 w-full gap-1 overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-100 p-0.5 dark:border-zinc-700 dark:bg-zinc-950"
                            role="group"
                            [attr.aria-label]="'subscriptionPlans.zones.label' | transloco"
                        >
                            <button
                                *ngFor="let zone of planZones; trackBy: trackByZone"
                                type="button"
                                class="flex h-full min-w-0 flex-1 items-center justify-center rounded-lg px-1.5 text-[10px] font-semibold uppercase tracking-wider transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 sm:text-[11px] dark:focus-visible:ring-zinc-100"
                                [ngClass]="
                                    isActiveZone(zone)
                                        ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                                        : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white'
                                "
                                [matTooltip]="
                                    'subscriptionPlans.zones.tooltip'
                                        | transloco
                                            : {
                                                  plan: zone.name,
                                                  from: formatNumber(getZoneFromDisplay(zone)),
                                                  to: formatNumber(toDisplayVolume(zone.to)),
                                              }
                                "
                                [attr.aria-pressed]="isActiveZone(zone)"
                                (click)="selectZone(zone)"
                            >
                                <span class="truncate">{{ zone.name }}</span>
                            </button>
                        </div>
                        <div
                            class="mt-1.5 flex justify-between text-xs font-medium tabular-nums text-zinc-600 dark:text-zinc-300"
                        >
                            <span>0</span>
                            <span>{{ formatNumber(sliderMax) }}</span>
                        </div>
                    </div>

                    <!-- Recommendation strip (Clean Indigo/Blue Enterprise Callout) -->
                    <div
                        *ngIf="!showApiBreakdown && requestsPerMonth > 0 && recommendedPlan as best"
                        class="mt-5 mb-1 overflow-hidden rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white text-sm shadow-xs dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
                        aria-live="polite"
                    >
                        <div class="flex items-start gap-3.5 p-4">
                            <div
                                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900"
                            >
                                <mat-icon
                                    class="!h-5 !w-5 !text-xl !text-white dark:!text-zinc-900"
                                    aria-hidden="true"
                                    >auto_awesome</mat-icon
                                >
                            </div>
                            <div class="flex min-w-0 flex-col gap-1.5">
                                <span
                                    class="inline-flex w-fit items-center rounded-full border border-indigo-200/90 bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-200"
                                >
                                    {{ 'subscriptionPlans.verdict.label' | transloco }}
                                </span>
                                <p class="leading-relaxed tabular-nums text-zinc-700 dark:text-zinc-300">
                                    <span class="font-semibold text-zinc-900 dark:text-white">{{
                                        best.name
                                    }}</span>
                                    {{
                                        'subscriptionPlans.verdict.fits'
                                            | transloco
                                                : {
                                                      requests: (sliderValue | number: '1.0-0'),
                                                      unit:
                                                          ((selectedInterval === 'year'
                                                              ? 'subscriptionPlans.requestSlider.requestsPerYear'
                                                              : 'subscriptionPlans.requestSlider.requests'
                                                          ) | transloco),
                                                  }
                                    }}
                                    <span class="font-semibold text-zinc-900 dark:text-white"
                                        >\${{ getDisplayEstimatedTotal(best) | number: '1.0-0' }}/{{
                                            'subscriptionPlans.interval.' + selectedInterval
                                                | transloco
                                        }}</span
                                    >
                                    <span class="text-zinc-500 dark:text-zinc-400"
                                        >(\${{ getEffectiveCostPerRequest(best) | number: '1.2-4' }}
                                        {{
                                            'subscriptionPlans.requestSlider.perRequest'
                                                | transloco
                                        }})</span
                                    >.
                                    <ng-container *ngIf="recommendedSavings as savings">
                                        {{
                                            'subscriptionPlans.verdict.savesVs'
                                                | transloco
                                                    : {
                                                          amount: (savings | number: '1.0-0'),
                                                          interval:
                                                              ('subscriptionPlans.interval.' +
                                                                  selectedInterval | transloco),
                                                          plan: runnerUpPlan?.name,
                                                      }
                                        }}
                                    </ng-container>
                                </p>
                                <p
                                    *ngIf="nextZone as next"
                                    class="text-xs leading-5 tabular-nums text-zinc-500 dark:text-zinc-400"
                                >
                                    {{
                                        'subscriptionPlans.verdict.headroom'
                                            | transloco
                                                : {
                                                      requests:
                                                          (toDisplayVolume(next.from - 1)
                                                          | number: '1.0-0'),
                                                      unit:
                                                          ((selectedInterval === 'year'
                                                              ? 'subscriptionPlans.requestSlider.requestsPerYear'
                                                              : 'subscriptionPlans.requestSlider.requests'
                                                          ) | transloco),
                                                      plan: next.name,
                                                  }
                                    }}
                                </p>
                                <p
                                    *ngIf="estimatorMode === 'budget' && budgetReferencePlan"
                                    class="text-xs leading-5 tabular-nums text-zinc-500 dark:text-zinc-400"
                                >
                                    {{
                                        'subscriptionPlans.estimator.closestFor'
                                            | transloco: { plan: budgetReferencePlan.name }
                                    }}:
                                    <span class="font-semibold text-zinc-900 dark:text-zinc-100"
                                        >\${{ getBudgetAchievedTotal() | number: '1.0-0' }}/{{
                                            'subscriptionPlans.interval.month' | transloco
                                        }}</span
                                    >
                                    <span
                                        class="ml-1 font-semibold"
                                        *ngIf="getBudgetDelta() as delta"
                                        [ngClass]="
                                            delta > 0
                                                ? 'text-rose-600 dark:text-rose-400'
                                                : 'text-emerald-600 dark:text-emerald-400'
                                        "
                                    >
                                        ({{ delta > 0 ? '+' : '' }}\${{ delta | number: '1.0-2' }})
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    <!-- API breakdown link -->
                    <div *ngIf="!showApiBreakdown" class="mt-4 flex justify-end">
                        <button
                            type="button"
                            class="inline-flex items-center gap-1.5 rounded-lg px-1 py-0.5 text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-white dark:focus-visible:ring-zinc-100"
                            (click)="showApiBreakdownView()"
                        >
                            <span>{{ 'subscriptionPlans.apiBreakdown.button' | transloco }}</span>
                            <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">arrow_forward</mat-icon>
                        </button>
                    </div>
                </section>

                <!-- API Price Breakdown Table -->
                <section
                    *ngIf="showApiBreakdown && !loadingPlans"
                    class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 md:p-6"
                >
                    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <h3
                            id="api-breakdown-heading"
                            class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white"
                        >
                            {{ 'subscriptionPlans.apiBreakdown.title' | transloco }}
                        </h3>
                        <button
                            type="button"
                            class="inline-flex items-center gap-1.5 self-start rounded-xl border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition hover:bg-zinc-50 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                            (click)="hideApiBreakdownView()"
                        >
                            <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">arrow_back</mat-icon>
                            <span>{{
                                'subscriptionPlans.apiBreakdown.backToPlans' | transloco
                            }}</span>
                        </button>
                    </div>

                    <div
                        *ngIf="loadingFeatures"
                        class="mt-6 flex items-center justify-center py-10"
                    >
                        <div
                            class="h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-zinc-900 dark:border-zinc-800 dark:border-t-white"
                        ></div>
                    </div>

                    <p
                        class="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400"
                        *ngIf="!loadingFeatures && appFeatures.length === 0"
                    >
                        {{ 'subscriptionPlans.apiBreakdown.empty' | transloco }}
                    </p>

                    <div *ngIf="!loadingFeatures && appFeatures.length > 0" class="mt-5">
                        <div class="flex flex-col gap-3 md:flex-row md:items-center">
                            <input
                                type="text"
                                class="min-h-10 flex-1 rounded-xl border border-zinc-200/90 bg-white px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-400 dark:focus:border-zinc-300"
                                [placeholder]="
                                    'subscriptionPlans.apiBreakdown.searchPlaceholder' | transloco
                                "
                                [value]="apiBreakdownSearchQuery"
                                (input)="apiBreakdownSearchQuery = $any($event.target).value"
                            />
                            <select
                                class="min-h-10 rounded-xl border border-zinc-200/90 bg-white px-3 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-zinc-400 dark:[color-scheme:dark]"
                                [(ngModel)]="apiBreakdownCountryFilter"
                            >
                                <option value="">All countries</option>
                                <option *ngFor="let c of apiBreakdownCountries" [value]="c">
                                    {{ getCountryDisplayName(c) }}
                                </option>
                            </select>
                            <select
                                class="min-h-10 rounded-xl border border-zinc-200/90 bg-white px-3 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-zinc-400 dark:[color-scheme:dark]"
                                [(ngModel)]="apiBreakdownCategoryFilter"
                            >
                                <option value="">All categories</option>
                                <option *ngFor="let cat of apiBreakdownCategories" [value]="cat">
                                    {{ getCategoryDisplayName(cat) }}
                                </option>
                            </select>
                        </div>

                        <div
                            tabindex="0"
                            role="region"
                            aria-labelledby="api-breakdown-heading"
                            class="mt-4 overflow-x-auto rounded-xl border border-zinc-200/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:focus-visible:ring-zinc-100"
                        >
                            <table
                                class="min-w-full divide-y divide-zinc-200/85 text-sm dark:divide-zinc-800"
                            >
                                <thead class="sticky top-0 z-10 bg-zinc-50/95 dark:bg-zinc-950/95">
                                    <tr>
                                        <th
                                            scope="col"
                                            class="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                                        >
                                            {{
                                                'subscriptionPlans.apiBreakdown.apiName' | transloco
                                            }}
                                        </th>
                                        <th
                                            scope="col"
                                            class="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                                            *ngFor="
                                                let plan of apiBreakdownPlans;
                                                trackBy: trackByPlan
                                            "
                                        >
                                            {{ plan.name }}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody
                                    class="divide-y divide-zinc-200/80 bg-white dark:divide-zinc-800 dark:bg-zinc-900/50"
                                >
                                    <ng-container
                                        *ngFor="
                                            let group of groupedFilteredFeatures;
                                            trackBy: trackByGroup
                                        "
                                    >
                                        <tr
                                            *ngIf="group.category"
                                            class="bg-zinc-50/80 dark:bg-zinc-950/70"
                                        >
                                            <td
                                                class="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                                                [attr.colspan]="apiBreakdownPlans.length + 1"
                                            >
                                                {{ getCategoryDisplayName(group.category) }}
                                            </td>
                                        </tr>
                                        <tr
                                            *ngFor="
                                                let feature of group.features;
                                                trackBy: trackByFeature
                                            "
                                            class="cursor-pointer transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                                            (click)="openFeatureModal(feature)"
                                        >
                                            <td
                                                class="px-4 py-3 text-zinc-900 dark:text-zinc-100"
                                            >
                                                {{ getFeatureDisplayName(feature) }}
                                            </td>
                                            <td
                                                class="px-4 py-3 text-right font-medium tabular-nums text-zinc-900 dark:text-white"
                                                *ngFor="
                                                    let plan of apiBreakdownPlans;
                                                    trackBy: trackByPlan
                                                "
                                            >
                                                \${{
                                                    getCompareTablePriceForApi(
                                                        feature,
                                                        plan
                                                    ).toFixed(4)
                                                }}/req
                                            </td>
                                        </tr>
                                    </ng-container>
                                </tbody>
                            </table>
                        </div>

                        <div
                            *ngIf="requestsPerMonth > 0"
                            class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs tabular-nums text-zinc-500 dark:text-zinc-400"
                        >
                            <span class="font-medium text-zinc-700 dark:text-zinc-200">
                                {{ formatNumber(sliderValue) }}
                                {{
                                    (selectedInterval === 'year'
                                        ? 'subscriptionPlans.requestSlider.requestsPerYear'
                                        : 'subscriptionPlans.requestSlider.requests'
                                    ) | transloco
                                }}:
                            </span>
                            <span
                                *ngFor="let plan of apiBreakdownPlans; trackBy: trackByPlan"
                                class="font-semibold text-zinc-900 dark:text-zinc-100"
                            >
                                {{ plan.name }} = \${{
                                    getDisplayEstimatedTotal(plan) | number: '1.0-0'
                                }}
                            </span>
                        </div>
                    </div>
                </section>

                <!-- Plans Grid -->
                <div
                    #plansExploreAnchor
                    *ngIf="!loadingPlans && !showApiBreakdown"
                    class="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3"
                    [ngClass]="visiblePlans.length >= 5 ? 'xl:grid-cols-5' : 'xl:grid-cols-4'"
                >
                    <ng-container *ngFor="let plan of visiblePlans; trackBy: trackByPlan">
                        <div
                            class="plan-card relative flex flex-col rounded-2xl bg-white p-6 transition hover:shadow-md dark:bg-zinc-900/90"
                            [ngClass]="{
                                'border-2 border-zinc-900 shadow-sm dark:border-zinc-100':
                                    isRecommendedPlan(plan),
                                'border border-zinc-200/85 shadow-xs dark:border-zinc-800':
                                    !isRecommendedPlan(plan),
                                'is-current':
                                    plan.code === currentSubscription?.subscriptionPlan?.code,
                            }"
                        >
                            <!-- Recommended / Current Plan Obsidian Pill -->
                            <span
                                *ngIf="isRecommendedPlan(plan)"
                                class="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-zinc-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900"
                            >
                                {{ 'subscriptionPlans.card.recommended' | transloco }}
                            </span>
                            <span
                                *ngIf="
                                    !isRecommendedPlan(plan) &&
                                    plan.code === currentSubscription?.subscriptionPlan?.code
                                "
                                class="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-zinc-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900"
                            >
                                {{ 'subscriptionPlans.currentPlan' | transloco }}
                            </span>

                            <!-- Bring-back promo badge (Indigo/Blue) -->
                            <span
                                *ngIf="isBringBackPromoPlan(plan)"
                                class="absolute -top-3 right-3 rounded-full border border-indigo-200/90 bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide tabular-nums text-indigo-800 shadow-xs dark:border-indigo-700/80 dark:bg-indigo-950 dark:text-indigo-200"
                            >
                                {{
                                    'subscriptionPlans.promo.bringBack.planBadge'
                                        | transloco: { multiplier: bringBackOffer?.multiplier || 3 }
                                }}
                            </span>

                            <!-- Header -->
                            <div class="mb-4">
                                <div class="flex items-center justify-between gap-2">
                                    <h3
                                        class="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white"
                                    >
                                        {{ plan.name }}
                                    </h3>
                                    <span
                                        *ngIf="getRateDiscountPercent(plan) as percent"
                                        class="shrink-0 cursor-help rounded-full border border-emerald-200/80 bg-emerald-50 px-2 py-0.5 text-xs font-semibold tabular-nums text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                                        tabindex="0"
                                        [matTooltip]="
                                            'subscriptionPlans.card.rateDiscountHint'
                                                | transloco
                                                    : {
                                                          percent: percent,
                                                          base:
                                                              (BASE_REQUEST_PRICE
                                                              | number: '1.2-2'),
                                                      }
                                        "
                                        >\u2212{{ percent }}%</span
                                    >
                                </div>
                                <p
                                    *ngIf="isBringBackPromoPlan(plan)"
                                    class="mt-1 text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300"
                                >
                                    \${{ plan.amount | number: '1.0-0' }} \u2192 \${{
                                        bringBackFirstMonthCredits(plan) | number: '1.0-0'
                                    }}
                                    {{ 'subscriptionPlans.credits' | transloco | lowercase }}
                                </p>
                            </div>

                            <!-- Pricing block (UX-1: True monthly price + included credits & unit rate hero) -->
                            <div
                                class="plan-card-content mb-2"
                                *ngIf="getTierHighlights(plan) as tier"
                            >
                                <div class="flex items-baseline gap-1">
                                    <span
                                        class="text-lg font-semibold text-zinc-600 dark:text-zinc-300"
                                        >$</span
                                    >
                                    <span
                                        class="text-4xl font-bold tabular-nums tracking-tight text-zinc-900 dark:text-white"
                                        >{{ plan.amount | number: '1.0-0' }}</span
                                    >
                                    <span class="text-sm text-zinc-500 dark:text-zinc-400"
                                        >/{{
                                            'subscriptionPlans.interval.' + plan.interval
                                                | transloco
                                        }}</span
                                    >
                                </div>
                                <p
                                    *ngIf="plan.interval === 'year'"
                                    class="mt-1.5 text-xs tabular-nums text-zinc-500 dark:text-zinc-400"
                                >
                                    \${{ getAmountByMonth(plan) }}/{{
                                        'subscriptionPlans.interval.month' | transloco
                                    }}
                                    {{ 'subscriptionPlans.billedAnnually' | transloco }}
                                </p>
                                <p
                                    class="mt-2.5 inline-flex items-center gap-1 rounded-full border border-emerald-200/90 bg-emerald-50/90 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">bolt</mat-icon>
                                    <ng-container *ngIf="getBaseMonthlyAmount(plan) > 0; else paygCreditsPill">
                                        100% converts to Unified Credits (\${{
                                            getBaseMonthlyAmount(plan) | number: '1.0-0'
                                        }}/mo)
                                    </ng-container>
                                    <ng-template #paygCreditsPill>
                                        Pay-as-you-go Unified Credits
                                    </ng-template>
                                </p>

                                <!-- True Unit Rate & Included Perks Panel -->
                                <div
                                    class="mt-4 overflow-hidden rounded-xl p-4"
                                    [ngClass]="
                                        isRecommendedPlan(plan)
                                            ? 'border border-indigo-200/90 bg-gradient-to-br from-indigo-50/85 via-blue-50/50 to-white dark:border-indigo-900/60 dark:from-indigo-950/45 dark:via-slate-900/70 dark:to-zinc-900'
                                            : 'border border-zinc-200/80 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-950/60'
                                    "
                                >
                                    <div>
                                        <span
                                            class="inline-flex items-center gap-1 text-xs font-medium"
                                            [ngClass]="
                                                isRecommendedPlan(plan)
                                                    ? 'text-indigo-700 dark:text-indigo-300'
                                                    : 'text-zinc-500 dark:text-zinc-400'
                                            "
                                        >
                                            {{ 'subscriptionPlans.card.ratePerRequest' | transloco }}
                                            <mat-icon
                                                class="!h-3.5 !w-3.5 cursor-help !text-[14px] opacity-75"
                                                tabindex="0"
                                                [matTooltip]="
                                                    'subscriptionPlans.card.pricePerRequestHint'
                                                        | transloco
                                                "
                                                >info</mat-icon
                                            >
                                        </span>
                                        <div class="mt-1.5 flex items-baseline gap-1">
                                            <span
                                                class="text-3xl font-bold tabular-nums tracking-tight text-zinc-900 dark:text-white"
                                                >\${{
                                                    getEffectiveCostPerRequest(plan)
                                                        | number: '1.2-3'
                                                }}</span
                                            >
                                            <span
                                                class="text-sm text-zinc-500 dark:text-zinc-400"
                                                >{{
                                                    'subscriptionPlans.requestSlider.perRequest'
                                                        | transloco
                                                }}</span
                                            >
                                        </div>
                                        <p
                                            class="mt-1 text-xs font-semibold tabular-nums text-emerald-700 dark:text-emerald-400"
                                        >
                                            {{ tier.smartCheckDiscountLabel }}
                                        </p>

                                        <ul
                                            class="mt-3 space-y-2 border-t pt-3 text-xs text-zinc-700 dark:text-zinc-300"
                                            [ngClass]="
                                                isRecommendedPlan(plan)
                                                    ? 'border-indigo-200/70 dark:border-indigo-900/50'
                                                    : 'border-zinc-200/80 dark:border-zinc-800'
                                            "
                                        >
                                            <li
                                                *ngIf="getIncludedRequestsDisplay(plan) as included"
                                                class="flex items-start gap-2"
                                            >
                                                <span
                                                    class="flex h-4 w-4 shrink-0 items-center justify-center text-emerald-600 dark:text-emerald-400"
                                                >
                                                    <mat-icon
                                                        class="!h-4 !w-4 !text-[15px] !leading-none"
                                                        aria-hidden="true"
                                                        >check_circle</mat-icon
                                                    >
                                                </span>
                                                <span class="leading-4 tabular-nums">{{
                                                    'subscriptionPlans.card.includedRequests'
                                                        | transloco
                                                            : {
                                                                  requests:
                                                                      (included | number: '1.0-0'),
                                                              }
                                                }}</span>
                                            </li>
                                            <li class="flex items-start gap-2">
                                                <span
                                                    class="flex h-4 w-4 shrink-0 items-center justify-center text-blue-600 dark:text-blue-400"
                                                >
                                                    <mat-icon
                                                        class="!h-4 !w-4 !text-[15px] !leading-none"
                                                        aria-hidden="true"
                                                        >face</mat-icon
                                                    >
                                                </span>
                                                <span class="leading-4 tabular-nums">
                                                    <strong class="font-semibold text-zinc-900 dark:text-white">{{ tier.humanIdPrice }}</strong> HumanID
                                                    \xB7 <strong class="font-semibold text-zinc-900 dark:text-white">{{ tier.scanAgentPrice }}</strong>
                                                    Scan Agent OCR
                                                </span>
                                            </li>
                                            <li class="flex items-start gap-2">
                                                <span
                                                    class="flex h-4 w-4 shrink-0 items-center justify-center text-indigo-600 dark:text-indigo-400"
                                                >
                                                    <mat-icon
                                                        class="!h-4 !w-4 !text-[15px] !leading-none"
                                                        aria-hidden="true"
                                                        >groups</mat-icon
                                                    >
                                                </span>
                                                <span class="leading-4 tabular-nums">
                                                    <strong class="font-semibold text-zinc-900 dark:text-white">{{ tier.freeMauLabel }}</strong>
                                                    SmartAccess / mo
                                                </span>
                                            </li>
                                        </ul>

                                        <!-- Subtle helper note ONLY when slider exceeds included credits -->
                                        <p
                                            *ngIf="getBlendedCostWhenOverIncluded(plan) as blended"
                                            class="mt-3 border-t border-dashed border-zinc-200/90 pt-2.5 text-[11px] leading-4 tabular-nums text-zinc-500 dark:border-zinc-700 dark:text-zinc-400"
                                        >
                                            At {{ requestsPerMonth | number: '1.0-0' }} req/mo:
                                            est.
                                            <strong class="font-semibold text-zinc-900 dark:text-zinc-100"
                                                >\${{
                                                    getDisplayEstimatedTotal(plan) | number: '1.0-0'
                                                }}/{{
                                                    (selectedInterval === 'year'
                                                        ? 'subscriptionPlans.interval.year'
                                                        : 'subscriptionPlans.interval.month'
                                                    ) | transloco
                                                }}</strong
                                            >
                                            (~\${{ blended | number: '1.2-3' }}/req blended)
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <!-- CTA -->
                            <button
                                type="button"
                                class="mt-auto inline-flex min-h-11 w-full items-center justify-center rounded-xl px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                                [ngClass]="{
                                    'mt-5': true,
                                    'cursor-default border border-emerald-200/90 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300':
                                        plan.code === currentSubscription?.subscriptionPlan?.code,
                                    'bg-zinc-900 text-white shadow-xs hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white':
                                        plan.code !== currentSubscription?.subscriptionPlan?.code &&
                                        (isPlanCompetitive(plan) || isRecommendedPlan(plan)),
                                    'border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800':
                                        plan.code !== currentSubscription?.subscriptionPlan?.code &&
                                        !(isPlanCompetitive(plan) || isRecommendedPlan(plan)),
                                }"
                                [disabled]="
                                    plan.code === currentSubscription?.subscriptionPlan?.code
                                "
                                (click)="upgradePlan(plan)"
                            >
                                <ng-container
                                    *ngIf="
                                        plan.code === currentSubscription?.subscriptionPlan?.code
                                    "
                                >
                                    {{ 'subscriptionPlans.currentPlan' | transloco }}
                                </ng-container>
                                <ng-container
                                    *ngIf="
                                        plan.code !== currentSubscription?.subscriptionPlan?.code
                                    "
                                >
                                    <ng-container *ngIf="!currentSubscription">{{
                                        'subscriptionPlans.selectPlan' | transloco
                                    }}</ng-container>
                                    <ng-container *ngIf="currentSubscription">
                                        {{
                                            plan.isDowngrade
                                                ? ('subscriptionPlans.downgrade' | transloco)
                                                : ('subscriptionPlans.upgrade' | transloco)
                                        }}
                                    </ng-container>
                                </ng-container>
                            </button>
                        </div>
                    </ng-container>
                </div>

                <!-- Back nav -->
                <div *ngIf="currentSubscription" class="flex justify-center pt-2">
                    <button
                        type="button"
                        class="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100"
                        (click)="switchToCurrent()"
                    >
                        <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">arrow_back</mat-icon>
                        <span>{{ 'subscriptionPlans.backToCurrentPlan' | transloco }}</span>
                    </button>
                </div>
            </ng-container>

            <!-- UX-6: How Your Unified Credits Work Explainer Card -->
            <section
                data-testid="unified-credits-explainer"
                class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 md:p-6"
            >
                <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <span
                            class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/90 bg-indigo-50/90 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-800 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-200"
                        >
                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">account_balance_wallet</mat-icon>
                            Unified Wallet
                        </span>
                        <h2 class="mt-1.5 text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
                            How Your Unified Credits Work
                        </h2>
                    </div>
                    <div class="flex flex-wrap items-center gap-2.5">
                        <span
                            *ngIf="userCredits !== null"
                            class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                        >
                            Available Balance:
                            <span class="tabular-nums text-indigo-700 dark:text-indigo-300"
                                >\${{ userCredits | number: '1.2-2' }}</span
                            >
                        </span>
                        <a
                            routerLink="/add-credits"
                            class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                        >
                            <mat-icon
                                class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900"
                                aria-hidden="true"
                                >autorenew</mat-icon
                            >
                            <span>{{
                                autoRechargeEnabled
                                    ? 'Manage Auto-Recharge & Top-Ups'
                                    : 'Top Up or Enable Auto-Recharge'
                            }}</span>
                        </a>
                    </div>
                </div>

                <div class="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                    <div
                        class="rounded-xl border border-zinc-200/80 bg-zinc-50/75 p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                    >
                        <div class="flex items-center gap-2 text-zinc-900 dark:text-white">
                            <mat-icon class="!h-5 !w-5 !text-[20px] text-indigo-600 dark:text-indigo-400" aria-hidden="true"
                                >calendar_month</mat-icon
                            >
                            <h3 class="text-sm font-semibold">Monthly Plan Credits</h3>
                        </div>
                        <p class="mt-1.5 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
                            100% of your plan fee converts to credits. Monthly credits
                            <strong class="font-semibold text-zinc-800 dark:text-zinc-200">burn first</strong>
                            and refresh automatically every billing cycle.
                        </p>
                    </div>

                    <div
                        class="rounded-xl border border-zinc-200/80 bg-zinc-50/75 p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                    >
                        <div class="flex items-center gap-2 text-zinc-900 dark:text-white">
                            <mat-icon class="!h-5 !w-5 !text-[20px] text-blue-600 dark:text-blue-400" aria-hidden="true"
                                >event_available</mat-icon
                            >
                            <h3 class="text-sm font-semibold">Top-Up Credits (12 Months)</h3>
                        </div>
                        <p class="mt-1.5 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
                            Extra top-ups stay valid for
                            <strong class="font-semibold text-zinc-800 dark:text-zinc-200">12 months</strong>
                            and work across SmartCheck, SmartEnroll, SmartAccess, HumanID, and SmartBusiness.
                        </p>
                    </div>

                    <div
                        class="rounded-xl border border-zinc-200/80 bg-zinc-50/75 p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                    >
                        <div class="flex items-center justify-between gap-2 text-zinc-900 dark:text-white">
                            <div class="flex items-center gap-2">
                                <mat-icon class="!h-5 !w-5 !text-[20px] text-emerald-600 dark:text-emerald-400" aria-hidden="true"
                                    >autorenew</mat-icon
                                >
                                <h3 class="text-sm font-semibold">Auto-Recharge</h3>
                            </div>
                            <span
                                class="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase"
                                [ngClass]="
                                    autoRechargeEnabled
                                        ? 'border border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300'
                                        : 'border border-zinc-200/90 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                "
                            >
                                {{ autoRechargeEnabled ? 'ON' : 'OFF' }}
                            </span>
                        </div>
                        <p class="mt-1.5 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
                            Keeps live KYC &amp; API flows running without interruption when balance dips.
                            <a
                                routerLink="/add-credits"
                                class="font-semibold text-indigo-700 underline-offset-4 hover:underline dark:text-indigo-300"
                                >Configure in Wallet \u2192</a
                            >
                        </p>
                    </div>

                    <div
                        class="rounded-xl border border-zinc-200/80 bg-zinc-50/75 p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                    >
                        <div class="flex items-center justify-between gap-2 text-zinc-900 dark:text-white">
                            <div class="flex items-center gap-2">
                                <mat-icon class="!h-5 !w-5 !text-[20px] text-indigo-600 dark:text-indigo-400" aria-hidden="true"
                                    >science</mat-icon
                                >
                                <h3 class="text-sm font-semibold">Sandbox Mode</h3>
                            </div>
                            <span
                                class="rounded-full border border-emerald-200/80 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300"
                            >
                                $0.00
                            </span>
                        </div>
                        <p class="mt-1.5 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
                            Sandbox Mode is always
                            <strong class="font-semibold tabular-nums text-zinc-800 dark:text-zinc-200">$0.00</strong>
                            \u2014 test every API endpoint, KYC flow, and biometric check before spending credits.
                        </p>
                    </div>
                </div>
            </section>

            <!-- Unified Global Per-Item Credit Pricing Matrix (All Core Products) -->
            <app-unified-pricing-matrix [focus]="pricingFocus"></app-unified-pricing-matrix>
        </div>
    </main>
</div>

<!-- ============================================ -->
<!-- API FEATURE MODAL                            -->
<!-- ============================================ -->
<div
    *ngIf="selectedFeatureForModal"
    role="dialog"
    aria-modal="true"
    aria-labelledby="api-feature-modal-title"
    class="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
    (click)="closeFeatureModal()"
>
    <div
        class="relative w-full max-w-lg rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
        (click)="$event.stopPropagation()"
    >
        <button
            type="button"
            aria-label="Close modal"
            class="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100"
            (click)="closeFeatureModal()"
        >
            <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">close</mat-icon>
        </button>

        <div class="flex items-start gap-3 pr-8">
            <div
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/85 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            >
                <mat-icon aria-hidden="true">link</mat-icon>
            </div>
            <div>
                <h2
                    id="api-feature-modal-title"
                    class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white"
                >
                    {{ getFeatureDisplayName(selectedFeatureForModal) }}
                </h2>
                <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {{
                        getCategoryDisplayName(selectedFeatureForModal.baseCategory) ||
                            'API Endpoint'
                    }}
                </p>
            </div>
        </div>

        <div class="mt-5 space-y-4">
            <div>
                <span
                    class="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                >
                    Endpoint URL
                </span>
                <button
                    type="button"
                    class="mt-2 flex w-full items-center justify-between gap-2 rounded-xl border border-zinc-200/85 bg-zinc-50 px-3 py-2 text-left text-xs text-zinc-700 transition hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                    (click)="copyUrlToClipboard(selectedFeatureForModal.url)"
                >
                    <span class="truncate font-mono">
                        {{ getFullEndpointUrl(selectedFeatureForModal.url) }}
                    </span>
                    <mat-icon class="!h-4 !w-4 shrink-0 !text-base" aria-hidden="true">content_copy</mat-icon>
                </button>
            </div>

            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div *ngIf="selectedFeatureForModal.code">
                    <span
                        class="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                    >
                        Internal Code
                    </span>
                    <span
                        class="mt-2 inline-flex rounded-lg border border-zinc-200/85 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    >
                        {{ selectedFeatureForModal.code }}
                    </span>
                </div>
                <div *ngIf="selectedFeatureForModal.country">
                    <span
                        class="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                    >
                        Region
                    </span>
                    <span
                        class="mt-2 inline-flex rounded-lg border border-zinc-200/85 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                    >
                        {{
                            getCountryDisplayName(selectedFeatureForModal.country) ||
                                selectedFeatureForModal.country
                        }}
                    </span>
                </div>
            </div>

            <div *ngIf="currentSubscription">
                <span
                    class="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                >
                    Your Pricing
                </span>
                <div class="mt-2 flex items-baseline gap-2">
                    <span class="text-2xl font-bold tabular-nums tracking-tight text-zinc-900 dark:text-white">
                        {{
                            getEffectivePriceForApi(
                                selectedFeatureForModal,
                                currentSubscription.subscriptionPlan
                            ) | number: '1.2-4'
                        }}
                    </span>
                    <span
                        class="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                    >
                        CREDITS
                        <span class="font-normal normal-case text-zinc-500 dark:text-zinc-400">/ request</span>
                    </span>
                </div>
            </div>
            <div *ngIf="!currentSubscription">
                <span
                    class="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                >
                    Standard API Price
                </span>
                <div class="mt-2 flex items-baseline gap-2">
                    <span class="text-2xl font-bold tabular-nums tracking-tight text-zinc-900 dark:text-white">
                        {{ selectedFeatureForModal.price ?? 0 | number: '1.2-4' }}
                    </span>
                    <span
                        class="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
                    >
                        CREDITS
                        <span class="font-normal normal-case text-zinc-500 dark:text-zinc-400">/ request</span>
                    </span>
                </div>
            </div>
        </div>

        <div class="mt-6">
            <button
                type="button"
                class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                (click)="openPostmanForFeature(selectedFeatureForModal)"
                [disabled]="!selectedFeatureForModal.code"
            >
                <span>Open in Postman</span>
                <mat-icon class="!h-4 !w-4 !text-base !text-white dark:!text-zinc-900" aria-hidden="true">arrow_forward</mat-icon>
            </button>
        </div>
    </div>
</div>
`, styles: ["/* src/app/modules/subscription-plans/subscription-plans.component.scss */\n.subscription-page {\n  color-scheme: light;\n}\n.dark .subscription-page {\n  color-scheme: dark;\n}\n.estimator-number-input {\n  color-scheme: light;\n  -moz-appearance: textfield;\n  appearance: textfield;\n}\n.estimator-number-input::-webkit-outer-spin-button,\n.estimator-number-input::-webkit-inner-spin-button {\n  -webkit-appearance: none;\n  appearance: none;\n  margin: 0;\n}\n.dark .estimator-number-input {\n  color-scheme: dark;\n}\n.slider-input {\n  appearance: none;\n  color-scheme: light;\n  height: 6px;\n  border-radius: 999px;\n  --slider-fill-pct: 0%;\n  --slider-fill-color: #18181b;\n  --slider-track-color: #d4d4d8;\n  background:\n    linear-gradient(\n      to right,\n      var(--slider-fill-color) var(--slider-fill-pct),\n      var(--slider-track-color) var(--slider-fill-pct));\n  outline: none;\n  cursor: pointer;\n}\n.slider-input::-webkit-slider-runnable-track {\n  height: 6px;\n  border-radius: 999px;\n  background: transparent;\n}\n.slider-input::-moz-range-track {\n  height: 6px;\n  border-radius: 999px;\n  background: var(--slider-track-color);\n}\n.slider-input::-moz-range-progress {\n  height: 6px;\n  border-radius: 999px;\n  background: var(--slider-fill-color);\n}\n.slider-input::-webkit-slider-thumb {\n  appearance: none;\n  margin-top: -6px;\n  width: 18px;\n  height: 18px;\n  border-radius: 999px;\n  background: #18181b;\n  border: 2px solid #ffffff;\n  cursor: pointer;\n  box-shadow: 0 1px 3px rgba(9, 9, 11, 0.28);\n  transition: transform 120ms ease, box-shadow 120ms ease;\n}\n.slider-input::-moz-range-thumb {\n  width: 18px;\n  height: 18px;\n  border-radius: 999px;\n  background: #18181b;\n  border: 2px solid #ffffff;\n  cursor: pointer;\n  box-shadow: 0 1px 3px rgba(9, 9, 11, 0.28);\n  transition: transform 120ms ease, box-shadow 120ms ease;\n}\n.slider-input:hover::-webkit-slider-thumb,\n.slider-input:hover::-moz-range-thumb {\n  transform: scale(1.06);\n}\n.slider-input:focus-visible::-webkit-slider-thumb {\n  transform: scale(1.06);\n  box-shadow: 0 0 0 3px rgba(24, 24, 27, 0.22);\n}\n.slider-input:focus-visible::-moz-range-thumb {\n  transform: scale(1.06);\n  box-shadow: 0 0 0 3px rgba(24, 24, 27, 0.22);\n}\n.dark .slider-input {\n  color-scheme: dark;\n  --slider-fill-color: #f4f4f5;\n  --slider-track-color: #52525b;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);\n}\n.dark .slider-input::-webkit-slider-thumb {\n  background: #fafafa;\n  border-color: #09090b;\n  box-shadow: 0 0 0 1px rgba(244, 244, 245, 0.35), 0 1px 4px rgba(0, 0, 0, 0.65);\n}\n.dark .slider-input::-moz-range-thumb {\n  background: #fafafa;\n  border-color: #09090b;\n  box-shadow: 0 0 0 1px rgba(244, 244, 245, 0.35), 0 1px 4px rgba(0, 0, 0, 0.65);\n}\n.dark .slider-input:focus-visible::-webkit-slider-thumb,\n.dark .slider-input:focus-visible::-moz-range-thumb {\n  box-shadow: 0 0 0 3px rgba(244, 244, 245, 0.32);\n}\n/*# sourceMappingURL=subscription-plans.component.css.map */\n"] }]
  }], () => [{ type: SubscriptionService }, { type: Router }, { type: ActivatedRoute }, { type: TranslocoService }, { type: MatSnackBar }, { type: AuthRequiredGateService }, { type: UserService }], { plansExploreAnchor: [{
    type: ViewChild,
    args: ["plansExploreAnchor"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SubscriptionPlansComponent, { className: "SubscriptionPlansComponent", filePath: "src/app/modules/subscription-plans/subscription-plans.component.ts", lineNumber: 148 });
})();

// src/app/modules/subscription-plans/subscription-plans.routes.ts
var subscription_plans_routes_default = [
  {
    path: "",
    component: SubscriptionPlansComponent
  }
];
export {
  subscription_plans_routes_default as default
};
//# sourceMappingURL=chunk-IT2PZUVK.js.map
