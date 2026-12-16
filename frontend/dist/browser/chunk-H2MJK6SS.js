import {
  UNIFIED_FLOW_COST_ESTIMATES,
  formatUsd,
  hasDepletedUnifiedCredits,
  resolveProductUnitRate,
  resolveUnifiedPlanTier
} from "./chunk-SXOKGPQ7.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-RSNAJTRJ.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import {
  UserService
} from "./chunk-DWI6MM5S.js";
import {
  TranslocoModule,
  TranslocoPipe,
  takeUntilDestroyed
} from "./chunk-MTVFKSFA.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-6EMV4K5Y.js";
import {
  CommonModule,
  Component,
  DestroyRef,
  Input,
  NgClass,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ZLFIHVQ6.js";

// src/app/modules/smart-enroll/projects/unified-credit-chip.component.ts
var _c0 = (a0) => ({ focus: a0 });
function UnifiedCreditChipComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.guardError ? "bg-rose-400/20 dark:bg-rose-500/20" : "bg-indigo-400/25 dark:bg-indigo-500/20");
  }
}
function UnifiedCreditChipComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13)(1, "mat-icon", 18);
    \u0275\u0275text(2, "science");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Sandbox \xB7 $0.00 / ", ctx_r0.estimate.unit, " ");
  }
}
function UnifiedCreditChipComponent_Conditional_18_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 from ", ctx_r0.usd(ctx_r0.estimate.from, 3), " on plans ");
  }
}
function UnifiedCreditChipComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14)(1, "span", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, UnifiedCreditChipComponent_Conditional_18_Conditional_5_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("matTooltip", ctx_r0.estimate.flowLabel + (ctx_r0.estimate.note ? " \xB7 " + ctx_r0.estimate.note : ""));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.usd(ctx_r0.currentRate(), 3), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/ ", ctx_r0.estimate.unit, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.planInfo().isPaidPlan && ctx_r0.estimate.from < ctx_r0.currentRate() ? 5 : -1);
  }
}
function UnifiedCreditChipComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "mat-icon", 23);
    \u0275\u0275text(2, " warning ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 24)(4, "strong", 25);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 26);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const billErr_r2 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, "smartEnrollProjects.billingGuard." + billErr_r2.code + ".title"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", billErr_r2.message || \u0275\u0275pipeBind1(9, 4, "smartEnrollProjects.billingGuard." + billErr_r2.code + ".body"), " ");
  }
}
function UnifiedCreditChipComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "mat-icon", 27);
    \u0275\u0275text(2, " info ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "smartEnrollProjects.billingGuard.lowCreditsWarning"));
  }
}
var UnifiedCreditChipComponent = class _UnifiedCreditChipComponent {
  constructor() {
    this._userService = inject(UserService);
    this._destroyRef = inject(DestroyRef);
    this.guardError = null;
    this.credits = signal(null);
    this.sandboxMode = signal(false);
    this.planInfo = signal({
      tier: "payg",
      label: "Pay-as-you-go",
      isPaidPlan: false
    });
    this.isDepleted = computed(() => hasDepletedUnifiedCredits(this.credits(), this.sandboxMode()));
    this.currentRate = computed(() => resolveProductUnitRate(this.product, this.planInfo().tier));
    this._userService.user$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((user) => this._applyUser(user));
  }
  get estimate() {
    return UNIFIED_FLOW_COST_ESTIMATES[this.product] ?? UNIFIED_FLOW_COST_ESTIMATES.smartEnroll;
  }
  balanceLabel() {
    const credits = this.credits();
    return credits == null ? "\u2014" : formatUsd(credits, 2);
  }
  usd(value, digits = 2) {
    return formatUsd(value, digits);
  }
  _applyUser(user) {
    if (!user)
      return;
    const credits = Number(user.credits);
    this.credits.set(Number.isFinite(credits) ? Math.round(credits * 100) / 100 : null);
    this.sandboxMode.set(Boolean(user.clientSettings?.sandboxMode ?? user.settings?.sandboxMode ?? false));
    this.planInfo.set(resolveUnifiedPlanTier(user));
  }
  static {
    this.\u0275fac = function UnifiedCreditChipComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UnifiedCreditChipComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UnifiedCreditChipComponent, selectors: [["unified-credit-chip"]], inputs: { product: "product", guardError: "guardError" }, decls: 29, vars: 12, consts: [["data-testid", "unified-credit-chip", 1, "relative", "mb-5", "overflow-hidden", "rounded-2xl", "border", "px-4", "py-3.5", "text-sm", "transition-colors", 3, "ngClass"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "-top-10", "-right-8", "h-28", "w-28", "rounded-full", "blur-2xl", 3, "ngClass"], [1, "relative", "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-center", "sm:justify-between"], [1, "flex", "min-w-0", "flex-wrap", "items-center", "gap-3"], [1, "flex", "items-center", "gap-2.5"], ["aria-hidden", "true", 1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", 3, "ngClass"], [1, "!h-[18px]", "!w-[18px]", "!text-[18px]", "!text-current"], [1, "leading-tight"], [1, "text-[11px]", "font-medium", "text-stone-500", "dark:text-stone-400"], [1, "text-sm", "font-semibold", "tabular-nums", "text-stone-950", "dark:text-white"], ["aria-hidden", "true", 1, "hidden", "h-7", "w-px", "bg-stone-200/80", "dark:bg-gray-800", "sm:inline-block"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-stone-200", "bg-white/85", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-stone-800", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-emerald-800", "dark:border-emerald-900/60", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "inline-flex", "items-center", "gap-1", "text-xs", "text-stone-600", "dark:text-stone-300", 3, "matTooltip"], [1, "flex", "shrink-0", "items-center", "gap-2", "text-xs", "font-semibold"], ["routerLink", "/subscription-plans", 1, "inline-flex", "items-center", "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-1.5", "text-stone-700", "transition", "hover:bg-stone-50", "hover:text-stone-950", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "queryParams"], ["routerLink", "/add-credits", 1, "inline-flex", "items-center", "gap-1", "rounded-xl", "bg-stone-950", "px-3.5", "py-1.5", "text-white", "transition", "hover:bg-stone-800", "dark:bg-white", "dark:text-stone-950", "dark:hover:bg-stone-200"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-current"], [1, "relative", "mt-3", "flex", "items-start", "gap-2", "border-t", "border-rose-200/75", "pt-2.5", "text-xs", "text-rose-950", "dark:border-rose-900/50", "dark:text-rose-100"], ["data-testid", "unified-credit-chip-depleted-notice", 1, "relative", "mt-3", "flex", "items-center", "gap-2", "border-t", "border-indigo-200/70", "pt-2.5", "text-xs", "font-medium", "text-indigo-950", "dark:border-indigo-800/50", "dark:text-indigo-100"], [1, "font-semibold", "tabular-nums", "text-stone-950", "dark:text-white"], [1, "text-stone-500", "dark:text-stone-400"], [1, "!h-4", "!w-4", "!text-[16px]", "shrink-0", "text-rose-600", "dark:text-rose-400"], [1, "m-0", "leading-5"], [1, "font-semibold"], [1, "ml-1", "opacity-90"], [1, "!h-4", "!w-4", "!text-[16px]", "shrink-0", "text-indigo-600", "dark:text-indigo-300"]], template: function UnifiedCreditChipComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, UnifiedCreditChipComponent_Conditional_1_Template, 1, 1, "span", 1);
        \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "span", 5)(6, "mat-icon", 6);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 7)(9, "div", 8);
        \u0275\u0275text(10, " Unified Credits ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 9);
        \u0275\u0275text(12);
        \u0275\u0275elementEnd()()();
        \u0275\u0275element(13, "span", 10);
        \u0275\u0275elementStart(14, "div", 11)(15, "span", 12);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd();
        \u0275\u0275template(17, UnifiedCreditChipComponent_Conditional_17_Template, 4, 1, "span", 13)(18, UnifiedCreditChipComponent_Conditional_18_Template, 6, 4, "span", 14);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "div", 15)(20, "a", 16);
        \u0275\u0275text(21, " Plans & pricing ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "a", 17)(23, "mat-icon", 18);
        \u0275\u0275text(24, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "span");
        \u0275\u0275text(26, "Add credits");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(27, UnifiedCreditChipComponent_Conditional_27_Template, 10, 6, "div", 19)(28, UnifiedCreditChipComponent_Conditional_28_Template, 6, 3, "div", 20);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_9_0;
        \u0275\u0275property("ngClass", ctx.guardError ? "border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 shadow-sm dark:border-rose-900/60 dark:from-rose-950/55 dark:via-gray-900/90 dark:to-indigo-950/40" : ctx.isDepleted() ? "border-indigo-200/90 bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 shadow-sm dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45" : "border-stone-200/90 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900/75");
        \u0275\u0275attribute("role", ctx.guardError ? "alert" : "status");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.guardError || ctx.isDepleted() ? 1 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275property("ngClass", ctx.guardError ? "border-rose-500/20 bg-gradient-to-br from-rose-600 to-indigo-600 text-white shadow-sm" : ctx.isDepleted() ? "border-indigo-500/20 bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm" : "border-blue-100 bg-blue-50 text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/50 dark:text-blue-400");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.guardError ? "error_outline" : "account_balance_wallet", " ");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", ctx.balanceLabel(), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.planInfo().label, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.sandboxMode() ? 17 : 18);
        \u0275\u0275advance(3);
        \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(10, _c0, ctx.estimate.pricingFocus));
        \u0275\u0275advance(7);
        \u0275\u0275conditional((tmp_9_0 = ctx.guardError) ? 27 : ctx.isDepleted() ? 28 : -1, tmp_9_0);
      }
    }, dependencies: [CommonModule, NgClass, RouterModule, RouterLink, MatIconModule, MatIcon, MatTooltipModule, MatTooltip, TranslocoModule, TranslocoPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UnifiedCreditChipComponent, [{
    type: Component,
    args: [{
      selector: "unified-credit-chip",
      standalone: true,
      imports: [CommonModule, RouterModule, MatIconModule, MatTooltipModule, TranslocoModule],
      template: `
        <div
            class="relative mb-5 overflow-hidden rounded-2xl border px-4 py-3.5 text-sm transition-colors"
            [ngClass]="
                guardError
                    ? 'border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 shadow-sm dark:border-rose-900/60 dark:from-rose-950/55 dark:via-gray-900/90 dark:to-indigo-950/40'
                    : isDepleted()
                      ? 'border-indigo-200/90 bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 shadow-sm dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45'
                      : 'border-stone-200/90 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900/75'
            "
            [attr.role]="guardError ? 'alert' : 'status'"
            data-testid="unified-credit-chip"
        >
            @if (guardError || isDepleted()) {
                <span
                    class="pointer-events-none absolute -top-10 -right-8 h-28 w-28 rounded-full blur-2xl"
                    [ngClass]="
                        guardError
                            ? 'bg-rose-400/20 dark:bg-rose-500/20'
                            : 'bg-indigo-400/25 dark:bg-indigo-500/20'
                    "
                    aria-hidden="true"
                ></span>
            }

            <div class="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex min-w-0 flex-wrap items-center gap-3">
                    <!-- Wallet / Alert icon badge + Balance -->
                    <div class="flex items-center gap-2.5">
                        <span
                            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                            [ngClass]="
                                guardError
                                    ? 'border-rose-500/20 bg-gradient-to-br from-rose-600 to-indigo-600 text-white shadow-sm'
                                    : isDepleted()
                                      ? 'border-indigo-500/20 bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm'
                                      : 'border-blue-100 bg-blue-50 text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/50 dark:text-blue-400'
                            "
                            aria-hidden="true"
                        >
                            <mat-icon class="!h-[18px] !w-[18px] !text-[18px] !text-current">
                                {{ guardError ? 'error_outline' : 'account_balance_wallet' }}
                            </mat-icon>
                        </span>
                        <div class="leading-tight">
                            <div class="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                                Unified Credits
                            </div>
                            <div class="text-sm font-semibold tabular-nums text-stone-950 dark:text-white">
                                {{ balanceLabel() }}
                            </div>
                        </div>
                    </div>

                    <span
                        class="hidden h-7 w-px bg-stone-200/80 dark:bg-gray-800 sm:inline-block"
                        aria-hidden="true"
                    ></span>

                    <!-- Active Global Plan + Effective Rate (or Sandbox indicator) -->
                    <div class="flex flex-wrap items-center gap-2">
                        <span
                            class="inline-flex items-center rounded-full border border-stone-200 bg-white/85 px-2.5 py-0.5 text-xs font-semibold text-stone-800 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200"
                        >
                            {{ planInfo().label }}
                        </span>

                        @if (sandboxMode()) {
                            <span
                                class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-current">science</mat-icon>
                                Sandbox \xB7 $0.00 / {{ estimate.unit }}
                            </span>
                        } @else {
                            <span
                                class="inline-flex items-center gap-1 text-xs text-stone-600 dark:text-stone-300"
                                [matTooltip]="estimate.flowLabel + (estimate.note ? ' \xB7 ' + estimate.note : '')"
                            >
                                <span class="font-semibold tabular-nums text-stone-950 dark:text-white">
                                    {{ usd(currentRate(), 3) }}
                                </span>
                                <span>/ {{ estimate.unit }}</span>
                                @if (!planInfo().isPaidPlan && estimate.from < currentRate()) {
                                    <span class="text-stone-500 dark:text-stone-400">
                                        \xB7 from {{ usd(estimate.from, 3) }} on plans
                                    </span>
                                }
                            </span>
                        }
                    </div>
                </div>

                <!-- Right Actions (single unified CTA pair) -->
                <div class="flex shrink-0 items-center gap-2 text-xs font-semibold">
                    <a
                        routerLink="/subscription-plans"
                        [queryParams]="{ focus: estimate.pricingFocus }"
                        class="inline-flex items-center rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-stone-700 transition hover:bg-stone-50 hover:text-stone-950 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                    >
                        Plans &amp; pricing
                    </a>
                    <a
                        routerLink="/add-credits"
                        class="inline-flex items-center gap-1 rounded-xl bg-stone-950 px-3.5 py-1.5 text-white transition hover:bg-stone-800 dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200"
                    >
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-current">add</mat-icon>
                        <span>Add credits</span>
                    </a>
                </div>
            </div>

            @if (guardError; as billErr) {
                <div
                    class="relative mt-3 flex items-start gap-2 border-t border-rose-200/75 pt-2.5 text-xs text-rose-950 dark:border-rose-900/50 dark:text-rose-100"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px] shrink-0 text-rose-600 dark:text-rose-400">
                        warning
                    </mat-icon>
                    <p class="m-0 leading-5">
                        <strong class="font-semibold">
                            {{ 'smartEnrollProjects.billingGuard.' + billErr.code + '.title' | transloco }}:
                        </strong>
                        <span class="ml-1 opacity-90">
                            {{
                                billErr.message ||
                                    ('smartEnrollProjects.billingGuard.' + billErr.code + '.body' | transloco)
                            }}
                        </span>
                    </p>
                </div>
            } @else if (isDepleted()) {
                <div
                    class="relative mt-3 flex items-center gap-2 border-t border-indigo-200/70 pt-2.5 text-xs font-medium text-indigo-950 dark:border-indigo-800/50 dark:text-indigo-100"
                    data-testid="unified-credit-chip-depleted-notice"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px] shrink-0 text-indigo-600 dark:text-indigo-300">
                        info
                    </mat-icon>
                    <span>{{ 'smartEnrollProjects.billingGuard.lowCreditsWarning' | transloco }}</span>
                </div>
            }
        </div>
    `
    }]
  }], () => [], { product: [{
    type: Input,
    args: [{ required: true }]
  }], guardError: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UnifiedCreditChipComponent, { className: "UnifiedCreditChipComponent", filePath: "src/app/modules/smart-enroll/projects/unified-credit-chip.component.ts", lineNumber: 176 });
})();

export {
  UnifiedCreditChipComponent
};
//# sourceMappingURL=chunk-H2MJK6SS.js.map
