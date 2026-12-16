import {
  UnifiedCreditChipComponent
} from "./chunk-H2MJK6SS.js";
import {
  SmartFleetService
} from "./chunk-4NOKPMFU.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-LW5VPDEG.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import {
  AccountEnvironmentService
} from "./chunk-TKHSV5E7.js";
import {
  MatSnackBar
} from "./chunk-IEDGIT2X.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-MTVFKSFA.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-6EMV4K5Y.js";
import {
  CommonModule,
  Component,
  EventEmitter,
  NgClass,
  Output,
  ViewEncapsulation,
  catchError,
  computed,
  effect,
  firstValueFrom,
  forkJoin,
  inject,
  of,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ZLFIHVQ6.js";
import {
  __async
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-fleet/fleet-nav.component.ts
var _c0 = (a0) => ({ count: a0 });
var _forTrack0 = ($index, $item) => $item.link;
function FleetNavComponent_For_4_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r0.criticalAlertsCount() > 0 ? "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300" : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200");
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(1, 3, "smartFleet.nav.openAlertsCount", \u0275\u0275pureFunction1(6, _c0, ctx_r0.openAlertsCount())));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.openAlertsCount() > 99 ? "99+" : ctx_r0.openAlertsCount(), " ");
  }
}
function FleetNavComponent_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 2)(1, "mat-icon", 5);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 6);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, FleetNavComponent_For_4_Conditional_6_Template, 3, 8, "span", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", item_r2.link)("ngClass", ctx_r0.isActive(item_r2) ? "text-amber-600 dark:text-amber-400" : "text-stone-600 hover:bg-stone-100/80 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-800/70 dark:hover:text-white");
    \u0275\u0275attribute("aria-current", ctx_r0.isActive(item_r2) ? "page" : null);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 6, item_r2.label));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r2.showAlertBadge && ctx_r0.openAlertsCount() > 0 ? 6 : -1);
  }
}
function FleetNavComponent_Conditional_5_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 15);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "smartFleet.sandbox.loadingDemo"));
  }
}
function FleetNavComponent_Conditional_5_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 16);
    \u0275\u0275text(1, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "smartFleet.sandbox.loadDemo"));
  }
}
function FleetNavComponent_Conditional_5_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 15);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "smartFleet.sandbox.resettingDemo"));
  }
}
function FleetNavComponent_Conditional_5_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 16);
    \u0275\u0275text(1, "restart_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "smartFleet.sandbox.resetDemo"));
  }
}
function FleetNavComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "div", 8)(3, "span", 9);
    \u0275\u0275element(4, "span", 10);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 11);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 12)(11, "button", 13);
    \u0275\u0275listener("click", function FleetNavComponent_Conditional_5_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.seedDemo());
    });
    \u0275\u0275template(12, FleetNavComponent_Conditional_5_Conditional_12_Template, 4, 3)(13, FleetNavComponent_Conditional_5_Conditional_13_Template, 5, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 14);
    \u0275\u0275listener("click", function FleetNavComponent_Conditional_5_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.resetDemo());
    });
    \u0275\u0275template(15, FleetNavComponent_Conditional_5_Conditional_15_Template, 4, 3)(16, FleetNavComponent_Conditional_5_Conditional_16_Template, 5, 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 7, "smartFleet.sandbox.labTitle"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 9, "smartFleet.sandbox.labTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 11, "smartFleet.sandbox.instantIndicator"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.sandboxWorking());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.sandboxAction() === "seed" ? 12 : 13);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.sandboxWorking());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.sandboxAction() === "reset" ? 15 : 16);
  }
}
function FleetNavComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "unified-credit-chip", 4);
  }
}
var FleetNavComponent = class _FleetNavComponent {
  constructor() {
    this._router = inject(Router);
    this._fleet = inject(SmartFleetService);
    this._snackBar = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this.env = inject(AccountEnvironmentService);
    this.sandboxDemoAction = new EventEmitter();
    this.sandboxAction = signal(null);
    this.sandboxWorking = computed(() => this.sandboxAction() !== null);
    this.openAlertsCount = computed(() => this._fleet.dashboard()?.alerts?.openTotal ?? 0);
    this.criticalAlertsCount = computed(() => this._fleet.dashboard()?.alerts?.severity?.open?.critical ?? 0);
    this.items = [
      {
        link: "/smart-fleet",
        exact: true,
        icon: "space_dashboard",
        label: "smartFleet.nav.overview"
      },
      {
        link: "/smart-fleet/assets",
        exact: false,
        icon: "directions_car",
        label: "smartFleet.nav.assets"
      },
      {
        link: "/smart-fleet/watch-rules",
        exact: false,
        icon: "rule",
        label: "smartFleet.nav.watchRules"
      },
      {
        link: "/smart-fleet/alerts",
        exact: false,
        icon: "notifications_active",
        label: "smartFleet.nav.alerts",
        showAlertBadge: true
      },
      {
        link: "/smart-fleet/live-demo",
        exact: false,
        icon: "view_in_ar",
        label: "smartFleet.nav.liveDemo"
      }
    ];
    effect(() => {
      if (this.env.isAuthenticated()) {
        this._fleet.ensureDashboard();
      }
    });
  }
  ngOnInit() {
    if (this.env.isAuthenticated()) {
      this._fleet.ensureDashboard();
    }
  }
  isActive(item) {
    return this._router.isActive(item.link, {
      paths: item.exact ? "exact" : "subset",
      queryParams: "ignored",
      fragment: "ignored",
      matrixParams: "ignored"
    });
  }
  seedDemo() {
    return __async(this, null, function* () {
      if (this.sandboxWorking())
        return;
      this.sandboxAction.set("seed");
      try {
        yield firstValueFrom(this._fleet.seedSandboxDemo());
        yield this._refreshFleetData();
        this.sandboxDemoAction.emit("seeded");
        this._snackBar.open(this._transloco.translate("smartFleet.sandbox.seedSuccess"), void 0, { duration: 3500 });
      } catch (err) {
        console.error("[SmartFleet] seedSandboxDemo error", err);
        this._snackBar.open(this._transloco.translate("smartFleet.sandbox.seedError"), void 0, { duration: 4e3 });
      } finally {
        this.sandboxAction.set(null);
      }
    });
  }
  resetDemo() {
    return __async(this, null, function* () {
      if (this.sandboxWorking())
        return;
      this.sandboxAction.set("reset");
      try {
        yield firstValueFrom(this._fleet.resetSandboxDemo());
        yield this._refreshFleetData();
        this.sandboxDemoAction.emit("reset");
        this._snackBar.open(this._transloco.translate("smartFleet.sandbox.resetSuccess"), void 0, { duration: 3500 });
      } catch (err) {
        console.error("[SmartFleet] resetSandboxDemo error", err);
        this._snackBar.open(this._transloco.translate("smartFleet.sandbox.resetError"), void 0, { duration: 4e3 });
      } finally {
        this.sandboxAction.set(null);
      }
    });
  }
  _currentAssetFilters() {
    const tree = this._router.parseUrl(this._router.url);
    const type = tree.queryParams["type"];
    return type === "driver" || type === "vehicle" ? { type } : {};
  }
  _refreshFleetData() {
    return __async(this, null, function* () {
      yield firstValueFrom(forkJoin([
        this._fleet.getDashboard().pipe(catchError(() => of(null))),
        this._fleet.getAssets(this._currentAssetFilters()).pipe(catchError(() => of(null))),
        this._fleet.getWatchRules().pipe(catchError(() => of(null))),
        this._fleet.getAlerts().pipe(catchError(() => of(null))),
        this._fleet.getPlanOverview().pipe(catchError(() => of(null)))
      ]));
    });
  }
  static {
    this.\u0275fac = function FleetNavComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FleetNavComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetNavComponent, selectors: [["fleet-nav"]], outputs: { sandboxDemoAction: "sandboxDemoAction" }, decls: 7, vars: 4, consts: [[1, "flex", "flex-col", "gap-3"], [1, "fleet-nav", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "fleet-nav__link", "rounded-lg", "font-medium", "transition-colors", 3, "routerLink", "ngClass"], ["role", "region", 1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "border-amber-300/80", "bg-white", "px-4", "py-2.5", "text-sm", "shadow-sm", "dark:border-amber-500/30", "dark:bg-gray-900"], ["product", "smartFleet", 1, "block", "[&>div]:!mb-0"], [1, "shrink-0"], [1, "fleet-nav__label"], [1, "inline-flex", "min-w-[1.25rem]", "items-center", "justify-center", "rounded-full", "px-1.5", "py-0.5", "text-[11px]", "font-semibold", "leading-none", "tabular-nums", 3, "ngClass"], [1, "flex", "min-w-0", "flex-wrap", "items-center", "gap-2.5"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "bg-amber-100", "px-2.5", "py-1", "text-xs", "font-semibold", "text-amber-800", "dark:bg-amber-900/40", "dark:text-amber-200"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-emerald-500"], [1, "text-xs", "text-stone-600", "dark:text-stone-300", "sm:text-sm"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-amber-600", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "shadow-sm", "hover:bg-amber-700", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:bg-amber-500", "dark:text-gray-950", "dark:hover:bg-amber-400", 3, "click", "disabled"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-300", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-stone-700", "hover:bg-stone-50", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "click", "disabled"], ["diameter", "14"], [1, "!h-4", "!w-4", "!text-[16px]", "leading-4"]], template: function FleetNavComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "nav", 1);
        \u0275\u0275pipe(2, "transloco");
        \u0275\u0275repeaterCreate(3, FleetNavComponent_For_4_Template, 7, 8, "a", 2, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, FleetNavComponent_Conditional_5_Template, 17, 13, "div", 3)(6, FleetNavComponent_Conditional_6_Template, 1, 0, "unified-credit-chip", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 2, "smartFleet.title"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.items);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.env.isSandboxModeActive() ? 5 : 6);
      }
    }, dependencies: [CommonModule, NgClass, RouterModule, RouterLink, TranslocoModule, TranslocoPipe, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, UnifiedCreditChipComponent], styles: ['/* angular:styles/component:scss;111cf1a3cb61217d6729a05250acf68126348f0b477d2faa67342fb751075f56;/private/tmp/promote-scan-list/smart-agent/dev/frontend/src/app/modules/smart-fleet/fleet-nav.component.ts */\nfleet-nav {\n  display: block;\n}\nfleet-nav .fleet-nav {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: stretch;\n  gap: 0.25rem;\n  width: 100%;\n  padding-inline: 0.5rem;\n  overflow-x: auto;\n  overflow-y: hidden;\n  scroll-snap-type: inline proximity;\n  overscroll-behavior-x: contain;\n  scrollbar-width: none;\n  -webkit-overflow-scrolling: touch;\n}\nfleet-nav .fleet-nav::-webkit-scrollbar {\n  display: none;\n}\nfleet-nav .fleet-nav__link {\n  position: relative;\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  min-height: 2.875rem;\n  padding: 0.625rem 0.875rem;\n  white-space: nowrap;\n  scroll-snap-align: start;\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n}\nfleet-nav .fleet-nav__link:focus-visible {\n  outline: 2px solid var(--fleet-accent);\n  outline-offset: -2px;\n  border-radius: 0.5rem;\n}\nfleet-nav .fleet-nav__link[aria-current=page] {\n  color: var(--fleet-accent);\n  font-weight: 600;\n}\nfleet-nav .fleet-nav__link[aria-current=page]::after {\n  content: "";\n  position: absolute;\n  inset: auto 0 0;\n  border-block-end: 3px solid var(--fleet-accent);\n}\nfleet-nav .fleet-nav__link mat-icon {\n  flex-shrink: 0;\n  width: 1.125rem;\n  height: 1.125rem;\n  font-size: 1.125rem;\n  line-height: 1.125rem;\n}\nfleet-nav .fleet-nav__label {\n  font-size: 0.875rem;\n  line-height: 1.25;\n}\nfleet-nav .mat-mdc-progress-spinner {\n  --mdc-circular-progress-active-indicator-color: currentColor;\n}\n@media (min-width: 1024px) {\n  fleet-nav .fleet-nav {\n    gap: 0.5rem;\n    max-height: 52px;\n    padding-inline: 0.75rem;\n  }\n  fleet-nav .fleet-nav__link {\n    min-height: 3rem;\n    max-height: 3.25rem;\n    padding: 0.625rem 0.9rem;\n  }\n}\n/*# sourceMappingURL=fleet-nav.component.css.map */\n'], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetNavComponent, [{
    type: Component,
    args: [{ selector: "fleet-nav", standalone: true, imports: [
      CommonModule,
      RouterModule,
      TranslocoModule,
      MatIconModule,
      MatProgressSpinnerModule,
      UnifiedCreditChipComponent
    ], encapsulation: ViewEncapsulation.None, template: `
        <div class="flex flex-col gap-3">
            <nav
                class="fleet-nav rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
                [attr.aria-label]="'smartFleet.title' | transloco"
            >
                @for (item of items; track item.link) {
                    <a
                        [routerLink]="item.link"
                        class="fleet-nav__link rounded-lg font-medium transition-colors"
                        [attr.aria-current]="isActive(item) ? 'page' : null"
                        [ngClass]="
                            isActive(item)
                                ? 'text-amber-600 dark:text-amber-400'
                                : 'text-stone-600 hover:bg-stone-100/80 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-800/70 dark:hover:text-white'
                        "
                    >
                        <mat-icon class="shrink-0">{{ item.icon }}</mat-icon>
                        <span class="fleet-nav__label">{{ item.label | transloco }}</span>
                        @if (item.showAlertBadge && openAlertsCount() > 0) {
                            <span
                                class="inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none tabular-nums"
                                [ngClass]="
                                    criticalAlertsCount() > 0
                                        ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                                        : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200'
                                "
                                [attr.aria-label]="
                                    'smartFleet.nav.openAlertsCount'
                                        | transloco: { count: openAlertsCount() }
                                "
                            >
                                {{ openAlertsCount() > 99 ? '99+' : openAlertsCount() }}
                            </span>
                        }
                    </a>
                }
            </nav>

            @if (env.isSandboxModeActive()) {
                <div
                    class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300/80 bg-white px-4 py-2.5 text-sm shadow-sm dark:border-amber-500/30 dark:bg-gray-900"
                    role="region"
                    [attr.aria-label]="'smartFleet.sandbox.labTitle' | transloco"
                >
                    <div class="flex min-w-0 flex-wrap items-center gap-2.5">
                        <span
                            class="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"
                        >
                            <span
                                class="h-2 w-2 rounded-full bg-emerald-500"
                                aria-hidden="true"
                            ></span>
                            {{ 'smartFleet.sandbox.labTitle' | transloco }}
                        </span>
                        <span class="text-xs text-stone-600 dark:text-stone-300 sm:text-sm">
                            {{ 'smartFleet.sandbox.instantIndicator' | transloco }}
                        </span>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            class="fleet-tactile-btn inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-amber-500 dark:text-gray-950 dark:hover:bg-amber-400"
                            [disabled]="sandboxWorking()"
                            (click)="seedDemo()"
                        >
                            @if (sandboxAction() === 'seed') {
                                <mat-spinner diameter="14"></mat-spinner>
                                <span>{{ 'smartFleet.sandbox.loadingDemo' | transloco }}</span>
                            } @else {
                                <mat-icon class="!h-4 !w-4 !text-[16px] leading-4">bolt</mat-icon>
                                <span>{{ 'smartFleet.sandbox.loadDemo' | transloco }}</span>
                            }
                        </button>

                        <button
                            type="button"
                            class="fleet-tactile-btn inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                            [disabled]="sandboxWorking()"
                            (click)="resetDemo()"
                        >
                            @if (sandboxAction() === 'reset') {
                                <mat-spinner diameter="14"></mat-spinner>
                                <span>{{ 'smartFleet.sandbox.resettingDemo' | transloco }}</span>
                            } @else {
                                <mat-icon class="!h-4 !w-4 !text-[16px] leading-4">restart_alt</mat-icon>
                                <span>{{ 'smartFleet.sandbox.resetDemo' | transloco }}</span>
                            }
                        </button>
                    </div>
                </div>
            } @else {
                <unified-credit-chip product="smartFleet" class="block [&>div]:!mb-0" />
            }
        </div>
    `, styles: ['/* angular:styles/component:scss;111cf1a3cb61217d6729a05250acf68126348f0b477d2faa67342fb751075f56;/private/tmp/promote-scan-list/smart-agent/dev/frontend/src/app/modules/smart-fleet/fleet-nav.component.ts */\nfleet-nav {\n  display: block;\n}\nfleet-nav .fleet-nav {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: stretch;\n  gap: 0.25rem;\n  width: 100%;\n  padding-inline: 0.5rem;\n  overflow-x: auto;\n  overflow-y: hidden;\n  scroll-snap-type: inline proximity;\n  overscroll-behavior-x: contain;\n  scrollbar-width: none;\n  -webkit-overflow-scrolling: touch;\n}\nfleet-nav .fleet-nav::-webkit-scrollbar {\n  display: none;\n}\nfleet-nav .fleet-nav__link {\n  position: relative;\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  min-height: 2.875rem;\n  padding: 0.625rem 0.875rem;\n  white-space: nowrap;\n  scroll-snap-align: start;\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n}\nfleet-nav .fleet-nav__link:focus-visible {\n  outline: 2px solid var(--fleet-accent);\n  outline-offset: -2px;\n  border-radius: 0.5rem;\n}\nfleet-nav .fleet-nav__link[aria-current=page] {\n  color: var(--fleet-accent);\n  font-weight: 600;\n}\nfleet-nav .fleet-nav__link[aria-current=page]::after {\n  content: "";\n  position: absolute;\n  inset: auto 0 0;\n  border-block-end: 3px solid var(--fleet-accent);\n}\nfleet-nav .fleet-nav__link mat-icon {\n  flex-shrink: 0;\n  width: 1.125rem;\n  height: 1.125rem;\n  font-size: 1.125rem;\n  line-height: 1.125rem;\n}\nfleet-nav .fleet-nav__label {\n  font-size: 0.875rem;\n  line-height: 1.25;\n}\nfleet-nav .mat-mdc-progress-spinner {\n  --mdc-circular-progress-active-indicator-color: currentColor;\n}\n@media (min-width: 1024px) {\n  fleet-nav .fleet-nav {\n    gap: 0.5rem;\n    max-height: 52px;\n    padding-inline: 0.75rem;\n  }\n  fleet-nav .fleet-nav__link {\n    min-height: 3rem;\n    max-height: 3.25rem;\n    padding: 0.625rem 0.9rem;\n  }\n}\n/*# sourceMappingURL=fleet-nav.component.css.map */\n'] }]
  }], () => [], { sandboxDemoAction: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetNavComponent, { className: "FleetNavComponent", filePath: "src/app/modules/smart-fleet/fleet-nav.component.ts", lineNumber: 231 });
})();

export {
  FleetNavComponent
};
//# sourceMappingURL=chunk-YQBE6BX7.js.map
