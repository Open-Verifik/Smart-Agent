import {
  BillingRequiredDialogComponent
} from "./chunk-XTKITAIH.js";
import {
  VerifikDocsLinkComponent
} from "./chunk-4UDVPEZS.js";
import {
  CreditsService,
  hasPlateReportDraft
} from "./chunk-WRONTP4Y.js";
import {
  SubscriptionService
} from "./chunk-WWSFZUN2.js";
import {
  extractClientSettingsPayload,
  invoiceBillingDetailsComplete
} from "./chunk-RVJA5PAN.js";
import "./chunk-DCUT7NRX.js";
import {
  DateTime
} from "./chunk-MTXLDCTH.js";
import "./chunk-PMNUIYE2.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-PZPRJNYO.js";
import {
  AuthModalComponent
} from "./chunk-DWEUMSO7.js";
import "./chunk-CZGV5BIJ.js";
import "./chunk-PM3ZUNX6.js";
import "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-3HYL6F6E.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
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
  AccountEnvironmentService
} from "./chunk-LNWH3NGG.js";
import {
  PaymentService,
  isThreeDSCreditPurchase
} from "./chunk-CIQS5UYJ.js";
import "./chunk-HBAA5N5A.js";
import {
  AuthService
} from "./chunk-BOPQWDYI.js";
import {
  UserService
} from "./chunk-XLFNIMH2.js";
import "./chunk-YMC5AB4W.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef
} from "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-HJZ4SAGZ.js";
import {
  TranslocoDirective,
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
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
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
  NgStyle,
  Output,
  TitleCasePipe,
  ViewEncapsulation,
  catchError,
  computed,
  forkJoin,
  inject,
  of,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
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
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/add-credits/add-credits.constants.ts
var MIN_CREDIT_PURCHASE_USD = 49;
var MAX_CREDIT_PURCHASE_USD = 2e3;

// src/app/modules/add-credits/auto-recharge-settings/auto-recharge-settings.component.ts
var _c0 = (a0, a1) => ({ "border-2 border-zinc-900 bg-zinc-50/80 dark:border-zinc-100 dark:bg-zinc-800/60": a0, "border-zinc-200/90 bg-white hover:border-zinc-400 hover:bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600": a1 });
function AutoRechargeSettingsComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "mat-icon", 20);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 21);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function AutoRechargeSettingsComponent_div_22_section_28_button_4_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "addCredits.autoRecharge.dialog.default"), " ");
  }
}
function AutoRechargeSettingsComponent_div_22_section_28_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function AutoRechargeSettingsComponent_div_22_section_28_button_4_Template_button_click_0_listener() {
      const card_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.selectCard(card_r4._id));
    });
    \u0275\u0275elementStart(1, "div", 36);
    \u0275\u0275element(2, "img", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 38)(4, "span", 39);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 40);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, AutoRechargeSettingsComponent_div_22_section_28_button_4_span_9_Template, 3, 3, "span", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(9, _c0, ctx_r0.selectedCardId === card_r4._id, ctx_r0.selectedCardId !== card_r4._id))("disabled", ctx_r0.loading);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r0.getCardLogo(card_r4.brand), \u0275\u0275sanitizeUrl)("alt", card_r4.brand);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" \u2022\u2022\u2022\u2022 ", card_r4.lastFour, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 7, card_r4.brand), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", card_r4.isDefault);
  }
}
function AutoRechargeSettingsComponent_div_22_section_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 24)(1, "label", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, AutoRechargeSettingsComponent_div_22_section_28_button_4_Template, 10, 12, "button", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "addCredits.autoRecharge.dialog.paymentMethod"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.data.cards);
  }
}
function AutoRechargeSettingsComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "div", 24)(3, "label", 25);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 26)(7, "span", 27);
    \u0275\u0275text(8, "$");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 28);
    \u0275\u0275twoWayListener("ngModelChange", function AutoRechargeSettingsComponent_div_22_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.minThreshold, $event) || (ctx_r0.minThreshold = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 29);
    \u0275\u0275text(11, "USD");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "p", 30);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 24)(16, "label", 31);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 26)(20, "span", 27);
    \u0275\u0275text(21, "$");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function AutoRechargeSettingsComponent_div_22_Template_input_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.minRecharge, $event) || (ctx_r0.minRecharge = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 29);
    \u0275\u0275text(24, "USD");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "p", 30);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(28, AutoRechargeSettingsComponent_div_22_section_28_Template, 5, 4, "section", 33);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 10, "addCredits.autoRecharge.dialog.balanceThreshold"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.minThreshold);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 12, "addCredits.autoRecharge.dialog.balanceThresholdHint"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 14, "addCredits.autoRecharge.dialog.rechargeAmount"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.minRecharge);
    \u0275\u0275property("min", ctx_r0.minRechargeUsd)("max", ctx_r0.maxRechargeUsd);
    \u0275\u0275attribute("placeholder", ctx_r0.minRechargeUsd);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 16, "addCredits.autoRecharge.dialog.rechargeAmountHint"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.data == null ? null : ctx_r0.data.cards == null ? null : ctx_r0.data.cards.length);
  }
}
function AutoRechargeSettingsComponent_mat_spinner_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 43);
  }
}
function AutoRechargeSettingsComponent_span_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "addCredits.autoRecharge.dialog.saveSettings"));
  }
}
var AutoRechargeSettingsComponent = class _AutoRechargeSettingsComponent {
  constructor() {
    this._dialogRef = inject(MatDialogRef);
    this._creditsService = inject(CreditsService);
    this._transloco = inject(TranslocoService);
    this.data = inject(MAT_DIALOG_DATA);
    this.enabled = false;
    this.minThreshold = 10;
    this.minRecharge = MIN_CREDIT_PURCHASE_USD;
    this.minRechargeUsd = MIN_CREDIT_PURCHASE_USD;
    this.maxRechargeUsd = MAX_CREDIT_PURCHASE_USD;
    this.loading = false;
    this.error = null;
  }
  ngOnInit() {
    if (this.data?.config) {
      this.enabled = this.data.config.hasAutoCharge || false;
      this.minThreshold = this.data.config.minThreshold || 10;
      this.minRecharge = Math.max(MIN_CREDIT_PURCHASE_USD, this.data.config.minRecharge || MIN_CREDIT_PURCHASE_USD);
      this.selectedCardId = this.data.config.cardId;
    }
    if (this.data?.cards?.length) {
      this.data.cards.sort((a, b) => (Number(b.isDefault) || 0) - (Number(a.isDefault) || 0));
      if (!this.selectedCardId) {
        this.selectedCardId = this.data.cards[0]._id;
      }
    }
  }
  selectCard(cardId) {
    if (!this.loading) {
      this.selectedCardId = cardId;
    }
  }
  getCardLogo(brand) {
    const logos = {
      visa: "https://cdn.verifik.co/assets/billing-svg/VisaLogo.svg",
      mastercard: "https://cdn.verifik.co/assets/billing-svg/MasterCardLogo.svg",
      amex: "https://cdn.verifik.co/assets/billing-svg/AmericanExpressLogo.svg"
    };
    return logos[brand?.toLowerCase()] || "";
  }
  close() {
    this._dialogRef.close();
  }
  save() {
    if (this.enabled && !this.selectedCardId) {
      this.error = this._transloco.translate("addCredits.autoRecharge.dialog.errors.selectCard");
      return;
    }
    if (this.enabled) {
      if (this.minRecharge < MIN_CREDIT_PURCHASE_USD || this.minRecharge > MAX_CREDIT_PURCHASE_USD) {
        this.error = this._transloco.translate("addCredits.autoRecharge.dialog.errors.rechargeRange");
        return;
      }
      if (this.minThreshold < 10 || this.minThreshold > 1990) {
        this.error = this._transloco.translate("addCredits.autoRecharge.dialog.errors.thresholdRange");
        return;
      }
    }
    this.loading = true;
    this.error = null;
    const config = {
      hasAutoCharge: this.enabled,
      minThreshold: this.minThreshold,
      minRecharge: this.minRecharge,
      cardId: this.enabled ? this.selectedCardId : void 0
    };
    this._creditsService.updateAutoRechargeConfig(config).subscribe({
      next: () => {
        this.loading = false;
        this._dialogRef.close("success");
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || this._transloco.translate("addCredits.autoRecharge.dialog.errors.saveFailed");
      }
    });
  }
  static {
    this.\u0275fac = function AutoRechargeSettingsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AutoRechargeSettingsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AutoRechargeSettingsComponent, selectors: [["app-auto-recharge-settings"]], decls: 30, vars: 26, consts: [[1, "flex", "w-full", "max-w-lg", "flex-col", "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xl", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "border-b", "border-zinc-200/85", "px-5", "py-5", "dark:border-zinc-800", "md:p-6"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-1.5", "text-sm", "leading-6", "text-zinc-500", "dark:text-zinc-400"], [1, "!flex", "!max-h-[min(62vh,520px)]", "!flex-col", "!gap-5", "!overflow-y-auto", "overscroll-contain", "px-5", "py-5", "dark:text-zinc-100", "md:p-6"], ["class", "flex gap-3 rounded-xl border border-rose-200/90 bg-rose-50/90 px-4 py-3 text-sm dark:border-rose-900/60 dark:bg-rose-950/40", "role", "alert", 4, "ngIf"], [1, "flex", "items-center", "justify-between", "gap-4", "rounded-xl", "border", "px-4", "py-3.5", "transition", 3, "ngClass"], [1, "min-w-0"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "relative", "inline-flex", "shrink-0", "cursor-pointer", "items-center"], ["type", "checkbox", 1, "peer", "sr-only", 3, "ngModelChange", "ngModel"], [1, "relative", "h-6", "w-11", "rounded-full", "bg-zinc-300", "transition", "after:absolute", "after:left-[2px]", "after:top-[2px]", "after:h-5", "after:w-5", "after:rounded-full", "after:bg-white", "after:shadow-xs", "after:transition-all", "after:content-['']", "peer-checked:bg-emerald-600", "peer-checked:after:translate-x-5", "peer-focus-visible:ring-2", "peer-focus-visible:ring-zinc-900", "peer-focus-visible:ring-offset-2", "dark:bg-zinc-700", "dark:peer-checked:bg-emerald-500", "dark:peer-focus-visible:ring-zinc-100"], ["class", "flex flex-col gap-5", 4, "ngIf"], [1, "flex", "flex-col-reverse", "gap-2", "border-t", "border-zinc-200/85", "bg-zinc-50/70", "px-5", "py-4", "dark:border-zinc-800", "dark:bg-zinc-950/60", "sm:flex-row", "sm:justify-end", "sm:gap-3", "md:px-6"], ["type", "button", 1, "inline-flex", "min-h-11", "w-full", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-sm", "font-medium", "text-zinc-700", "transition", "hover:bg-zinc-50", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:opacity-50", "sm:w-auto", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100", 3, "click", "disabled"], ["type", "button", 1, "inline-flex", "min-h-11", "w-full", "shrink-0", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-900", "px-5", "text-sm", "font-semibold", "text-white", "shadow-xs", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "disabled:cursor-not-allowed", "disabled:opacity-50", "sm:w-auto", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "click", "disabled"], ["diameter", "18", "class", "inline-block", 4, "ngIf"], [4, "ngIf"], ["role", "alert", 1, "flex", "gap-3", "rounded-xl", "border", "border-rose-200/90", "bg-rose-50/90", "px-4", "py-3", "text-sm", "dark:border-rose-900/60", "dark:bg-rose-950/40"], ["aria-hidden", "true", 1, "shrink-0", "text-rose-600", "dark:text-rose-400", 2, "font-size", "20px", "width", "20px", "height", "20px"], [1, "m-0", "flex-1", "leading-relaxed", "text-rose-950", "dark:text-rose-100"], [1, "flex", "flex-col", "gap-5"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2"], [1, "flex", "flex-col", "gap-2"], ["for", "auto-recharge-threshold", 1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "flex", "items-center", "gap-2", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50/80", "px-3", "py-2.5", "transition", "focus-within:border-zinc-900", "focus-within:ring-2", "focus-within:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950/70", "dark:focus-within:border-zinc-400"], [1, "text-sm", "font-semibold", "text-zinc-400", "dark:text-zinc-500"], ["id", "auto-recharge-threshold", "type", "number", "placeholder", "10", "min", "10", "max", "1990", 1, "min-w-0", "flex-1", "border-0", "bg-transparent", "text-base", "font-semibold", "tabular-nums", "text-zinc-900", "outline-none", "dark:text-white", "dark:[color-scheme:dark]", 3, "ngModelChange", "ngModel"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-zinc-400", "dark:text-zinc-500"], [1, "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], ["for", "auto-recharge-amount", 1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], ["id", "auto-recharge-amount", "type", "number", 1, "min-w-0", "flex-1", "border-0", "bg-transparent", "text-base", "font-semibold", "tabular-nums", "text-zinc-900", "outline-none", "dark:text-white", "dark:[color-scheme:dark]", 3, "ngModelChange", "ngModel", "min", "max"], ["class", "flex flex-col gap-2", 4, "ngIf"], ["type", "button", "class", "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:opacity-50 dark:focus-visible:ring-zinc-100", 3, "ngClass", "disabled", "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "flex", "w-full", "items-center", "gap-3", "rounded-xl", "border", "px-4", "py-3", "text-left", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:opacity-50", "dark:focus-visible:ring-zinc-100", 3, "click", "ngClass", "disabled"], [1, "flex", "h-10", "w-[4.75rem]", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2", "dark:border-zinc-700", "dark:bg-zinc-900"], [1, "max-h-[1.125rem]", "w-auto", "max-w-full", "object-contain", 3, "src", "alt"], [1, "min-w-0", "flex-1"], [1, "block", "truncate", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "block", "truncate", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["class", "shrink-0 rounded-full border border-emerald-200/90 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300", 4, "ngIf"], [1, "shrink-0", "rounded-full", "border", "border-emerald-200/90", "bg-emerald-50", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/50", "dark:text-emerald-300"], ["diameter", "18", 1, "inline-block"]], template: function AutoRechargeSettingsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "mat-dialog-content", 4);
        \u0275\u0275template(9, AutoRechargeSettingsComponent_div_9_Template, 5, 1, "div", 5);
        \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "p", 8);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "p", 9);
        \u0275\u0275text(16);
        \u0275\u0275pipe(17, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "label", 10)(19, "input", 11);
        \u0275\u0275pipe(20, "transloco");
        \u0275\u0275twoWayListener("ngModelChange", function AutoRechargeSettingsComponent_Template_input_ngModelChange_19_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.enabled, $event) || (ctx.enabled = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(21, "span", 12);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(22, AutoRechargeSettingsComponent_div_22_Template, 29, 18, "div", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "div", 14)(24, "button", 15);
        \u0275\u0275listener("click", function AutoRechargeSettingsComponent_Template_button_click_24_listener() {
          return ctx.close();
        });
        \u0275\u0275text(25);
        \u0275\u0275pipe(26, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "button", 16);
        \u0275\u0275listener("click", function AutoRechargeSettingsComponent_Template_button_click_27_listener() {
          return ctx.save();
        });
        \u0275\u0275template(28, AutoRechargeSettingsComponent_mat_spinner_28_Template, 1, 0, "mat-spinner", 17)(29, AutoRechargeSettingsComponent_span_29_Template, 3, 3, "span", 18);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 14, "addCredits.autoRecharge.dialog.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 16, "addCredits.autoRecharge.dialog.subtitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.enabled ? "border-zinc-900 bg-zinc-50/80 ring-1 ring-zinc-900/10 dark:border-zinc-100 dark:bg-zinc-800/60 dark:ring-zinc-100/15" : "border-zinc-200/90 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/50");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 18, "addCredits.autoRecharge.dialog.enable"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 20, "addCredits.autoRecharge.dialog.enableDesc"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.enabled);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(20, 22, "addCredits.autoRecharge.dialog.enable"));
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.enabled);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 24, "addCredits.autoRecharge.dialog.cancel"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      TitleCasePipe,
      FormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      CheckboxControlValueAccessor,
      NgControlStatus,
      MinValidator,
      MaxValidator,
      NgModel,
      MatDialogModule,
      MatDialogContent,
      MatButtonModule,
      MatIconModule,
      MatIcon,
      TranslocoModule,
      TranslocoPipe,
      MatProgressSpinnerModule,
      MatProgressSpinner
    ], styles: ["/* src/app/modules/add-credits/auto-recharge-settings/auto-recharge-settings.component.scss */\n.auto-recharge-dialog-panel.cdk-overlay-pane {\n  max-width: min(560px, 92vw);\n}\n.auto-recharge-dialog-panel .mat-mdc-dialog-container {\n  padding: 0 !important;\n  overflow: hidden;\n  border-radius: 1rem;\n}\n.auto-recharge-dialog-panel .mat-mdc-dialog-surface {\n  border-radius: 1rem !important;\n  overflow: hidden;\n  background: transparent !important;\n  box-shadow: 0 4px 6px -1px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.08);\n}\n.dark .auto-recharge-dialog-panel .mat-mdc-dialog-surface {\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.35), 0 2px 4px -2px rgba(0, 0, 0, 0.25);\n}\n/*# sourceMappingURL=auto-recharge-settings.component.css.map */\n"], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutoRechargeSettingsComponent, [{
    type: Component,
    args: [{ selector: "app-auto-recharge-settings", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatDialogModule,
      MatButtonModule,
      MatIconModule,
      TranslocoModule,
      MatProgressSpinnerModule
    ], encapsulation: ViewEncapsulation.None, template: `<div
    class="flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
>
    <header class="border-b border-zinc-200/85 px-5 py-5 dark:border-zinc-800 md:p-6">
        <h2 class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
            {{ 'addCredits.autoRecharge.dialog.title' | transloco }}
        </h2>
        <p class="mt-1.5 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            {{ 'addCredits.autoRecharge.dialog.subtitle' | transloco }}
        </p>
    </header>

    <mat-dialog-content
        class="!flex !max-h-[min(62vh,520px)] !flex-col !gap-5 !overflow-y-auto overscroll-contain px-5 py-5 dark:text-zinc-100 md:p-6"
    >
        <div
            *ngIf="error"
            class="flex gap-3 rounded-xl border border-rose-200/90 bg-rose-50/90 px-4 py-3 text-sm dark:border-rose-900/60 dark:bg-rose-950/40"
            role="alert"
        >
            <mat-icon
                class="shrink-0 text-rose-600 dark:text-rose-400"
                style="font-size: 20px; width: 20px; height: 20px"
                aria-hidden="true"
                >error_outline</mat-icon
            >
            <p class="m-0 flex-1 leading-relaxed text-rose-950 dark:text-rose-100">{{ error }}</p>
        </div>

        <!-- Enable toggle -->
        <div
            class="flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 transition"
            [ngClass]="
                enabled
                    ? 'border-zinc-900 bg-zinc-50/80 ring-1 ring-zinc-900/10 dark:border-zinc-100 dark:bg-zinc-800/60 dark:ring-zinc-100/15'
                    : 'border-zinc-200/90 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/50'
            "
        >
            <div class="min-w-0">
                <p class="text-sm font-semibold text-zinc-900 dark:text-white">
                    {{ 'addCredits.autoRecharge.dialog.enable' | transloco }}
                </p>
                <p class="mt-0.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {{ 'addCredits.autoRecharge.dialog.enableDesc' | transloco }}
                </p>
            </div>
            <label class="relative inline-flex shrink-0 cursor-pointer items-center">
                <input
                    type="checkbox"
                    class="peer sr-only"
                    [(ngModel)]="enabled"
                    [attr.aria-label]="'addCredits.autoRecharge.dialog.enable' | transloco"
                />
                <span
                    class="relative h-6 w-11 rounded-full bg-zinc-300 transition after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-xs after:transition-all after:content-[''] peer-checked:bg-emerald-600 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-zinc-900 peer-focus-visible:ring-offset-2 dark:bg-zinc-700 dark:peer-checked:bg-emerald-500 dark:peer-focus-visible:ring-zinc-100"
                ></span>
            </label>
        </div>

        <div *ngIf="enabled" class="flex flex-col gap-5">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div class="flex flex-col gap-2">
                    <label
                        for="auto-recharge-threshold"
                        class="text-sm font-semibold text-zinc-900 dark:text-white"
                    >
                        {{ 'addCredits.autoRecharge.dialog.balanceThreshold' | transloco }}
                    </label>
                    <div
                        class="flex items-center gap-2 rounded-xl border border-zinc-200/90 bg-zinc-50/80 px-3 py-2.5 transition focus-within:border-zinc-900 focus-within:ring-2 focus-within:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950/70 dark:focus-within:border-zinc-400"
                    >
                        <span class="text-sm font-semibold text-zinc-400 dark:text-zinc-500">$</span>
                        <input
                            id="auto-recharge-threshold"
                            type="number"
                            class="min-w-0 flex-1 border-0 bg-transparent text-base font-semibold tabular-nums text-zinc-900 outline-none dark:text-white dark:[color-scheme:dark]"
                            [(ngModel)]="minThreshold"
                            placeholder="10"
                            min="10"
                            max="1990"
                        />
                        <span
                            class="text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500"
                            >USD</span
                        >
                    </div>
                    <p class="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {{ 'addCredits.autoRecharge.dialog.balanceThresholdHint' | transloco }}
                    </p>
                </div>

                <div class="flex flex-col gap-2">
                    <label
                        for="auto-recharge-amount"
                        class="text-sm font-semibold text-zinc-900 dark:text-white"
                    >
                        {{ 'addCredits.autoRecharge.dialog.rechargeAmount' | transloco }}
                    </label>
                    <div
                        class="flex items-center gap-2 rounded-xl border border-zinc-200/90 bg-zinc-50/80 px-3 py-2.5 transition focus-within:border-zinc-900 focus-within:ring-2 focus-within:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950/70 dark:focus-within:border-zinc-400"
                    >
                        <span class="text-sm font-semibold text-zinc-400 dark:text-zinc-500">$</span>
                        <input
                            id="auto-recharge-amount"
                            type="number"
                            class="min-w-0 flex-1 border-0 bg-transparent text-base font-semibold tabular-nums text-zinc-900 outline-none dark:text-white dark:[color-scheme:dark]"
                            [(ngModel)]="minRecharge"
                            [attr.placeholder]="minRechargeUsd"
                            [min]="minRechargeUsd"
                            [max]="maxRechargeUsd"
                        />
                        <span
                            class="text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500"
                            >USD</span
                        >
                    </div>
                    <p class="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {{ 'addCredits.autoRecharge.dialog.rechargeAmountHint' | transloco }}
                    </p>
                </div>
            </div>

            <section *ngIf="data?.cards?.length" class="flex flex-col gap-2">
                <label class="text-sm font-semibold text-zinc-900 dark:text-white">
                    {{ 'addCredits.autoRecharge.dialog.paymentMethod' | transloco }}
                </label>

                <button
                    *ngFor="let card of data.cards"
                    type="button"
                    class="flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:opacity-50 dark:focus-visible:ring-zinc-100"
                    [ngClass]="{
                        'border-2 border-zinc-900 bg-zinc-50/80 dark:border-zinc-100 dark:bg-zinc-800/60':
                            selectedCardId === card._id,
                        'border-zinc-200/90 bg-white hover:border-zinc-400 hover:bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600':
                            selectedCardId !== card._id,
                    }"
                    (click)="selectCard(card._id)"
                    [disabled]="loading"
                >
                    <div
                        class="flex h-10 w-[4.75rem] shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-white px-2 dark:border-zinc-700 dark:bg-zinc-900"
                    >
                        <img
                            [src]="getCardLogo(card.brand)"
                            [alt]="card.brand"
                            class="max-h-[1.125rem] w-auto max-w-full object-contain"
                        />
                    </div>

                    <div class="min-w-0 flex-1">
                        <span
                            class="block truncate font-semibold tabular-nums text-zinc-900 dark:text-zinc-100"
                        >
                            \u2022\u2022\u2022\u2022 {{ card.lastFour }}
                        </span>
                        <span class="mt-0.5 block truncate text-xs text-zinc-500 dark:text-zinc-400">
                            {{ card.brand | titlecase }}
                        </span>
                    </div>

                    <span
                        *ngIf="card.isDefault"
                        class="shrink-0 rounded-full border border-emerald-200/90 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300"
                    >
                        {{ 'addCredits.autoRecharge.dialog.default' | transloco }}
                    </span>
                </button>
            </section>
        </div>
    </mat-dialog-content>

    <div
        class="flex flex-col-reverse gap-2 border-t border-zinc-200/85 bg-zinc-50/70 px-5 py-4 dark:border-zinc-800 dark:bg-zinc-950/60 sm:flex-row sm:justify-end sm:gap-3 md:px-6"
    >
        <button
            type="button"
            class="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-4 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:opacity-50 sm:w-auto dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
            (click)="close()"
            [disabled]="loading"
        >
            {{ 'addCredits.autoRecharge.dialog.cancel' | transloco }}
        </button>
        <button
            type="button"
            class="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white shadow-xs transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
            (click)="save()"
            [disabled]="loading"
        >
            <mat-spinner *ngIf="loading" diameter="18" class="inline-block"></mat-spinner>
            <span *ngIf="!loading">{{
                'addCredits.autoRecharge.dialog.saveSettings' | transloco
            }}</span>
        </button>
    </div>
</div>
`, styles: ["/* src/app/modules/add-credits/auto-recharge-settings/auto-recharge-settings.component.scss */\n.auto-recharge-dialog-panel.cdk-overlay-pane {\n  max-width: min(560px, 92vw);\n}\n.auto-recharge-dialog-panel .mat-mdc-dialog-container {\n  padding: 0 !important;\n  overflow: hidden;\n  border-radius: 1rem;\n}\n.auto-recharge-dialog-panel .mat-mdc-dialog-surface {\n  border-radius: 1rem !important;\n  overflow: hidden;\n  background: transparent !important;\n  box-shadow: 0 4px 6px -1px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.08);\n}\n.dark .auto-recharge-dialog-panel .mat-mdc-dialog-surface {\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.35), 0 2px 4px -2px rgba(0, 0, 0, 0.25);\n}\n/*# sourceMappingURL=auto-recharge-settings.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AutoRechargeSettingsComponent, { className: "AutoRechargeSettingsComponent", filePath: "src/app/modules/add-credits/auto-recharge-settings/auto-recharge-settings.component.ts", lineNumber: 33 });
})();

// src/app/modules/add-credits/payment-card/payment-card.component.ts
var _c02 = (a0, a1, a2) => ({ "border-zinc-900 bg-zinc-50/80 ring-1 ring-zinc-900/10 dark:border-zinc-100 dark:bg-zinc-800/60 dark:ring-zinc-100/15": a0, "cursor-pointer border-zinc-200/90 bg-white hover:border-zinc-400 hover:bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600 dark:hover:bg-zinc-900": a1, "border-rose-200/90 bg-rose-50/60 dark:border-rose-900/60 dark:bg-rose-950/25": a2 });
function PaymentCardComponent_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14)(1, "mat-icon", 15);
    \u0275\u0275text(2, "warning");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "addCredits.paymentMethods.cardExpired"), " ");
  }
}
function PaymentCardComponent_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "addCredits.paymentMethods.cardDefault"), " ");
  }
}
function PaymentCardComponent_button_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function PaymentCardComponent_button_16_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSetDefaultClick($event));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "addCredits.paymentMethods.setDefault"), " ");
  }
}
var PaymentCardComponent = class _PaymentCardComponent {
  constructor() {
    this.isDefault = false;
    this.setDefault = new EventEmitter();
    this.delete = new EventEmitter();
    this._dialog = inject(MatDialog);
  }
  getCardLogo(brand) {
    const logos = {
      visa: "https://cdn.verifik.co/assets/billing-svg/VisaLogo.svg",
      mastercard: "https://cdn.verifik.co/assets/billing-svg/MasterCardLogo.svg",
      amex: "https://cdn.verifik.co/assets/billing-svg/AmericanExpressLogo.svg"
    };
    return logos[brand.toLowerCase()] || "";
  }
  isExpired(expiresAt) {
    const currentDate = DateTime.now();
    const targetDate = DateTime.fromFormat(expiresAt, "yyyy-MM");
    return currentDate > targetDate;
  }
  onSetDefault() {
    if (!this.isDefault && !this.isExpired(this.card.expires_at)) {
      this.setDefault.emit(this.card._id);
    }
  }
  onRowClick(event) {
    if (this.isDefault || this.isExpired(this.card.expires_at)) {
      return;
    }
    const target = event.target;
    if (target.closest("button")) {
      return;
    }
    this.onSetDefault();
  }
  onRowKeydown(event) {
    event.preventDefault();
    this.onSetDefault();
  }
  onSetDefaultClick(event) {
    event.stopPropagation();
    this.onSetDefault();
  }
  onDeleteClick(event) {
    event.stopPropagation();
    const confirmed = confirm("Are you sure you want to delete this payment card?");
    if (confirmed) {
      this.delete.emit(this.card._id);
    }
  }
  static {
    this.\u0275fac = function PaymentCardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaymentCardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentCardComponent, selectors: [["app-payment-card"]], inputs: { card: "card", isDefault: "isDefault" }, outputs: { setDefault: "setDefault", delete: "delete" }, decls: 22, vars: 25, consts: [[1, "group", "flex", "items-center", "gap-3", "rounded-xl", "border", "px-4", "py-3", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:focus-visible:ring-zinc-100", 3, "click", "keydown.enter", "keydown.space", "ngClass"], [1, "flex", "h-10", "w-[4.75rem]", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2", "dark:border-zinc-700", "dark:bg-zinc-900"], [1, "max-h-[1.125rem]", "w-auto", "max-w-full", "object-contain", 3, "src", "alt"], [1, "min-w-0", "flex-1"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "truncate", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-zinc-100"], ["class", "inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-200/90 bg-rose-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-300", 4, "ngIf"], [1, "mt-0.5", "truncate", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "text-zinc-400", "dark:text-zinc-600"], [1, "flex", "shrink-0", "items-center", "gap-1.5"], ["class", "rounded-full border border-emerald-200/90 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300", 4, "ngIf"], ["type", "button", "class", "hidden min-h-8 items-center rounded-lg px-2.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 sm:inline-flex dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100", 3, "click", 4, "ngIf"], ["type", "button", "matTooltipPosition", "above", 1, "inline-flex", "min-h-8", "min-w-8", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition", "hover:bg-rose-50", "hover:text-rose-600", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-rose-600", "disabled:cursor-not-allowed", "disabled:opacity-30", "disabled:hover:bg-transparent", "disabled:hover:text-zinc-400", "dark:text-zinc-500", "dark:hover:bg-rose-950/40", "dark:hover:text-rose-400", "dark:disabled:hover:bg-transparent", "dark:disabled:hover:text-zinc-500", 3, "click", "disabled", "matTooltip"], ["aria-hidden", "true", 1, "!h-[18px]", "!w-[18px]", "!text-[18px]"], [1, "inline-flex", "shrink-0", "items-center", "gap-1", "rounded-full", "border", "border-rose-200/90", "bg-rose-100", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-rose-700", "dark:border-rose-900/60", "dark:bg-rose-950/60", "dark:text-rose-300"], ["aria-hidden", "true", 1, "!h-3", "!w-3", "!text-[12px]"], [1, "rounded-full", "border", "border-emerald-200/90", "bg-emerald-50", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/50", "dark:text-emerald-300"], ["type", "button", 1, "hidden", "min-h-8", "items-center", "rounded-lg", "px-2.5", "text-xs", "font-semibold", "text-zinc-700", "transition", "hover:bg-zinc-100", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "sm:inline-flex", "dark:text-zinc-300", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click"]], template: function PaymentCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function PaymentCardComponent_Template_div_click_0_listener($event) {
          return ctx.onRowClick($event);
        })("keydown.enter", function PaymentCardComponent_Template_div_keydown_enter_0_listener($event) {
          return ctx.onRowKeydown($event);
        })("keydown.space", function PaymentCardComponent_Template_div_keydown_space_0_listener($event) {
          return ctx.onRowKeydown($event);
        });
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275element(2, "img", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 3)(4, "div", 4)(5, "span", 5);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, PaymentCardComponent_span_7_Template, 5, 3, "span", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "p", 7);
        \u0275\u0275text(9);
        \u0275\u0275elementStart(10, "span", 8);
        \u0275\u0275text(11, "\xB7");
        \u0275\u0275elementEnd();
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "div", 9);
        \u0275\u0275template(15, PaymentCardComponent_span_15_Template, 3, 3, "span", 10)(16, PaymentCardComponent_button_16_Template, 3, 3, "button", 11);
        \u0275\u0275elementStart(17, "button", 12);
        \u0275\u0275pipe(18, "transloco");
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275listener("click", function PaymentCardComponent_Template_button_click_17_listener($event) {
          return ctx.onDeleteClick($event);
        });
        \u0275\u0275elementStart(20, "mat-icon", 13);
        \u0275\u0275text(21, "delete_outline");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(21, _c02, ctx.isDefault && !ctx.isExpired(ctx.card.expires_at), !ctx.isDefault && !ctx.isExpired(ctx.card.expires_at), ctx.isExpired(ctx.card.expires_at)));
        \u0275\u0275attribute("role", !ctx.isDefault && !ctx.isExpired(ctx.card.expires_at) ? "button" : null)("tabindex", !ctx.isDefault && !ctx.isExpired(ctx.card.expires_at) ? 0 : null);
        \u0275\u0275advance(2);
        \u0275\u0275property("src", ctx.getCardLogo(ctx.card.brand), \u0275\u0275sanitizeUrl)("alt", ctx.card.brand);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" \u2022\u2022\u2022\u2022 ", ctx.card.lastFour, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isExpired(ctx.card.expires_at));
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.card.name, " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(13, 15, "addCredits.paymentMethods.expires"), " ", ctx.card.expires_at, " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.isDefault && !ctx.isExpired(ctx.card.expires_at));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.isDefault && !ctx.isExpired(ctx.card.expires_at));
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.isDefault)("matTooltip", \u0275\u0275pipeBind1(18, 17, "addCredits.paymentMethods.deleteCard"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(19, 19, "addCredits.paymentMethods.deleteCard"));
      }
    }, dependencies: [CommonModule, NgClass, NgIf, MatButtonModule, MatIconModule, MatIcon, MatTooltipModule, MatTooltip, MatDialogModule, TranslocoModule, TranslocoPipe], styles: ["/* src/app/modules/add-credits/payment-card/payment-card.component.scss */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=payment-card.component.css.map */\n"], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentCardComponent, [{
    type: Component,
    args: [{ selector: "app-payment-card", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule, MatTooltipModule, MatDialogModule, TranslocoModule], encapsulation: ViewEncapsulation.None, template: `<div
    class="group flex items-center gap-3 rounded-xl border px-4 py-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100"
    [ngClass]="{
        'border-zinc-900 bg-zinc-50/80 ring-1 ring-zinc-900/10 dark:border-zinc-100 dark:bg-zinc-800/60 dark:ring-zinc-100/15':
            isDefault && !isExpired(card.expires_at),
        'cursor-pointer border-zinc-200/90 bg-white hover:border-zinc-400 hover:bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600 dark:hover:bg-zinc-900':
            !isDefault && !isExpired(card.expires_at),
        'border-rose-200/90 bg-rose-50/60 dark:border-rose-900/60 dark:bg-rose-950/25':
            isExpired(card.expires_at),
    }"
    [attr.role]="!isDefault && !isExpired(card.expires_at) ? 'button' : null"
    [attr.tabindex]="!isDefault && !isExpired(card.expires_at) ? 0 : null"
    (click)="onRowClick($event)"
    (keydown.enter)="onRowKeydown($event)"
    (keydown.space)="onRowKeydown($event)"
>
    <!-- Brand logo -->
    <div
        class="flex h-10 w-[4.75rem] shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-white px-2 dark:border-zinc-700 dark:bg-zinc-900"
    >
        <img
            [src]="getCardLogo(card.brand)"
            [alt]="card.brand"
            class="max-h-[1.125rem] w-auto max-w-full object-contain"
        />
    </div>

    <!-- Card details -->
    <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-2">
            <span class="truncate font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                \u2022\u2022\u2022\u2022 {{ card.lastFour }}
            </span>
            <span
                *ngIf="isExpired(card.expires_at)"
                class="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-200/90 bg-rose-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-300"
            >
                <mat-icon class="!h-3 !w-3 !text-[12px]" aria-hidden="true">warning</mat-icon>
                {{ 'addCredits.paymentMethods.cardExpired' | transloco }}
            </span>
        </div>
        <p class="mt-0.5 truncate text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
            {{ card.name }}
            <span class="text-zinc-400 dark:text-zinc-600">\xB7</span>
            {{ 'addCredits.paymentMethods.expires' | transloco }} {{ card.expires_at }}
        </p>
    </div>

    <!-- Actions -->
    <div class="flex shrink-0 items-center gap-1.5">
        <span
            *ngIf="isDefault && !isExpired(card.expires_at)"
            class="rounded-full border border-emerald-200/90 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300"
        >
            {{ 'addCredits.paymentMethods.cardDefault' | transloco }}
        </span>

        <button
            *ngIf="!isDefault && !isExpired(card.expires_at)"
            type="button"
            class="hidden min-h-8 items-center rounded-lg px-2.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 sm:inline-flex dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100"
            (click)="onSetDefaultClick($event)"
        >
            {{ 'addCredits.paymentMethods.setDefault' | transloco }}
        </button>

        <button
            type="button"
            [attr.aria-label]="'addCredits.paymentMethods.deleteCard' | transloco"
            class="inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-zinc-400 dark:text-zinc-500 dark:hover:bg-rose-950/40 dark:hover:text-rose-400 dark:disabled:hover:bg-transparent dark:disabled:hover:text-zinc-500"
            (click)="onDeleteClick($event)"
            [disabled]="isDefault"
            [matTooltip]="'addCredits.paymentMethods.deleteCard' | transloco"
            matTooltipPosition="above"
        >
            <mat-icon class="!h-[18px] !w-[18px] !text-[18px]" aria-hidden="true">delete_outline</mat-icon>
        </button>
    </div>
</div>
`, styles: ["/* src/app/modules/add-credits/payment-card/payment-card.component.scss */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=payment-card.component.css.map */\n"] }]
  }], null, { card: [{
    type: Input
  }], isDefault: [{
    type: Input
  }], setDefault: [{
    type: Output
  }], delete: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentCardComponent, { className: "PaymentCardComponent", filePath: "src/app/modules/add-credits/payment-card/payment-card.component.ts", lineNumber: 19 });
})();

// ../../../../Users/user1/verifik/Smart-Agent/frontend/node_modules/@stripe/stripe-js/dist/index.mjs
var V3_URL = "https://js.stripe.com/v3";
var V3_URL_REGEX = /^https:\/\/js\.stripe\.com\/v3\/?(\?.*)?$/;
var EXISTING_SCRIPT_MESSAGE = "loadStripe.setLoadParameters was called but an existing Stripe.js script already exists in the document; existing script parameters will be used";
var findScript = function findScript2() {
  var scripts = document.querySelectorAll('script[src^="'.concat(V3_URL, '"]'));
  for (var i = 0; i < scripts.length; i++) {
    var script = scripts[i];
    if (!V3_URL_REGEX.test(script.src)) {
      continue;
    }
    return script;
  }
  return null;
};
var injectScript = function injectScript2(params) {
  var queryString = params && !params.advancedFraudSignals ? "?advancedFraudSignals=false" : "";
  var script = document.createElement("script");
  script.src = "".concat(V3_URL).concat(queryString);
  var headOrBody = document.head || document.body;
  if (!headOrBody) {
    throw new Error("Expected document.body not to be null. Stripe.js requires a <body> element.");
  }
  headOrBody.appendChild(script);
  return script;
};
var registerWrapper = function registerWrapper2(stripe, startTime) {
  if (!stripe || !stripe._registerWrapper) {
    return;
  }
  stripe._registerWrapper({
    name: "stripe-js",
    version: "4.6.0",
    startTime
  });
};
var stripePromise = null;
var onErrorListener = null;
var onLoadListener = null;
var onError = function onError2(reject) {
  return function() {
    reject(new Error("Failed to load Stripe.js"));
  };
};
var onLoad = function onLoad2(resolve, reject) {
  return function() {
    if (window.Stripe) {
      resolve(window.Stripe);
    } else {
      reject(new Error("Stripe.js not available"));
    }
  };
};
var loadScript = function loadScript2(params) {
  if (stripePromise !== null) {
    return stripePromise;
  }
  stripePromise = new Promise(function(resolve, reject) {
    if (typeof window === "undefined" || typeof document === "undefined") {
      resolve(null);
      return;
    }
    if (window.Stripe && params) {
      console.warn(EXISTING_SCRIPT_MESSAGE);
    }
    if (window.Stripe) {
      resolve(window.Stripe);
      return;
    }
    try {
      var script = findScript();
      if (script && params) {
        console.warn(EXISTING_SCRIPT_MESSAGE);
      } else if (!script) {
        script = injectScript(params);
      } else if (script && onLoadListener !== null && onErrorListener !== null) {
        var _script$parentNode;
        script.removeEventListener("load", onLoadListener);
        script.removeEventListener("error", onErrorListener);
        (_script$parentNode = script.parentNode) === null || _script$parentNode === void 0 ? void 0 : _script$parentNode.removeChild(script);
        script = injectScript(params);
      }
      onLoadListener = onLoad(resolve, reject);
      onErrorListener = onError(reject);
      script.addEventListener("load", onLoadListener);
      script.addEventListener("error", onErrorListener);
    } catch (error) {
      reject(error);
      return;
    }
  });
  return stripePromise["catch"](function(error) {
    stripePromise = null;
    return Promise.reject(error);
  });
};
var initStripe = function initStripe2(maybeStripe, args, startTime) {
  if (maybeStripe === null) {
    return null;
  }
  var stripe = maybeStripe.apply(void 0, args);
  registerWrapper(stripe, startTime);
  return stripe;
};
var stripePromise$1;
var loadCalled = false;
var getStripePromise = function getStripePromise2() {
  if (stripePromise$1) {
    return stripePromise$1;
  }
  stripePromise$1 = loadScript(null)["catch"](function(error) {
    stripePromise$1 = null;
    return Promise.reject(error);
  });
  return stripePromise$1;
};
Promise.resolve().then(function() {
  return getStripePromise();
})["catch"](function(error) {
  if (!loadCalled) {
    console.warn(error);
  }
});
var loadStripe = function loadStripe2() {
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key];
  }
  loadCalled = true;
  var startTime = Date.now();
  return getStripePromise().then(function(maybeStripe) {
    return initStripe(maybeStripe, args, startTime);
  });
};

// src/app/modules/add-credits/purchase-credits-dialog/purchase-credits-dialog.component.ts
var _c03 = (a0, a1) => ({ "border-zinc-900 bg-zinc-900 text-white shadow-xs dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900": a0, "border-zinc-200/90 bg-white text-zinc-900 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-zinc-800/70": a1 });
var _c1 = (a0, a1, a2) => ({ payUsd: a0, receivedUsd: a1, multiplier: a2 });
var _c2 = (a0, a1) => ({ payUsd: a0, receivedUsd: a1 });
var _c3 = (a0, a1) => ({ "border-2 border-zinc-900 bg-zinc-50/80 dark:border-zinc-100 dark:bg-zinc-800/60": a0, "border-zinc-200/90 bg-white hover:border-zinc-400 hover:bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-600": a1 });
var _c4 = (a0, a1) => ({ total: a0, rate: a1 });
function PurchaseCreditsDialogComponent_ng_container_1_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "mat-icon", 23);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 24);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_button_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function PurchaseCreditsDialogComponent_ng_container_1_button_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.expandAmounts());
    });
    \u0275\u0275elementStart(1, "span", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 27);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "mat-icon", 28);
    \u0275\u0275text(7, "expand_more");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.loading);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" $", ctx_r1.selectedAmount, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 3, "addCredits.purchaseDialog.change"), " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 36);
    \u0275\u0275listener("click", function PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_button_2_Template_button_click_0_listener() {
      const amount_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectPresetAmount(amount_r6));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const amount_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(3, _c03, ctx_r1.selectedAmount === amount_r6 && !ctx_r1.isCustomAmount, ctx_r1.selectedAmount !== amount_r6 || ctx_r1.isCustomAmount))("disabled", ctx_r1.loading);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("$", amount_r6, "");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "span", 38);
    \u0275\u0275text(2, "$");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 39);
    \u0275\u0275twoWayListener("ngModelChange", function PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_div_10_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.customAmountValue, $event) || (ctx_r1.customAmountValue = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_div_10_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onCustomAmountChange($event));
    })("blur", function PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_div_10_Template_input_blur_3_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onCustomAmountCommitted());
    })("keydown.enter", function PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_div_10_Template_input_keydown_enter_3_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onCustomAmountCommitted());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.customAmountValue);
    \u0275\u0275property("min", ctx_r1.minPurchaseUsd)("max", ctx_r1.maxPurchaseUsd)("disabled", ctx_r1.loading);
    \u0275\u0275attribute("placeholder", ctx_r1.minPurchaseUsd);
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 29);
    \u0275\u0275template(2, PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_button_2_Template, 3, 6, "button", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 31)(4, "button", 32);
    \u0275\u0275listener("click", function PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleCustomAmount());
    });
    \u0275\u0275elementStart(5, "mat-icon", 33);
    \u0275\u0275text(6, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_div_10_Template, 4, 5, "div", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 35);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275pipe(15, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.creditAmounts);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("font-semibold", ctx_r1.isCustomAmount);
    \u0275\u0275property("disabled", ctx_r1.loading);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 9, "addCredits.purchaseDialog.customAmount"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isCustomAmount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", \u0275\u0275pipeBind1(13, 11, "addCredits.purchaseDialog.minimum"), " \xB7 ", \u0275\u0275pipeBind1(14, 13, "addCredits.purchaseDialog.maximum"), " $", \u0275\u0275pipeBind2(15, 15, ctx_r1.maxPurchaseUsd, "1.0-0"), " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "mat-icon", 41);
    \u0275\u0275text(2, "celebration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 42);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 1, "addCredits.promo.bringBack.dialogMultiplied", \u0275\u0275pureFunction3(4, _c1, "$" + ctx_r1.selectedAmount, "$" + ctx_r1.bringBackReceivedAmount(), (ctx_r1.data == null ? null : ctx_r1.data.bringBackOffer == null ? null : ctx_r1.data.bringBackOffer.multiplier) || 2)), " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "mat-icon", 44);
    \u0275\u0275text(2, "celebration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 45);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 1, "addCredits.promo.weekOneUsd50.dialogDouble", \u0275\u0275pureFunction2(4, _c2, "$" + ctx_r1.weekOneDoublePayAmount(), "$" + ctx_r1.weekOneDoubleReceivedAmount())), " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_button_23_img_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 53);
  }
  if (rf & 2) {
    const option_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", option_r9.logoSrc, \u0275\u0275sanitizeUrl)("alt", option_r9.logoAlt);
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_button_23_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r9.logoText);
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_button_23_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 54);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "mat-icon", 28);
    \u0275\u0275text(4, "expand_more");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "addCredits.purchaseDialog.change"), " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_button_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 46);
    \u0275\u0275listener("click", function PurchaseCreditsDialogComponent_ng_container_1_button_23_Template_button_click_0_listener() {
      const option_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.methodsExpanded ? ctx_r1.selectPaymentOption(option_r9.id) : ctx_r1.expandPaymentOptions());
    });
    \u0275\u0275elementStart(1, "div", 47);
    \u0275\u0275template(2, PurchaseCreditsDialogComponent_ng_container_1_button_23_img_2_Template, 1, 2, "img", 48)(3, PurchaseCreditsDialogComponent_ng_container_1_button_23_span_3_Template, 2, 1, "span", 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 49)(5, "span", 50);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 51);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, PurchaseCreditsDialogComponent_ng_container_1_button_23_span_9_Template, 5, 3, "span", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(7, _c3, ctx_r1.isPaymentOptionSelected(option_r9.id), !ctx_r1.isPaymentOptionSelected(option_r9.id)))("disabled", ctx_r1.loading);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", option_r9.logoSrc);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !option_r9.logoSrc);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", option_r9.title, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", option_r9.subtitle, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.methodsExpanded && ctx_r1.canCollapsePaymentOptions());
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "mat-icon", 41);
    \u0275\u0275text(2, "account_balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 55);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "addCredits.purchaseDialog.bold.firstPurchasePseNote"), " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_p_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 56);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "addCredits.purchaseDialog.bold.quoteApprox", \u0275\u0275pureFunction2(4, _c4, ctx_r1.boldCopTotalLabel(), ctx_r1.boldExchangeRateLabel())), " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_p_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 57);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "addCredits.purchaseDialog.bold.quoteLoading"), " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_p_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 58);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "addCredits.purchaseDialog.errors.boldFxUnavailable"), " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_p_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 57);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "addCredits.purchaseDialog.stripe.addCardHint"), " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_p_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 57);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "addCredits.purchaseDialog.bold.hint"), " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_mat_spinner_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 59);
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_ng_container_36_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isBoldOptionSelected("COP") && ctx_r1.boldCopTotalLabel() ? ctx_r1.boldCopTotalLabel() : ctx_r1.hasSelectedAmount() ? "$" + ctx_r1.selectedAmount : "", " ");
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_ng_container_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, PurchaseCreditsDialogComponent_ng_container_1_ng_container_36_span_4_Template, 2, 1, "span", 60);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, ctx_r1.needsAddCard() ? "addCredits.purchaseDialog.addCardButton" : ctx_r1.paymentMethod === "bold" ? "addCredits.purchaseDialog.bold.payButton" : "chat.payment.payBtn"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.needsAddCard());
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_span_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "addCredits.purchaseDialog.purchasing"));
  }
}
function PurchaseCreditsDialogComponent_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "header", 3)(2, "h2", 4);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 5);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-dialog-content", 6);
    \u0275\u0275template(9, PurchaseCreditsDialogComponent_ng_container_1_div_9_Template, 5, 1, "div", 7);
    \u0275\u0275elementStart(10, "section", 8)(11, "label", 9);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, PurchaseCreditsDialogComponent_ng_container_1_button_14_Template, 8, 5, "button", 10)(15, PurchaseCreditsDialogComponent_ng_container_1_ng_container_15_Template, 16, 18, "ng-container", 1)(16, PurchaseCreditsDialogComponent_ng_container_1_div_16_Template, 6, 8, "div", 11)(17, PurchaseCreditsDialogComponent_ng_container_1_div_17_Template, 6, 7, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "section", 8)(19, "label", 9);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 13);
    \u0275\u0275template(23, PurchaseCreditsDialogComponent_ng_container_1_button_23_Template, 10, 10, "button", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, PurchaseCreditsDialogComponent_ng_container_1_div_24_Template, 6, 3, "div", 11)(25, PurchaseCreditsDialogComponent_ng_container_1_p_25_Template, 3, 7, "p", 15)(26, PurchaseCreditsDialogComponent_ng_container_1_p_26_Template, 3, 3, "p", 16)(27, PurchaseCreditsDialogComponent_ng_container_1_p_27_Template, 3, 3, "p", 17)(28, PurchaseCreditsDialogComponent_ng_container_1_p_28_Template, 3, 3, "p", 16)(29, PurchaseCreditsDialogComponent_ng_container_1_p_29_Template, 3, 3, "p", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 18)(31, "button", 19);
    \u0275\u0275listener("click", function PurchaseCreditsDialogComponent_ng_container_1_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "button", 20);
    \u0275\u0275listener("click", function PurchaseCreditsDialogComponent_ng_container_1_Template_button_click_34_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.purchase());
    });
    \u0275\u0275template(35, PurchaseCreditsDialogComponent_ng_container_1_mat_spinner_35_Template, 1, 0, "mat-spinner", 21)(36, PurchaseCreditsDialogComponent_ng_container_1_ng_container_36_Template, 5, 4, "ng-container", 1)(37, PurchaseCreditsDialogComponent_ng_container_1_span_37_Template, 3, 3, "span", 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 22, "addCredits.purchaseDialog.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 24, "addCredits.hero.subtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.error);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 26, "addCredits.purchaseDialog.selectAmount"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.amountExpanded && ctx_r1.hasSelectedAmount());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.amountExpanded);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showBringBackCreditsHint());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showWeekOneDoubleCreditsHint());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 28, "addCredits.purchaseDialog.paymentMethod"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.visiblePaymentOptions());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isPseOnly());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isBoldOptionSelected("COP") && ctx_r1.boldCopTotalLabel());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isBoldOptionSelected("COP") && ctx_r1.boldQuoteLoading && !ctx_r1.boldCopTotalLabel());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.boldFxUnavailable);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.needsAddCard());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.paymentMethod === "bold");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(33, 30, "addCredits.purchaseDialog.cancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.canSubmit());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loading);
  }
}
function PurchaseCreditsDialogComponent_div_2_mat_spinner_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 71);
  }
}
function PurchaseCreditsDialogComponent_div_2_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "addCredits.purchaseDialog.kyc.startKyc"));
  }
}
function PurchaseCreditsDialogComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 62)(1, "div", 63)(2, "mat-icon", 64);
    \u0275\u0275text(3, "verified_user");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 65)(5, "h3", 66);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 67);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 68);
    \u0275\u0275listener("click", function PurchaseCreditsDialogComponent_div_2_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.startKyc());
    });
    \u0275\u0275template(12, PurchaseCreditsDialogComponent_div_2_mat_spinner_12_Template, 1, 0, "mat-spinner", 69)(13, PurchaseCreditsDialogComponent_div_2_span_13_Template, 3, 3, "span", 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 70);
    \u0275\u0275listener("click", function PurchaseCreditsDialogComponent_div_2_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "addCredits.purchaseDialog.kyc.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 9, "addCredits.purchaseDialog.kyc.description"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 11, "addCredits.purchaseDialog.kyc.close"), " ");
  }
}
var PURCHASE_ERROR_KEYS = {
  stripeNotConfigured: "addCredits.purchaseDialog.errors.stripeNotConfigured",
  payment3dsFailed: "addCredits.purchaseDialog.errors.payment3dsFailed",
  paymentFailedImmediate: "addCredits.purchaseDialog.errors.paymentFailedImmediate",
  duplicateCreditPurchaseQuick: "addCredits.purchaseDialog.errors.duplicate_credit_purchase_quick",
  duplicateCreditPurchaseSameDay: "addCredits.purchaseDialog.errors.duplicate_credit_purchase_same_day",
  creditPurchaseInvalidAmount: "addCredits.purchaseDialog.errors.credit_purchase_invalid_amount",
  boldUnavailable: "addCredits.purchaseDialog.errors.boldUnavailable",
  boldWholeAmount: "addCredits.purchaseDialog.errors.boldWholeAmount",
  boldFxUnavailable: "addCredits.purchaseDialog.errors.boldFxUnavailable",
  firstPurchaseRequiresPse: "addCredits.purchaseDialog.errors.firstPurchaseRequiresPse"
};
var BOLD_QUOTE_DEBOUNCE_MS = 400;
var PurchaseCreditsDialogComponent = class _PurchaseCreditsDialogComponent {
  constructor() {
    this._dialogRef = inject(MatDialogRef);
    this._paymentService = inject(PaymentService);
    this._accountEnv = inject(AccountEnvironmentService);
    this._transloco = inject(TranslocoService);
    this.data = inject(MAT_DIALOG_DATA);
    this.minPurchaseUsd = MIN_CREDIT_PURCHASE_USD;
    this.maxPurchaseUsd = MAX_CREDIT_PURCHASE_USD;
    this.selectedAmount = null;
    this.loading = false;
    this.error = null;
    this.paymentMethod = "stripe";
    this.boldCurrency = "USD";
    this.boldQuote = null;
    this.boldQuoteLoading = false;
    this.boldFxUnavailable = false;
    this.policy = null;
    this.amountExpanded = true;
    this.methodsExpanded = true;
    this.isCustomAmount = false;
    this.customAmountValue = null;
    this.creditAmounts = [49, 50, 100, 150, 200, 250, 500];
    this.kycRequired = false;
  }
  ngOnInit() {
    if (this.data?.card) {
      this.selectedCardId = this.data.card._id;
    }
    this.paymentMethod = this.data?.card ? "stripe" : "bold";
    this._loadPurchasePolicy();
  }
  /**
   * A restricted client has exactly one way to pay, so the dialog switches to it up front instead
   * of letting them pick something the API will reject.
   */
  _loadPurchasePolicy() {
    this._paymentService.getPurchasePolicy().subscribe({
      next: (response) => {
        this.policy = response.data ?? null;
        if (!this.isPseOnly()) {
          return;
        }
        this.paymentMethod = "bold";
        this.boldCurrency = "COP";
        this._loadBoldQuote();
      },
      error: () => {
        this.policy = null;
      }
    });
  }
  /** First purchase from a Colombian client: PSE only, in pesos. */
  isPseOnly() {
    return this.policy?.restricted === true;
  }
  selectPaymentMethod(method) {
    if (this.loading || this.isPseOnly() || this.paymentMethod === method) {
      return;
    }
    this.paymentMethod = method;
    this.error = null;
  }
  /** Every rail this client can pick, in the order they are offered. */
  paymentOptions() {
    if (this.isPseOnly()) {
      return [
        {
          id: "pse",
          logoText: "PSE",
          title: this._transloco.translate("addCredits.purchaseDialog.bold.optionPse"),
          subtitle: this._transloco.translate("addCredits.purchaseDialog.bold.methodsPse")
        }
      ];
    }
    const options = [];
    if (this.data?.card) {
      options.push({
        id: "stripe",
        logoSrc: this.getCardLogo(this.data.card.brand),
        logoAlt: this.data.card.brand,
        title: `\u2022\u2022\u2022\u2022 ${this.data.card.lastFour}`,
        subtitle: this._transloco.translate("addCredits.purchaseDialog.savedCard")
      });
    } else {
      options.push({
        id: "stripe",
        logoText: "Stripe",
        title: this._transloco.translate("addCredits.purchaseDialog.stripe.addCardTitle"),
        subtitle: this._transloco.translate("addCredits.purchaseDialog.stripe.addCardSubtitle")
      });
    }
    options.push({
      id: "bold-usd",
      logoText: "Bold",
      title: this._transloco.translate("addCredits.purchaseDialog.bold.optionUsd"),
      subtitle: this._transloco.translate("addCredits.purchaseDialog.bold.methodsUsd")
    });
    if (!this.boldFxUnavailable) {
      options.push({
        id: "bold-cop",
        logoText: "Bold",
        title: this._transloco.translate("addCredits.purchaseDialog.bold.optionCop"),
        subtitle: this._transloco.translate("addCredits.purchaseDialog.bold.methodsCop")
      });
    }
    return options;
  }
  /** Collapsed, only the chosen rail stays on screen. */
  visiblePaymentOptions() {
    const options = this.paymentOptions();
    if (this.methodsExpanded) {
      return options;
    }
    return options.filter((option) => this.isPaymentOptionSelected(option.id));
  }
  isPaymentOptionSelected(id) {
    if (id === "pse") {
      return true;
    }
    if (id === "stripe") {
      return this.paymentMethod === "stripe";
    }
    return this.isBoldOptionSelected(id === "bold-cop" ? "COP" : "USD");
  }
  /** A lone option has nothing to fold away, so it never offers the toggle. */
  canCollapsePaymentOptions() {
    return this.paymentOptions().length > 1;
  }
  selectPaymentOption(id) {
    if (this.loading) {
      return;
    }
    if (id === "stripe") {
      this.selectPaymentMethod("stripe");
    } else if (id !== "pse") {
      this.selectBoldOption(id === "bold-cop" ? "COP" : "USD");
    }
    this.methodsExpanded = false;
  }
  expandPaymentOptions() {
    if (this.loading || !this.canCollapsePaymentOptions()) {
      return;
    }
    this.methodsExpanded = true;
  }
  /**
   * Bold decides the rails from the checkout currency, so picking an option is picking a currency.
   * @param currency USD (card only) or COP (card, PSE, Nequi, Bancolombia).
   */
  selectBoldOption(currency) {
    if (this.loading || this.paymentMethod === "bold" && this.boldCurrency === currency) {
      return;
    }
    if (this.isPseOnly() && currency !== "COP") {
      return;
    }
    this.paymentMethod = "bold";
    this.boldCurrency = currency;
    this.error = null;
    this._scheduleBoldQuote();
  }
  isBoldOptionSelected(currency) {
    return this.paymentMethod === "bold" && this.boldCurrency === currency;
  }
  /** Peso total formatted the way Colombian customers expect (304.900 COP). */
  boldCopTotalLabel() {
    if (!this.boldQuote || this.boldQuote.currency !== "COP") {
      return "";
    }
    return `${new Intl.NumberFormat("es-CO").format(this.boldQuote.total)} COP`;
  }
  boldExchangeRateLabel() {
    if (!this.boldQuote || this.boldQuote.currency !== "COP") {
      return "";
    }
    return new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 }).format(this.boldQuote.exchangeRate);
  }
  _scheduleBoldQuote() {
    clearTimeout(this._quoteTimer);
    if (this.boldCurrency !== "COP" || this.paymentMethod !== "bold") {
      this.boldQuote = null;
      return;
    }
    this._quoteTimer = setTimeout(() => this._loadBoldQuote(), BOLD_QUOTE_DEBOUNCE_MS);
  }
  _loadBoldQuote() {
    if (!this.isValidAmount()) {
      this.boldQuote = null;
      return;
    }
    this.boldQuoteLoading = true;
    this._paymentService.getBoldQuote(this.selectedAmount, "COP").subscribe({
      next: (response) => {
        this.boldQuoteLoading = false;
        this.boldQuote = response.data ?? null;
        this.boldFxUnavailable = false;
      },
      error: (err) => {
        this.boldQuoteLoading = false;
        this.boldQuote = null;
        const slug = `${err?.error?.message ?? ""}`;
        if (!slug.includes("bold_fx_unavailable")) {
          return;
        }
        this.boldFxUnavailable = true;
        this.boldCurrency = "USD";
      }
    });
  }
  showBringBackCreditsHint() {
    const offer = this.data?.bringBackOffer;
    if (!offer?.eligible || this.loading) {
      return false;
    }
    const active = this.isCustomAmount ? Number(this.customAmountValue) : this.selectedAmount;
    return Number.isFinite(active) && active >= this.minPurchaseUsd;
  }
  bringBackReceivedAmount() {
    const multiplier = this.data?.bringBackOffer?.multiplier ?? 2;
    const active = this.isCustomAmount ? Number(this.customAmountValue) : this.selectedAmount;
    return Math.round(active * multiplier);
  }
  showWeekOneDoubleCreditsHint() {
    if (this.showBringBackCreditsHint()) {
      return false;
    }
    const p = this.data?.promotion;
    if (!p?.eligible || this.loading) {
      return false;
    }
    const min = p.minPurchaseUsd ?? this.minPurchaseUsd;
    const active = this._activePurchaseUsd();
    return Number.isFinite(active) && active >= min;
  }
  /** Pay amount currently in the dialog, whether a preset or a typed custom value. */
  weekOneDoublePayAmount() {
    return this._activePurchaseUsd();
  }
  /** Purchase plus the matched bonus, respecting the server-side cap. */
  weekOneDoubleReceivedAmount() {
    const active = this._activePurchaseUsd();
    const cap = this.data?.promotion?.maxBonusUsd ?? this.maxPurchaseUsd;
    const bonus = Math.min(active, cap);
    return active + bonus;
  }
  _activePurchaseUsd() {
    if (this.isCustomAmount) {
      return Number(this.customAmountValue);
    }
    return this.selectedAmount ?? Number.NaN;
  }
  hasSelectedAmount() {
    return Number.isFinite(this._activePurchaseUsd());
  }
  selectPresetAmount(amount) {
    this.isCustomAmount = false;
    this.customAmountValue = null;
    this.selectedAmount = amount;
    this.amountExpanded = false;
    this._scheduleBoldQuote();
  }
  expandAmounts() {
    if (this.loading) {
      return;
    }
    this.amountExpanded = true;
  }
  /** Folds a typed amount away once it is usable, matching what picking a preset does. */
  onCustomAmountCommitted() {
    if (!this.isValidAmount()) {
      return;
    }
    this.amountExpanded = false;
  }
  toggleCustomAmount() {
    this.isCustomAmount = !this.isCustomAmount;
    if (this.isCustomAmount) {
      this.customAmountValue = this.selectedAmount != null && this.selectedAmount >= MIN_CREDIT_PURCHASE_USD ? this.selectedAmount : null;
      this.selectedAmount = this.customAmountValue;
    }
    this._scheduleBoldQuote();
  }
  onCustomAmountChange(value) {
    this.customAmountValue = value;
    this.selectedAmount = value || null;
    this._scheduleBoldQuote();
  }
  isValidAmount() {
    const amount = this._activePurchaseUsd();
    const inRange = Number.isFinite(amount) && amount >= MIN_CREDIT_PURCHASE_USD && amount <= MAX_CREDIT_PURCHASE_USD;
    if (!inRange) {
      return false;
    }
    return this.paymentMethod !== "bold" || Number.isInteger(amount);
  }
  /** Stripe is selected but this client has no saved card yet. */
  needsAddCard() {
    return this.paymentMethod === "stripe" && !this.data?.card;
  }
  canSubmit() {
    if (this.loading) {
      return false;
    }
    if (this.needsAddCard()) {
      return true;
    }
    if (!this.isValidAmount()) {
      return false;
    }
    return this.paymentMethod === "bold" || Boolean(this.selectedCardId);
  }
  close() {
    this._dialogRef.close();
  }
  startKyc() {
    this.loading = true;
    if (this._accountEnv.kybOnboardingEnabled() && !this._accountEnv.isLegacyKycClient()) {
      this._paymentService.resumeKYB({ origin: environment.kycBaseUrl }).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.data?.verifyUrl) {
            window.open(response.data.verifyUrl, "_blank", "noopener,noreferrer");
            this._dialogRef.close();
          }
        },
        error: (err) => {
          const code = String(err?.error?.message || err?.error?.code || "");
          if (err?.status === 503 || code.includes("verifik_kyb_project_not_configured")) {
            this._startLegacyKyc();
            return;
          }
          this.loading = false;
          this.error = this._transloco.translate("addCredits.purchaseDialog.errors.kycVerificationStartFailed");
        }
      });
      return;
    }
    this._startLegacyKyc();
  }
  _startLegacyKyc() {
    this._paymentService.resumeKYC().subscribe({
      next: (response) => {
        this.loading = false;
        if (response.data?.alreadyCompleted || !response.data?.path && response.data?.canRecharge === true) {
          this._dialogRef.close({ alreadyCompleted: true });
          return;
        }
        if (response.data?.path && environment.kycBaseUrl) {
          const kycUrl = `${environment.kycBaseUrl}${response.data.path}`;
          window.open(kycUrl, "_blank", "noopener,noreferrer");
          this._dialogRef.close();
        }
      },
      error: () => {
        this.loading = false;
        this.error = this._transloco.translate("addCredits.purchaseDialog.errors.kycVerificationStartFailed");
      }
    });
  }
  getCardLogo(brand) {
    const logos = {
      visa: "https://cdn.verifik.co/assets/billing-svg/VisaLogo.svg",
      mastercard: "https://cdn.verifik.co/assets/billing-svg/MasterCardLogo.svg",
      amex: "https://cdn.verifik.co/assets/billing-svg/AmericanExpressLogo.svg"
    };
    return logos[brand?.toLowerCase()] || "";
  }
  _translatePurchaseError(key) {
    return this._transloco.translate(PURCHASE_ERROR_KEYS[key]);
  }
  /** Maps `/v2/credits/purchase` API error bodies to localized text. */
  _purchaseCreditsApiError(err) {
    const slug = `${err?.error?.message ?? ""}`;
    if (slug.includes("duplicate_credit_purchase_quick")) {
      return this._translatePurchaseError("duplicateCreditPurchaseQuick");
    }
    if (slug.includes("duplicate_credit_purchase_same_day")) {
      return this._translatePurchaseError("duplicateCreditPurchaseSameDay");
    }
    if (slug.includes("credit_purchase_invalid_amount")) {
      return this._translatePurchaseError("creditPurchaseInvalidAmount");
    }
    if (slug.includes("bold_amount_must_be_whole")) {
      return this._translatePurchaseError("boldWholeAmount");
    }
    if (slug.includes("bold_fx_unavailable")) {
      return this._translatePurchaseError("boldFxUnavailable");
    }
    if (slug.includes("first_purchase_requires_pse")) {
      return this._translatePurchaseError("firstPurchaseRequiresPse");
    }
    if (slug.includes("bold_pse_amount_out_of_range")) {
      return this._translatePurchaseError("creditPurchaseInvalidAmount");
    }
    if (slug.includes("bold_not_configured") || slug.includes("bold_voucher_lookup_failed") || slug.includes("bold_payment_link")) {
      return this._translatePurchaseError("boldUnavailable");
    }
    const raw = slug.trim();
    return raw || this._transloco.translate("addCredits.purchaseDialog.errors.purchaseFailed");
  }
  /**
   * Completes Stripe 3DS and confirms the credit purchase on the API.
   */
  _completeStripe3ds(clientSecret, paymentIntentId, stripePublishableKey) {
    return __async(this, null, function* () {
      try {
        const stripe = yield loadStripe(stripePublishableKey);
        if (!stripe) {
          this.loading = false;
          this.error = this._translatePurchaseError("stripeNotConfigured");
          return;
        }
        const { error, paymentIntent } = yield stripe.confirmCardPayment(clientSecret);
        if (error) {
          this.loading = false;
          this.error = error.message || this._translatePurchaseError("payment3dsFailed");
          return;
        }
        if (paymentIntent?.status !== "succeeded") {
          this.loading = false;
          this.error = this._translatePurchaseError("payment3dsFailed");
          return;
        }
        this._paymentService.confirmCreditPurchase(paymentIntentId).subscribe({
          next: () => {
            this.loading = false;
            this._dialogRef.close("success");
          },
          error: (err) => {
            this.loading = false;
            this.error = err.error?.message || this._translatePurchaseError("payment3dsFailed");
          }
        });
      } catch {
        this.loading = false;
        this.error = this._translatePurchaseError("payment3dsFailed");
      }
    });
  }
  /**
   * True when the API rejected the purchase because the client still needs KYC/approval.
   */
  _isKycRequiredError(err) {
    return err.error?.code === "client_cannot_recharge_needs_kyc" || Boolean(err.error?.message?.includes("kyc"));
  }
  /**
   * Hands the order to Bold's gateway. Bold navigates to `/add-credits?bold-order-id=...` when the
   * customer finishes, where {@link AddCreditsComponent} reconciles it, so this dialog closes as
   * soon as the gateway is open.
   */
  _purchaseWithBold() {
    this.loading = true;
    this.error = null;
    this._paymentService.createBoldCheckout({
      amount: this.selectedAmount,
      currency: this.boldCurrency,
      origin: "smart_agent",
      returnPath: "/add-credits"
    }).subscribe({
      next: (response) => void this._openBoldCheckout(response.data),
      error: (err) => {
        this.loading = false;
        if (this._isKycRequiredError(err)) {
          this.kycRequired = true;
          this.error = null;
          return;
        }
        this.error = this._purchaseCreditsApiError(err);
      }
    });
  }
  /**
   * A PSE-only order is a hosted link the browser navigates to; everything else opens Bold's
   * embedded modal, whose library is only fetched at that point.
   */
  _openBoldCheckout(config) {
    return __async(this, null, function* () {
      try {
        if (config.mode === "redirect") {
          this._paymentService.redirectToBoldCheckout(config);
          return;
        }
        yield this._paymentService.loadBoldCheckoutScript();
        this._paymentService.openBoldCheckout(config);
      } catch {
        this.loading = false;
        this.error = this._translatePurchaseError("boldUnavailable");
        return;
      }
      this.loading = false;
      this._dialogRef.close("bold-checkout-opened");
    });
  }
  /** Same Stripe Checkout setup as the page Add Card button. */
  _startAddCard() {
    this.loading = true;
    this.error = null;
    this._paymentService.createStripeCard().subscribe({
      next: () => {
      },
      error: () => {
        this.loading = false;
        this.error = this._transloco.translate("addCredits.purchaseDialog.errors.purchaseFailed");
      }
    });
  }
  purchase() {
    if (this.needsAddCard()) {
      this._startAddCard();
      return;
    }
    if (this.paymentMethod === "bold") {
      if (!Number.isInteger(this.selectedAmount)) {
        this.error = this._translatePurchaseError("boldWholeAmount");
        return;
      }
      this._purchaseWithBold();
      return;
    }
    if (!this.selectedCardId) {
      this.error = this._transloco.translate("addCredits.purchaseDialog.errors.selectPaymentMethod");
      return;
    }
    if (!this.isValidAmount()) {
      this.error = this._transloco.translate("addCredits.purchaseDialog.errors.amountOutOfRange", {
        minUsd: `$${MIN_CREDIT_PURCHASE_USD}`,
        maxUsd: `$${MAX_CREDIT_PURCHASE_USD.toLocaleString(void 0, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })}`
      });
      return;
    }
    this.loading = true;
    this.error = null;
    this._paymentService.purchaseCredits({
      amount: this.selectedAmount,
      cardId: this.selectedCardId,
      currency: "USD",
      origin: "smart_agent"
    }).subscribe({
      next: (response) => {
        const data = response.data;
        if (!data) {
          this.loading = false;
          this.error = this._transloco.translate("addCredits.purchaseDialog.errors.purchaseFailed");
          return;
        }
        if (isThreeDSCreditPurchase(data)) {
          const { clientSecret, paymentIntentId, stripePublishableKey } = data;
          if (!clientSecret || !paymentIntentId || !stripePublishableKey) {
            this.loading = false;
            this.error = this._translatePurchaseError("stripeNotConfigured");
            return;
          }
          void this._completeStripe3ds(clientSecret, paymentIntentId, stripePublishableKey);
          return;
        }
        const tx = data;
        if (tx.status === "failed") {
          this.loading = false;
          this.error = this._translatePurchaseError("paymentFailedImmediate");
          return;
        }
        if (tx.status === "pending") {
          this.loading = false;
          this.error = this._transloco.translate("addCredits.purchaseDialog.errors.paymentPendingVerification");
          setTimeout(() => {
            this._dialogRef.close("success");
          }, 2e3);
          return;
        }
        this.loading = false;
        this._dialogRef.close("success");
      },
      error: (err) => {
        this.loading = false;
        if (this._isKycRequiredError(err)) {
          this.kycRequired = true;
          this.error = null;
          return;
        }
        this.error = this._purchaseCreditsApiError(err);
      }
    });
  }
  static {
    this.\u0275fac = function PurchaseCreditsDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseCreditsDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseCreditsDialogComponent, selectors: [["app-purchase-credits-dialog"]], decls: 3, vars: 2, consts: [[1, "purchase-credits-dialog-card", "flex", "w-full", "flex-col", "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xl", "dark:border-zinc-800", "dark:bg-zinc-900"], [4, "ngIf"], ["class", "flex flex-col items-center px-6 py-10 text-center md:py-12", 4, "ngIf"], [1, "purchase-credits-dialog-header", "shrink-0", "border-b", "border-zinc-200/85", "px-5", "py-5", "dark:border-zinc-800", "md:p-6"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "purchase-credits-dialog-lead", "mt-1.5", "text-sm", "leading-6", "text-zinc-500", "dark:text-zinc-400"], [1, "purchase-credits-dialog-content", "!flex", "!flex-col", "!gap-6", "px-5", "py-6", "dark:text-zinc-100", "md:p-6"], ["class", "flex gap-3 rounded-xl border border-rose-200/90 bg-rose-50/90 px-4 py-3 text-sm dark:border-rose-900/60 dark:bg-rose-950/40", "role", "alert", 4, "ngIf"], [1, "flex", "flex-col", "gap-3"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], ["type", "button", "class", "flex min-h-[2.75rem] items-center justify-between gap-3 rounded-xl border-2 border-zinc-900 bg-zinc-50/80 px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:opacity-50 dark:border-zinc-100 dark:bg-zinc-800/60 dark:focus-visible:ring-zinc-100", 3, "disabled", "click", 4, "ngIf"], ["class", "flex gap-3 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-3 text-sm dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900", 4, "ngIf"], ["class", "flex gap-3 rounded-xl border border-emerald-200/90 bg-emerald-50/90 px-4 py-3 text-sm dark:border-emerald-900/60 dark:bg-emerald-950/40", 4, "ngIf"], [1, "flex", "flex-col", "gap-2"], ["type", "button", "class", "flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:opacity-50 dark:focus-visible:ring-zinc-100", 3, "ngClass", "disabled", "click", 4, "ngFor", "ngForOf"], ["class", "text-xs leading-relaxed tabular-nums text-zinc-500 dark:text-zinc-400", 4, "ngIf"], ["class", "text-xs leading-relaxed text-zinc-500 dark:text-zinc-400", 4, "ngIf"], ["class", "text-xs leading-relaxed text-rose-600 dark:text-rose-400", 4, "ngIf"], [1, "purchase-credits-dialog-footer", "flex", "shrink-0", "flex-col-reverse", "gap-2", "border-t", "border-zinc-200/85", "bg-zinc-50/70", "px-5", "py-4", "dark:border-zinc-800", "dark:bg-zinc-950/60", "sm:flex-row", "sm:justify-end", "sm:gap-3", "md:px-6"], ["type", "button", 1, "inline-flex", "min-h-11", "w-full", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-sm", "font-medium", "text-zinc-700", "transition", "hover:bg-zinc-50", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:opacity-50", "sm:w-auto", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100", 3, "click", "disabled"], ["type", "button", 1, "inline-flex", "min-h-11", "w-full", "shrink-0", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-900", "px-5", "text-sm", "font-semibold", "text-white", "shadow-xs", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "disabled:cursor-not-allowed", "disabled:opacity-50", "sm:w-auto", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "click", "disabled"], ["diameter", "18", "class", "inline-block", 4, "ngIf"], ["role", "alert", 1, "flex", "gap-3", "rounded-xl", "border", "border-rose-200/90", "bg-rose-50/90", "px-4", "py-3", "text-sm", "dark:border-rose-900/60", "dark:bg-rose-950/40"], ["aria-hidden", "true", 1, "shrink-0", "text-rose-600", "dark:text-rose-400", 2, "font-size", "20px", "width", "20px", "height", "20px"], [1, "m-0", "flex-1", "leading-relaxed", "text-rose-950", "dark:text-rose-100"], ["type", "button", 1, "flex", "min-h-[2.75rem]", "items-center", "justify-between", "gap-3", "rounded-xl", "border-2", "border-zinc-900", "bg-zinc-50/80", "px-4", "py-3", "text-left", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:opacity-50", "dark:border-zinc-100", "dark:bg-zinc-800/60", "dark:focus-visible:ring-zinc-100", 3, "click", "disabled"], [1, "text-base", "font-bold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "inline-flex", "items-center", "gap-1", "text-xs", "font-semibold", "text-zinc-600", "dark:text-zinc-300"], ["aria-hidden", "true", 2, "width", "18px", "height", "18px", "font-size", "18px"], [1, "grid", "grid-cols-2", "gap-2", "sm:grid-cols-3"], ["type", "button", "class", "flex h-11 min-h-[2.75rem] items-center justify-center rounded-xl border text-base font-semibold tabular-nums transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1 disabled:opacity-50 dark:focus-visible:ring-zinc-100", 3, "ngClass", "disabled", "click", 4, "ngFor", "ngForOf"], [1, "flex", "flex-col", "gap-2", "pt-1"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "self-start", "rounded-lg", "px-1", "py-0.5", "text-sm", "font-medium", "text-indigo-700", "transition", "hover:text-indigo-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-indigo-600", "disabled:opacity-50", "dark:text-indigo-300", "dark:hover:text-indigo-200", 3, "click", "disabled"], ["aria-hidden", "true", 1, "text-lg", 2, "width", "18px", "height", "18px"], ["class", "flex items-center gap-3 rounded-xl border border-zinc-200/90 bg-zinc-50/80 px-4 py-3 transition focus-within:border-zinc-900 focus-within:ring-2 focus-within:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950/70 dark:focus-within:border-zinc-400", 4, "ngIf"], [1, "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "flex", "h-11", "min-h-[2.75rem]", "items-center", "justify-center", "rounded-xl", "border", "text-base", "font-semibold", "tabular-nums", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-1", "disabled:opacity-50", "dark:focus-visible:ring-zinc-100", 3, "click", "ngClass", "disabled"], [1, "flex", "items-center", "gap-3", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50/80", "px-4", "py-3", "transition", "focus-within:border-zinc-900", "focus-within:ring-2", "focus-within:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950/70", "dark:focus-within:border-zinc-400"], [1, "text-lg", "font-semibold", "text-zinc-500", "dark:text-zinc-400"], ["type", "number", 1, "min-w-0", "flex-1", "border-0", "bg-transparent", "text-lg", "font-semibold", "tabular-nums", "text-zinc-900", "outline-none", "dark:text-white", "dark:[color-scheme:dark]", 3, "ngModelChange", "blur", "keydown.enter", "ngModel", "min", "max", "disabled"], [1, "flex", "gap-3", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-4", "py-3", "text-sm", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], ["aria-hidden", "true", 1, "shrink-0", "text-indigo-700", "dark:text-indigo-400", 2, "width", "22px", "height", "22px", "font-size", "22px"], [1, "m-0", "flex-1", "leading-relaxed", "tabular-nums", "text-zinc-800", "dark:text-zinc-100"], [1, "flex", "gap-3", "rounded-xl", "border", "border-emerald-200/90", "bg-emerald-50/90", "px-4", "py-3", "text-sm", "dark:border-emerald-900/60", "dark:bg-emerald-950/40"], ["aria-hidden", "true", 1, "shrink-0", "text-emerald-700", "dark:text-emerald-400", 2, "width", "22px", "height", "22px", "font-size", "22px"], [1, "m-0", "flex-1", "leading-relaxed", "tabular-nums", "text-emerald-950", "dark:text-emerald-100"], ["type", "button", 1, "flex", "items-center", "gap-3", "rounded-xl", "border", "px-4", "py-3", "text-left", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:opacity-50", "dark:focus-visible:ring-zinc-100", 3, "click", "ngClass", "disabled"], [1, "flex", "h-10", "w-[4.75rem]", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2", "text-sm", "font-bold", "tracking-tight", "text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white"], ["class", "max-h-[1.125rem] w-auto max-w-full object-contain", 3, "src", "alt", 4, "ngIf"], [1, "min-w-0", "flex-1"], [1, "block", "truncate", "font-semibold", "leading-snug", "text-zinc-900", "dark:text-zinc-100"], [1, "block", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["class", "inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300", 4, "ngIf"], [1, "max-h-[1.125rem]", "w-auto", "max-w-full", "object-contain", 3, "src", "alt"], [1, "inline-flex", "shrink-0", "items-center", "gap-1", "text-xs", "font-semibold", "text-zinc-600", "dark:text-zinc-300"], [1, "m-0", "flex-1", "leading-relaxed", "text-zinc-700", "dark:text-zinc-200"], [1, "text-xs", "leading-relaxed", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "text-xs", "leading-relaxed", "text-rose-600", "dark:text-rose-400"], ["diameter", "18", 1, "inline-block"], ["class", "rounded-md bg-white/15 px-2 py-0.5 text-xs font-semibold tabular-nums text-white dark:bg-zinc-900/15 dark:text-zinc-900", 4, "ngIf"], [1, "rounded-md", "bg-white/15", "px-2", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-white", "dark:bg-zinc-900/15", "dark:text-zinc-900"], [1, "flex", "flex-col", "items-center", "px-6", "py-10", "text-center", "md:py-12"], [1, "mb-6", "flex", "h-[5.25rem]", "w-[5.25rem]", "items-center", "justify-center", "rounded-full", "border", "border-zinc-200/80", "bg-zinc-100", "ring-[12px]", "ring-zinc-100/70", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:ring-zinc-900/70"], ["aria-hidden", "true", 1, "text-zinc-700", "dark:text-zinc-200", 2, "width", "48px", "height", "48px", "font-size", "48px"], [1, "mx-auto", "flex", "max-w-sm", "flex-col", "items-center", "gap-4"], [1, "text-lg", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "text-sm", "leading-6", "text-zinc-600", "dark:text-zinc-400"], ["type", "button", 1, "mt-1", "inline-flex", "min-h-11", "w-full", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-900", "px-5", "text-sm", "font-semibold", "text-white", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "click", "disabled"], ["diameter", "20", "class", "inline-block", 4, "ngIf"], ["type", "button", 1, "inline-flex", "min-h-10", "items-center", "justify-center", "rounded-xl", "px-4", "text-sm", "font-medium", "text-zinc-600", "transition", "hover:bg-zinc-100", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click", "disabled"], ["diameter", "20", 1, "inline-block"]], template: function PurchaseCreditsDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, PurchaseCreditsDialogComponent_ng_container_1_Template, 38, 32, "ng-container", 1)(2, PurchaseCreditsDialogComponent_div_2_Template, 17, 13, "div", 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.kycRequired);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.kycRequired);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      DecimalPipe,
      FormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      MinValidator,
      MaxValidator,
      NgModel,
      MatDialogModule,
      MatDialogContent,
      MatButtonModule,
      MatIconModule,
      MatIcon,
      TranslocoModule,
      TranslocoPipe,
      MatProgressSpinnerModule,
      MatProgressSpinner
    ], styles: ["/* src/app/modules/add-credits/purchase-credits-dialog/purchase-credits-dialog.component.scss */\n.purchase-credits-dialog-panel.cdk-overlay-pane {\n  max-width: min(500px, 94vw);\n  max-height: calc(100vh - 1.5rem);\n  max-height: calc(100dvh - 1.5rem);\n}\n.purchase-credits-dialog-panel .mat-mdc-dialog-container {\n  padding: 0 !important;\n  overflow: hidden;\n  display: flex;\n  max-height: inherit;\n  --mdc-dialog-container-color: transparent;\n  --mdc-dialog-container-elevation: none;\n}\n.purchase-credits-dialog-panel .mat-mdc-dialog-surface {\n  background-color: transparent !important;\n  box-shadow: none !important;\n  display: flex;\n  flex: 1 1 auto;\n  min-height: 0;\n  max-height: inherit;\n  overflow: hidden;\n}\n.purchase-credits-dialog-panel .purchase-credits-dialog-card {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  max-height: calc(100vh - 1.5rem);\n  max-height: calc(100dvh - 1.5rem);\n  width: 100%;\n}\n.purchase-credits-dialog-panel .mat-mdc-dialog-content.purchase-credits-dialog-content {\n  flex: 1 1 auto;\n  min-height: 0;\n  max-height: none !important;\n  overflow-y: auto !important;\n  overscroll-behavior: contain;\n  -webkit-overflow-scrolling: touch;\n}\n.dark .purchase-credits-dialog-panel .mat-mdc-dialog-container {\n  --mdc-dialog-container-color: transparent;\n}\n.dark .purchase-credits-dialog-panel .mat-mdc-dialog-surface {\n  background-color: transparent !important;\n}\n@media (max-height: 720px) {\n  .purchase-credits-dialog-panel .purchase-credits-dialog-lead {\n    display: none;\n  }\n  .purchase-credits-dialog-panel .purchase-credits-dialog-header,\n  .purchase-credits-dialog-panel .purchase-credits-dialog-footer {\n    padding-top: 0.875rem;\n    padding-bottom: 0.875rem;\n  }\n  .purchase-credits-dialog-panel .mat-mdc-dialog-content.purchase-credits-dialog-content {\n    gap: 1rem;\n    padding-top: 1rem;\n    padding-bottom: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .purchase-credits-dialog-panel.cdk-overlay-pane {\n    max-width: calc(100vw - 1rem);\n  }\n}\n.mat-mdc-raised-button mat-spinner,\n.mat-mdc-raised-button mat-progress-spinner,\n.mat-mdc-unelevated-button mat-spinner,\n.mat-mdc-unelevated-button mat-progress-spinner,\n.mat-mdc-outlined-button mat-spinner,\n.mat-mdc-outlined-button mat-progress-spinner,\n.mat-mdc-button mat-spinner,\n.mat-mdc-button mat-progress-spinner {\n  display: inline-block;\n  vertical-align: middle;\n}\n/*# sourceMappingURL=purchase-credits-dialog.component.css.map */\n"], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseCreditsDialogComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-credits-dialog", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatDialogModule,
      MatButtonModule,
      MatIconModule,
      TranslocoModule,
      MatProgressSpinnerModule
    ], encapsulation: ViewEncapsulation.None, template: `<div
    class="purchase-credits-dialog-card flex w-full flex-col overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
>
    <!-- Normal Purchase Flow -->
    <ng-container *ngIf="!kycRequired">
        <header
            class="purchase-credits-dialog-header shrink-0 border-b border-zinc-200/85 px-5 py-5 dark:border-zinc-800 md:p-6"
        >
            <h2 class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                {{ 'addCredits.purchaseDialog.title' | transloco }}
            </h2>
            <p class="purchase-credits-dialog-lead mt-1.5 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                {{ 'addCredits.hero.subtitle' | transloco }}
            </p>
        </header>

        <mat-dialog-content
            class="purchase-credits-dialog-content !flex !flex-col !gap-6 px-5 py-6 dark:text-zinc-100 md:p-6"
        >
            <!-- Notice (payment guardrails, declines, etc.) -->
            <div
                *ngIf="error"
                class="flex gap-3 rounded-xl border border-rose-200/90 bg-rose-50/90 px-4 py-3 text-sm dark:border-rose-900/60 dark:bg-rose-950/40"
                role="alert"
            >
                <mat-icon
                    class="shrink-0 text-rose-600 dark:text-rose-400"
                    style="font-size: 20px; width: 20px; height: 20px"
                    aria-hidden="true"
                    >error_outline</mat-icon
                >
                <p class="m-0 flex-1 leading-relaxed text-rose-950 dark:text-rose-100">{{ error }}</p>
            </div>

            <!-- Amount Selection Section -->
            <section class="flex flex-col gap-3">
                <label class="text-sm font-semibold text-zinc-900 dark:text-white">
                    {{ 'addCredits.purchaseDialog.selectAmount' | transloco }}
                </label>

                <!-- Collapsed: the chosen amount, one tap from the full grid again. -->
                <button
                    *ngIf="!amountExpanded && hasSelectedAmount()"
                    type="button"
                    class="flex min-h-[2.75rem] items-center justify-between gap-3 rounded-xl border-2 border-zinc-900 bg-zinc-50/80 px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:opacity-50 dark:border-zinc-100 dark:bg-zinc-800/60 dark:focus-visible:ring-zinc-100"
                    (click)="expandAmounts()"
                    [disabled]="loading"
                >
                    <span class="text-base font-bold tabular-nums text-zinc-900 dark:text-white">
                        \${{ selectedAmount }}
                    </span>
                    <span
                        class="inline-flex items-center gap-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300"
                    >
                        {{ 'addCredits.purchaseDialog.change' | transloco }}
                        <mat-icon style="width: 18px; height: 18px; font-size: 18px" aria-hidden="true"
                            >expand_more</mat-icon
                        >
                    </span>
                </button>

                <ng-container *ngIf="amountExpanded">
                    <!-- Obsidian Amount Selector Chips -->
                    <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        <button
                            *ngFor="let amount of creditAmounts"
                            type="button"
                            class="flex h-11 min-h-[2.75rem] items-center justify-center rounded-xl border text-base font-semibold tabular-nums transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1 disabled:opacity-50 dark:focus-visible:ring-zinc-100"
                            [ngClass]="{
                                'border-zinc-900 bg-zinc-900 text-white shadow-xs dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900':
                                    selectedAmount === amount && !isCustomAmount,
                                'border-zinc-200/90 bg-white text-zinc-900 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-zinc-800/70':
                                    selectedAmount !== amount || isCustomAmount,
                            }"
                            (click)="selectPresetAmount(amount)"
                            [disabled]="loading"
                        >
                            <span>\${{ amount }}</span>
                        </button>
                    </div>

                    <div class="flex flex-col gap-2 pt-1">
                        <button
                            type="button"
                            class="inline-flex items-center gap-1.5 self-start rounded-lg px-1 py-0.5 text-sm font-medium text-indigo-700 transition hover:text-indigo-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:opacity-50 dark:text-indigo-300 dark:hover:text-indigo-200"
                            [class.font-semibold]="isCustomAmount"
                            (click)="toggleCustomAmount()"
                            [disabled]="loading"
                        >
                            <mat-icon class="text-lg" style="width: 18px; height: 18px" aria-hidden="true"
                                >edit</mat-icon
                            >
                            <span>{{ 'addCredits.purchaseDialog.customAmount' | transloco }}</span>
                        </button>

                        <div
                            *ngIf="isCustomAmount"
                            class="flex items-center gap-3 rounded-xl border border-zinc-200/90 bg-zinc-50/80 px-4 py-3 transition focus-within:border-zinc-900 focus-within:ring-2 focus-within:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950/70 dark:focus-within:border-zinc-400"
                        >
                            <span class="text-lg font-semibold text-zinc-500 dark:text-zinc-400">$</span>
                            <input
                                type="number"
                                class="min-w-0 flex-1 border-0 bg-transparent text-lg font-semibold tabular-nums text-zinc-900 outline-none dark:text-white dark:[color-scheme:dark]"
                                [(ngModel)]="customAmountValue"
                                (ngModelChange)="onCustomAmountChange($event)"
                                (blur)="onCustomAmountCommitted()"
                                (keydown.enter)="onCustomAmountCommitted()"
                                [attr.placeholder]="minPurchaseUsd"
                                [min]="minPurchaseUsd"
                                [max]="maxPurchaseUsd"
                                [disabled]="loading"
                            />
                        </div>
                    </div>

                    <p class="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                        {{ 'addCredits.purchaseDialog.minimum' | transloco }} \xB7
                        {{ 'addCredits.purchaseDialog.maximum' | transloco }}
                        \${{ maxPurchaseUsd | number: '1.0-0' }}
                    </p>
                </ng-container>

                <!-- Bring-Back Credits Hint (Indigo/Blue Enterprise Gradient) -->
                <div
                    *ngIf="showBringBackCreditsHint()"
                    class="flex gap-3 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-3 text-sm dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
                >
                    <mat-icon
                        class="shrink-0 text-indigo-700 dark:text-indigo-400"
                        style="width: 22px; height: 22px; font-size: 22px"
                        aria-hidden="true"
                        >celebration</mat-icon
                    >
                    <p class="m-0 flex-1 leading-relaxed tabular-nums text-zinc-800 dark:text-zinc-100">
                        {{
                            'addCredits.promo.bringBack.dialogMultiplied'
                                | transloco
                                    : {
                                          payUsd: '$' + selectedAmount,
                                          receivedUsd: '$' + bringBackReceivedAmount(),
                                          multiplier: data?.bringBackOffer?.multiplier || 2,
                                      }
                        }}
                    </p>
                </div>

                <!-- Week-One Double Credits Hint (Emerald) -->
                <div
                    *ngIf="showWeekOneDoubleCreditsHint()"
                    class="flex gap-3 rounded-xl border border-emerald-200/90 bg-emerald-50/90 px-4 py-3 text-sm dark:border-emerald-900/60 dark:bg-emerald-950/40"
                >
                    <mat-icon
                        class="shrink-0 text-emerald-700 dark:text-emerald-400"
                        style="width: 22px; height: 22px; font-size: 22px"
                        aria-hidden="true"
                        >celebration</mat-icon
                    >
                    <p class="m-0 flex-1 leading-relaxed tabular-nums text-emerald-950 dark:text-emerald-100">
                        {{
                            'addCredits.promo.weekOneUsd50.dialogDouble'
                                | transloco
                                    : {
                                          payUsd: '$' + weekOneDoublePayAmount(),
                                          receivedUsd: '$' + weekOneDoubleReceivedAmount(),
                                      }
                        }}
                    </p>
                </div>
            </section>

            <!-- Payment Method Selection -->
            <section class="flex flex-col gap-3">
                <label class="text-sm font-semibold text-zinc-900 dark:text-white">
                    {{ 'addCredits.purchaseDialog.paymentMethod' | transloco }}
                </label>

                <div class="flex flex-col gap-2">
                    <button
                        *ngFor="let option of visiblePaymentOptions()"
                        type="button"
                        class="flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:opacity-50 dark:focus-visible:ring-zinc-100"
                        [ngClass]="{
                            'border-2 border-zinc-900 bg-zinc-50/80 dark:border-zinc-100 dark:bg-zinc-800/60':
                                isPaymentOptionSelected(option.id),
                            'border-zinc-200/90 bg-white hover:border-zinc-400 hover:bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-600':
                                !isPaymentOptionSelected(option.id),
                        }"
                        (click)="methodsExpanded ? selectPaymentOption(option.id) : expandPaymentOptions()"
                        [disabled]="loading"
                    >
                        <div
                            class="flex h-10 w-[4.75rem] shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-white px-2 text-sm font-bold tracking-tight text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                        >
                            <img
                                *ngIf="option.logoSrc"
                                [src]="option.logoSrc"
                                [alt]="option.logoAlt"
                                class="max-h-[1.125rem] w-auto max-w-full object-contain"
                            />
                            <span *ngIf="!option.logoSrc">{{ option.logoText }}</span>
                        </div>

                        <div class="min-w-0 flex-1">
                            <span class="block truncate font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
                                {{ option.title }}
                            </span>
                            <span class="block text-xs text-zinc-500 dark:text-zinc-400">
                                {{ option.subtitle }}
                            </span>
                        </div>

                        <!-- Collapsed, the selected row doubles as the way back to the full list. -->
                        <span
                            *ngIf="!methodsExpanded && canCollapsePaymentOptions()"
                            class="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300"
                        >
                            {{ 'addCredits.purchaseDialog.change' | transloco }}
                            <mat-icon style="width: 18px; height: 18px; font-size: 18px" aria-hidden="true"
                                >expand_more</mat-icon
                            >
                        </span>
                    </button>
                </div>

                <div
                    *ngIf="isPseOnly()"
                    class="flex gap-3 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-3 text-sm dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
                >
                    <mat-icon
                        class="shrink-0 text-indigo-700 dark:text-indigo-400"
                        style="width: 22px; height: 22px; font-size: 22px"
                        aria-hidden="true"
                        >account_balance</mat-icon
                    >
                    <p class="m-0 flex-1 leading-relaxed text-zinc-700 dark:text-zinc-200">
                        {{ 'addCredits.purchaseDialog.bold.firstPurchasePseNote' | transloco }}
                    </p>
                </div>

                <p
                    *ngIf="isBoldOptionSelected('COP') && boldCopTotalLabel()"
                    class="text-xs leading-relaxed tabular-nums text-zinc-500 dark:text-zinc-400"
                >
                    {{
                        'addCredits.purchaseDialog.bold.quoteApprox'
                            | transloco: { total: boldCopTotalLabel(), rate: boldExchangeRateLabel() }
                    }}
                </p>

                <p
                    *ngIf="isBoldOptionSelected('COP') && boldQuoteLoading && !boldCopTotalLabel()"
                    class="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400"
                >
                    {{ 'addCredits.purchaseDialog.bold.quoteLoading' | transloco }}
                </p>

                <p *ngIf="boldFxUnavailable" class="text-xs leading-relaxed text-rose-600 dark:text-rose-400">
                    {{ 'addCredits.purchaseDialog.errors.boldFxUnavailable' | transloco }}
                </p>

                <p *ngIf="needsAddCard()" class="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {{ 'addCredits.purchaseDialog.stripe.addCardHint' | transloco }}
                </p>

                <p *ngIf="paymentMethod === 'bold'" class="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {{ 'addCredits.purchaseDialog.bold.hint' | transloco }}
                </p>
            </section>
        </mat-dialog-content>

        <div
            class="purchase-credits-dialog-footer flex shrink-0 flex-col-reverse gap-2 border-t border-zinc-200/85 bg-zinc-50/70 px-5 py-4 dark:border-zinc-800 dark:bg-zinc-950/60 sm:flex-row sm:justify-end sm:gap-3 md:px-6"
        >
            <button
                type="button"
                class="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-4 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:opacity-50 sm:w-auto dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                (click)="close()"
                [disabled]="loading"
            >
                {{ 'addCredits.purchaseDialog.cancel' | transloco }}
            </button>
            <button
                type="button"
                class="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white shadow-xs transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                (click)="purchase()"
                [disabled]="!canSubmit()"
            >
                <mat-spinner *ngIf="loading" diameter="18" class="inline-block"></mat-spinner>
                <ng-container *ngIf="!loading">
                    <span>{{
                        (needsAddCard()
                            ? 'addCredits.purchaseDialog.addCardButton'
                            : paymentMethod === 'bold'
                              ? 'addCredits.purchaseDialog.bold.payButton'
                              : 'chat.payment.payBtn'
                        ) | transloco
                    }}</span>
                    <span
                        *ngIf="!needsAddCard()"
                        class="rounded-md bg-white/15 px-2 py-0.5 text-xs font-semibold tabular-nums text-white dark:bg-zinc-900/15 dark:text-zinc-900"
                    >
                        {{
                            isBoldOptionSelected('COP') && boldCopTotalLabel()
                                ? boldCopTotalLabel()
                                : hasSelectedAmount()
                                  ? '$' + selectedAmount
                                  : ''
                        }}
                    </span>
                </ng-container>
                <span *ngIf="loading">{{ 'addCredits.purchaseDialog.purchasing' | transloco }}</span>
            </button>
        </div>
    </ng-container>

    <!-- KYC Required State -->
    <div *ngIf="kycRequired" class="flex flex-col items-center px-6 py-10 text-center md:py-12">
        <div
            class="mb-6 flex h-[5.25rem] w-[5.25rem] items-center justify-center rounded-full border border-zinc-200/80 bg-zinc-100 ring-[12px] ring-zinc-100/70 dark:border-zinc-700 dark:bg-zinc-800 dark:ring-zinc-900/70"
        >
            <mat-icon
                class="text-zinc-700 dark:text-zinc-200"
                style="width: 48px; height: 48px; font-size: 48px"
                aria-hidden="true"
                >verified_user</mat-icon
            >
        </div>

        <div class="mx-auto flex max-w-sm flex-col items-center gap-4">
            <h3 class="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
                {{ 'addCredits.purchaseDialog.kyc.title' | transloco }}
            </h3>
            <p class="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {{ 'addCredits.purchaseDialog.kyc.description' | transloco }}
            </p>

            <button
                type="button"
                class="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                (click)="startKyc()"
                [disabled]="loading"
            >
                <mat-spinner *ngIf="loading" diameter="20" class="inline-block"></mat-spinner>
                <span *ngIf="!loading">{{ 'addCredits.purchaseDialog.kyc.startKyc' | transloco }}</span>
            </button>

            <button
                type="button"
                class="inline-flex min-h-10 items-center justify-center rounded-xl px-4 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100"
                (click)="close()"
                [disabled]="loading"
            >
                {{ 'addCredits.purchaseDialog.kyc.close' | transloco }}
            </button>
        </div>
    </div>
</div>
`, styles: ["/* src/app/modules/add-credits/purchase-credits-dialog/purchase-credits-dialog.component.scss */\n.purchase-credits-dialog-panel.cdk-overlay-pane {\n  max-width: min(500px, 94vw);\n  max-height: calc(100vh - 1.5rem);\n  max-height: calc(100dvh - 1.5rem);\n}\n.purchase-credits-dialog-panel .mat-mdc-dialog-container {\n  padding: 0 !important;\n  overflow: hidden;\n  display: flex;\n  max-height: inherit;\n  --mdc-dialog-container-color: transparent;\n  --mdc-dialog-container-elevation: none;\n}\n.purchase-credits-dialog-panel .mat-mdc-dialog-surface {\n  background-color: transparent !important;\n  box-shadow: none !important;\n  display: flex;\n  flex: 1 1 auto;\n  min-height: 0;\n  max-height: inherit;\n  overflow: hidden;\n}\n.purchase-credits-dialog-panel .purchase-credits-dialog-card {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  max-height: calc(100vh - 1.5rem);\n  max-height: calc(100dvh - 1.5rem);\n  width: 100%;\n}\n.purchase-credits-dialog-panel .mat-mdc-dialog-content.purchase-credits-dialog-content {\n  flex: 1 1 auto;\n  min-height: 0;\n  max-height: none !important;\n  overflow-y: auto !important;\n  overscroll-behavior: contain;\n  -webkit-overflow-scrolling: touch;\n}\n.dark .purchase-credits-dialog-panel .mat-mdc-dialog-container {\n  --mdc-dialog-container-color: transparent;\n}\n.dark .purchase-credits-dialog-panel .mat-mdc-dialog-surface {\n  background-color: transparent !important;\n}\n@media (max-height: 720px) {\n  .purchase-credits-dialog-panel .purchase-credits-dialog-lead {\n    display: none;\n  }\n  .purchase-credits-dialog-panel .purchase-credits-dialog-header,\n  .purchase-credits-dialog-panel .purchase-credits-dialog-footer {\n    padding-top: 0.875rem;\n    padding-bottom: 0.875rem;\n  }\n  .purchase-credits-dialog-panel .mat-mdc-dialog-content.purchase-credits-dialog-content {\n    gap: 1rem;\n    padding-top: 1rem;\n    padding-bottom: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .purchase-credits-dialog-panel.cdk-overlay-pane {\n    max-width: calc(100vw - 1rem);\n  }\n}\n.mat-mdc-raised-button mat-spinner,\n.mat-mdc-raised-button mat-progress-spinner,\n.mat-mdc-unelevated-button mat-spinner,\n.mat-mdc-unelevated-button mat-progress-spinner,\n.mat-mdc-outlined-button mat-spinner,\n.mat-mdc-outlined-button mat-progress-spinner,\n.mat-mdc-button mat-spinner,\n.mat-mdc-button mat-progress-spinner {\n  display: inline-block;\n  vertical-align: middle;\n}\n/*# sourceMappingURL=purchase-credits-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseCreditsDialogComponent, { className: "PurchaseCreditsDialogComponent", filePath: "src/app/modules/add-credits/purchase-credits-dialog/purchase-credits-dialog.component.ts", lineNumber: 81 });
})();

// src/app/modules/add-credits/add-credits.component.ts
var _c04 = () => ["/subscription-plans"];
var _c12 = () => ({ continuar: "1" });
var _c22 = (a0, a1, a2, a3) => ({ "border-zinc-200/90 bg-white dark:border-zinc-800 dark:bg-zinc-950": a0, "border-emerald-200/90 bg-emerald-50/90 dark:border-emerald-900/60 dark:bg-emerald-950/40": a1, "border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900": a2, "border-rose-200/90 bg-rose-50/90 dark:border-rose-900/60 dark:bg-rose-950/40": a3 });
var _c32 = (a0, a1, a2, a3) => ({ "text-emerald-700 dark:text-emerald-400": a0, "text-indigo-700 dark:text-indigo-400": a1, "text-rose-700 dark:text-rose-400": a2, "text-zinc-500 dark:text-zinc-400": a3 });
var _c42 = (a0) => ({ multiplier: a0 });
var _c5 = (a0) => ({ expiresAt: a0 });
var _c6 = (a0, a1) => ({ multiplier: a0, exampleReceived: a1 });
var _c7 = (a0, a1) => ({ minUsd: a0, maxBonusUsd: a1 });
var _c8 = (a0) => ({ amount: a0 });
var _c9 = (a0) => ({ "grid-template-columns": a0 });
function AddCreditsComponent_ng_container_0_section_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 63)(1, "div", 64)(2, "p", 65);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 66)(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 67);
    \u0275\u0275text(8, "arrow_forward");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("plateReport.continueFromPayment"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(3, _c12));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("plateReport.continueAction"));
  }
}
function AddCreditsComponent_ng_container_0_section_28_mat_spinner_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 74);
  }
}
function AddCreditsComponent_ng_container_0_section_28_mat_icon_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 75);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const boldState_r4 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(2, _c32, boldState_r4 === "approved", boldState_r4 === "pending", boldState_r4 === "failed", boldState_r4 === "abandoned" || boldState_r4 === "unknown"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(boldState_r4 === "approved" ? "check_circle" : boldState_r4 === "pending" ? "schedule" : boldState_r4 === "abandoned" ? "remove_shopping_cart" : boldState_r4 === "unknown" ? "help_outline" : "error_outline");
  }
}
function AddCreditsComponent_ng_container_0_section_28_button_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 76);
    \u0275\u0275listener("click", function AddCreditsComponent_ng_container_0_section_28_button_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.dismissBoldReturnNotice());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.bold.return.dismiss"), " ");
  }
}
function AddCreditsComponent_ng_container_0_section_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 68)(1, "div", 69);
    \u0275\u0275template(2, AddCreditsComponent_ng_container_0_section_28_mat_spinner_2_Template, 1, 0, "mat-spinner", 70)(3, AddCreditsComponent_ng_container_0_section_28_mat_icon_3_Template, 2, 7, "mat-icon", 71);
    \u0275\u0275elementStart(4, "p", 72);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, AddCreditsComponent_ng_container_0_section_28_button_6_Template, 2, 1, "button", 73);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const boldState_r4 = ctx.ngIf;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(5, _c22, boldState_r4 === "confirming" || boldState_r4 === "abandoned" || boldState_r4 === "unknown", boldState_r4 === "approved", boldState_r4 === "pending", boldState_r4 === "failed"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", boldState_r4 === "confirming");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", boldState_r4 !== "confirming");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.bold.return." + boldState_r4), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", boldState_r4 !== "confirming");
  }
}
function AddCreditsComponent_ng_container_0_section_29_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.bringBack.bodyTriple", \u0275\u0275pureFunction1(1, _c42, ((tmp_5_0 = ctx_r1.bringBackOffer()) == null ? null : tmp_5_0.multiplier) || 3)), " ");
  }
}
function AddCreditsComponent_ng_container_0_section_29_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    let tmp_5_0;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.bringBack.body", \u0275\u0275pureFunction2(1, _c6, ((tmp_5_0 = ctx_r1.bringBackOffer()) == null ? null : tmp_5_0.multiplier) || 2, ctx_r1.bringBackExampleReceived())), " ");
  }
}
function AddCreditsComponent_ng_container_0_section_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 77)(1, "div", 78)(2, "div", 79)(3, "div", 80)(4, "mat-icon", 32);
    \u0275\u0275text(5, "local_offer");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 81)(7, "p", 82);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "h2", 83);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 84);
    \u0275\u0275template(12, AddCreditsComponent_ng_container_0_section_29_ng_container_12_Template, 2, 3, "ng-container", 85)(13, AddCreditsComponent_ng_container_0_section_29_ng_template_13_Template, 1, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 86);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "a", 87)(19, "mat-icon", 48);
    \u0275\u0275text(20, "credit_card");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_6_0;
    let tmp_8_0;
    const bringBackDoubleBody_r6 = \u0275\u0275reference(14);
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.bringBack.badge"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.bringBack.title", \u0275\u0275pureFunction1(9, _c42, ((tmp_5_0 = ctx_r1.bringBackOffer()) == null ? null : tmp_5_0.multiplier) || 2)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ((tmp_6_0 = ctx_r1.bringBackOffer()) == null ? null : tmp_6_0.tier) === "triple")("ngIfElse", bringBackDoubleBody_r6);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.bringBack.deadline", \u0275\u0275pureFunction1(11, _c5, \u0275\u0275pipeBind2(17, 6, (tmp_8_0 = ctx_r1.bringBackOffer()) == null ? null : tmp_8_0.expiresAt, "medium") || "")), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("addCredits.promo.bringBack.ctaSubscribe"));
  }
}
function AddCreditsComponent_ng_container_0_section_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 88)(1, "p", 89);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 90);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 91);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 92);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 93);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_7_0;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.weekOneUsd50.badge"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.weekOneUsd50.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.weekOneUsd50.body"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.weekOneUsd50.accountCreatedNotice"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.weekOneUsd50.deadline", \u0275\u0275pureFunction1(8, _c5, \u0275\u0275pipeBind2(11, 5, (tmp_7_0 = ctx_r1.weekOneUsd50Promotion()) == null ? null : tmp_7_0.expiresAt, "medium") || "")), " ");
  }
}
function AddCreditsComponent_ng_container_0_div_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 94)(1, "mat-icon", 95);
    \u0275\u0275text(2, "campaign");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 96);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.bringBack.walletStrip", \u0275\u0275pureFunction2(1, _c6, ((tmp_3_0 = ctx_r1.bringBackOffer()) == null ? null : tmp_3_0.multiplier) || 2, ctx_r1.bringBackExampleReceived())), " ");
  }
}
function AddCreditsComponent_ng_container_0_div_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97)(1, "mat-icon", 98);
    \u0275\u0275text(2, "campaign");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 99);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.promo.weekOneUsd50.walletStrip", \u0275\u0275pureFunction2(1, _c7, ctx_r1.weekOneUsd50PromoMinLabel(), ctx_r1.weekOneUsd50PromoMaxBonusLabel())), " ");
  }
}
function AddCreditsComponent_ng_container_0_div_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 100)(1, "mat-icon", 95);
    \u0275\u0275text(2, "lock_clock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 101)(4, "p", 102);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 103);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.pendingWelcome.title", \u0275\u0275pureFunction1(5, _c8, \u0275\u0275pipeBind2(6, 2, ((tmp_3_0 = ctx_r1.pendingWelcomeCredits()) == null ? null : tmp_3_0.amount) || 0, "1.0-2"))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.pendingWelcome.body"), " ");
  }
}
function AddCreditsComponent_ng_container_0_div_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104);
    \u0275\u0275element(1, "mat-spinner", 105);
    \u0275\u0275elementStart(2, "p", 106);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.paymentMethods.manage"), "... ");
  }
}
function AddCreditsComponent_ng_container_0_div_75_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 107)(1, "mat-icon", 108);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 109);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 110);
    \u0275\u0275listener("click", function AddCreditsComponent_ng_container_0_div_75_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loadData());
    });
    \u0275\u0275elementStart(6, "mat-icon", 48);
    \u0275\u0275text(7, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.error());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("settings.profile.save_error"));
  }
}
function AddCreditsComponent_ng_container_0_div_76_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 111)(1, "div", 112)(2, "mat-icon", 32);
    \u0275\u0275text(3, "credit_card_off");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3", 113);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 114);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 115);
    \u0275\u0275listener("click", function AddCreditsComponent_ng_container_0_div_76_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openAddCardDialog());
    });
    \u0275\u0275elementStart(9, "mat-icon", 116);
    \u0275\u0275text(10, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.noCards"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.noCardsDesc"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loading() || !ctx_r1.billingActionsAllowed());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("addCredits.addCard"));
  }
}
function AddCreditsComponent_ng_container_0_div_77_app_payment_card_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-payment-card", 119);
    \u0275\u0275listener("setDefault", function AddCreditsComponent_ng_container_0_div_77_app_payment_card_1_Template_app_payment_card_setDefault_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onCardSetDefault($event));
    })("delete", function AddCreditsComponent_ng_container_0_div_77_app_payment_card_1_Template_app_payment_card_delete_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onCardDeleted($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r10 = ctx.$implicit;
    \u0275\u0275property("card", card_r10)("isDefault", card_r10.isDefault);
  }
}
function AddCreditsComponent_ng_container_0_div_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 117);
    \u0275\u0275template(1, AddCreditsComponent_ng_container_0_div_77_app_payment_card_1_Template, 1, 2, "app-payment-card", 118);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.cards());
  }
}
function AddCreditsComponent_ng_container_0_div_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 120)(1, "div", 121);
    \u0275\u0275element(2, "span", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 122)(5, "div", 123)(6, "span", 124);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 125);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 123)(11, "span", 124);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 125);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_7_0;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.autoRecharge.status.active"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.autoRecharge.dialog.balanceThreshold"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_5_0 = ctx_r1.autoRechargeConfig()) == null ? null : tmp_5_0.minThreshold, " credits ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.autoRecharge.dialog.rechargeAmount"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_7_0 = ctx_r1.autoRechargeConfig()) == null ? null : tmp_7_0.minRecharge, " credits ");
  }
}
function AddCreditsComponent_ng_container_0_div_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 126)(1, "div", 127);
    \u0275\u0275element(2, "span", 128);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 129);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.autoRecharge.status.inactive"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.autoRecharge.description"), " ");
  }
}
function AddCreditsComponent_ng_container_0_div_105_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 130);
    \u0275\u0275element(1, "div", 131)(2, "div", 131)(3, "div", 131);
    \u0275\u0275elementEnd();
  }
}
function AddCreditsComponent_ng_container_0_div_106_div_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 138);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.subscriptionPlans.bestValue"), " ");
  }
}
function AddCreditsComponent_ng_container_0_div_106_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 134);
    \u0275\u0275template(1, AddCreditsComponent_ng_container_0_div_106_div_1_span_1_Template, 2, 1, "span", 135);
    \u0275\u0275elementStart(2, "span", 136);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 137);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tier_r11 = ctx.$implicit;
    \u0275\u0275property("ngClass", tier_r11.isBestValue ? "border-2 border-zinc-900 bg-zinc-50/70 dark:border-zinc-100 dark:bg-zinc-950/60" : "border border-zinc-200/85 bg-white dark:border-zinc-800 dark:bg-zinc-950/30");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", tier_r11.isBestValue);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" $", \u0275\u0275pipeBind2(4, 4, tier_r11.plan.amount, "1.0-0"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", tier_r11.label, " ");
  }
}
function AddCreditsComponent_ng_container_0_div_106_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 132);
    \u0275\u0275template(1, AddCreditsComponent_ng_container_0_div_106_div_1_Template, 7, 7, "div", 133);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(3, _c9, "repeat(" + ctx_r1.sidebarPlanTiers().length + ", minmax(0, 1fr))"));
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.sidebarPlanTiers())("ngForTrackBy", ctx_r1.trackBySidebarTier);
  }
}
function AddCreditsComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "billing-required-dialog", 2);
    \u0275\u0275listener("goToBilling", function AddCreditsComponent_ng_container_0_Template_billing_required_dialog_goToBilling_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToBillingDetails());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 3)(3, "header", 4)(4, "div", 5)(5, "nav", 6)(6, "a", 7);
    \u0275\u0275text(7, " Verifik ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "mat-icon", 8);
    \u0275\u0275elementStart(9, "a", 9);
    \u0275\u0275text(10, " Billing ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "mat-icon", 8);
    \u0275\u0275elementStart(12, "span", 10);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 11)(15, "div", 12)(16, "div", 13)(17, "h1", 14);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "verifik-docs-link", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 16);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 17);
    \u0275\u0275listener("click", function AddCreditsComponent_ng_container_0_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openPurchaseCreditsDialog());
    });
    \u0275\u0275elementStart(23, "mat-icon", 18);
    \u0275\u0275text(24, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275template(27, AddCreditsComponent_ng_container_0_section_27_Template, 9, 4, "section", 19)(28, AddCreditsComponent_ng_container_0_section_28_Template, 7, 10, "section", 20)(29, AddCreditsComponent_ng_container_0_section_29_Template, 23, 13, "section", 21);
    \u0275\u0275elementStart(30, "main", 22);
    \u0275\u0275template(31, AddCreditsComponent_ng_container_0_section_31_Template, 12, 10, "section", 23);
    \u0275\u0275elementStart(32, "div", 24)(33, "section", 25)(34, "div", 26);
    \u0275\u0275template(35, AddCreditsComponent_ng_container_0_div_35_Template, 5, 4, "div", 27)(36, AddCreditsComponent_ng_container_0_div_36_Template, 5, 4, "div", 28);
    \u0275\u0275elementStart(37, "div", 29)(38, "div", 30)(39, "div", 31)(40, "mat-icon", 32);
    \u0275\u0275text(41, "account_balance_wallet");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div")(43, "p", 33);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 34)(46, "span", 35);
    \u0275\u0275text(47);
    \u0275\u0275pipe(48, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "span", 36);
    \u0275\u0275text(50);
    \u0275\u0275pipe(51, "lowercase");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(52, "div", 37)(53, "span", 38);
    \u0275\u0275element(54, "span", 39);
    \u0275\u0275text(55, " 12-Month Validity ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(56, AddCreditsComponent_ng_container_0_div_56_Template, 9, 7, "div", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "div", 41)(58, "div", 42)(59, "div", 43)(60, "div", 44)(61, "mat-icon", 32);
    \u0275\u0275text(62, "credit_card");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div")(64, "h2", 45);
    \u0275\u0275text(65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "p", 46);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(68, "button", 47);
    \u0275\u0275listener("click", function AddCreditsComponent_ng_container_0_Template_button_click_68_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddCardDialog());
    });
    \u0275\u0275elementStart(69, "mat-icon", 48);
    \u0275\u0275text(70, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "span");
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(73, "div", 49);
    \u0275\u0275template(74, AddCreditsComponent_ng_container_0_div_74_Template, 4, 1, "div", 50)(75, AddCreditsComponent_ng_container_0_div_75_Template, 10, 2, "div", 51)(76, AddCreditsComponent_ng_container_0_div_76_Template, 13, 4, "div", 52)(77, AddCreditsComponent_ng_container_0_div_77_Template, 2, 1, "div", 53);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(78, "aside", 25)(79, "div", 54)(80, "div", 43)(81, "div", 44)(82, "mat-icon", 32);
    \u0275\u0275text(83, "autorenew");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(84, "div")(85, "h3", 45);
    \u0275\u0275text(86);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "p", 46);
    \u0275\u0275text(88);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(89, AddCreditsComponent_ng_container_0_div_89_Template, 15, 5, "div", 55)(90, AddCreditsComponent_ng_container_0_div_90_Template, 6, 2, "div", 56);
    \u0275\u0275elementStart(91, "button", 57);
    \u0275\u0275listener("click", function AddCreditsComponent_ng_container_0_Template_button_click_91_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAutoRechargeSettings());
    });
    \u0275\u0275elementStart(92, "mat-icon", 48);
    \u0275\u0275text(93, "settings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "span");
    \u0275\u0275text(95);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(96, "div", 54)(97, "div", 58)(98, "div", 44)(99, "mat-icon", 32);
    \u0275\u0275text(100, "verified");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(101, "h3", 45);
    \u0275\u0275text(102);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(103, "p", 59);
    \u0275\u0275text(104);
    \u0275\u0275elementEnd();
    \u0275\u0275template(105, AddCreditsComponent_ng_container_0_div_105_Template, 4, 0, "div", 60)(106, AddCreditsComponent_ng_container_0_div_106_Template, 2, 5, "div", 61);
    \u0275\u0275elementStart(107, "button", 62)(108, "span");
    \u0275\u0275text(109);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "mat-icon", 48);
    \u0275\u0275text(111, "arrow_forward");
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_15_0;
    let tmp_28_0;
    let tmp_29_0;
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("isOpen", ctx_r1.showBillingRequiredModal);
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.title"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.hero.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.hero.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loading() || !ctx_r1.billingActionsAllowed());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("addCredits.purchaseCredits"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.plateReportPending());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.boldReturnState());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showBringBackPromoBanner());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.showWeekOneUsd50PromoBanner());
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.showBringBackPromoBanner());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showWeekOneUsd50PromoBanner());
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.availableCredits"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(48, 36, ((tmp_15_0 = ctx_r1.balance()) == null ? null : tmp_15_0.totalCredits) || 0, "1.2-2"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(51, 39, t_r3("userMenu.credits")), " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r1.showPendingWelcomeCreditsBanner());
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.paymentMethods.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.paymentMethods.manage"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loading() || !ctx_r1.billingActionsAllowed());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("addCredits.addCard"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.error() && !ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loading() && !ctx_r1.error() && !ctx_r1.hasCards());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loading() && !ctx_r1.error() && ctx_r1.hasCards());
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.autoRecharge.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.autoRecharge.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_28_0 = ctx_r1.autoRechargeConfig()) == null ? null : tmp_28_0.hasAutoCharge);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !((tmp_29_0 = ctx_r1.autoRechargeConfig()) == null ? null : tmp_29_0.hasAutoCharge));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("addCredits.autoRecharge.configure"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.subscriptionPlans.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("addCredits.subscriptionPlans.description"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.pricingPlansLoading());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.pricingPlansLoading() && ctx_r1.sidebarPlanTiers().length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(41, _c04));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("addCredits.subscriptionPlans.viewAllPlans"));
  }
}
var BOLD_CONFIRM_ATTEMPTS = 5;
var BOLD_CONFIRM_RETRY_MS = 3e3;
var AddCreditsComponent = class _AddCreditsComponent {
  constructor() {
    this._creditsService = inject(CreditsService);
    this._paymentService = inject(PaymentService);
    this._subscriptionService = inject(SubscriptionService);
    this._dialog = inject(MatDialog);
    this._authService = inject(AuthService);
    this._userService = inject(UserService);
    this._activatedRoute = inject(ActivatedRoute);
    this._router = inject(Router);
    this.cards = this._creditsService.cards;
    this.balance = this._creditsService.balance;
    this.autoRechargeConfig = this._creditsService.autoRechargeConfig;
    this.loading = this._creditsService.loading;
    this.error = this._creditsService.error;
    this.pricingPlansLoading = signal(false);
    this.sidebarPlanTiers = signal([]);
    this.weekOneUsd50Promotion = signal(void 0);
    this.bringBackOffer = signal(void 0);
    this.pendingWelcomeCredits = signal(void 0);
    this.showBringBackPromoBanner = computed(() => Boolean(this.bringBackOffer()?.eligible));
    this.showWeekOneUsd50PromoBanner = computed(() => Boolean(this.weekOneUsd50Promotion()?.eligible) && !this.showBringBackPromoBanner());
    this.showPendingWelcomeCreditsBanner = computed(() => {
      const pending = this.pendingWelcomeCredits();
      return Boolean((pending?.lockedUntilPurchase || pending?.lockedUntilApproval) && (pending.amount ?? 0) > 0);
    });
    this.weekOneUsd50PromoMinLabel = computed(() => `$${this.weekOneUsd50Promotion()?.minPurchaseUsd ?? 49}`);
    this.weekOneUsd50PromoMaxBonusLabel = computed(() => `$${this.weekOneUsd50Promotion()?.maxBonusUsd ?? 2e3}`);
    this.bringBackExampleReceived = computed(() => {
      const multiplier = this.bringBackOffer()?.multiplier ?? 2;
      return 50 * multiplier;
    });
    this.boldReturnState = signal(null);
    this.billingCheckResolved = signal(false);
    this.hasBillingSetup = signal(false);
    this.showBillingRequiredModal = false;
    this.plateReportPending = signal(hasPlateReportDraft());
    this.billingActionsAllowed = computed(() => this.billingCheckResolved() && this.hasBillingSetup());
    this.hasCards = computed(() => this.cards().length > 0);
    this.defaultCard = computed(() => this.cards().find((card) => card.isDefault));
  }
  ngOnInit() {
    const hasToken = !!localStorage.getItem("accessToken");
    if (!hasToken) {
      this.openAuthModal();
      return;
    }
    this._maybeSyncStripeCheckoutThenLoadData();
    this._reportBoldOrderState();
    this._loadBillingGateForAddCredits();
  }
  /**
   * Bold redirects to `/add-credits?bold-order-id=...` after the gateway closes, but a customer can
   * equally come back hours later or from another device, so anything not handed over in the URL is
   * read from the server. Credits come from the webhook; this only reports where the order stands.
   */
  _reportBoldOrderState() {
    const orderId = this._consumeBoldReturnOrderId();
    if (orderId) {
      this.boldReturnState.set("confirming");
      this._confirmBoldOrder(orderId, 1);
      return;
    }
    this._reconcileOpenBoldOrders();
  }
  /**
   * Strips Bold's parameters from the URL so a refresh does not replay the return trip.
   * @returns The order reference Bold came back with, if this load is that trip.
   */
  _consumeBoldReturnOrderId() {
    const orderId = this._activatedRoute.snapshot.queryParamMap.get("bold-order-id");
    if (!orderId) {
      return null;
    }
    void this._router.navigate(["/add-credits"], { replaceUrl: true });
    return orderId;
  }
  /**
   * @param orderId Order reference sent to Bold.
   * @param attempt 1-based; PSE and delayed webhooks need a few passes before giving up.
   */
  _confirmBoldOrder(orderId, attempt) {
    this._paymentService.confirmBoldPurchase(orderId).subscribe({
      next: (response) => {
        const state = this._boldStateFromConfirm(response.data);
        if (state === "approved") {
          this.boldReturnState.set("approved");
          this._refreshSessionAndBalance();
          if (hasPlateReportDraft()) {
            void this._router.navigate(["/reporte-placa"], {
              queryParams: { continuar: "1" },
              replaceUrl: true
            });
          }
          return;
        }
        if (state === "pending" && attempt < BOLD_CONFIRM_ATTEMPTS) {
          setTimeout(() => this._confirmBoldOrder(orderId, attempt + 1), BOLD_CONFIRM_RETRY_MS);
          return;
        }
        this.boldReturnState.set(state);
      },
      error: (err) => {
        console.error("Failed to confirm Bold order:", err);
        this.boldReturnState.set("unknown");
      }
    });
  }
  /** An order written off for never being paid also reads as `failed`, so check that flag first. */
  _boldStateFromConfirm(data) {
    if (data?.abandoned) {
      return "abandoned";
    }
    const status = data?.transaction?.status;
    if (status === "approved" || status === "failed" || status === "pending") {
      return status;
    }
    return "unknown";
  }
  /**
   * A plain visit: the server re-polls whatever this client left open, so a PSE debit that settled
   * hours later is picked up here. Only money that may still be moving is worth interrupting for —
   * an old abandoned checkout resolves silently.
   */
  _reconcileOpenBoldOrders() {
    this._paymentService.reconcileBoldOrders().subscribe({
      next: (response) => {
        const order = this._mostRelevantBoldOrder(response.data?.orders ?? []);
        if (order?.state === "approved") {
          this.boldReturnState.set("approved");
          this._refreshSessionAndBalance();
          return;
        }
        if (order?.state === "pending") {
          this.boldReturnState.set("pending");
        }
      },
      error: (err) => console.error("Failed to reconcile Bold orders:", err)
    });
  }
  /** Server sends newest first; an order that just settled outranks one still waiting. */
  _mostRelevantBoldOrder(orders) {
    return orders.find((order) => order.state === "approved") ?? orders[0];
  }
  dismissBoldReturnNotice() {
    this.boldReturnState.set(null);
  }
  /**
   * A purchase consumes the first-week promo and can settle a win-back offer, so the refreshed
   * session has to reach the banners too. Without this the page keeps advertising a promo the
   * customer already redeemed until they reload.
   */
  _refreshSessionAndBalance() {
    this._authService.refreshSession().subscribe({
      next: (user) => {
        this._applySessionOffers(user);
        this._creditsService.getBalance().subscribe();
      },
      error: (err) => {
        console.error("Failed to refresh session after payment:", err);
        this._creditsService.getBalance().subscribe();
      }
    });
  }
  /** @param user Session user, or null when the session call failed. */
  _applySessionOffers(user) {
    const bringBack = user?.bringBackOffer;
    this.bringBackOffer.set(bringBack?.kind === "bring_back" && bringBack.eligible ? bringBack : void 0);
    const promo = user?.promotion;
    this.weekOneUsd50Promotion.set(promo?.kind === "smart_agent_week1_usd50" && promo.eligible ? promo : void 0);
    const pending = user?.pendingWelcomeCredits;
    this.pendingWelcomeCredits.set((pending?.lockedUntilPurchase || pending?.lockedUntilApproval) && (pending.amount ?? 0) > 0 ? pending : void 0);
  }
  /**
   * Billing details (invoiceSettings) gate — same completeness as subscription-plans.
   */
  _loadBillingGateForAddCredits() {
    this._subscriptionService.getBillingConfig({ findOne: true }).subscribe({
      next: (response) => {
        const cs = extractClientSettingsPayload(response);
        const inv = cs?.invoiceSettings;
        const ok = invoiceBillingDetailsComplete(inv);
        this.hasBillingSetup.set(ok);
        this.billingCheckResolved.set(true);
        if (!ok) {
          this.showBillingRequiredModal = true;
        }
      },
      error: (err) => {
        console.error("Error loading billing config:", err);
        this.hasBillingSetup.set(false);
        this.billingCheckResolved.set(true);
        this.showBillingRequiredModal = true;
      }
    });
  }
  goToBillingDetails() {
    this.showBillingRequiredModal = false;
    void this._router.navigate(["/settings", "billing-details"], {
      queryParams: { returnUrl: "/add-credits" }
    });
  }
  /**
   * @returns True when caller should bail (billing missing or awaiting billing GET).
   */
  _billingGateBlocksPurchaseOrCardSetup() {
    if (!this.billingCheckResolved()) {
      return true;
    }
    if (this.hasBillingSetup()) {
      return false;
    }
    this.showBillingRequiredModal = true;
    return true;
  }
  /**
   * If Stripe redirects back with Checkout session id, persist card before webhook arrives.
   */
  _maybeSyncStripeCheckoutThenLoadData() {
    const qp = this._activatedRoute.snapshot.queryParamMap;
    const sessionRaw = qp.get("session_id") ?? qp.get("sessionId");
    if (!sessionRaw?.startsWith("cs_")) {
      this.loadData();
      return;
    }
    this._paymentService.syncCheckoutSession(sessionRaw).subscribe({
      next: () => {
        void this._router.navigate(["/add-credits"], { replaceUrl: true }).then(() => this.loadData());
      },
      error: (err) => {
        console.error("Failed to sync card from Stripe Checkout:", err);
        void this._router.navigate(["/add-credits"], { replaceUrl: true }).then(() => this.loadData());
      }
    });
  }
  loadData() {
    this.pricingPlansLoading.set(true);
    forkJoin({
      cards: this._creditsService.getCards(),
      balance: this._creditsService.getBalance(),
      autoRecharge: this._creditsService.getAutoRechargeConfig(),
      session: this._userService.get().pipe(catchError((err) => {
        console.error("Failed to load session:", err);
        return of(null);
      })),
      pricing: this._subscriptionService.getPricingTableDisplay({ lang: this._getCurrentLang() }).pipe(catchError((err) => {
        console.error("Failed to load pricing table for sidebar:", err);
        return of({ data: { plans: [] } });
      }))
    }).subscribe({
      next: (result) => {
        this._applySessionOffers(result.session);
        const rawPlans = result.pricing?.data?.plans ?? [];
        this.sidebarPlanTiers.set(this._buildSidebarPlanTiers(rawPlans));
        this.pricingPlansLoading.set(false);
        this.cleanupExpiredCards();
      },
      error: (err) => {
        console.error("Failed to load data:", err);
        this.pricingPlansLoading.set(false);
      }
    });
  }
  _getCurrentLang() {
    const lang = typeof navigator !== "undefined" && navigator.language || "en";
    return lang.startsWith("es") ? "es" : lang.startsWith("fr") ? "fr" : "en";
  }
  /**
   * Aligns with subscription-plans: displayName, monthly only, Basic / Plus / Business when possible.
   */
  _buildSidebarPlanTiers(plans) {
    const monthly = plans.filter((p) => p.interval === "month");
    const processed = [];
    const seen = {};
    monthly.forEach((plan) => {
      const withDisplay = plan;
      const name = withDisplay.displayName || plan.name;
      const merged = __spreadProps(__spreadValues({}, plan), { name });
      if (merged._id && !seen[merged._id]) {
        seen[merged._id] = true;
        processed.push(merged);
      }
    });
    processed.sort((a, b) => (a.amount || 0) - (b.amount || 0));
    const nameOf = (p) => (p.name || "").toLowerCase();
    const findTier = (kind) => {
      return processed.find((p) => {
        const n = nameOf(p);
        if (kind === "basic") {
          return /\bbasic\b/.test(n) || n.includes("b\xE1sico");
        }
        if (kind === "plus") {
          return /\bplus\b/.test(n);
        }
        return /\bbusiness\b/.test(n) || /\benterprise\b/.test(n) || n.includes("empresarial");
      });
    };
    const basic = findTier("basic");
    const plus = findTier("plus");
    const business = findTier("business");
    const pickedIds = /* @__PURE__ */ new Set();
    const ordered = [];
    for (const p of [basic, plus, business]) {
      if (p?._id && !pickedIds.has(p._id)) {
        pickedIds.add(p._id);
        ordered.push(p);
      }
    }
    if (ordered.length < 3) {
      for (const p of processed) {
        if (ordered.length >= 3)
          break;
        if (pickedIds.has(p._id))
          continue;
        if (/\bstarter\b/i.test(p.name || ""))
          continue;
        pickedIds.add(p._id);
        ordered.push(p);
      }
    }
    if (ordered.length < 3) {
      for (const p of processed) {
        if (ordered.length >= 3)
          break;
        if (pickedIds.has(p._id))
          continue;
        pickedIds.add(p._id);
        ordered.push(p);
      }
    }
    const finalTiers = ordered.slice(0, 3);
    const hasPlus = finalTiers.some((p) => /\bplus\b/i.test(p.name || ""));
    return finalTiers.map((plan, index) => ({
      plan,
      label: plan.name,
      isBestValue: hasPlus ? /\bplus\b/i.test(plan.name || "") : finalTiers.length === 3 && index === 1
    }));
  }
  /**
   * Check for expired cards and automatically delete them
   * If default card is expired, set another card as default
   * If auto-recharge uses an expired card, disable it
   */
  cleanupExpiredCards() {
    const currentCards = this.cards();
    const autoRecharge = this.autoRechargeConfig();
    if (currentCards.length === 0)
      return;
    const expiredCards = currentCards.filter((card) => this.isCardExpired(card.expires_at));
    if (expiredCards.length === 0)
      return;
    expiredCards.forEach((expiredCard) => {
      this._creditsService.deleteCard(expiredCard._id).subscribe({
        next: () => {
          const remainingCards = this.cards();
          if (expiredCard.isDefault && remainingCards.length > 0) {
            const newDefaultCard = remainingCards[0];
            this._creditsService.setDefaultCard(newDefaultCard._id).subscribe({
              next: () => {
                console.log(`Set new default card: ${newDefaultCard.lastFour}`);
              },
              error: (err) => console.error("Failed to set new default card:", err)
            });
          }
          if (autoRecharge?.cardId === expiredCard._id) {
            const updatedConfig = __spreadProps(__spreadValues({}, autoRecharge), {
              hasAutoCharge: false,
              cardId: void 0
            });
            this._creditsService.updateAutoRechargeConfig(updatedConfig).subscribe({
              next: () => {
                console.log("Disabled auto-recharge due to expired card");
              },
              error: (err) => console.error("Failed to disable auto-recharge:", err)
            });
          }
        },
        error: (err) => {
          console.error(`Failed to delete expired card ${expiredCard.lastFour}:`, err);
        }
      });
    });
  }
  /**
   * Check if a card is expired based on its expiration date
   */
  isCardExpired(expiresAt) {
    if (!expiresAt)
      return false;
    try {
      let month;
      let year;
      if (expiresAt.includes("/")) {
        const parts = expiresAt.split("/").map((s) => parseInt(s.trim(), 10));
        month = parts[0];
        year = parts[1];
      } else if (expiresAt.includes("-")) {
        const parts = expiresAt.split("-").map((s) => parseInt(s.trim(), 10));
        year = parts[0];
        month = parts[1];
      } else {
        console.warn("Unknown expiration date format:", expiresAt);
        return false;
      }
      if (!month || !year)
        return false;
      const now = /* @__PURE__ */ new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth() + 1;
      if (year < currentYear)
        return true;
      if (year === currentYear && month < currentMonth)
        return true;
      return false;
    } catch (err) {
      console.error("Error parsing card expiration date:", err);
      return false;
    }
  }
  openAuthModal() {
    this._dialog.open(AuthModalComponent, {
      panelClass: "auth-modal-dialog",
      width: "400px",
      maxWidth: "100vw",
      disableClose: true
      // Prevent closing without auth
    });
  }
  onCardDeleted(cardId) {
    this._creditsService.deleteCard(cardId).subscribe({
      next: () => {
      },
      error: (err) => {
        console.error("Failed to delete card:", err);
      }
    });
  }
  onCardSetDefault(cardId) {
    this._creditsService.setDefaultCard(cardId).subscribe({
      next: () => {
      },
      error: (err) => {
        console.error("Failed to set default card:", err);
      }
    });
  }
  openAddCardDialog() {
    if (this._billingGateBlocksPurchaseOrCardSetup()) {
      return;
    }
    this._paymentService.createStripeCard().subscribe({
      next: () => {
      },
      error: (err) => {
        console.error("Failed to create Stripe checkout session:", err);
      }
    });
  }
  /**
   * Opens the purchase modal. Credit charge + i18n strings for duplicate/KYC/other API errors live in
   * {@link PurchaseCreditsDialogComponent} and are merged from `public/i18n/{lang}.json` plus `public/i18n/features-{lang}.json`
   * (see `TranslocoHttpLoader`: `addCredits.purchaseDialog.*`).
   *
   * Actual charging, 3DS (`confirmCardPayment`), and `POST /v2/credits/purchase/confirm` are handled in {@link PurchaseCreditsDialogComponent}.
   */
  openPurchaseCreditsDialog() {
    if (this._billingGateBlocksPurchaseOrCardSetup()) {
      return;
    }
    const currentCards = this.cards();
    const cardToUse = this.defaultCard() || currentCards[0];
    const dialogRef = this._dialog.open(PurchaseCreditsDialogComponent, {
      width: "500px",
      maxWidth: "94vw",
      maxHeight: "calc(100dvh - 1.5rem)",
      panelClass: "purchase-credits-dialog-panel",
      data: {
        card: cardToUse,
        promotion: this.weekOneUsd50Promotion(),
        bringBackOffer: this.bringBackOffer()
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === "success" || result?.alreadyCompleted === true) {
        this._refreshSessionAndBalance();
      }
    });
  }
  openAutoRechargeSettings() {
    const dialogRef = this._dialog.open(AutoRechargeSettingsComponent, {
      width: "560px",
      maxWidth: "92vw",
      panelClass: "auto-recharge-dialog-panel",
      data: {
        config: this.autoRechargeConfig(),
        cards: this.cards()
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === "success") {
        this._creditsService.getAutoRechargeConfig().subscribe();
      }
    });
  }
  trackBySidebarTier(_index, tier) {
    return tier.plan._id;
  }
  static {
    this.\u0275fac = function AddCreditsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AddCreditsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddCreditsComponent, selectors: [["add-credits"]], decls: 1, vars: 0, consts: [["bringBackDoubleBody", ""], [4, "transloco"], [3, "goToBilling", "isOpen"], [1, "add-credits-container", "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-4", "px-5", "py-5", "md:px-7", "md:py-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/home", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["svgIcon", "heroicons_solid:chevron-right", "aria-hidden", "true", 1, "icon-size-4", "mx-1.5", "text-zinc-400"], ["routerLink", "/subscription-plans", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-current", "page", 1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "flex", "flex-col", "gap-4", "lg:flex-row", "lg:items-center", "lg:justify-between"], [1, "min-w-0", "max-w-2xl"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], ["topic", "plansAndPricing"], [1, "mt-1", "text-xs", "leading-5", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], ["type", "button", 1, "inline-flex", "min-h-[42px]", "shrink-0", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-900", "px-5", "text-sm", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-950", 3, "click", "disabled"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[18px]", "!text-white", "dark:!text-zinc-900"], ["class", "border-b border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-5 py-4 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 md:px-7", 4, "ngIf"], ["class", "border-b px-5 py-4 md:px-7", "role", "status", 3, "ngClass", 4, "ngIf"], ["class", "border-b border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-5 py-6 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 md:px-7", 4, "ngIf"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-7", "md:px-7", "md:py-8"], ["class", "credits-promo-card mx-auto mb-6 w-full max-w-7xl", "aria-labelledby", "week-one-promo-heading", 4, "ngIf"], [1, "mx-auto", "grid", "w-full", "max-w-7xl", "grid-cols-1", "gap-6", "xl:grid-cols-[minmax(0,1fr)_minmax(360px,420px)]"], [1, "flex", "flex-col", "gap-6"], [1, "rounded-2xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-5", "shadow-xs", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "md:p-6"], ["class", "mb-5 flex gap-3 rounded-xl border border-indigo-200/90 bg-white/85 px-4 py-3 text-sm dark:border-indigo-800/70 dark:bg-zinc-900/75", 4, "ngIf"], ["class", "credits-promo-strip", 4, "ngIf"], [1, "flex", "flex-col", "gap-4", "sm:flex-row", "sm:items-center", "sm:justify-between"], [1, "flex", "items-center", "gap-4"], [1, "flex", "h-12", "w-12", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-indigo-200/90", "bg-white", "text-indigo-700", "shadow-xs", "dark:border-indigo-800/70", "dark:bg-zinc-900", "dark:text-indigo-300"], ["aria-hidden", "true"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-indigo-700/90", "dark:text-indigo-300"], [1, "mt-1", "flex", "flex-wrap", "items-baseline", "gap-2"], [1, "text-3xl", "font-bold", "tabular-nums", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-4xl"], [1, "text-sm", "font-medium", "text-zinc-600", "dark:text-zinc-400"], [1, "flex", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-emerald-200/90", "bg-emerald-50/90", "px-3", "py-1", "text-xs", "font-semibold", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/50", "dark:text-emerald-300"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-emerald-500"], ["class", "mt-5 flex gap-3 rounded-xl border border-indigo-200/90 bg-white/85 px-4 py-3 text-sm dark:border-indigo-800/70 dark:bg-zinc-900/75", 4, "ngIf"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "flex-col", "gap-4", "border-b", "border-zinc-200/80", "p-5", "dark:border-zinc-800", "md:flex-row", "md:items-center", "md:justify-between", "md:p-6"], [1, "flex", "items-start", "gap-3"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-200"], [1, "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-1", "text-sm", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "min-h-10", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-sm", "font-semibold", "text-zinc-800", "shadow-xs", "transition", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100", 3, "click", "disabled"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-base"], [1, "p-5", "md:p-6"], ["class", "flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200 py-14 text-center dark:border-zinc-800", 4, "ngIf"], ["class", "flex flex-col items-center justify-center rounded-xl border border-rose-200/90 bg-rose-50/90 px-5 py-12 text-center dark:border-rose-900/60 dark:bg-rose-950/30", 4, "ngIf"], ["class", "flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200/90 px-5 py-14 text-center dark:border-zinc-800", 4, "ngIf"], ["class", "flex flex-col gap-2.5", 4, "ngIf"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", "md:p-6"], ["class", "mt-5 space-y-4", 4, "ngIf"], ["class", "mt-5", 4, "ngIf"], ["type", "button", 1, "mt-5", "inline-flex", "min-h-10", "w-full", "items-center", "justify-center", "gap-2", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-sm", "font-semibold", "text-zinc-800", "shadow-xs", "transition", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100", 3, "click", "disabled"], [1, "flex", "items-center", "gap-3"], [1, "mt-4", "text-sm", "leading-6", "text-zinc-500", "dark:text-zinc-400"], ["class", "mt-5 grid grid-cols-3 gap-2", 4, "ngIf"], ["class", "mt-5 grid gap-2", 3, "ngStyle", 4, "ngIf"], ["type", "button", 1, "mt-5", "inline-flex", "min-h-10", "w-full", "items-center", "justify-center", "gap-2", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-sm", "font-semibold", "text-zinc-800", "shadow-xs", "transition", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100", 3, "routerLink"], [1, "border-b", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-5", "py-4", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "md:px-7"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-3", "sm:flex-row", "sm:items-center", "sm:justify-between"], [1, "m-0", "text-sm", "leading-relaxed", "text-zinc-800", "dark:text-zinc-100"], ["routerLink", "/reporte-placa", 1, "inline-flex", "min-h-10", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "text-xs", "font-semibold", "text-white", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", 3, "queryParams"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[15px]", "!text-white", "dark:!text-zinc-900"], ["role", "status", 1, "border-b", "px-5", "py-4", "md:px-7", 3, "ngClass"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "items-center", "gap-3"], ["diameter", "20", 4, "ngIf"], ["class", "shrink-0", "aria-hidden", "true", 3, "ngClass", 4, "ngIf"], [1, "m-0", "flex-1", "text-sm", "leading-relaxed", "text-zinc-800", "dark:text-zinc-100"], ["type", "button", "class", "inline-flex min-h-9 shrink-0 items-center justify-center rounded-lg px-3 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-900/5 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-zinc-100", 3, "click", 4, "ngIf"], ["diameter", "20"], ["aria-hidden", "true", 1, "shrink-0", 3, "ngClass"], ["type", "button", 1, "inline-flex", "min-h-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "px-3", "text-xs", "font-semibold", "text-zinc-700", "transition", "hover:bg-zinc-900/5", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:text-zinc-300", "dark:hover:bg-white/10", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "border-b", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-5", "py-6", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "md:px-7"], [1, "mx-auto", "flex", "w-full", "max-w-7xl"], [1, "flex", "min-w-0", "flex-1", "items-start", "gap-4"], [1, "flex", "h-11", "w-11", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-indigo-200/80", "bg-indigo-100/80", "text-indigo-700", "dark:border-indigo-800/70", "dark:bg-indigo-950/70", "dark:text-indigo-300"], [1, "min-w-0", "space-y-2"], [1, "inline-flex", "rounded-full", "border", "border-indigo-200/90", "bg-white/85", "px-3", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.18em]", "text-indigo-800", "dark:border-indigo-800/70", "dark:bg-indigo-950/70", "dark:text-indigo-200"], [1, "text-lg", "font-semibold", "leading-snug", "text-zinc-900", "dark:text-white"], [1, "max-w-3xl", "text-sm", "leading-relaxed", "tabular-nums", "text-zinc-700", "dark:text-zinc-300"], [4, "ngIf", "ngIfElse"], [1, "text-xs", "font-semibold", "tabular-nums", "text-indigo-800", "dark:text-indigo-200"], ["routerLink", "/subscription-plans", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "text-sm", "font-semibold", "text-indigo-700", "underline-offset-4", "hover:underline", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-indigo-600", "dark:text-indigo-300"], ["aria-labelledby", "week-one-promo-heading", 1, "credits-promo-card", "mx-auto", "mb-6", "w-full", "max-w-7xl"], [1, "credits-promo-card__badge"], ["id", "week-one-promo-heading", 1, "credits-promo-card__title"], [1, "credits-promo-card__text"], [1, "credits-promo-card__note"], [1, "credits-promo-card__deadline"], [1, "mb-5", "flex", "gap-3", "rounded-xl", "border", "border-indigo-200/90", "bg-white/85", "px-4", "py-3", "text-sm", "dark:border-indigo-800/70", "dark:bg-zinc-900/75"], ["aria-hidden", "true", 1, "mt-0.5", "shrink-0", "text-indigo-700", "dark:text-indigo-400"], [1, "m-0", "flex-1", "leading-relaxed", "tabular-nums", "text-zinc-800", "dark:text-zinc-100"], [1, "credits-promo-strip"], ["aria-hidden", "true", 1, "credits-promo-strip__icon"], [1, "credits-promo-strip__text"], [1, "mt-5", "flex", "gap-3", "rounded-xl", "border", "border-indigo-200/90", "bg-white/85", "px-4", "py-3", "text-sm", "dark:border-indigo-800/70", "dark:bg-zinc-900/75"], [1, "m-0", "flex-1", "space-y-1", "leading-relaxed", "text-zinc-800", "dark:text-zinc-100"], [1, "m-0", "font-semibold", "tabular-nums"], [1, "m-0", "text-zinc-600", "dark:text-zinc-300"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-xl", "border", "border-dashed", "border-zinc-200", "py-14", "text-center", "dark:border-zinc-800"], ["diameter", "40"], [1, "mt-4", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-xl", "border", "border-rose-200/90", "bg-rose-50/90", "px-5", "py-12", "text-center", "dark:border-rose-900/60", "dark:bg-rose-950/30"], ["aria-hidden", "true", 1, "text-rose-600", "dark:text-rose-400"], [1, "mt-3", "text-sm", "text-rose-800", "dark:text-rose-200"], ["type", "button", 1, "mt-5", "inline-flex", "min-h-10", "items-center", "justify-center", "gap-2", "rounded-xl", "border", "border-rose-200", "bg-white", "px-4", "text-sm", "font-semibold", "text-rose-700", "transition", "hover:bg-rose-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-rose-600", "dark:border-rose-900/60", "dark:bg-rose-950/50", "dark:text-rose-200", "dark:hover:bg-rose-900/40", 3, "click"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-xl", "border", "border-dashed", "border-zinc-200/90", "px-5", "py-14", "text-center", "dark:border-zinc-800"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-500", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-400"], [1, "mt-4", "text-base", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-1", "max-w-sm", "text-sm", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "mt-5", "inline-flex", "min-h-10", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "text-sm", "font-semibold", "text-white", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "click", "disabled"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-base", "!text-white", "dark:!text-zinc-900"], [1, "flex", "flex-col", "gap-2.5"], ["class", "block", 3, "card", "isDefault", "setDefault", "delete", 4, "ngFor", "ngForOf"], [1, "block", 3, "setDefault", "delete", "card", "isDefault"], [1, "mt-5", "space-y-4"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "border", "border-emerald-200/90", "bg-emerald-50", "px-3", "py-1", "text-xs", "font-semibold", "text-emerald-700", "dark:border-emerald-900/70", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "grid", "grid-cols-2", "gap-3"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-3", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-1", "text-sm", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "mt-5"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-3", "py-1", "text-xs", "font-semibold", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-zinc-400"], [1, "mt-3", "text-sm", "leading-6", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5", "grid", "grid-cols-3", "gap-2"], [1, "h-20", "animate-pulse", "rounded-xl", "bg-zinc-100", "dark:bg-zinc-800"], [1, "mt-5", "grid", "gap-2", 3, "ngStyle"], ["class", "relative rounded-xl p-3 text-center transition", 3, "ngClass", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "relative", "rounded-xl", "p-3", "text-center", "transition", 3, "ngClass"], ["class", "mb-2 inline-flex rounded-full bg-zinc-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white dark:bg-zinc-100 dark:text-zinc-900", 4, "ngIf"], [1, "block", "text-lg", "font-bold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "mt-1", "block", "truncate", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mb-2", "inline-flex", "rounded-full", "bg-zinc-900", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-white", "dark:bg-zinc-100", "dark:text-zinc-900"]], template: function AddCreditsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, AddCreditsComponent_ng_container_0_Template, 112, 42, "ng-container", 1);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      NgStyle,
      LowerCasePipe,
      DecimalPipe,
      DatePipe,
      TranslocoModule,
      TranslocoDirective,
      MatButtonModule,
      MatIconModule,
      MatIcon,
      MatDialogModule,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      PaymentCardComponent,
      RouterModule,
      RouterLink,
      BillingRequiredDialogComponent,
      VerifikDocsLinkComponent
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: contents;\n}\n.add-credits-container[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.add-credits-container[_ngcontent-%COMP%]   app-payment-card[_ngcontent-%COMP%] {\n  display: block;\n}\n.credits-promo-card[_ngcontent-%COMP%] {\n  border-radius: 1rem;\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  background:\n    linear-gradient(\n      105deg,\n      rgba(238, 242, 255, 0.92) 0%,\n      rgba(239, 246, 255, 0.78) 52%,\n      #ffffff 100%);\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  padding: 1.25rem 1.5rem 1.5rem;\n}\n.dark[_nghost-%COMP%]   .credits-promo-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .credits-promo-card[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      105deg,\n      rgba(30, 27, 75, 0.55) 0%,\n      rgba(15, 23, 42, 0.9) 55%,\n      rgba(24, 24, 27, 0.95) 100%);\n  border-color: rgba(49, 46, 129, 0.65);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);\n}\n.credits-promo-card__badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  margin: 0 0 0.65rem;\n  padding: 0.2rem 0.65rem;\n  border-radius: 999px;\n  border: 1px solid rgba(199, 210, 254, 0.95);\n  background: rgba(255, 255, 255, 0.9);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: #3730a3;\n}\n.dark[_nghost-%COMP%]   .credits-promo-card__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .credits-promo-card__badge[_ngcontent-%COMP%] {\n  background: rgba(30, 27, 75, 0.7);\n  border-color: rgba(79, 70, 229, 0.45);\n  color: #c7d2fe;\n}\n.credits-promo-card__title[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.3;\n  letter-spacing: -0.01em;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .credits-promo-card__title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .credits-promo-card__title[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.credits-promo-card__text[_ngcontent-%COMP%], \n.credits-promo-card__note[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  max-width: 44rem;\n  font-size: 0.875rem;\n  line-height: 1.55;\n  color: #3f3f46;\n}\n.dark[_nghost-%COMP%]   .credits-promo-card__text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .credits-promo-card__text[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .credits-promo-card__note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .credits-promo-card__note[_ngcontent-%COMP%] {\n  color: #d4d4d8;\n}\n.credits-promo-card__note[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #52525b;\n}\n.dark[_nghost-%COMP%]   .credits-promo-card__note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .credits-promo-card__note[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.credits-promo-card__deadline[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: #3730a3;\n}\n.dark[_nghost-%COMP%]   .credits-promo-card__deadline[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .credits-promo-card__deadline[_ngcontent-%COMP%] {\n  color: #c7d2fe;\n}\n.credits-promo-strip[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  margin-bottom: 1.25rem;\n  padding: 0.75rem 1rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(238, 242, 255, 0.9) 0%,\n      rgba(239, 246, 255, 0.75) 55%,\n      #ffffff 100%);\n  font-size: 0.875rem;\n}\n.dark[_nghost-%COMP%]   .credits-promo-strip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .credits-promo-strip[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(30, 27, 75, 0.5) 0%,\n      rgba(15, 23, 42, 0.85) 55%,\n      rgba(24, 24, 27, 0.9) 100%);\n  border-color: rgba(49, 46, 129, 0.6);\n}\n.credits-promo-strip__icon[_ngcontent-%COMP%] {\n  margin-top: 0.125rem;\n  flex-shrink: 0;\n  color: #4338ca;\n}\n.dark[_nghost-%COMP%]   .credits-promo-strip__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .credits-promo-strip__icon[_ngcontent-%COMP%] {\n  color: #818cf8;\n}\n.credits-promo-strip__text[_ngcontent-%COMP%] {\n  margin: 0;\n  flex: 1 1 0;\n  line-height: 1.55;\n  font-variant-numeric: tabular-nums;\n  color: #27272a;\n}\n.dark[_nghost-%COMP%]   .credits-promo-strip__text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .credits-promo-strip__text[_ngcontent-%COMP%] {\n  color: #e4e4e7;\n}\n/*# sourceMappingURL=add-credits.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddCreditsComponent, [{
    type: Component,
    args: [{ selector: "add-credits", standalone: true, imports: [
      CommonModule,
      TranslocoModule,
      MatButtonModule,
      MatIconModule,
      MatDialogModule,
      MatProgressSpinnerModule,
      PaymentCardComponent,
      RouterModule,
      BillingRequiredDialogComponent,
      VerifikDocsLinkComponent
    ], template: `<ng-container *transloco="let t">
    <billing-required-dialog
        [isOpen]="showBillingRequiredModal"
        (goToBilling)="goToBillingDetails()"
    ></billing-required-dialog>

    <div
        class="add-credits-container flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950"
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
                        routerLink="/subscription-plans"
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
                        {{ t('addCredits.title') }}
                    </span>
                </nav>

                <!-- Title + Docs Link + Primary Obsidian CTA -->
                <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div class="min-w-0 max-w-2xl">
                        <div class="flex flex-wrap items-center gap-2.5">
                            <h1
                                class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl"
                            >
                                {{ t('addCredits.hero.title') }}
                            </h1>
                            <verifik-docs-link topic="plansAndPricing" />
                        </div>
                        <p class="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400 sm:text-sm">
                            {{ t('addCredits.hero.subtitle') }}
                        </p>
                    </div>

                    <button
                        type="button"
                        class="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
                        (click)="openPurchaseCreditsDialog()"
                        [disabled]="loading() || !billingActionsAllowed()"
                    >
                        <mat-icon
                            class="!h-4 !w-4 !text-[18px] !text-white dark:!text-zinc-900"
                            aria-hidden="true"
                            >add</mat-icon
                        >
                        <span>{{ t('addCredits.purchaseCredits') }}</span>
                    </button>
                </div>
            </div>
        </header>

        <!-- Plate Report Pending Return Callout (Indigo/Blue Gradient) -->
        <section
            *ngIf="plateReportPending()"
            class="border-b border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-5 py-4 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 md:px-7"
        >
            <div
                class="mx-auto flex w-full max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
                <p class="m-0 text-sm leading-relaxed text-zinc-800 dark:text-zinc-100">
                    {{ t('plateReport.continueFromPayment') }}
                </p>
                <a
                    routerLink="/reporte-placa"
                    [queryParams]="{ continuar: '1' }"
                    class="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-xs font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100"
                >
                    <span>{{ t('plateReport.continueAction') }}</span>
                    <mat-icon
                        class="!h-4 !w-4 !text-[15px] !text-white dark:!text-zinc-900"
                        aria-hidden="true"
                        >arrow_forward</mat-icon
                    >
                </a>
            </div>
        </section>

        <!-- Where a Bold order stands: settled, still at the bank, or never paid -->
        <section
            *ngIf="boldReturnState() as boldState"
            class="border-b px-5 py-4 md:px-7"
            [ngClass]="{
                'border-zinc-200/90 bg-white dark:border-zinc-800 dark:bg-zinc-950':
                    boldState === 'confirming' || boldState === 'abandoned' || boldState === 'unknown',
                'border-emerald-200/90 bg-emerald-50/90 dark:border-emerald-900/60 dark:bg-emerald-950/40':
                    boldState === 'approved',
                'border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900':
                    boldState === 'pending',
                'border-rose-200/90 bg-rose-50/90 dark:border-rose-900/60 dark:bg-rose-950/40':
                    boldState === 'failed',
            }"
            role="status"
        >
            <div class="mx-auto flex w-full max-w-7xl items-center gap-3">
                <mat-spinner *ngIf="boldState === 'confirming'" diameter="20"></mat-spinner>
                <mat-icon
                    *ngIf="boldState !== 'confirming'"
                    class="shrink-0"
                    aria-hidden="true"
                    [ngClass]="{
                        'text-emerald-700 dark:text-emerald-400': boldState === 'approved',
                        'text-indigo-700 dark:text-indigo-400': boldState === 'pending',
                        'text-rose-700 dark:text-rose-400': boldState === 'failed',
                        'text-zinc-500 dark:text-zinc-400':
                            boldState === 'abandoned' || boldState === 'unknown',
                    }"
                    >{{
                        boldState === 'approved'
                            ? 'check_circle'
                            : boldState === 'pending'
                              ? 'schedule'
                              : boldState === 'abandoned'
                                ? 'remove_shopping_cart'
                                : boldState === 'unknown'
                                  ? 'help_outline'
                                  : 'error_outline'
                    }}</mat-icon
                >

                <p class="m-0 flex-1 text-sm leading-relaxed text-zinc-800 dark:text-zinc-100">
                    {{ t('addCredits.bold.return.' + boldState) }}
                </p>

                <button
                    *ngIf="boldState !== 'confirming'"
                    type="button"
                    class="inline-flex min-h-9 shrink-0 items-center justify-center rounded-lg px-3 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-900/5 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-zinc-100"
                    (click)="dismissBoldReturnNotice()"
                >
                    {{ t('addCredits.bold.return.dismiss') }}
                </button>
            </div>
        </section>

        <!-- Bring-Back Win-Back Banner (Indigo/Blue Enterprise Gradient) -->
        <section
            *ngIf="showBringBackPromoBanner()"
            class="border-b border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-5 py-6 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 md:px-7"
        >
            <div class="mx-auto flex w-full max-w-7xl">
                <div class="flex min-w-0 flex-1 items-start gap-4">
                    <div
                        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-100/80 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300"
                    >
                        <mat-icon aria-hidden="true">local_offer</mat-icon>
                    </div>
                    <div class="min-w-0 space-y-2">
                        <p
                            class="inline-flex rounded-full border border-indigo-200/90 bg-white/85 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-200"
                        >
                            {{ t('addCredits.promo.bringBack.badge') }}
                        </p>
                        <h2 class="text-lg font-semibold leading-snug text-zinc-900 dark:text-white">
                            {{
                                t('addCredits.promo.bringBack.title', {
                                    multiplier: bringBackOffer()?.multiplier || 2,
                                })
                            }}
                        </h2>
                        <p class="max-w-3xl text-sm leading-relaxed tabular-nums text-zinc-700 dark:text-zinc-300">
                            <ng-container *ngIf="bringBackOffer()?.tier === 'triple'; else bringBackDoubleBody">
                                {{
                                    t('addCredits.promo.bringBack.bodyTriple', {
                                        multiplier: bringBackOffer()?.multiplier || 3,
                                    })
                                }}
                            </ng-container>
                            <ng-template #bringBackDoubleBody>
                                {{
                                    t('addCredits.promo.bringBack.body', {
                                        multiplier: bringBackOffer()?.multiplier || 2,
                                        exampleReceived: bringBackExampleReceived(),
                                    })
                                }}
                            </ng-template>
                        </p>
                        <p class="text-xs font-semibold tabular-nums text-indigo-800 dark:text-indigo-200">
                            {{
                                t('addCredits.promo.bringBack.deadline', {
                                    expiresAt: (bringBackOffer()?.expiresAt | date: 'medium') || '',
                                })
                            }}
                        </p>
                        <a
                            routerLink="/subscription-plans"
                            class="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-indigo-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-indigo-300"
                        >
                            <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">credit_card</mat-icon>
                            <span>{{ t('addCredits.promo.bringBack.ctaSubscribe') }}</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <main class="flex flex-auto flex-col px-5 py-7 md:px-7 md:py-8">
            <section
                *ngIf="showWeekOneUsd50PromoBanner()"
                class="credits-promo-card mx-auto mb-6 w-full max-w-7xl"
                aria-labelledby="week-one-promo-heading"
            >
                <p class="credits-promo-card__badge">
                    {{ t('addCredits.promo.weekOneUsd50.badge') }}
                </p>
                <h2 id="week-one-promo-heading" class="credits-promo-card__title">
                    {{ t('addCredits.promo.weekOneUsd50.title') }}
                </h2>
                <p class="credits-promo-card__text">
                    {{ t('addCredits.promo.weekOneUsd50.body') }}
                </p>
                <p class="credits-promo-card__note">
                    {{ t('addCredits.promo.weekOneUsd50.accountCreatedNotice') }}
                </p>
                <p class="credits-promo-card__deadline">
                    {{
                        t('addCredits.promo.weekOneUsd50.deadline', {
                            expiresAt: (weekOneUsd50Promotion()?.expiresAt | date: 'medium') || '',
                        })
                    }}
                </p>
            </section>

            <div
                class="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(360px,420px)]"
            >
                <!-- Left Column: Balance Card & Payment Methods -->
                <section class="flex flex-col gap-6">
                    <!-- Crisp Blue-Gradient Balance & Promo Card -->
                    <div
                        class="rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-5 shadow-xs dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 md:p-6"
                    >
                        <div
                            *ngIf="showBringBackPromoBanner()"
                            class="mb-5 flex gap-3 rounded-xl border border-indigo-200/90 bg-white/85 px-4 py-3 text-sm dark:border-indigo-800/70 dark:bg-zinc-900/75"
                        >
                            <mat-icon
                                class="mt-0.5 shrink-0 text-indigo-700 dark:text-indigo-400"
                                aria-hidden="true"
                                >campaign</mat-icon
                            >
                            <p
                                class="m-0 flex-1 leading-relaxed tabular-nums text-zinc-800 dark:text-zinc-100"
                            >
                                {{
                                    t('addCredits.promo.bringBack.walletStrip', {
                                        multiplier: bringBackOffer()?.multiplier || 2,
                                        exampleReceived: bringBackExampleReceived(),
                                    })
                                }}
                            </p>
                        </div>

                        <div *ngIf="showWeekOneUsd50PromoBanner()" class="credits-promo-strip">
                            <mat-icon class="credits-promo-strip__icon" aria-hidden="true"
                                >campaign</mat-icon
                            >
                            <p class="credits-promo-strip__text">
                                {{
                                    t('addCredits.promo.weekOneUsd50.walletStrip', {
                                        minUsd: weekOneUsd50PromoMinLabel(),
                                        maxBonusUsd: weekOneUsd50PromoMaxBonusLabel(),
                                    })
                                }}
                            </p>
                        </div>

                        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div class="flex items-center gap-4">
                                <div
                                    class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-200/90 bg-white text-indigo-700 shadow-xs dark:border-indigo-800/70 dark:bg-zinc-900 dark:text-indigo-300"
                                >
                                    <mat-icon aria-hidden="true">account_balance_wallet</mat-icon>
                                </div>
                                <div>
                                    <p
                                        class="text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-700/90 dark:text-indigo-300"
                                    >
                                        {{ t('addCredits.availableCredits') }}
                                    </p>
                                    <div class="mt-1 flex flex-wrap items-baseline gap-2">
                                        <span
                                            class="text-3xl font-bold tabular-nums tracking-tight text-zinc-900 dark:text-white md:text-4xl"
                                        >
                                            {{ balance()?.totalCredits || 0 | number: '1.2-2' }}
                                        </span>
                                        <span class="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                                            {{ t('userMenu.credits') | lowercase }}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div class="flex items-center gap-2">
                                <span
                                    class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-emerald-50/90 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300"
                                >
                                    <span
                                        class="h-1.5 w-1.5 rounded-full bg-emerald-500"
                                        aria-hidden="true"
                                    ></span>
                                    12-Month Validity
                                </span>
                            </div>
                        </div>

                        <!-- Pending Welcome Credits Notice (Indigo/Blue) -->
                        <div
                            *ngIf="showPendingWelcomeCreditsBanner()"
                            class="mt-5 flex gap-3 rounded-xl border border-indigo-200/90 bg-white/85 px-4 py-3 text-sm dark:border-indigo-800/70 dark:bg-zinc-900/75"
                        >
                            <mat-icon
                                class="mt-0.5 shrink-0 text-indigo-700 dark:text-indigo-400"
                                aria-hidden="true"
                                >lock_clock</mat-icon
                            >
                            <div
                                class="m-0 flex-1 space-y-1 leading-relaxed text-zinc-800 dark:text-zinc-100"
                            >
                                <p class="m-0 font-semibold tabular-nums">
                                    {{
                                        t('addCredits.pendingWelcome.title', {
                                            amount:
                                                (pendingWelcomeCredits()?.amount || 0)
                                                    | number: '1.0-2',
                                        })
                                    }}
                                </p>
                                <p class="m-0 text-zinc-600 dark:text-zinc-300">
                                    {{ t('addCredits.pendingWelcome.body') }}
                                </p>
                            </div>
                        </div>
                    </div>

                    <!-- Payment Methods Card -->
                    <div
                        class="rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                    >
                        <div
                            class="flex flex-col gap-4 border-b border-zinc-200/80 p-5 dark:border-zinc-800 md:flex-row md:items-center md:justify-between md:p-6"
                        >
                            <div class="flex items-start gap-3">
                                <div
                                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/85 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                                >
                                    <mat-icon aria-hidden="true">credit_card</mat-icon>
                                </div>
                                <div>
                                    <h2 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                                        {{ t('addCredits.paymentMethods.title') }}
                                    </h2>
                                    <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                                        {{ t('addCredits.paymentMethods.manage') }}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                class="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-4 text-sm font-semibold text-zinc-800 shadow-xs transition hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                                (click)="openAddCardDialog()"
                                [disabled]="loading() || !billingActionsAllowed()"
                            >
                                <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">add</mat-icon>
                                <span>{{ t('addCredits.addCard') }}</span>
                            </button>
                        </div>

                        <div class="p-5 md:p-6">
                            <div
                                *ngIf="loading()"
                                class="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200 py-14 text-center dark:border-zinc-800"
                            >
                                <mat-spinner diameter="40"></mat-spinner>
                                <p class="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
                                    {{ t('addCredits.paymentMethods.manage') }}...
                                </p>
                            </div>

                            <div
                                *ngIf="error() && !loading()"
                                class="flex flex-col items-center justify-center rounded-xl border border-rose-200/90 bg-rose-50/90 px-5 py-12 text-center dark:border-rose-900/60 dark:bg-rose-950/30"
                            >
                                <mat-icon class="text-rose-600 dark:text-rose-400" aria-hidden="true"
                                    >error_outline</mat-icon
                                >
                                <p class="mt-3 text-sm text-rose-800 dark:text-rose-200">{{ error() }}</p>
                                <button
                                    type="button"
                                    class="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-4 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-200 dark:hover:bg-rose-900/40"
                                    (click)="loadData()"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">refresh</mat-icon>
                                    <span>{{ t('settings.profile.save_error') }}</span>
                                </button>
                            </div>

                            <div
                                *ngIf="!loading() && !error() && !hasCards()"
                                class="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200/90 px-5 py-14 text-center dark:border-zinc-800"
                            >
                                <div
                                    class="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                                >
                                    <mat-icon aria-hidden="true">credit_card_off</mat-icon>
                                </div>
                                <h3 class="mt-4 text-base font-semibold text-zinc-900 dark:text-white">
                                    {{ t('addCredits.noCards') }}
                                </h3>
                                <p class="mt-1 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
                                    {{ t('addCredits.noCardsDesc') }}
                                </p>
                                <button
                                    type="button"
                                    class="mt-5 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                                    (click)="openAddCardDialog()"
                                    [disabled]="loading() || !billingActionsAllowed()"
                                >
                                    <mat-icon
                                        class="!h-4 !w-4 !text-base !text-white dark:!text-zinc-900"
                                        aria-hidden="true"
                                        >add</mat-icon
                                    >
                                    <span>{{ t('addCredits.addCard') }}</span>
                                </button>
                            </div>

                            <div *ngIf="!loading() && !error() && hasCards()" class="flex flex-col gap-2.5">
                                <app-payment-card
                                    *ngFor="let card of cards(); let i = index"
                                    [card]="card"
                                    [isDefault]="card.isDefault"
                                    (setDefault)="onCardSetDefault($event)"
                                    (delete)="onCardDeleted($event)"
                                    class="block"
                                ></app-payment-card>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Right Column: Auto-Recharge & Subscription Plans -->
                <aside class="flex flex-col gap-6">
                    <!-- Auto-Recharge Card -->
                    <div
                        class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 md:p-6"
                    >
                        <div class="flex items-start gap-3">
                            <div
                                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/85 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                            >
                                <mat-icon aria-hidden="true">autorenew</mat-icon>
                            </div>
                            <div>
                                <h3 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                                    {{ t('addCredits.autoRecharge.title') }}
                                </h3>
                                <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                                    {{ t('addCredits.autoRecharge.subtitle') }}
                                </p>
                            </div>
                        </div>

                        <div *ngIf="autoRechargeConfig()?.hasAutoCharge" class="mt-5 space-y-4">
                            <div
                                class="inline-flex items-center gap-2 rounded-full border border-emerald-200/90 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300"
                            >
                                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true"></span>
                                {{ t('addCredits.autoRecharge.status.active') }}
                            </div>
                            <div class="grid grid-cols-2 gap-3">
                                <div
                                    class="rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                                >
                                    <span class="text-xs text-zinc-500 dark:text-zinc-400">
                                        {{ t('addCredits.autoRecharge.dialog.balanceThreshold') }}
                                    </span>
                                    <p class="mt-1 text-sm font-semibold tabular-nums text-zinc-900 dark:text-white">
                                        {{ autoRechargeConfig()?.minThreshold }} credits
                                    </p>
                                </div>
                                <div
                                    class="rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                                >
                                    <span class="text-xs text-zinc-500 dark:text-zinc-400">
                                        {{ t('addCredits.autoRecharge.dialog.rechargeAmount') }}
                                    </span>
                                    <p class="mt-1 text-sm font-semibold tabular-nums text-zinc-900 dark:text-white">
                                        {{ autoRechargeConfig()?.minRecharge }} credits
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div *ngIf="!autoRechargeConfig()?.hasAutoCharge" class="mt-5">
                            <div
                                class="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                            >
                                <span class="h-1.5 w-1.5 rounded-full bg-zinc-400" aria-hidden="true"></span>
                                {{ t('addCredits.autoRecharge.status.inactive') }}
                            </div>
                            <p class="mt-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                                {{ t('addCredits.autoRecharge.description') }}
                            </p>
                        </div>

                        <button
                            type="button"
                            class="mt-5 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-zinc-200/90 bg-white px-4 text-sm font-semibold text-zinc-800 shadow-xs transition hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                            (click)="openAutoRechargeSettings()"
                            [disabled]="loading()"
                        >
                            <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">settings</mat-icon>
                            <span>{{ t('addCredits.autoRecharge.configure') }}</span>
                        </button>
                    </div>

                    <!-- Subscription Plans Teaser Card -->
                    <div
                        class="rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 md:p-6"
                    >
                        <div class="flex items-center gap-3">
                            <div
                                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/85 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                            >
                                <mat-icon aria-hidden="true">verified</mat-icon>
                            </div>
                            <h3 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                                {{ t('addCredits.subscriptionPlans.title') }}
                            </h3>
                        </div>

                        <p class="mt-4 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                            {{ t('addCredits.subscriptionPlans.description') }}
                        </p>

                        <div class="mt-5 grid grid-cols-3 gap-2" *ngIf="pricingPlansLoading()">
                            <div class="h-20 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800"></div>
                            <div class="h-20 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800"></div>
                            <div class="h-20 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800"></div>
                        </div>

                        <div
                            class="mt-5 grid gap-2"
                            *ngIf="!pricingPlansLoading() && sidebarPlanTiers().length > 0"
                            [ngStyle]="{
                                'grid-template-columns':
                                    'repeat(' + sidebarPlanTiers().length + ', minmax(0, 1fr))',
                            }"
                        >
                            <div
                                class="relative rounded-xl p-3 text-center transition"
                                *ngFor="let tier of sidebarPlanTiers(); trackBy: trackBySidebarTier"
                                [ngClass]="
                                    tier.isBestValue
                                        ? 'border-2 border-zinc-900 bg-zinc-50/70 dark:border-zinc-100 dark:bg-zinc-950/60'
                                        : 'border border-zinc-200/85 bg-white dark:border-zinc-800 dark:bg-zinc-950/30'
                                "
                            >
                                <span
                                    class="mb-2 inline-flex rounded-full bg-zinc-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white dark:bg-zinc-100 dark:text-zinc-900"
                                    *ngIf="tier.isBestValue"
                                >
                                    {{ t('addCredits.subscriptionPlans.bestValue') }}
                                </span>
                                <span
                                    class="block text-lg font-bold tabular-nums text-zinc-900 dark:text-white"
                                >
                                    \${{ tier.plan.amount | number: '1.0-0' }}
                                </span>
                                <span class="mt-1 block truncate text-xs text-zinc-500 dark:text-zinc-400">
                                    {{ tier.label }}
                                </span>
                            </div>
                        </div>

                        <button
                            type="button"
                            class="mt-5 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-zinc-200/90 bg-white px-4 text-sm font-semibold text-zinc-800 shadow-xs transition hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                            [routerLink]="['/subscription-plans']"
                        >
                            <span>{{ t('addCredits.subscriptionPlans.viewAllPlans') }}</span>
                            <mat-icon class="!h-4 !w-4 !text-base" aria-hidden="true">arrow_forward</mat-icon>
                        </button>
                    </div>
                </aside>
            </div>
        </main>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/add-credits/add-credits.component.scss */\n:host {\n  display: contents;\n}\n.add-credits-container mat-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.add-credits-container app-payment-card {\n  display: block;\n}\n.credits-promo-card {\n  border-radius: 1rem;\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  background:\n    linear-gradient(\n      105deg,\n      rgba(238, 242, 255, 0.92) 0%,\n      rgba(239, 246, 255, 0.78) 52%,\n      #ffffff 100%);\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  padding: 1.25rem 1.5rem 1.5rem;\n}\n:host-context(.dark) .credits-promo-card {\n  background:\n    linear-gradient(\n      105deg,\n      rgba(30, 27, 75, 0.55) 0%,\n      rgba(15, 23, 42, 0.9) 55%,\n      rgba(24, 24, 27, 0.95) 100%);\n  border-color: rgba(49, 46, 129, 0.65);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);\n}\n.credits-promo-card__badge {\n  display: inline-flex;\n  margin: 0 0 0.65rem;\n  padding: 0.2rem 0.65rem;\n  border-radius: 999px;\n  border: 1px solid rgba(199, 210, 254, 0.95);\n  background: rgba(255, 255, 255, 0.9);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: #3730a3;\n}\n:host-context(.dark) .credits-promo-card__badge {\n  background: rgba(30, 27, 75, 0.7);\n  border-color: rgba(79, 70, 229, 0.45);\n  color: #c7d2fe;\n}\n.credits-promo-card__title {\n  margin: 0 0 0.5rem;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.3;\n  letter-spacing: -0.01em;\n  color: #18181b;\n}\n:host-context(.dark) .credits-promo-card__title {\n  color: #fafafa;\n}\n.credits-promo-card__text,\n.credits-promo-card__note {\n  margin: 0 0 0.5rem;\n  max-width: 44rem;\n  font-size: 0.875rem;\n  line-height: 1.55;\n  color: #3f3f46;\n}\n:host-context(.dark) .credits-promo-card__text,\n:host-context(.dark) .credits-promo-card__note {\n  color: #d4d4d8;\n}\n.credits-promo-card__note {\n  font-size: 0.75rem;\n  color: #52525b;\n}\n:host-context(.dark) .credits-promo-card__note {\n  color: #a1a1aa;\n}\n.credits-promo-card__deadline {\n  margin: 0.25rem 0 0;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: #3730a3;\n}\n:host-context(.dark) .credits-promo-card__deadline {\n  color: #c7d2fe;\n}\n.credits-promo-strip {\n  display: flex;\n  gap: 0.75rem;\n  margin-bottom: 1.25rem;\n  padding: 0.75rem 1rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(238, 242, 255, 0.9) 0%,\n      rgba(239, 246, 255, 0.75) 55%,\n      #ffffff 100%);\n  font-size: 0.875rem;\n}\n:host-context(.dark) .credits-promo-strip {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(30, 27, 75, 0.5) 0%,\n      rgba(15, 23, 42, 0.85) 55%,\n      rgba(24, 24, 27, 0.9) 100%);\n  border-color: rgba(49, 46, 129, 0.6);\n}\n.credits-promo-strip__icon {\n  margin-top: 0.125rem;\n  flex-shrink: 0;\n  color: #4338ca;\n}\n:host-context(.dark) .credits-promo-strip__icon {\n  color: #818cf8;\n}\n.credits-promo-strip__text {\n  margin: 0;\n  flex: 1 1 0;\n  line-height: 1.55;\n  font-variant-numeric: tabular-nums;\n  color: #27272a;\n}\n:host-context(.dark) .credits-promo-strip__text {\n  color: #e4e4e7;\n}\n/*# sourceMappingURL=add-credits.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddCreditsComponent, { className: "AddCreditsComponent", filePath: "src/app/modules/add-credits/add-credits.component.ts", lineNumber: 80 });
})();
export {
  AddCreditsComponent
};
//# sourceMappingURL=chunk-ZJ2SSBOW.js.map
